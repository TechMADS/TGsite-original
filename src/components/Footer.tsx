// src/components/Footer.tsx
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <span className="text-2xl font-bold text-[#14B8A6]">InsightForge</span>
          <p className="text-white/60 mt-3 text-sm">Unlocking Insights for a Smarter Future</p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/ebooks">E-Books</Link></li>
            <li><Link to="/research">Research</Link></li>
            <li><Link to="/blogs">Blogs</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/newsletters">Newsletters</Link></li>
            <li><Link to="/reviews">Reviews</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">© 2026 InsightForge</h4>
          <p className="text-xs text-white/50">All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}