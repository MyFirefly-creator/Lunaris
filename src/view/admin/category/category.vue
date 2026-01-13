<template>
  <div class="min-h-screen bg-gradient-to-b from-[#0A0F2D] via-[#0F1A3C] to-[#1E2A55] text-white relative overflow-x-hidden raleway-font">
    <!-- STARFIELD & MOON GLOW -->
    <div class="absolute inset-0 -z-10 pointer-events-none">
      <div class="w-full h-full bg-gradient-to-b from-[#0A0F2D] via-[#14213D] to-[#1E2A55]"></div>
      <div class="absolute top-[-220px] right-[-180px] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#8EA6FF]/50 via-[#4A5EB8]/30 to-transparent blur-[180px] animate-pulse"></div>
      <div class="absolute bottom-[-120px] left-1/2 -translate-x-1/2 w-[1400px] h-[500px] bg-gradient-to-t from-[#1E2A55]/90 via-[#24376B]/60 to-transparent blur-[220px]"></div>
      <div class="absolute inset-0 opacity-30 bg-[url('/stars.png')] bg-cover bg-center animate-starfield"></div>
    </div>

    <!-- LAYOUT WRAPPER -->
    <div class="flex min-h-screen">
      <!-- MOBILE TOP NAV -->
      <div class="md:hidden w-full fixed top-0 z-20">
        <Navbar />
      </div>

      <!-- DESKTOP SIDEBAR -->
      <div class="hidden md:block fixed h-screen w-64 z-20">
        <Navbar />
      </div>

      <!-- MAIN CONTENT -->
      <main class="flex-1 p-4 md:p-10 mt-20 md:mt-10 md:ml-64 max-w-full">
        <!-- HEADER -->
        <header class="w-full flex flex-wrap mb-6 md:mb-10 py-4 px-4 md:px-6 rounded-xl bg-[#1E2A55]/50 backdrop-blur-md border border-white/70 gap-2 md:gap-0 justify-between items-start md:items-center">
          <h2 class="cormorant-font text-2xl truncate">Category Management</h2>
          <router-link
            to="/create-category"
            class="px-4 py-2 rounded-lg bg-[#4A5EB8]/80 hover:bg-[#8EA6FF]/70 transition font-semibold"
          >
            + Add Category
          </router-link>
        </header>

        <!-- CATEGORY TABLE -->
        <section class="bg-[#14213D]/50 backdrop-blur-xl border border-white/70 p-4 md:p-6 rounded-xl shadow-inner overflow-x-auto">
          <h3 class="cormorant-font text-xl mb-4">Categories</h3>

          <table class="w-full text-left text-sm min-w-[350px]">
            <thead class="border-b border-white/10">
              <tr>
                <th class="py-2">Category Name</th>
                <th class="py-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="category in categories"
                :key="category.id"
                class="border-b border-white/5 hover:bg-white/5 transition"
              >
                <td class="py-3">{{ category.category_name }}</td>
                <td class="py-3 text-center flex justify-center gap-2">
                  <button
                    class="px-2 py-1 rounded bg-yellow-500/70 hover:bg-yellow-500/90 text-black transition"
                    @click="editCategory(category)"
                  >
                    Edit
                  </button>
                  <button
                    class="px-2 py-1 rounded bg-red-500/70 hover:bg-red-500/90 text-black transition"
                    @click="deleteCategory(category.id)"
                  >
                    Delete
                  </button>
                </td>
              </tr>

              <tr v-if="categories.length === 0">
                <td colspan="4" class="text-center py-4 text-white/60">
                  No categories found.
                </td>
              </tr>
            </tbody>
          </table>

          <!-- PAGINATION -->
          <div
            v-if="pagination.last_page > 1"
            class="flex justify-center items-center gap-2 mt-6"
          >
            <!-- Prev -->
            <button
              :disabled="pagination.current_page === 1"
              @click="fetchCategories(pagination.current_page - 1)"
              class="px-3 py-1 rounded bg-white/10 hover:bg-white/20 disabled:opacity-30 transition"
            >
              Prev
            </button>

            <!-- Page Numbers -->
            <button
              v-for="page in pagination.last_page"
              :key="page"
              @click="fetchCategories(page)"
              :class="[
                'px-3 py-1 rounded transition',
                page === pagination.current_page
                  ? 'bg-[#4A5EB8]/90 text-white'
                  : 'bg-white/10 hover:bg-white/20'
              ]"
            >
              {{ page }}
            </button>

            <!-- Next -->
            <button
              :disabled="pagination.current_page === pagination.last_page"
              @click="fetchCategories(pagination.current_page + 1)"
              class="px-3 py-1 rounded bg-white/10 hover:bg-white/20 disabled:opacity-30 transition"
            >
              Next
            </button>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue';
import api from '@/plugins/axios';
import Navbar from '@/view/components/admin/navbar.vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const categories = ref([]);
const pagination = ref({
  current_page: 1,
  last_page: 1,
});

const fetchCategories = async (page = 1) => {
  try {
    const response = await api.get(`/category?page=${page}`);

    const result = response.data.data; // <-- sudah sesuai backend

    categories.value = result.data; // list kategori
    pagination.value = {
      current_page: result.current_page,
      last_page: result.last_page,
    };

  } catch (error) {
    console.error(error);
    categories.value = [];
  }
};

const editCategory = (category) => {
  router.push(`/edit-category/${category.id}`);
};

const deleteCategory = async (id) => {
  if (!confirm('Are you sure you want to delete this category?')) return;

  try {
    await api.delete(`/category/${id}`);
    fetchCategories(pagination.value.current_page);
  } catch (error) {
    console.error('Error deleting category:', error);
  }
};

onMounted(() => {
  fetchCategories();
});
</script>
