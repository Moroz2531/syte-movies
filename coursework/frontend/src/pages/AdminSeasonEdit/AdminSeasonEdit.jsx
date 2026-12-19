import { useEffect, useState } from 'react'
import { getSeasonById } from '@/shared/api/media-api'
import { updateSeason, deleteSeason } from '@/shared/api/admin-api'
import { navigate } from '@/app/navigation'
import { AdminPageLayout, FileField, TextField } from '@/shared/ui'

const AdminSeasonEditPage = (props) => {
  const { params } = props
  const [item, setItem] = useState(null)
  const [seasonNumber, setSeasonNumber] = useState('')
  const [title, setTitle] = useState('')
  const [poster, setPoster] = useState(null)
  const [description, setDescription] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getSeasonById(params.id)
      .then((data) => {
        setItem(data)
        setTitle(data.title || '')
      })
      .catch(() => setError('Не удалось загрузить сезон'))
  }, [params.id])

  const handleSave = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await updateSeason(params.id, { seasonNumber, title, poster, description })
      navigate(`/season/${params.id}`)
    } catch (err) {
      setError(err.message || 'Ошибка обновления')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Удалить сезон?')) return
    setError('')
    setLoading(true)

    try {
      await deleteSeason(params.id)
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
    <AdminPageLayout title="Редактирование сезона" backTo={`/season/${params.id}`} error={error}>
      {item ? <p className={metaClassName}>ID: {item.id}</p> : null}

      <form onSubmit={handleSave} className="space-y-3">
        <TextField
          type="number"
          value={seasonNumber}
          onChange={(e) => setSeasonNumber(e.target.value)}
          placeholder="Номер сезона"
        />
        <TextField
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Название"
        />
        <FileField 
          label="Новый постер"
          accept="image/*" 
          onChange={(e) => setPoster(e.target.files[0] || null)} 
        />
        <FileField 
          label="Новое описание (файл)" 
          onChange={(e) => setDescription(e.target.files[0] || null)} 
        />

        <button type="submit" disabled={loading} className={submitClassName}>
          {loading ? 'Сохранение...' : 'Сохранить'}
        </button>
      </form>

      <button 
        type="button" 
        onClick={handleDelete} 
        disabled={loading} 
        className={deleteClassName}
      >
        Удалить сезон
      </button>
    </AdminPageLayout>
  )
}

export default AdminSeasonEditPage
