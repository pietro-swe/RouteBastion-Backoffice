import { createRouter, createWebHistory } from 'vue-router';
import { authGuard } from './guards/auth-guard';
import LoginPage from '@/pages/LoginPage.vue';
import { RoutePaths } from '@/shared/enums';

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: RoutePaths.Login,
    },
    {
      path: RoutePaths.Login,
      name: 'login',
      component: LoginPage,
    },
    {
      path: RoutePaths.Dashboard,
      name: 'dashboard',
      beforeEnter: authGuard,
      redirect: { name: RoutePaths.Dashboard },
      children: [
        {
          path: '',
          name: 'dashboard-main',
          component: () => import('@/pages/Dashboard/MainPage.vue'),
        },
        {
          path: 'customers',
          name: 'customers',
          component: () => import('@/pages/Dashboard/CustomersPage.vue'),
        },
        {
          path: 'api-providers',
          name: 'api-providers',
          component: () => import('@/pages/Dashboard/ApiProvidersPage.vue'),
        },
        {
          path: 'settings',
          name: 'settings',
          component: () => import('@/pages/Dashboard/SettingsPage.vue'),
        },
      ],
    },
  ],
});
