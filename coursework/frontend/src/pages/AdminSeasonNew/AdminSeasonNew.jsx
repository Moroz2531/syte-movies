import { useState } from 'react'
import { createSeason } from '@/shared/api/admin-api'
import { navigate } from '@/app/navigation'
import { AdminPageLayout, FileField, TextField } from '@/shared/ui'

const AdminSeasonNewPage = (props) => {
  const { params } = props
  const [seasonNumber, setSeasonNumber] = useState('')
  const [title, setTitle] = useState('')
  const [icon, setIcon] = useState(null)
  const [description, setDescription] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const id = await createSeason({
        serialId: params.serialId,
        seasonNumber,
        title,
        icon,
        description,
      })
      navigate(id ? `/season/${id}` : `/serial/${params.serialId}`)
    } catch (err) {
      setError(err.message || 'Ошибка создания')
    } finally {
      setLoading(false)
    }
  }

  const submitClassName = 'w-full bg-white text-black py-2 rounded disabled:opacity-50'

  return (
    <AdminPageLayout
      title="Новый сезон"
      subtitle={`Сериал ID: ${params.serialId}`}
      backTo={`/serial/${params.serialId}`}
      error={error}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextField
          type="number"
          value={seasonNumber}
          onChange={(e) => setSeasonNumber(e.target.value)}
          placeholder="Номер сезона"
          required
        />
        <TextField
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Название (необязательно)"
        />
        <FileField 
          label="Постер/иконка"
          accept="image/*" 
          onChange={(e) => setIcon(e.target.files[0] || null)} 
        />
        <FileField 
          label="Описание (файл)" 
          onChange={(e) => setDescription(e.target.files[0] || null)} 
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

export default AdminSeasonNewPage
