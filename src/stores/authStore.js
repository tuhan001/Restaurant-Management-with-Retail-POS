import { defineStore } from 'pinia';

import {
  clearStorage,
  generateId,
  readStorage,
  storageKeys,
  writeStorage,
} from '@/utils/storage';

export const useAuthStore = defineStore('authStore', {
  state: () => ({
    users: readStorage(storageKeys.users, []),
    currentUser: readStorage(storageKeys.session, null),
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.currentUser),
  },

  actions: {
    register(payload) {
      const email = payload.email.trim().toLowerCase();
      const existingUser = this.users.find((user) => user.email === email);

      if (existingUser) {
        return {
          success: false,
          message: 'This email is already registered.',
        };
      }

      const user = {
        id: generateId('user'),
        name: payload.name.trim(),
        email,
        password: payload.password,
        phone: payload.phone.trim(),
        createdAt: new Date().toISOString(),
      };

      this.users = [user, ...this.users];
      writeStorage(storageKeys.users, this.users);

      return {
        success: true,
        message: 'Registration completed. Please log in with your new account.',
      };
    },

    login(payload) {
      const email = payload.email.trim().toLowerCase();
      const existingUser = this.users.find((entry) => entry.email === email);

      if (!existingUser) {
        return {
          success: false,
          message: 'Only registered users can log in. Please register first.',
        };
      }

      if (existingUser.password !== payload.password) {
        return {
          success: false,
          message: 'Incorrect password.',
        };
      }

      const session = {
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
        phone: existingUser.phone,
      };

      this.currentUser = session;
      writeStorage(storageKeys.session, session);

      return {
        success: true,
        message: 'Login successful.',
      };
    },

    logout() {
      this.currentUser = null;
      clearStorage(storageKeys.session);
    },
  },
});
