<template>
  <!-- HALAMAN DETAIL POST -->
  <div
    class="min-h-screen bg-gradient-to-b from-[#0B1B3A] via-[#1A2E5A] to-[#7FB3FF] text-[#EAE6FF] raleway-font relative overflow-hidden"
  >
    <!-- BACKGROUND GLOW -->
    <div class="absolute -z-10 inset-0 flex justify-center items-center">
      <div
        class="w-[60rem] h-[60rem] bg-gradient-to-b from-[#3A5A9A]/30 to-[#7FB3FF]/40 blur-[120px] rounded-full opacity-50"
      ></div>
    </div>

    <!-- NAVBAR -->
    <CostumNavbar />

    <!-- KONTEN UTAMA -->
    <div
      v-if="!isLoading && post"
      class="max-w-7xl mx-auto py-12 px-4 lg:px-0 mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8"
    >
      <!-- KIRI -->
      <div class="border border-[#FFFFFF]/30 rounded-3xl p-6 bg-[#16254A]/40 space-y-5 ml-3">

        <!-- SLIDER -->
        <PostImageSlider 
          :images="post.images"
          :currentIndex="currentIndex"
          @prev="prevImage"
          @next="nextImage"
          @go-to="goToImage"
        />

        <!-- DETAIL -->
        <PostDetailContent 
          :post="post"
          :isLiked="isLiked"
          @toggle-like="toggleLike"
          @download="downloadImage"
          @back="goBack"
          @report="sendWarning"
        />

        <!-- KOMENTAR -->
        <PostCommentsSection 
          :comments="comments"
          :newComment="newComment"
          @add-comment="addComment"
          @nested-reply="sendNestedReply"
          @update:newComment="(value) => newComment = value"
        />
      </div>

      <!-- KANAN: RECOMMENDED POSTS -->
      <div class="grid grid-cols-2 gap-4">
        <div
          v-for="rec in recommended"
          :key="rec.id"
          @click="openRecommended(rec.slug)"
          class="overflow-hidden rounded-2xl shadow-md border border-[#FFFFFF]/20 cursor-pointer"
        >
          <img
            :src="getImageUrl(rec.images[0]?.image)"
            class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      </div>
    </div>

    <!-- BAWAH: RECOMMENDED TAMBAHAN -->
    <div v-if="!isLoading" class="max-w-7xl mx-auto mt-10 px-4">
      <h2 class="text-[#7FB3FF] font-semibold mb-4 text-xl">Gambar Serupa Lainnya</h2>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          v-for="rec in recommendedBottom"
          :key="'rec-bottom-' + rec.id"
          @click="openRecommended(rec.slug)"
          class="overflow-hidden rounded-2xl shadow-md border border-[#FFFFFF]/20 cursor-pointer"
        >
          <img
            :src="rec.images[0]?.image"
            class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      </div>
    </div>

    <!-- LOADING -->
    <div v-else class="flex justify-center items-center min-h-screen">
      <p class="text-[#7FB3FF] text-lg animate-pulse">Memuat postingan...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// COMPONENT
import CostumNavbar from '../components/costum-navbar.vue'
import PostImageSlider from '../components/detail-post/PostImageSlider.vue'
import PostDetailContent from '../components/detail-post/PostDetailContent.vue'
import PostCommentsSection from '../components/detail-post/PostCommentsSection.vue'

// AXIOS
import api from '@/plugins/axios'

const route = useRoute()
const router = useRouter()

// STATES
const slug = ref(route.params.slug)
const post = ref(null)
const isLoading = ref(true)
const currentIndex = ref(0)
const isLiked = ref(false)
const comments = ref([])
const newComment = ref("")

// RECOMMENDED POSTS
const recommended = ref([])
const recommendedBottom = ref([])
const getImageUrl = (path) => {
  const baseUrl = import.meta.env.VITE_API_URL || "";
  return path ? `${baseUrl}/${path}` : "/default-image.png";
};

// NORMALIZE KOMENTAR
const normalizeComment = (comment) => {
  return {
    id: comment.id,
    user: comment.user?.username || "Unknown",
    text: comment.comment_text,
    replies: Array.isArray(comment.replies)
      ? comment.replies.map(r => normalizeComment(r))
      : []
  }
}

