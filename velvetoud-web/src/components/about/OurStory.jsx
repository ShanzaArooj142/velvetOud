import React from "react";
import { Link } from "react-router-dom";

const OurStory = () => {
  return (
    <section className="bg-[#0B0B0D] text-white py-20 px-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side Images */}
        <div className="grid grid-cols-2 gap-4">

          <Link to="/shop" className="group block cursor-pointer mt-10 overflow-hidden rounded-xl">
            <img
              src="/about2.jpeg"
              alt="Men Luxury Watch"
              className="w-full h-[320px] object-cover rounded-xl transition duration-300 group-hover:scale-105"
            />
          </Link>

          <Link to="/shop" className="group block cursor-pointer overflow-hidden rounded-xl">
            <img
              src="/about3.jpeg"
              alt="Women Luxury Watch"
              className="w-full h-[320px] object-cover rounded-xl transition duration-300 group-hover:scale-105"
            />
          </Link>

        </div>

        {/* Right Side Content */}
        <div>

          <p className="text-[#C6A15B] tracking-[4px] text-sm mb-4">
            THE STORY BEHIND OUR BRAND
          </p>

          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            Our <span className="text-[#C6A15B]">Story</span>
          </h2>

          <div className="w-20 h-[2px] bg-[#C6A15B] mb-6"></div>

          <h3 className="text-2xl font-serif italic text-[#C6A15B] mb-5">
            Every Second Tells a Story
          </h3>

          <p className="text-gray-400 leading-8 mb-5">
            Welcome to VelvetOud, where timeless elegance
            meets modern style. We believe a watch is more
            than just an accessory; it is a reflection of
            personality, confidence and individuality.
          </p>

          <p className="text-gray-400 leading-8 mb-8">
            From sophisticated men's watches to elegant
            women's timepieces, our collections are designed
            to make every moment special. Our passion is to
            bring beauty, style and elegance to your everyday life.
          </p>

          <Link
            to="/shop"
            className="inline-block bg-[#C6A15B] text-black
            px-8 py-3 rounded-full font-medium
            hover:bg-white transition duration-300"
          >
            Discover Our Collection
          </Link>

        </div>

      </div>

    </section>
  );
};

export default OurStory;