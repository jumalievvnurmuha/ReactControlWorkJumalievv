import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

const RegisterPage = () => {
  const navigate = useNavigate()
  const { register, loading, error, clearError } = useAuthStore()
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
    const isSuccess = await register(form)

    if (isSuccess) {
      navigate('/auth')
    }
  }

  return (
    <section className='auth-page'>
      <form className='form-card' onSubmit={handleSubmit}>
        <h1 className='page-title'>Регистрация</h1>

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
            minLength={6}
            type='password'
            name='password'
            value={form.password}
            onChange={handleChange}
            placeholder='Минимум 6 символов'
          />
        </label>

        {error && <p className='error-text'>{error}</p>}

        <button className='btn' type='submit' disabled={loading}>
          {loading ? 'Отправка...' : 'Зарегистрироваться'}
        </button>

        <p className='helper-text'>
          Уже есть аккаунт. <Link to='/auth'>Войти</Link>
        </p>
      </form>
    </section>
  )
}

export default RegisterPage
