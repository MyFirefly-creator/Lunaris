<template>
  <div class="min-h-screen bg-gradient-to-b from-[#0A0F2D] via-[#0F1A3C] to-[#1E2A55] text-white relative overflow-x-hidden raleway-font">
    
    <!-- STARFIELD BACKGROUND -->
    <div class="absolute inset-0 -z-10 pointer-events-none">
      <div class="w-full h-full bg-gradient-to-b from-[#0A0F2D] via-[#14213D] to-[#1E2A55]"></div>
      <div class="absolute top-[-220px] right-[-180px] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#8EA6FF]/50 via-[#4A5EB8]/30 to-transparent blur-[180px] animate-pulse"></div>
      <div class="absolute bottom-[-120px] left-1/2 -translate-x-1/2 w-[1400px] h-[500px] bg-gradient-to-t from-[#1E2A55]/90 via-[#24376B]/60 to-transparent blur-[220px]"></div>
      <div class="absolute inset-0 opacity-30 bg-[url('/stars.png')] bg-cover bg-center animate-starfield"></div>
    </div>

    <div class="flex min-h-screen">

      <!-- MOBILE NAV -->
      <div class="md:hidden w-full fixed top-0 z-20">
        <Navbar />
      </div>

      <!-- DESKTOP NAV -->
      <div class="hidden md:block fixed h-screen w-64 z-20">
        <Navbar />
      </div>

      <!-- MAIN -->
      <main class="flex-1 p-4 md:p-10 mt-20 md:mt-10 md:ml-64 max-w-full">

        <!-- HEADER -->
        <header class="w-full flex flex-wrap mb-6 md:mb-10 py-4 px-4 md:px-6 rounded-xl bg-[#1E2A55]/50 backdrop-blur-md border border-white/70 gap-2 md:gap-0 justify-between items-start md:items-center">
          <h2 class="cormorant-font text-2xl truncate">Admin Dashboard</h2>
          <div class="text-sm opacity-80 truncate">Welcome back, Admin</div>
        </header>

        <!-- ANALYTICS CARDS -->
        <div class="flex flex-col sm:flex-row sm:flex-wrap gap-4 mb-8 justify-center">
          <div class="flex-1 min-w-[180px] max-w-xs p-4 md:p-6 rounded-xl bg-[#14213D]/60 border border-white/70 shadow-lg hover:shadow-[0_0_40px_rgba(142,166,255,0.5)] transition text-center">
            <p class="cinzel-font text-sm opacity-70 truncate">Active Users (7 days)</p>
            <h3 class="text-2xl md:text-3xl mt-2 cormorant-font">{{ stats.active_users_7days }}</h3>
          </div>

          <div class="flex-1 min-w-[180px] max-w-xs p-4 md:p-6 rounded-xl bg-[#14213D]/60 border border-white/70 shadow-lg hover:shadow-[0_0_40px_rgba(142,166,255,0.5)] transition text-center">
            <p class="cinzel-font text-sm opacity-70 truncate">Posts (7 days)</p>
            <h3 class="text-2xl md:text-3xl mt-2 cormorant-font">{{ stats.posts_7days }}</h3>
          </div>

          <div class="flex-1 min-w-[180px] max-w-xs p-4 md:p-6 rounded-xl bg-[#14213D]/60 border border-white/70 shadow-lg hover:shadow-[0_0_40px_rgba(142,166,255,0.5)] transition text-center">
            <p class="cinzel-font text-sm opacity-70 truncate">Unhandled Reports</p>
            <h3 class="text-2xl md:text-3xl mt-2 cormorant-font">{{ stats.pending_reports }}</h3>
          </div>
        </div>

        <!-- CHART SECTION -->
        <section class="bg-[#14213D]/50 backdrop-blur-xl border border-white/70 p-4 md:p-6 rounded-xl shadow-inner mb-8">
          <h3 class="cormorant-font text-xl mb-4">System Activity (Last 7 Days)</h3>
          <apexchart
            width="100%"
            type="line"
            :options="chartOptions"
            :series="chartSeries"
          />
        </section>

        <!-- TABLE SECTION -->
        <section class="bg-[#14213D]/50 backdrop-blur-xl border border-white/70 p-4 md:p-6 rounded-xl shadow-inner overflow-x-auto">
          <h3 class="cormorant-font text-xl mb-4">Recent Activity</h3>
          <table class="w-full text-left text-sm min-w-[350px]">
            <thead class="border-b border-white/10">
              <tr>
                <th class="py-2">User</th>
                <th class="py-2">Action</th>
                <th class="py-2">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b border-white/5 hover:bg-white/5 transition" v-for="item in recentActivity" :key="item.id">
                <td class="py-3">{{ item.user }}</td>
                <td class="py-3">{{ item.action }}</td>
                <td class="py-3">{{ item.date }}</td>
              </tr>
            </tbody>
          </table>
        </section>

      </main>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "@/plugins/axios";
import Navbar from "../components/admin/navbar.vue";

const stats = ref({
  active_users_7days: 0,
  posts_7days: 0,
  pending_reports: 0,
});

const recentActivity = ref([]);

// Fungsi bantu buat 7 hari
const fill7Days = (value) => [0, 0, 0, 0, 0, 0, value ?? 0];

// APEX CHART SETUP
const chartOptions = ref({
  chart: { id: "system-activity", foreColor: "#ffffff", toolbar: { show: false } },
  stroke: { curve: "smooth", width: 3 },
  dataLabels: { enabled: false },
  xaxis: { categories: [], labels: { style: { colors: "#C7D2FE" } } },
  yaxis: { labels: { style: { colors: "#C7D2FE" } } },
  grid: { borderColor: "rgba(255,255,255,0.2)", strokeDashArray: 4 },
  colors: ["#8EA6FF", "#C084FC", "#F87171"],
  tooltip: { theme: "dark" },
});

const chartSeries = ref([
  { name: "Active Users", data: [] },
  { name: "Posts", data: [] },
  { name: "Pending Reports", data: [] }
]);

const fetchStats = async () => {
  try {
    const response = await api.get("/dashboard-stats");

    // Update stats cards
    stats.value.active_users_7days = response.data.active_users_7_days;
    stats.value.posts_7days = response.data.posts_last_7_days;
    stats.value.pending_reports = response.data.pending_reports;

    // Update recent activity
    recentActivity.value = response.data.recent_activity || [];

    // Update chart series (7 hari)
    chartSeries.value = [
      { name: "Active Users", data: fill7Days(stats.value.active_users_7days) },
      { name: "Posts", data: fill7Days(stats.value.posts_7days) },
      { name: "Pending Reports", data: fill7Days(stats.value.pending_reports) }
    ];

    // Buat x-axis 7 hari terakhir
    const today = new Date();
    chartOptions.value.xaxis.categories = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(today.getDate() - (6 - i));
      return `${d.getDate()} ${d.toLocaleString("default", { month: "short" })}`;
    });

  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
  }
};

onMounted(() => fetchStats());
</script>

<style scoped>
@import "@/assets/font.css";

.cormorant-font { font-family: "Cormorant Garamond", serif; }
.cinzel-font { font-family: "Cinzel Decorative", cursive; }
.raleway-font { font-family: "Raleway", sans-serif; }

@keyframes starfield {
  0% { background-position: 0 0; }
  100% { background-position: -200px 200px; }
}
.animate-starfield { animation: starfield 120s linear infinite; }
</style>
