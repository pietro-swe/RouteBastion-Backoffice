import { useAuthStore } from '@/stores/auth';
import type { NavigationGuardWithThis } from 'vue-router';

export const authGuard: NavigationGuardWithThis<void> = (_, __, next) => {
  const authStore = useAuthStore();

  if (authStore.isAuthenticated) {
    next();
  } else {
    next('/login');
  }
};
