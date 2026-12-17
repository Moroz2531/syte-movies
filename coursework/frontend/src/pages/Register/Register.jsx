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

  const pageClassName = 'min-h-screen bg-neutral-950 text-white flex items-center justify-center px-4'
  const formClassName = 'w-full max-w-sm bg-neutral-900 p-6 rounded space-y-4'
  const titleClassName = 'text-xl font-semibold'
  const errorClassName = 'text-red-400 text-sm'
  const inputClassName = 'w-full bg-neutral-800 px-3 py-2 rounded outline-none'
  const submitClassName = 'w-full bg-white text-black py-2 rounded disabled:opacity-50'
  const linkClassName = 'w-full text-neutral-300 hover:text-white text-sm'

  return (
    <div className={pageClassName}>
      <form onSubmit={handleSubmit} className={formClassName}>
        <h1 className={titleClassName}>Регистрация</h1>

        {error ? <p className={errorClassName}>{error}</p> : null}

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className={inputClassName}
          required
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Пароль"
          className={inputClassName}
          required
        />

        <button type="submit" disabled={loading} className={submitClassName}>
          {loading ? 'Создание...' : 'Зарегистрироваться'}
        </button>

        <button type="button" onClick={() => navigate('/login')} className={linkClassName}>
          Уже есть аккаунт? Войти
        </button>
      </form>
    </div>
  )
}

export default RegisterPage
