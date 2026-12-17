import { useCallback, useEffect, useState } from 'react'
import { getMovies, getSeries } from '../api/media-api'

export const useMedia = (type) => {
  const [items, setItems] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)
  const [prevType, setPrevType] = useState(type)

  if (type !== prevType) {
    setPrevType(type)
    setItems([])
    setIsLoading(true)
    setIsError(false)
  }

  const refetch = useCallback(() => {
    setIsLoading(true)
    setIsError(false)
    setReloadKey((k) => k + 1)
  }, [])

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      try {
        const data = type === 'movie' ? await getMovies() : await getSeries()
        if (cancelled) return
        setItems(Array.isArray(data) ? data : [])
        setIsError(false)
      } catch {
        if (cancelled) return
        setItems([])
        setIsError(true)
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [type, reloadKey])

  return { items, isLoading, isError, refetch }
}

