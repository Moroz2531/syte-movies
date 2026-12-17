import { SearchMedia } from '@/features/search-media'
import { navigate } from '@/app/navigation'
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

  const headerClassName = 'border-b border-neutral-800'
  const containerClassName = 'max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4'
  const logoClassName = 'text-white text-lg font-semibold'
  const navClassName = 'flex items-center gap-4 text-neutral-300'
  const navLinkClassName = 'hover:text-white'
  const actionsClassName = 'flex items-center gap-3'
  const badgeClassName = 'text-xs text-neutral-400'
  const actionButtonClassName = 'text-neutral-300 hover:text-white text-sm'

  return (
    <header className={headerClassName}>
      <div className={containerClassName}>
        <button type="button" onClick={() => navigate('/')} className={logoClassName}>Кино</button>
        <nav className={navClassName}>
          <a href="#series" className={navLinkClassName}>Сериалы</a>
          <a href="#movies" className={navLinkClassName}>Фильмы</a>
        </nav>
        <div className={actionsClassName}>
          <SearchMedia value={search} onChange={onSearchChange} placeholder="Поиск по названию" />
          {user ? (
            <>
              {user.role === 'Admin' ? (
                <span className={badgeClassName}>admin</span>
              ) : null}
              <button type="button" onClick={handleLogout} className={actionButtonClassName}>
                Выйти
              </button>
            </>
          ) : (
            <button type="button" onClick={() => navigate('/login')} className={actionButtonClassName}>
              Войти
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
