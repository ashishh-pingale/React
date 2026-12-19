const CartCard = ({ product }) => {
  return (
    <div className="w-full flex products-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
      <div className="w-20 h-20 shrink-0 flex products-center justify-center bg-gray-50 rounded-lg p-2">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h2 className="font-semibold text-gray-800 line-clamp-2">
          {product.title}
        </h2>
        <p className="text-sm text-gray-500 mt-1 capitalize">
          {product.category}
        </p>
        <p className="text-blue-600 font-bold mt-2">
          ${product.price}
        </p>
      </div>
    </div>
  );
};

export default CartCard;