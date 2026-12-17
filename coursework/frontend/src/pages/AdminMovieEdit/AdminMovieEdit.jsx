import { useEffect, useState } from 'react'
import { getMovieById } from '@/shared/api/media-api'
import { uploadMovieVideo, deleteMovie } from '@/shared/api/admin-api'
import { navigate, goBack } from '@/app/Router'
import { AdminOnly } from '@/shared/ui'

const AdminMovieEditPage = (props) => {
  const { params } = props
  const [item, setItem] = useState(null)
  const [video, setVideo] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getMovieById(params.id)
      .then(setItem)
      .catch(() => setError('Не удалось загрузить фильм'))
  }, [params.id])

  const handleUpload = async (e) => {
    e.preventDefault()
    if (!video) return
    setError('')
    setLoading(true)

    try {
      await uploadMovieVideo(params.id, video)
      navigate(`/movie/${params.id}`)
    } catch (err) {
      setError(err.message || 'Ошибка обновления')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Удалить фильм?')) return
    setError('')
    setLoading(true)

    try {
      await deleteMovie(params.id)
      navigate('/')
    } catch (err) {
      setError(err.message || 'Ошибка удаления')
      setLoading(false)
    }
  }

  const pageClassName = 'min-h-screen bg-neutral-950 text-white flex items-center justify-center px-4'
  const panelClassName = 'w-full max-w-lg bg-neutral-900 p-6 rounded space-y-4'
  const backClassName = 'text-neutral-300 hover:text-white'
  const titleClassName = 'text-xl font-semibold'
  const itemClassName = 'text-neutral-300'
  const errorClassName = 'text-red-400 text-sm'
  const formClassName = 'space-y-3'
  const labelClassName = 'block text-sm text-neutral-300'
  const fileClassName = 'block mt-1 text-neutral-400'
  const submitClassName = 'w-full bg-white text-black py-2 rounded disabled:opacity-50'
  const deleteClassName = 'w-full bg-red-600 text-white py-2 rounded disabled:opacity-50'

  return (
    <AdminOnly>
      <div className={pageClassName}>
        <div className={panelClassName}>
          <button type="button" onClick={() => goBack(`/movie/${params.id}`)} className={backClassName}>Назад</button>
          <h1 className={titleClassName}>Редактирование фильма</h1>

          {item ? <p className={itemClassName}>{item.title}</p> : null}
          {error ? <p className={errorClassName}>{error}</p> : null}

          <form onSubmit={handleUpload} className={formClassName}>
            <label className={labelClassName}>
              Заменить видео
              <input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files[0] || null)} className={fileClassName} />
            </label>
            <button type="submit" disabled={loading || !video} className={submitClassName}>
              {loading ? 'Сохранение...' : 'Загрузить видео'}
            </button>
          </form>

          <button type="button" onClick={handleDelete} disabled={loading} className={deleteClassName}>
            Удалить фильм
          </button>
        </div>
      </div>
    </AdminOnly>
  )
}

export default AdminMovieEditPage
