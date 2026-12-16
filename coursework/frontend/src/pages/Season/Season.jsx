import { useEffect, useState } from 'react'
import { getSeasonById } from '@/shared/api/media-api'
import { goBack, navigate } from '@/app/Router'

const SeasonPage = (props) => {
  const { params } = props

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    getSeasonById(params.id)
      .then((data) => { setItem(data) })
      .catch(() => { setError(true) })
      .finally(() => { setLoading(false) })
  }, [params.id])

  if (loading)
    return <div className="p-4 text-neutral-400">Загрузка...</div>

  if (error || !item)
    return <div className="p-4 text-neutral-400">Не удалось загрузить сезон</div>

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
          <h1 className="text-2xl font-semibold mb-3">{item.title || `Сезон ${item.id}`}</h1>
          <p className="text-neutral-300">{item.description || 'Описание отсутствует'}</p>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-semibold mb-2">Эпизоды</h2>
        {item.episodes && item.episodes.length > 0 ? (
          <ul className="space-y-2">
            {item.episodes.map((ep) => (
              <li key={ep.id}>
                <button
                  type="button"
                  onClick={() => navigate(`/episode/${ep.id}`)}
                  className="text-left w-full px-3 py-2 bg-neutral-900 rounded hover:bg-neutral-800"
                >
                  {ep.title || `Эпизод ${ep.id}`}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-neutral-400">Эпизодов нет</p>
        )}
      </div>
    </div>
  )
}

export default SeasonPage
