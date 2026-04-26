import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import HomeView from '../views/HomeView.vue';
import ListingsView from '../views/ListingsView.vue';
import PropertyDetailView from '../views/PropertyDetailView.vue';
import LoginView from '../views/LoginView.vue';
import RegisterView from '../views/RegisterView.vue';
import DashboardView from '../views/DashboardView.vue';
import AddPropertyView from '../views/AddPropertyView.vue';
import EditPropertyView from '../views/EditPropertyView.vue';
import FavoritesView from '../views/FavoritesView.vue';
import MessagesView from '../views/MessagesView.vue';

const routes = [
  { path: '/', component: HomeView },
  { path: '/listings', component: ListingsView },
  { path: '/property/:id', component: PropertyDetailView },
  { path: '/login', component: LoginView },
  { path: '/register', component: RegisterView },
  { path: '/dashboard', component: DashboardView, meta: { requiresAuth: true } },
  { path: '/dashboard/add', component: AddPropertyView, meta: { requiresAuth: true } },
  { path: '/dashboard/edit/:id', component: EditPropertyView, meta: { requiresAuth: true } },
  { path: '/favorites', component: FavoritesView, meta: { requiresAuth: true } },
  { path: '/messages', component: MessagesView, meta: { requiresAuth: true } },
];

const router = createRouter({ history: createWebHistory(), routes });

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    next('/login');
  } else {
    next();
  }
});

export default router;
