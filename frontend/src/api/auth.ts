import { apiClient } from '@/api/client'
import type { AuthUser } from '@/store/auth'

export type GoogleAuthPayload = {
  token: string
}

export const fetchCurrentUser = async () => {
  const response = await apiClient.get<AuthUser>('/accounts/users/me/')
  return response.data
}

export const exchangeGoogleToken = async (payload: GoogleAuthPayload) => {
  const response = await apiClient.post<{ token: string }>('/auth/google/', payload)
  return response.data
}
