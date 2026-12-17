import { useState } from 'react'
import { login } from '@/shared/api/auth-api'
import { setAuth } from '@/shared/lib/auth'
import { navigate } from '@/app/navigation'
import { AuthPageLayout, TextField } from '@/shared/ui'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const auth = await login({ email, password })
      setAuth(auth)
      navigate('/')
    } catch (err) {
      setError(err.message || 'Ошибка входа')
    } finally {
      setLoading(false)
    }
  }

  const submitClassName = 'w-full bg-white text-black py-2 rounded disabled:opacity-50'
  const linkClassName = 'w-full text-neutral-300 hover:text-white text-sm'

  return (
    <AuthPageLayout title="Вход" error={error} onSubmit={handleSubmit}>
      <TextField
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />

      <TextField
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Пароль"
        required
      />

      <button 
        type="submit" 
        disabled={loading} 
        className={submitClassName}
      >
        {loading ? 'Вход...' : 'Войти'}
      </button>

      <button 
        type="button" 
        onClick={() => navigate('/register')} 
        className={linkClassName}
      >
        Регистрация
      </button>
    </AuthPageLayout>
  )
}

export default LoginPage
