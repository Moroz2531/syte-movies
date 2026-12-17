import { useState } from 'react'
import { register } from '@/shared/api/auth-api'
import { setAuth } from '@/shared/lib/auth'
import { navigate } from '@/app/Router'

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

  return (
    <div className="center">
      <form onSubmit={handleSubmit}>
        <h1>Регистрация</h1>

        {error ? <p>{error}</p> : null}

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Пароль"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Создание...' : 'Зарегистрироваться'}
        </button>

        <button type="button" onClick={() => navigate('/login')}>
          Войти
        </button>
      </form>
    </div>
  )
}

export default RegisterPage
