<template>
  <div class="auth-page">
    <div class="auth-card">
      <router-link to="/" class="auth-logo">EstateKigali</router-link>
      <h2>Welcome Back</h2>
      <p class="auth-sub">Sign in to your account</p>
      <p v-if="error" class="auth-error">{{ error }}</p>
      <form @submit.prevent="handleLogin" class="auth-form">
        <div class="form-group">
          <label>Email</label>
          <input v-model="email" type="email" required class="form-input" placeholder="you@example.com" />
        </div>
        <div class="form-group">
          <label>Password</label>
          <input v-model="password" type="password" required class="form-input" placeholder="••••••••" />
        </div>
        <button type="submit" class="btn-primary full" :disabled="loading">
          {{ loading ? 'Signing in...' : 'Sign In' }}
        </button>
      </form>
      <p class="auth-switch">Don't have an account? <router-link to="/register">Sign up</router-link></p>
      <div class="demo-hint">
        <p>Demo: <strong>alice@example.com</strong> / <strong>password123</strong></p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();
const router = useRouter();
const email = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);

async function handleLogin() {
  loading.value = true;
  error.value = '';
  try {
    await auth.login(email.value, password.value);
    router.push('/dashboard');
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
}
</script>
