import { SearchMedia } from '@/features/search-media'
import { navigate } from '@/app/Router'
import { clearAuth, getUser } from '@/shared/lib/auth'

const Header = (props) => {
  const { 
    search,
    onSearchChange 
  } = props

  const user = getUser()

  const handleLogout = () => {
    clearAuth()
    navigate('/login')
  }

  return (
    <header>
      <div>
        <button type="button" onClick={() => navigate('/')}>Кино</button>
        <nav>
          <a href="#series">Сериалы</a>
          <a href="#movies">Фильмы</a>
        </nav>
        <div>
          <SearchMedia value={search} onChange={onSearchChange} placeholder="Поиск по названию" />
          {user ? (
            <button type="button" onClick={handleLogout}>Выйти</button>
          ) : (
            <button type="button" onClick={() => navigate('/login')}>Войти</button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
