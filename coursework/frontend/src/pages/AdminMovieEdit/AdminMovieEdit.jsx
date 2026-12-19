import { useEffect, useState } from 'react'
import { getMovieById } from '@/shared/api/media-api'
import { uploadMovieVideo, deleteMovie } from '@/shared/api/admin-api'
import { navigate } from '@/app/navigation'
import { AdminPageLayout, FileField } from '@/shared/ui'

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

  const submitClassName = 'w-full bg-white text-black py-2 rounded disabled:opacity-50'
  const deleteClassName = 'w-full hover:bg-red-600 text-white py-2 rounded disabled:opacity-50'
  const metaClassName = 'text-neutral-300'

  return (
    <AdminPageLayout title="Редактирование фильма" backTo={`/movie/${params.id}`} error={error}>
      {item ? <p className={metaClassName}>{item.title}</p> : null}

      <form onSubmit={handleUpload} className="space-y-3">
        <FileField 
          label="Заменить видео" 
          accept="video/*" 
          onChange={(e) => setVideo(e.target.files[0] || null)} 
        />

        <button 
          type="submit" 
          disabled={loading || !video} 
          className={submitClassName}
        >
          {loading ? 'Сохранение...' : 'Загрузить видео'}
        </button>
      </form>

      <button 
        type="button" 
        onClick={handleDelete} 
        disabled={loading} 
        className={deleteClassName}
      >
        Удалить фильм
      </button>
    </AdminPageLayout>
  )
}

export default AdminMovieEditPage
