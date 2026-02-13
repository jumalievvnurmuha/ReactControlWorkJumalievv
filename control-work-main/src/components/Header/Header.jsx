import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import './style.css'

const HIDDEN_PATHS = ['/login', '/auth', '/register']

const Header = () => {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuthStore()

  if (HIDDEN_PATHS.includes(pathname)) {
    return null
  }

  const handleLogout = () => {
    logout()
    navigate('/posts')
  }

  return (
    <header className='header'>
      <div className='container header__inner'>
        <Link className='brand' to='/posts'>
          Company
        </Link>

        <div className='header__right'>
          <p className='header__user'>
            {isAuthenticated ? `Привет, ${user?.email}` : 'Гость'}
          </p>

          {!isAuthenticated && (
            <Link className='btn btn--ghost' to='/register'>
              Регистрация
            </Link>
          )}

          {isAuthenticated && (
            <Link className='btn btn--create' to='/create'>
              Создать пост
            </Link>
          )}

          {isAuthenticated ? (
            <button className='btn' type='button' onClick={handleLogout}>
              Выйти
            </button>
          ) : (
            <Link className='btn' to='/auth'>
              Вход
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
