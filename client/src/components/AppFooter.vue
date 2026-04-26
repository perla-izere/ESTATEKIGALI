<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <span class="footer-logo">EstateKigali</span>
        <p>Rwanda's premier real estate platform. Find, buy, and sell premium properties.</p>
      </div>
      <div class="footer-links">
        <h4>Navigate</h4>
        <router-link to="/">Home</router-link>
        <router-link to="/listings">Listings</router-link>
        <router-link to="/dashboard">Dashboard</router-link>
      </div>
      <div class="footer-links">
        <h4>Account</h4>
        <router-link to="/login">Login</router-link>
        <router-link to="/register">Sign Up</router-link>
        <router-link to="/favorites">Saved Properties</router-link>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 EstateKigali. All rights reserved.</p>
    </div>
  </footer>
</template>

<script setup>
</script>
