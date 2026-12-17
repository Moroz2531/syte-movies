const SectionTitle = (props) => {
  const { 
    title,
    allLinkHref,
    onAllClick,
    subtitle
  } = props

  const rowClassName = 'flex items-center justify-between gap-4'
  const linkClassName = 'text-blue-500 hover:underline'

  return (
    <div className="mb-4">
      <div className={rowClassName}>
        <h2 className="text-xl">{title}</h2>

        {allLinkHref ? (
          <a href={allLinkHref} className={linkClassName}>
            Все
          </a>
        ) : onAllClick ? (
          <button
            type="button"
            onClick={onAllClick}
            className={linkClassName}
          >
            Все
          </button>
        ) : null}
      </div>

      {subtitle && (
        <p className="text-neutral-400">{subtitle}</p>
      )}
    </div>
  );
};

export default SectionTitle
