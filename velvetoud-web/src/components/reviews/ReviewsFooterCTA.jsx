
import React from "react";
import { Link } from "react-router-dom";

const CTA_WATCH_IMG =
  "https://images.pexels.com/photos/12159978/pexels-photo-12159978.png?cs=srgb&dl=pexels-temlyder-12159978.jpg&fm=jpg";

const ReviewsFooterCTA = ({ onExploreCollection }) => {
  const handleBackToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="reviews-final-cta-heading"
      className="bg-[#0B0B0D] text-neutral-200 pt-20 pb-14 px-6 md:px-12 border-t border-[#C6A15B]/20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Main Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Side */}
          <div className="lg:col-span-6 space-y-5 transition-all duration-500">

            <p className="text-[#C6A15B] text-xs font-medium tracking-[0.26em] uppercase">
              DISCOVER THE VELVETOUD EXPERIENCE
            </p>

            <h2
              id="reviews-final-cta-heading"
              className="font-serif text-3xl sm:text-5xl text-white tracking-wide leading-[1.12]"
            >
              YOUR NEXT{" "}
              <span className="text-[#C6A15B] italic font-normal">
                TIMELESS STORY
              </span>{" "}
              STARTS HERE.
            </h2>

            <p className="text-neutral-400 text-sm sm:text-base max-w-xl leading-relaxed">
              Discover exceptional timepieces designed to make every moment
              unforgettable.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">

              <Link
                to="/shop"
                onClick={onExploreCollection}
                className="bg-[#C6A15B] text-[#0B0B0D] font-semibold text-xs sm:text-sm tracking-[0.16em] uppercase px-7 py-3.5 rounded-lg hover:bg-[#d2b16f] hover:-translate-y-0.5 transition-all duration-300 inline-block"
              >
                EXPLORE COLLECTION
              </Link>

              <a
                href="#top"
                onClick={handleBackToTop}
                className="text-xs sm:text-sm uppercase tracking-[0.2em] text-neutral-300 hover:text-[#C6A15B] transition-colors duration-200"
              >
                BACK TO TOP
              </a>

            </div>
          </div>

          {/* Right Side: Luxury Watch Image */}
          <div className="lg:col-span-6 flex justify-center">

            <div className="relative w-full max-w-md group">

              {/* Golden Glow */}
              <div className="absolute inset-5 bg-[#C6A15B]/15 blur-3xl rounded-full"></div>

              {/* Image Outer Frame */}
              <div className="relative bg-gradient-to-br from-[#C6A15B]/50 via-[#171717] to-[#C6A15B]/20 p-[1px] rounded-tr-[75px] rounded-bl-[75px] overflow-hidden">

                <div className="relative bg-[#111113] rounded-tr-[74px] rounded-bl-[74px] overflow-hidden">

                  <img
                    src={CTA_WATCH_IMG}
                    alt="VelvetOud luxury timepiece"
                    className="w-full h-80 sm:h-[420px] object-contain p-5 transition-transform duration-700 ease-in-out group-hover:scale-105"
                  />

                  {/* Dark Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 pointer-events-none"></div>

                  {/* Image Bottom Text */}
                  <div className="absolute bottom-6 left-7 z-10">

                    <p className="text-[#C6A15B] text-[10px] tracking-[0.3em] uppercase mb-2">
                      VELVETOUD COLLECTION
                    </p>

                    <h3 className="text-white font-serif text-xl tracking-wider">
                      TIMELESS ELEGANCE
                    </h3>

                    <div className="w-12 h-[2px] bg-[#C6A15B] mt-3"></div>

                  </div>

                </div>
              </div>

              {/* Decorative Gold Lines */}
              <div className="absolute -right-3 top-12 h-24 w-[2px] bg-[#C6A15B]/70"></div>

              <div className="absolute -bottom-3 left-12 w-24 h-[2px] bg-[#C6A15B]/70"></div>

              {/* Small Corner Decoration */}
              <div className="absolute top-5 left-5 w-10 h-10 border-t border-l border-[#C6A15B]/70 rounded-tl-xl pointer-events-none"></div>

            </div>
          </div>

        </div>

        {/* Bottom Divider & Highlights */}
        <div className="mt-16 pt-8 border-t border-[#C6A15B]/30">

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-xs tracking-[0.22em] uppercase text-neutral-300">

            <span className="text-[#C6A15B]/90">
              TIMELESS DESIGN
            </span>

            <span className="text-[#C6A15B]/90">
              PREMIUM QUALITY
            </span>

            <span className="text-[#C6A15B]/90">
              ELEGANT CRAFTSMANSHIP
            </span>

          </div>
        </div>

      </div>
    </section>
  );
};

export default ReviewsFooterCTA;
