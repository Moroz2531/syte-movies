import { useEffect, useState } from 'react'
import { getMovieById } from '@/shared/api/media-api'
import { goBack } from '@/app/Router'

const MoviePage = (props) => {
  const { params } = props

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    getMovieById(params.id)
      .then((data) => { setItem(data) })
      .catch(() => { setError(true) })
      .finally(() => { setLoading(false) })
  }, [params.id])

  if (loading)
    return <div className="p-4 text-neutral-400">Загрузка...</div>

  if (error || !item)
    return <div className="p-4 text-neutral-400">Не удалось загрузить фильм.</div>

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <button
        type="button"
        onClick={() => goBack('/')}
        className="text-neutral-300 mb-4 hover:text-white">
        Назад
      </button>

      <div className="grid gap-6 md:grid-cols-[240px_1fr]">
        <div className="bg-neutral-800 rounded overflow-hidden aspect-2/3">
          {item.poster ? <img src={item.poster} alt={item.title} className="w-full h-full object-cover" /> : null}
        </div>

        <div>
          <h1 className="text-2xl font-semibold mb-3">{item.title}</h1>
          <p className="text-neutral-300">{item.description || 'Описание отсутствует'}</p>
        </div>
      </div>

      {item.video ? (
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">Видео</h2>
          <video controls src={item.video} className="w-full max-w-4xl bg-black rounded" />
        </div>
      ) : (
        <p className="mt-6 text-neutral-400">Видео отсутствует</p>
      )}
    </div>
  )
}

export default MoviePage
