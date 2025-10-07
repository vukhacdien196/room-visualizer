<template>
  <div class="w-full min-h-screen flex flex-col">

    <!-- Loading screen cho router root -->
    <div v-if="isLoading && route.path === '/'"
      class="fixed inset-0 bg-white dark:bg-surface-950 flex items-center justify-center z-50">
      <!-- Loading Content -->
      <div class="text-center relative z-10">
        <!-- Vòng tròn xoay -->
        <div class="loading-circles">
          <div class="circle circle-1"></div>
          <div class="circle circle-2"></div>
        </div>

        <!-- Logo -->
        <div class="logo-container">
          <img src="/Logo.png" alt="Logo" class="w-32 h-32 mx-auto mb-4 animate-pulse" />
        </div>
      </div>
      <StarsBg></StarsBg>
    </div>

    <section v-else>
      <TopbarWidget />
    </section>
    <main v-if="!isLoading || route.path !== '/'" class="bg-surface-50 dark:bg-surface-900 flex-1">
      <slot />
      <ScrollTop />
    </main>
    <FooterWidget v-if="!isLoading || route.path !== '/'" />
  </div>
</template>
<script setup>
import StarsBg from '~/components/ui/StarsBg.vue';
import TopbarWidget from '@/components/layouts/landing/TopbarWidget.vue';
import FooterWidget from '@/components/layouts/landing/FooterWidget.vue';
import ScrollTop from 'primevue/scrolltop'
const route = useRoute();
const isLoading = ref(true);

onMounted(() => {
  if (route.path === '/') {
    //Simulate loading time
    setTimeout(() => {
      isLoading.value = false;
    }, 800); // 2 giây loading
  } else {
    isLoading.value = false;
  }
});
</script>

<style scoped>
.loading-circles {
  position: relative;
  width: 200px;
  height: 200px;
  margin: 0 auto 1rem;
}

.circle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border: 3px solid transparent;
  border-radius: 50%;
  animation: spin 2s linear infinite;
}

.circle-1 {
  width: 160px;
  height: 160px;
  border-top: 3px solid var(--ui-primary);
  animation-duration: 1.5s;
}

.circle-2 {
  width: 180px;
  height: 180px;
  border-top: 3px solid var(--ui-secondary, #6c757d);
  animation-duration: 2s;
  animation-direction: reverse;
}

.logo-container {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 20;
}

@keyframes spin {
  0% {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  100% {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}
</style>
