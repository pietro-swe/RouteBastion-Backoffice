<script setup lang="ts">
  import { RoutePaths } from '@/shared/enums';
  import { useAuthStore } from '@/stores/auth';
  import Button from 'primevue/button';
  import { RouterLink } from 'vue-router';

  const auth = useAuthStore();

  function onLogoutClick() {
    auth.logout();
  }
</script>

<template>
  <div class="flex h-screen w-screen flex-row">
    <aside class="flex h-full w-64 flex-col gap-8 bg-gray-800 p-4 text-white">
      <h1 class="text-2xl font-bold">RouteBastion BackOffice</h1>

      <nav>
        <ul class="flex flex-col gap-4">
          <li class="flex flex-row items-center gap-2 font-semibold">
            <i class="pi pi-home"></i>
            <RouterLink :to="RoutePaths.Dashboard">Home</RouterLink>
          </li>
          <li class="flex flex-row items-center gap-2 font-semibold">
            <i class="pi pi-id-card"></i>
            <RouterLink :to="RoutePaths.Customers">Customers</RouterLink>
          </li>
          <li class="flex flex-row items-center gap-2 font-semibold">
            <i class="pi pi-cloud"></i>
            <RouterLink :to="RoutePaths.ApiProviders">API Providers</RouterLink>
          </li>
          <li class="flex flex-row items-center gap-2 font-semibold">
            <i class="pi pi-cog"></i>
            <RouterLink :to="RoutePaths.Settings">Settings</RouterLink>
          </li>
        </ul>
      </nav>

      <div class="mt-auto">
        <Button
          class="w-full"
          icon="pi pi-sign-out"
          label="Logout"
          aria-label="Logout"
          @click="onLogoutClick"
        />
      </div>
    </aside>
    <main class="flex flex-1 flex-col bg-zinc-500 p-8">
      <slot />
    </main>
  </div>
</template>
