<template>
  <div class="flex">
    <!-- VERTICAL LINE (hanya untuk reply/nested) -->
    <div v-if="depth > 0" class="flex-shrink-0 w-8 relative">
      <div class="absolute left-4 top-0 bottom-0 w-0.5 bg-[#FFFFFF]/10"></div>
    </div>

    <!-- CONTENT -->
    <div class="flex-1 py-3">
      <!-- USERNAME & TEXT -->
      <div class="flex items-start space-x-2">
        <p class="text-sm">
          <span class="text-[#EAE6FF] font-semibold">{{ comment.user }}</span>
          <span class="text-[#B9C8EB] ml-2">{{ comment.text }}</span>
        </p>
      </div>

      <!-- ACTION BUTTONS -->
      <div class="flex items-center space-x-4 mt-1 ml-1">
        <button
          @click="toggleReply"
          class="text-xs text-[#B9C8EB]/70 hover:text-[#EAE6FF]"
        >
          Balas
        </button>
        <span class="text-xs text-[#B9C8EB]/50">
          {{ formatDate(comment.createdAt) }}
        </span>
      </div>

      <!-- TOMBOL VIEW MORE REPLIES -->
      <button
        v-if="comment.replies && comment.replies.length > 0 && !showReplies"
        @click="showReplies = true"
        class="text-xs text-[#7FB3FF] hover:text-[#9FD0FF] mt-2 ml-1 flex items-center space-x-1"
      >
        <span>── Lihat {{ comment.replies.length }} balasan lainnya</span>
      </button>

      <!-- TOMBOL HIDE REPLIES -->
      <button
        v-if="comment.replies && comment.replies.length > 0 && showReplies"
        @click="showReplies = false"
        class="text-xs text-[#B9C8EB]/70 hover:text-[#EAE6FF] mt-2 ml-1"
      >
        ── Sembunyikan balasan
      </button>

      <!-- INPUT BALASAN -->
      <div v-if="showReplyBox" class="mt-3">
        <input
          ref="replyInput"
          v-model="replyText"
          type="text"
          placeholder="Tulis balasan..."
          @keyup.enter="send"
          class="w-full rounded-full px-4 py-2 bg-[#0B1B3A]/50 text-[#EAE6FF] border border-[#7FB3FF]/30 text-sm placeholder:text-[#B9C8EB]/50"
        />

        <div class="flex space-x-2 mt-2">
          <button
            @click="send"
            class="bg-[#7FB3FF] hover:bg-[#9FD0FF] text-[#0B1B3A] px-4 py-1 rounded-full text-xs font-semibold"
          >
            Kirim
          </button>
          <button
            @click="cancelReply"
            class="text-[#B9C8EB]/70 hover:text-[#EAE6FF] px-3 py-1 text-xs"
          >
            Batal
          </button>
        </div>
      </div>

      <!-- CHILD REPLIES (RECURSIVE WITH DEPTH) -->
      <div v-if="showReplies && comment.replies && comment.replies.length > 0" class="space-y-0 mt-2">
        <CommentItem
          v-for="child in comment.replies"
          :key="child.id"
          :comment="child"
          :depth="depth + 1"
          @reply="$emit('reply', $event)"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from "vue"
import CommentItem from './CommentItem.vue'

const props = defineProps({
  comment: Object,
  parentId: Number,
  depth: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(["reply"])

const showReplyBox = ref(false)
const showReplies = ref(false)
const replyText = ref("")
const replyInput = ref(null)

const toggleReply = async () => {
  showReplyBox.value = !showReplyBox.value

  if (showReplyBox.value) {
    replyText.value = `@${props.comment.user} `
    showReplies.value = true
    await nextTick()
    replyInput.value?.focus()
  }
}

const send = () => {
  if (!replyText.value.trim()) return

  emit("reply", {
    parent_id: props.comment.id,
    text: replyText.value
  })

  replyText.value = ""
  showReplyBox.value = false
  showReplies.value = true
}

const cancelReply = () => {
  replyText.value = ""
  showReplyBox.value = false
}

const formatDate = (date) => {
  if (!date) return ""
  const now = new Date()
  const commentDate = new Date(date)
  const diff = Math.floor((now - commentDate) / 1000)

  if (diff < 60) return "Baru saja"
  if (diff < 3600) return `${Math.floor(diff / 60)} menit`
  if (diff < 86400) return `${Math.floor(diff / 3600)} jam`
  return `${Math.floor(diff / 86400)} hari`
}
</script>