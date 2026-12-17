import { useState } from 'react'
import { createEpisode } from '@/shared/api/admin-api'
import { navigate } from '@/app/navigation'
import { AdminPageLayout, FileField, TextField } from '@/shared/ui'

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

  const submitClassName = 'w-full bg-white text-black py-2 rounded disabled:opacity-50'

  return (
    <AdminPageLayout
      title="Новый эпизод"
      subtitle={`Сезон ID: ${params.seasonId}`}
      backTo={`/season/${params.seasonId}`}
      error={error}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextField
          type="number"
          value={episodeNumber}
          onChange={(e) => setEpisodeNumber(e.target.value)}
          placeholder="Номер эпизода"
          required
        />
        <TextField
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Название"
          required
        />
        <FileField 
          label="Описание (файл)" 
          onChange={(e) => setDescription(e.target.files[0] || null)} 
        />
        <FileField 
          label="Видео" 
          accept="video/*" 
          onChange={(e) => setVideo(e.target.files[0] || null)} 
        />

        <button type="submit" disabled={loading} className={submitClassName}>
          {loading ? 'Создание...' : 'Создать'}
        </button>
      </form>
    </AdminPageLayout>
  )
}

export default AdminEpisodeNewPage
