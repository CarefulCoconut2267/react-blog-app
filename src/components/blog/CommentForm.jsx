import { useState } from 'react'

export default function CommentForm({ onSubmit }) {
    const [name, setName] = useState('')
    const [text, setText] = useState('')
    const [error, setError] = useState('')
    const [submitting, setSubmitting] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()

        const trimmedName = name.trim()
        const trimmedText = text.trim()

        if (!trimmedName || !trimmedText) {
            setError("Please enter both your name and comment.")
            return
        }

        setError('')
        setSubmitting(true)

        try {
            await onSubmit({ name: trimmedName, text: trimmedText })
            setName('')
            setText('')
        } catch {
            setError('Unable to submit your comment. Please try again.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <form
            aria-label="Add a comment"
            onSubmit={handleSubmit}
            className="flex flex-col items-start gap-4"
        >
            <label htmlFor="commenter-name">Name</label>
            <input
                id="commenter-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                disabled={submitting}
                required
                className="w-full rounded-md border p-3"
            />

            <label htmlFor="comment-text">Comment</label>
            <textarea
                id="comment-text"
                value={text}
                onChange={(event) => setText(event.target.value)}
                disabled={submitting}
                required
                rows={3}
                className="w-full rounded-md border p-3"
            />

            {error && <p role="alert">{error}</p>}
            <button
                type="submit"
                disabled={submitting}
                className="rounded bg-[#f6b10e] px-4 py-2 font-bold text-white hover:bg-[#e59e00]"
            >
                {submitting ? 'Submitting...' : 'Submit'}
            </button>
        </form>
    )
}