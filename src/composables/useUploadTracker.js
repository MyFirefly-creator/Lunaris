import { ref } from 'vue'

// Global state untuk upload tracking
const uploads = ref([])

export function useUploadTracker() {
  const addUpload = (post) => {
    const uploadItem = {
      id: Date.now(), // Temporary ID
      title: post.title,
      status: 'uploading', // 'uploading', 'processing', 'completed', 'failed'
      message: 'Mengunggah gambar...',
      progress: 0,
      createdAt: Date.now()
    }

    uploads.value.push(uploadItem)
    return uploadItem
  }

  const updateUpload = (id, updates) => {
    const index = uploads.value.findIndex(u => u.id === id)
    if (index !== -1) {
      uploads.value[index] = { ...uploads.value[index], ...updates }
    }
  }

  const removeUpload = (id) => {
    uploads.value = uploads.value.filter(u => u.id !== id)
  }

  const clearCompleted = () => {
    uploads.value = uploads.value.filter(u => u.status !== 'completed')
  }

  return {
    uploads,
    addUpload,
    updateUpload,
    removeUpload,
    clearCompleted
  }
}