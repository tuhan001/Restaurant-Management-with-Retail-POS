<template>
  <q-card class="surface-card auth-card">
    <q-card-section class="q-pb-none">
      <div class="text-overline accent-text">{{ isRegistering ? 'Create account' : 'Secure sign in' }}</div>
      <div class="text-h4 text-weight-bold q-mt-xs">
        {{ isRegistering ? 'Register your team access' : 'Login to your POS control room' }}
      </div>
      <div class="section-caption q-mt-sm">
        {{ isRegistering ? 'Registration stays in this view and is stored locally.' : 'Use a registered email and password to continue.' }}
      </div>
    </q-card-section>

    <q-card-section>
      <q-slide-transition>
        <q-form
          v-if="!isRegistering"
          ref="loginFormRef"
          class="column q-gutter-md"
          @submit.prevent="handleLogin"
        >
          <q-input
            v-model="loginForm.email"
            label="Email"
            type="email"
            autocomplete="email"
            filled
            lazy-rules
            :rules="[requiredRule, emailRule]"
          />
          <q-input
            v-model="loginForm.password"
            label="Password"
            :type="passwordVisibility.login ? 'text' : 'password'"
            autocomplete="current-password"
            filled
            lazy-rules
            :rules="[requiredRule]"
          >
            <template #append>
              <q-icon
                :name="passwordVisibility.login ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="togglePasswordVisibility('login')"
              />
            </template>
          </q-input>

          <q-btn
            type="submit"
            color="primary"
            size="lg"
            class="full-width"
            unelevated
            no-caps
            :loading="submitting"
            label="Login"
          />
        </q-form>
      </q-slide-transition>

      <q-slide-transition>
        <q-form
          v-if="isRegistering"
          ref="registerFormRef"
          class="column q-gutter-md"
          @submit.prevent="handleRegister"
        >
          <q-input
            v-model="registerForm.name"
            label="Name"
            autocomplete="name"
            filled
            lazy-rules
            :rules="[requiredRule]"
          />
          <q-input
            v-model="registerForm.email"
            label="Email"
            type="email"
            autocomplete="email"
            filled
            lazy-rules
            :rules="[requiredRule, emailRule]"
          />
          <q-input
            v-model="registerForm.phone"
            label="Phone"
            autocomplete="tel"
            filled
            lazy-rules
            :rules="[requiredRule]"
          />
          <q-input
            v-model="registerForm.password"
            label="Password"
            :type="passwordVisibility.register ? 'text' : 'password'"
            autocomplete="new-password"
            filled
            lazy-rules
            :rules="[requiredRule, passwordRule]"
          >
            <template #append>
              <q-icon
                :name="passwordVisibility.register ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="togglePasswordVisibility('register')"
              />
            </template>
          </q-input>
          <q-input
            v-model="registerForm.confirmPassword"
            label="Confirm password"
            :type="passwordVisibility.confirm ? 'text' : 'password'"
            autocomplete="new-password"
            filled
            lazy-rules
            :rules="[requiredRule, confirmPasswordRule]"
          >
            <template #append>
              <q-icon
                :name="passwordVisibility.confirm ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="togglePasswordVisibility('confirm')"
              />
            </template>
          </q-input>

          <q-btn
            type="submit"
            color="primary"
            size="lg"
            class="full-width"
            unelevated
            no-caps
            :loading="submitting"
            label="Register"
          />
        </q-form>
      </q-slide-transition>
    </q-card-section>

    <q-separator />

    <q-card-section class="row items-center justify-between q-gutter-sm">
      <div class="section-caption">
        {{ isRegistering ? 'Already have an account?' : 'Need a new account?' }}
      </div>
      <q-btn
        flat
        color="primary"
        no-caps
        :label="isRegistering ? 'Back to login' : 'Register'"
        @click="toggleMode"
      />
    </q-card-section>
  </q-card>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useQuasar } from 'quasar';

import { useAuthStore } from '@/stores/authStore';

const $q = useQuasar();
const router = useRouter();
const authStore = useAuthStore();

const isRegistering = ref(false);
const submitting = ref(false);

const loginFormRef = ref(null);
const registerFormRef = ref(null);

const loginForm = reactive({
  email: '',
  password: '',
});

const registerForm = reactive({
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
});

const passwordVisibility = reactive({
  login: false,
  register: false,
  confirm: false,
});

const requiredRule = (value) => Boolean(String(value ?? '').trim()) || 'This field is required.';
const emailRule = (value) => /\S+@\S+\.\S+/.test(value) || 'Enter a valid email address.';
const passwordRule = (value) => String(value).length >= 6 || 'Use at least 6 characters.';
const confirmPasswordRule = (value) => value === registerForm.password || 'Passwords do not match.';

function toggleMode() {
  isRegistering.value = !isRegistering.value;
  passwordVisibility.login = false;
  passwordVisibility.register = false;
  passwordVisibility.confirm = false;
}

function togglePasswordVisibility(field) {
  passwordVisibility[field] = !passwordVisibility[field];
}

function resetRegisterForm() {
  registerForm.name = '';
  registerForm.email = '';
  registerForm.phone = '';
  registerForm.password = '';
  registerForm.confirmPassword = '';
  passwordVisibility.register = false;
  passwordVisibility.confirm = false;
  registerFormRef.value?.resetValidation?.();
}

async function handleLogin() {
  const isValid = await loginFormRef.value?.validate();

  if (!isValid) {
    return;
  }

  submitting.value = true;

  const result = authStore.login(loginForm);

  if (!result.success) {
    $q.notify({
      type: 'negative',
      message: result.message,
    });
    submitting.value = false;
    return;
  }

  $q.notify({
    type: 'positive',
    message: result.message,
  });

  await router.push({
    name: 'setup',
  });

  submitting.value = false;
}

async function handleRegister() {
  const isValid = await registerFormRef.value?.validate();

  if (!isValid) {
    return;
  }

  submitting.value = true;

  const result = authStore.register(registerForm);

  if (!result.success) {
    $q.notify({
      type: 'negative',
      message: result.message,
    });
    submitting.value = false;
    return;
  }

  $q.notify({
    type: 'positive',
    message: result.message,
  });

  loginForm.email = registerForm.email;
  loginForm.password = '';
  resetRegisterForm();
  isRegistering.value = false;

  submitting.value = false;
}
</script>

<style scoped>
.auth-card {
  width: min(100%, 520px);
  border-radius: 28px;
}
</style>
