<template>
  <div class="flex-col min-h-screen about-us-page">
    <div class="h-20 bg-teal-600 opacity-50"></div>
    <LazyLandingSlideProfile />
  </div>
</template>

<script setup>


</script>

<style scoped lang="scss">
.about-us-page {
}

.custom-galleria {
  :deep(.p-galleria-item) {
    height: 600px;
  }

  :deep(.p-galleria-thumbnail-item) {
    width: 80px;
    height: 60px;
    margin: 0 5px;
  }
}

.book-slider {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.single-image {
  width: 100%;
  height: 100%;
}

.book-pages {
  position: relative;
  width: 100%;
  height: 100%;
}

.book-page {
  position: absolute;
  top: 0;
  width: 50%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease, z-index 0.5s ease;
}

.book-page-prev {
  left: 0;
  transform: rotateY(0deg);
  z-index: 1;
  transform-origin: right center;
}

.book-page-current {
  right: 0;
  transform: rotateY(0deg);
  z-index: 2;
  transform-origin: left center;
  box-shadow: -10px 0 20px rgba(0, 0, 0, 0.3);
}

.thumbnail-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 4px;
}
</style>
