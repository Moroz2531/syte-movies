import { useEffect, useState } from 'react'
import { getEpisodeById } from '@/shared/api/media-api'
import { goBack, navigate } from '@/app/Router'
import { isAdmin } from '@/shared/lib/auth'

const EpisodePage = (props) => {
  const { params } = props

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const admin = isAdmin()

  useEffect(() => {
    getEpisodeById(params.id)
      .then((data) => { setItem(data) })
      .catch(() => { setError(true) })
      .finally(() => { setLoading(false) })
  }, [params.id])

  if (loading)
    return <div>Загрузка...</div>

  if (error || !item)
    return <div>Не удалось загрузить эпизод</div>

  return (
    <div>
      <div>
        <button type="button" onClick={() => goBack('/')}>Назад</button>
        {admin ? (
          <button type="button" onClick={() => navigate(`/admin/episode/${item.id}/edit`)}>
            Редактировать
          </button>
        ) : null}
      </div>

      <h1>{item.title || `Эпизод ${item.id}`}</h1>

      <p>{item.description || 'Описание отсутствует'}</p>
      {item.video ? (
        <video controls src={item.video} />
      ) : (
        <p>Видео отсутствует</p>
      )}
    </div>
  )
}

export default EpisodePage
