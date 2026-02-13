import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePostsStore } from '../store/postsStore'

const CreatePostPage = () => {
  const navigate = useNavigate()
  const { createPost, loading, error, clearError } = usePostsStore()
  const [form, setForm] = useState({
    title: '',
    summary: '',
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
    const isSuccess = await createPost(form)

    if (isSuccess) {
      navigate('/posts')
    }
  }

  return (
    <section>
      <form className='form-card' onSubmit={handleSubmit}>
        <h1 className='page-title'>Создание поста</h1>

        <label className='field'>
          <span>Заголовок</span>
          <input
            required
            type='text'
            name='title'
            value={form.title}
            onChange={handleChange}
            placeholder='Введите заголовок'
          />
        </label>

        <label className='field'>
          <span>Краткое описание</span>
          <textarea
            required
            name='summary'
            value={form.summary}
            onChange={handleChange}
            rows={5}
            placeholder='Введите описание'
          />
        </label>

        {error && <p className='error-text'>{error}</p>}

        <div className='form-actions'>
          <button className='btn btn--create' type='submit' disabled={loading}>
            {loading ? 'Создание...' : 'Создать пост'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default CreatePostPage
