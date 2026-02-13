import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

const LoginPage = () => {
  const navigate = useNavigate()
  const { login, loading, error, clearError } = useAuthStore()
  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  useEffect(() => {
    clearError()
  }, [clearError])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const isSuccess = await login(form)

    if (isSuccess) {
      navigate('/posts')
    }
  }

  return (
    <section className='auth-page'>
      <form className='form-card' onSubmit={handleSubmit}>
        <h1 className='page-title'>Вход</h1>

        <label className='field'>
          <span>Email</span>
          <input
            required
            type='email'
            name='email'
            value={form.email}
            onChange={handleChange}
            placeholder='example@mail.com'
          />
        </label>

        <label className='field'>
          <span>Пароль</span>
          <input
            required
            type='password'
            name='password'
            value={form.password}
            onChange={handleChange}
            placeholder='Введите пароль'
          />
        </label>

        {error && <p className='error-text'>{error}</p>}

        <button className='btn' type='submit' disabled={loading}>
          {loading ? 'Вход...' : 'Войти'}
        </button>

        <p className='helper-text'>
          Нет аккаунта. <Link to='/register'>Регистрация</Link>
        </p>
      </form>
    </section>
  )
}

export default LoginPage
