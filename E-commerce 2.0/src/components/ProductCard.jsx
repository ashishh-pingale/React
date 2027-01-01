
import React from 'react'

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition duration-300 group">

      {/* Product Image */}
      <div className="h-52 bg-slate-50 flex items-center justify-center p-5">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain group-hover:scale-105 transition duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-4">

        <h2 className="text-sm font-semibold text-slate-800 truncate">
          {product.title}
        </h2>

        <div className="flex items-center justify-between mt-3">

          <p className="text-lg font-bold text-slate-900">
            ${product.price}
          </p>

          <p className="text-xs text-slate-500">
            ⭐ {product.rating}
          </p>

        </div>

        {/* Add to Cart */}
        <button
          onClick={() => addToCart(product)}
          className="w-full mt-4 bg-slate-900 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-sky-600 transition duration-300"
        >
          Add to Cart
        </button>

      </div>

    </div>
  )
}

export default ProductCard
