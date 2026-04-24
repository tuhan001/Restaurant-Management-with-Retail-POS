<template>
  <q-page class="page-shell">
    <div class="page-grid">
      <section class="row items-center justify-between q-col-gutter-md">
        <div class="col-12 col-lg">
          <div class="section-heading">Invoice Page</div>
          <div class="section-caption">
            Show all orders from Local Storage, split them into Upcoming Orders and Previous Orders, and manage each invoice action.
          </div>
        </div>

        <div class="col-12 col-lg-auto row q-gutter-sm">
          <q-chip square class="soft-chip" icon="schedule">
            {{ filteredUpcoming.length }} upcoming
          </q-chip>
          <q-chip square class="soft-chip" icon="history">
            {{ filteredPrevious.length }} previous
          </q-chip>
        </div>
      </section>

      <q-card class="surface-card toolbar-card">
        <q-card-section>
          <div class="text-overline accent-text q-mb-md">Search & Filter Orders</div>
          <div class="row q-col-gutter-md">
            <div class="col-12 col-md">
              <q-input
                v-model="searchQuery"
                filled
                clearable
                label="Search orders, customer, table, phone, or item"
                debounce="200"
                prefix="Search"
              />
            </div>
            <div class="col-12 col-md-4">
              <q-select
                v-model="statusFilter"
                filled
                emit-value
                map-options
                label="Filter list"
                :options="statusOptions"
              />
            </div>
          </div>
        </q-card-section>
      </q-card>

      <div v-if="!orderStore.orders.length">
        <EmptyState
          icon="receipt_long"
          title="No invoices saved yet"
          description="Create an order from the POS page to generate invoice records."
        >
          <template #action>
            <q-btn color="primary" no-caps label="Open Orders Page" :to="{ name: 'orders' }" />
          </template>
        </EmptyState>
      </div>

      <template v-else>
        <section v-if="statusFilter !== 'previous'" class="page-grid">
          <div class="row items-center justify-between">
            <div>
              <div class="text-h6 text-weight-bold">Upcoming Orders</div>
              <div class="section-caption">Latest first from Local Storage, with invoice view, download, and print actions.</div>
            </div>
          </div>

          <div v-if="filteredUpcoming.length" class="order-list">
            <q-card
              v-for="order in filteredUpcoming"
              :key="order.id"
              class="surface-card order-card"
              :class="{ 'order-card-highlight': highlightedOrderId === order.id }"
            >
              <q-card-section class="row q-col-gutter-md items-start">
                <div class="col-12 col-lg">
                  <div class="row items-center q-gutter-sm">
                    <div class="text-subtitle1 text-weight-bold">{{ order.customer.name }}</div>
                    <q-chip square class="soft-chip">{{ formatDateTime(order.createdAt) }}</q-chip>
                  </div>
                  <div class="section-caption q-mt-sm">
                    Phone {{ order.customer.phone }} | Table {{ order.customer.tableNumber }} | Seat {{ order.customer.seatNumber }}
                  </div>
                  <div class="section-caption q-mt-sm line-clamp-2">
                    {{ order.items.map((item) => `${item.name} x${item.quantity}`).join(', ') }}
                  </div>
                </div>

                <div class="col-12 col-lg-auto text-right">
                  <div class="text-overline accent-text">Total</div>
                  <div class="text-h6 text-weight-bold">{{ formatCurrency(order.total) }}</div>
                </div>
              </q-card-section>

              <q-separator />

              <q-card-actions class="invoice-card-actions">
                <div class="invoice-card-actions__primary">
                  <q-btn
                    flat
                    color="secondary"
                    icon="update"
                    no-caps
                    label="Move to Previous"
                    @click="toggleStatus(order)"
                  />
                </div>
                <div class="invoice-card-actions__secondary">
                  <q-btn flat color="primary" icon="visibility" no-caps label="View Invoice" @click="openInvoice(order)" />
                  <q-btn flat color="primary" icon="download" no-caps label="Download Invoice" @click="downloadInvoice(order)" />
                  <q-btn flat color="primary" icon="print" no-caps label="Print Invoice" @click="printInvoice(order)" />
                </div>
              </q-card-actions>
            </q-card>
          </div>

          <EmptyState
            v-else
            icon="schedule"
            title="No upcoming orders match the current filter"
            description="Try a different search keyword or switch to the previous orders list."
          />
        </section>

        <section v-if="statusFilter !== 'upcoming'" class="page-grid">
          <div class="row items-center justify-between">
            <div>
              <div class="text-h6 text-weight-bold">Previous Orders</div>
              <div class="section-caption">Older orders stored from Local Storage.</div>
            </div>
          </div>

          <div v-if="filteredPrevious.length" class="order-list">
            <q-card
              v-for="order in filteredPrevious"
              :key="order.id"
              class="surface-card order-card"
              :class="{ 'order-card-highlight': highlightedOrderId === order.id }"
            >
              <q-card-section class="row q-col-gutter-md items-start">
                <div class="col-12 col-lg">
                  <div class="row items-center q-gutter-sm">
                    <div class="text-subtitle1 text-weight-bold">{{ order.customer.name }}</div>
                    <q-chip square class="soft-chip">{{ formatDateTime(order.createdAt) }}</q-chip>
                  </div>
                  <div class="section-caption q-mt-sm">
                    Phone {{ order.customer.phone }} | Table {{ order.customer.tableNumber }} | Seat {{ order.customer.seatNumber }}
                  </div>
                  <div class="section-caption q-mt-sm line-clamp-2">
                    {{ order.items.map((item) => `${item.name} x${item.quantity}`).join(', ') }}
                  </div>
                </div>

                <div class="col-12 col-lg-auto text-right">
                  <div class="text-overline accent-text">Total</div>
                  <div class="text-h6 text-weight-bold">{{ formatCurrency(order.total) }}</div>
                </div>
              </q-card-section>

              <q-separator />

              <q-card-actions class="invoice-card-actions">
                <div class="invoice-card-actions__primary">
                  <q-btn
                    flat
                    color="secondary"
                    icon="replay"
                    no-caps
                    label="Move to Upcoming"
                    @click="toggleStatus(order)"
                  />
                </div>
                <div class="invoice-card-actions__secondary">
                  <q-btn flat color="primary" icon="visibility" no-caps label="View Invoice" @click="openInvoice(order)" />
                  <q-btn flat color="primary" icon="download" no-caps label="Download Invoice" @click="downloadInvoice(order)" />
                  <q-btn flat color="primary" icon="print" no-caps label="Print Invoice" @click="printInvoice(order)" />
                </div>
              </q-card-actions>
            </q-card>
          </div>

          <EmptyState
            v-else
            icon="history"
            title="No previous orders match the current filter"
            description="Archive an upcoming order or wait for older-day orders to appear here."
          />
        </section>
      </template>
    </div>

    <InvoiceDialog
      v-model="invoiceDialog"
      :order="activeOrder"
      @download="downloadInvoice"
      @print="printInvoice"
      @toggle-status="toggleStatus"
    />
  </q-page>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useQuasar } from 'quasar';

