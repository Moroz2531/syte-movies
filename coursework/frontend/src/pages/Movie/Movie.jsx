import { useEffect, useState } from 'react'
import { getMovieById } from '@/shared/api/media-api'
import { goBack, navigate } from '@/app/Router'
import { isAdmin } from '@/shared/lib/auth'

const MoviePage = (props) => {
  const { params } = props

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const admin = isAdmin()

  useEffect(() => {
    getMovieById(params.id)
      .then((data) => { setItem(data) })
      .catch(() => { setError(true) })
      .finally(() => { setLoading(false) })
  }, [params.id])

  if (loading)
    return <div>Загрузка...</div>

  if (error || !item)
    return <div>Не удалось загрузить фильм.</div>

  return (
    <div>
      <div>
        <button type="button" onClick={() => goBack('/')}>Назад</button>
        {admin ? (
          <button type="button" onClick={() => navigate(`/admin/movie/${item.id}/edit`)}>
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

      {item.video ? (
        <div>
          <h2>Видео</h2>
          <video controls src={item.video} />
        </div>
      ) : (
        <p>Видео отсутствует</p>
      )}
    </div>
  )
}

export default MoviePage
