<script setup lang="ts">
  import { RouterView } from 'vue-router';
  import { useAuthStore } from './stores/auth';
  import AuthenticatedLayout from './layouts/AuthenticatedLayout.vue';

  const auth = useAuthStore();
</script>

<template>
  <RouterView v-if="!auth.isAuthenticated" />
  <AuthenticatedLayout v-else>
    <RouterView />
  </AuthenticatedLayout>
</template>
