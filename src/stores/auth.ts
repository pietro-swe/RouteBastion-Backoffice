import { RoutePaths } from '@/shared/enums';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';

type LoginSchema = {
  username: string;
  password: string;
};

type LoginReturn = [Error | null, LoginSchema | null];

export const useAuthStore = defineStore('Auth', () => {
  const router = useRouter();

  const isAuthenticated = ref<boolean>(false);

  const isAuthenticatedGetter = computed(() => isAuthenticated.value);

  function isValidUser(payload: LoginSchema): boolean {
    return payload.username === 'pietro' && payload.password === '240521';
  }

  function login(payload: LoginSchema): LoginReturn {
    if (!isValidUser(payload)) {
      return [new Error('Invalid username or password, please try again'), null];
    }

    isAuthenticated.value = true;

    return [null, payload];
  }

  function logout() {
    isAuthenticated.value = false;
    router.push({ path: RoutePaths.Login });
  }

  return {
    isAuthenticated: isAuthenticatedGetter,
    login,
    logout,
  };
});
