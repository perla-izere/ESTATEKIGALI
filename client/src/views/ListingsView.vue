<template>
  <div class="listings-page">
    <div class="listings-header">
      <h1>Properties</h1>
      <p>{{ filtered.length }} properties found</p>
    </div>

    <div class="listings-layout">
      <!-- Filters Sidebar -->
      <aside class="filters-panel" :class="{ open: filtersOpen }">
        <div class="filters-header">
          <h3>Filters</h3>
          <button @click="resetFilters" class="reset-btn">Reset</button>
        </div>

        <div class="filter-group">
          <label>Search</label>
          <input v-model="filters.q" type="text" placeholder="Location, title..." class="filter-input" />
        </div>

        <div class="filter-group">
          <label>Type</label>
          <select v-model="filters.type" class="filter-select">
            <option value="">All</option>
            <option value="sale">For Sale</option>
            <option value="rent">For Rent</option>
          </select>
        </div>

        <div class="filter-group">
          <label>Category</label>
          <select v-model="filters.category" class="filter-select">
            <option value="">All</option>
            <option value="villa">Villa</option>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
          </select>
        </div>

        <div class="filter-group">
          <label>Min Bedrooms</label>
          <select v-model="filters.minBeds" class="filter-select">
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </div>

        <div class="filter-group">
          <label>Max Price (USD)</label>
          <input v-model="filters.maxPrice" type="number" placeholder="No limit" class="filter-input" />
        </div>

        <div class="filter-group">
          <label>Sort By</label>
          <select v-model="filters.sort" class="filter-select">
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </aside>

      <!-- Results -->
      <div class="listings-results">
        <div class="results-toolbar">
          <button class="filter-toggle-btn" @click="filtersOpen = !filtersOpen">
            ⚙ Filters
          </button>
          <button class="currency-toggle-btn" @click="propStore.toggleCurrency()">
            {{ propStore.currency === 'USD' ? 'Show RWF' : 'Show USD' }}
          </button>
        </div>

        <div v-if="propStore.loading" class="loading-grid">
          <div v-for="i in 6" :key="i" class="skeleton-card" />
        </div>
        <div v-else-if="!filtered.length" class="empty-state">
          <p>No properties found. Try adjusting your filters.</p>
          <button @click="resetFilters" class="btn-primary">Clear Filters</button>
        </div>
        <div v-else class="properties-grid">
          <PropertyCard v-for="p in filtered" :key="p.id" :property="p" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { usePropertiesStore } from '../stores/properties';
import { useFavoritesStore } from '../stores/favorites';
import { useAuthStore } from '../stores/auth';
import PropertyCard from '../components/PropertyCard.vue';

const route = useRoute();
const propStore = usePropertiesStore();
const favStore = useFavoritesStore();
const auth = useAuthStore();
const filtersOpen = ref(false);

const filters = ref({
  q: route.query.q || '',
  type: route.query.type || '',
  category: route.query.category || '',
  minBeds: '',
  maxPrice: '',
  sort: 'newest',
});

const filtered = computed(() => {
  let list = [...propStore.properties];
  if (filters.value.q) {
    const q = filters.value.q.toLowerCase();
    list = list.filter(p => p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q));
  }
  if (filters.value.type) list = list.filter(p => p.type === filters.value.type);
  if (filters.value.category) list = list.filter(p => p.category === filters.value.category);
  if (filters.value.minBeds) list = list.filter(p => p.bedrooms >= Number(filters.value.minBeds));
  if (filters.value.maxPrice) {
    list = list.filter(p => {
      const usd = p.currency === 'RWF' ? p.price / 1350 : p.price;
      return usd <= Number(filters.value.maxPrice);
    });
  }
  if (filters.value.sort === 'newest') list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  else if (filters.value.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (filters.value.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  return list;
});

function resetFilters() {
  filters.value = { q: '', type: '', category: '', minBeds: '', maxPrice: '', sort: 'newest' };
}

onMounted(async () => {
  await propStore.fetchProperties();
  if (auth.isLoggedIn) await favStore.fetchFavorites(auth.user.id);
});
</script>
