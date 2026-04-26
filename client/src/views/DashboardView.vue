<template>
  <div class="dashboard-page">
    <div class="dashboard-header">
      <div>
        <h1>Dashboard</h1>
        <p>Welcome back, {{ auth.user?.name }}</p>
      </div>
      <router-link to="/dashboard/add" class="btn-primary">+ Add Property</router-link>
    </div>

    <div class="dashboard-stats">
      <div class="dash-stat"><strong>{{ myProperties.length }}</strong><span>Listings</span></div>
      <div class="dash-stat"><strong>{{ myMessages.length }}</strong><span>Messages</span></div>
      <div class="dash-stat"><strong>{{ activeCount }}</strong><span>Active</span></div>
    </div>

    <div class="dashboard-section">
      <h2>My Listings</h2>
      <div v-if="loading" class="loading-state">Loading...</div>
      <div v-else-if="!myProperties.length" class="empty-dash">
        <p>No listings yet.</p>
        <router-link to="/dashboard/add" class="btn-primary">Add Your First Property</router-link>
      </div>
      <div v-else class="dash-listings">
        <div v-for="p in myProperties" :key="p.id" class="dash-listing-row">
          <img :src="p.images[0]" :alt="p.title" class="dash-thumb" />
          <div class="dash-listing-info">
            <strong>{{ p.title }}</strong>
            <span>{{ p.location }}</span>
            <span class="dash-price">{{ propStore.formatPrice(p.price, p.currency) }}</span>
          </div>
          <div class="dash-listing-actions">
            <span class="status-badge" :class="p.status">{{ p.status }}</span>
            <router-link :to="`/property/${p.id}`" class="action-btn">View</router-link>
            <router-link :to="`/dashboard/edit/${p.id}`" class="action-btn">Edit</router-link>
            <button @click="confirmDelete(p)" class="action-btn danger">Delete</button>
          </div>
        </div>
      </div>
    </div>

    <div class="dashboard-section">
      <h2>Recent Messages</h2>
      <div v-if="!myMessages.length" class="empty-dash"><p>No messages yet.</p></div>
      <div v-else class="messages-list">
        <div v-for="m in myMessages" :key="m.id" class="message-row">
          <div class="msg-sender">{{ m.senderName }}</div>
          <div class="msg-property">Re: {{ m.propertyTitle }}</div>
          <div class="msg-body">{{ m.body }}</div>
          <div class="msg-date">{{ new Date(m.createdAt).toLocaleDateString() }}</div>
        </div>
      </div>
    </div>

    <!-- Delete Confirm Modal -->
    <div v-if="deleteTarget" class="modal-overlay" @click.self="deleteTarget=null">
      <div class="modal">
        <h3>Delete Property?</h3>
        <p>Are you sure you want to delete "{{ deleteTarget.title }}"? This cannot be undone.</p>
        <div class="modal-actions">
          <button @click="deleteTarget=null" class="btn-ghost">Cancel</button>
          <button @click="doDelete" class="btn-danger">Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import { usePropertiesStore } from '../stores/properties';
import { getMessages } from '../api';

const auth = useAuthStore();
const propStore = usePropertiesStore();
const loading = computed(() => propStore.loading);
const myProperties = computed(() => propStore.properties);
const activeCount = computed(() => myProperties.value.filter(p => p.status === 'active').length);
const myMessages = ref([]);
const deleteTarget = ref(null);

function confirmDelete(p) { deleteTarget.value = p; }

async function doDelete() {
  await propStore.removeProperty(deleteTarget.value.id);
  deleteTarget.value = null;
}

onMounted(async () => {
  await propStore.fetchMyProperties(auth.user.id);
  const res = await getMessages({ sellerId: auth.user.id });
  myMessages.value = res.data.slice(0, 10);
});
</script>
