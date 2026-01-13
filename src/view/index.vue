<template>
  <div class="bg-[#0B1B3A] text-[#EAE6FF] overflow-x-hidden relative raleway-font">
    <!-- Star background -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      <div class="absolute w-1 h-1 bg-white rounded-full animate-pulse" style="top: 15%; left: 20%; opacity: 0.7;"></div>
      <div class="absolute w-1 h-1 bg-[#7FB3FF] rounded-full" style="top: 25%; left: 65%; opacity: 0.5;"></div>
      <div class="absolute w-0.5 h-0.5 bg-white rounded-full" style="top: 40%; left: 30%; opacity: 0.3;"></div>
      <div class="absolute w-0.5 h-0.5 bg-[#7FB3FF] rounded-full animate-pulse" style="top: 60%; left: 80%; opacity: 0.6;"></div>
      <div class="absolute w-1 h-1 bg-white rounded-full" style="top: 75%; left: 45%; opacity: 0.4;"></div>
    </div>

    <CustomNavbar />

    <!-- Hero -->
    <main class="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="max-w-4xl mx-auto text-center space-y-8 py-20">
        <div
          class="absolute -z-10 w-96 h-96 rounded-full bg-gradient-to-br from-[#7FB3FF]/10 to-[#3A5A9A]/20 blur-3xl opacity-70 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        </div>

        <h1
          class="text-6xl sm:text-7xl md:text-8xl font-bold cormorant-font tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-[#FFFFFFFF] to-[#3A5A9A]">
          LUNARIS
        </h1>

        <p class="text-xl sm:text-2xl cinzel-font text-[#7FB3FF] max-w-2xl mx-auto">
          Save your dreams under the moonlight
        </p>

        <div class="pt-8 space-x-4">
          <a href="#discover"
            class="px-8 py-3 bg-white text-[#0B1B3A] rounded-full raleway-font font-medium hover:shadow-lg hover:shadow-[#7FB3FF]/30 transition-all duration-300">
            Discover
          </a>
          <a href="#journey"
            class="px-8 py-3 bg-white text-[#0B1B3A] rounded-full raleway-font font-medium hover:shadow-lg hover:shadow-[#7FB3FF]/30 transition-all duration-300">
            Begin Journey
          </a>
        </div>
      </div>

      <div class="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
        <i data-feather="chevron-down" class="text-[#7FB3FF] w-8 h-8"></i>
      </div>
    </main>

    <!-- Discover Section -->
    <section id="discover" class="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div class="grid md:grid-cols-2 gap-16 items-center">
        <div class="space-y-6">
          <h2 class="text-4xl cormorant-font font-bold text-[#FFFFFFFF]">Celestial Elegance</h2>
          <p class="raleway-font text-lg text-[#D9E6FF] leading-relaxed">
            Lunaris embodies the quiet majesty of moonlit nights, blending modern luxury with celestial wonder.
            Our creations are infused with the mystical energy of lunar cycles and stellar alignments.
          </p>
          <div class="flex space-x-4 pt-4">
            <div class="w-12 h-12 rounded-full bg-[#0B1B3A] flex items-center justify-center border border-[#3A5A9A]">
              <i data-feather="moon" class="text-[#7FB3FF]"></i>
            </div>
            <div class="w-12 h-12 rounded-full bg-[#0B1B3A] flex items-center justify-center border border-[#3A5A9A]">
              <i data-feather="star" class="text-[#7FB3FF]"></i>
            </div>
            <div class="w-12 h-12 rounded-full bg-[#0B1B3A] flex items-center justify-center border border-[#3A5A9A]">
              <i data-feather="compass" class="text-[#7FB3FF]"></i>
            </div>
          </div>
        </div>
        <div class="relative">
          <div
            class="aspect-w-16 aspect-h-9 bg-gradient-to-br from-[#0B1B3A] to-[#3A5A9A] rounded-xl overflow-hidden shadow-2xl">
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="w-64 h-64 rounded-full bg-gradient-to-br from-[#7FB3FF]/20 to-[#3A5A9A]/30 blur-xl"></div>
            </div>
            <img src="http://static.photos/nature/640x360/42" alt="Moonlit landscape"
              class="w-full h-full object-cover mix-blend-lighten opacity-90">
          </div>
        </div>
      </div>
    </section>

    <!-- Journey Section -->
    <section id="journey" class="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0B1B3A] to-[#3A5A9A]">
      <div class="max-w-4xl mx-auto text-center space-y-12">
        <h2 class="text-4xl cormorant-font font-bold text-[#FFFFFFFF]">Begin Your Lunar Journey</h2>
        <p class="raleway-font text-lg text-[#D9E6FF] max-w-3xl mx-auto">
          Join our celestial community and receive moonlit inspirations, exclusive offerings, and guided meditations
          aligned with lunar phases.
        </p>

        <form class="max-w-md mx-auto space-y-4">
          <input type="email" placeholder="Your celestial address"
            class="w-full px-6 py-3 bg-[#FFFFFFFF] border border-[#FFFFFFFF] rounded-full raleway-font focus:outline-none focus:ring-2 focus:ring-[#7FB3FF] focus:border-transparent placeholder-[#3A5A9A]">
          <button type="submit"
            class="w-full px-6 py-3 bg-white text-[#0B1B3A] rounded-full raleway-font font-medium hover:shadow-lg hover:shadow-[#7FB3FF]/30 transition-all duration-300">
            Subscribe to Moonlight
          </button>
        </form>
      </div>
    </section>

    <CustomFooter />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import feather from 'feather-icons'
import CustomNavbar from './components/costum-navbar.vue'
import CustomFooter from './components/costum-footer.vue'

onMounted(() => {
  feather.replace()
})
</script>

<style scoped>
@import '@/assets/font.css';
</style>
