import React, { useState } from "react";
import { FiSearch, FiUser, FiShoppingBag } from "react-icons/fi";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  return (
    <nav className="bg-[#0B0B0D] border border-[#C6A15B] rounded-full px-6 py-4 mx-4 mt-4 ">
      <div className="flex justify-between items-center gap-4">
        {/* Brand Name and Logo */}
        <a href="/" className="flex items-center gap-2 shrink-0 ">
          <img
            src="/watchlogo.jpeg"
            alt="VelvetOud"
            className="h-12 w-12 object-contain rounded-full"
          />
          <span className="text-[#C6A15B] text-2xl font-serif tracking-wider">
            VelvetOud
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex gap-8 text-white">
          <a href="/" className="hover:text-[#C6A15B] hover:-translate-y-0.5 transition">Home</a>
          <a href="/about" className="hover:text-[#C6A15B] hover:-translate-y-0.5 transition">About Us</a>
          <a href="/shop" className="hover:text-[#C6A15B] hover:-translate-y-0.5 transition">Shop</a>
          <a href="/reviews" className="hover:text-[#C6A15B] hover:-translate-y-0.5 transition">Reviews</a>
          <a href="/contact" className="hover:text-[#C6A15B] hover:-translate-y-0.5 transition">Contact</a>
        </div>

        {/* Search Box */}
        <form
          action="/shop"
          method="get"
          className="hidden md:flex items-center bg-[#141417] border border-[#C6A15B]/40 focus-within:border-[#C6A15B] rounded-full px-3 py-1.5 transition"
        >
          <input
            type="text"
            name="q"
            placeholder="Search..."
            className="bg-transparent text-white placeholder-white/50 text-sm w-32 lg:w-40 focus:outline-none px-1"
          />
          <button
            type="submit"
            aria-label="Search"
            className="text-white hover:text-[#C6A15B] transition cursor-pointer"
          >
            <FiSearch className="text-base" />
          </button>
        </form>

        {/* Right Side Icons */}
        <div className="hidden md:flex items-center gap-4 text-white shrink-0">
          <a
            href="/login"
            aria-label="Login"
            className="p-2 rounded-full border border-transparent hover:border-[#C6A15B]/50 hover:text-[#C6A15B] hover:-translate-y-0.5 transition"
          >
            <FiUser className="text-xl" />
          </a>
          <a
            href="/cart"
            aria-label="Cart"
            className="p-2 rounded-full border border-transparent hover:border-[#C6A15B]/50 hover:text-[#C6A15B] hover:-translate-y-0.5 transition"
          >
            <FiShoppingBag className="text-xl" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenu(!menu)}
          className="md:hidden text-[#C6A15B] text-xl"
        >
          {menu ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Dropdown Links */}
      {menu && (
        <div className="flex flex-col gap-4 mt-5 text-white md:hidden">
          <a href="/" onClick={() => setMenu(false)} className="hover:text-[#C6A15B]">Home</a>
          <a href="/about" onClick={() => setMenu(false)} className="hover:text-[#C6A15B]">About Us</a>
          <a href="/shop" onClick={() => setMenu(false)} className="hover:text-[#C6A15B]">Shop</a>
          <a href="/reviews" onClick={() => setMenu(false)} className="hover:text-[#C6A15B]">Reviews</a>
          <a href="/contact" onClick={() => setMenu(false)} className="hover:text-[#C6A15B]">Contact</a>
          <a href="/login" onClick={() => setMenu(false)} className="hover:text-[#C6A15B]">Login</a>
          <a href="/cart" onClick={() => setMenu(false)} className="hover:text-[#C6A15B]">Cart</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;