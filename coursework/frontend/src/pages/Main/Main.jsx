import { useState } from 'react'
import { Header } from '@/widgets/header'
import { HeroBanner } from '@/widgets/hero-banner'
import { MediaSection } from '@/widgets/media-section'
import { useMedia } from '@/shared/hooks'

const filterItems = (items, query) => {
  const q = query.trim().toLowerCase()
  if (!q)
    return items
  return items.filter((item) => item.title.toLowerCase().includes(q))
}

const MainPage = ({ onOpen }) => {
  const [search, setSearch] = useState('')
  const movies = useMedia('movie')
  const series = useMedia('series')

  const filteredMovies = filterItems(movies.items, search)
  const filteredSeries = filterItems(series.items, search)
  const featured = filteredMovies[0] || filteredSeries[0] || movies.items[0] || series.items[0] || null

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <Header search={search} onSearchChange={setSearch} />
      <main className="max-w-6xl mx-auto px-4 py-6">
        <HeroBanner media={featured} />
        <MediaSection
          id="series"
          title="Сериалы"
          items={filteredSeries}
          isLoading={series.isLoading}
          isError={series.isError}
          onOpen={onOpen}
        />
        <MediaSection
          id="movies"
          title="Фильмы"
          items={filteredMovies}
          isLoading={movies.isLoading}
          isError={movies.isError}
          onOpen={onOpen}
        />
      </main>
    </div>
  )
}

export default MainPage
