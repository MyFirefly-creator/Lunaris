<template>
  <div
    class="min-h-screen bg-gradient-to-b from-[#0A0F2D] via-[#0F1A3C] to-[#1E2A55] text-white relative overflow-x-hidden raleway-font"
  >
    <!-- STARFIELD & MOON GLOW -->
    <div class="absolute inset-0 -z-10 pointer-events-none">
      <div class="w-full h-full bg-gradient-to-b from-[#0A0F2D] via-[#14213D] to-[#1E2A55]"></div>
      <div class="absolute top-[-220px] right-[-180px] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#8EA6FF]/50 via-[#4A5EB8]/30 to-transparent blur-[180px] animate-pulse"></div>
      <div class="absolute bottom-[-120px] left-1/2 -translate-x-1/2 w-[1400px] h-[500px] bg-gradient-to-t from-[#1E2A55]/90 via-[#24376B]/60 to-transparent blur-[220px]"></div>
      <div class="absolute inset-0 opacity-30 bg-[url('/stars.png')] bg-cover bg-center animate-starfield"></div>
    </div>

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
        <header
          class="w-full py-4 px-4 md:px-6 mb-6 md:mb-10 rounded-xl bg-[#1E2A55]/50 backdrop-blur-xl border border-white/10 shadow-lg"
        >
          <h2 class="cormorant-font text-2xl tracking-wide">
            Edit Category
          </h2>
        </header>

        <section
          class="max-w-xl mx-auto bg-[#14213D]/60 backdrop-blur-xl p-6 md:p-8 rounded-2xl shadow-2xl border border-white/10"
        >
          <h3 class="cormorant-font text-xl mb-4 text-center">
            Category Information
          </h3>

          <!-- FORM -->
          <form @submit.prevent="editCategory" class="space-y-5">
            <div>
              <label class="block mb-2 font-semibold text-white/80 tracking-wide">
                Category Name
              </label>
              <input
                v-model="form.category_name"
                type="text"
                placeholder="Enter category name"
                class="w-full px-4 py-2 rounded-lg bg-[#1E2A55]/40 border border-white/20 text-white
                       focus:outline-none focus:ring-2 focus:ring-[#8EA6FF]/70 placeholder-white/40 transition"
              />
            </div>

            <div class="flex justify-end gap-3 pt-2">
              <router-link
                to="/category"
                class="px-4 py-2 rounded-lg bg-gray-400/40 border border-white/20 hover:bg-gray-400/60 transition"
              >
                Cancel
              </router-link>

              <button
                type="submit"
                class="px-4 py-2 rounded-lg bg-gradient-to-r from-[#4A5EB8] to-[#8EA6FF] text-black font-semibold hover:opacity-90 transition shadow-lg"
              >
                Update Category
              </button>
            </div>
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

const form = ref({
  category_name: history.state.category?.category_name || ""
});

// Update category
const editCategory = async () => {
  try {
    const categoryId = route.params.id;
    await api.put(`/category/${categoryId}`, form.value);
    alert('Category updated successfully!');
    router.push('/category');
  } catch (error) {
    console.error(error);
    alert('Failed to update category.');
  }
};

</script>