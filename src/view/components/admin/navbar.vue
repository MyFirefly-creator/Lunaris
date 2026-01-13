<template>
  <!-- TOPBAR MOBILE -->
  <div class="md:hidden flex items-center justify-between p-4 bg-[#14213D]/90 backdrop-blur-xl border-b border-white/10">
    <h1 class="cormorant-font text-2xl font-bold text-white">LUNARIS</h1>
    <button @click="sidebarOpen = true" class="text-white text-3xl">
      ☰
    </button>
  </div>

  <!-- SIDEBAR -->
  <aside
    :class="['w-full md:w-64 min-h-screen bg-[#14213D]/90 backdrop-blur-xl border-r border-white/10 p-6 flex flex-col fixed top-0 left-0 z-50 transition-transform duration-300', sidebarOpen ? 'translate-x-0' : '-translate-x-full', 'md:translate-x-0']"
  >
    <!-- CLOSE BUTTON MOBILE -->
    <button @click="sidebarOpen = false" class="md:hidden mb-4 self-end text-white">
      ✕
    </button>

    <!-- LOGO -->
    <h1 class="cormorant-font text-3xl font-bold mb-8 tracking-wide bg-gradient-to-r from-[#8EA6FF] via-[#4A5EB8] to-[#8EA6FF] bg-clip-text text-transparent">
      LUNARIS
    </h1>

    <!-- USER PROFILE -->
    <div v-if="users" class="flex items-center mb-8 space-x-4">
      <img
        :src="users.profile_picture ? `${baseUrl}/storage/${users.profile_picture}` : 'https://via.placeholder.com/40'"
        alt="Profile Picture"
        class="w-12 h-12 rounded-full object-cover border-2 border-[#8EA6FF]/50"
      />
      <div class="flex-1 min-w-0">
        <p class="cormorant-font font-semibold text-white truncate">{{ users.username }}</p>
        <p class="text-xs opacity-70 flex items-center gap-2">
          <span :class="users.is_online ? 'bg-green-400' : 'bg-gray-400'" class="w-2 h-2 rounded-full inline-block"></span>
          {{ users.is_online ? 'Online' : 'Offline' }}
        </p>
      </div>
    </div>

    <!-- NAVIGATION -->
    <nav class="space-y-4 flex-1">
      <a href="/admin" class="block py-2 px-4 rounded-lg hover:bg-gradient-to-r hover:from-[#4A5EB8]/50 hover:to-[#8EA6FF]/40 transition-all duration-300 truncate">Dashboard</a>
      <a href="/category" class="block py-2 px-4 rounded-lg hover:bg-gradient-to-r hover:from-[#4A5EB8]/50 hover:to-[#8EA6FF]/40 transition-all duration-300 truncate">Category</a>
      <a href="/report-unhandled" class="block py-2 px-4 rounded-lg hover:bg-gradient-to-r hover:from-[#4A5EB8]/50 hover:to-[#8EA6FF]/40 transition-all duration-300 truncate">Report Unhandled</a>
      <a href="/manage-user" class="block py-2 px-4 rounded-lg hover:bg-gradient-to-r hover:from-[#4A5EB8]/50 hover:to-[#8EA6FF]/40 transition-all duration-300 truncate">User Manage</a>
    </nav>
  </aside>
</template>

<script setup>
import api from '@/plugins/axios';
import { onMounted, ref } from 'vue';

const users = ref([]);
const sidebarOpen = ref(false);
const baseUrl = import.meta.env.VITE_API_URL || ''

const getProfile = async () => {
  try {
    const response = await api.get('/profile');
    users.value = response.data.data;
  } catch (error) {
    console.error('Error fetching users:', error);
  }
}

onMounted(() => {
  getProfile();
});
</script>

<style>
/* optional: tambahkan overlay saat sidebar terbuka di mobile */
@media (max-width: 768px) {
  aside.translate-x-0::after {
    content: '';
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.4);
    z-index: -1;
  }
}
</style>
