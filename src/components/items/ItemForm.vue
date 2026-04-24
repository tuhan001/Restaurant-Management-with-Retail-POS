<template>
  <q-form ref="formRef" class="column q-gutter-md" @submit.prevent="handleSubmit">
    <q-input
      v-model="formState.name"
      label="Item Name"
      filled
      lazy-rules
      :rules="[requiredRule]"
    />
    <q-input
      v-model="formState.category"
      label="Category"
      filled
      lazy-rules
      :rules="[requiredRule]"
    />
    <q-input
      v-model.number="formState.price"
      label="Price"
      type="number"
      min="0"
      step="0.01"
      filled
      lazy-rules
      :rules="[requiredRule, priceRule]"
    />

    <div class="row q-col-gutter-sm">
      <div class="col-12 col-sm-auto">
        <q-btn
          class="full-width"
          type="submit"
          color="primary"
          unelevated
          no-caps
          :label="submitLabel"
        />
      </div>
      <div v-if="showCancel" class="col-12 col-sm-auto">
        <q-btn class="full-width" flat color="primary" no-caps label="Cancel" @click="handleCancel" />
      </div>
    </div>
  </q-form>
</template>

<script setup>
import { reactive, ref, watch } from 'vue';

const props = defineProps({
  initialItem: {
    type: Object,
    default: null,
  },
  submitLabel: {
    type: String,
    default: 'Save Item',
  },
  showCancel: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['cancel', 'submit']);

const formRef = ref(null);

const createEmptyState = () => ({
  id: '',
  name: '',
  category: '',
  price: null,
});

const formState = reactive(createEmptyState());

const requiredRule = (value) => value !== null && value !== '' || 'This field is required.';
const priceRule = (value) => Number(value) > 0 || 'Price must be greater than zero.';

function syncForm() {
  Object.assign(formState, createEmptyState(), props.initialItem ? { ...props.initialItem } : {});
}

watch(
  () => props.initialItem,
  () => {
    syncForm();
  },
  {
    deep: true,
    immediate: true,
  }
);

async function handleSubmit() {
  const isValid = await formRef.value?.validate();

  if (!isValid) {
    return;
  }

  emit('submit', {
    ...formState,
    price: Number(formState.price),
  });

  if (!props.initialItem?.id) {
    Object.assign(formState, createEmptyState());
    formRef.value?.resetValidation();
  }
}

function handleCancel() {
  syncForm();
  emit('cancel');
}
</script>
