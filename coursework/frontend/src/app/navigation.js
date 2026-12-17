import { useEffect, useState } from 'react'

export const navigate = (to) => {
  window.history.pushState({}, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export const goBack = (fallback = '/') => {
  if (window.history.length > 1) {
    window.history.back()
    return
  }

  navigate(fallback)
}

export const useRoute = () => {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onLocationChange = () => {
      setPath(window.location.pathname)
    }

    window.addEventListener('popstate', onLocationChange)

    return () => {
      window.removeEventListener('popstate', onLocationChange)
    }
  }, [])

  return path
}
