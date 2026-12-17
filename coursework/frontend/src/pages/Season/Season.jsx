import { useEffect, useState } from 'react'
import { getSeasonById } from '@/shared/api/media-api'
import { goBack, navigate } from '@/app/Router'
import { isAdmin } from '@/shared/lib/auth'

const SeasonPage = (props) => {
  const { params } = props

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const admin = isAdmin()

  useEffect(() => {
    getSeasonById(params.id)
      .then((data) => { setItem(data) })
      .catch(() => { setError(true) })
      .finally(() => { setLoading(false) })
  }, [params.id])

  if (loading)
    return <div>Загрузка...</div>

  if (error || !item)
    return <div>Не удалось загрузить сезон</div>

  return (
    <div>
      <div>
        <button type="button" onClick={() => goBack('/')}>Назад</button>
        {admin ? (
          <button type="button" onClick={() => navigate(`/admin/season/${item.id}/edit`)}>
            Редактировать
          </button>
        ) : null}
      </div>

      <div>
        <div>
          {item.poster ? <img src={item.poster} alt={item.title} /> : null}
        </div>
        <div>
          <h1>{item.title || `Сезон ${item.id}`}</h1>
          <p>{item.description || 'Описание отсутствует'}</p>
        </div>
      </div>

      <div>
        <div>
          <h2>Эпизоды</h2>
          {admin ? (
            <button
              type="button"
              onClick={() => navigate(`/admin/season/${item.id}/episode/new`)}
            >
              + Эпизод
            </button>
          ) : null}
        </div>
        {item.episodes && item.episodes.length > 0 ? (
          <ul>
            {item.episodes.map((ep) => (
              <li key={ep.id}>
                <button type="button" onClick={() => navigate(`/episode/${ep.id}`)}>
                  {ep.title || `Эпизод ${ep.id}`}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>Эпизодов нет</p>
        )}
      </div>
    </div>
  )
}

export default SeasonPage
