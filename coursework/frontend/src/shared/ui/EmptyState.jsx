const EmptyState = (props) => {
  const {
    title = 'Ничего не найдено',
    description = 'Попробуйте изменить параметры поиска',
    icon = '🔍',
    className = ''
  } = props;

  const mergeClassName = [
    'flex flex-col items-center text-center p-6',
    className
  ].filter(Boolean).join(' ')

  return (
    <div className={mergeClassName}>
      {icon && <div className="text-4xl mb-2">{icon}</div>}
      
      {title && <h3 className="text-lg font-bold mb-1">{title}</h3>}
      
      {description && <p className="text-gray-500 mb-4">{description}</p>}
    </div>
  );
}

export default EmptyState
