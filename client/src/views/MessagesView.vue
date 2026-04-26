<template>
  <div class="dashboard-page">
    <div class="dashboard-header">
      <h1>Messages</h1>
      <p>Inquiries from potential buyers</p>
    </div>
    <div v-if="loading" class="loading-state">Loading...</div>
    <div v-else-if="!messages.length" class="empty-dash">
      <p>No messages yet.</p>
    </div>
    <div v-else class="messages-full">
      <div v-for="m in messages" :key="m.id" class="message-card">
        <div class="msg-header">
          <div class="msg-avatar">{{ m.senderName?.[0] }}</div>
          <div>
            <strong>{{ m.senderName }}</strong>
            <span>{{ m.senderEmail }}</span>
            <span v-if="m.senderPhone">· {{ m.senderPhone }}</span>
          </div>
          <span class="msg-date">{{ new Date(m.createdAt).toLocaleDateString() }}</span>
        </div>
        <div class="msg-property-tag">Re: {{ m.propertyTitle }}</div>
        <p class="msg-body-full">{{ m.body }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import { getMessages } from '../api';

const auth = useAuthStore();
const messages = ref([]);
const loading = ref(false);

onMounted(async () => {
  loading.value = true;
  const res = await getMessages({ sellerId: auth.user.id });
  messages.value = res.data;
  loading.value = false;
});
</script>
