// src/App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
// import Services from './pages/Services'
// import Ebooks from './pages/Ebooks'
// import Research from './pages/Research'
// import Blogs from './pages/Blogs'
import Portfolio from './pages/Portfolio'
// import Newsletters from './pages/Newsletters'
import Reviews from './pages/ReviewPage'
import ReviewPage from './pages/ReviewPage'
// import BookService from './pages/BookService'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* <Route path="/services" element={<Services />} /> */}
            {/* <Route path="/ebooks" element={<Ebooks />} /> */}
            {/* <Route path="/research" element={<Research />} /> */}
            {/* <Route path="/blogs" element={<Blogs />} /> */}
            <Route path="/portfolio" element={<Portfolio />} />
            {/* <Route path="/newsletters" element={<Newsletters />} /> */}
            <Route path="/reviews" element={<ReviewPage />} />
            {/* <Route path="/book-service" element={<BookService />} /> */}
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App