import { useState } from 'react'
import { createMovie } from '@/shared/api/admin-api'
import { navigate } from '@/app/navigation'
import { AdminPageLayout, FileField, TextField } from '@/shared/ui'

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

  const submitClassName = 'w-full bg-white text-black py-2 rounded disabled:opacity-50'

  return (
    <AdminPageLayout title="Новый фильм" backTo="/" error={error}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextField
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Название"
          required
        />

        <FileField 
          label="Постер" 
          accept="image/*" 
          onChange={(e) => setPoster(e.target.files[0] || null)} required 
        />
        <FileField 
          label="Описание (файл)" 
          onChange={(e) => setDescription(e.target.files[0] || null)} 
          required 
        />
        <FileField 
          label="Видео (необязательно)" 
          accept="video/*" 
          onChange={(e) => setVideo(e.target.files[0] || null)} 
        />

        <button 
          type="submit" 
          disabled={loading} 
          className={submitClassName}
        >
          {loading ? 'Создание...' : 'Создать'}
        </button>
      </form>
    </AdminPageLayout>
  )
}

export default AdminMovieNewPage
