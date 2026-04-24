<template>
  <q-page class="page-shell">
    <div class="page-grid">
      <section class="row items-center justify-between q-col-gutter-md">
        <div class="col-12 col-lg">
          <div class="section-heading">Order Page</div>
          <div class="section-caption">
            Select item cards for ordering, enter customer details, save the order in Local Storage, and redirect to the Invoice Page.
          </div>
        </div>

        <div class="col-12 col-lg-auto row q-gutter-sm">
          <q-chip square class="soft-chip" icon="shopping_cart">
            {{ selectedItems.length }} selected
          </q-chip>
          <q-chip square class="soft-chip" icon="payments">
            {{ formatCurrency(total) }}
          </q-chip>
        </div>
      </section>

      <EmptyState
        v-if="!restaurantStore.profile"
        icon="storefront"
        title="Set up the restaurant before placing orders"
        description="Invoices need the restaurant profile snapshot saved from the setup page."
      >
        <template #action>
          <q-btn color="primary" no-caps label="Open Setup" :to="{ name: 'setup' }" />
        </template>
      </EmptyState>

      <EmptyState
        v-else-if="!itemStore.items.length"
        icon="restaurant_menu"
        title="Add menu items before taking an order"
        description="The POS order page needs at least one item in the menu list."
      >
        <template #action>
          <q-btn color="primary" no-caps label="Open Items" :to="{ name: 'items' }" />
        </template>
      </EmptyState>

      <div v-else class="row q-col-gutter-xl">
        <div class="col-12 col-xl-7">
          <q-card class="surface-card customer-card">
            <q-card-section>
              <div class="text-overline accent-text">Customer</div>
              <div class="text-h6 text-weight-bold">Input Fields</div>
            </q-card-section>
            <q-card-section>
              <q-form ref="customerFormRef" class="row q-col-gutter-md">
                <div class="col-12 col-md-6">
                  <q-input
                    v-model="customerForm.name"
                    filled
                    label="Customer Name"
                    lazy-rules
                    :rules="[requiredRule]"
                  />
                </div>
                <div class="col-12 col-md-6">
                  <q-input
                    v-model="customerForm.phone"
                    filled
                    label="Phone Number"
                    lazy-rules
                    :rules="[requiredRule]"
                  />
                </div>
                <div class="col-12 col-md-6">
                  <q-input
                    v-model="customerForm.tableNumber"
                    filled
                    label="Table Number"
                    lazy-rules
                    :rules="[requiredRule]"
                  />
                </div>
                <div class="col-12 col-md-6">
                  <q-input
                    v-model="customerForm.seatNumber"
                    filled
                    label="Seat Number"
                    lazy-rules
                    :rules="[requiredRule]"
                  />
                </div>
              </q-form>
            </q-card-section>
          </q-card>

          <q-card class="surface-card menu-card q-mt-xl">
            <q-card-section>
              <div class="row q-col-gutter-md">
                <div class="col-12 col-md">
                  <q-input
                    v-model="searchQuery"
                    filled
                    clearable
                    label="Search items"
                    debounce="200"
                    prefix="Search"
                  />
                </div>
                <div class="col-12 col-md-4">
                  <q-select
                    v-model="categoryFilter"
                    filled
                    clearable
                    emit-value
                    map-options
                    label="Filter category"
                    :options="categoryOptions"
                  />
                </div>
              </div>
            </q-card-section>

            <q-separator />

            <q-card-section>
              <div class="text-overline accent-text q-mb-md">Select Items</div>
              <div class="menu-grid">
                <q-card
                  v-for="item in filteredItems"
                  :key="item.id"
                  class="surface-card menu-item-card"
                  flat
                  @click="addItem(item)"
                >
                  <q-card-section>
                    <div class="row items-start justify-between q-col-gutter-sm">
                      <div class="col">
                        <div class="text-subtitle1 text-weight-bold">{{ item.name }}</div>
                        <div class="section-caption">{{ item.category }}</div>
                      </div>
                      <q-chip square class="soft-chip text-weight-bold">
                        {{ formatCurrency(item.price) }}
                      </q-chip>
                    </div>
                  </q-card-section>
                  <q-card-actions align="right">
                    <q-btn color="primary" flat no-caps icon="add_circle" label="Choose Item" />
                  </q-card-actions>
                </q-card>
              </div>

              <div v-if="!filteredItems.length" class="q-mt-md">
                <EmptyState
                  icon="search_off"
                  title="No menu items found"
                  description="Change the search query or category filter to view more items."
                />
              </div>
            </q-card-section>
          </q-card>
        </div>

        <div class="col-12 col-xl-5">
          <OrderSummary
            :selected-items="selectedItems"
            :subtotal="subtotal"
            :total="total"
            :disabled="!selectedItems.length"
            @clear="clearOrder"
            @decrease="decreaseQuantity"
            @increase="increaseQuantity"
            @remove="removeItem"
            @submit="submitOrder"
          />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useQuasar } from 'quasar';

