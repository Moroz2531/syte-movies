import { useState } from 'react'
import MainPage from '@/pages/Main'
import MoviePage from '@/pages/Movie'
import SerialPage from '@/pages/Serial'
import SeasonPage from '@/pages/Season'
import EpisodePage from '@/pages/Episode'

const GetPages = (page) => {
  switch (page) {
    case 'main': return <MainPage onOpen={openMedia} />
    case 'movie': return <MoviePage id={page.id} onBack={() => setPage('main')} />

    case 'serial': return <SerialPage 
          id={page.id} 
          onBack={() => setPage('main')} 
          onOpenSeason={(seasonId) => setPage('season', seasonId, page.id)} 
        />

    case 'season': return <SeasonPage
          id={page.id}
          onBack={() => setPage('serial', page.serialId)}
          onOpenEpisode={(episodeId) => setPage('episode', episodeId, page.id, page.serialId)}
        />

    case 'episode': return <EpisodePage
          id={page.id}
          onBack={() => setPage('season', page.seasonId, page.serialId)}
        />

    default: return <div>Page not found</div>
  }
}

const App = () => {
  const [page, setPage] = useState({ name: 'main' })

  const openMedia = (item) => {
    if (item.type === 'movie') setPage({ name: 'movie', id: item.id })
    else setPage({ name: 'serial', id: item.id })
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <GetPages page={page} />
    </div>
  )
}

export default App
