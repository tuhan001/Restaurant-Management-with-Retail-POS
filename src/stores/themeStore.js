import { defineStore } from 'pinia';
import { Dark } from 'quasar';

import { readStorage, storageKeys, writeStorage } from '@/utils/storage';

export const useThemeStore = defineStore('themeStore', {
  state: () => ({
    darkMode: readStorage(storageKeys.theme, false),
  }),

  actions: {
    initialize() {
      Dark.set(this.darkMode);
    },

    toggleTheme(value) {
      const nextValue = typeof value === 'boolean' ? value : !this.darkMode;
      this.darkMode = nextValue;
      Dark.set(nextValue);
      writeStorage(storageKeys.theme, nextValue);
    },
  },
});
