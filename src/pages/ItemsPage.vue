<template>
  <q-page class="page-shell">
    <div class="page-grid">
      <section class="row items-center justify-between q-col-gutter-md">
        <div class="col-12 col-lg">
          <div class="section-heading">All Items Page</div>
          <div class="section-caption">
            View all restaurant items in card format, add new items, and manage each item from Local Storage.
          </div>
        </div>

        <div class="col-12 col-lg-auto">
          <q-chip square class="soft-chip" icon="inventory_2">
            {{ itemStore.items.length }} items
          </q-chip>
        </div>
      </section>

      <div class="row q-col-gutter-xl">
        <div class="col-12 col-xl-4">
          <q-card class="surface-card form-card">
            <q-card-section>
              <div class="text-overline accent-text">Add New Item</div>
              <div class="text-h6 text-weight-bold">Name, Category, Price</div>
            </q-card-section>
            <q-card-section>
              <ItemForm submit-label="Add Item" @submit="createItem" />
            </q-card-section>
          </q-card>
        </div>

        <div class="col-12 col-xl-8">
          <q-card class="surface-card content-card">
            <q-card-section>
              <div class="row q-col-gutter-md">
                <div class="col-12 col-md">
                  <q-input
                    v-model="searchQuery"
                    filled
                    clearable
                    label="Search by item name or category"
                    debounce="200"
                    prefix="Search"
                  />
                </div>
                <div class="col-12 col-md-4">
                  <q-select
                    v-model="categoryFilter"
                    filled
                    emit-value
                    map-options
                    clearable
                    label="Filter by category"
                    :options="categoryOptions"
                  />
                </div>
              </div>
            </q-card-section>

            <q-separator />

            <q-card-section v-if="filteredItems.length">
              <div class="item-grid">
                <ItemCard
                  v-for="item in filteredItems"
                  :key="item.id"
                  :item="item"
                  @delete="confirmDelete"
                  @edit="openEditDialog"
                />
              </div>
            </q-card-section>

            <q-card-section v-else>
              <EmptyState
                icon="restaurant_menu"
                title="No items match the current filter"
                description="Add a new item or adjust the search and category filters."
              />
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>

    <q-dialog v-model="editDialog" persistent>
      <q-card class="surface-card dialog-card">
        <q-card-section class="row items-center justify-between">
          <div>
            <div class="text-overline accent-text">Update item</div>
            <div class="text-h6 text-weight-bold">Edit menu entry</div>
          </div>
          <q-btn flat round dense icon="close" @click="closeEditDialog" />
        </q-card-section>

        <q-card-section>
          <ItemForm
            :initial-item="editingItem"
            submit-label="Save Changes"
            show-cancel
            @cancel="closeEditDialog"
            @submit="updateItem"
          />
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useQuasar } from 'quasar';

import EmptyState from '@/components/common/EmptyState.vue';
import ItemCard from '@/components/items/ItemCard.vue';
import ItemForm from '@/components/items/ItemForm.vue';
import { useItemStore } from '@/stores/itemStore';

const $q = useQuasar();
const itemStore = useItemStore();

const searchQuery = ref('');
const categoryFilter = ref(null);
const editDialog = ref(false);
const editingItem = ref(null);

const filteredItems = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();

  return itemStore.items.filter((item) => {
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    const matchesCategory = !categoryFilter.value || item.category === categoryFilter.value;

    return matchesQuery && matchesCategory;
  });
});

const categoryOptions = computed(() =>
  itemStore.categories.map((category) => ({
    label: category,
    value: category,
  }))
);

function createItem(payload) {
  itemStore.addItem(payload);

  $q.notify({
    type: 'positive',
    message: 'Item added successfully.',
  });
}

function openEditDialog(item) {
  editingItem.value = { ...item };
  editDialog.value = true;
}

function closeEditDialog() {
  editingItem.value = null;
  editDialog.value = false;
}

function updateItem(payload) {
  itemStore.updateItem(payload);
  closeEditDialog();

  $q.notify({
    type: 'positive',
    message: 'Item updated successfully.',
  });
}

function confirmDelete(item) {
  $q.dialog({
    title: 'Delete item',
    message: `Remove "${item.name}" from Local Storage?`,
    cancel: true,
    persistent: true,
  }).onOk(() => {
    itemStore.deleteItem(item.id);

    $q.notify({
      type: 'positive',
      message: 'Item deleted successfully.',
    });
  });
}
</script>

<style scoped>
.form-card,
.content-card,
.dialog-card {
  border-radius: 28px;
}

.dialog-card {
  width: min(100%, 520px);
}

.item-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
}
</style>
