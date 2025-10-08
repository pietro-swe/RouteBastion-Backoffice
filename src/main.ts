import "@/styles/globals.css";

import { createApp } from "vue";
import { createPinia } from "pinia";
import PrimeVue, { type PrimeVueConfiguration } from "primevue/config";
import Aura from "@primeuix/themes/aura";
import ToastService from "primevue/toastservice";

import App from "./App.vue";
import { router } from "./router";

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(PrimeVue, {
  ripple: true,
  theme: {
    preset: Aura,
  },
} as PrimeVueConfiguration);
app.use(ToastService);

app.mount("#app");
