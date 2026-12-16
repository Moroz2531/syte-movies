import { SearchMedia } from '@/features/search-media'

const Header = (props) => {
  const { 
    search,
    onSearchChange 
  } = props

  return (
    <header className="border-b border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="text-white text-lg font-semibold">Кино</div>
        <nav className="flex items-center gap-4 text-neutral-300">
          <a href="#series" className="hover:text-white">Сериалы</a>
          <a href="#movies" className="hover:text-white">Фильмы</a>
        </nav>
        <SearchMedia value={search} onChange={onSearchChange} placeholder="Поиск по названию" />
      </div>
    </header>
  )
}

export default Header
