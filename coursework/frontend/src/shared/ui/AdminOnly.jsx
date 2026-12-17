import { isAdmin } from '@/shared/lib/auth'
import { navigate } from '@/app/navigation'

const AdminOnly = (props) => {
  const { children } = props

  const pageClassName = 'min-h-screen bg-neutral-950 text-white flex items-center justify-center px-4'
  const panelClassName = 'bg-neutral-900 p-6 rounded text-center space-y-3'
  const textClassName = 'text-neutral-300'
  const buttonClassName = 'px-4 py-2 bg-white text-black rounded'

  if (!isAdmin()) {
    return (
      <div className={pageClassName}>
        <div className={panelClassName}>
          <p className={textClassName}>Доступ только для администратора</p>
          <button type="button" onClick={() => navigate('/login')} className={buttonClassName}>Войти</button>
        </div>
      </div>
    )
  }

  return children
}

export default AdminOnly
