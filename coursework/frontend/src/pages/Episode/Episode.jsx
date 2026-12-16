import { useEffect, useState } from 'react'
import { getEpisodeById } from '@/shared/api/media-api'
import { goBack } from '@/app/Router'

const EpisodePage = (props) => {
  const { params } = props

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    getEpisodeById(params.id)
      .then((data) => { setItem(data) })
      .catch(() => { setError(true) })
      .finally(() => { setLoading(false) })
  }, [params.id])

  if (loading)
    return <div className="p-4 text-neutral-400">Загрузка...</div>

  if (error || !item)
    return <div className="p-4 text-neutral-400">Не удалось загрузить эпизод</div>

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <button
        type="button"
        onClick={() => goBack('/')}
        className="text-neutral-300 mb-4 hover:text-white">
        Назад
      </button>

      <h1 className="text-2xl font-semibold mb-3">{item.title || `Эпизод ${item.id}`}</h1>

      <p className="text-neutral-300 mb-4">{item.description || 'Описание отсутствует'}</p>
      {item.video ? (
        <video controls src={item.video} className="w-full max-w-4xl bg-black rounded" />
      ) : (
        <p className="text-neutral-400">Видео отсутствует</p>
      )}
    </div>
  )
}

export default EpisodePage
