<template>
  <div class="property-card" @click="$router.push(`/property/${property.id}`)">
    <div class="card-image">
      <img :src="property.images[0]" :alt="property.title" loading="lazy" />
      <div class="card-badges">
        <span class="badge" :class="property.type">{{ property.type === 'sale' ? 'For Sale' : 'For Rent' }}</span>
        <span v-if="property.featured" class="badge featured">Featured</span>
      </div>
      <button class="fav-btn" @click.stop="toggleFav" :class="{ active: isFav }">
        {{ isFav ? '♥' : '♡' }}
      </button>
    </div>
    <div class="card-body">
      <div class="card-price">{{ propStore.formatPrice(property.price, property.currency) }}</div>
      <h3 class="card-title">{{ property.title }}</h3>
      <p class="card-location">📍 {{ property.location }}</p>
      <div class="card-stats">
        <span>🛏 {{ property.bedrooms }} bed</span>
        <span>🚿 {{ property.bathrooms }} bath</span>
        <span>📐 {{ property.area }}m²</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { usePropertiesStore } from '../stores/properties';
import { useFavoritesStore } from '../stores/favorites';
import { useAuthStore } from '../stores/auth';

const props = defineProps({ property: Object });
const propStore = usePropertiesStore();
const favStore = useFavoritesStore();
const auth = useAuthStore();

const isFav = computed(() => auth.isLoggedIn && favStore.isFavorite(props.property.id, auth.user?.id));

async function toggleFav() {
  if (!auth.isLoggedIn) return;
  await favStore.toggle(props.property.id, auth.user.id);
}
</script>
