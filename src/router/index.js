import { createRouter, createWebHashHistory } from 'vue-router';

import { pinia } from '@/stores';
import { useAuthStore } from '@/stores/authStore';
import MainLayout from '@/layouts/MainLayout.vue';
import AuthPage from '@/pages/AuthPage.vue';
import InvoicesPage from '@/pages/InvoicesPage.vue';
import ItemsPage from '@/pages/ItemsPage.vue';
import OrdersPage from '@/pages/OrdersPage.vue';
import RestaurantSetupPage from '@/pages/RestaurantSetupPage.vue';

const routes = [
  {
    path: '/',
    name: 'auth',
    component: AuthPage,
    meta: {
      guestOnly: true,
    },
  },
  {
    path: '/setup',
    component: MainLayout,
    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: '',
        name: 'setup',
        component: RestaurantSetupPage,
      },
    ],
  },
  {
    path: '/items',
    component: MainLayout,
    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: '',
        name: 'items',
        component: ItemsPage,
      },
    ],
  },
  {
    path: '/orders',
    component: MainLayout,
    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: '',
        name: 'orders',
        component: OrdersPage,
      },
    ],
  },
  {
    path: '/invoices',
    component: MainLayout,
    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: '',
        name: 'invoices',
        component: InvoicesPage,
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return {
      top: 0,
    };
  },
});

router.beforeEach((to) => {
  const authStore = useAuthStore(pinia);
  const requiresAuth = to.matched.some((route) => route.meta.requiresAuth);
  const guestOnly = to.matched.some((route) => route.meta.guestOnly);

  if (requiresAuth && !authStore.isAuthenticated) {
    return {
      name: 'auth',
    };
  }

  if (guestOnly && authStore.isAuthenticated) {
    return {
      name: 'setup',
    };
  }

  return true;
});

export default router;
