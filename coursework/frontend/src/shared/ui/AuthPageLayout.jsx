const AuthPageLayout = (props) => {
  const { title, error, onSubmit, children } = props

  const pageClassName = 'min-h-screen bg-neutral-950 text-white flex items-center justify-center px-4'
  const formClassName = 'w-full max-w-sm bg-neutral-900 p-6 rounded space-y-4'
  const titleClassName = 'text-xl font-semibold'
  const errorClassName = 'text-red-400 text-sm'

  return (
    <div className={pageClassName}>
      <form onSubmit={onSubmit} className={formClassName}>
        <h1 className={titleClassName}>{title}</h1>
        {error ? <p className={errorClassName}>{error}</p> : null}
        {children}
      </form>
    </div>
  )
}

export default AuthPageLayout
