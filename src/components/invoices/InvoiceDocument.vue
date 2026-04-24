<template>
  <div class="invoice-sheet surface-card-strong q-pa-lg">
    <div class="row q-col-gutter-lg items-start">
      <div class="col-12 col-md-auto">
        <q-avatar rounded size="96px" class="bg-primary text-white">
          <img v-if="order.restaurantSnapshot?.logo" :src="order.restaurantSnapshot.logo" :alt="restaurantName" />
          <q-icon v-else name="storefront" size="38px" />
        </q-avatar>
      </div>

      <div class="col">
        <div class="row items-start justify-between q-col-gutter-md">
          <div class="col-12 col-md">
            <div class="text-overline accent-text">Invoice</div>
            <div class="text-h5 text-weight-bold">{{ restaurantName }}</div>
            <div class="section-caption q-mt-sm">{{ restaurantAddress }}</div>
            <div class="section-caption">Phone: {{ restaurantPhone }}</div>
            <div class="section-caption">
              Branches: {{ order.restaurantSnapshot?.branches?.join(', ') || 'Not provided' }}
            </div>
          </div>

          <div class="col-12 col-md-auto">
            <q-list dense bordered class="invoice-meta">
              <q-item>
                <q-item-section overline>Invoice ID</q-item-section>
                <q-item-section side>{{ order.id }}</q-item-section>
              </q-item>
              <q-item>
                <q-item-section overline>Date</q-item-section>
                <q-item-section side>{{ formatDateTime(order.createdAt) }}</q-item-section>
              </q-item>
              <q-item>
                <q-item-section overline>Status</q-item-section>
                <q-item-section side class="text-capitalize">{{ order.status }}</q-item-section>
              </q-item>
            </q-list>
          </div>
        </div>
      </div>
    </div>

    <q-separator class="q-my-lg" />

    <div class="row q-col-gutter-lg">
      <div class="col-12 col-md-5">
        <div class="text-subtitle2 text-weight-bold q-mb-sm">Customer Details</div>
        <q-list dense bordered class="invoice-meta">
          <q-item>
            <q-item-section overline>Name</q-item-section>
            <q-item-section side>{{ order.customer.name }}</q-item-section>
          </q-item>
          <q-item>
            <q-item-section overline>Phone</q-item-section>
            <q-item-section side>{{ order.customer.phone }}</q-item-section>
          </q-item>
          <q-item>
            <q-item-section overline>Table</q-item-section>
            <q-item-section side>{{ order.customer.tableNumber }}</q-item-section>
          </q-item>
          <q-item>
            <q-item-section overline>Seat</q-item-section>
            <q-item-section side>{{ order.customer.seatNumber }}</q-item-section>
          </q-item>
        </q-list>
      </div>

      <div class="col-12 col-md-7">
        <q-markup-table flat bordered class="invoice-table">
          <thead>
            <tr>
              <th class="text-left">Item</th>
              <th class="text-left">Category</th>
              <th class="text-center">Qty</th>
              <th class="text-right">Unit Price</th>
              <th class="text-right">Line Total</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in order.items" :key="`${order.id}-${item.itemId}`">
              <td>{{ item.name }}</td>
              <td>{{ item.category }}</td>
              <td class="text-center">{{ item.quantity }}</td>
              <td class="text-right">{{ formatCurrency(item.price) }}</td>
              <td class="text-right">{{ formatCurrency(item.lineTotal) }}</td>
            </tr>
          </tbody>
        </q-markup-table>
      </div>
    </div>

    <div class="row justify-end q-mt-lg">
      <q-card flat bordered class="invoice-total-card">
        <q-card-section class="column q-gutter-sm">
          <div class="row justify-between q-gutter-md">
            <span class="section-caption">Subtotal</span>
            <strong>{{ formatCurrency(order.subtotal) }}</strong>
          </div>
          <div class="row justify-between q-gutter-md">
            <span class="section-caption">Total</span>
            <strong class="accent-text">{{ formatCurrency(order.total) }}</strong>
          </div>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

import { formatCurrency, formatDateTime } from '@/utils/formatters';

const props = defineProps({
  order: {
    type: Object,
    required: true,
  },
});

const restaurantName = computed(() => props.order.restaurantSnapshot?.name || 'Restaurant POS');
const restaurantAddress = computed(
  () => props.order.restaurantSnapshot?.address || 'Address not provided'
);
const restaurantPhone = computed(() => props.order.restaurantSnapshot?.phone || 'Not provided');
</script>

<style scoped>
.invoice-sheet {
  border-radius: 28px;
}

.invoice-meta,
.invoice-total-card,
.invoice-table {
  border-radius: 18px;
}
</style>
