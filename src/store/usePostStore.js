import { defineStore } from 'pinia'
import api from '@/plugins/axios'

export const usePostStore = defineStore('postStore', {
  state: () => ({
    posts: []
  }),

  actions: {
    async fetchPosts(query = '') {
      const response = await api.get(`/posts${query}`)
      this.posts = response.data.data || response.data
    }
  }
})
