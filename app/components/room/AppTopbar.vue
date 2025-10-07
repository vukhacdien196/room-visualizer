<template>
  <div class="absolute top-2 left-5 z-50">
    <div class="relative bg-transparent p-3 rounded-lg shadow-lg flex flex-col items-center gap-4 hover:bg-surface-100 transition-opacity">
      <h1 class="text-lg font-semibold">Room Visualizer</h1>
      <div v-show="toggleMenu">
        <Menu class="bg-transparent" :model="items" />
      </div>
      <!-- Add more topbar content here if needed -->
      <Button type="button" icon="pi pi-ellipsis-v" @click="toggle" />

    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Menu from 'primevue/menu';
import Button from 'primevue/button';

const toggleMenu = ref(false);

const items = [
  { label: 'Chọn phòng', icon: 'pi pi-table' },
  { label: 'Hướng dẫn sử dụng', icon: 'pi pi-bookmark' },
  { label: 'Thông tin', icon: 'pi pi-info-circle' },
  { label: 'Lưu và chia sẻ', icon: 'pi pi-save' }
];


const toggle = () => {
  toggleMenu.value = !toggleMenu.value;
};
</script>

<style lang="scss" scoped>

</style>