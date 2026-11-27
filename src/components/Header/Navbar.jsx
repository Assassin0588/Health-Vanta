import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { message } from 'antd'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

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

  const handleLogout = () => {
    localStorage.removeItem('login user')
    message.success('Logged out successfully')
    navigate('/auth/login')
  }

  return (
    <header className="fixed top-0 left-0 right-0 w-full bg-indigo-600 text-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between h-16 w-full">
          {/* Left: Brand Logo & Cart / Basket Icon */}
          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0 mr-2">
            <Link
              to="/home"
              className="text-base sm:text-xl md:text-2xl font-bold tracking-tight text-orange-400 hover:text-orange-500 transition-colors truncate"
            >
              Health vanta 
            </Link>

            {/* Add to Cart Basket Link */}
            <Link
              to="/add"
              title="Add to cart"
              className={`flex items-center justify-center p-1.5 sm:px-3 sm:py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 w-10 h-10 sm:w-auto sm:h-auto ${
                location.pathname === '/add'
                  ? 'bg-orange-400 text-indigo-950 shadow'
                  : 'bg-indigo-700 hover:bg-orange-400 hover:text-indigo-950 text-white'
              }`}
            >
              {/* Basket / Shopping Cart SVG Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 sm:w-5 sm:h-5"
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
            </Link>
          </div>

          {/* Center: Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center justify-center space-x-8 flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.title}
                to={link.path}
                className={`font-medium transition-colors px-3 py-1.5 rounded-md ${
                  isActive(link.path)
                    ? 'bg-orange-300 text-indigo-700 font-semibold'
                    : 'text-indigo-100 hover:bg-orange-300 hover:text-indigo-700'
                }`}
              >
                {link.title}
              </Link>
            ))}
          </nav>

          {/* Right: Logout Button (Desktop) */}
          <div className="hidden md:flex items-center justify-end flex-1">
            <button
              type="button"
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 active:bg-red-700 text-white text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Logout</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="p-2 rounded-md hover:bg-indigo-500 focus:outline-none cursor-pointer"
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

      {/* Mobile Left-Side Drawer Sidebar */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-visibility duration-300 ${
          isOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        }`}
      >
        {/* Backdrop Overlay */}
        <div
          className={`fixed inset-0 bg-black/60 transition-opacity duration-300 ease-in-out ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Sidebar Panel sliding from the left */}
        <div
          className={`fixed top-0 left-0 h-full w-72 max-w-[85vw] bg-indigo-700 text-white shadow-2xl flex flex-col justify-between p-6 transform transition-transform duration-300 ease-in-out z-10 ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Top content */}
          <div>
            {/* Header with Title & Close (X) button */}
            <div className="flex items-center justify-between pb-4 border-b border-indigo-500 mb-6">
              <span className="text-lg font-bold text-orange-400">Halloween Store</span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full text-indigo-200 hover:text-white hover:bg-indigo-600 transition-colors cursor-pointer"
                aria-label="Close Sidebar"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Navigation Links inside Sidebar */}
            <nav className="space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive(link.path)
                      ? 'bg-orange-400 text-indigo-950 font-bold shadow'
                      : 'text-indigo-100 hover:bg-indigo-600 hover:text-white'
                  }`}
                >
                  {link.title}
                </Link>
              ))}

              {/* Cart Link in Sidebar */}
              <Link
                to="/add"
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  location.pathname === '/add'
                    ? 'bg-orange-400 text-indigo-950 font-bold shadow'
                    : 'text-indigo-100 hover:bg-indigo-600 hover:text-white'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>My Cart</span>
              </Link>
            </nav>
          </div>

          {/* Bottom Logout Button */}
          <div className="pt-6 border-t border-indigo-500">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false)
                handleLogout()
              }}
              className="w-full bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-medium py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer shadow"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
export default Navbar
