import { defineStore } from 'pinia';

import { generateId, readStorage, storageKeys, writeStorage } from '@/utils/storage';

function isSameDay(firstDate, secondDate) {
  return (
    firstDate.getFullYear() === secondDate.getFullYear() &&
    firstDate.getMonth() === secondDate.getMonth() &&
    firstDate.getDate() === secondDate.getDate()
  );
}

export const useOrderStore = defineStore('orderStore', {
  state: () => ({
    orders: readStorage(storageKeys.orders, []),
  }),

  getters: {
    sortedOrders: (state) =>
      [...state.orders].sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt)),

    statusForOrder() {
      return (order) => {
        if (order.status === 'previous') {
          return 'previous';
        }

        const now = new Date();
        const createdAt = new Date(order.createdAt);

        return isSameDay(createdAt, now) ? 'upcoming' : 'previous';
      };
    },

    upcomingOrders() {
      return this.sortedOrders.filter((order) => this.statusForOrder(order) === 'upcoming');
    },

    previousOrders() {
      return this.sortedOrders
        .filter((order) => this.statusForOrder(order) === 'previous')
        .sort((left, right) => new Date(left.createdAt) - new Date(right.createdAt));
    },
  },

  actions: {
    createOrder(payload) {
      const items = payload.items.map((item) => ({
        itemId: item.id,
        name: item.name,
        category: item.category,
        price: Number(item.price),
        quantity: Number(item.quantity),
        lineTotal: Number(item.price) * Number(item.quantity),
      }));

      const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);

      const order = {
        id: generateId('order'),
        createdAt: new Date().toISOString(),
        status: 'upcoming',
        customer: {
          name: payload.customer.name.trim(),
          phone: payload.customer.phone.trim(),
          tableNumber: String(payload.customer.tableNumber).trim(),
          seatNumber: String(payload.customer.seatNumber).trim(),
        },
        restaurantSnapshot: payload.restaurant
          ? {
              name: payload.restaurant.name,
              logo: payload.restaurant.logo,
              address: payload.restaurant.address,
              phone: payload.restaurant.phone,
              branches: payload.restaurant.branches,
            }
          : null,
        items,
        subtotal,
        total: subtotal,
      };

      this.orders = [order, ...this.orders];
      writeStorage(storageKeys.orders, this.orders);

      return order;
    },

    setOrderStatus(orderId, status) {
      this.orders = this.orders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status,
            }
          : order
      );

      writeStorage(storageKeys.orders, this.orders);
    },
  },
});
