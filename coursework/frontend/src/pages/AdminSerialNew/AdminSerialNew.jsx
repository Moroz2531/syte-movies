import { useState } from 'react'
import { createSerial } from '@/shared/api/admin-api'
import { navigate } from '@/app/navigation'
import { AdminPageLayout, FileField, TextField } from '@/shared/ui'

const AdminSerialNewPage = () => {
  const [title, setTitle] = useState('')
  const [poster, setPoster] = useState(null)
  const [description, setDescription] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await createSerial({ title, poster, description })
      navigate('/')
    } catch (err) {
      setError(err.message || 'Ошибка создания')
    } finally {
      setLoading(false)
    }
  }

  const submitClassName = 'w-full bg-white text-black py-2 rounded disabled:opacity-50'

  return (
    <AdminPageLayout title="Новый сериал" backTo="/" error={error}>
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
          onChange={(e) => setPoster(e.target.files[0] || null)} 
          required 
        />
        <FileField 
          label="Описание (файл)" 
          onChange={(e) => setDescription(e.target.files[0] || null)} 
          required 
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

export default AdminSerialNewPage
