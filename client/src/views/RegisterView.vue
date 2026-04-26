<template>
  <div class="auth-page">
    <div class="auth-card">
      <router-link to="/" class="auth-logo">EstateKigali</router-link>
      <h2>Create Account</h2>
      <p class="auth-sub">Join Rwanda's top real estate platform</p>
      <p v-if="error" class="auth-error">{{ error }}</p>
      <form @submit.prevent="handleRegister" class="auth-form">
        <div class="form-group">
          <label>Full Name</label>
          <input v-model="form.name" type="text" required class="form-input" placeholder="Your full name" />
        </div>
        <div class="form-group">
          <label>Email</label>
          <input v-model="form.email" type="email" required class="form-input" placeholder="you@example.com" />
        </div>
        <div class="form-group">
          <label>Phone</label>
          <input v-model="form.phone" type="text" class="form-input" placeholder="+250 788 000 000" />
        </div>
        <div class="form-group">
          <label>Password</label>
          <input v-model="form.password" type="password" required class="form-input" placeholder="Min 8 characters" />
        </div>
        <button type="submit" class="btn-primary full" :disabled="loading">
          {{ loading ? 'Creating...' : 'Create Account' }}
        </button>
      </form>
      <p class="auth-switch">Already have an account? <router-link to="/login">Sign in</router-link></p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();
const router = useRouter();
const form = ref({ name: '', email: '', phone: '', password: '' });
const error = ref('');
const loading = ref(false);

async function handleRegister() {
  loading.value = true;
  error.value = '';
  try {
    await auth.register(form.value.name, form.value.email, form.value.password, form.value.phone);
    router.push('/dashboard');
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
}
</script>
