import { apiGet, apiPost } from './client'

export const login = async (data) => {
  return apiPost('/api/auth/login', data)
}

export const register = async (data) => {
  return apiPost('/api/auth/register', data)
}

export const getMe = async () => {
  return apiGet('/api/auth/me')
}
