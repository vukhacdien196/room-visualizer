<template>
  <div class="flex flex-col gap-2">
    <!-- banner -->
    <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" :showItemNavigatorsOnHover="true"
      :showItemNavigators="true" :showThumbnails="false" :autoPlay="true" :transitionInterval="2000">
      <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt"
          style="max-height: calc(100vh - 1rem); width: 100%; object-fit: cover; display: block;" />
      </template>
    </Galleria>
    <section class="py-9">
      <AboutUs />
    </section>
    <section>
      các nội dung khác
    </section>
  </div>
</template>

<script setup>
import Galleria from 'primevue/galleria';
import { BannerService } from '@/services/BannerService';
import AboutUs from '@/components/layouts/landing/AboutUs.vue';
const images = ref();
const responsiveOptions = ref([
  {
    breakpoint: '991px',
    numVisible: 4
  },
  {
    breakpoint: '767px',
    numVisible: 3
  },
  {
    breakpoint: '575px',
    numVisible: 1
  }
]);


onMounted(() => {
  BannerService.getImages().then((data) => (images.value = data));
});


</script>

<style lang="scss" scoped>
.list-brand{
  .box-brand {
    width: 54%;
    min-height: 300px;

    background: linear-gradient(0deg, #fff 0%, #dbe7ee 100%);


    &.left {
      padding: 20px;
      border-radius: 0 30vw 30vw 0;
    }

    &.right {
      padding: 20px;
      border-radius: 30vw 0 0 30vw;
      align-self: flex-end;
    }
  }
}


</style>
