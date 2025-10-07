<template>
  <div class="relative z-20 landing-container py-8">
    <!-- Background Image -->
    <div class="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
      style="background-image: url('/landing/footer/footer-bg.jpg');">
    </div>
    <!-- Dark Overlay -->
    <div class="absolute inset-0 bg-black opacity-30"></div>

    <!-- Content -->
    <div class="relative z-10 container mx-auto px-4 transform transition-all duration-1000 ease-out text-white">
      <div class="max-w-4xl transform transition-all duration-1000 ease-out delay-200">
        <!-- Company Name -->
        <h2
          class="text-3xl md:text-4xl font-bold mb-6 leading-tight transform transition-all duration-1000 ease-out delay-300">
          CÔNG TY TNHH TẬP ĐOÀN SAO VÀNG CERAMICS
        </h2>

        <!-- Address -->
        <p class="text-lg mb-8 text-gray-200 transform transition-all duration-1000 ease-out delay-500">
          Lô 17, Cụm Công Nghiệp Lại Yên, Xã Sơn Đồng, Thành phố Hà Nội, Việt Nam
        </p>

        <!-- Contact Information -->
        <div
          class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 transform transition-all duration-1000 ease-out delay-700">
          <div>
            <!-- Main Phone -->
            <div class="flex items-center mb-4">

            </div>

            <!-- Sales Department -->
            <div class="mb-3">

            </div>
          </div>

          <div>
            <!-- Export Department -->
            <div class="mb-3">

            </div>

            <!-- Project Department -->
            <div class="mb-3">

            </div>
          </div>
        </div>

        <!-- Social Media Icons -->
        <div class="flex space-x-4 mb-8 transform transition-all duration-1000 ease-out delay-900">
          <a href="#"
            class="w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors transform hover:scale-110">
            <i class="pi pi-facebook"></i>
          </a>
          <a href="#"
            class="w-12 h-12 bg-red-600 hover:bg-red-700 rounded-lg flex items-center justify-center transition-colors transform hover:scale-110">
            <i class="pi pi-youtube"></i>
          </a>
        </div>
      </div>

      <!-- Copyright -->
      <div ref="copyrightSection"
        class="border-t border-gray-600 pt-6 mt-8 copyright-section opacity-0 transform translate-y-4 transition-all duration-1000 ease-out delay-1000 hidden">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <p class="text-gray-300 text-sm mb-4 md:mb-0 font-semibold tracking-wide">
            © 2025 CERAMICS GOLD STAR GROUP COMPANY LIMITED. DEVELOPED BY MTCONAN
          </p>
        </div>
      </div>
    </div>
  </div>
  <ScrollTop />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
const copyrightSection = ref(null)

const handleScroll = () => {
  if (!copyrightSection.value) return

  const scrollTop = window.pageYOffset || document.documentElement.scrollTop
  const windowHeight = window.innerHeight
  const documentHeight = document.documentElement.scrollHeight

  // Trigger animation when scrolled to bottom of page (95% of document height)
  if (scrollTop + windowHeight >= documentHeight * 0.95) {
    copyrightSection.value.classList.add('animate-in')
    copyrightSection.value.classList.remove('opacity-0', 'translate-y-4', 'hidden')
  }else {
    copyrightSection.value.classList.add('opacity-0', 'translate-y-4', 'hidden')
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  // Trigger on load in case already in viewport
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style lang="scss" scoped>

</style>
