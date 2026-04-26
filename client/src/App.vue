<template>
  <div class="app">
    <AppNav />
    <main class="main-content">
      <router-view />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import AppNav from './components/AppNav.vue';
import AppFooter from './components/AppFooter.vue';
</script>
