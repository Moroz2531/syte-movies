const HeroBanner = (props) => {
  const { media } = props

  if (!media) {
    return (
      <section className="bg-neutral-900 rounded p-6">
        <p className="text-neutral-400">Выберите фильм или сериал из каталога.</p>
      </section>
    )
  }

  return (
    <section className="bg-neutral-900 rounded overflow-hidden">
      <div className="grid gap-6 p-6 items-start">
        <div className="bg-neutral-800 rounded overflow-hidden">
          {media.poster ? (
            <img src={media.poster} alt={media.title} className="w-full h-full object-cover" />
          ) : null}
        </div>
        <div>
          <p className="text-neutral-400">{media.type === 'movie' ? 'Фильм' : 'Сериал'}</p>
          <h1 className="text-white">{media.title}</h1>
          <p className="text-neutral-300">
            {media.type === 'movie' ? 'Смотрите фильмы из каталога.' : 'Смотрите сериалы из каталога.'}
          </p>
        </div>
      </div>
    </section>
  )
}

export default HeroBanner
