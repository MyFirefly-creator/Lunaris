<template>
  <div class="min-h-screen bg-gradient-to-b from-[#0B1B3A] via-[#1A2E5A] to-[#7FB3FF] text-[#EAE6FF] flex flex-col relative overflow-hidden raleway-font">
    <!-- Navbar -->
    <CostumNavbar />

    <!-- Efek Cahaya Latar -->
    <div class="absolute -z-10 inset-0 flex justify-center items-center">
      <div class="w-[50rem] h-[50rem] rounded-full bg-gradient-to-br from-[#3A5A9A]/20 to-[#7FB3FF]/30 blur-3xl opacity-70"></div>
    </div>

    <!-- HERO PROFILE -->
    <section class="relative flex flex-col items-center justify-center pt-28 pb-16 text-center">
      <!-- Foto profil -->
      <div class="relative w-44 h-44 rounded-full overflow-hidden border-4 border-[#7FB3FF]/70 shadow-2xl backdrop-blur-lg">
        <div class="relative w-44 h-44 rounded-full overflow-hidden ..." v-if="profile">
          <img
            :src="profile.profile_picture ? `${baseUrl}/storage/${profile.profile_picture}` : 'https://via.placeholder.com/40'"
            class="object-cover w-full h-full"
          />
        </div>
      </div>

      <!-- Nama + Warning -->
      <div class="mt-6 flex items-center gap-3">
        <h1 class="text-4xl cormorant-font text-white">{{ profile.username }}</h1>

        <!-- Warning Icon -->
        <div v-if="profile.warning?.[0]?.status === 'approved'">
          <img 
            :src="warningIcon" 
            alt="Warning"
            class="w-8 h-8 cursor-pointer hover:scale-110 transition"
            @click="showViolationModal = true"
          />
        </div>
      </div>

      <p class="cinzel-font text-[#EAE6FF]/80 text-sm mt-1">{{ profile.bio || 'Creative Explorer' }}</p>
    </section>

    <!-- MODAL WARNING LIST -->
    <div v-if="showViolationModal" class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div class="bg-[#0B1B3A] border border-[#7FB3FF]/40 text-white p-8 rounded-2xl w-96 text-center shadow-2xl">
        <h3 class="text-xl cormorant-font text-[#7FB3FF] mb-4">Peringatan Akun</h3>
        <img :src="warningIcon" class="w-16 h-16 mx-auto mb-4" />
        <p class="text-sm text-[#EAE6FF]/80 mb-4">Akun ini memiliki <b>{{ profile.violations_count }}</b> pelanggaran.</p>

        <!-- List warning -->
        <div v-if="profile.warning && profile.warning.length" class="text-left text-[#EAE6FF]/90 mb-4">
          <div v-for="(w, index) in profile.warning" :key="w.id" class="mb-3 p-3 bg-[#3A5A9A]/30 rounded-lg flex justify-between items-center">
            <div>
              <p><b>#{{ index + 1 }}</b> - Alasan: {{ w.reason }}</p>
              <p>Status Banding: <b>{{ w.appeal_text ? w.final_status : 'Belum diajukan' }}</b></p>
              <p v-if="w.appeal_text">Komentar Banding: "{{ w.appeal_text }}"</p>
            </div>

            <!-- Tombol Ajukan Banding per warning -->
            <button
              v-if="!w.appeal_text"
              @click="openAppealModal(w.id)"
              class="ml-4 px-3 py-1 bg-[#7FB3FF] hover:bg-[#3A5A9A] text-[#0B1B3A] rounded-lg transition"
            >
              Ajukan Banding
            </button>
          </div>
        </div>

        <button @click="showViolationModal = false" class="px-5 py-2 bg-[#3A5A9A] hover:bg-[#7FB3FF] rounded-lg transition">Tutup</button>
      </div>
    </div>

    <!-- MODAL AJUKAN BANDING -->
    <div v-if="showAppealModal" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div class="bg-[#0B1B3A] p-6 rounded-2xl w-96 text-white">
        <h3 class="text-lg mb-3">Ajukan Banding</h3>
        <textarea v-model="appealText" class="w-full h-24 p-2 rounded-lg text-white" placeholder="Tuliskan alasan bandingmu..."></textarea>

        <div class="flex justify-end gap-2 mt-4">
          <button @click="submitAppeal" class="px-4 py-2 bg-[#7FB3FF] rounded-lg text-[#0B1B3A]">Kirim</button>
          <button @click="showAppealModal = false" class="px-4 py-2 bg-[#3A5A9A] rounded-lg">Tutup</button>
        </div>
      </div>
    </div>

    <!-- KOTAK INFORMASI -->
    <section class="w-full max-w-4xl mx-auto bg-[#0B1B3A]/50 backdrop-blur-2xl border border-[#3A5A9A]/50 rounded-3xl shadow-xl p-8 sm:p-10 mt-10">
      <h2 class="text-2xl cormorant-font text-[#7FB3FF] mb-8 text-center tracking-wide">Informasi Akun</h2>
      <div class="grid sm:grid-cols-2 gap-8 text-sm sm:text-base">
        <div>
          <p class="text-[#7FB3FF] font-semibold">📧 Email</p>
          <p class="text-[#EAE6FF]/90">{{ profile.email }}</p>
        </div>
        <div>
          <p class="text-[#7FB3FF] font-semibold">👤 Username</p>
          <p class="text-[#EAE6FF]/90">{{ profile.username }}</p>
        </div>
        <div>
          <p class="text-[#7FB3FF] font-semibold">🟢 Status Online</p>
          <p class="text-[#EAE6FF]/90">{{ profile.is_online ? 'Online' : 'Terakhir login: ' + formatDate(profile.last_login_at) }}</p>
        </div>
        <div>
          <p class="text-[#7FB3FF] font-semibold">📅 Bergabung Sejak</p>
          <p class="text-[#EAE6FF]/90">{{ formatDate(profile.created_at) }}</p>
        </div>
      </div>
    </section>

    <!-- GALERI MINI -->
    <section class="max-w-5xl mx-auto mt-14 px-6">
      <h2 class="text-2xl cormorant-font text-[#7FB3FF] mb-6 text-center tracking-wide">Koleksi Inspirasi</h2>

      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 place-items-center">
        <div v-for="post in profile.posts" :key="post.id" class="relative group overflow-hidden rounded-2xl shadow-lg hover:scale-[1.04] transition-all duration-300">
          <img
            :src="post.images.length ? `${baseUrl}/${post.images[0].image}` : 'https://via.placeholder.com/300'"
            alt="Post"
            class="object-cover w-44 h-44"
          />
          <div class="absolute inset-0 bg-[#0B1B3A]/70 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center text-sm text-[#7FB3FF] font-semibold">
            <RouterLink :to="`/detail-posts/${post.slug}`">Lihat Postingan</RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- TOMBOL AKSI -->
    <div class="mt-14 flex flex-wrap justify-center gap-4">
      <RouterLink
        to="/edit-profile"
        class="bg-[#3A5A9A] hover:bg-[#7FB3FF] text-[#EAE6FF] px-8 py-3 rounded-xl shadow-lg hover:shadow-[#7FB3FF]/40 transition-all duration-300"
      >
        Edit Profil
      </RouterLink>
      <button class="bg-transparent border border-[#7FB3FF]/60 hover:bg-[#7FB3FF]/20 text-[#EAE6FF] px-8 py-3 rounded-xl transition-all duration-300">
        Keluar
      </button>
    </div>

    <!-- FOOTER -->
    <footer class="mt-20 mb-10 text-xs text-[#EAE6FF]/50 cinzel-font text-center">
      © 2025 Mindspark — Crafted with Inspiration
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/plugins/axios'
import CostumNavbar from '../components/costum-navbar.vue'
import warningIcon from '@/assets/warning.png'

