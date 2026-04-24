<template>
  <q-page class="page-shell">
    <div class="page-grid">
      <section class="row items-center justify-between q-col-gutter-md">
        <div class="col-12 col-lg">
          <div class="section-heading">My Restaurant Setup Page</div>
          <div class="section-caption">
            Add, edit, or delete your restaurant profile after login, then move directly to items, orders, or invoices.
          </div>
        </div>

        <div class="col-12 col-lg-auto row q-gutter-sm">
          <q-btn color="primary" icon="restaurant_menu" no-caps label="All Items Page" :to="{ name: 'items' }" />
          <q-btn color="secondary" icon="point_of_sale" no-caps label="Orders Page" :to="{ name: 'orders' }" />
          <q-btn flat color="primary" icon="receipt_long" no-caps label="Invoice Page" :to="{ name: 'invoices' }" />
        </div>
      </section>

      <div class="row q-col-gutter-xl">
        <div class="col-12 col-xl-7">
          <q-card class="surface-card form-card">
            <q-card-section>
              <div class="row items-center justify-between">
                <div>
                  <div class="text-overline accent-text">{{ isEditing ? 'Edit profile' : 'Current profile' }}</div>
                  <div class="text-h5 text-weight-bold">
                    {{ hasRestaurant && !isEditing ? restaurantStore.profile.name : 'Restaurant Information' }}
                  </div>
                </div>

                <div v-if="hasRestaurant && !isEditing" class="row q-gutter-sm">
                  <q-btn flat color="primary" icon="edit" no-caps label="Edit" @click="startEditing" />
                  <q-btn flat color="negative" icon="delete" no-caps label="Delete" @click="confirmDelete" />
                </div>
              </div>
            </q-card-section>

            <q-separator />

            <q-card-section v-if="hasRestaurant && !isEditing">
              <div class="row q-col-gutter-lg items-start">
                <div class="col-12 col-md-auto">
                  <q-avatar rounded size="112px" class="bg-primary text-white">
                    <img v-if="restaurantStore.profile.logo" :src="restaurantStore.profile.logo" :alt="restaurantStore.profile.name" />
                    <q-icon v-else name="storefront" size="40px" />
                  </q-avatar>
                </div>

                <div class="col">
                  <div class="text-h5 text-weight-bold">{{ restaurantStore.profile.name }}</div>
                  <div class="section-caption q-mt-sm">{{ restaurantStore.profile.address }}</div>
                  <div class="section-caption q-mt-xs">Phone: {{ restaurantStore.profile.phone }}</div>
                  <div class="section-caption q-mt-xs">
                    Branch Name(s): {{ restaurantStore.profile.branches.join(', ') }}
                  </div>
                  <div class="q-mt-md row q-gutter-sm">
                    <q-chip
                      v-for="branch in restaurantStore.profile.branches"
                      :key="branch"
                      square
                      class="soft-chip"
                      :label="branch"
                    />
                  </div>
                </div>
              </div>
            </q-card-section>

            <q-card-section v-else>
              <q-form ref="formRef" class="column q-gutter-md" @submit.prevent="saveRestaurant">
                <q-input
                  v-model="formState.name"
                  label="Restaurant Name"
                  filled
                  lazy-rules
                  :rules="[requiredRule]"
                />
                <q-input
                  v-model="formState.address"
                  label="Address"
                  type="textarea"
                  autogrow
                  filled
                  lazy-rules
                  :rules="[requiredRule]"
                />
                <q-input
                  v-model="formState.phone"
                  label="Phone Number"
                  filled
                  lazy-rules
                  :rules="[requiredRule]"
                />
                <q-file
                  v-model="logoFile"
                  accept=".jpg,.jpeg,.png,.webp,.svg"
                  filled
                  label="Logo Upload"
                  hint="Image is stored locally as part of restaurant info."
                  @update:model-value="handleLogoSelection"
                />

                <q-img
                  v-if="formState.logo"
                  :src="formState.logo"
                  fit="cover"
                  class="logo-preview"
                />

                <div v-if="formState.logo" class="row">
                  <q-btn
                    flat
                    color="negative"
                    icon="image_not_supported"
                    no-caps
                    label="Remove Logo"
                    @click="clearLogo"
                  />
                </div>

                <div>
                  <div class="text-subtitle2 text-weight-bold q-mb-sm">Branch Name(s)</div>
                  <div class="row q-col-gutter-sm items-center">
                    <div class="col-12 col-sm">
                      <q-input
                        v-model="branchDraft"
                        label="Add Branch Name"
                        filled
                        @keyup.enter.prevent="addBranch"
                      />
                    </div>
                    <div class="col-12 col-sm-auto">
                      <q-btn color="primary" no-caps label="Add Branch" icon="add" @click="addBranch" />
                    </div>
                  </div>

                  <div class="q-mt-md row q-gutter-sm">
                    <q-chip
                      v-for="branch in formState.branches"
                      :key="branch"
                      removable
                      square
                      class="soft-chip"
                      :label="branch"
                      @remove="removeBranch(branch)"
                    />
                  </div>
                </div>

                <div class="row q-col-gutter-sm q-pt-sm">
                  <div class="col-12 col-sm-auto">
                    <q-btn type="submit" color="primary" no-caps unelevated label="Save Restaurant Info" />
                  </div>
                  <div class="col-12 col-sm-auto">
                    <q-btn flat color="primary" no-caps label="Reset" @click="resetForm" />
                  </div>
                </div>
              </q-form>
            </q-card-section>
          </q-card>
        </div>

        <div class="col-12 col-xl-5">
          <q-card class="surface-card info-card">
            <q-card-section>
              <div class="text-overline accent-text">Setup checklist</div>
              <div class="text-h6 text-weight-bold">What this profile feeds</div>
            </q-card-section>
            <q-list separator>
              <q-item>
                <q-item-section avatar>
                  <q-icon name="receipt_long" color="primary" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>Invoices</q-item-label>
                  <q-item-label caption>Restaurant snapshot is saved into every order invoice.</q-item-label>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section avatar>
                  <q-icon name="storefront" color="primary" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>Branding</q-item-label>
                  <q-item-label caption>Logo and branch names appear throughout the POS layout.</q-item-label>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section avatar>
                  <q-icon name="devices" color="primary" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>Responsive use</q-item-label>
                  <q-item-label caption>The same profile supports desktop counter and mobile service views.</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, reactive, ref } from 'vue';
