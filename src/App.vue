<template>
  <div id="app">
    <router-view />
    
    <!-- Upload Notification (global) -->
    <UploadNotification />
  </div>
</template>

<script>
import UploadNotification from '@/view/components/UploadNotification.vue'

export default {
  name: "App",
  components: {
    UploadNotification
  }
}
</script>