import { useEffect, useState } from 'react'
import { getMovies, getSeries } from '../api/media-api'

const useMedia = (type) => {
  const [items, setItems] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)

  const load = async () => {
    setIsLoading(true)
    setIsError(false)
    try {
      const data = type === 'movie' ? await getMovies() : await getSeries()
      setItems(data)
    } catch (e) {
      setIsError(true)
      setItems([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [type])

  return { items, isLoading, isError, refetch: load }
}

export default useMedia
