<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-[#0B1B3A]/80 border-b border-[#3A5A9A]/30 flex justify-between items-center px-6 py-4"
  >
    <!-- LOGO -->
    <a
      class="cormorant-font text-2xl font-bold bg-gradient-to-r from-[#FFFFFFFF] to-[#7FB3FF] bg-clip-text text-transparent"
    >
      LUNARIS
    </a>

    <!-- DESKTOP ICON + SEARCH -->
    <div class="hidden md:flex items-center gap-4 text-[#D9E6FF] relative">
      
      <!-- SEARCH BAR -->
      <div class="relative group">
        <input
          type="text"
          placeholder="Search..."
          v-model="searchText"
          @input="liveSearch"
          class="w-52 focus:w-72 transition-all duration-300 bg-[#16254A]/60 border border-[#3A5A9A]/30 rounded-full pl-10 pr-4 py-1.5 text-sm text-[#D9E6FF] placeholder-[#9FB4D9] focus:outline-none focus:border-[#7FB3FF]"
        />
        <i
          data-feather="search"
          class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9FB4D9]"
        ></i>

        <!-- SEARCH RESULT DROPDOWN -->
        <div
          v-if="searchResults.length > 0"
          class="absolute mt-2 w-72 bg-[#0B1B3A] border border-[#3A5A9A]/40 rounded-xl shadow-xl max-h-64 overflow-y-auto p-3 z-50"
        >
          <p
            v-for="post in searchResults"
            :key="post.id"
            @click="goToPost(post.id)"
            class="p-2 rounded-md hover:bg-[#3A5A9A]/30 cursor-pointer text-sm"
          >
            {{ post.title }}
          </p>
        </div>
      </div>

      <!-- USER ICON -->
      <div class="relative">
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
        />

        <span
          v-if="isLoggedIn"
          @click="toggleUserMenu"
          class="material-symbols-outlined text-[#D9E6FF] hover:text-[#7FB3FF] transition cursor-pointer text-3xl"
        >
          account_circle
        </span>

        <div v-else class="flex gap-4">
          <RouterLink
            to="/login"
            class="text-sm px-4 py-2 rounded-lg bg-[#3A5A9A]/20 hover:bg-[#3A5A9A]/40 transition"
          >
            Login
          </RouterLink>
          <RouterLink
            to="/register"
            class="text-sm px-4 py-2 rounded-lg bg-[#3A5A9A]/20 hover:bg-[#3A5A9A]/40 transition"
          >
            Register
          </RouterLink>
        </div>

        <!-- DROPDOWN -->
        <transition name="fade">
          <div
            v-if="userMenuOpen && isLoggedIn"
            class="absolute right-0 mt-3 w-72 bg-[#0B1B3A] border border-[#3A5A9A]/40 rounded-2xl shadow-lg p-5 text-[#D9E6FF] space-y-4"
          >
            <div class="flex items-center gap-4">
              <img
                :src="user?.profile_picture || 'https://placehold.co/600x400'"
                alt="Profile"
                class="w-12 h-12 rounded-full object-cover border border-[#3A5A9A]/40"
              />
              <div>
                <p class="font-semibold text-lg">{{ userName || 'Guest' }}</p>
                <p class="text-sm text-[#9FB4D9]">{{ user?.email }}</p>
              </div>
            </div>

            <hr class="border-[#3A5A9A]/40" />

            <RouterLink
              to="/dashboard"
              class="block w-full px-6 py-2 rounded-lg bg-[#3A5A9A]/20 hover:bg-[#3A5A9A]/40 transition"
            >
              Home
            </RouterLink>

            <RouterLink
              to="/profile"
              class="block w-full px-6 py-2 rounded-lg bg-[#3A5A9A]/20 hover:bg-[#3A5A9A]/40 transition"
            >
              Profile
            </RouterLink>

            <RouterLink
              v-if="isAdmin"
              to="/admin"
              class="block w-full px-6 py-2 rounded-lg bg-[#7FB3FF]/20 hover:bg-[#7FB3FF]/40 text-[#7FB3FF] font-semibold transition"
            >
              Admin Panel
            </RouterLink>

            <button
              @click="logout"
              class="w-full text-left px-4 py-2 rounded-lg bg-[#3A5A9A]/20 hover:bg-[#3A5A9A]/40 transition"
            >
              Logout
            </button>
          </div>
        </transition>
      </div>
    </div>

    <!-- HAMBURGER -->
    <button @click="toggleSidebar" class="md:hidden text-[#D9E6FF]">
      <i data-feather="menu" class="w-6 h-6"></i>
    </button>
  </nav>

  <!-- MOBILE SIDEBAR OVERLAY -->
  <transition name="fade">
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 bg-black/60 z-40"
      @click="toggleSidebar"
    ></div>
  </transition>

  <!-- MOBILE SIDEBAR -->
  <transition name="slide">
    <aside
      v-if="sidebarOpen"
      class="fixed top-0 left-0 w-72 h-full bg-[#0B1B3A] z-50 border-r border-[#3A5A9A]/30 p-6 shadow-2xl flex flex-col"
    >
      <div class="flex justify-between items-center mb-6">
        <a
          class="cormorant-font text-2xl font-bold bg-gradient-to-r from-[#FFFFFFFF] to-[#7FB3FF] bg-clip-text text-transparent"
        >
          LUNARIS
        </a>
        <button @click="toggleSidebar">
          <i data-feather="x" class="w-6 h-6 text-[#D9E6FF]"></i>
        </button>
      </div>

      <!-- IF LOGGED -->
      <div v-if="isLoggedIn" class="mb-8">
        <div class="flex items-center gap-3 bg-[#16254A]/50 border border-[#3A5A9A]/30 rounded-2xl p-3 mb-4">
          <img
            :src="user?.profile_picture"
            class="w-12 h-12 rounded-full border border-[#3A5A9A]/40"
          />
          <div>
            <p class="font-semibold text-[#D9E6FF]">{{ userName }}</p>
            <p class="text-sm text-[#9FB4D9] truncate">{{ user?.email }}</p>
          </div>
        </div>

        <div class="flex flex-col gap-3">
          <RouterLink
            to="/dashboard"
            class="px-6 py-2 rounded-lg bg-[#3A5A9A]/20 hover:bg-[#3A5A9A]/40"
          >
            Home
          </RouterLink>

          <RouterLink
            to="/profile"
            class="px-6 py-2 rounded-lg bg-[#3A5A9A]/20 hover:bg-[#3A5A9A]/40"
          >
            Profile
          </RouterLink>

          <RouterLink
            v-if="isAdmin"
            to="/admin"
            class="px-6 py-2 rounded-lg bg-[#7FB3FF]/20 hover:bg-[#7FB3FF]/40 text-[#7FB3FF] font-semibold mb-4"
          >
            Admin Panel
          </RouterLink>
        </div>

        <button
          @click="logout"
          class="mt-auto px-4 py-2 rounded-lg bg-[#3A5A9A]/20 hover:bg-[#3A5A9A]/40 text-[#D9E6FF]"
        >
          Logout
        </button>
      </div>

      <!-- IF NOT LOGGED -->
      <div v-else class="flex flex-col gap-4 mb-8">
        <RouterLink
          to="/login"
          class="px-6 py-2 rounded-lg bg-[#3A5A9A]/20 hover:bg-[#3A5A9A]/40"
        >
          Login
        </RouterLink>
        <RouterLink
          to="/register"
          class="px-6 py-2 rounded-lg bg-[#3A5A9A]/20 hover:bg-[#3A5A9A]/40"
        >
          Register
        </RouterLink>
      </div>
    </aside>
  </transition>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import feather from 'feather-icons'