import EmptyState from '@/components/common/EmptyState.vue';
import OrderSummary from '@/components/orders/OrderSummary.vue';
import { useItemStore } from '@/stores/itemStore';
import { useOrderStore } from '@/stores/orderStore';
import { useRestaurantStore } from '@/stores/restaurantStore';
import { formatCurrency } from '@/utils/formatters';

const $q = useQuasar();
const router = useRouter();
const itemStore = useItemStore();
const orderStore = useOrderStore();
const restaurantStore = useRestaurantStore();

const customerFormRef = ref(null);

const customerForm = reactive({
  name: '',
  phone: '',
  tableNumber: '',
  seatNumber: '',
});

const selectedItems = reactive([]);

const filters = reactive({
  searchQuery: '',
  categoryFilter: null,
});

const requiredRule = (value) => Boolean(String(value ?? '').trim()) || 'This field is required.';

const categoryOptions = computed(() =>
  itemStore.categories.map((category) => ({
    label: category,
    value: category,
  }))
);

const filteredItems = computed(() => {
  const query = filters.searchQuery.trim().toLowerCase();

  return itemStore.items.filter((item) => {
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    const matchesCategory = !filters.categoryFilter || item.category === filters.categoryFilter;

    return matchesQuery && matchesCategory;
  });
});

const searchQuery = computed({
  get: () => filters.searchQuery,
  set: (value) => {
    filters.searchQuery = value;
  },
});

const categoryFilter = computed({
  get: () => filters.categoryFilter,
  set: (value) => {
    filters.categoryFilter = value;
  },
});

const subtotal = computed(() =>
  selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
);

const total = computed(() => subtotal.value);

function findSelectedItem(itemId) {
  return selectedItems.find((entry) => entry.id === itemId);
}

function addItem(item) {
  const existingItem = findSelectedItem(item.id);

  if (existingItem) {
    existingItem.quantity += 1;
    existingItem.lineTotal = existingItem.quantity * existingItem.price;
    return;
  }

  selectedItems.unshift({
    id: item.id,
    name: item.name,
    category: item.category,
    price: Number(item.price),
    quantity: 1,
    lineTotal: Number(item.price),
  });
}

function increaseQuantity(item) {
  const selectedItem = findSelectedItem(item.id);

  if (!selectedItem) {
    return;
  }

  selectedItem.quantity += 1;
  selectedItem.lineTotal = selectedItem.quantity * selectedItem.price;
}

function decreaseQuantity(item) {
  const selectedItem = findSelectedItem(item.id);

  if (!selectedItem) {
    return;
  }

  if (selectedItem.quantity <= 1) {
    removeItem(item);
    return;
  }

  selectedItem.quantity -= 1;
  selectedItem.lineTotal = selectedItem.quantity * selectedItem.price;
}

function removeItem(item) {
  const index = selectedItems.findIndex((entry) => entry.id === item.id);

  if (index >= 0) {
    selectedItems.splice(index, 1);
  }
}

function clearOrder() {
  selectedItems.splice(0, selectedItems.length);
}

function resetCustomerForm() {
  customerForm.name = '';
  customerForm.phone = '';
  customerForm.tableNumber = '';
  customerForm.seatNumber = '';
}

async function submitOrder() {
  const isValid = await customerFormRef.value?.validate?.();

  if (!isValid) {
    return;
  }

  if (!selectedItems.length) {
    $q.notify({
      type: 'warning',
      message: 'Add at least one item before submitting the order.',
    });
    return;
  }

  const order = orderStore.createOrder({
    customer: customerForm,
    items: selectedItems,
    restaurant: restaurantStore.profile,
  });

  clearOrder();
  resetCustomerForm();
  customerFormRef.value?.resetValidation?.();

  $q.notify({
    type: 'positive',
    message: 'Order saved to Local Storage and redirected to the Invoice Page.',
  });

  await router.push({
    name: 'invoices',
    query: {
      highlight: order.id,
    },
  });
}
</script>

<style scoped>
.customer-card,
.menu-card {
  border-radius: 28px;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
}

.menu-item-card {
  border-radius: 22px;
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.menu-item-card:hover {
  transform: translateY(-4px);
}
</style>
