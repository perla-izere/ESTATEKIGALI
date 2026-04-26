import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { getUsers, createUser } from '../api';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('re_user') || 'null'));

  const isLoggedIn = computed(() => !!user.value);

  async function login(email, password) {
    const res = await getUsers();
    const found = res.data.find(u => u.email === email && u.password === password);
    if (!found) throw new Error('Invalid email or password');
    user.value = found;
    localStorage.setItem('re_user', JSON.stringify(found));
    return found;
  }

  async function register(name, email, password, phone) {
    const res = await getUsers();
    if (res.data.find(u => u.email === email)) throw new Error('Email already exists');
    const newUser = {
      id: Date.now().toString(),
      name, email, password, phone,
      avatar: '',
      createdAt: new Date().toISOString(),
    };
    await createUser(newUser);
    user.value = newUser;
    localStorage.setItem('re_user', JSON.stringify(newUser));
    return newUser;
  }

  function logout() {
    user.value = null;
    localStorage.removeItem('re_user');
  }

  return { user, isLoggedIn, login, register, logout };
});
