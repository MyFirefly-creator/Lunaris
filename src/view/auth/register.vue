<template>
  <div class="min-h-screen flex flex-col bg-[#0B1B3A] text-[#EAE6FF]">
    <CostumNavbar />

    <div class="flex flex-1 items-center justify-center px-6 mt-14">
      <!-- STEP 1: Form Pendaftaran -->
      <div
        v-if="step === 1"
        class="bg-white/10 backdrop-blur-md rounded-2xl p-8 w-full max-w-md shadow-lg border border-[#7FB3FF]/40"
      >
        <h2
          class="text-3xl mb-6 text-center navbar-font text-[#7FB3FF] tracking-wide"
        >
          Create Account
        </h2>

        <form
          @submit.prevent="registerUser"
          class="space-y-5"
          enctype="multipart/form-data"
        >
          <!-- Username -->
          <div>
            <label
              class="block mb-2 text-sm oswald-font tracking-wider text-[#EAE6FF]"
              >Username</label
            >
            <input
              v-model="form.username"
              type="text"
              required
              placeholder="Enter your username"
              class="w-full px-4 py-2 rounded-lg bg-white/20 border border-[#7FB3FF]/50 text-[#0B1B3A] placeholder-[#7FB3FF] focus:outline-none focus:ring-2 focus:ring-[#7FB3FF] transition duration-300"
            />
          </div>

          <!-- Email -->
          <div>
            <label
              class="block mb-2 text-sm oswald-font tracking-wider text-[#EAE6FF]"
              >Email</label
            >
            <input
              v-model="form.email"
              type="email"
              required
              placeholder="Enter your email"
              class="w-full px-4 py-2 rounded-lg bg-white/20 border border-[#7FB3FF]/50 text-[#0B1B3A] placeholder-[#7FB3FF] focus:outline-none focus:ring-2 focus:ring-[#7FB3FF] transition duration-300"
            />
          </div>

          <!-- Password -->
          <div>
            <label
              class="block mb-2 text-sm oswald-font tracking-wider text-[#EAE6FF]"
              >Password</label
            >
            <input
              v-model="form.password"
              type="password"
              required
              placeholder="Enter your password"
              class="w-full px-4 py-2 rounded-lg bg-white/20 border border-[#7FB3FF]/50 text-[#0B1B3A] placeholder-[#7FB3FF] focus:outline-none focus:ring-2 focus:ring-[#7FB3FF] transition duration-300"
            />
          </div>

          <!-- Profile Picture -->
          <div>
            <label
              class="block mb-2 text-sm oswald-font tracking-wider text-[#EAE6FF]"
            >
              Profile Picture (optional)
            </label>
            <label
              class="flex items-center justify-between px-4 py-2 border border-[#7FB3FF]/70 rounded-lg bg-white text-[#0B1B3A] cursor-pointer hover:bg-[#EAE6FF]/90 transition duration-300"
            >
              <span>{{ fileName || "Choose file..." }}</span>
              <input
                type="file"
                class="hidden"
                @change="handleFileUpload"
                accept="image/*"
              />
            </label>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            class="w-full py-2 mt-4 inter-font text-lg font-semibold rounded-lg bg-white text-[#0B1B3A] hover:bg-[#7FB3FF] hover:text-white transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            :disabled="loading"
          >
            {{ loading ? "Registering..." : "Register" }}
          </button>
        </form>

        <!-- Alert messages -->
        <p
          v-if="successMessage"
          class="mt-4 text-center text-green-400 inter-font"
        >
          {{ successMessage }}
        </p>
        <p
          v-if="errorMessage"
          class="mt-4 text-center text-red-400 inter-font"
        >
          {{ errorMessage }}
        </p>

        <p class="text-center mt-6 text-sm oswald-font">
          Already have an account?
          <a
            href="/login"
            class="text-[#7FB3FF] hover:underline transition duration-200"
          >
            Login
          </a>
        </p>
      </div>

      <!-- STEP 2: OTP Verification -->
      <div
        v-if="step === 2"
        class="bg-white/10 backdrop-blur-md rounded-2xl p-8 w-full max-w-md shadow-lg border border-[#7FB3FF]/40"
      >
        <h2
          class="text-3xl mb-2 text-center navbar-font text-[#7FB3FF] tracking-wide"
        >
          Verify Email
        </h2>
        <p class="text-center text-[#EAE6FF]/80 mb-6 inter-font text-sm">
          We've sent an OTP to {{ form.email }}
        </p>

        <form @submit.prevent="verifyOtp" class="space-y-5">
          <!-- OTP Input -->
          <div>
            <label
              class="block mb-2 text-sm oswald-font tracking-wider text-[#EAE6FF]"
              >Enter OTP Code</label
            >
            <input
              v-model="otpCode"
              type="text"
              maxlength="6"
              required
              placeholder="000000"
              class="w-full px-4 py-3 text-center text-2xl rounded-lg bg-white/20 border border-[#7FB3FF]/50 text-[#EAE6FF] placeholder-[#7FB3FF]/50 focus:outline-none focus:ring-2 focus:ring-[#7FB3FF] transition duration-300 tracking-widest"
            />
          </div>

          <!-- Timer & Resend -->
          <div class="text-center inter-font text-sm">
            <p
              v-if="otpTimer > 0"
              class="text-[#EAE6FF]/70"
            >
              Code expires in <span class="text-[#7FB3FF] font-bold">{{ otpTimer }}s</span>
            </p>
            <button
              v-else
              type="button"
              @click="resendOtp"
              class="text-[#7FB3FF] hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
              :disabled="resendLoading"
            >
              {{ resendLoading ? "Sending..." : "Resend Code" }}
            </button>
          </div>

          <!-- Verify Button -->
          <button
            type="submit"
            class="w-full py-2 mt-4 inter-font text-lg font-semibold rounded-lg bg-white text-[#0B1B3A] hover:bg-[#7FB3FF] hover:text-white transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            :disabled="loading || otpCode.length !== 6"
          >
            {{ loading ? "Verifying..." : "Verify Email" }}
          </button>

          <!-- Back Button -->
          <button
            type="button"
            @click="step = 1"
            class="w-full py-2 inter-font text-sm rounded-lg bg-white/10 text-[#7FB3FF] border border-[#7FB3FF]/50 hover:bg-white/20 transition-all duration-300"
          >
            Back
          </button>
        </form>

        <!-- Alert messages -->
        <p
          v-if="successMessage"
          class="mt-4 text-center text-green-400 inter-font"
        >
          {{ successMessage }}
        </p>
        <p
          v-if="errorMessage"
          class="mt-4 text-center text-red-400 inter-font text-sm"
        >
          {{ errorMessage }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue"
import { useRouter } from "vue-router"
import CostumNavbar from "../components/costum-navbar.vue"
import api from "@/plugins/axios"
import "@/assets/font.css"

const router = useRouter()

// State untuk step form
const step = ref(1) // 1: Register, 2: OTP Verification

// Data form pendaftaran
const form = ref({
  username: "",
  email: "",
  password: "",
  profile_picture: null,
})

// State untuk OTP
const otpCode = ref("")
const otpTimer = ref(0)
const otpInterval = ref(null)

// State UI
const loading = ref(false)
const resendLoading = ref(false)
const fileName = ref("")
const successMessage = ref("")
const errorMessage = ref("")

// ✅ Fungsi menangani upload file
const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    fileName.value = file.name
    form.value.profile_picture = file
  } else {
    fileName.value = ""
    form.value.profile_picture = null
  }
}

