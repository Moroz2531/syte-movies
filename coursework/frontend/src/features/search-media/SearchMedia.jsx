function SearchMedia(props) {
  const { value = '',
    onChange, 
    onSubmit, 
    placeholder = 'Поиск...' 
  } = props

  const handleChange = (e) => {
    if (onChange) onChange(e.target.value)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && onSubmit) onSubmit(value)
  }

  return (
    <div className='flex items-center gap-2'>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className='bg-neutral-800 text-white px-3 py-2 rounded w-56 outline-none'
        aria-label="Поиск"
      />
      {value ? (
        <button 
          type="button" 
          onClick={() => onChange && onChange('')} 
          className="text-neutral-400"
        >
          ×
        </button>
      ) : null}
    </div>
  )
}

export default SearchMedia
