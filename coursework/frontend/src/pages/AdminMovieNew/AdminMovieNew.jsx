import { useState } from 'react'
import { createMovie } from '@/shared/api/admin-api'
import { navigate, goBack } from '@/app/Router'
import { AdminOnly } from '@/shared/ui'

const AdminMovieNewPage = () => {
  const [title, setTitle] = useState('')
  const [poster, setPoster] = useState(null)
  const [description, setDescription] = useState(null)
  const [video, setVideo] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await createMovie({ title, poster, description, video })
      navigate('/')
    } catch (err) {
      setError(err.message || 'Ошибка создания')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AdminOnly>
      <div className="center">
        <form onSubmit={handleSubmit}>
          <button type="button" onClick={() => goBack('/')}>Назад</button>
          <h1>Новый фильм</h1>

          {error ? <p>{error}</p> : null}

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Название"
            required
          />

          <p>Постер</p>
          <input type="file" accept="image/*" onChange={(e) => setPoster(e.target.files[0] || null)} required />

          <p>Описание (файл)</p>
          <input type="file" onChange={(e) => setDescription(e.target.files[0] || null)} required />

          <p>Видео (необязательно)</p>
          <input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files[0] || null)} />

          <button type="submit" disabled={loading}>
            {loading ? 'Создание...' : 'Создать'}
          </button>
        </form>
      </div>
    </AdminOnly>
  )
}

export default AdminMovieNewPage
