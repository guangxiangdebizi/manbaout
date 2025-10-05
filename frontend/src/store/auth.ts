import { create } from 'zustand'

export type AuthUser = {
  id: number
  username: string
  displayName: string
  avatar?: string
  statusMessage?: string
  language: string
  timezone: string
  email?: string
}

export type AuthState = {
  token: string | null
  user: AuthUser | null
  setToken: (token: string | null) => void
  setUser: (user: AuthUser | null) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  setToken: (token) => set({ token }),
  setUser: (user) => set({ user }),
  logout: () => set({ token: null, user: null }),
}))

export const authStore = {
  getState: () => useAuthStore.getState(),
  setState: useAuthStore.setState,
}
