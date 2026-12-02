import { Link, useMatch } from 'react-router'

export default function Navbar() {
  const individualPostMatch = useMatch('/posts/:id')

  return (
    <nav aria-label="Main navigation" className="flex flex-wrap justify-center gap-4">
      <Link to="/" className="hover:underline">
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
    </nav>
  )
}
