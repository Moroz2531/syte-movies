import MainPage from '@/pages/Main'
import MoviePage from '@/pages/Movie'
import SerialPage from '@/pages/Serial'
import SeasonPage from '@/pages/Season'
import EpisodePage from '@/pages/Episode'
import LoginPage from '@/pages/Login'
import RegisterPage from '@/pages/Register'
import AdminMovieNewPage from '@/pages/AdminMovieNew'
import AdminMovieEditPage from '@/pages/AdminMovieEdit'
import AdminSerialNewPage from '@/pages/AdminSerialNew'
import AdminSerialEditPage from '@/pages/AdminSerialEdit'
import AdminSeasonNewPage from '@/pages/AdminSeasonNew'
import AdminSeasonEditPage from '@/pages/AdminSeasonEdit'
import AdminEpisodeNewPage from '@/pages/AdminEpisodeNew'
import AdminEpisodeEditPage from '@/pages/AdminEpisodeEdit'
import Router from './Router'

const NotFoundPage = () => {
  return <div className='p-4 text-neutral-400'>Страница не найдена</div>
}

const App = () => {
  const routes = {
    '/': MainPage,
    '/login': LoginPage,
    '/register': RegisterPage,
    '/movie/:id': MoviePage,
    '/serial/:id': SerialPage,
    '/season/:id': SeasonPage,
    '/episode/:id': EpisodePage,
    '/admin/movie/new': AdminMovieNewPage,
    '/admin/movie/:id/edit': AdminMovieEditPage,
    '/admin/serial/new': AdminSerialNewPage,
    '/admin/serial/:id/edit': AdminSerialEditPage,
    '/admin/serial/:serialId/season/new': AdminSeasonNewPage,
    '/admin/season/:id/edit': AdminSeasonEditPage,
    '/admin/season/:seasonId/episode/new': AdminEpisodeNewPage,
    '/admin/episode/:id/edit': AdminEpisodeEditPage,
    '*': NotFoundPage,
  }

  return (
    <div className='min-h-screen bg-neutral-950 text-white'>
      <Router routes={routes} />
    </div>
  )
}

export default App
