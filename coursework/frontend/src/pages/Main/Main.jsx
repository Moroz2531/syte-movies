import { useState } from 'react'
import { Header } from '@/widgets/header'
import { MediaSection } from '@/widgets/media-section'
import { useMedia } from '@/shared/hooks'
import { navigate } from '@/app/navigation'
import { isAdmin } from '@/shared/lib/auth'

const filterItems = (items, query) => {
  const q = query.trim().toLowerCase()
  if (!q)
    return items
  return items.filter((item) => item.title.toLowerCase().includes(q))
}

const MainPage = () => {
  const [search, setSearch] = useState('')
  const movies = useMedia('movie')
  const series = useMedia('series')
  const admin = isAdmin()

  const filteredMovies = filterItems(movies.items, search)
  const filteredSeries = filterItems(series.items, search)

  const handleOpen = (item) => {
    if (item.type === 'movie') {
      navigate(`/movie/${item.id}`)
      return
    }

    navigate(`/serial/${item.id}`)
  }

  const pageClassName = 'min-h-screen bg-neutral-950 text-white'
  const mainClassName = 'max-w-6xl mx-auto px-4 py-6'
  const actionsClassName = 'mb-6 flex gap-3'
  const actionButtonClassName = 'px-3 py-2 bg-neutral-800 rounded hover:bg-neutral-700 text-sm'

  return (
    <div className={pageClassName}>
      <Header search={search} onSearchChange={setSearch} />
      <main className={mainClassName}>
        {admin ? (
          <div className={actionsClassName}>
            <button 
              type="button" 
              onClick={() => navigate('/admin/movie/new')} 
              className={actionButtonClassName}
            >
              + Фильм
            </button>
            <button 
              type="button" 
              onClick={() => navigate('/admin/serial/new')} 
              className={actionButtonClassName}
            >
              + Сериал
            </button>
          </div>
        ) : null}

        <MediaSection
          id="series"
          title="Сериалы"
          items={filteredSeries}
          isLoading={series.isLoading}
          isError={series.isError}
          onOpen={handleOpen}
        />
        <MediaSection
          id="movies"
          title="Фильмы"
          items={filteredMovies}
          isLoading={movies.isLoading}
          isError={movies.isError}
          onOpen={handleOpen}
        />
      </main>
    </div>
  )
}

export default MainPage
