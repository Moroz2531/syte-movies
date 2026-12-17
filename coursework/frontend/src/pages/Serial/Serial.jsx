import { useEffect, useState } from 'react'
import { getSerialById } from '@/shared/api/media-api'
import { goBack, navigate } from '@/app/Router'
import { isAdmin } from '@/shared/lib/auth'

const SerialPage = (props) => {
  const { params } = props

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const admin = isAdmin()

  useEffect(() => {
    getSerialById(params.id)
      .then((data) => { setItem(data) })
      .catch(() => { setError(true) })
      .finally(() => { setLoading(false) })
  }, [params.id])

  if (loading)
    return <div>Загрузка...</div>

  if (error || !item)
    return <div>Не удалось загрузить сериал</div>

  return (
    <div>
      <div>
        <button type="button" onClick={() => goBack('/')}>Назад</button>
        {admin ? (
          <button type="button" onClick={() => navigate(`/admin/serial/${item.id}/edit`)}>
            Редактировать
          </button>
        ) : null}
      </div>

      <div>
        <div>
          {item.poster ? <img src={item.poster} alt={item.title} /> : null}
        </div>
        <div>
          <h1>{item.title}</h1>
          <p>{item.description || 'Описание отсутствует'}</p>
        </div>
      </div>

      <div>
        <div>
          <h2>Сезоны</h2>
          {admin ? (
            <button
              type="button"
              onClick={() => navigate(`/admin/serial/${item.id}/season/new`)}
            >
              + Сезон
            </button>
          ) : null}
        </div>
        {item.seasons && item.seasons.length > 0 ? (
          <ul>
            {item.seasons.map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => navigate(`/season/${s.id}`)}>
                  {s.title || `Сезон ${s.id}`}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>Сезонов нет</p>
        )}
      </div>
    </div>
  )
}

export default SerialPage
