const MediaCard = (props) => {
  const { 
    media, 
    actions, 
    onClick 
  } = props

  const handleKeyDown = (e) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      onClick(media)
    }
  }

  return (
    <div
      className={`bg-neutral-900 rounded overflow-hidden ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick ? () => onClick(media) : undefined}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={handleKeyDown}
    >
      <div className="bg-neutral-800 aspect-2/3">
        {media.poster ? (
          <img src={media.poster} alt={media.title} className="w-full h-full object-cover" />
        ) : (
          <div className="h-full flex items-center justify-center text-sm text-neutral-400">Нет постера</div>
        )}
      </div>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm text-white leading-tight">{media.title}</h3>
          {actions ? <div className="shrink-0" onClick={(e) => e.stopPropagation()}>{actions}</div> : null}
        </div>
        <p className="text-xs text-neutral-400 mt-1">{media.type === 'movie' ? 'Фильм' : 'Сериал'}</p>
      </div>
    </div>
  )
}

export default MediaCard
