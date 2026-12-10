import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="bg-orange-500 px-4 sm:px-6 md:px-10 py-3 flex items-center justify-between gap-3 sm:gap-5 shadow-md transition-all duration-300">
      {/* Logo */}
      <Link to={"/"}>
        <h1 className="text-white text-xl sm:text-2xl md:text-3xl font-bold cursor-pointer transition-transform duration-300 hover:scale-105">
          Daraz
        </h1>
      </Link>
      {/* Search */}
      {/* <div className="flex flex-1">
        <input
          type="text"
          placeholder="Search in Daraz"
          className="w-full md:w-[60%] bg-white px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base outline-none transition-all duration-300 focus:shadow-lg focus:ring-2 focus:ring-orange-300"
        />

        <button className="bg-orange-200 px-3 sm:px-5 transition-all duration-300 hover:bg-orange-300 active:scale-95">
          <FaSearch className="text-sm sm:text-base transition-transform duration-300 hover:scale-110" />
        </button>
      </div> */}

      {/* Cart */}
      <Link
        to="/cart"
        className="relative p-2 rounded-full transition-all duration-300 hover:bg-orange-600 hover:scale-110"
      >
        <FaShoppingCart className="text-white text-xl sm:text-2xl transition-transform duration-300" />

        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-white text-orange-500 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm transition-transform duration-300 hover:scale-110">
            {totalItems}
          </span>
        )}
      </Link>
    </nav>
  );
}

export default Navbar;
