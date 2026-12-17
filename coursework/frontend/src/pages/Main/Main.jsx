import { useState } from 'react'
import { Header } from '@/widgets/header'
import { MediaSection } from '@/widgets/media-section'
import { useMedia } from '@/shared/hooks'
import { navigate } from '@/app/Router'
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

  return (
    <div>
      <Header search={search} onSearchChange={setSearch} />
      <main>
        {admin ? (
          <div>
            <button type="button" onClick={() => navigate('/admin/movie/new')}>+ Фильм</button>
            <button type="button" onClick={() => navigate('/admin/serial/new')}>+ Сериал</button>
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
