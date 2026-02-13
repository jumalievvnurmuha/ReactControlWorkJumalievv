import { create } from 'zustand'
import { api } from '../api/instance'

const TOKEN_KEY = 'token'
const USER_KEY = 'user'

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,

  initAuth: () => {
    const token = localStorage.getItem(TOKEN_KEY)
    const savedUser = localStorage.getItem(USER_KEY)

    if (!token || !savedUser) {
      return
    }

    try {
      const user = JSON.parse(savedUser)
      set({
        user,
        token,
        isAuthenticated: true,
      })
    } catch {
      localStorage.removeItem(USER_KEY)
      localStorage.removeItem(TOKEN_KEY)
    }
  },

  register: async (payload) => {
    set({ loading: true, error: null })

    try {
      await api.post('/register', payload)
      set({ loading: false })
      return true
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.message || 'Ошибка регистрации',
      })
      return false
    }
  },

  login: async (payload) => {
    set({ loading: true, error: null })

    try {
      const response = await api.post('/auth', payload)
      const token = response.data?.token
      const user = response.data?.data || response.data?.user

      if (!token || !user) {
        throw new Error('Неверный ответ сервера')
      }

      localStorage.setItem(TOKEN_KEY, token)
      localStorage.setItem(USER_KEY, JSON.stringify(user))

      set({
        user,
        token,
        isAuthenticated: true,
        loading: false,
      })

      return true
    } catch (error) {
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: error.response?.data?.message || error.message || 'Ошибка входа',
      })
      return false
    }
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)

    set({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      error: null,
    })
  },

  clearError: () => set({ error: null }),
}))
