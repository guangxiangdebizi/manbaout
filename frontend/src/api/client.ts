import axios, { type AxiosRequestHeaders } from 'axios'

import { config } from '@/config/env'
import { authStore } from '@/store/auth'

export const apiClient = axios.create({
  baseURL: config.apiBaseUrl,
  withCredentials: true,
})

apiClient.interceptors.request.use((requestConfig) => {
  const token = authStore.getState().token
  if (token) {
    requestConfig.headers = {
      ...requestConfig.headers,
      Authorization: `Bearer ${token}`,
    } as AxiosRequestHeaders
  }
  return requestConfig
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      authStore.getState().logout()
    }
    return Promise.reject(error)
  },
)
