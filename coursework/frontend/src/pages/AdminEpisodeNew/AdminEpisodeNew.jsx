import { useState } from 'react'
import { createEpisode } from '@/shared/api/admin-api'
import { navigate, goBack } from '@/app/Router'
import { AdminOnly } from '@/shared/ui'

const AdminEpisodeNewPage = (props) => {
  const { params } = props
  const [episodeNumber, setEpisodeNumber] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState(null)
  const [video, setVideo] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const id = await createEpisode({
        seasonId: params.seasonId,
        episodeNumber,
        title,
        description,
        video,
      })
      navigate(id ? `/episode/${id}` : `/season/${params.seasonId}`)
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
          <button type="button" onClick={() => goBack(`/season/${params.seasonId}`)} className={backClassName}>Назад</button>
          <h1 className={titleClassName}>Новый эпизод</h1>
          <p className={subtitleClassName}>Сезон ID: {params.seasonId}</p>

          {error ? <p className={errorClassName}>{error}</p> : null}

          <input
            type="number"
            value={episodeNumber}
            onChange={(e) => setEpisodeNumber(e.target.value)}
            placeholder="Номер эпизода"
            className={inputClassName}
            required
          />

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Название"
            className={inputClassName}
            required
          />

          <label className={labelClassName}>
            Описание (файл)
            <input type="file" onChange={(e) => setDescription(e.target.files[0] || null)} className={fileClassName} />
          </label>

          <label className={labelClassName}>
            Видео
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

export default AdminEpisodeNewPage
