import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useLocation } from 'react-router'
import { useAuth } from '../../auth/AuthContext.jsx'
import CommentForm from './CommentForm.jsx'

export default function Comments({ postId }) {
    const { isAuthenticated } = useAuth()
    const location = useLocation()
    const [result, setResult] = useState(null)

    useEffect(() => {
        const controller = new AbortController()

        axios
            .get(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
                signal: controller.signal,
            })
            .then(({ data }) => {
                setResult({
                    postId,
                    comments: data.map((comment) => ({
                        id: comment.id,
                        name: comment.name,
                        text: comment.body,
                    })),
                    error: '',
                })
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setResult({
                        postId,
                        comments: [],
                        error: 'Unable to load comments. Please try again later.',
                    })
                }
            })

        return () => controller.abort()
    }, [postId])

    async function addComment(comment) {
        const { data } = await axios.post(
            `https://jsonplaceholder.typicode.com/posts/${postId}/comments`,
            {
                postId: Number(postId),
                name: comment.name,
                body: comment.text,
            },
        )

        setResult((current) => ({
            postId,
            comments: [
                ...(current?.postId === postId ? current.comments : []),
                {
                    id: data.id,
                    name: data.name,
                    text: data.body,
                },
            ],
            error: current?.postId === postId ? current.error : '',
        }))
    }

    const loading = !result || result.postId !== postId
    const comments = loading ? [] : result.comments
    const error = loading ? '' : result.error

    return (
        <section aria-labelledby="comments-heading" className="w-full border-t border-gray-200 pt-6">
            <h2 id="comments-heading" className="mb-4 text-xl font-bold">
                Comments
            </h2>

            {!isAuthenticated && (
                <p className="mb-4 text-gray-600">
                    Want to join the conversation?{' '}
                    <Link
                        to="/login"
                        state={{ from: location }}
                        className="font-semibold text-blue-700 hover:underline"
                    >
                        Log in to leave a comment.
                    </Link>
                </p>
            )}

            {loading ? (
                <p role="status">Loading comments...</p>
            ) : (
                <>
                    {isAuthenticated && <CommentForm onSubmit={addComment} />}
                    {error && <p role="alert">{error}</p>}
                    {!error && comments.length === 0 && (
                        <p>No comments yet. Be the first to comment!</p>
                    )}
                    {comments.length > 0 && (
                        <ul className="mt-4 list-disc space-y-2 pl-5">
                            {comments.map((comment) => (
                                <li key={comment.id}>
                                    <strong>{comment.name}</strong>
                                    <p>{comment.text}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                </>
            )}
        </section>
    )
}