<template>
  <div
    class="min-h-screen bg-gradient-to-b from-[#0B1B3A] via-[#1A2E5A] to-[#7FB3FF] text-[#EAE6FF] flex flex-col relative overflow-hidden raleway-font"
  >
    <!-- Efek Cahaya -->
    <div class="absolute inset-0 -z-10 flex items-center justify-center">
      <div
        class="w-[40rem] h-[40rem] rounded-full bg-gradient-to-br from-[#3A5A9A]/30 to-[#7FB3FF]/40 blur-3xl opacity-60"
      ></div>
    </div>

    <!-- Navbar -->
    <CostumNavbar />

    <!-- Content -->
    <main class="relative z-0 flex-1 px-6 py-10 mt-15">
      <!-- Header -->
      <div class="max-w-6xl mx-auto mb-10">
        <div class="grid grid-cols-1 sm:grid-cols-3 items-center gap-4">
          <div></div>

          <h2
            class="text-4xl cormorant-font text-white tracking-wide text-center"
          >
            Explore Inspiration
          </h2>

          <div class="flex justify-center sm:justify-end">
            <RouterLink
              to="/create-posts"
              class="bg-[#3A5A9A] hover:bg-[#7FB3FF] text-[#EAE6FF] font-semibold px-5 py-3 rounded-xl shadow-lg hover:shadow-[#7FB3FF]/40 transition-all duration-300 text-sm"
            >
              + Buat Postingan
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Grid Post -->
      <div
        v-if="postStore.posts.length > 0"
        class="grid grid-cols-2 gap-6 max-w-6xl mx-auto"
      >
        <div
          v-for="(item, index) in postStore.posts"
          :key="index"
          class="relative group rounded-3xl overflow-hidden shadow-2xl hover:scale-[1.04] hover:shadow-[#7FB3FF]/40 transition-all duration-300"
        >
          <img
            :src="getImageUrl(item)"
            :alt="item.title"
            class="w-full h-[260px] sm:h-[300px] object-cover rounded-3xl"
          />

          <!-- Overlay -->
          <div
            class="absolute inset-0 bg-gradient-to-b from-[#0B1B3A]/90 via-[#1A2E5A]/70 to-[#7FB3FF]/40 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col items-center justify-center text-center px-4"
          >
            <h3
              class="cormorant-font text-xl sm:text-2xl text-[#7FB3FF] mb-2 tracking-wide group-hover:scale-90 transition-transform duration-300"
            >
              {{ item.title }}
            </h3>

            <p
              class="cinzel-font text-xs sm:text-sm text-[#EAE6FF] leading-snug max-w-[85%] group-hover:scale-95 transition-transform duration-300"
            >
              {{ item.description }}
            </p>

            <RouterLink
              :to="`/detail-posts/${item.slug}`"
              class="mt-3 py-2 px-5 rounded-lg bg-[#3A5A9A] hover:bg-[#7FB3FF] text-[#EAE6FF] text-xs sm:text-sm transition-all duration-300 group-hover:scale-90"
            >
              Detail Post
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Jika belum ada data -->
      <div v-else class="text-center py-20">
        <p class="text-xl text-[#EAE6FF]/70 font-medium tracking-wide">
          Belum ada photo yang di-upload
        </p>
      </div>
    </main>
  </div>
</template>

<script setup>
// Import modul yang dibutuhkan
import { ref, onMounted } from 'vue'                 // ref untuk data reaktif, onMounted untuk hook saat komponen dimuat
import CostumNavbar from './components/costum-navbar.vue' // Navbar kustom
import { usePostStore } from '@/store/usePostStore'
const postStore = usePostStore()

// Fungsi untuk mengambil gambar pertama dari setiap post
// Jika post memiliki array images, ambil image pertama dan tambahkan prefix URL server
// Jika tidak ada gambar, kembalikan placeholder image
const getImageUrl = (item) => {
  const baseUrl = import.meta.env.VITE_API_URL || ''
  if (item.images && item.images.length > 0) {
    return `${baseUrl}/${item.images[0].image}`
  }
  return 'https://via.placeholder.com/400x300?text=No+Image'
}


// Lifecycle hook onMounted
// Fungsi ini dijalankan sekali saat komponen selesai dimuat
// Tujuannya: mengambil semua post dari backend
onMounted(() => {
  postStore.fetchPosts()
})
</script>

<style scoped>
@import '@/assets/font.css';
</style>
