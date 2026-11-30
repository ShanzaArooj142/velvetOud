import React from "react";
import { Link } from "react-router-dom";

const ExploreCollectionCta = () => {
  return (
    <section className="bg-[#0B0B0D] text-white py-20 px-6 md:px-16 border-t border-[#C6A15B]/20">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-[#C6A15B] uppercase tracking-[4px] text-xs md:text-sm mb-3">
          Ready When You Are
        </p>

        <h2 className="text-4xl md:text-5xl font-serif mb-4">
          Explore the{" "}
          <span className="text-[#C6A15B] italic">Collection</span>
        </h2>

        <p className="text-gray-300 text-sm md:text-base max-w-xl mx-auto leading-[1.7] mb-8">
          Browse current pieces, check sizing and case details, and find a
          watch that fits your daily routine.
        </p>

        <Link
          to="/shop"
          className="inline-block bg-[#C6A15B] text-black px-8 py-3 rounded-full font-medium hover:bg-white transition duration-300"
        >
          Shop Watches
        </Link>
      </div>
    </section>
  );
};

export default ExploreCollectionCta;