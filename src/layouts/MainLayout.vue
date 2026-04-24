<template>
  <q-layout view="hHh Lpr lFf" class="app-shell">
    <AppNavbar
      :restaurant-name="restaurantName"
      :restaurant-logo="restaurantLogo"
      :user-name="userName"
      @logout="handleLogout"
      @toggle-drawer="drawerOpen = !drawerOpen"
    />

    <q-drawer
      v-model="drawerOpen"
      show-if-above
      bordered
      :breakpoint="960"
      class="surface-card-strong drawer-shell"
    >
      <div class="q-pa-md column full-height">
        <div class="row items-center q-col-gutter-sm">
          <div class="col-auto">
            <q-avatar rounded size="52px" class="bg-primary text-white">
              <img v-if="restaurantLogo" :src="restaurantLogo" :alt="restaurantName" />
              <q-icon v-else name="storefront" size="24px" />
            </q-avatar>
          </div>
          <div class="col">
            <div class="text-subtitle1 text-weight-bold">{{ restaurantName }}</div>
            <div class="section-caption line-clamp-2">
              {{ restaurantAddress }}
            </div>
          </div>
        </div>

        <q-list padding class="q-mt-lg">
          <q-item
            v-for="item in navItems"
            :key="item.to.name"
            clickable
            :to="item.to"
            active-class="drawer-link-active"
            exact
            class="drawer-link"
          >
            <q-item-section avatar>
              <q-icon :name="item.icon" />
            </q-item-section>
            <q-item-section>{{ item.label }}</q-item-section>
          </q-item>
        </q-list>

        <q-space />

        <q-card flat bordered class="drawer-footer-card">
          <q-card-section>
            <div class="text-overline accent-text">Signed in</div>
            <div class="text-subtitle2 text-weight-bold">{{ userName }}</div>
            <div class="section-caption">{{ userEmail }}</div>
          </q-card-section>
        </q-card>
      </div>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useQuasar } from 'quasar';

import AppNavbar from '@/components/layout/AppNavbar.vue';
import { useAuthStore } from '@/stores/authStore';
import { useRestaurantStore } from '@/stores/restaurantStore';

const $q = useQuasar();
const router = useRouter();
const authStore = useAuthStore();
const restaurantStore = useRestaurantStore();

const drawerOpen = ref(false);

const navItems = [
  {
    label: 'Setup',
    icon: 'settings',
    to: {
      name: 'setup',
    },
  },
  {
    label: 'All Items',
    icon: 'restaurant_menu',
    to: {
      name: 'items',
    },
  },
  {
    label: 'Orders',
    icon: 'point_of_sale',
    to: {
      name: 'orders',
    },
  },
  {
    label: 'Invoices',
    icon: 'receipt_long',
    to: {
      name: 'invoices',
    },
  },
];

const restaurantName = computed(() => restaurantStore.profile?.name || 'RestoSuite POS');
const restaurantLogo = computed(() => restaurantStore.profile?.logo || '');
const restaurantAddress = computed(
  () => restaurantStore.profile?.address || 'Add your restaurant profile in setup.'
);
const userName = computed(() => authStore.currentUser?.name || 'Operator');
const userEmail = computed(() => authStore.currentUser?.email || '');

function handleLogout() {
  $q.dialog({
    title: 'Logout',
    message: 'Do you want to end this session?',
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    authStore.logout();
    await router.push({
      name: 'auth',
    });
  });
}
</script>

<style scoped>
.drawer-shell {
  border-top-right-radius: 28px;
  border-bottom-right-radius: 28px;
  margin: 12px 0 12px 12px;
}

.drawer-link {
  border-radius: 16px;
  margin-bottom: 6px;
}

.drawer-link-active {
  background: var(--app-brand-soft);
  color: var(--app-brand);
}

.drawer-footer-card {
  border-radius: 20px;
}

@media (max-width: 959px) {
  .drawer-shell {
    margin: 0;
    border-radius: 0 24px 24px 0;
  }
}
</style>
