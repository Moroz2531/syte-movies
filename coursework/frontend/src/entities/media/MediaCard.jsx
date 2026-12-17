const MediaCard = (props) => {
  const { 
    media, 
    actions, 
    onClick 
  } = props

  const cardClassName = [
    'bg-neutral-900 rounded overflow-hidden',
    onClick ? 'cursor-pointer' : ''
  ].filter(Boolean).join(' ')

  const handleKeyDown = (e) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      onClick(media)
    }
  }

  const posterClassName = 'bg-neutral-800 aspect-2/3'
  const imageClassName = 'w-full h-full object-cover'
  const emptyPosterClassName = 'h-full flex items-center justify-center text-neutral-400'
  const headerClassName = 'flex items-start justify-between gap-2'
  const titleClassName = 'text-sm text-white leading-tight'
  const metaClassName = 'text-xs text-neutral-400 mt-1'


  return (
    <div
      className={cardClassName}
      onClick={onClick ? () => onClick(media) : undefined}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={handleKeyDown}
    >
      <div className={posterClassName}>
        {media.poster ? (
          <img src={media.poster} alt={media.title} className={imageClassName} />
        ) : (
          <div className={emptyPosterClassName}>Нет постера</div>
        )}
      </div>
      <div className="p-3">
        <div className={headerClassName}>
          <h3 className={titleClassName}>{media.title}</h3>
          {actions 
            ? <div className="shrink-0" onClick={(e) => e.stopPropagation()}>{actions}</div> 
            : null}
        </div>
        <p className={metaClassName}>{media.type === 'movie' ? 'Фильм' : 'Сериал'}</p>
      </div>
    </div>
  )
}

export default MediaCard
