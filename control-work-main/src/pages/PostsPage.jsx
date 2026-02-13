import { useEffect } from 'react'
import { usePostsStore } from '../store/postsStore'

const PostsPage = () => {
  const { posts, loading, error, fetchPosts } = usePostsStore()

  useEffect(() => {
    fetchPosts()
  }, [fetchPosts])

  return (
    <section>
      <h1 className='page-title'>Последние посты</h1>

      {loading && <p>Загрузка...</p>}
      {error && <p className='error-text'>{error}</p>}

      <div className='posts-grid'>
        {posts.map((post) => (
          <article key={post.id} className='post-card'>
            <h2>{post.title}</h2>
            <p>{post.summary}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default PostsPage
