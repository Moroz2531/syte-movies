const TOKEN_KEY = 'token'
const USER_KEY = 'user'

export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY) || ''
}

export const setAuth = (auth) => {
  localStorage.setItem(TOKEN_KEY, auth.accessToken)
  localStorage.setItem(USER_KEY, JSON.stringify({
    id: auth.userId,
    email: auth.email,
    role: auth.role,
  }))
}

export const clearAuth = () => {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export const getUser = () => {
  const raw = localStorage.getItem(USER_KEY)
  if (!raw)
    return null

  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export const isAdmin = () => {
  const user = getUser()
  return user?.role === 'Admin'
}
