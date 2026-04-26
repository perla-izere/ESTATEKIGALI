<template>
  <div class="detail-page" v-if="property">
    <!-- Gallery -->
    <div class="gallery">
      <img :src="property.images[activeImg]" :alt="property.title" class="gallery-main" />
      <div class="gallery-thumbs" v-if="property.images.length > 1">
        <img
          v-for="(img, i) in property.images"
          :key="i"
          :src="img"
          :class="{ active: activeImg === i }"
          @click="activeImg = i"
        />
      </div>
    </div>

    <div class="detail-layout">
      <!-- Main Info -->
      <div class="detail-main">
        <div class="detail-top">
          <div>
            <div class="detail-badges">
              <span class="badge" :class="property.type">{{ property.type === 'sale' ? 'For Sale' : 'For Rent' }}</span>
              <span class="badge cat">{{ property.category }}</span>
            </div>
            <h1 class="detail-title">{{ property.title }}</h1>
            <p class="detail-location">📍 {{ property.address }}</p>
          </div>
          <div class="detail-price-block">
            <div class="detail-price">{{ propStore.formatPrice(property.price, property.currency) }}</div>
            <button @click="toggleFav" class="fav-btn-lg" :class="{ active: isFav }">
              {{ isFav ? '♥ Saved' : '♡ Save' }}
            </button>
          </div>
        </div>

        <div class="detail-stats">
          <div class="dstat"><strong>{{ property.bedrooms }}</strong><span>Bedrooms</span></div>
          <div class="dstat"><strong>{{ property.bathrooms }}</strong><span>Bathrooms</span></div>
          <div class="dstat"><strong>{{ property.area }}m²</strong><span>Area</span></div>
          <div class="dstat"><strong>{{ property.category }}</strong><span>Type</span></div>
        </div>

        <div class="detail-section">
          <h3>Description</h3>
          <p class="detail-desc">{{ property.description }}</p>
        </div>

        <div class="detail-section" v-if="property.features?.length">
          <h3>Features & Amenities</h3>
          <div class="features-grid">
            <span v-for="f in property.features" :key="f" class="feature-tag">✓ {{ f }}</span>
          </div>
        </div>

        <!-- Google Map -->
        <div class="detail-section">
          <h3>Location</h3>
          <div class="map-container">
            <iframe
              :src="`https://www.google.com/maps/embed/v1/place?key=AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFMBWY&q=${property.lat},${property.lng}&zoom=15`"
              width="100%"
              height="300"
              style="border:0; border-radius:8px;"
              allowfullscreen
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <aside class="detail-sidebar">
        <!-- Seller Info -->
        <div class="seller-card">
          <h3>Listed by</h3>
          <div class="seller-info">
            <div class="seller-avatar">{{ property.sellerName?.[0] }}</div>
            <div>
              <strong>{{ property.sellerName }}</strong>
              <p>{{ property.sellerPhone }}</p>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="contact-card">
          <h3>Contact Seller</h3>
          <div v-if="msgSent" class="msg-success">✅ Message sent! The seller will contact you soon.</div>
          <form v-else @submit.prevent="sendMessage" class="contact-form">
            <input v-model="msg.name" type="text" placeholder="Your name" required class="form-input" />
            <input v-model="msg.email" type="email" placeholder="Your email" required class="form-input" />
            <input v-model="msg.phone" type="text" placeholder="Your phone" class="form-input" />
            <textarea v-model="msg.body" rows="4" placeholder="I'm interested in this property..." required class="form-textarea" />
            <button type="submit" class="btn-primary full" :disabled="sending">
              {{ sending ? 'Sending...' : 'Send Message' }}
            </button>
          </form>
        </div>
      </aside>
    </div>
  </div>

  <div v-else-if="loading" class="loading-page">Loading property...</div>
  <div v-else class="error-page">Property not found.</div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { getProperty, createMessage } from '../api';
import { usePropertiesStore } from '../stores/properties';
import { useFavoritesStore } from '../stores/favorites';
import { useAuthStore } from '../stores/auth';

const route = useRoute();
const propStore = usePropertiesStore();
const favStore = useFavoritesStore();
const auth = useAuthStore();
const property = ref(null);
const loading = ref(true);
const activeImg = ref(0);
const msgSent = ref(false);
const sending = ref(false);
const msg = ref({ name: auth.user?.name || '', email: auth.user?.email || '', phone: '', body: '' });

const isFav = computed(() => auth.isLoggedIn && favStore.isFavorite(route.params.id, auth.user?.id));

async function toggleFav() {
  if (!auth.isLoggedIn) return;
  await favStore.toggle(route.params.id, auth.user.id);
}

async function sendMessage() {
  sending.value = true;
  try {
    await createMessage({
      id: Date.now().toString(),
      propertyId: property.value.id,
      propertyTitle: property.value.title,
      sellerId: property.value.userId,
      senderName: msg.value.name,
      senderEmail: msg.value.email,
      senderPhone: msg.value.phone,
      body: msg.value.body,
      createdAt: new Date().toISOString(),
      read: false,
    });
    msgSent.value = true;
  } finally {
    sending.value = false;
  }
}

onMounted(async () => {
  try {
    const res = await getProperty(route.params.id);
    property.value = res.data;
    if (auth.isLoggedIn) await favStore.fetchFavorites(auth.user.id);
  } finally {
    loading.value = false;
  }
});
</script>
