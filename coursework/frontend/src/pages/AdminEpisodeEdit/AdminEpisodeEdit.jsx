import { useEffect, useState } from 'react'
import { getEpisodeById } from '@/shared/api/media-api'
import { updateEpisode, deleteEpisode } from '@/shared/api/admin-api'
import { navigate } from '@/app/navigation'
import { AdminPageLayout, FileField, TextField } from '@/shared/ui'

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

  const submitClassName = 'w-full bg-white text-black py-2 rounded disabled:opacity-50'
  const deleteClassName = 'w-full hover:bg-red-600 text-white py-2 rounded disabled:opacity-50'
  const metaClassName = 'text-neutral-400 text-sm'

  return (
    <AdminPageLayout title="Редактирование эпизода" backTo={`/episode/${params.id}`} error={error}>
      {item ? <p className={metaClassName}>ID: {item.id}</p> : null}

      <form onSubmit={handleSave} className="space-y-3">
        <TextField
          type="number"
          value={episodeNumber}
          onChange={(e) => setEpisodeNumber(e.target.value)}
          placeholder="Номер эпизода"
        />
        <TextField
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Название"
        />
        <FileField 
          label="Новое описание (файл)" 
          onChange={(e) => setDescription(e.target.files[0] || null)} 
        />
        <FileField 
          label="Новое видео" 
          accept="video/*" onChange={(e) => setVideo(e.target.files[0] || null)} 
        />

        <button 
          type="submit" 
          disabled={loading} 
          className={submitClassName}
        >
          {loading ? 'Сохранение...' : 'Сохранить'}
        </button>
      </form>

      <button 
        type="button" 
        onClick={handleDelete} 
        disabled={loading} 
        className={deleteClassName}
      >
        Удалить эпизод
      </button>
    </AdminPageLayout>
  )
}

export default AdminEpisodeEditPage
