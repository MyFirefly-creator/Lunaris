<template>
  <div class="min-h-screen flex flex-col bg-[#0B1B3A] text-[#EAE6FF]">
    <CostumNavbar />

    <div class="flex flex-1 items-center justify-center px-6 mt-14">
      <div
        class="bg-white/10 backdrop-blur-md rounded-2xl p-8 w-full max-w-md shadow-lg border border-[#7FB3FF]/40"
      >
        <h2 class="text-3xl mb-6 text-center navbar-font text-[#7FB3FF] tracking-wide">
          Welcome Back
        </h2>

        <form @submit.prevent="loginUser" class="space-y-5">
          <div>
            <label class="block mb-2 text-sm oswald-font tracking-wider text-[#EAE6FF]">
              Email
            </label>
            <input
              v-model="form.email"
              type="email"
              required
              placeholder="Enter your email"
              class="w-full px-4 py-2 rounded-lg bg-white/20 border border-[#7FB3FF]/50 text-[#0B1B3A] placeholder-[#7FB3FF] focus:outline-none focus:ring-2 focus:ring-[#7FB3FF] transition duration-300"
            />
          </div>

          <div>
            <label class="block mb-2 text-sm oswald-font tracking-wider text-[#EAE6FF]">
              Password
            </label>
            <input
              v-model="form.password"
              type="password"
              required
              placeholder="Enter your password"
              class="w-full px-4 py-2 rounded-lg bg-white/20 border border-[#7FB3FF]/50 text-[#0B1B3A] placeholder-[#7FB3FF] focus:outline-none focus:ring-2 focus:ring-[#7FB3FF] transition duration-300"
            />
          </div>

          <button
            type="submit"
            class="w-full py-2 mt-4 inter-font text-lg font-semibold rounded-lg bg-white text-[#0B1B3A] hover:bg-[#7FB3FF] hover:text-white transition-all duration-300"
          >
            Login
          </button>
        </form>

        <p class="text-center mt-6 text-sm oswald-font">
          Don’t have an account?
          <a href="/register" class="text-[#7FB3FF] hover:underline transition duration-200">
            Register
          </a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
// =============================
// 🔹 IMPORT DEPENDENSI
// =============================
import { ref } from "vue";
import { useRouter } from "vue-router"; // Router untuk navigasi antar halaman
import CostumNavbar from "../components/costum-navbar.vue"; // Komponen navbar kustom
import api from "@/plugins/axios"; // Axios instance yang sudah dikonfigurasi untuk backend Laravel
import "@/assets/font.css"; // ✅ Import font global agar tampilan konsisten di seluruh halaman

// =============================
// 🔹 INISIALISASI STATE
// =============================
const router = useRouter(); // Router digunakan untuk redirect setelah login

// Data form login
const form = ref({
  email: "",
  password: ""
});

// State loading untuk mencegah klik ganda & menampilkan status proses
const loading = ref(false);

// =============================
// 🔹 FUNGSI UNTUK TAMPILKAN ERROR
// =============================
/**
 * Fungsi sederhana untuk menampilkan pesan error ke user.
 * Di sini masih menggunakan `alert()` agar cepat terlihat,
 * tapi di versi produksi bisa diganti dengan toast notification.
 */
const showError = (message) => {
  alert(message);
};

// =============================
// 🔹 FUNGSI LOGIN UTAMA
// =============================
/**
 * Fungsi `loginUser()` dipanggil saat user menekan tombol "Login".
 * Fungsi ini akan:
 * 1. Mengirim data email & password ke endpoint `/auth/login` di Laravel.
 * 2. Menyimpan access token di `localStorage` agar session user tersimpan.
 * 3. Redirect user ke halaman `/dashboard` jika login berhasil.
 * 4. Jika gagal (password/email salah), akan tampilkan pesan error.
 */
const loginUser = async () => {
  loading.value = true; // Mulai proses loading
  try {
    // Kirim request POST ke API login Laravel
    const response = await api.post("/auth/login", form.value);

    // Cek apakah response mengandung access token
    if (response.data?.data?.access_token) {
      const token = response.data.data.access_token;

      // Simpan token ke localStorage untuk autentikasi selanjutnya
      localStorage.setItem("token", token);

      // Redirect user ke halaman dashboard
      router.push("/dashboard");
    } else {
      // Jika token tidak ditemukan, berarti ada kesalahan di response
      throw new Error("Token tidak ditemukan");
    }
  } catch (error) {
    // Tampilkan pesan error umum jika login gagal
    const message = "Login gagal / Email atau Password salah";
    showError(message);
  } finally {
    // Proses loading dihentikan setelah selesai (berhasil/gagal)
    loading.value = false;
  }
};
</script>

<style scoped>
/* Tidak perlu import Google Fonts manual lagi, karena sudah dari /assets/font.css */
</style>
