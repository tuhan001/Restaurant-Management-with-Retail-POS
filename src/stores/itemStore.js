import { defineStore } from 'pinia';

import { generateId, readStorage, storageKeys, writeStorage } from '@/utils/storage';

export const useItemStore = defineStore('itemStore', {
  state: () => ({
    items: readStorage(storageKeys.items, []),
  }),

  getters: {
    categories: (state) =>
      [...new Set(state.items.map((item) => item.category).filter(Boolean))].sort((a, b) =>
        a.localeCompare(b)
      ),
  },

  actions: {
    addItem(payload) {
      const item = {
        id: generateId('item'),
        name: payload.name.trim(),
        category: payload.category.trim(),
        price: Number(payload.price),
        createdAt: new Date().toISOString(),
      };

      this.items = [item, ...this.items];
      writeStorage(storageKeys.items, this.items);

      return item;
    },

    updateItem(payload) {
      this.items = this.items.map((item) =>
        item.id === payload.id
          ? {
              ...item,
              name: payload.name.trim(),
              category: payload.category.trim(),
              price: Number(payload.price),
              updatedAt: new Date().toISOString(),
            }
          : item
      );

      writeStorage(storageKeys.items, this.items);
    },

    deleteItem(itemId) {
      this.items = this.items.filter((item) => item.id !== itemId);
      writeStorage(storageKeys.items, this.items);
    },
  },
});
