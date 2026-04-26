import { defineStore } from 'pinia';
import { ref } from 'vue';
import { getFavorites, createFavorite, deleteFavorite } from '../api';

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref([]);

  async function fetchFavorites(userId) {
    const res = await getFavorites({ userId });
    favorites.value = res.data;
  }

  function isFavorite(propertyId, userId) {
    return favorites.value.some(f => f.propertyId === propertyId && f.userId === userId);
  }

  async function toggle(propertyId, userId) {
    const existing = favorites.value.find(f => f.propertyId === propertyId && f.userId === userId);
    if (existing) {
      await deleteFavorite(existing.id);
      favorites.value = favorites.value.filter(f => f.id !== existing.id);
    } else {
      const res = await createFavorite({ id: Date.now().toString(), propertyId, userId, createdAt: new Date().toISOString() });
      favorites.value.push(res.data);
    }
  }

  return { favorites, fetchFavorites, isFavorite, toggle };
});
