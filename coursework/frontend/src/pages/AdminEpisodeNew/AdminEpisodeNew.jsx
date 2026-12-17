import { useState } from 'react'
import { createEpisode } from '@/shared/api/admin-api'
import { navigate, goBack } from '@/app/Router'
import { AdminOnly } from '@/shared/ui'

const AdminEpisodeNewPage = (props) => {
  const { params } = props
  const [episodeNumber, setEpisodeNumber] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState(null)
  const [video, setVideo] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const id = await createEpisode({
        seasonId: params.seasonId,
        episodeNumber,
        title,
        description,
        video,
      })
      navigate(id ? `/episode/${id}` : `/season/${params.seasonId}`)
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
          <button type="button" onClick={() => goBack(`/season/${params.seasonId}`)}>Назад</button>
          <h1>Новый эпизод</h1>
          <p>Сезон ID: {params.seasonId}</p>

          {error ? <p>{error}</p> : null}

          <input
            type="number"
            value={episodeNumber}
            onChange={(e) => setEpisodeNumber(e.target.value)}
            placeholder="Номер эпизода"
            required
          />

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Название"
            required
          />

          <p>Описание (файл)</p>
          <input type="file" onChange={(e) => setDescription(e.target.files[0] || null)} />

          <p>Видео</p>
          <input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files[0] || null)} />

          <button type="submit" disabled={loading}>
            {loading ? 'Создание...' : 'Создать'}
          </button>
        </form>
      </div>
    </AdminOnly>
  )
}

export default AdminEpisodeNewPage
