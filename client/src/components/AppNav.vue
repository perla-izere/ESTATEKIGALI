<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <router-link to="/" class="nav-logo">EstateKigali</router-link>

    <div class="nav-links" :class="{ open: menuOpen }">
      <router-link to="/" @click="menuOpen=false">Home</router-link>
      <router-link to="/listings" @click="menuOpen=false">Listings</router-link>
      <template v-if="auth.isLoggedIn">
        <router-link to="/favorites" @click="menuOpen=false">Saved</router-link>
        <router-link to="/messages" @click="menuOpen=false">Messages</router-link>
        <router-link to="/dashboard" @click="menuOpen=false">Dashboard</router-link>
        <button class="nav-btn outline" @click="handleLogout">Logout</button>
      </template>
      <template v-else>
        <router-link to="/login" class="nav-btn outline" @click="menuOpen=false">Login</router-link>
        <router-link to="/register" class="nav-btn solid" @click="menuOpen=false">Sign Up</router-link>
      </template>
      <button class="currency-toggle" @click="props.store?.toggleCurrency()">
        {{ propStore.currency === 'USD' ? '$ USD' : 'RWF' }}
      </button>
    </div>

    <button class="hamburger" @click="menuOpen = !menuOpen">
      <span /><span /><span />
    </button>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { usePropertiesStore } from '../stores/properties';

const auth = useAuthStore();
const propStore = usePropertiesStore();
const router = useRouter();
const isScrolled = ref(false);
const menuOpen = ref(false);

function handleLogout() {
  auth.logout();
  menuOpen.value = false;
  router.push('/');
}

function onScroll() { isScrolled.value = window.scrollY > 40; }
onMounted(() => window.addEventListener('scroll', onScroll));
onUnmounted(() => window.removeEventListener('scroll', onScroll));
</script>