const showViolationModal = ref(false)
const showAppealModal = ref(false)
const selectedWarningId = ref(null)
const appealText = ref('')

const baseUrl = import.meta.env.VITE_API_URL || ''

const profile = ref({
  username: '',
  email: '',
  bio: '',
  profile_picture: '',
  is_online: false,
  last_login_at: null,
  created_at: null,
  warning: [],
  violations_count: 0,
  posts: []
})

const formatDate = (date) => {
  if (!date) return '-'
  const d = new Date(date)
  return d.toLocaleString('id-ID', { day:'numeric', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false, timeZone:'Asia/Jakarta' })
}

onMounted(async () => {
  try {
    const response = await api.get('/profile')
    profile.value = response.data.data
    console.log('Profile fetched:', profile.value)
  } catch (error) {
    console.error('Gagal fetch profile:', error)
  }
})

function openAppealModal(warningId) {
  selectedWarningId.value = warningId
  appealText.value = ''
  showAppealModal.value = true
}

async function submitAppeal() {
  if (!appealText.value) return alert('Tulis alasan banding dulu!')
  try {
    const response = await api.post(`/warnings/${selectedWarningId.value}/appeal`, {
      appeal_text: appealText.value
    })
    const warning = profile.value.warning.find(w => w.id === selectedWarningId.value)
    if (warning) {
      warning.appeal_text = appealText.value
      warning.final_status = 'review'
    }
    showAppealModal.value = false
    alert('Banding berhasil diajukan')
  } catch (err) {
    console.error(err)
    alert('Gagal mengajukan banding')
  }
}
</script>

<style scoped>
@import '@/assets/font.css';
</style>
