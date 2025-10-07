import PrimeVue from "primevue/config";
import AnimateOnScroll from "primevue/animateonscroll";
import ConfirmationService from "primevue/confirmationservice";
import StyleClass from "primevue/styleclass";
import ToastService from "primevue/toastservice";
import { defineNuxtPlugin } from "nuxt/app";
import Tooltip from "primevue/tooltip";

export default defineNuxtPlugin((nuxtApp) => {
  // nuxtApp.vueApp.use(PrimeVue, {
  //   //unstyled: true,
  //   theme: {
  //     preset: 'none',
  //     options: {
  //       darkModeSelector: ".app-dark",
  //     },
  //   },
  // });

  // Optional features
  nuxtApp.vueApp.directive("styleclass", StyleClass);
  nuxtApp.vueApp.directive("animateonscroll", AnimateOnScroll);
  nuxtApp.vueApp.directive("tooltip", Tooltip);
  nuxtApp.vueApp.use(ToastService);
  nuxtApp.vueApp.use(ConfirmationService);
});
