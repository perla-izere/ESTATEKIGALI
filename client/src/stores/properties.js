import { defineStore } from 'pinia';
import { ref } from 'vue';
import * as api from '../api';

export const usePropertiesStore = defineStore('properties', () => {
  const properties = ref([]);
  const loading = ref(false);
  const currency = ref('USD');

  const RWF_RATE = 1350;

  function formatPrice(price, curr) {
    if (currency.value === 'RWF') {
      const rwf = curr === 'USD' ? price * RWF_RATE : price;
      return 'RWF ' + rwf.toLocaleString();
    } else {
      const usd = curr === 'RWF' ? Math.round(price / RWF_RATE) : price;
      return '$' + usd.toLocaleString();
    }
  }

  async function fetchProperties(params = {}) {
    loading.value = true;
    try {
      const res = await api.getProperties(params);
      properties.value = res.data;
    } finally {
      loading.value = false;
    }
  }

  async function fetchMyProperties(userId) {
    loading.value = true;
    try {
      const res = await api.getProperties({ userId });
      properties.value = res.data;
    } finally {
      loading.value = false;
    }
  }

  async function addProperty(data) {
    const res = await api.createProperty({ ...data, id: Date.now().toString(), createdAt: new Date().toISOString(), status: 'active' });
    return res.data;
  }

  async function editProperty(id, data) {
    const res = await api.updateProperty(id, data);
    return res.data;
  }

  async function removeProperty(id) {
    await api.deleteProperty(id);
    properties.value = properties.value.filter(p => p.id !== id);
  }

  function toggleCurrency() {
    currency.value = currency.value === 'USD' ? 'RWF' : 'USD';
  }

  return { properties, loading, currency, formatPrice, fetchProperties, fetchMyProperties, addProperty, editProperty, removeProperty, toggleCurrency };
});
