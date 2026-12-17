const EmptyState = (props) => {
  const {
    title = 'Ничего не найдено',
    description = 'Попробуйте изменить параметры поиска',
    icon = '🔍',
    className = ''
  } = props;

  const iconClassName = 'text-4xl mb-2'
  const titleClassName = 'text-lg font-bold mb-1'
  const descriptionClassName = 'text-gray-500 mb-4'

  const mergeClassName = [
    'flex flex-col items-center text-center p-6',
    className
  ].filter(Boolean).join(' ')

  return (
    <div className={mergeClassName}>
      {icon && <div className={iconClassName}>{icon}</div>}
      
      {title && <h3 className={titleClassName}>{title}</h3>}
      
      {description && <p className={descriptionClassName}>{description}</p>}
    </div>
  );
}

export default EmptyState
