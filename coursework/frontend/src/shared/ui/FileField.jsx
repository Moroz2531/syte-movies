const FileField = (props) => {
  const { label, className = '', ...rest } = props

  const labelClassName = 'block text-sm text-neutral-300'
  const fileClassName = `block mt-1 text-neutral-400 ${className}`.trim()

  return (
    <label className={labelClassName}>
      {label}
      <input type="file" className={fileClassName} {...rest} />
    </label>
  )
}

export default FileField
