import { useEffect, useState } from 'react'
import { getSeasonById } from '@/shared/api/media-api'
import { goBack, navigate } from '@/app/navigation'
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

  const messageClassName = 'p-4 text-neutral-400'

  if (loading)
    return <div className={messageClassName}>Загрузка...</div>

  if (error || !item)
    return <div className={messageClassName}>Не удалось загрузить сезон</div>

  const containerClassName = 'max-w-5xl mx-auto px-4 py-6'
  const toolbarClassName = 'flex items-center justify-between mb-4'
  const backClassName = 'text-neutral-300 hover:text-white'
  const adminButtonClassName = 'text-sm px-3 py-2 bg-neutral-800 rounded hover:bg-neutral-700'
  const gridClassName = 'grid gap-6 md:grid-cols-[240px_1fr]'
  const posterClassName = 'bg-neutral-800 rounded overflow-hidden aspect-2/3'
  const imageClassName = 'w-full h-full object-cover'
  const titleClassName = 'text-2xl font-semibold mb-3'
  const textClassName = 'text-neutral-300'
  const sectionClassName = 'mt-6'
  const sectionToolbarClassName = 'flex items-center justify-between mb-2'
  const sectionTitleClassName = 'text-lg font-semibold mb-2'
  const listClassName = 'space-y-2'
  const listButtonClassName = 'text-left w-full px-3 py-2 bg-neutral-900 rounded hover:bg-neutral-800'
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
            onClick={() => navigate(`/admin/season/${item.id}/edit`)}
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
          <h1 className={titleClassName}>{item.title || `Сезон ${item.id}`}</h1>
          <p className={textClassName}>{item.description || 'Описание отсутствует'}</p>
        </div>
      </div>

      <div className={sectionClassName}>
        <div className={sectionToolbarClassName}>
          <h2 className={sectionTitleClassName}>Эпизоды</h2>
          {admin ? (
            <button
              type="button"
              onClick={() => navigate(`/admin/season/${item.id}/episode/new`)}
              className={adminButtonClassName}
            >
              + Эпизод
            </button>
          ) : null}
        </div>
        {item.episodes && item.episodes.length > 0 ? (
          <ul className={listClassName}>
            {item.episodes.map((ep) => (
              <li key={ep.id}>
                <button
                  type="button"
                  onClick={() => navigate(`/episode/${ep.id}`)}
                  className={listButtonClassName}
                >
                  {ep.title || `Эпизод ${ep.id}`}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className={emptyClassName}>Эпизодов нет</p>
        )}
      </div>
    </div>
  )
}

export default SeasonPage
