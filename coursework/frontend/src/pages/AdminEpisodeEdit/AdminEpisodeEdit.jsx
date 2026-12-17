import { useEffect, useState } from 'react'
import { getEpisodeById } from '@/shared/api/media-api'
import { updateEpisode, deleteEpisode } from '@/shared/api/admin-api'
import { navigate, goBack } from '@/app/Router'
import { AdminOnly } from '@/shared/ui'

const AdminEpisodeEditPage = (props) => {
  const { params } = props
  const [item, setItem] = useState(null)
  const [episodeNumber, setEpisodeNumber] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState(null)
  const [video, setVideo] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getEpisodeById(params.id)
      .then((data) => {
        setItem(data)
        setTitle(data.title || '')
      })
      .catch(() => setError('Не удалось загрузить эпизод'))
  }, [params.id])

  const handleSave = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await updateEpisode(params.id, { episodeNumber, title, description, video })
      navigate(`/episode/${params.id}`)
    } catch (err) {
      setError(err.message || 'Ошибка обновления')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Удалить эпизод?')) return
    setError('')
    setLoading(true)

    try {
      await deleteEpisode(params.id)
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
          <button type="button" onClick={() => goBack(`/episode/${params.id}`)}>Назад</button>
          <h1>Редактирование эпизода</h1>

          {item ? <p>ID: {item.id}</p> : null}
          {error ? <p>{error}</p> : null}

          <form onSubmit={handleSave}>
            <input
              type="number"
              value={episodeNumber}
              onChange={(e) => setEpisodeNumber(e.target.value)}
              placeholder="Номер эпизода"
            />

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Название"
            />

            <p>Новое описание (файл)</p>
            <input type="file" onChange={(e) => setDescription(e.target.files[0] || null)} />

            <p>Новое видео</p>
            <input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files[0] || null)} />

            <button type="submit" disabled={loading}>
              {loading ? 'Сохранение...' : 'Сохранить'}
            </button>
          </form>

          <button type="button" onClick={handleDelete} disabled={loading}>
            Удалить эпизод
          </button>
        </div>
      </div>
    </AdminOnly>
  )
}

export default AdminEpisodeEditPage
