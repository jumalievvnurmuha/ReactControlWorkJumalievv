import { Navigate, Route, Routes } from 'react-router-dom'
import Header from './components/Header/Header'
import LoginPage from './pages/LoginPage'
import PostsPage from './pages/PostsPage'
import RegisterPage from './pages/RegisterPage'
import CreatePostPage from './pages/CreatePostPage'
import ProtectedRoute from './routes/ProtectedRoute'

export function App() {
  return (
    <div className='app'>
      <Header />
      <main className='container'>
        <Routes>
          <Route path='/' element={<Navigate to='/posts' replace />} />
          <Route path='/posts' element={<PostsPage />} />
          <Route path='/register' element={<RegisterPage />} />
          <Route path='/auth' element={<LoginPage />} />
          <Route path='/login' element={<Navigate to='/auth' replace />} />
          <Route
            path='/create'
            element={
              <ProtectedRoute>
                <CreatePostPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  )
}
