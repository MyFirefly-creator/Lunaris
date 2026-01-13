<template>
  <!-- Navbar custom -->
  <CostumNavbar/>

  <div class="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#0B1B3A] via-[#1A2E5A] to-[#7FB3FF] text-[#EAE6FF] relative overflow-hidden raleway-font">
    <!-- Efek cahaya di background -->
    <div class="absolute -z-10 inset-0 flex justify-center items-center">
      <div class="w-[35rem] h-[35rem] rounded-full bg-gradient-to-br from-[#3A5A9A]/30 to-[#7FB3FF]/40 blur-3xl opacity-50"></div>
    </div>

    <!-- Kartu Form -->
    <div class="bg-[#061229]/70 backdrop-blur-md border border-[#3A5A9A]/40 rounded-3xl shadow-2xl p-8 w-full max-w-xl text-[#EAE6FF] mt-15">
      <h2 class="text-3xl cormorant-font text-center mb-6 text-[#7FB3FF] tracking-wide">
        Tambah Postingan
      </h2>

      <form @submit.prevent="submitPost" class="space-y-6">
        <!-- Judul Post -->
        <div>
          <label class="block font-semibold mb-1">Judul</label>
          <input
            v-model="form.title"
            type="text"
            class="w-full border border-[#3A5A9A]/50 bg-[#0B1B3A]/60 rounded-lg p-3 text-[#EAE6FF] focus:outline-none focus:ring-2 focus:ring-[#7FB3FF] placeholder-[#EAE6FF]/60"
            placeholder="Masukkan judul..."
            required
          />
        </div>

        <!-- Deskripsi Post -->
        <div>
          <label class="block font-semibold mb-1">Deskripsi</label>
          <textarea
            v-model="form.description"
            class="w-full border border-[#3A5A9A]/50 bg-[#0B1B3A]/60 rounded-lg p-3 text-[#EAE6FF] focus:outline-none focus:ring-2 focus:ring-[#7FB3FF] placeholder-[#EAE6FF]/60"
            rows="4"
            placeholder="Masukkan deskripsi..."
            required
          ></textarea>
        </div>

        <!-- Upload Gambar (multiple) -->
        <div>
          <label class="block font-semibold mb-1">Upload Gambar</label>
          <input
            type="file"
            multiple
            accept="image/*"
            @change="handleFileUpload"
            class="w-full border border-[#3A5A9A]/50 bg-[#0B1B3A]/60 rounded-lg p-2 text-[#EAE6FF] cursor-pointer
                   file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold
                   file:bg-[#3A5A9A] file:text-[#EAE6FF] hover:file:bg-[#7FB3FF] hover:file:text-[#0B1B3A] transition"
            required
          />
        </div>

        <!-- Tombol Submit -->
        <div class="flex justify-center">
          <button
            type="submit"
            class="bg-[#3A5A9A] hover:bg-[#7FB3FF] text-[#EAE6FF] font-semibold px-6 py-3 rounded-lg transition duration-300 hover:shadow-lg hover:shadow-[#7FB3FF]/30"
            :disabled="loading"
          >
            {{ loading ? 'Mengunggah...' : 'Kirim Post' }}
          </button>
        </div>

        <!-- Pesan error -->
        <p v-if="error" class="mt-4 text-center text-red-400">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import api from '@/plugins/axios'
import { ref, computed, onMounted } from 'vue'
import CostumNavbar from '../components/costum-navbar.vue'
import { useRouter } from 'vue-router'
import { useUploadTracker } from '@/composables/useUploadTracker'

const router = useRouter()
const { addUpload, updateUpload } = useUploadTracker()

// Data kategori
const categories = ref([])

// State form
const form = ref({
  title: '',
  description: '',
  images: [],
  category_id: []
})

// Loading dan feedback
const loading = ref(false)
const error = ref('')

// Dropdown state
const dropdownOpen = ref(false)

// Tampilkan nama kategori yang dipilih di tombol dropdown
const selectedCategoriesText = computed(() => {
  return categories.value
    .filter(cat => form.value.category_id.includes(cat.id))
    .map(cat => cat.category_name)
    .join(', ')
})

// Handle file input
const handleFileUpload = (e) => {
  form.value.images = Array.from(e.target.files)
}

// Toggle kategori (multi-select)
const toggleCategory = (id) => {
  const index = form.value.category_id.indexOf(id)
  if (index === -1) {
    form.value.category_id.push(id)
  } else {
    form.value.category_id.splice(index, 1)
  }
}

// Submit form
const submitPost = async () => {
  try {
    loading.value = true
    error.value = ''

    // Validasi form dulu
    if (!form.value.title || !form.value.description || form.value.images.length === 0) {
      error.value = 'Mohon lengkapi semua field yang wajib diisi'
      loading.value = false
      return
    }

    // Buat upload tracker
    const uploadItem = addUpload({
      title: form.value.title
    })

    const formData = new FormData()
    formData.append('title', form.value.title)
    formData.append('description', form.value.description)

    // Append semua file
    form.value.images.forEach((file, index) => {
      formData.append(`images[${index}]`, file)
    })

    // Append kategori (multi) - HANYA jika ada yang dipilih
    if (form.value.category_id.length > 0) {
      form.value.category_id.forEach(catId => {
        formData.append('category_id[]', catId)
      })
    }

    // ✅ REDIRECT LANGSUNG (gak nunggu upload)
    router.push('/dashboard')

    // Reset form
    form.value = { title: '', description: '', images: [], category_id: [] }
    loading.value = false
    dropdownOpen.value = false

    // ✅ UPLOAD DI BACKGROUND (tanpa await)
    // Simulate progress
    let progress = 0
    const progressInterval = setInterval(() => {
      progress += 10
      if (progress <= 90) {
        updateUpload(uploadItem.id, { progress })
      }
    }, 200)

    // Upload (fire and forget - gak pakai await)
    api.post('/posts', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    .then(response => {
      clearInterval(progressInterval)

      // Update status jadi processing
      updateUpload(uploadItem.id, {
        status: 'processing',
        message: 'Memproses kategori...',
        progress: 95
      })

      // Simulasi processing selesai
      setTimeout(() => {
        updateUpload(uploadItem.id, {
          status: 'completed',
          message: 'Post berhasil dibuat!',
          progress: 100
        })

        // Auto remove setelah 5 detik
        setTimeout(() => {
          // User bisa manual close dari notification component
        }, 5000)
      }, 2000)
    })
    .catch(err => {
      clearInterval(progressInterval)

      // Update upload status jadi failed
      updateUpload(uploadItem.id, {
        status: 'failed',
        message: err.response?.data?.message || 'Upload gagal',
        progress: 0
      })

      console.error('Upload error:', err)
    })

  } catch (err) {
    error.value = err.message || 'Terjadi kesalahan'
    loading.value = false
  }
}

// Ambil kategori dari API
const getCategories = async () => {
  try {
    const response = await api.get('/category')
    categories.value = response.data.data.data
  } catch (err) {
    console.error('Gagal fetch kategori:', err)
  }
}

onMounted(() => {
  getCategories()
})
</script>

<style scoped>
/* Font sudah dari font.css */
</style>