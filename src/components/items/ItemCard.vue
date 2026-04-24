<template>
  <q-card class="surface-card item-card">
    <q-card-section>
      <div class="row items-start justify-between q-col-gutter-md">
        <div class="col">
          <div class="text-caption accent-text">Item Name</div>
          <div class="text-subtitle1 text-weight-bold">{{ item.name }}</div>
          <div class="section-caption q-mt-xs">{{ item.category }}</div>
        </div>
        <div class="text-right">
          <div class="text-caption accent-text">Price</div>
          <q-chip square class="soft-chip text-weight-bold">
            {{ formatCurrency(item.price) }}
          </q-chip>
        </div>
      </div>
    </q-card-section>

    <q-separator />

    <q-card-actions align="between">
      <q-btn flat color="primary" icon="edit" no-caps label="Edit" @click="$emit('edit', item)" />
      <q-btn flat color="negative" icon="delete" no-caps label="Delete" @click="$emit('delete', item)" />
    </q-card-actions>
  </q-card>
</template>

<script setup>
import { formatCurrency } from '@/utils/formatters';

defineProps({
  item: {
    type: Object,
    required: true,
  },
});

defineEmits(['delete', 'edit']);
</script>

<style scoped>
.item-card {
  border-radius: 22px;
}
</style>
