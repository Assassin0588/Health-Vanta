import React from 'react'

const Card = ({ image, title, description, price, badge, buttonText = "Add to Cart", onButtonClick, onCartClick, onImageClick,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col border border-gray-100">
      {/* Card Image with optional badge */}
      <div className="relative h-50 sm:h-75 w-full bg-gray-100 overflow-hidden cursor-pointer group">
        {image ? (
          <img
            src={image}
            alt={title || "Card image"}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            onClick={onImageClick}
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-50 text-sm"
            onClick={onImageClick}
          >
            No Image
          </div>
        )}
        <span className="absolute top-2 right-2 bg-orange-400 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow pointer-events-none">
          {badge}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-gray-800 line-clamp-1 mb-1">
            {title}
          </h3>

          <p className="text-xs sm:text-sm text-gray-600 line-clamp-2  mb-3">
            {description}
          </p>
        </div>

        {/* Price & Action Button */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100 mt-auto gap-2">
          <span className="text-base sm:text-xl font-bold text-orange-400 whitespace-nowrap">
            {price}
          </span>

          <div className="flex items-center gap-1.5 ml-auto">
            <button
              type="button"
              onClick={onButtonClick}
              className="bg-orange-400 hover:bg-orange-500 active:bg-orange-600 text-white text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-lg transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              {buttonText}
            </button>
            <button
              type="button"
              title="Add to cart"
              aria-label="Add to cart"
              className="bg-orange-400 text-white p-2 rounded-lg hover:bg-orange-500 active:bg-orange-600 transition-colors duration-200 cursor-pointer "
              onClick={onCartClick}
            >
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
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Card
