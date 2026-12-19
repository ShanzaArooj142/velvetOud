import React from "react";

const WATCH_IMAGE_URL =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDQxrhBxB6PFkLVMLLCDuOpaeYQ2d49jpH8TW3rq-pawvyw7-JpfMCRMA&s=10";

const ReviewsHero = ({ onExploreClick, onShareClick }) => {
  return (
    <section className="relative bg-[#0B0B0D] text-neutral-200 pt-14 pb-12 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* TWO-COLUMN HERO LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-14">
          {/* LEFT COLUMN: Editorial Customer Story Copy */}
          <div className="lg:col-span-6 space-y-6 transition-all duration-500">
            {/* Uppercase Gold Label */}
            <p className="text-[#C6A15B] text-xs font-medium tracking-[0.28em] uppercase">
              VELVETOUD • CUSTOMER STORIES
            </p>

            {/* Main Heading */}
            <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl leading-[1.08] tracking-wide text-white">
              TIMELESS STYLE. <br />
              <span className="text-[#C6A15B] italic font-normal">
                TRUSTED BY YOU.
              </span>
            </h1>

            {/* Description */}
            <p className="text-neutral-400 text-sm sm:text-base max-w-xl leading-relaxed">
              Every VelvetOud timepiece tells a story. Discover what our
              customers say about their experience, craftsmanship and timeless
              style.
            </p>

            {/* Star Rating & Satisfaction Score */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span
                className="text-[#C6A15B] text-base tracking-[0.2em]"
                aria-label="5 out of 5 stars"
              >
                ★★★★★
              </span>
              <span className="text-neutral-600">|</span>
              <span className="text-sm font-medium text-neutral-200 tracking-wide">
                4.9/5 Customer Satisfaction
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreClick}
                className="bg-[#C6A15B] text-[#0B0B0D] font-semibold text-xs sm:text-sm tracking-[0.14em] uppercase px-7 py-3.5 rounded-lg hover:bg-[#d4b06a] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                EXPLORE REVIEWS
              </button>

              <button
                type="button"
                onClick={onShareClick}
                className="bg-transparent border border-[#C6A15B] text-[#C6A15B] font-medium text-xs sm:text-sm tracking-[0.14em] uppercase px-7 py-3.5 rounded-lg hover:bg-[#C6A15B]/10 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                SHARE YOUR EXPERIENCE
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Oval Framed Luxury Watch + Floating Review Card */}
          <div className="lg:col-span-6 relative flex justify-center items-center py-4">
            {/* Subtle Gold Ambient Glow Behind Watch */}
            <div
              className="w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#C6A15B]/12 blur-3xl pointer-events-none"
              aria-hidden="true"
            ></div>

            {/* Decorative Gold Accent Lines Around Frame */}
            <div
              className="hidden sm:block absolute top-4 right-8 lg:right-4 w-24 h-[1px] bg-gradient-to-r from-transparent to-[#C6A15B]/70 pointer-events-none"
              aria-hidden="true"
            ></div>
            <div
              className="hidden sm:block absolute top-4 right-8 lg:right-4 w-[1px] h-24 bg-gradient-to-b from-[#C6A15B]/70 to-transparent pointer-events-none"
              aria-hidden="true"
            ></div>
            <div
              className="hidden sm:block absolute bottom-6 left-8 lg:left-6 w-24 h-[1px] bg-gradient-to-r from-[#C6A15B]/70 to-transparent pointer-events-none"
              aria-hidden="true"
            ></div>
            <div
              className="hidden sm:block absolute bottom-6 left-8 lg:left-6 w-[1px] h-20 bg-gradient-to-t from-[#C6A15B]/70 to-transparent pointer-events-none"
              aria-hidden="true"
            ></div>

            {/* Oval Luxury Watch Frame */}
            <div className="relative z-10 w-64 h-80 sm:w-80 sm:h-[26rem] rounded-[999px] p-[2px] bg-gradient-to-b from-[#C6A15B]/80 via-[#C6A15B]/25 to-[#C6A15B]/70 shadow-[0_20px_60px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:scale-[1.015]">
              <div className="w-full h-full rounded-[999px] overflow-hidden bg-[#111114] relative">
                <img
                  src={WATCH_IMAGE_URL}
                  alt="VelvetOud black and gold luxury wristwatch"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="w-full h-full object-cover brightness-95 contrast-105 transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/75 via-transparent to-[#0B0B0D]/20 pointer-events-none"></div>
              </div>
            </div>

            {/* Floating Review Card */}
            <div className="z-20 absolute -bottom-2 right-2 sm:bottom-6 sm:right-2 lg:-right-2 bg-[#111114]/95 backdrop-blur-md border border-[#C6A15B]/50 rounded-xl px-4 py-3.5 shadow-[0_14px_35px_rgba(0,0,0,0.75)] transition-transform duration-300 hover:-translate-y-1">
              <div className="text-[#C6A15B] text-xs tracking-[0.18em] mb-1">
                ★★★★★
              </div>
              <p className="font-serif text-sm text-white font-medium">
                Absolutely Worth It
              </p>
              <p className="text-neutral-400 text-[11px] tracking-wide mt-0.5">
                Verified Customer
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM TRUST INDICATORS */}
        <div className="border-t border-[#C6A15B]/45 pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left text-xs sm:text-sm text-neutral-300">
            <div className="flex items-center justify-center sm:justify-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]"></span>
              <span className="tracking-wide">Authentic Timepieces</span>
            </div>

            <div className="flex items-center justify-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]"></span>
              <span className="tracking-wide">Trusted Quality</span>
            </div>

            <div className="flex items-center justify-center sm:justify-end gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]"></span>
              <span className="tracking-wide">Customer Satisfaction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsHero;