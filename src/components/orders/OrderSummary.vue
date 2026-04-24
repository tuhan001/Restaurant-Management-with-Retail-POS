<template>
  <q-card class="surface-card order-summary">
    <q-card-section>
      <div class="row items-center justify-between">
        <div>
          <div class="section-heading">Chosen Items</div>
          <div class="section-caption">Review selected cards, adjust quantity, then submit the order.</div>
        </div>
        <q-btn
          flat
          color="negative"
          icon="restart_alt"
          no-caps
          label="Clear"
          :disable="!selectedItems.length"
          @click="$emit('clear')"
        />
      </div>
    </q-card-section>

    <q-separator />

    <q-card-section>
      <div v-if="selectedItems.length" class="column q-gutter-md">
        <q-card
          v-for="item in selectedItems"
          :key="item.id"
          flat
          bordered
          class="order-line-item"
        >
          <q-card-section class="row items-center q-col-gutter-sm">
            <div class="col">
              <div class="text-subtitle2 text-weight-medium">{{ item.name }}</div>
              <div class="section-caption">{{ item.category }}</div>
            </div>

            <div class="col-auto text-weight-bold">{{ formatCurrency(item.lineTotal) }}</div>

            <div class="col-12 col-sm-auto row items-center q-gutter-xs">
              <q-btn flat round dense icon="remove" @click="$emit('decrease', item)" />
              <q-badge color="primary" rounded class="q-px-md q-py-sm">{{ item.quantity }}</q-badge>
              <q-btn flat round dense icon="add" @click="$emit('increase', item)" />
              <q-btn flat round dense color="negative" icon="close" @click="$emit('remove', item)" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div v-else class="text-center q-py-xl section-caption">
        Select menu items to start a new order.
      </div>
    </q-card-section>

    <q-separator />

    <q-card-section class="column q-gutter-sm">
      <div class="row items-center justify-between">
        <span class="section-caption">Subtotal</span>
        <strong>{{ formatCurrency(subtotal) }}</strong>
      </div>
      <div class="row items-center justify-between">
        <span class="section-caption">Total</span>
        <strong class="accent-text">{{ formatCurrency(total) }}</strong>
      </div>
      <q-btn
        class="q-mt-md"
        color="primary"
        icon="receipt_long"
        no-caps
        unelevated
        label="Submit Order"
        :disable="disabled"
        @click="$emit('submit')"
      />
    </q-card-section>
  </q-card>
</template>

<script setup>
import { formatCurrency } from '@/utils/formatters';

defineProps({
  selectedItems: {
    type: Array,
    default: () => [],
  },
  subtotal: {
    type: Number,
    default: 0,
  },
  total: {
    type: Number,
    default: 0,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

defineEmits(['clear', 'decrease', 'increase', 'remove', 'submit']);
</script>

<style scoped>
.order-summary {
  border-radius: 26px;
  position: sticky;
  top: 108px;
}

.order-line-item {
  border-radius: 18px;
}

@media (max-width: 1023px) {
  .order-summary {
    position: static;
  }
}
</style>
