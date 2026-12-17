const TextField = (props) => {
  const { className = '', ...rest } = props
  const inputClassName = `w-full bg-neutral-800 px-3 py-2 rounded outline-none ${className}`.trim()

  return <input className={inputClassName} {...rest} />
}

export default TextField
