import { Link, useMatch } from 'react-router'
import { useAuth } from '../../auth/AuthContext.jsx'

export default function Navbar() {
  const individualPostMatch = useMatch('/posts/:id')
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <nav aria-label="Main navigation" className="flex flex-wrap justify-center gap-4">
      <Link to="/" className="hover:underline">
        Home
      </Link>
      <Link to="/blog" className="hover:underline">
        Blog Posts
      </Link>
      {individualPostMatch && (
        <Link to={individualPostMatch.pathname} className="hover:underline">
          Individual Post
        </Link>
      )}
      <Link to="/contact" className="hover:underline">
        Contact Page
      </Link>
      {isAuthenticated ? (
        <>
          <span className="self-center">Signed in as {user.username}</span>
          <button
            type="button"
            onClick={logout}
            className="hover:underline focus-visible:underline"
          >
            Log out
          </button>
        </>
      ) : (
        <Link to="/login" className="hover:underline">
          Log in
        </Link>
      )}
    </nav>
  )
}
