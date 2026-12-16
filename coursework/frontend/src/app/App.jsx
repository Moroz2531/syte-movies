import { useState } from 'react'
import MainPage from '@/pages/Main'
import MoviePage from '@/pages/Movie'
import SerialPage from '@/pages/Serial'
import SeasonPage from '@/pages/Season'
import EpisodePage from '@/pages/Episode'

const GetPages = (props) => {
  const {
    page,
    setPage
  } = props

  const openMedia = (item) => {
    if (item.type === 'movie') setPage({ name: 'movie', id: item.id })
    else setPage({ name: 'serial', id: item.id })
  }

  switch (page.name) {
    case 'main': return <MainPage onOpen={openMedia} />
    case 'movie': return <MoviePage id={page.id} onBack={() => setPage({ name: 'main' })} />

    case 'serial': return <SerialPage
          id={page.id}
          onBack={() => setPage({ name: 'main' })}
          onOpenSeason={(seasonId) => setPage({ name: 'season', id: seasonId, serialId: page.id })}
        />

    case 'season': return <SeasonPage
          id={page.id}
          onBack={() => setPage({ name: 'serial', id: page.serialId })}
          onOpenEpisode={(episodeId) => setPage({ name: 'episode', id: episodeId, seasonId: page.id, serialId: page.serialId })}
        />

    case 'episode': return <EpisodePage
          id={page.id}
          onBack={() => setPage({ name: 'season', id: page.seasonId, serialId: page.serialId })}
        />

    default: return <div className="p-4 text-neutral-400">Страница не найдена</div>
  }
}

const App = () => {
  const [page, setPage] = useState({ name: 'main' })

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <GetPages page={page} setPage={setPage} />
    </div>
  )
}

export default App
