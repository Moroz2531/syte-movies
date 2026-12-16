import { useState } from 'react'
import { Header } from '@/widgets/header'
import { MediaSection } from '@/widgets/media-section'
import { useMedia } from '@/shared/hooks'
import { navigate } from '@/app/Router'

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

  const filteredMovies = filterItems(movies.items, search)
  const filteredSeries = filterItems(series.items, search)

  const handleOpen = (item) => {
    if (item.type === 'movie') {
      navigate(`/movie/${item.id}`)
      return
    }

    navigate(`/serial/${item.id}`)
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <Header search={search} onSearchChange={setSearch} />
      <main className="max-w-6xl mx-auto px-4 py-6">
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
