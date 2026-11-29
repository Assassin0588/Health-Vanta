const Copyright = () => {
  const year = new Date().getFullYear()

  const promoItems = [
    {
      title: "Shipping All Over The World",
      icon: (
        <svg
          className="w-5 h-5 "
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
          <path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
          <path d="M5 17h-2v-4m-1 -8h11v12m-4 0h6m4 0h2v-6h-8m0 -5h5l3 5" />
          <path d="M3 9l4 0" />
        </svg>
      ),
    },
    {
      title: "Exclusive Discounts",
      icon: (
        <svg
          className="w-5 h-5 "
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M3 8m0 1a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1z" />
          <path d="M12 8l0 13" />
          <path d="M19 12v7a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7" />
          <path d="M7.5 8a2.5 2.5 0 0 1 0 -5a4.8 8 0 0 1 4.5 5a4.8 8 0 0 1 4.5 -5a2.5 2.5 0 0 1 0 5" />
        </svg>
      ),
    },
    {
      title: "4.6 star rating",
      icon: (
        <svg
          className="w-5 h-5 "
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z" />
        </svg>
      ),
    },
  ]

  return (
    <footer className="w-full bg-white border-t border-gray-200 mt-auto">
      {/* Promo Features Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6">
          {promoItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-center gap-2 p-2.5 sm:p-3 rounded-lg bg-green-50 border border-green-100 hover:bg-green-100 transition-colors text-center"
            >
              <div className="text-green-700">
                {item.icon}
              </div>
              <span className="text-xs sm:text-sm font-medium text-gray-700">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Copyright Text */}
      <div className="border-t border-gray-100 py-3 sm:py-4 bg-linear-to-r from-green-800 to-green-700">
        <p className="text-center text-xs sm:text-sm text-gray-200 px-4">
          &copy; {year} Health Vanta. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Copyright
