<template>
  <div class="min-h-screen bg-gradient-to-b from-[#0A0F2D] via-[#0F1A3C] to-[#1E2A55] text-white relative overflow-x-hidden raleway-font">
    <!-- BACKGROUND -->
    <div class="absolute inset-0 -z-10 pointer-events-none">
      <div class="w-full h-full bg-gradient-to-b from-[#0A0F2D] via-[#14213D] to-[#1E2A55]"></div>
      <div class="absolute top-[-220px] right-[-180px] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#8EA6FF]/50 via-[#4A5EB8]/30 to-transparent blur-[180px] animate-pulse"></div>
      <div class="absolute bottom-[-120px] left-1/2 -translate-x-1/2 w-[1400px] h-[500px] bg-gradient-to-t from-[#1E2A55]/90 via-[#24376B]/60 to-transparent blur-[220px]"></div>
      <div class="absolute inset-0 opacity-30 bg-[url('/stars.png')] bg-cover bg-center animate-starfield"></div>
    </div>

    <div class="flex min-h-screen flex-col md:flex-row">
      <!-- MOBILE NAV -->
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
        <header class="w-full flex mb-8 py-4 px-6 rounded-xl bg-[#1E2A55]/50 backdrop-blur-md border border-white/20 justify-between items-center">
          <h2 class="cormorant-font text-3xl font-semibold tracking-wide">Report Management</h2>
        </header>

        <!-- TABLE CARD DESKTOP -->
        <div class="hidden md:block bg-[#1E2A55]/50 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-xl overflow-x-auto">
          <table class="min-w-full table-auto text-left">
            <thead>
              <tr class="border-b border-white/20 text-white/70 text-sm uppercase tracking-wide">
                <th class="px-6 py-3">No</th>
                <th class="px-6 py-3">User</th>
                <th class="px-6 py-3">Post</th>
                <th class="px-6 py-3 text-center">Aksi</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="(warning, index) in warnings" :key="warning.id" class="border-b border-white/10 hover:bg-white/10 transition text-sm">
                <td class="px-6 py-3 font-medium">{{ index + 1 }}</td>
                <td class="px-6 py-3">{{ warning.user?.username || 'Deleted' }}</td>
                <td class="px-6 py-3 truncate max-w-[200px]">{{ warning.post?.title || 'Deleted' }}</td>
                <td class="px-6 py-3 flex justify-center gap-3">
                  <button @click="openModal(warning)" class="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 transition text-sm font-medium shadow">Detail</button>
                  <button @click="deleteWarning(warning.id)" class="px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 transition text-sm font-medium shadow">Hapus</button>
                </td>
              </tr>
              <tr v-if="warnings.length === 0">
                <td colspan="4" class="py-6 text-center text-white/60">Tidak ada laporan</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- CARD MOBILE -->
        <div class="md:hidden flex flex-col gap-4">
          <div v-for="(warning, index) in warnings" :key="warning.id" class="bg-[#1E2A55]/50 border border-white/10 rounded-2xl p-4 shadow flex flex-col gap-2">
            <p class="text-sm font-semibold">#{{ index + 1 }} - {{ warning.user?.username || 'Deleted' }}</p>
            <p class="text-sm truncate"><b>Post:</b> {{ warning.post?.title || 'Deleted' }}</p>
            <div class="flex gap-2 mt-2">
              <button @click="openModal(warning)" class="flex-1 px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium">Detail</button>
              <button @click="deleteWarning(warning.id)" class="flex-1 px-3 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-sm font-medium">Hapus</button>
            </div>
          </div>
          <div v-if="warnings.length === 0" class="py-6 text-center text-white/60">Tidak ada laporan</div>
        </div>

        <!-- PAGINATION -->
        <div class="flex justify-center items-center gap-2 mt-6">
          <button class="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg disabled:opacity-30" :disabled="pagination.current_page === 1" @click="changePage(pagination.current_page - 1)">Prev</button>
          <button v-for="page in pagination.last_page" :key="page" @click="changePage(page)" class="px-3 py-1 rounded-lg transition border border-white/20" :class="pagination.current_page === page ? 'bg-blue-600 border-blue-400' : 'bg-white/10 hover:bg-white/20'">{{ page }}</button>
          <button class="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg disabled:opacity-30" :disabled="pagination.current_page === pagination.last_page" @click="changePage(pagination.current_page + 1)">Next</button>
        </div>

        <!-- MODAL DETAIL -->
        <div v-if="modalOpen" class="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
          <div class="bg-[#1E2A55] p-6 rounded-2xl shadow-2xl border border-white/20 w-[90%] md:w-[500px] animate-fadeIn">
            <h3 class="text-xl mb-4 font-semibold">Detail Laporan</h3>
            <div class="space-y-3 text-sm">
              <p><span class="text-white/60">User:</span> {{ selected.user?.username || 'Deleted' }}</p>
              <p><span class="text-white/60">Post:</span> {{ selected.post?.title || 'Deleted' }}</p>
              <p><span class="text-white/60">Reason:</span> {{ selected.reason }}</p>
              <p><span class="text-white/60">Appeal:</span> {{ selected.appeal_text || '—' }}</p>
              <p>
                <span class="text-white/60">Status:</span>
                <span
                  class="px-2 py-1 rounded-md text-xs font-semibold"
                  :class="{
                    'text-yellow-300 bg-yellow-900/40': selected.status === 'pending',
                    'text-blue-300 bg-blue-900/40': selected.status === 'review',
                    'text-green-300 bg-green-900/40': selected.status === 'approved',
                    'text-red-300 bg-red-900/40': selected.status === 'rejected'
                  }"
                >
                  {{ selected.status }}
                </span>
              </p>
              <p v-if="selected.appeal_text">
                <span class="text-white/60">Final Status:</span>
                <span
                  class="px-2 py-1 rounded-md text-xs font-semibold"
                  :class="{
                    'text-green-300 bg-green-900/40': selected.final_status === 'approved',
                    'text-red-300 bg-red-900/40': selected.final_status === 'rejected',
                    'text-white/40 bg-white/10': !selected.final_status
                  }"
                >
                  {{ selected.final_status || '—' }}
                </span>
              </p>
            </div>

            <div class="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <!-- EDIT STATUS -->
              <select v-model="selected.status" @change="updateStatus(selected.id, selected.status)" class="bg-[#24376B] border border-white/20 rounded-md px-2 py-1 text-sm text-white cursor-pointer">
                <option value="pending">Pending</option>
                <option value="review">Review</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>

              <!-- EDIT FINAL STATUS -->
              <select v-if="selected.appeal_text" v-model="selected.final_status" @change="updateFinal(selected.id, selected.final_status)" class="bg-[#24376B] border border-white/20 rounded-md px-2 py-1 text-sm text-white cursor-pointer">
                <option value="">-- Final Status --</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>

              <div class="flex gap-2 mt-2 md:mt-0">
                <button @click="goToDetail(selected.post?.slug)" class="px-3 py-1 rounded-md bg-blue-600 hover:bg-blue-500 transition text-sm font-medium">Detail Post</button>
                <button @click="modalOpen = false" class="px-4 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition">Tutup</button>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "@/plugins/axios";
