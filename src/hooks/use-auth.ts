'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  email: string
  name?: string
  subscriptionPlan?: {
    id: string
    name: string
    price: number
  } | null
  subscriptionExpires?: string | null
  isActive?: boolean
}

interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  isSubscribed: boolean
  isPlusSubscriber: boolean
  readingLimit: number
  articlesReadToday: number
  
  // Actions
  setUser: (user: User | null) => void
  setLoading: (loading: boolean) => void
  login: (email: string, name?: string) => Promise<void>
  logout: () => void
  checkSubscription: (email: string) => Promise<void>
  incrementReadingCount: () => void
  resetReadingCount: () => void
  canReadArticle: (requiredPlan?: string) => boolean
}

const DAILY_READING_LIMIT = 3

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      isAuthenticated: false,
      isSubscribed: false,
      isPlusSubscriber: false,
      readingLimit: DAILY_READING_LIMIT,
      articlesReadToday: 0,

      setUser: (user) => {
        const isSubscribed = !!user?.subscriptionPlan && user.isActive
        const isPlusSubscriber = user?.subscriptionPlan?.name === 'Plus' && user.isActive
        
        set({
          user,
          isAuthenticated: !!user,
          isSubscribed,
          isPlusSubscriber
        })
      },

      setLoading: (loading) => set({ isLoading: loading }),

      login: async (email: string, name?: string) => {
        set({ isLoading: true })
        try {
          // Get or create user
          const response = await fetch('/api/subscription', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, name })
          })

          if (response.ok) {
            const data = await response.json()
            get().setUser(data.user)
          }
        } catch (error) {
          console.error('Login error:', error)
        } finally {
          set({ isLoading: false })
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isSubscribed: false,
          isPlusSubscriber: false,
          articlesReadToday: 0
        })
      },

      checkSubscription: async (email: string) => {
        set({ isLoading: true })
        try {
          const response = await fetch(`/api/subscription?email=${email}`)
          if (response.ok) {
            const data = await response.json()
            get().setUser(data.user)
          }
        } catch (error) {
          console.error('Check subscription error:', error)
        } finally {
          set({ isLoading: false })
        }
      },

      incrementReadingCount: () => {
        const currentCount = get().articlesReadToday
        const isSubscribed = get().isSubscribed
        
        if (!isSubscribed && currentCount < DAILY_READING_LIMIT) {
          set({ articlesReadToday: currentCount + 1 })
        }
      },

      resetReadingCount: () => {
        set({ articlesReadToday: 0 })
      },

      canReadArticle: (requiredPlan = 'free') => {
        const state = get()
        
        if (requiredPlan === 'free') return true
        if (requiredPlan === 'blog' && state.isSubscribed) return true
        if (requiredPlan === 'plus' && state.isPlusSubscriber) return true
        
        // Free users can read up to daily limit
        if (requiredPlan === 'free' && state.articlesReadToday < DAILY_READING_LIMIT) {
          return true
        }
        
        return false
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        isSubscribed: state.isSubscribed,
        isPlusSubscriber: state.isPlusSubscriber,
        articlesReadToday: state.articlesReadToday,
        lastReadingReset: state.lastReadingReset
      })
    }
  )
)

// Reset reading count daily
if (typeof window !== 'undefined') {
  const lastReset = localStorage.getItem('lastReadingReset')
  const today = new Date().toDateString()
  
  if (lastReset !== today) {
    useAuth.getState().resetReadingCount()
    localStorage.setItem('lastReadingReset', today)
  }
}