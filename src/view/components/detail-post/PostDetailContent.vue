<template>
  <div class="flex flex-col space-y-6">

    <!-- HEADER -->
    <div class="flex justify-between items-center">
      <router-link
        to="/"
        class="bg-[#3A5A9A]/60 hover:bg-[#3A5A9A]/80 text-[#EAE6FF] font-semibold py-2 px-5 rounded-full transition-all"
      >
        ⟵ Kembali
      </router-link>

      <button
        class="bg-[#7FB3FF] hover:bg-[#9FD0FF] text-[#0B1B3A] font-bold py-2 px-6 rounded-full shadow-lg transition-all"
      >
        Simpan
      </button>
    </div>

    <!-- JUDUL -->
    <h1 class="text-3xl cormorant-font font-semibold mb-3">
      {{ post.title }}
    </h1>

    <!-- DESKRIPSI -->
    <p class="text-[#B9C8EB] text-sm leading-relaxed cinzel-font whitespace-pre-line">
      {{ post.description }}
    </p>

    <!-- TOMBOL LIKE / DOWNLOAD / LAPOR -->
    <div class="flex space-x-4 mt-4">
      <button
        @click="$emit('toggleLike')"
        class="flex items-center space-x-2 bg-[#3A5A9A]/50 hover:bg-[#3A5A9A]/70 px-4 py-2 rounded-full transition-all"
      >
        <span :class="isLiked ? 'text-pink-400' : 'text-[#EAE6FF]'">❤️</span>
        <span>{{ isLiked ? 'Disukai' : 'Suka' }}</span>
      </button>

      <button
        @click="$emit('download')"
        class="flex items-center space-x-2 bg-[#7FB3FF]/90 hover:bg-[#9FD0FF] text-[#0B1B3A] px-4 py-2 rounded-full transition-all"
      >
        ⬇️ <span>Download</span>
      </button>

      <button
        @click="openModal = true"
        class="flex items-center space-x-2 bg-red-500/70 hover:bg-red-500 text-white px-4 py-2 rounded-full transition-all"
      >
        ⚠️ <span>Laporkan</span>
      </button>
    </div>

    <!-- PROFIL USER -->
    <div class="flex items-center space-x-3 border-t border-[#FFFFFF]/30 pt-4 mt-4">
      <img
        :src="post.user?.profile_picture ? getImageUrl(`storage/${post.user.profile_picture}`) : '/default-avatar.png'"
        class="w-10 h-10 rounded-full object-cover"
      />
      <div>
        <p class="font-semibold text-[#EAE6FF]">
          {{ post.user?.username }}
        </p>
        <p class="text-[#9FB4D9] text-sm">
          {{
            new Date(post.created_at).toLocaleDateString('id-ID', {
              day: '2-digit',
              month: 'long',
              year: 'numeric'
            })
          }}
        </p>
      </div>
    </div>

    <!-- 🎯 MODAL LAPORKAN -->
    <div
      v-if="openModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[999]"
    >
      <div
        class="bg-[#1A2E5A] border border-[#7FB3FF]/30 rounded-2xl p-6 w-[90%] max-w-md shadow-xl scale-100 animate-fadeIn"
      >
        <h2 class="text-xl font-semibold text-[#EAE6FF] mb-3">
          Laporkan Postingan
        </h2>

        <p class="text-sm text-[#B9C8EB] mb-3">
          Jelaskan alasan kamu melaporkan postingan ini:
        </p>

        <textarea
          v-model="reason"
          class="w-full p-3 rounded-xl bg-[#0B1B3A]/40 border border-[#7FB3FF]/30 text-[#EAE6FF] focus:outline-none focus:border-[#9FD0FF]"
          rows="4"
          placeholder="Contoh: Mengandung konten tidak pantas..."
        ></textarea>

        <div class="flex justify-end space-x-3 mt-4">
          <button
            @click="openModal = false"
            class="px-4 py-2 rounded-full bg-gray-500/40 hover:bg-gray-500 text-white transition-all"
          >
            Batal
          </button>

          <button
            @click="submitReport"
            class="px-5 py-2 rounded-full bg-red-500 hover:bg-red-600 text-white transition-all"
          >
            Kirim
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  post: Object,
  isLiked: Boolean
})

const emit = defineEmits(['toggleLike', 'download', 'report'])

// modal state
const openModal = ref(false)
const reason = ref("")

const getImageUrl = (path) => {
  const baseUrl = import.meta.env.VITE_API_URL || "";
  return path ? `${baseUrl}/${path}` : "/default-image.png";
};

const submitReport = () => {
  if (!reason.value.trim()) return
  emit('report', reason.value)
  reason.value = ""
  openModal.value = false
}
</script>

<style>
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
.animate-fadeIn {
  animation: fadeIn 0.2s ease-out;
}
</style>
