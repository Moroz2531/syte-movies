import { getToken } from '../lib/auth'

const BASE_URL = import.meta.env.VITE_API_URL || ''

const parseError = async (res) => {
  try {
    const data = await res.json()
    return data?.error || data?.title || `Request failed: ${res.status}`
  } catch {
    return `Request failed: ${res.status}`
  }
}

const request = async (path, options = {}) => {
  const token = getToken()
  const headers = { ...(options.headers || {}) }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers })

  if (!res.ok) {
    throw new Error(await parseError(res))
  }

  if (res.status === 204) {
    return null
  }

  const text = await res.text()
  if (!text) {
    return null
  }

  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

export const apiGet = async (path) => {
  return request(path)
}

export const apiGetText = async (path) => {
  const res = await fetch(`${BASE_URL}${path}`)
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`)
  }
  return res.text()
}

export const apiPost = async (path, body) => {
  return request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

export const apiPostForm = async (path, formData) => {
  return request(path, {
    method: 'POST',
    body: formData,
  })
}

export const apiPutForm = async (path, formData) => {
  return request(path, {
    method: 'PUT',
    body: formData,
  })
}

export const apiDelete = async (path) => {
  return request(path, { method: 'DELETE' })
}

export const fileUrl = (objectName) => {
  if (!objectName)
    return ''

  return `${BASE_URL}/api/movies/file/${objectName
    .split('/')
    .map(encodeURIComponent)
    .join('/')}`
}
