import { goBack } from '@/app/navigation'
import AdminOnly from './AdminOnly'

const AdminPageLayout = (props) => {
  const { title, subtitle, backTo = '/', error, children } = props

  const pageClassName = 'min-h-screen bg-neutral-950 text-white flex items-center justify-center px-4'
  const panelClassName = 'w-full max-w-lg bg-neutral-900 p-6 rounded space-y-4'
  const backClassName = 'text-neutral-300 hover:text-white'
  const titleClassName = 'text-xl font-semibold'
  const subtitleClassName = 'text-neutral-400 text-sm'
  const errorClassName = 'text-red-400 text-sm'

  return (
    <AdminOnly>
      <div className={pageClassName}>
        <div className={panelClassName}>
          <button type="button" onClick={() => goBack(backTo)} className={backClassName}>
            Назад
          </button>
          <h1 className={titleClassName}>{title}</h1>
          {subtitle ? <p className={subtitleClassName}>{subtitle}</p> : null}
          {error ? <p className={errorClassName}>{error}</p> : null}
          {children}
        </div>
      </div>
    </AdminOnly>
  )
}

export default AdminPageLayout
