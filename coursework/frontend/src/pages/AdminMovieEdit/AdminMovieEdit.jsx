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

  return (
    <AdminOnly>
      <div className="center">
        <div>
          <button type="button" onClick={() => goBack(`/movie/${params.id}`)}>Назад</button>
          <h1>Редактирование фильма</h1>

          {item ? <p>{item.title}</p> : null}
          {error ? <p>{error}</p> : null}

          <form onSubmit={handleUpload}>
            <p>Заменить видео</p>
            <input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files[0] || null)} />
            <button type="submit" disabled={loading || !video}>
              {loading ? 'Сохранение...' : 'Загрузить видео'}
            </button>
          </form>

          <button type="button" onClick={handleDelete} disabled={loading}>
            Удалить фильм
          </button>
        </div>
      </div>
    </AdminOnly>
  )
}

export default AdminMovieEditPage
