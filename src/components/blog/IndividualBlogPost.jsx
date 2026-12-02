import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router'
import BlogPost from './BlogPost'

export default function IndividualBlogPost() {
  const { id: postId } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchPost() {
      setLoading(true)
      setError('')
      setPost(null)

      try {
        const { data: postData } = await axios.get(
          `https://jsonplaceholder.typicode.com/posts/${postId}`,
          { signal: controller.signal },
        )

        if (!postData.id) {
          return
        }

        const { data: userData } = await axios.get(
          `https://jsonplaceholder.typicode.com/users/${postData.userId}`,
          { signal: controller.signal },
        )

        setPost({
          ...postData,
          content: postData.body,
          author: userData.name,
        })
      } catch {
        if (!controller.signal.aborted) {
          setError('Unable to load this blog post. Please try again later.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchPost()

    return () => controller.abort()
  }, [postId])

  if (loading) {
    return (
      <main className="mx-auto my-8 w-full max-w-3xl px-4" role="status">
        Loading blog post...
      </main>
    )
  }

  if (error) {
    return (
      <main className="mx-auto my-8 w-full max-w-3xl px-4">
        <p role="alert">{error}</p>
        <Link to="/blog" className="font-semibold text-blue-700 hover:underline">
          Back to all posts
        </Link>
      </main>
    )
  }

  if (!post) {
    return (
      <main className="mx-auto my-8 w-full max-w-3xl px-4">
        <p>Post not found.</p>
        <Link to="/blog" className="font-semibold text-blue-700 hover:underline">
          Back to all posts
        </Link>
      </main>
    )
  }

  return (
    <BlogPost post={post} />
  )
}