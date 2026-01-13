<template>
  <footer class="bg-gradient-to-b from-[#0B1B3A] to-[#0D274F] text-[#D9E6FF] py-16 px-6">
    <div class="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div>
        <h3 class="text-2xl font-cormorant font-bold bg-gradient-to-r from-[#7FB3FF] to-[#3A5A9A] bg-clip-text text-transparent mb-3">
          LUNARIS
        </h3>
        <p class="text-sm">Celestial elegance meets modern mystique. Crafting experiences under the moonlight.</p>
        <div class="flex gap-4 mt-5">
          <a href="#" class="border border-[#3A5A9A] rounded-full w-9 h-9 flex items-center justify-center hover:bg-[#3A5A9A] transition"><i data-feather="instagram"></i></a>
          <a href="#" class="border border-[#3A5A9A] rounded-full w-9 h-9 flex items-center justify-center hover:bg-[#3A5A9A] transition"><i data-feather="twitter"></i></a>
          <a href="#" class="border border-[#3A5A9A] rounded-full w-9 h-9 flex items-center justify-center hover:bg-[#3A5A9A] transition"><i data-feather="facebook"></i></a>
          <a href="#" class="border border-[#3A5A9A] rounded-full w-9 h-9 flex items-center justify-center hover:bg-[#3A5A9A] transition"><i data-feather="linkedin"></i></a>
        </div>
      </div>

      <div>
        <h4 class="font-raleway text-[#7FB3FF] font-semibold mb-4">Explore</h4>
        <ul class="space-y-2">
          <li><a href="#" class="hover:text-[#7FB3FF]">Collections</a></li>
          <li><a href="#" class="hover:text-[#7FB3FF]">Moon Phases</a></li>
          <li><a href="#" class="hover:text-[#7FB3FF]">Celestial Events</a></li>
          <li><a href="#" class="hover:text-[#7FB3FF]">Stories</a></li>
        </ul>
      </div>

      <div>
        <h4 class="font-raleway text-[#7FB3FF] font-semibold mb-4">Company</h4>
        <ul class="space-y-2">
          <li><a href="#" class="hover:text-[#7FB3FF]">About Us</a></li>
          <li><a href="#" class="hover:text-[#7FB3FF]">Philosophy</a></li>
          <li><a href="#" class="hover:text-[#7FB3FF]">Sustainability</a></li>
          <li><a href="#" class="hover:text-[#7FB3FF]">Careers</a></li>
        </ul>
      </div>

      <div>
        <h4 class="font-raleway text-[#7FB3FF] font-semibold mb-4">Support</h4>
        <ul class="space-y-2">
          <li><a href="#" class="hover:text-[#7FB3FF]">Contact</a></li>
          <li><a href="#" class="hover:text-[#7FB3FF]">FAQs</a></li>
          <li><a href="#" class="hover:text-[#7FB3FF]">Shipping</a></li>
          <li><a href="#" class="hover:text-[#7FB3FF]">Returns</a></li>
        </ul>
      </div>
    </div>

    <div class="text-center text-[#3A5A9A] text-sm mt-10 border-t border-[#0D274F] pt-4">
      &copy; 2024 LUNARIS. All rights reserved. Crafted under the moonlight.
    </div>
  </footer>
</template>

<script setup>
import { onMounted } from 'vue'
import feather from 'feather-icons'

onMounted(() => {
  feather.replace()
})
</script>
