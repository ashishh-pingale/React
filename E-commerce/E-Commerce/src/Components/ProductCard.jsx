
const ProductCard = ({ product , setCartItems }) => {
  return (
    <div className="w-full bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-md transition duration-300">

      {/* Product Image */}
      <div className="h-44 p-3 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="p-3">

        <p className="text-[10px] text-gray-500 uppercase mb-2">
          {product.category}
        </p>

        <h2 className="text-sm font-semibold text-gray-800 leading-5 line-clamp-2 min-h-10">
          {product.title}
        </h2>

        <p className="text-xs text-gray-500 mt-2 leading-4 line-clamp-2 min-h-8">
          {product.description}
        </p>

        {/* Price and Rating */}
        <div className="flex items-center justify-between mt-3 mb-3">

          <span className="text-base font-bold text-blue-600">
            ${product.price}
          </span>

          <span className="text-xs text-yellow-500 whitespace-nowrap">
            ⭐ {product.rating.rate} ({product.rating.count})
          </span>

        </div>

        {/* Add to Cart */}
        <button onClick={() => setCartItems((prev) => [...prev , product])} className="w-full bg-blue-600 text-white text-sm py-2 rounded-md hover:bg-blue-700 transition">
          Add to Cart
        </button>

      </div>
    </div>
  );
};

export default ProductCard;
