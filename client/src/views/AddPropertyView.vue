<template>
  <div class="form-page">
    <div class="form-header">
      <router-link to="/dashboard" class="back-link">← Dashboard</router-link>
      <h1>Add New Property</h1>
    </div>
    <form @submit.prevent="handleSubmit" class="property-form">
      <div class="form-grid">
        <div class="form-group span2">
          <label>Property Title *</label>
          <input v-model="form.title" type="text" required class="form-input" placeholder="e.g. Modern Luxury Villa" />
        </div>
        <div class="form-group">
          <label>Type *</label>
          <select v-model="form.type" required class="form-select">
            <option value="sale">For Sale</option>
            <option value="rent">For Rent</option>
          </select>
        </div>
        <div class="form-group">
          <label>Category *</label>
          <select v-model="form.category" required class="form-select">
            <option value="villa">Villa</option>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
          </select>
        </div>
        <div class="form-group">
          <label>Price *</label>
          <input v-model="form.price" type="number" required class="form-input" placeholder="e.g. 250000" />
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
          <input v-model="form.location" type="text" required class="form-input" placeholder="e.g. Kigali, Gasabo" />
        </div>
        <div class="form-group span2">
          <label>Full Address</label>
          <input v-model="form.address" type="text" class="form-input" placeholder="e.g. KG 11 Ave, Kigali" />
        </div>
        <div class="form-group">
          <label>Bedrooms *</label>
          <input v-model="form.bedrooms" type="number" min="0" required class="form-input" />
        </div>
        <div class="form-group">
          <label>Bathrooms *</label>
          <input v-model="form.bathrooms" type="number" min="0" required class="form-input" />
        </div>
        <div class="form-group">
          <label>Area (m²)</label>
          <input v-model="form.area" type="number" min="0" class="form-input" />
        </div>
        <div class="form-group">
          <label>Featured</label>
          <select v-model="form.featured" class="form-select">
            <option :value="false">No</option>
            <option :value="true">Yes</option>
          </select>
        </div>
        <div class="form-group span2">
          <label>Description *</label>
          <textarea v-model="form.description" rows="5" required class="form-textarea" placeholder="Describe the property..." />
        </div>
        <div class="form-group span2">
          <label>Image URLs (one per line)</label>
          <textarea v-model="imagesRaw" rows="4" class="form-textarea" placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg" />
        </div>
        <div class="form-group span2">
          <label>Features (comma separated)</label>
          <input v-model="featuresRaw" type="text" class="form-input" placeholder="Pool, Garden, Garage" />
        </div>
        <div class="form-group">
          <label>Latitude</label>
          <input v-model="form.lat" type="number" step="any" class="form-input" placeholder="-1.9441" />
        </div>
        <div class="form-group">
          <label>Longitude</label>
          <input v-model="form.lng" type="number" step="any" class="form-input" placeholder="30.0619" />
        </div>
      </div>
      <p v-if="error" class="form-error">{{ error }}</p>
      <div class="form-actions">
        <router-link to="/dashboard" class="btn-ghost">Cancel</router-link>
        <button type="submit" class="btn-primary" :disabled="saving">{{ saving ? 'Saving...' : 'Add Property' }}</button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { usePropertiesStore } from '../stores/properties';

const router = useRouter();
const auth = useAuthStore();
const propStore = usePropertiesStore();
const saving = ref(false);
const error = ref('');
const imagesRaw = ref('');
const featuresRaw = ref('');

const form = ref({
  title: '', type: 'sale', category: 'house', price: '', currency: 'USD',
  location: '', address: '', bedrooms: '', bathrooms: '', area: '',
  description: '', featured: false, lat: -1.9441, lng: 30.0619,
});

async function handleSubmit() {
  saving.value = true;
  error.value = '';
  try {
    const images = imagesRaw.value.split('\n').map(s => s.trim()).filter(Boolean);
    const features = featuresRaw.value.split(',').map(s => s.trim()).filter(Boolean);
    if (!images.length) images.push('https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800');
    await propStore.addProperty({
      ...form.value,
      price: Number(form.value.price),
      bedrooms: Number(form.value.bedrooms),
      bathrooms: Number(form.value.bathrooms),
      area: Number(form.value.area),
      images, features,
      userId: auth.user.id,
      sellerName: auth.user.name,
      sellerPhone: auth.user.phone || '',
      sellerEmail: auth.user.email,
    });
    router.push('/dashboard');
  } catch (e) {
    error.value = 'Failed to add property. Please try again.';
  } finally {
    saving.value = false;
  }
}
</script>
