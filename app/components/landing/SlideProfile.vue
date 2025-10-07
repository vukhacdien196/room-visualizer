<template>
  <div class="w-full flex justify-center items-center mt-4 ">
    <Galleria ref="galleria" v-model:activeIndex="activeIndex" :value="images" :numVisible="5"
      containerStyle="max-width: 840px" :showThumbnails="showThumbnails" :showItemNavigators="true"
      :showItemNavigatorsOnHover="true" :circular="true" :autoPlay="isAutoPlay" :transitionInterval="3000"
      :responsiveOptions="responsiveOptions" :pt="{
        root: {
          class: [{ 'flex flex-col': fullScreen }]
        },
        content: {
          class: ['relative', { 'flex-1 justify-center': fullScreen }]
        },
        thumbnails: 'absolute w-full left-0 bottom-0',
        prevButton: 'z-20 bg-gray-400',
        nextButton: 'z-20 bg-gray-400'
      }">
      <template #item="slotProps">
        <div class="relative">
          <img v-if="previousImage" :src="previousImage.itemImageSrc"
            class="outgoing absolute inset-0 w-full h-full object-cover" />
          <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt"
            :style="[{ width: !fullScreen ? '100%' : 'auto', display: !fullScreen ? 'block' : '' }, { height: !fullScreen ? '' : 'calc(100vh - 8rem)' }]" />
        </div>
      </template>
      <template #thumbnail="slotProps">
        <div class="grid gap-4 justify-center">
          <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt"
            style="display: block; width: 84px; height: auto;" />
        </div>
      </template>
      <template #footer>
        <div class="flex items-stretch bg-surface-950 text-white h-10">
          <button type="button" @click="onThumbnailButtonClick"
            class="bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3">
            <i class="pi pi-th-large"></i>
          </button>
          <button type="button" @click="toggleAutoSlide"
            class="bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3"><i
              :class="slideButtonIcon"></i></button>
          <span v-if="images" class="flex items-center gap-4 ml-3">
            <span class="text-sm">{{ activeIndex + 1 }}/{{ images.length }}</span>
            <span class="font-bold text-sm">{{ images[activeIndex].title }}</span>
            <span class="text-sm">{{ images[activeIndex].alt }}</span>
          </span>
          <button type="button" @click="toggleFullScreen"
            class="bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3 ml-auto">
            <i :class="fullScreenIcon"></i>
          </button>
        </div>
      </template>
    </Galleria>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from "vue";
import { useAnimate } from '@vueuse/core';
import { ProfileService } from '@/services/ProfileService';
import Galleria from 'primevue/galleria';
const { animate } = useAnimate();

const galleria = ref();
const images = ref();
const activeIndex = ref(0);
const showThumbnails = ref(false);
const fullScreen = ref(false);
const isAutoPlay = ref(true);
const previousImage = ref(null);

let oldIndex = 0;
watch(activeIndex, async (newVal) => {
  const direction = newVal > oldIndex ? 'next' : 'prev';
  previousImage.value = images.value[oldIndex];
  oldIndex = newVal;
  await nextTick();
  const outgoing = document.querySelector('.outgoing');
  if (outgoing) {
    const anim = direction === 'next' ? { transform: 'translateX(-100%)', opacity: 0.8 } : { transform: 'translateX(100%)', opacity: 0.8 };

    useAnimate(outgoing, anim, { duration: 800 });
    const prTimeout = setTimeout(() => {
      previousImage.value = null;
      clearTimeout(prTimeout);
    }, 800);
  }
});

onMounted(() => {
  ProfileService.getImages().then((data) => (images.value = data));
  bindDocumentListeners();
});

const toggleAutoSlide = () => {
  isAutoPlay.value = !isAutoPlay.value;
};
const onThumbnailButtonClick = () => {
  showThumbnails.value = !showThumbnails.value;
};

const responsiveOptions = ref([
  {
    breakpoint: '1300px',
    numVisible: 4
  },
  {
    breakpoint: '575px',
    numVisible: 1
  }
]);

const toggleFullScreen = () => {
  if (fullScreen.value) {
    closeFullScreen();
  } else {
    openFullScreen();
  }
};
const onFullScreenChange = () => {
  fullScreen.value = !fullScreen.value;
};
const openFullScreen = () => {
  let elem = galleria.value.$el;

  if (elem.requestFullscreen) {
    elem.requestFullscreen();
  } else if (elem.mozRequestFullScreen) {
    /* Firefox */
    elem.mozRequestFullScreen();
  } else if (elem.webkitRequestFullscreen) {
    /* Chrome, Safari & Opera */
    elem.webkitRequestFullscreen();
  } else if (elem.msRequestFullscreen) {
    /* IE/Edge */
    elem.msRequestFullscreen();
  }
};
const closeFullScreen = () => {
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.mozCancelFullScreen) {
    document.mozCancelFullScreen();
  } else if (document.webkitExitFullscreen) {
    document.webkitExitFullscreen();
  } else if (document.msExitFullscreen) {
    document.msExitFullscreen();
  }
};
const bindDocumentListeners = () => {
  document.addEventListener('fullscreenchange', onFullScreenChange);
  document.addEventListener('mozfullscreenchange', onFullScreenChange);
  document.addEventListener('webkitfullscreenchange', onFullScreenChange);
  document.addEventListener('msfullscreenchange', onFullScreenChange);
};
const unbindDocumentListeners = () => {
  document.removeEventListener('fullscreenchange', onFullScreenChange);
  document.removeEventListener('mozfullscreenchange', onFullScreenChange);
  document.removeEventListener('webkitfullscreenchange', onFullScreenChange);
  document.removeEventListener('msfullscreenchange', onFullScreenChange);
};

const fullScreenIcon = computed(() => {
  return `pi ${fullScreen.value ? 'pi-window-minimize' : 'pi-window-maximize'}`;
});
const slideButtonIcon = computed(() => {
  return `pi ${isAutoPlay.value ? 'pi-pause' : 'pi-play'}`;
});
</script>

<style scoped></style>
