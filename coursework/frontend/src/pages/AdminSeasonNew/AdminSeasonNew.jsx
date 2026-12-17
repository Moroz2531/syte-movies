import { useState } from 'react'
import { createSeason } from '@/shared/api/admin-api'
import { navigate, goBack } from '@/app/Router'
import { AdminOnly } from '@/shared/ui'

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

  return (
    <AdminOnly>
      <div className="center">
        <form onSubmit={handleSubmit}>
          <button type="button" onClick={() => goBack(`/serial/${params.serialId}`)}>Назад</button>
          <h1>Новый сезон</h1>
          <p>Сериал ID: {params.serialId}</p>

          {error ? <p>{error}</p> : null}

          <input
            type="number"
            value={seasonNumber}
            onChange={(e) => setSeasonNumber(e.target.value)}
            placeholder="Номер сезона"
            required
          />

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Название (необязательно)"
          />

          <p>Постер/иконка</p>
          <input type="file" accept="image/*" onChange={(e) => setIcon(e.target.files[0] || null)} />

          <p>Описание (файл)</p>
          <input type="file" onChange={(e) => setDescription(e.target.files[0] || null)} />

          <button type="submit" disabled={loading}>
            {loading ? 'Создание...' : 'Создать'}
          </button>
        </form>
      </div>
    </AdminOnly>
  )
}

export default AdminSeasonNewPage
