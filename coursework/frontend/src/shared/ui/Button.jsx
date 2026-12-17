const Button = (props) => {
  const {
    isLoading = false,
    disabled = false,
    children,
    className = '',
    ...rest
  } = props;

  const mergeClassName = [
    'inline-flex items-center justify-center disabled:opacity-50 rounded-lg hover:bg-neutral-700',
    'px-4 py-2 text-base',
    className
  ].filter(Boolean).join(' ')

  return (
    <button
      className={mergeClassName}
      disabled={disabled || isLoading}
      {...rest}
    >
      {isLoading && (
        <span className="animate-spin"/>
      )}
      {children}
    </button>
  )
}

export default Button
