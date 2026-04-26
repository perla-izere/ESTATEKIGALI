<template>
  <div class="listings-page">
    <div class="listings-header">
      <h1>Saved Properties</h1>
      <p>{{ favoriteProperties.length }} saved</p>
    </div>
    <div v-if="loading" class="loading-state">Loading...</div>
    <div v-else-if="!favoriteProperties.length" class="empty-state">
      <p>No saved properties yet.</p>
      <router-link to="/listings" class="btn-primary">Browse Properties</router-link>
    </div>
    <div v-else class="properties-grid full">
      <PropertyCard v-for="p in favoriteProperties" :key="p.id" :property="p" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useFavoritesStore } from '../stores/favorites';
import { getProperty } from '../api';
import PropertyCard from '../components/PropertyCard.vue';

const auth = useAuthStore();
const favStore = useFavoritesStore();
const loading = ref(false);
const favoriteProperties = ref([]);

onMounted(async () => {
  loading.value = true;
  await favStore.fetchFavorites(auth.user.id);
  const results = await Promise.all(favStore.favorites.map(f => getProperty(f.propertyId).then(r => r.data).catch(() => null)));
  favoriteProperties.value = results.filter(Boolean);
  loading.value = false;
});
</script>
