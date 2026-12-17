import { useEffect, useState } from 'react'
import { getMovieById } from '@/shared/api/media-api'
import { goBack, navigate } from '@/app/navigation'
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

  const messageClassName = 'p-4 text-neutral-400'

  if (loading)
    return <div className={messageClassName}>Загрузка...</div>

  if (error || !item)
    return <div className={messageClassName}>Не удалось загрузить фильм.</div>

  const containerClassName = 'max-w-5xl mx-auto px-4 py-6'
  const toolbarClassName = 'flex items-center justify-between mb-4'
  const backClassName = 'text-neutral-300 hover:text-white'
  const adminButtonClassName = 'text-sm px-3 py-2 bg-neutral-800 rounded hover:bg-neutral-700'
  const gridClassName = 'grid gap-6 md:grid-cols-[240px_1fr]'
  const posterClassName = 'bg-neutral-800 rounded overflow-hidden aspect-2/3'
  const imageClassName = 'w-full h-full object-cover'
  const titleClassName = 'text-2xl font-semibold mb-3'
  const textClassName = 'text-neutral-300'
  const videoBlockClassName = 'mt-6'
  const videoTitleClassName = 'text-lg font-semibold mb-2'
  const videoClassName = 'w-full max-w-4xl bg-black rounded'
  const emptyVideoClassName = 'mt-6 text-neutral-400'

  return (
    <div className={containerClassName}>
      <div className={toolbarClassName}>
        <button
          type="button"
          onClick={() => goBack('/')}
          className={backClassName}>
          Назад
        </button>
        {admin ? (
          <button
            type="button"
            onClick={() => navigate(`/admin/movie/${item.id}/edit`)}
            className={adminButtonClassName}
          >
            Редактировать
          </button>
        ) : null}
      </div>

      <div className={gridClassName}>
        <div className={posterClassName}>
          {item.poster 
            ? <img src={item.poster} alt={item.title} className={imageClassName} /> 
            : null}
        </div>

        <div>
          <h1 className={titleClassName}>{item.title}</h1>
          <p className={textClassName}>{item.description || 'Описание отсутствует'}</p>
        </div>
      </div>

      {item.video ? (
        <div className={videoBlockClassName}>
          <h2 className={videoTitleClassName}>Видео</h2>
          <video controls src={item.video} className={videoClassName} />
        </div>
      ) : (
        <p className={emptyVideoClassName}>Видео отсутствует</p>
      )}
    </div>
  )
}

export default MoviePage