import { useQuasar } from 'quasar';

import { useRestaurantStore } from '@/stores/restaurantStore';

const $q = useQuasar();
const restaurantStore = useRestaurantStore();

const formRef = ref(null);
const logoFile = ref(null);
const branchDraft = ref('');
const isEditing = ref(!restaurantStore.profile);

const requiredRule = (value) => Boolean(String(value ?? '').trim()) || 'This field is required.';

const createEmptyState = () => ({
  name: restaurantStore.profile?.name || '',
  logo: restaurantStore.profile?.logo || '',
  address: restaurantStore.profile?.address || '',
  phone: restaurantStore.profile?.phone || '',
  branches: restaurantStore.profile?.branches ? [...restaurantStore.profile.branches] : [],
});

const formState = reactive(createEmptyState());

const hasRestaurant = computed(() => restaurantStore.hasRestaurant);

function syncFromStore() {
  Object.assign(formState, createEmptyState());
  branchDraft.value = '';
  logoFile.value = null;
}

function startEditing() {
  syncFromStore();
  isEditing.value = true;
}

function addBranch() {
  const branch = branchDraft.value.trim();

  if (!branch) {
    return;
  }

  if (!formState.branches.includes(branch)) {
    formState.branches.push(branch);
  }

  branchDraft.value = '';
}

function removeBranch(branch) {
  formState.branches = formState.branches.filter((entry) => entry !== branch);
}

function resetForm() {
  syncFromStore();
  formRef.value?.resetValidation();

  if (restaurantStore.profile) {
    isEditing.value = false;
  }
}

function handleLogoSelection(file) {
  if (!file) {
    formState.logo = restaurantStore.profile?.logo || '';
    return;
  }

  const reader = new FileReader();

  reader.onload = (event) => {
    formState.logo = event.target?.result || '';
  };

  reader.readAsDataURL(file);
}

function clearLogo() {
  logoFile.value = null;
  formState.logo = '';
}

async function saveRestaurant() {
  const isValid = await formRef.value?.validate();

  if (!isValid) {
    return;
  }

  if (!formState.branches.length) {
    $q.notify({
      type: 'warning',
      message: 'Add at least one branch name before saving.',
    });
    return;
  }

  restaurantStore.saveRestaurant(formState);
  isEditing.value = false;

  $q.notify({
    type: 'positive',
    message: 'Restaurant information saved.',
  });
}

function confirmDelete() {
  $q.dialog({
    title: 'Delete restaurant info',
    message: 'This removes the saved setup from Local Storage.',
    cancel: true,
    persistent: true,
  }).onOk(() => {
    restaurantStore.deleteRestaurant();
    syncFromStore();
    isEditing.value = true;

    $q.notify({
      type: 'positive',
      message: 'Restaurant information deleted.',
    });
  });
}
</script>

<style scoped>
.form-card,
.info-card {
  border-radius: 28px;
}

.logo-preview {
  max-width: 180px;
  height: 140px;
  border-radius: 20px;
}
</style>
