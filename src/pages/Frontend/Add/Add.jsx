import { useState, useEffect } from 'react'
import Navbar from '../../../components/Header/Navbar'
import { Link } from 'react-router-dom'
import { message } from 'antd'
import Copyright from '../../../components/Footer/Copyright'

const Add = () => {
  const [cartItems, setCartItems] = useState([])

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cart')) || []
    setCartItems(items)
  }, [])

  const handleRemove = (id) => {
    const updated = cartItems.filter((item) => item.id !== id)
    setCartItems(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
    message.info('Item removed from cart')
  }

  const handleClear = () => {
    setCartItems("")
    localStorage.removeItem('cart')
    message.success('Cart cleared')
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 pt-16">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-green-900">Your Cart</h1>
            <p className="text-gray-500 mt-1">
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your basket
            </p>
          </div>
          {cartItems.length > 0 && (
            <button
              onClick={handleClear}
              className="bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
            >
              Clear Cart
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center border border-gray-100">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Your basket is empty</h3>
            <p className="text-gray-500 text-sm mt-1 mb-6">Looks like you haven't added any items yet.</p>
            <Link
              to="/home"
              className="inline-block bg-green-700 hover:bg-green-800 text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="grid transition-all duration-300 cursor-pointer grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden flex flex-col justify-between hover:scale-105 hover:border hover:border-green-300 transition-all duration-300 cursor-pointer"
              >
                {item.image && (
                  <div className="h-65 w-full bg-gray-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-base sm:text-lg text-green-700">Title</h3>
                    <h3 className="font-bold text-lg text-gray-800">{item.title}</h3>
                    <h3 className="font-bold text-base sm:text-lg text-green-700">Description</h3>
                    <p className="text-sm text-gray-500 line-clamp-2 mt-1">{item.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 mt-3 border-t border-gray-100">
                    <span className="text-lg font-bold text-green-700">{item.price}</span>
                    
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-semibold cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                  <button
                      onClick={() => window.open(item.link, '_blank')}
                      className="mt-2 bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
                    >
                      Buy now
                    </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Copyright />
    </div>
  )
}

export default Add
