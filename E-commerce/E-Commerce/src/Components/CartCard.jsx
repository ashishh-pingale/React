import { useContext } from "react";
import { MyStore } from "../context/MyContext";

const CartCard = ({ product}) => {

  let {increment , decrement} = useContext(MyStore)
  return (
    <div className="w-full flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">

      <div className="w-20 h-20 shrink-0 flex items-center justify-center bg-gray-50 rounded-lg p-2">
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

      {/* Quantity Controls */}
      <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-2 py-1">
        <button
          onClick={() => decrement(product.id)}
          className="text-gray-600 hover:text-blue-600 font-bold px-2"
        >
          −
        </button>

        <span className="font-semibold text-gray-800">
          {product.quantity}
        </span>

        <button
          onClick={() => increment(product.id)}
          className="text-gray-600 hover:text-blue-600 font-bold px-2"
        >
          +
        </button>
      </div>

    </div>
  );
};

export default CartCard;