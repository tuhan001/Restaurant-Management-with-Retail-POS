<template>
  <q-header class="surface-card-strong layout-header">
    <q-toolbar class="q-px-md q-py-sm">
      <q-btn
        class="lt-md q-mr-sm"
        flat
        round
        dense
        icon="menu"
        @click="$emit('toggle-drawer')"
      />

      <q-avatar rounded size="48px" class="bg-primary text-white">
        <img v-if="restaurantLogo" :src="restaurantLogo" :alt="restaurantName" />
        <q-icon v-else name="storefront" size="24px" />
      </q-avatar>

      <div class="q-ml-md">
        <div class="text-subtitle1 text-weight-bold">{{ restaurantName }}</div>
        <div class="text-caption" :style="{ color: 'var(--app-muted)' }">
          Restaurant Management & Retail POS
        </div>
      </div>

      <q-space />

      <q-tabs
        v-if="$q.screen.gt.sm"
        shrink
        indicator-color="primary"
        active-color="primary"
        class="nav-tabs"
      >
        <q-route-tab
          v-for="item in navItems"
          :key="item.to.name"
          :to="item.to"
          :label="item.label"
          :icon="item.icon"
          no-caps
        />
      </q-tabs>

      <q-space v-if="$q.screen.gt.sm" />

      <div class="row items-center no-wrap q-gutter-sm">
        <ThemeSwitch />

        <q-chip square class="surface-chip" icon="badge" :label="userName" />

        <q-btn
          flat
          rounded
          color="primary"
          icon="logout"
          label="Logout"
          no-caps
          @click="$emit('logout')"
        />
      </div>
    </q-toolbar>
  </q-header>
</template>

<script setup>
import ThemeSwitch from '@/components/layout/ThemeSwitch.vue';

defineProps({
  restaurantName: {
    type: String,
    default: 'RestoSuite POS',
  },
  restaurantLogo: {
    type: String,
    default: '',
  },
  userName: {
    type: String,
    default: 'Operator',
  },
});

defineEmits(['logout', 'toggle-drawer']);

const navItems = [
  {
    label: 'Setup',
    icon: 'settings',
    to: {
      name: 'setup',
    },
  },
  {
    label: 'Items',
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
</script>

<style scoped>
.layout-header {
  border-bottom-left-radius: 24px;
  border-bottom-right-radius: 24px;
  margin: 12px;
}

.nav-tabs {
  background: rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  padding: 4px;
}

.surface-chip {
  background: var(--app-brand-soft);
  color: var(--app-brand);
}

@media (max-width: 767px) {
  .layout-header {
    margin: 0;
    border-radius: 0 0 20px 20px;
  }
}
</style>
