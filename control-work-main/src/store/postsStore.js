import { create } from 'zustand'
import { api } from '../api/instance'

export const usePostsStore = create((set) => ({
  posts: [],
  loading: false,
  error: null,

  fetchPosts: async () => {
    set({ loading: true, error: null })

    try {
      const response = await api.get('/posts')
      set({ posts: response.data || [], loading: false })
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.message || 'Ошибка загрузки постов',
      })
    }
  },

  createPost: async (payload) => {
    set({ loading: true, error: null })

    try {
      const response = await api.post('/posts', payload)
      set((state) => ({
        posts: [response.data, ...state.posts],
        loading: false,
      }))
      return true
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.message || 'Ошибка создания поста',
      })
      return false
    }
  },

  clearError: () => set({ error: null }),
}))