import api from '@/plugins/axios'
import { RouterLink, useRouter } from 'vue-router'
import { usePostStore } from '@/store/usePostStore'

/* =======================
   🔍 LIVE SEARCH 
========================= */
const searchText = ref('')
const searchResults = ref([])

const postStore = usePostStore()

const liveSearch = async () => {
  await postStore.fetchPosts(`?title=${searchText.value}`)
}

const router = useRouter()
const goToPost = (id) => {
  searchResults.value = []
  searchText.value = ''
  router.push(`/post/${id}`)
}

/* ======================
   🔐 LOGIN SYSTEM
======================= */
const isLoggedIn = ref(false)
const userName = ref('')
const user = ref(null)
const isAdmin = ref(false)
const userMenuOpen = ref(false)
const sidebarOpen = ref(false)
const isLoading = ref(false)

const getProfile = async () => {
  try {
    isLoading.value = true
    const response = await api.get('/profile')
    const data = response.data.data

    if (data) {
      const baseUrl = api.defaults.baseURL.replace('/api', '')      
      user.value = {
        username: data.username,
        email: data.email,
        role: data.role,
        profile_picture: data.profile_picture
          ? `${baseUrl}/storage/${data.profile_picture.replace('public/', '')}`
          : 'https://placehold.co/100x100'
      }

      isAdmin.value = data.role === 'admin'
      userName.value = user.value.username
      isLoggedIn.value = true

      console.log('User profile fetched:', user.value)
    }
  } catch (error) {
    isLoggedIn.value = false
  } finally {
    isLoading.value = false
  }
}

const toggleSidebar = () => (sidebarOpen.value = !sidebarOpen.value)
const toggleUserMenu = () => {
  if (!isLoggedIn.value) return
  userMenuOpen.value = !userMenuOpen.value
}

const logout = async () => {
  const confirmed = window.confirm('Are you sure you want to log out?')
  if (!confirmed) return

  try {
    await api.post('/auth/logout')
    isLoggedIn.value = false
    userName.value = ''
    router.push('/login')
  } catch {
    alert('Logout failed, please try again.')
  }
}

onMounted(() => {
  getProfile()
  feather.replace()
})

watch([sidebarOpen, userMenuOpen], () => feather.replace())
</script>

<style>
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(-100%);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
