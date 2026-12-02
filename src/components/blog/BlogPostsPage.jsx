import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router'

export default function BlogPostsPage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    axios
      .get('https://jsonplaceholder.typicode.com/posts', {
        signal: controller.signal,
      })
      .then(({ data }) => setPosts(data))
      .catch(() => {
        if (!controller.signal.aborted) {
          setError('Unable to load blog posts. Please try again later.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <main className="mx-auto my-8 w-full max-w-3xl space-y-6 px-4 pb-8">
      <h1 className="text-3xl font-bold">Blog posts</h1>

      {loading && <p role="status">Loading blog posts...</p>}
      {error && <p role="alert">{error}</p>}

      {posts.map((post) => (
        <article
          key={post.id}
          className="space-y-3 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-2xl font-semibold">
            <Link to={`/posts/${post.id}`} className="hover:underline">
              {post.title}
            </Link>
          </h2>
          <p>{post.body.length > 160 ? `${post.body.slice(0, 160)}...` : post.body}</p>
          <Link
            to={`/posts/${post.id}`}
            className="inline-block font-semibold text-blue-700 hover:underline"
          >
            Read post
          </Link>
        </article>
      ))}
    </main>
  )
}