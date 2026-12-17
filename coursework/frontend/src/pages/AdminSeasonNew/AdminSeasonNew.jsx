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

  const pageClassName = 'min-h-screen bg-neutral-950 text-white flex items-center justify-center px-4'
  const formClassName = 'w-full max-w-lg bg-neutral-900 p-6 rounded space-y-4'
  const backClassName = 'text-neutral-300 hover:text-white'
  const titleClassName = 'text-xl font-semibold'
  const subtitleClassName = 'text-neutral-400 text-sm'
  const errorClassName = 'text-red-400 text-sm'
  const inputClassName = 'w-full bg-neutral-800 px-3 py-2 rounded outline-none'
  const labelClassName = 'block text-sm text-neutral-300'
  const fileClassName = 'block mt-1 text-neutral-400'
  const submitClassName = 'w-full bg-white text-black py-2 rounded disabled:opacity-50'

  return (
    <AdminOnly>
      <div className={pageClassName}>
        <form onSubmit={handleSubmit} className={formClassName}>
          <button type="button" onClick={() => goBack(`/serial/${params.serialId}`)} className={backClassName}>Назад</button>
          <h1 className={titleClassName}>Новый сезон</h1>
          <p className={subtitleClassName}>Сериал ID: {params.serialId}</p>

          {error ? <p className={errorClassName}>{error}</p> : null}

          <input
            type="number"
            value={seasonNumber}
            onChange={(e) => setSeasonNumber(e.target.value)}
            placeholder="Номер сезона"
            className={inputClassName}
            required
          />

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Название (необязательно)"
            className={inputClassName}
          />

          <label className={labelClassName}>
            Постер/иконка
            <input type="file" accept="image/*" onChange={(e) => setIcon(e.target.files[0] || null)} className={fileClassName} />
          </label>

          <label className={labelClassName}>
            Описание (файл)
            <input type="file" onChange={(e) => setDescription(e.target.files[0] || null)} className={fileClassName} />
          </label>

          <button type="submit" disabled={loading} className={submitClassName}>
            {loading ? 'Создание...' : 'Создать'}
          </button>
        </form>
      </div>
    </AdminOnly>
  )
}

export default AdminSeasonNewPage
