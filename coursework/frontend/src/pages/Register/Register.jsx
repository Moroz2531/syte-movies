import { useState } from 'react'
import { register } from '@/shared/api/auth-api'
import { setAuth } from '@/shared/lib/auth'
import { navigate } from '@/app/navigation'
import { AuthPageLayout, TextField } from '@/shared/ui'

const RegisterPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const auth = await register({ email, password })
      setAuth(auth)
      navigate('/')
    } catch (err) {
      setError(err.message || 'Ошибка регистрации')
    } finally {
      setLoading(false)
    }
  }

  const submitClassName = 'w-full bg-white text-black py-2 rounded disabled:opacity-50'
  const linkClassName = 'w-full text-neutral-300 hover:text-white text-sm'

  return (
    <AuthPageLayout title="Регистрация" error={error} onSubmit={handleSubmit}>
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
        {loading ? 'Создание...' : 'Зарегистрироваться'}
      </button>

      <button 
        type="button" 
        onClick={() => navigate('/login')} 
        className={linkClassName}
      >
        Войти в аккаунт
      </button>
    </AuthPageLayout>
  )
}

export default RegisterPage