import Navbar from "@/view/components/admin/navbar.vue";
import { useRouter } from "vue-router";

const router = useRouter();
const warnings = ref([]);
const modalOpen = ref(false);
const selected = ref({});
const pagination = ref({ current_page: 1, last_page: 1 });

const goToDetail = (slug) => {
  if (!slug) return alert("Post sudah dihapus.");
  router.push(`/detail-posts/${slug}`);
};

const openModal = (warning) => {
  selected.value = { ...warning };
  modalOpen.value = true;
};

const fetchWarnings = async (page = 1) => {
  try {
    const response = await api.get(`/warnings?page=${page}`);
    const result = response.data.data;
    warnings.value = result.data;
    pagination.value = { current_page: result.current_page, last_page: result.last_page };
  } catch (error) {
    console.error(error);
  }
};

const changePage = (page) => {
  if (page < 1 || page > pagination.value.last_page) return;
  fetchWarnings(page);
};

const deleteWarning = async (id) => {
  if (!confirm("Apakah anda yakin ingin menghapus laporan ini?")) return;
  try {
    await api.delete(`/warnings/${id}`);
    warnings.value = warnings.value.filter((w) => w.id !== id);
  } catch (error) {
    console.error(error);
  }
};

const updateStatus = async (id, status) => {
  try {
    await api.put(`/warnings/${id}/status`, { status });
    fetchWarnings();
  } catch (error) {
    console.error(error);
  }
};

const updateFinal = async (id, final_status) => {
  try {
    await api.put(`/warnings/${id}/final`, { final_status });
    fetchWarnings();
  } catch (error) {
    console.error(error);
  }
};

onMounted(() => {
  fetchWarnings();
});
</script>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
.animate-fadeIn { animation: fadeIn 0.2s ease-out; }
</style>