//
// AMBIL POST UTAMA
//
const getPost = async () => {
  try {
    const res = await api.get(`/posts/${slug.value}`)
    post.value = res.data
    console.log("Post data:", post.value)

    comments.value = (post.value.comments || []).map(c => normalizeComment(c))
  } catch (err) {
    console.error("Gagal ambil post:", err)
  } finally {
    isLoading.value = false
  }
}

//
// AMBIL RECOMMENDED POSTS
//
const getRecommended = async () => {
  try {
    const res = await api.get(`/posts/${slug.value}/recommended`)
    console.log(res.data)
    recommended.value = res.data.slice(0, 4)
    recommendedBottom.value = res.data.slice(4, 8)
  } catch (err) {
    console.error("Gagal ambil recommended:", err)
  }
}

//
// KETIKA KLIK POST RECOMMENDED
//
const openRecommended = (slugValue) => {
  router.push(`/detail-posts/${slugValue}`)
}

//
// SLIDER
//
const prevImage = () => {
  if (!post.value?.images?.length) return
  currentIndex.value =
    (currentIndex.value - 1 + post.value.images.length) % post.value.images.length
}

const nextImage = () => {
  if (!post.value?.images?.length) return
  currentIndex.value =
    (currentIndex.value + 1) % post.value.images.length
}

const goToImage = (i) => (currentIndex.value = i)

//
// LIKE
//
const toggleLike = async () => {
  try {
    const id = post.value.id
    if (!isLiked.value) {
      await api.post('/likes', { post_id: id })
      isLiked.value = true
    } else {
      await api.delete(`/likes/${id}`)
      isLiked.value = false
    }
  } catch (err) {
    console.error("Like error:", err)
  }
}

//
// DOWNLOAD
//
const downloadImage = async () => {
  try {
    const currentImage = post.value.images[currentIndex.value]
    const postId = post.value.id
    const imageId = currentImage.id

    const response = await api.get(`/posts/${postId}/download/${imageId}`, {
      responseType: 'blob'
    })

    let filename = ''
    const disposition = response.headers["content-disposition"]

    if (disposition?.includes("filename=")) {
      filename = disposition.split("filename=")[1].replace(/"/g, "")
    } else {
      const ext = currentImage.image.split('.').pop()
      filename = `${post.value.title}.${ext}`
    }

    const url = window.URL.createObjectURL(new Blob([response.data]))
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.URL.revokeObjectURL(url)
  } catch (err) {
    console.error("Gagal download:", err)
  }
}

//
// BACK
//
const goBack = () => router.push('/')

//
// KOMENTAR
//
const addComment = async () => {
  if (!newComment.value.trim()) return

  try {
    const res = await api.post(`/posts/${post.value.id}/comments`, {
      comment_text: newComment.value
    })

    comments.value.push({
      id: res.data.data.id,
      user: res.data.data.user.username,
      text: res.data.data.comment_text,
      replies: []
    })

    newComment.value = ''
  } catch (err) {
    console.error("Gagal kirim komentar:", err)
  }
}

const sendNestedReply = async ({ parent_id, text }) => {
  try {
    const res = await api.post(`/comments/${parent_id}/reply`, {
      comment_text: text
    })

    const reply = {
      id: res.data.data.id,
      user: res.data.data.user.username,
      text: res.data.data.comment_text,
      replies: []
    }

    const insertReply = (arr) => {
      for (let c of arr) {
        if (c.id === parent_id) {
          c.replies.push(reply)
          return true
        }
        if (insertReply(c.replies)) return true
      }
      return false
    }

    insertReply(comments.value)
  } catch (err) {
    console.error("Gagal reply nested:", err)
  }
}

//
// WARNING / REPORT
//
const sendWarning = async (reason) => {
  try {
    await api.post('/warnings', {
      post_id: post.value.id,
      user_id: post.value.user.id,
      reason
    })

    alert("Laporan terkirim!")
  } catch (err) {
    console.error(err)
    alert("Gagal mengirim laporan")
  }
}

//
// LOAD SAAT PAGE PERTAMA KALI DIBUKA
//
onMounted(() => {
  getPost()
  getRecommended()
})

//
// JIKA SLUG BERUBAH (KLIK RECOMMENDED)
//
watch(
  () => route.params.slug,
  (newSlug) => {
    slug.value = newSlug
    isLoading.value = true
    getPost()
    getRecommended()
    currentIndex.value = 0
  }
)
</script>
