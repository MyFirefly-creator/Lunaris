<template>
  <Transition name="slide-fade">
    <div 
      v-if="uploads.length > 0" 
      class="fixed bottom-6 right-6 z-50 w-96 max-h-[80vh] overflow-y-auto space-y-3"
    >
      <TransitionGroup name="list">
        <div
          v-for="upload in uploads"
          :key="upload.id"
          class="bg-[#061229]/95 backdrop-blur-md border border-[#3A5A9A]/40 rounded-xl shadow-2xl p-4"
        >
          <!-- Header -->
          <div class="flex items-start justify-between mb-3">
            <div class="flex-1 min-w-0">
              <h4 class="text-sm font-semibold text-[#EAE6FF] truncate">
                {{ upload.title }}
              </h4>
              <p class="text-xs text-[#7FB3FF]/70 mt-1">
                {{ upload.message }}
              </p>
            </div>

            <!-- Close button -->
            <button
              v-if="upload.status === 'completed' || upload.status === 'failed'"
              @click="removeUpload(upload.id)"
              class="ml-3 text-[#EAE6FF]/60 hover:text-[#EAE6FF] flex-shrink-0"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Progress Bar -->
          <div v-if="upload.status === 'uploading' || upload.status === 'processing'" class="relative">
            <div class="flex items-center gap-2 mb-2">
              <!-- Loading Spinner -->
              <svg
                class="animate-spin h-4 w-4 text-[#7FB3FF]"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>

              <!-- Status Badge -->
              <span class="text-xs font-medium px-2 py-0.5 rounded-full bg-[#3A5A9A]/50 text-[#7FB3FF]">
                {{ getStatusText(upload.status) }}
              </span>
            </div>

            <!-- Progress Bar -->
            <div class="w-full bg-[#0B1B3A]/60 rounded-full h-1.5 overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-500 ease-out bg-[#7FB3FF]"
                :style="{ width: upload.progress + '%' }"
              ></div>
            </div>
          </div>

          <!-- Success State -->
          <div v-else-if="upload.status === 'completed'" class="flex items-center gap-2">
            <svg class="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            <span class="text-sm text-green-400 font-medium">Post berhasil dibuat!</span>
          </div>

          <!-- Error State -->
          <div v-else-if="upload.status === 'failed'" class="flex items-center gap-2">
            <svg class="h-5 w-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
            <span class="text-sm text-red-400 font-medium">Upload gagal</span>
          </div>
        </div>
      </TransitionGroup>

      <!-- Clear All Button -->
      <div v-if="hasCompletedUploads" class="text-center">
        <button
          @click="clearCompleted"
          class="text-xs text-[#7FB3FF]/70 hover:text-[#7FB3FF] underline"
        >
          Bersihkan semua
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed } from 'vue'
import { useUploadTracker } from '@/composables/useUploadTracker'

const { uploads, removeUpload, clearCompleted } = useUploadTracker()

const hasCompletedUploads = computed(() => {
  return uploads.value.some(u => u.status === 'completed')
})

const getStatusText = (status) => {
  const statusMap = {
    uploading: 'Mengunggah',
    processing: 'Memproses',
    completed: 'Selesai',
    failed: 'Gagal'
  }
  return statusMap[status] || status
}
</script>

<style scoped>
/* Slide fade transition */
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateX(20px);
  opacity: 0;
}

/* List transition */
.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}

.list-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.list-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

.list-move {
  transition: transform 0.3s ease;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: rgba(11, 27, 58, 0.5);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: rgba(127, 179, 255, 0.3);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(127, 179, 255, 0.5);
}
</style>