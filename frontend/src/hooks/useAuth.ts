import { useMemo } from 'react'

import { useAuthStore } from '@/store/auth'

export const useAuth = () => {
  const token = useAuthStore((state) => state.token)
  const user = useAuthStore((state) => state.user)
  const setToken = useAuthStore((state) => state.setToken)
  const setUser = useAuthStore((state) => state.setUser)
  const logout = useAuthStore((state) => state.logout)

  return useMemo(
    () => ({
      token,
      user,
      setToken,
      setUser,
      logout,
      isAuthenticated: Boolean(user && token),
    }),
    [token, user, setToken, setUser, logout],
  )
}
