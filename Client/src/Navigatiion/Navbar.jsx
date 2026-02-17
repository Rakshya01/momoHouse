import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { BsCart4 } from "react-icons/bs";
import { FaFacebookF, FaTiktok } from "react-icons/fa";
import { FiInstagram } from "react-icons/fi";
import { AuthContext } from "../Content/AuthProvider";
import { CartContext } from "../Content/CartProvider";
import momologo from "../assets/NavBar/Momologo.png";

function Navbar() {
  const { user, setUser } = useContext(AuthContext);
  const { state } = useContext(CartContext);

  const totalItem = state.items.reduce((acc, item) => acc + item.quantity, 0);

  const logout = async () => {
    try {
      const response = await fetch("http://localhost:9000/api/user/logout", {
        method: "POST",
        credentials: "include",
      });
      if (response.ok) {
        const data = await response.json();
        console.log(data);
        setUser(null);
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="flex justify-around items-center py-3 px-6 bg-white shadow-md">
      {/* Logo & Brand */}
      <div className="flex gap-x-2 items-center">
        <img src={momologo} alt="Momo" className="w-8 h-8" />
        <NavLink to="/" className="text-green-950 text-2xl font-bold">
          MomoHouse
        </NavLink>
      </div>

      {/* Navigation Links */}
      <div className="flex space-x-6 text-gray-600 text-lg font-medium">
        <NavLink to="/about" className="hover:text-black">
          About Us
        </NavLink>
        <NavLink to="/menu" className="hover:text-black">
          Our Menu
        </NavLink>
        <NavLink to="/service" className="hover:text-black">
          Our Services
        </NavLink>
        <NavLink to="/allergyAdvice" className="hover:text-black">
          Allergy Advice
        </NavLink>

        <NavLink to="/cartpage" className="relative hover:text-black">
          <span className="absolute -top-4 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
            {totalItem}
          </span>
          <BsCart4 size={28} />
        </NavLink>

        {user?.role === "admin" && (
          <NavLink to="/admin" className="hover:text-black">
            Admin
          </NavLink>
        )}

        {!user ? (
          <>
            <NavLink to="/login" className="hover:text-black">
              Login
            </NavLink>
            <NavLink to="/register" className="hover:text-black">
              Register
            </NavLink>
          </>
        ) : (
          <button
            onClick={logout}
            className="hover:text-black focus:outline-none"
            type="button"
          >
            Logout
          </button>
        )}
      </div>

      {/* Social Media & Profile */}
      <div className="flex items-center gap-x-4">
        <NavLink
          to="https://www.facebook.com/"
          className="bg-gray-300 p-2 rounded-full"
        >
          <FaFacebookF className="text-gray-500" />
        </NavLink>
        <NavLink
          to="https://www.tiktok.com/"
          className="bg-gray-300 p-2 rounded-full"
        >
          <FaTiktok className="text-gray-500" />
        </NavLink>
        <NavLink
          to="https://www.instagram.com/"
          className="bg-gray-300 p-2 rounded-full"
        >
          <FiInstagram className="text-gray-500" />
        </NavLink>
        <NavLink
          className="bg-orange-700 py-2 px-5 rounded-3xl text-white font-semibold"
          to="/contact"
        >
          Contact Us
        </NavLink>

        {user && (
          <NavLink
            to="/userprofile"
            className="flex items-center gap-x-2 px-3 py-1 hover:text-black hover:bg-gray-100 rounded-full transition duration-200"
          >
            <img
              src={
                user.picture ||
                "https://th.bing.com/th/id/OIP.GHGGLYe7gDfZUzF_tElxiQHaHa?cb=iwc2&rs=1&pid=ImgDetMain"
              }
              alt="Profile"
              className="w-8 h-8 rounded-full border border-gray-300"
            />
            <span className="font-medium text-gray-700">{user.name}</span>
          </NavLink>
        )}
      </div>
    </div>
  );
}

export default Navbar;
