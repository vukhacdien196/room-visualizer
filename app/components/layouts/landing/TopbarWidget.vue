<template>
  <nav
    :class="['fixed left-1/2 -translate-x-1/2 w-full z-[1000] transition-all duration-300 flex items-center justify-between nav-header ', isScrolled ? 'top-0 bg-surface-50 dark:bg-surface-900 text-surface-900 dark:text-surface-0 opacity-80' : 'top-0 text-surface-0']">
    <div class="ml-4 flex items-center gap-1" @click="goToHome" style="cursor: pointer;">
      <img src="/Logo.png" alt="logo" class="h-16 w-16 lg:h-20 lg:w-20" />
      <span class="text-2xl font-bold hidden lg:inline-block">Sao Vàng</span>
    </div>
    <Button class="lg:!hidden" text rounded
      v-styleclass="{ selector: '@next', enterFromClass: 'hidden bg-surface-200', enterActiveClass: 'animate-scalein', leaveToClass: 'hidden', leaveActiveClass: 'animate-fadeout', hideOnOutsideClick: true }">
      <i class="pi pi-bars !text-2xl"></i>
    </Button>
    <div
      :class="['items-center lg:bg-transparent grow justify-between hidden w-auto lg:flex absolute lg:static left-0 top-full px-12 lg:px-0 z-20 rounded-border wrap-menu', isScrolled ? 'scrolled' : '']">
      <ul
        class="flex-1 list-none p-0 pl-4 m-0 flex lg:items-center select-none flex-col lg:flex-row cursor-pointer gap-8 uppercase">
        <li>
          <a @click="goToAboutUs" class="px-0 py-4  font-medium">
            <span>Giới thiệu</span>
          </a>
        </li>
        <li>
          <a @click="goTo('/product')" class="px-0 py-4  font-medium ">
            <span>Sản phẩm</span>
          </a>
        </li>
        <li>
          <a @click="smoothScroll('highlights')" class="px-0 py-4  font-medium ">
            <span>Dự án</span>
          </a>
        </li>
        <li>
          <a @click="smoothScroll('pricing')" class="px-0 py-4  font-medium ">
            <span>Kênh phân phối</span>
          </a>
        </li>
        <li>
          <a @click="smoothScroll('hero')" class="px-0 py-4  font-medium ">
            <span>Thư viện</span>
          </a>
        </li>
        <li>
          <a @click="smoothScroll('hero')" class="px-0 py-4  font-medium ">
            <span>Truyền thông</span>
          </a>
        </li>
        <li>
          <a @click="smoothScroll('hero')" class="px-0 py-4  font-medium ">
            <span>Liên hệ</span>
          </a>
        </li>
      </ul>
      <div class="flex border-t lg:border-t-0 border-surface py-4 lg:py-0 mt-4 lg:mt-0 gap-2">
        <Button text rounded icon="pi pi-search">
        </Button>
        <Button text rounded icon="pi pi-globe" >
        </Button>
      </div>
    </div>
  </nav>
  <!-- thông tin liên hệ -->
  <div
    :class="['fixed z-[1000] transition-all duration-300 flex gap-2 bg-transparent p-3 rounded-lg shadow-lg', isScrolled ? 'right-4 top-1/2 -translate-y-1/2 flex-col' : 'bottom-4 right-4 -translate-x-1/2 flex-row']">
    <Button raised :label="isScrolled ? '' : '0109972821'" rounded @click="goToContact" icon="pi pi-phone">
    </Button>
    <Button :label="isScrolled ? '' : 'Tự thiết kế'" raised rounded @click="goToRoom" icon="pi pi-palette">
    </Button>
  </div>

</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import Button from 'primevue/button';
const isScrolled = ref(false);

const handleScroll = () => {
  const navHeight = 90; // 5.625rem
  const threshold = navHeight * 2 / 3;
  isScrolled.value = window.scrollY > threshold;
};

const goToContact = () => {
  // Smooth scroll to contact section or navigate to contact page
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  } else {
    // Fallback to navigate to about-us page or contact page
    navigateTo('/about-us');
  }
};

const goToRoom = () => {
  navigateTo('/room');
};

const goToAboutUs = () => {
  navigateTo('/about-us');
};
const goToHome = () => {
  navigateTo('/');
};
const goTo = (path) => {
  navigateTo(path);
};

const smoothScroll = (targetId) => {
  const targetElement = document.getElementById(targetId);
  if (targetElement) {
    targetElement.scrollIntoView({ behavior: 'smooth' });
  }
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style lang="scss" scoped>
.wrap-menu {
  max-width: 1200px;
  padding: 0.75rem 2vw;
  border-radius: 60px 0 0 60px;
  //backdrop-filter: blur(5px);
  min-height: 5.625rem;

  &.scrolled {
    backdrop-filter: none;
    background: transparent;
  }
}
</style>
