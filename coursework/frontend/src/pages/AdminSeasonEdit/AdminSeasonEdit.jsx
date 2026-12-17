import { useEffect, useState } from 'react'
import { getSeasonById } from '@/shared/api/media-api'
import { updateSeason, deleteSeason } from '@/shared/api/admin-api'
import { navigate, goBack } from '@/app/Router'
import { AdminOnly } from '@/shared/ui'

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

  return (
    <AdminOnly>
      <div className="center">
        <div>
          <button type="button" onClick={() => goBack(`/season/${params.id}`)}>Назад</button>
          <h1>Редактирование сезона</h1>

          {item ? <p>ID: {item.id}</p> : null}
          {error ? <p>{error}</p> : null}

          <form onSubmit={handleSave}>
            <input
              type="number"
              value={seasonNumber}
              onChange={(e) => setSeasonNumber(e.target.value)}
              placeholder="Номер сезона"
            />

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Название"
            />

            <p>Новый постер</p>
            <input type="file" accept="image/*" onChange={(e) => setPoster(e.target.files[0] || null)} />

            <p>Новое описание (файл)</p>
            <input type="file" onChange={(e) => setDescription(e.target.files[0] || null)} />

            <button type="submit" disabled={loading}>
              {loading ? 'Сохранение...' : 'Сохранить'}
            </button>
          </form>

          <button type="button" onClick={handleDelete} disabled={loading}>
            Удалить сезон
          </button>
        </div>
      </div>
    </AdminOnly>
  )
}

export default AdminSeasonEditPage
