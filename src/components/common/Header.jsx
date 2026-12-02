import { Link } from 'react-router'
import Navbar from './Navbar.jsx'

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-[#336ff7] to-[#4729ec] p-4 text-white">
      <div className="flex flex-col gap-4">
        <Link to="/" className="text-2xl font-bold">
          Bloggit
        </Link>
        <Navbar />
      </div>
    </header>
  )
}