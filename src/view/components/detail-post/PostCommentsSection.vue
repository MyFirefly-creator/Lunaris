<template>
  <div class="mt-6">
    <h3 class="text-lg font-semibold mb-4 text-[#7FB3FF]">Komentar</h3>

    <!-- LIST KOMENTAR -->
    <div class="space-y-0 max-h-96 overflow-y-auto pr-2 divide-y divide-[#FFFFFF]/5">
      <CommentItem
        v-for="c in comments"
        :key="c.id"
        :comment="c"
        @reply="handleReply"
      />

      <p v-if="!comments.length" class="text-sm text-[#B9C8EB]/70 italic py-4">
        Belum ada komentar. Jadilah yang pertama berkomentar!
      </p>
    </div>

    <!-- INPUT KOMENTAR UTAMA -->
    <div class="mt-4 flex space-x-3 pt-3 border-t border-[#FFFFFF]/10">
      <input
        :value="newComment"
        @input="$emit('update:newComment', $event.target.value)"
        @keyup.enter="$emit('addComment')"
        type="text"
        placeholder="Tambahkan komentar..."
        class="flex-1 rounded-full px-4 py-2 bg-[#0B1B3A]/60 text-[#EAE6FF] border border-[#7FB3FF]/30 placeholder:text-[#B9C8EB]/50"
      />

      <button
        @click="$emit('addComment')"
        class="bg-[#7FB3FF] hover:bg-[#9FD0FF] text-[#0B1B3A] font-bold px-5 py-2 rounded-full transition-colors"
      >
        Kirim
      </button>
    </div>
  </div>
</template>

<script setup>
import CommentItem from "./CommentItem.vue"

const props = defineProps({
  comments: Array,
  newComment: String
})

const emit = defineEmits(["addComment", "update:newComment", "nestedReply"])

const handleReply = (payload) => {
  // Teruskan ke parent untuk diproses
  emit("nestedReply", payload)
}
</script>