// ✅ Fungsi registrasi user (STEP 1)
const registerUser = async () => {
  loading.value = true
  successMessage.value = ""
  errorMessage.value = ""

  try {
    const formData = new FormData()
    formData.append("username", form.value.username)
    formData.append("email", form.value.email)
    formData.append("password", form.value.password)
    if (form.value.profile_picture) {
      formData.append("profile_picture", form.value.profile_picture)
    }

    const response = await api.post("/auth/register", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })

    if (response.data?.status === "Success") {
      // Kirim OTP ke email
      await sendOtpEmail()
      
      // Lanjut ke step OTP verification
      successMessage.value = "Registration successful! Check your email for OTP."
      step.value = 2
      otpCode.value = ""
      
      // Mulai timer OTP
      startOtpTimer()
    }
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || "Registration failed. Please try again."
  } finally {
    loading.value = false
  }
}

// ✅ Fungsi kirim OTP ke email
const sendOtpEmail = async () => {
  try {
    await api.post("/otp/send", {
      email: form.value.email,
    })
  } catch (error) {
    console.error("Failed to send OTP:", error)
    throw error
  }
}

// ✅ Fungsi verifikasi OTP (STEP 2)
const verifyOtp = async () => {
  loading.value = true
  errorMessage.value = ""
  successMessage.value = ""

  try {
    const response = await api.post("/otp/verify", {
      email: form.value.email,
      otp: otpCode.value,
    })

    if (response.data?.success) {
      successMessage.value = "Email verified successfully! Redirecting to login..."
      clearInterval(otpInterval.value)
      
      // Reset form
      form.value = {
        username: "",
        email: "",
        password: "",
        profile_picture: null,
      }
      fileName.value = ""
      
      // Redirect ke login setelah 2 detik
      setTimeout(() => router.push("/login"), 2000)
    }
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || "OTP verification failed. Try again."
  } finally {
    loading.value = false
  }
}

// ✅ Fungsi resend OTP
const resendOtp = async () => {
  resendLoading.value = true
  errorMessage.value = ""
  successMessage.value = ""

  try {
    await api.post("/otp/resend", {
      email: form.value.email,
    })
    
    successMessage.value = "OTP sent again! Check your email."
    otpCode.value = ""
    startOtpTimer()
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || "Failed to resend OTP. Try again."
  } finally {
    resendLoading.value = false
  }
}

// ✅ Fungsi mulai timer OTP (10 menit = 600 detik)
const startOtpTimer = () => {
  otpTimer.value = 600
  
  clearInterval(otpInterval.value)
  otpInterval.value = setInterval(() => {
    otpTimer.value--
    if (otpTimer.value <= 0) {
      clearInterval(otpInterval.value)
    }
  }, 1000)
}

// ✅ Cleanup saat component di-unmount
onUnmounted(() => {
  if (otpInterval.value) {
    clearInterval(otpInterval.value)
  }
})
</script>

<style scoped>
/* Font sudah diambil dari /assets/font.css */
</style>