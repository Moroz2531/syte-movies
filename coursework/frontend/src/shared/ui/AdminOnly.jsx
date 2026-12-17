import { isAdmin } from '@/shared/lib/auth'
import { navigate } from '@/app/Router'

const AdminOnly = (props) => {
  const { children } = props

  if (!isAdmin()) {
    return (
      <div className="center">
        <div>
          <p>Доступ только для администратора</p>
          <button type="button" onClick={() => navigate('/login')}>Войти</button>
        </div>
      </div>
    )
  }

  return children
}

export default AdminOnly
