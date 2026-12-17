import { useState } from 'react'
import { createSerial } from '@/shared/api/admin-api'
import { navigate, goBack } from '@/app/Router'
import { AdminOnly } from '@/shared/ui'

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

  return (
    <AdminOnly>
      <div className="center">
        <form onSubmit={handleSubmit}>
          <button type="button" onClick={() => goBack('/')}>Назад</button>
          <h1>Новый сериал</h1>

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

          <button type="submit" disabled={loading}>
            {loading ? 'Создание...' : 'Создать'}
          </button>
        </form>
      </div>
    </AdminOnly>
  )
}

export default AdminSerialNewPage
