import { useEffect, useState } from 'react'
import { getEpisodeById } from '@/shared/api/media-api'
import { goBack, navigate } from '@/app/navigation'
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

  const messageClassName = 'p-4 text-neutral-400'

  if (loading)
    return <div className={messageClassName}>Загрузка...</div>

  if (error || !item)
    return <div className={messageClassName}>Не удалось загрузить эпизод</div>

  const containerClassName = 'max-w-5xl mx-auto px-4 py-6'
  const toolbarClassName = 'flex items-center justify-between mb-4'
  const backClassName = 'text-neutral-300 hover:text-white'
  const adminButtonClassName = 'text-sm px-3 py-2 bg-neutral-800 rounded hover:bg-neutral-700'
  const titleClassName = 'text-2xl font-semibold mb-3'
  const descriptionClassName = 'text-neutral-300 mb-4'
  const videoClassName = 'w-full max-w-4xl bg-black rounded'
  const emptyClassName = 'text-neutral-400'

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
            onClick={() => navigate(`/admin/episode/${item.id}/edit`)}
            className={adminButtonClassName}
          >
            Редактировать
          </button>
        ) : null}
      </div>

      <h1 className={titleClassName}>{item.title || `Эпизод ${item.id}`}</h1>

      <p className={descriptionClassName}>{item.description || 'Описание отсутствует'}</p>
      {item.video ? (
        <video controls src={item.video} className={videoClassName} />
      ) : (
        <p className={emptyClassName}>Видео отсутствует</p>
      )}
    </div>
  )
}

export default EpisodePage
