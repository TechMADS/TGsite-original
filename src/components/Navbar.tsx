import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function Navbar() {
  const location = useLocation()

  return (
    <nav className="bg-[#0F172A] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-3xl font-bold tracking-tighter text-[#14B8A6]">Techgajana</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className={`hover:text-[#14B8A6] ${location.pathname === '/' ? 'text-[#14B8A6]' : ''}`}>Home</Link>
          <Link to="/services" className={`hover:text-[#14B8A6] ${location.pathname === '/services' ? 'text-[#14B8A6]' : ''}`}>Services</Link>
          <Link to="/ebooks" className={`hover:text-[#14B8A6] ${location.pathname === '/ebooks' ? 'text-[#14B8A6]' : ''}`}>E-Books</Link>
          <Link to="/research" className={`hover:text-[#14B8A6] ${location.pathname === '/research' ? 'text-[#14B8A6]' : ''}`}>Research</Link>
          <Link to="/blogs" className={`hover:text-[#14B8A6] ${location.pathname === '/blogs' ? 'text-[#14B8A6]' : ''}`}>Blogs</Link>
          <Link to="/portfolio" className={`hover:text-[#14B8A6] ${location.pathname === '/portfolio' ? 'text-[#14B8A6]' : ''}`}>Portfolio</Link>
          <Link to="/newsletters" className={`hover:text-[#14B8A6] ${location.pathname === '/newsletters' ? 'text-[#14B8A6]' : ''}`}>Newsletters</Link>
          <Link to="/reviews" className={`hover:text-[#14B8A6] ${location.pathname === '/reviews' ? 'text-[#14B8A6]' : ''}`}>Reviews</Link>
        </div>

        <Button asChild className="bg-[#14B8A6] hover:bg-teal-700">
          <Link to="/book-service">Book Service</Link>
        </Button>
      </div>
    </nav>
  )
}