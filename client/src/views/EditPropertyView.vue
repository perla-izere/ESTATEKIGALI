<template>
  <div class="form-page" v-if="form">
    <div class="form-header">
      <router-link to="/dashboard" class="back-link">← Dashboard</router-link>
      <h1>Edit Property</h1>
    </div>
    <form @submit.prevent="handleSubmit" class="property-form">
      <div class="form-grid">
        <div class="form-group span2">
          <label>Property Title *</label>
          <input v-model="form.title" type="text" required class="form-input" />
        </div>
        <div class="form-group">
          <label>Type *</label>
          <select v-model="form.type" class="form-select">
            <option value="sale">For Sale</option>
            <option value="rent">For Rent</option>
          </select>
        </div>
        <div class="form-group">
          <label>Category *</label>
          <select v-model="form.category" class="form-select">
            <option value="villa">Villa</option>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
          </select>
        </div>
        <div class="form-group">
          <label>Price *</label>
          <input v-model="form.price" type="number" required class="form-input" />
        </div>
        <div class="form-group">
          <label>Currency</label>
          <select v-model="form.currency" class="form-select">
            <option value="USD">USD</option>
            <option value="RWF">RWF</option>
          </select>
        </div>
        <div class="form-group span2">
          <label>Location *</label>
          <input v-model="form.location" type="text" required class="form-input" />
        </div>
        <div class="form-group span2">
          <label>Full Address</label>
          <input v-model="form.address" type="text" class="form-input" />
        </div>
        <div class="form-group">
          <label>Bedrooms</label>
          <input v-model="form.bedrooms" type="number" class="form-input" />
        </div>
        <div class="form-group">
          <label>Bathrooms</label>
          <input v-model="form.bathrooms" type="number" class="form-input" />
        </div>
        <div class="form-group">
          <label>Area (m²)</label>
          <input v-model="form.area" type="number" class="form-input" />
        </div>
        <div class="form-group">
          <label>Status</label>
          <select v-model="form.status" class="form-select">
            <option value="active">Active</option>
            <option value="sold">Sold</option>
            <option value="rented">Rented</option>
          </select>
        </div>
        <div class="form-group span2">
          <label>Description</label>
          <textarea v-model="form.description" rows="5" class="form-textarea" />
        </div>
        <div class="form-group span2">
          <label>Image URLs (one per line)</label>
          <textarea v-model="imagesRaw" rows="4" class="form-textarea" />
        </div>
        <div class="form-group span2">
          <label>Features (comma separated)</label>
          <input v-model="featuresRaw" type="text" class="form-input" />
        </div>
      </div>
      <p v-if="error" class="form-error">{{ error }}</p>
      <div class="form-actions">
        <router-link to="/dashboard" class="btn-ghost">Cancel</router-link>
        <button type="submit" class="btn-primary" :disabled="saving">{{ saving ? 'Saving...' : 'Save Changes' }}</button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getProperty } from '../api';
import { usePropertiesStore } from '../stores/properties';

const route = useRoute();
const router = useRouter();
const propStore = usePropertiesStore();
const form = ref(null);
const imagesRaw = ref('');
const featuresRaw = ref('');
const saving = ref(false);
const error = ref('');

async function handleSubmit() {
  saving.value = true;
  error.value = '';
  try {
    const images = imagesRaw.value.split('\n').map(s => s.trim()).filter(Boolean);
    const features = featuresRaw.value.split(',').map(s => s.trim()).filter(Boolean);
    await propStore.editProperty(route.params.id, { ...form.value, images, features, price: Number(form.value.price) });
    router.push('/dashboard');
  } catch {
    error.value = 'Failed to save changes.';
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  const res = await getProperty(route.params.id);
  form.value = res.data;
  imagesRaw.value = (res.data.images || []).join('\n');
  featuresRaw.value = (res.data.features || []).join(', ');
});
</script>