import EmptyState from '@/components/common/EmptyState.vue';
import InvoiceDialog from '@/components/invoices/InvoiceDialog.vue';
import { useOrderStore } from '@/stores/orderStore';
import { buildInvoiceHtml, buildInvoiceText, formatCurrency, formatDateTime } from '@/utils/formatters';

const $q = useQuasar();
const route = useRoute();
const router = useRouter();
const orderStore = useOrderStore();

const searchQuery = ref('');
const statusFilter = ref('all');
const invoiceDialog = ref(false);
const activeOrder = ref(null);
const highlightedOrderId = ref('');

const statusOptions = [
  {
    label: 'All Orders',
    value: 'all',
  },
  {
    label: 'Upcoming Only',
    value: 'upcoming',
  },
  {
    label: 'Previous Only',
    value: 'previous',
  },
];

const matchOrder = (order) => {
  const query = searchQuery.value.trim().toLowerCase();

  if (!query) {
    return true;
  }

  const haystack = [
    order.id,
    order.customer.name,
    order.customer.phone,
    order.customer.tableNumber,
    order.customer.seatNumber,
    ...order.items.map((item) => `${item.name} ${item.category}`),
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(query);
};

const filteredUpcoming = computed(() => orderStore.upcomingOrders.filter(matchOrder));
const filteredPrevious = computed(() => orderStore.previousOrders.filter(matchOrder));

function prepareOrder(order) {
  return {
    ...order,
    status: orderStore.statusForOrder(order),
  };
}

function openInvoice(order) {
  activeOrder.value = prepareOrder(order);
  invoiceDialog.value = true;
}

function downloadInvoice(order) {
  if (!order) {
    return;
  }

  const printableOrder = prepareOrder(order);
  const blob = new Blob([buildInvoiceText(printableOrder)], {
    type: 'text/plain;charset=utf-8',
  });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${order.id}.txt`;
  link.click();
  window.URL.revokeObjectURL(url);

  $q.notify({
    type: 'positive',
    message: 'Invoice downloaded as text.',
  });
}

function printInvoice(order) {
  if (!order) {
    return;
  }

  const printableOrder = prepareOrder(order);
  const printWindow = window.open('', '_blank', 'width=1024,height=720');

  if (!printWindow) {
    $q.notify({
      type: 'negative',
      message: 'Popup blocked. Allow popups to print invoices.',
    });
    return;
  }

  printWindow.document.write(buildInvoiceHtml(printableOrder));
  printWindow.document.close();
  printWindow.focus();

  const executePrint = () => {
    printWindow.print();
  };

  printWindow.onload = executePrint;

  $q.notify({
    type: 'positive',
    message: 'Invoice prepared for printing.',
  });
}

function toggleStatus(order) {
  if (!order) {
    return;
  }

  const nextStatus = orderStore.statusForOrder(order) === 'upcoming' ? 'previous' : 'upcoming';
  orderStore.setOrderStatus(order.id, nextStatus);

  if (activeOrder.value?.id === order.id) {
    activeOrder.value = {
      ...activeOrder.value,
      status: nextStatus,
    };
  }

  $q.notify({
    type: 'positive',
    message: `Order moved to ${nextStatus}.`,
  });
}

watch(
  () => route.query.highlight,
  async (orderId) => {
    if (!orderId) {
      return;
    }

    const matchedOrder = orderStore.sortedOrders.find((order) => order.id === orderId);

    if (matchedOrder) {
      highlightedOrderId.value = matchedOrder.id;
      openInvoice(matchedOrder);
    }

    await router.replace({
      query: {},
    });
  },
  {
    immediate: true,
  }
);
</script>

<style scoped>
.toolbar-card,
.order-card {
  border-radius: 28px;
}

.order-list {
  display: grid;
  gap: 18px;
}

.order-card-highlight {
  outline: 2px solid rgba(217, 107, 34, 0.45);
}

.invoice-card-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.invoice-card-actions__primary,
.invoice-card-actions__secondary {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

@media (max-width: 767px) {
  .invoice-card-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .invoice-card-actions__primary,
  .invoice-card-actions__secondary {
    width: 100%;
  }

  .invoice-card-actions :deep(.q-btn) {
    width: 100%;
    justify-content: flex-start;
  }
}
</style>
