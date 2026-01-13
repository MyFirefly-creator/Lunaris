<template>
  <div
    class="min-h-screen bg-gradient-to-b from-[#0A0F2D] via-[#0F1A3C] to-[#1E2A55] text-white relative overflow-x-hidden raleway-font"
  >
    <!-- STARFIELD -->
    <div class="absolute inset-0 -z-10 pointer-events-none">
      <div class="w-full h-full bg-gradient-to-b from-[#0A0F2D] via-[#14213D] to-[#1E2A55]"></div>
      <div
        class="absolute inset-0 opacity-30 bg-[url('/stars.png')] bg-cover bg-center animate-starfield"
      ></div>
    </div>

    <div class="flex min-h-screen">
      <!-- NAV -->
      <div class="md:hidden w-full fixed top-0 z-20">
        <Navbar />
      </div>

      <div class="hidden md:block fixed h-screen w-64 z-20">
        <Navbar />
      </div>

      <!-- MAIN -->
      <main class="flex-1 p-4 md:p-10 pt-24 md:pt-10 md:ml-64 max-w-full">
        <header
          class="w-full py-4 px-4 md:px-6 mb-6 md:mb-10 rounded-xl bg-[#1E2A55]/50 backdrop-blur-xl border border-white/10 shadow-lg"
        >
          <h2 class="cormorant-font text-2xl tracking-wide">Edit User</h2>
        </header>

        <!-- FORM CARD -->
        <section
          class="max-w-xl mx-auto bg-[#14213D]/60 backdrop-blur-xl p-6 md:p-8 rounded-2xl shadow-2xl border border-white/10"
        >
          <h3 class="cormorant-font text-xl mb-6 text-center">User Information</h3>

          <form @submit.prevent="updateUser">
            <!-- Username -->
            <div class="mb-4">
              <label class="block mb-1">Username</label>
              <input
                v-model="form.username"
                type="text"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none"
              />
            </div>

            <!-- Email -->
            <div class="mb-4">
              <label class="block mb-1">Email</label>
              <input
                v-model="form.email"
                type="email"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none"
              />
            </div>

            <!-- Password (opsional) -->
            <div class="mb-4">
              <label class="block mb-1">Password (optional)</label>
              <input
                v-model="form.password"
                type="password"
                placeholder="Leave empty if not changing"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none"
              />
            </div>

            <!-- Bio -->
            <div class="mb-4">
              <label class="block mb-1">Bio</label>
              <textarea
                v-model="form.bio"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none"
              ></textarea>
            </div>

            <!-- Role -->
           <div class="mb-4">
                <label class="block mb-1">Role</label>
                <div class="relative">
                    <select
                    v-model="form.role_id"
                    class="w-full appearance-none px-3 py-2 rounded-lg bg-white/10 border border-white/20 
                            text-white focus:outline-none focus:ring-2 focus:ring-[#8EA6FF] transition cursor-pointer"
                    >
                    <option class="bg-[#1E2A55]" :value="1">Admin</option>
                    <option class="bg-[#1E2A55]" :value="2">User</option>
                    </select>

                    <!-- Custom dropdown arrow -->
                    <div
                    class="absolute inset-y-0 right-3 flex items-center pointer-events-none text-white/60"
                    >
                    ▼
                    </div>
                </div>
            </div>

            <!-- Banned -->
            <div class="mb-6 flex items-center gap-3">
              <input v-model="form.is_banned" type="checkbox" class="w-4 h-4" />
              <label>Banned User</label>
            </div>

            <button
              type="submit"
              class="w-full py-2 bg-[#4A5EB8] hover:bg-[#8EA6FF] text-white rounded-lg transition"
            >
              Update User
            </button>
          </form>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup>
import api from '@/plugins/axios';
import Navbar from '@/view/components/admin/navbar.vue';
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const userId = route.params.id;

// form data
const form = ref({
  username: '',
  email: '',
  password: '',
  bio: '',
  role_id: '',
  is_banned: false,
});

const fetchUser = async () => {
  try {
    const res = await api.get(`/users/${userId}`);
    const user = res.data?.data;

    form.value.username = user.username;
    form.value.email = user.email;
    form.value.bio = user.bio ?? '';
    form.value.role_id = user.role_id;
    form.value.is_banned = user.is_banned == 1;
  } catch (err) {
    console.error(err);
  }
};

// UPDATE user
const updateUser = async () => {
  try {
    const payload = { ...form.value };
    if (!payload.password) delete payload.password;

    await api.put(`/users/${userId}`, payload);

    alert('User updated!');
    router.push('/manage-user');
  } catch (err) {
    console.error(err);
    alert('Failed to update user');
  }
};

onMounted(() => {
  fetchUser();
});
</script>

<style scoped>
@import "@/assets/font.css";

.animate-starfield {
  animation: starfield 120s linear infinite;
}

@keyframes starfield {
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: -200px 200px;
  }
}
</style>
