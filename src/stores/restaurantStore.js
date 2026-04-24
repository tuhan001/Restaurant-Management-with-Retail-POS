import { defineStore } from 'pinia';

import { clearStorage, generateId, readStorage, storageKeys, writeStorage } from '@/utils/storage';

export const useRestaurantStore = defineStore('restaurantStore', {
  state: () => ({
    profile: readStorage(storageKeys.restaurant, null),
  }),

  getters: {
    hasRestaurant: (state) => Boolean(state.profile),
  },

  actions: {
    saveRestaurant(payload) {
      const now = new Date().toISOString();
      const nextProfile = {
        id: this.profile?.id ?? generateId('restaurant'),
        createdAt: this.profile?.createdAt ?? now,
        updatedAt: now,
        name: payload.name.trim(),
        logo: payload.logo ?? '',
        address: payload.address.trim(),
        phone: payload.phone.trim(),
        branches: payload.branches.map((branch) => branch.trim()).filter(Boolean),
      };

      this.profile = nextProfile;
      writeStorage(storageKeys.restaurant, nextProfile);

      return nextProfile;
    },

    deleteRestaurant() {
      this.profile = null;
      clearStorage(storageKeys.restaurant);
    },
  },
});
