<template>
  <q-dialog
    :model-value="modelValue"
    maximized
    transition-show="slide-up"
    transition-hide="slide-down"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <q-card class="invoice-dialog-card">
      <q-card-section class="row items-center justify-between q-pa-lg">
        <div>
          <div class="section-heading">Invoice Preview</div>
          <div class="section-caption">View the full invoice, then print or download it.</div>
        </div>

        <q-btn flat round dense icon="close" @click="$emit('update:modelValue', false)" />
      </q-card-section>

      <q-separator />

      <q-card-section class="invoice-dialog-body">
        <InvoiceDocument v-if="order" :order="order" />
      </q-card-section>

      <q-separator />

      <q-card-actions class="q-pa-lg invoice-dialog-actions">
        <div class="invoice-dialog-actions__primary">
          <q-btn
            flat
            color="secondary"
            icon="update"
            no-caps
            :label="order?.status === 'upcoming' ? 'Move to Previous' : 'Move to Upcoming'"
            @click="$emit('toggle-status', order)"
          />
        </div>

        <div class="invoice-dialog-actions__secondary">
          <q-btn flat color="primary" icon="download" no-caps label="Download Invoice" @click="$emit('download', order)" />
          <q-btn flat color="primary" icon="print" no-caps label="Print Invoice" @click="$emit('print', order)" />
          <q-btn color="primary" unelevated no-caps label="Close" @click="$emit('update:modelValue', false)" />
        </div>
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import InvoiceDocument from '@/components/invoices/InvoiceDocument.vue';

defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  order: {
    type: Object,
    default: null,
  },
});

defineEmits(['download', 'print', 'toggle-status', 'update:modelValue']);
</script>

<style scoped>
.invoice-dialog-card {
  background: var(--app-bg);
}

.invoice-dialog-body {
  min-height: 0;
  overflow: auto;
}

.invoice-dialog-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.invoice-dialog-actions__primary,
.invoice-dialog-actions__secondary {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

@media (max-width: 767px) {
  .invoice-dialog-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .invoice-dialog-actions__primary,
  .invoice-dialog-actions__secondary {
    width: 100%;
  }

  .invoice-dialog-actions :deep(.q-btn) {
    width: 100%;
    justify-content: flex-start;
  }
}
</style>
