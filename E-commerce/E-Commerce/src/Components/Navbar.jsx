import { useContext } from "react";
import { MyStore } from "../context/MyContext";


const Navbar = () => {
  let {setIsCartOpen} = useContext(MyStore)
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md">

      
      <div className="text-2xl font-bold text-blue-600">
        MyStore
      </div>

    
      <div className="flex items-center gap-8">
        <a onClick={() => setIsCartOpen(false)} className="text-gray-700 hover:text-blue-600 cursor-pointer">
          Home
        </a>

        <a onClick={() => setIsCartOpen(true)} className="text-gray-700 hover:text-blue-600 cursor-pointer">
          Cart
        </a>

        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
          Login
        </button>
      </div>

    </nav>
  );
};

export default Navbar;