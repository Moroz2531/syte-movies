import { useEffect, useState } from 'react'
import { getSerialById } from '@/shared/api/media-api'
import { updateSerial, deleteSerial } from '@/shared/api/admin-api'
import { navigate, goBack } from '@/app/Router'
import { AdminOnly } from '@/shared/ui'

const AdminSerialEditPage = (props) => {
  const { params } = props
  const [item, setItem] = useState(null)
  const [title, setTitle] = useState('')
  const [poster, setPoster] = useState(null)
  const [description, setDescription] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getSerialById(params.id)
      .then((data) => {
        setItem(data)
        setTitle(data.title || '')
      })
      .catch(() => setError('Не удалось загрузить сериал'))
  }, [params.id])

  const handleSave = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await updateSerial(params.id, { title, poster, description })
      navigate(`/serial/${params.id}`)
    } catch (err) {
      setError(err.message || 'Ошибка обновления')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Удалить сериал?')) return
    setError('')
    setLoading(true)

    try {
      await deleteSerial(params.id)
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
          <button type="button" onClick={() => goBack(`/serial/${params.id}`)}>Назад</button>
          <h1>Редактирование сериала</h1>

          {item ? <p>ID: {item.id}</p> : null}
          {error ? <p>{error}</p> : null}

          <form onSubmit={handleSave}>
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
            Удалить сериал
          </button>
        </div>
      </div>
    </AdminOnly>
  )
}

export default AdminSerialEditPage
