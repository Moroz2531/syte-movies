const SectionTitle = (props) => {
  const { 
    title,
    allLinkHref,
    onAllClick,
    subtitle
  } = props

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl">{title}</h2>

        {allLinkHref ? (
          <a href={allLinkHref} className="text-blue-500 hover:underline">
            Все
          </a>
        ) : onAllClick ? (
          <button
            type="button"
            onClick={onAllClick}
            className="text-blue-500 hover:underline"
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
