import { useState } from 'react'
import { createMovie } from '@/shared/api/admin-api'
import { navigate, goBack } from '@/app/Router'
import { AdminOnly } from '@/shared/ui'

const AdminMovieNewPage = () => {
  const [title, setTitle] = useState('')
  const [poster, setPoster] = useState(null)
  const [description, setDescription] = useState(null)
  const [video, setVideo] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await createMovie({ title, poster, description, video })
      navigate('/')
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
  const errorClassName = 'text-red-400 text-sm'
  const inputClassName = 'w-full bg-neutral-800 px-3 py-2 rounded outline-none'
  const labelClassName = 'block text-sm text-neutral-300'
  const fileClassName = 'block mt-1 text-neutral-400'
  const submitClassName = 'w-full bg-white text-black py-2 rounded disabled:opacity-50'

  return (
    <AdminOnly>
      <div className={pageClassName}>
        <form onSubmit={handleSubmit} className={formClassName}>
          <button type="button" onClick={() => goBack('/')} className={backClassName}>Назад</button>
          <h1 className={titleClassName}>Новый фильм</h1>

          {error ? <p className={errorClassName}>{error}</p> : null}

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Название"
            className={inputClassName}
            required
          />

          <label className={labelClassName}>
            Постер
            <input type="file" accept="image/*" onChange={(e) => setPoster(e.target.files[0] || null)} className={fileClassName} required />
          </label>

          <label className={labelClassName}>
            Описание (файл)
            <input type="file" onChange={(e) => setDescription(e.target.files[0] || null)} className={fileClassName} required />
          </label>

          <label className={labelClassName}>
            Видео (необязательно)
            <input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files[0] || null)} className={fileClassName} />
          </label>

          <button type="submit" disabled={loading} className={submitClassName}>
            {loading ? 'Создание...' : 'Создать'}
          </button>
        </form>
      </div>
    </AdminOnly>
  )
}

export default AdminMovieNewPage
