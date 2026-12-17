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

  const pageClassName = 'min-h-screen bg-neutral-950 text-white flex items-center justify-center px-4'
  const panelClassName = 'w-full max-w-lg bg-neutral-900 p-6 rounded space-y-4'
  const backClassName = 'text-neutral-300 hover:text-white'
  const titleClassName = 'text-xl font-semibold'
  const itemClassName = 'text-neutral-400 text-sm'
  const errorClassName = 'text-red-400 text-sm'
  const formClassName = 'space-y-3'
  const inputClassName = 'w-full bg-neutral-800 px-3 py-2 rounded outline-none'
  const labelClassName = 'block text-sm text-neutral-300'
  const fileClassName = 'block mt-1 text-neutral-400'
  const submitClassName = 'w-full bg-white text-black py-2 rounded disabled:opacity-50'
  const deleteClassName = 'w-full bg-red-600 text-white py-2 rounded disabled:opacity-50'

  return (
    <AdminOnly>
      <div className={pageClassName}>
        <div className={panelClassName}>
          <button type="button" onClick={() => goBack(`/season/${params.id}`)} className={backClassName}>Назад</button>
          <h1 className={titleClassName}>Редактирование сезона</h1>

          {item ? <p className={itemClassName}>ID: {item.id}</p> : null}
          {error ? <p className={errorClassName}>{error}</p> : null}

          <form onSubmit={handleSave} className={formClassName}>
            <input
              type="number"
              value={seasonNumber}
              onChange={(e) => setSeasonNumber(e.target.value)}
              placeholder="Номер сезона"
              className={inputClassName}
            />

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Название"
              className={inputClassName}
            />

            <label className={labelClassName}>
              Новый постер
              <input type="file" accept="image/*" onChange={(e) => setPoster(e.target.files[0] || null)} className={fileClassName} />
            </label>

            <label className={labelClassName}>
              Новое описание (файл)
              <input type="file" onChange={(e) => setDescription(e.target.files[0] || null)} className={fileClassName} />
            </label>

            <button type="submit" disabled={loading} className={submitClassName}>
              {loading ? 'Сохранение...' : 'Сохранить'}
            </button>
          </form>

          <button type="button" onClick={handleDelete} disabled={loading} className={deleteClassName}>
            Удалить сезон
          </button>
        </div>
      </div>
    </AdminOnly>
  )
}

export default AdminSeasonEditPage
