import { useState, useEffect } from 'react'
import { Link, useLocation} from 'react-router-dom'
import logo from '../../assets/logo.svg.jpeg'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  // Prevent background scrolling when sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const navLinks = [
    { title: 'Home', path: '/home' },
    { title: 'About', path: '/about' },
    { title: 'Contact', path: '/contact' },
  ]

  const isActive = (path) => {
    if (path === '/home' && (location.pathname === '/' || location.pathname === '/home')) {
      return true
    }
    return location.pathname === path
  }
  return (
    <header className="fixed top-0 left-0 right-0 w-full bg-linear-to-r from-green-800 to-green-700 text-gray-100 shadow-lg shadow-green-900/20 z-50 border-b border-green-600/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between h-16 w-full">
          {/* Left: Brand Logo */}
          <div className="flex items-center flex-1">
            <Link
              to="/home"
              className="flex items-center gap-2.5 text-base sm:text-xl md:text-2xl font-bold tracking-tight text-white hover:text-gray-200 transition-colors"
            >
              <img src={logo} alt="Health Vanta Logo" className="w-9 h-9 rounded-full object-cover ring-2 ring-gray-300/40" />
              <span className="bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">Health Vanta</span>
            </Link>
          </div>

          {/* Center: Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center justify-center space-x-6 flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.title}
                to={link.path}
                className={`font-medium transition-all duration-200 px-4 py-1.5 rounded-md text-sm tracking-wide uppercase ${
                  isActive(link.path)
                    ? 'bg-white/15 text-white font-semibold backdrop-blur-sm border border-white/20 shadow-sm'
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.title}
              </Link>
            ))}
          </nav>

          {/* Right: Cart Button & Mobile Hamburger */}
          <div className="flex items-center justify-end gap-3 flex-1">
            <Link
              to="/add"
              title="Add to cart"
              className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                location.pathname === '/add'
                  ? 'bg-white text-green-800 shadow-md'
                  : 'bg-gray-200/15 hover:bg-white hover:text-green-800 text-gray-200 border border-gray-300/30 backdrop-blur-sm'
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span className="hidden sm:inline">Add to Cart</span>
            </Link>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden">
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="p-2 rounded-md hover:bg-white/10 focus:outline-none cursor-pointer text-gray-200"
                aria-label="Open Sidebar Menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Left-Side Drawer Sidebar */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-visibility duration-300 ${
          isOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        }`}
      >
        {/* Backdrop Overlay */}
        <div
          className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Sidebar Panel sliding from the left */}
        <div
          className={`fixed top-0 left-0 h-full w-72 max-w-[85vw] bg-linear-to-b from-green-800 to-green-900 text-white shadow-2xl flex flex-col justify-between p-6 transform transition-transform duration-300 ease-in-out z-10 ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Top content */}
          <div>
            {/* Header with Title & Close (X) button */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-400/20 mb-6">
              <div className="flex items-center gap-2">
                <img src={logo} alt="Health Vanta Logo" className="w-8 h-8 rounded-full object-cover ring-2 ring-gray-300/40" />
                <span className="text-lg font-bold text-white">Health Vanta</span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close Sidebar"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Navigation Links inside Sidebar */}
            <nav className="space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-2.5 rounded-lg text-base font-medium transition-all duration-200 ${
                    isActive(link.path)
                      ? 'bg-white/15 text-white font-bold shadow-sm border border-white/20'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.title}
                </Link>
              ))}

              {/* Cart Link in Sidebar */}
              <Link
                to="/add"
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-base font-medium transition-all duration-200 ${
                  location.pathname === '/add'
                    ? 'bg-white/15 text-white font-bold shadow-sm border border-white/20'
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>My Cart</span>
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
export default Navbar
