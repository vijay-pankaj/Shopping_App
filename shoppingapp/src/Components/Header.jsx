import React from "react";
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <div className="bg-black h-15 text-white flex justify-evenly items-center">
      <h1 className="text-lg font-bold">
        Vij<span className="text-red-600">@</span>y
      </h1>
      <div className="flex space-x-5">
        <Link
          to="/"
          className="hover:text-red-600 transition-colors duration-300"
        >
          Home
        </Link>
        <Link
          to="/buy"
          className="hover:text-red-600 transition-colors duration-300"
        >
          BuyNow
        </Link>
        <Link
          to="/cart"
          className="hover:text-red-600 transition-colors duration-300"
        >
          Cart
        </Link>
        <Link
          to="/favorite"
          className="hover:text-red-600 transition-colors duration-300"
        >
          Favorite
        </Link>
      </div>

      <Link
        to="/contact"
        className=" border h-8 w-30 text-center border-red-600 rounded-2xl hover:bg-red-600 transition-colors duration-500"
      >
        Contact-us
      </Link>

      <div className="space-x-3 h-15 flex items-center">
        <Link
          to="/signup"
          className="bg-red-700 h-8 w-20 text-center hover:bg-red-800 transition-colors duration-300 rounded-2xl"
        >
          SignUp
        </Link>
        <Link
          to="/login"
          className=" border h-8 w-20 text-center border-red-600 rounded-2xl"
        >
          Login
        </Link>
      </div>
    </div>
  );
};

export default Header;
