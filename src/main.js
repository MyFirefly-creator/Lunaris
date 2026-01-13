import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import api from './plugins/axios'
import router from './router'
import './assets/tailwind.css'
import './assets/font.css'
import VueApexCharts from "vue3-apexcharts"

const app = createApp(App)

app.config.globalProperties.$api = api

app.use(router)
app.use(VueApexCharts) 
app.use(createPinia())

app.mount('#app')
