import MainPage from '@/pages/Main'
import MoviePage from '@/pages/Movie'
import SerialPage from '@/pages/Serial'
import SeasonPage from '@/pages/Season'
import EpisodePage from '@/pages/Episode'
import Router from './Router'

const NotFoundPage = () => {
  return <div className="p-4 text-neutral-400">Страница не найдена</div>
}

const App = () => {
  const routes = {
    '/': MainPage,
    '/movie/:id': MoviePage,
    '/serial/:id': SerialPage,
    '/season/:id': SeasonPage,
    '/episode/:id': EpisodePage,
    '*': NotFoundPage,
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <Router routes={routes} />
    </div>
  )
}

export default App
