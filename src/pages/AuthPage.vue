<template>
  <div class="app-shell auth-shell">
    <div class="auth-backdrop"></div>

    <div class="auth-topbar">
      <div class="text-subtitle2 text-weight-bold">RestoSuite POS</div>
      <div class="row items-center q-gutter-sm">
        <span class="section-caption">Theme</span>
        <ThemeSwitch />
      </div>
    </div>

    <div class="auth-grid">
      <section class="auth-copy">
        <q-chip square class="soft-chip" icon="table_restaurant" label="Restaurant Management + Retail POS" />
        <h1 class="auth-title">Run your counter, kitchen, and invoices from one responsive Quasar dashboard.</h1>
        <p class="auth-description">
          Register staff locally, set up restaurant details, manage menu items, place orders, and print clean invoices without any backend.
        </p>

        <div class="auth-stat-grid">
          <q-card flat class="surface-card stat-card">
            <q-card-section>
              <div class="text-overline accent-text">Local first</div>
              <div class="text-h5 text-weight-bold">100%</div>
              <div class="section-caption">Users, items, orders, and theme settings persist in Local Storage.</div>
            </q-card-section>
          </q-card>

          <q-card flat class="surface-card stat-card">
            <q-card-section>
              <div class="text-overline accent-text">Built for service</div>
              <div class="text-h5 text-weight-bold">Responsive</div>
              <div class="section-caption">Optimized for desktop counters and mobile order-taking.</div>
            </q-card-section>
          </q-card>
        </div>
      </section>

      <section class="auth-form-shell">
        <AuthCard />
      </section>
    </div>
  </div>
</template>

<script setup>
import AuthCard from '@/components/auth/AuthCard.vue';
import ThemeSwitch from '@/components/layout/ThemeSwitch.vue';
</script>

<style scoped>
.auth-shell {
  position: relative;
  overflow: hidden;
  padding: 28px;
}

.auth-backdrop {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 15% 18%, rgba(217, 107, 34, 0.22), transparent 28%),
    radial-gradient(circle at 84% 80%, rgba(61, 119, 255, 0.16), transparent 24%);
  pointer-events: none;
}

.auth-topbar {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.auth-grid {
  position: relative;
  z-index: 1;
  min-height: calc(100vh - 100px);
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(340px, 520px);
  gap: 32px;
  align-items: center;
}

.auth-copy {
  max-width: 720px;
}

.auth-title {
  margin: 18px 0 12px;
  font-size: clamp(2.5rem, 4vw, 4.3rem);
  line-height: 1.02;
}

.auth-description {
  font-size: 1.08rem;
  line-height: 1.7;
  color: var(--app-muted);
  max-width: 620px;
}

.auth-stat-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  margin-top: 28px;
}

.stat-card {
  border-radius: 24px;
}

.auth-form-shell {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 1023px) {
  .auth-grid {
    grid-template-columns: 1fr;
  }

  .auth-form-shell {
    justify-content: flex-start;
  }
}

@media (max-width: 767px) {
  .auth-shell {
    padding: 16px;
  }

  .auth-topbar {
    flex-direction: column;
    align-items: flex-start;
  }

  .auth-stat-grid {
    grid-template-columns: 1fr;
  }
}
</style>
