<template>
  <q-toggle
    :model-value="themeStore.darkMode"
    checked-icon="dark_mode"
    unchecked-icon="light_mode"
    color="primary"
    dense
    keep-color
    @update:model-value="themeStore.toggleTheme"
  />
</template>

<script setup>
import { useThemeStore } from '@/stores/themeStore';

const themeStore = useThemeStore();
</script>
