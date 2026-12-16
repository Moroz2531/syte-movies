import { useEffect, useState } from 'react'
import { getEpisodeById } from '@/shared/api/media-api'

const EpisodePage = (props) => {
  const { 
    id, 
    onBack 
  } = props

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    setLoading(true)
    setError(false)
    getEpisodeById(id)
      .then((data) => { setItem(data) })
      .catch(() => { setError(true) })
      .finally(() => { setLoading(false) })
  }, [id])

  if (loading) 
    return <div className="p-4 text-neutral-400">Загрузка...</div>

  if (error || !item) 
    return <div className="p-4 text-neutral-400">Не удалось загрузить эпизод</div>

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <button 
      type="button" 
      onClick={onBack} 
      className="text-neutral-300">
        Назад
      </button>

      <h1>{item.title || `Эпизод ${item.id}`}</h1>

      <p className="text-neutral-300">{item.description || 'Описание отсутствует'}</p>
      {item.video ? (
        <video controls src={item.video} className="w-full max-w-4xl bg-black rounded" />
      ) : (
        <p className="text-neutral-400">Видео отсутствует</p>
      )}
    </div>
  )
}

export default EpisodePage
