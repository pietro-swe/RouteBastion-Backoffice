import '@/styles/globals.css';

import { createApp } from 'vue';
import { createPinia } from 'pinia';
import PrimeVue, { type PrimeVueConfiguration } from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import ToastService from 'primevue/toastservice';

import App from './App.vue';
import { router } from './routing/router';

const app = createApp(App);

const primeVueConf: PrimeVueConfiguration = {
  ripple: true,
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: '.app-dark',
    },
  },
};

app.use(createPinia());
app.use(router);
app.use(PrimeVue, primeVueConf);
app.use(ToastService);

app.mount('#app');
