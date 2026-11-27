import { useState } from "react"
import Navbar from "../../../components/Header/Navbar"
import Card from "./Card"
import { useNavigate } from "react-router-dom"
import { message } from "antd"
import Copyright from "../../../components/Footer/Copyright"

const products = [
  {
    id: 1,
    image: "https://i.pinimg.com/1200x/8e/b5/e2/8eb5e2ed947ce1022e2064b5dd653345.jpg",
    title: "Vintage Hand-Drawn Ghost Illustration",
    description: "Classic carved Jack-o'-lantern with built-in warm LED light for Halloween nights.",
    price: "Rs. 1000",
    badge: "Bestseller",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=600&q=80",
    title: "Ghostly Hanging Skeleton",
    description: "Full-body movable skeleton prop ideal for haunted house displays and porches.",
    price: "Rs. 1000",
    badge: "Sale",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1572947650440-e8a97ef053b2?auto=format&fit=crop&w=600&q=80",
    title: "Witch Cauldron & Mist",
    description: "Fog-generating black kettle with multi-color changing LEDs for eerie ambiance.",
    price: "Rs. 1000",
    badge: "New",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1508759073847-9ca702cec7d2?auto=format&fit=crop&w=600&q=80",
    title: "Haunted Bats & Cobwebs",
    description: "Creepy decorative accessories set to turn any room into a haunted scene.",
    price: "Rs. 500",
    badge: "Trending",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1508759073847-9ca702cec7d2?auto=format&fit=crop&w=600&q=80",
    title: "Haunted Bats & Cobwebs",
    description: "Creepy decorative accessories set to turn any room into a haunted scene.",
    price: "Rs. 100",
    badge: "Trending",
  },
]

const Home = () => {
  const navigate = useNavigate()
  const [selectedProduct, setSelectedProduct] = useState(null)

  const handleCartClick = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || []
    const exists = cart.find((item) => item.id === product.id)
    if (!exists) {
      cart.push(product)
      localStorage.setItem("cart", JSON.stringify(cart))
    }
    message.success("Item added to cart!")
    // navigate("/add")
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 w-full max-w-full overflow-x-hidden pt-16">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full">
        <div className="text-center mb-6 sm:mb-8 px-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Newest Halloween Arrivals</h1>
          <p className="text-sm sm:text-base text-gray-500 mt-1 sm:mt-2">Explore our most popular products.</p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full">
          {products.map((product) => (
            <Card
              key={product.id}
              image={product.image}
              title={product.title}
              description={product.description}
              price={product.price}
              badge={product.badge}
              buttonText="Buy Now"
              onButtonClick={() => navigate("/contact")}
              onCartClick={() => handleCartClick(product)}
              onImageClick={() => setSelectedProduct(product)}
            />
          ))}
        </div>
      </main>
      <Copyright />

      {/* Right Sidebar / Mobile Fullscreen Overlay */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setSelectedProduct(null)}
          />

          {/* Sidebar (Full screen on mobile, right side drawer on desktop) */}
          <div className="relative z-10 w-full md:w-96 md:max-w-md h-full bg-white shadow-2xl flex flex-col overflow-y-auto animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="text-right p-4 border-b border-gray-100 sticky top-0 bg-white z-10">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Image */}
            <div className="px-4 pt-4">
              <div className="relative w-full h-64 sm:h-72 rounded-xl shadow-sm overflow-hidden bg-gray-100 border border-gray-100">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="w-full h-full object-cover"
                />
                {selectedProduct.badge && (
                  <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-md z-10 pointer-events-none">
                    {selectedProduct.badge}
                  </span>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {selectedProduct.title}
                </h2>
                <span className="inline-block text-2xl font-extrabold text-orange-500 mb-4">
                  {selectedProduct.price}
                </span>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                  {selectedProduct.description}
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-4 border-t border-gray-100 mt-auto">
                <button
                  type="button"
                  onClick={() => {
                    handleCartClick(selectedProduct)
                    setSelectedProduct(null)
                  }}
                  className="w-full bg-orange-400 hover:bg-orange-500 active:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 rounded-lg transition-colors cursor-pointer text-sm"
                >
                  Back to browsing
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
