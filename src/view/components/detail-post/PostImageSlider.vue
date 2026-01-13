<template>
  <div class="relative rounded-3xl overflow-hidden bg-[#0B1B3A]/40 flex justify-center items-center">
    
    <!-- GAMBAR UTAMA -->
    <!-- Ditampilkan jika images ada dan tidak kosong -->
    <img
      v-if="images && images.length"
      :src="getImageUrl(images[currentIndex].image)"   
      alt="Gambar post"
      class="main-image transition-all duration-500 rounded-3xl"
      @load="checkImageSize"                         
    />

    <!-- TOMBOL SLIDER SEBELAH KIRI -->
    <button
      @click="$emit('prev')"                         
      class="absolute left-3 top-1/2 -translate-y-1/2 bg-[#3A5A9A]/60 hover:bg-[#3A5A9A]/80 p-2 rounded-full text-[#EAE6FF]"
    >
      ⟵
    </button>

    <!-- TOMBOL SLIDER SEBELAH KANAN -->
    <button
      @click="$emit('next')"
      class="absolute right-3 top-1/2 -translate-y-1/2 bg-[#3A5A9A]/60 hover:bg-[#3A5A9A]/80 p-2 rounded-full text-[#EAE6FF]"
    >
      ⟶
    </button>

    <!-- INDIKATOR SLIDE (DOTS) -->
    <div class="absolute bottom-4 flex justify-center w-full space-x-2">
      <span
        v-for="(img, i) in images"                    
        :key="i"
        @click="$emit('go-to', i)"                    
        class="w-3 h-3 rounded-full cursor-pointer transition-all duration-300"
        :class="i === currentIndex                     
          ? 'bg-[#7FB3FF]'
          : 'bg-[#3A5A9A]/50 hover:bg-[#7FB3FF]/60'"
      ></span>
    </div>
  </div>
</template>

<script setup>
/* Props untuk gambar & index slide aktif */
defineProps({
  images: Array,
  currentIndex: Number
})

/* Emit event ke parent untuk kontrol slider */
defineEmits(['prev', 'next', 'go-to'])

/* Dapatkan URL gambar dari backend */
const getImageUrl = (path) => {
  const baseUrl = import.meta.env.VITE_API_URL || "";
  return path ? `${baseUrl}/${path}` : "/default-image.png";
};

/* Cek apakah gambar landscape atau portrait untuk styling yang lebih pas */
const checkImageSize = (e) => {
  const img = e.target
  const ratio = img.naturalWidth / img.naturalHeight

  // Jika lebar jauh lebih besar daripada tinggi → landscape
  if (ratio > 1.5) img.classList.add('landscape')
  else img.classList.remove('landscape')
}
</script>

<style scoped>
@import '@/assets/font.css';

/* Gambar default */
.main-image {
  max-height: 480px;        /* Batas tinggi normal */
  width: auto;
  height: auto;
  object-fit: contain;      /* Biar tidak ter-crop */
  display: block;
  margin: 0 auto;           /* Tengah */
}

/* Styling khusus gambar landscape supaya tidak kepotong */
.main-image.landscape {
  max-height: 380px;
  object-fit: contain;
  margin-left: 20px;
}
</style>
