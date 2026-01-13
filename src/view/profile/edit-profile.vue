<template>
  <div class="min-h-screen bg-gradient-to-b from-[#0B1B3A] via-[#1A2E5A] to-[#7FB3FF] text-[#EAE6FF] raleway-font p-6">
    <!-- Navbar -->
    <CostumNavbar />

    <div class="max-w-2xl mx-auto mt-16 bg-[#0B1B3A]/50 backdrop-blur-2xl border-2 border-[#7FB3FF]/60 rounded-3xl p-8 sm:p-10 shadow-xl">
      <h2 class="text-2xl cormorant-font text-[#7FB3FF] mb-8 text-center tracking-wide">
        Edit Profile
      </h2>

      <form @submit.prevent="submitForm" class="space-y-6">
        
        <!-- FOTO PROFIL -->
        <div class="text-center">
          <label class="block text-[#7FB3FF] font-semibold mb-2">Foto Profil</label>

          <!-- PREVIEW -->
          <img
            v-if="previewImage || form.profile_picture_url"
            :src="previewImage || form.profile_picture_url"
            class="w-32 h-32 rounded-full mx-auto object-cover border-2 border-[#7FB3FF]"
          />

          <input
            type="file"
            accept="image/*"
            @change="handleFile"
            class="mt-3 w-full text-white"
          />
        </div>

        <!-- Username -->
        <div>
          <label class="block text-[#7FB3FF] font-semibold mb-1">Username</label>
          <input
            v-model="form.username"
            type="text"
            class="w-full px-4 py-2 rounded-xl text-white border-1"
          />
        </div>

        <!-- Email -->
        <div>
          <label class="block text-[#7FB3FF] font-semibold mb-1">Email</label>
          <input
            v-model="form.email"
            type="email"
            class="w-full px-4 py-2 rounded-xl text-white border-1"
          />
        </div>

        <!-- Bio -->
        <div>
          <label class="block text-[#7FB3FF] font-semibold mb-1">Bio</label>
          <textarea
            v-model="form.bio"
            rows="3"
            class="w-full px-4 py-2 rounded-xl text-white border-1"
          ></textarea>
        </div>

        <!-- Password -->
        <div>
          <label class="block text-[#7FB3FF] font-semibold mb-1">Password</label>
          <input
            v-model="form.password"
            type="password"
            placeholder="Isi jika ingin ganti"
            class="w-full px-4 py-2 rounded-xl text-white border-1"
          />
        </div>

        <button
          type="submit"
          class="bg-[#3A5A9A] hover:bg-[#7FB3FF] text-[#EAE6FF] px-8 py-3 rounded-xl shadow-lg hover:shadow-[#7FB3FF]/40 transition-all duration-300 w-full"
        >
          Simpan Perubahan
        </button>
      </form>

      <p v-if="message" :class="messageClass" class="mt-4 text-center">
        {{ message }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/plugins/axios'
import CostumNavbar from '../components/costum-navbar.vue'
import router from '@/router'

const form = ref({
  username: '',
  email: '',
  bio: '',
  password: '',
  profile_picture_url: null
})

const file = ref(null)
const previewImage = ref(null)

const message = ref('')
const messageClass = ref('')

// 🔹 HANDLE FILE
const handleFile = (e) => {
  const selected = e.target.files[0]
  file.value = selected

  // buat preview
  previewImage.value = URL.createObjectURL(selected)
}

// 🔹 LOAD DATA
onMounted(async () => {
  try {
    const res = await api.get('/profile')
    const data = res.data.data

    form.value.username = data.username
    form.value.email = data.email
    form.value.bio = data.bio
    form.value.profile_picture_url = data.profile_picture_url
  } catch (error) {
    console.error(error)
  }
})

// 🔹 SUBMIT FORM
const submitForm = async () => {
  try {
    const fd = new FormData()

    fd.append('username', form.value.username)
    fd.append('email', form.value.email)
    fd.append('bio', form.value.bio)

    if (form.value.password)
      fd.append('password', form.value.password)
    
    if (file.value)
      fd.append('profile_picture', file.value)

    const res = await api.post('/profile?_method=PUT', fd, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })

    message.value = 'Profile berhasil diperbarui!'
    messageClass.value = 'text-green-400'

    router.push('/profile')

  } catch (error) {
    console.error(error)
    message.value = 'Gagal memperbarui profil.'
    messageClass.value = 'text-red-400'
  }
}
</script>

<style scoped>
@import '@/assets/font.css';
</style>
