<template>
  <div class="min-h-screen bg-gradient-to-b from-[#0A0F2D] via-[#0F1A3C] to-[#1E2A55] text-white relative overflow-x-hidden raleway-font">
    <!-- STARFIELD & MOON GLOW -->
    <div class="absolute inset-0 -z-10 pointer-events-none">
      <div class="w-full h-full bg-gradient-to-b from-[#0A0F2D] via-[#14213D] to-[#1E2A55]"></div>
      <div class="absolute top-[-220px] right-[-180px] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#8EA6FF]/50 via-[#4A5EB8]/30 to-transparent blur-[180px] animate-pulse"></div>
      <div class="absolute bottom-[-120px] left-1/2 -translate-x-1/2 w-[1400px] h-[500px] bg-gradient-to-t from-[#1E2A55]/90 via-[#24376B]/60 to-transparent blur-[220px]"></div>
      <div class="absolute inset-0 opacity-30 bg-[url('/stars.png')] bg-cover bg-center animate-starfield"></div>
    </div>

    <!-- SIDEBAR LAYOUT -->
    <div class="flex min-h-screen">
      <!-- MOBILE NAVBAR -->
      <div class="md:hidden w-full fixed top-0 z-20">
        <Navbar />
      </div>

      <!-- DESKTOP SIDEBAR -->
      <div class="hidden md:block fixed h-screen w-64 z-20">
        <Navbar />
      </div>

      <!-- MAIN CONTENT -->
      <main class="flex-1 p-4 md:p-10 pt-24 md:pt-10 md:ml-64 max-w-full">
        <!-- HEADER -->
        <header class="w-full py-4 px-4 md:px-6 mb-6 md:mb-10 rounded-xl bg-[#1E2A55]/50 backdrop-blur-xl border border-white/10 shadow-lg">
          <h2 class="cormorant-font text-2xl tracking-wide">Create New User</h2>
        </header>

        <!-- FORM CARD -->
        <section class="max-w-xl mx-auto bg-[#14213D]/60 backdrop-blur-xl p-6 md:p-8 rounded-2xl shadow-2xl border border-white/10">
          <h3 class="cormorant-font text-xl mb-4 text-center">User Information</h3>

          <form @submit.prevent="createUser" class="space-y-5">
            <!-- USERNAME -->
            <div>
              <label class="block mb-2 font-semibold text-white/80 tracking-wide">Username</label>
              <input v-model="form.username" type="text" placeholder="Enter username"
                class="w-full px-4 py-2 rounded-lg bg-[#1E2A55]/40 border border-white/20 text-white
                       focus:outline-none focus:ring-2 focus:ring-[#8EA6FF]/70 focus:border-transparent
                       placeholder-white/40 transition" />
            </div>

            <!-- EMAIL -->
            <div>
              <label class="block mb-2 font-semibold text-white/80 tracking-wide">Email</label>
              <input v-model="form.email" type="email" placeholder="Enter email"
                class="w-full px-4 py-2 rounded-lg bg-[#1E2A55]/40 border border-white/20 text-white
                       focus:outline-none focus:ring-2 focus:ring-[#8EA6FF]/70 focus:border-transparent
                       placeholder-white/40 transition" />
            </div>

            <!-- PASSWORD -->
            <div>
              <label class="block mb-2 font-semibold text-white/80 tracking-wide">Password</label>
              <input v-model="form.password" type="password" placeholder="Enter password"
                class="w-full px-4 py-2 rounded-lg bg-[#1E2A55]/40 border border-white/20 text-white
                       focus:outline-none focus:ring-2 focus:ring-[#8EA6FF]/70 focus:border-transparent
                       placeholder-white/40 transition" />
            </div>

            <!-- BIO -->
            <div>
              <label class="block mb-2 font-semibold text-white/80 tracking-wide">Bio (Optional)</label>
              <textarea v-model="form.bio" placeholder="Enter bio"
                class="w-full px-4 py-2 rounded-lg bg-[#1E2A55]/40 border border-white/20 text-white
                       focus:outline-none focus:ring-2 focus:ring-[#8EA6FF]/70 focus:border-transparent
                       placeholder-white/40 transition resize-none"></textarea>
            </div>

            <!-- ROLE -->
            <div>
              <label class="block mb-2 font-semibold text-white/80 tracking-wide">Role</label>
              <select v-model="form.role_id"
                class="w-full px-4 py-2 rounded-lg bg-[#1E2A55]/40 border border-white/20 text-white
                       focus:outline-none focus:ring-2 focus:ring-[#8EA6FF]/70 focus:border-transparent transition">
                <option value="1">Admin</option>
                <option value="2">User</option>
              </select>
            </div>

            <!-- ACTION BUTTONS -->
            <div class="flex justify-end gap-3 pt-2">
              <router-link to="/users"
                class="px-4 py-2 rounded-lg bg-gray-400/40 border border-white/20 hover:bg-gray-400/60 transition">
                Cancel
              </router-link>

              <button type="submit"
                class="px-4 py-2 rounded-lg bg-gradient-to-r from-[#4A5EB8] to-[#8EA6FF] text-black font-semibold
                       hover:opacity-90 transition shadow-lg">
                Create User
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Navbar from "@/view/components/admin/navbar.vue";
import api from "@/plugins/axios";
import { useRouter } from "vue-router";

const router = useRouter();

const form = ref({
  username: "",
  email: "",
  password: "",
  bio: "",
  role_id: 2, // default User
});

const createUser = async () => {
  try {
    await api.post("/users", form.value);
    alert("User created successfully!");
    router.push("/manage-user");
  } catch (error) {
    console.error("Error creating user:", error);
    alert("Failed to create user. Please check the fields and try again.");
  }
};
</script>

<style scoped>
@import "@/assets/font.css";

.cormorant-font { font-family: "Cormorant Garamond", serif; }

@keyframes starfield { 0% { background-position: 0 0; } 100% { background-position: -200px 200px; } }
.animate-starfield { animation: starfield 120s linear infinite; }
</style>
