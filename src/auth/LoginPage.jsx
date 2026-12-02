import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { useAuth } from './AuthContext.jsx'

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAuthenticated) {
    return <Navigate to="/blog" replace />
  }

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedUsername = username.trim()
    if (!normalizedUsername) {
      setError('Enter a username.')
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }

    login(normalizedUsername)
    const destination = location.state?.from
    navigate(
      destination
        ? `${destination.pathname}${destination.search}${destination.hash}`
        : '/blog',
      { replace: true },
    )
  }

  return (
    <main className="mx-auto my-8 w-full max-w-md px-4 pb-8">
      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="mb-2 text-3xl font-bold">Log in</h1>
        <p className="mb-6 text-gray-600">Enter your details to access the blog.</p>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <label htmlFor="login-username" className="flex flex-col gap-2 font-medium">
            Username
            <input
              id="login-username"
              name="username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(event) => {
                setUsername(event.target.value)
                setError('')
              }}
              className="w-full rounded-md border border-gray-300 p-3 font-normal focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </label>

          <label htmlFor="login-password" className="flex flex-col gap-2 font-medium">
            Password
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              minLength={8}
              required
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                setError('')
              }}
              className="w-full rounded-md border border-gray-300 p-3 font-normal focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </label>

          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

          <button
            type="submit"
            className="rounded-md bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Log in
          </button>
        </form>

        <p className="mt-6 text-sm text-gray-600">
          Need to contact us?{' '}
          <Link to="/contact" className="font-semibold text-blue-700 hover:underline">
            Contact page
          </Link>
        </p>
      </section>
    </main>
  )
}
