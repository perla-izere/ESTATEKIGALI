<template>
  <div class="home-page">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-bg" />
      <div class="hero-content">
        <p class="hero-eyebrow">Rwanda's Premier Real Estate Platform</p>
        <h1 class="hero-title">Find Your<br /><em>Dream Home</em><br />in Kigali</h1>
        <p class="hero-sub">Discover luxury villas, modern apartments, and family homes across Kigali's finest neighborhoods.</p>

        <div class="search-bar">
          <input v-model="searchQuery" type="text" placeholder="Search by location, type..." class="search-input" @keyup.enter="goSearch" />
          <select v-model="searchType" class="search-select">
            <option value="">All Types</option>
            <option value="sale">For Sale</option>
            <option value="rent">For Rent</option>
          </select>
          <button class="search-btn" @click="goSearch">Search</button>
        </div>

        <div class="hero-stats">
          <div class="stat"><strong>500+</strong><span>Properties</span></div>
          <div class="stat"><strong>200+</strong><span>Happy Clients</span></div>
          <div class="stat"><strong>50+</strong><span>Neighborhoods</span></div>
        </div>
      </div>
    </section>

    <!-- Featured -->
    <section class="section">
      <div class="section-header">
        <h2>Featured Properties</h2>
        <router-link to="/listings" class="see-all">View All →</router-link>
      </div>
      <div v-if="loading" class="loading-grid">
        <div v-for="i in 3" :key="i" class="skeleton-card" />
      </div>
      <div v-else class="properties-grid">
        <PropertyCard v-for="p in featured" :key="p.id" :property="p" />
      </div>
    </section>

    <!-- Categories -->
    <section class="section categories-section">
      <h2>Browse by Category</h2>
      <div class="categories-grid">
        <div class="cat-card" @click="$router.push('/listings?category=villa')">
          <span class="cat-icon">🏰</span>
          <span>Villas</span>
        </div>
        <div class="cat-card" @click="$router.push('/listings?category=apartment')">
          <span class="cat-icon">🏢</span>
          <span>Apartments</span>
        </div>
        <div class="cat-card" @click="$router.push('/listings?category=house')">
          <span class="cat-icon">🏡</span>
          <span>Houses</span>
        </div>
        <div class="cat-card" @click="$router.push('/listings?type=rent')">
          <span class="cat-icon">🔑</span>
          <span>For Rent</span>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="cta-inner">
        <h2>Ready to List Your Property?</h2>
        <p>Join thousands of sellers reaching buyers across Rwanda.</p>
        <router-link to="/register" class="cta-btn">Get Started Free</router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { usePropertiesStore } from '../stores/properties';
import { useFavoritesStore } from '../stores/favorites';
import { useAuthStore } from '../stores/auth';
import PropertyCard from '../components/PropertyCard.vue';

const router = useRouter();
const propStore = usePropertiesStore();
const favStore = useFavoritesStore();
const auth = useAuthStore();
const searchQuery = ref('');
const searchType = ref('');

const loading = computed(() => propStore.loading);
const featured = computed(() => propStore.properties.filter(p => p.featured).slice(0, 3));

function goSearch() {
  const q = new URLSearchParams();
  if (searchQuery.value) q.set('q', searchQuery.value);
  if (searchType.value) q.set('type', searchType.value);
  router.push('/listings?' + q.toString());
}

onMounted(async () => {
  await propStore.fetchProperties();
  if (auth.isLoggedIn) await favStore.fetchFavorites(auth.user.id);
});
</script>
