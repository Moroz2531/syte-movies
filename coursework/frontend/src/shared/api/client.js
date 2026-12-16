const BASE_URL = import.meta.env.VITE_API_URL || ''

export const apiGet = async (path) => {
  const res = await fetch(`${BASE_URL}${path}`)
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`)
  }
  return res.json()
}

export const apiGetText = async (path) => {
  const res = await fetch(`${BASE_URL}${path}`)
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`)
  }
  return res.text()
}

export const fileUrl = (objectName) => {
  if (!objectName) 
    return ''
  return `${BASE_URL}/api/movies/download/${encodeURIComponent(objectName)}`
}
