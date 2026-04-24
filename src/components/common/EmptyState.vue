<template>
  <q-card flat class="surface-card q-pa-xl text-center">
    <q-icon :name="icon" size="44px" color="primary" />
    <div class="text-h6 q-mt-md">{{ title }}</div>
    <div class="section-caption q-mt-sm">{{ description }}</div>

    <div v-if="$slots.action" class="q-mt-lg">
      <slot name="action" />
    </div>
  </q-card>
</template>

<script setup>
defineProps({
  icon: {
    type: String,
    default: 'inventory_2',
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});
</script>
