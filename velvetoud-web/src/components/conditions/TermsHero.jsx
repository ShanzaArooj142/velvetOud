import React from "react";

const VELVET_OUD_WATCH_URL =
  "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=1200&q=80";

const TermsHero = () => {
  return (
    <section className="relative bg-[#0B0B0D] text-neutral-200 border-b border-neutral-800/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* LEFT COLUMN: Editorial Text & Badges */}
        <div className="z-10">
          <div className="flex items-center gap-3 mb-2.5">
            <span className="text-[#C6A15B] text-xs tracking-[0.28em] uppercase font-medium">
              VelvetOud • Legal & Service Agreement
            </span>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-[1px] bg-[#C6A15B]/60"></div>
            <div className="w-1.5 h-1.5 rotate-45 bg-[#C6A15B]"></div>
            <div className="w-8 h-[1px] bg-[#C6A15B]/60"></div>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight tracking-wide text-white mb-3.5">
            TERMS & <br />
            <span className="text-[#C6A15B] italic font-normal">
              CONDITIONS
            </span>
          </h1>

          <div className="w-12 h-[2px] bg-[#C6A15B] mb-4"></div>

          <p className="text-neutral-400 text-sm md:text-base max-w-lg mb-5 leading-relaxed">
            Please read these terms carefully before placing an order with
            VelvetOud. They outline your rights, our craftsmanship guarantees,
            and the rules governing your purchase.
          </p>

          <div className="flex flex-wrap gap-3 mb-6">
            <span className="bg-[#121215] border border-[#C6A15B]/40 px-4 py-2 rounded-lg text-xs text-neutral-200 flex items-center gap-2">
              <span className="text-[#C6A15B]">⚖️</span> 100% Authentic VelvetOud Timepieces
            </span>
            <span className="bg-[#121215] border border-[#C6A15B]/40 px-4 py-2 rounded-lg text-xs text-neutral-200 flex items-center gap-2">
              <span className="text-[#C6A15B]">🛡️</span> 2-Year Global Warranty
            </span>
          </div>

          <div className="pt-3.5 border-t border-neutral-800/80 max-w-md flex items-center gap-3 text-xs text-neutral-500">
            <span>VelvetOud Legal</span>
            <span>•</span>
            <span>Effective Date: December 2026</span>
            <span>•</span>
            <span>Version 3.1</span>
          </div>
        </div>

        {/* RIGHT COLUMN: Custom VelvetOud Gold & Dark Watch */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md rounded-xl overflow-hidden bg-[#0B0B0D]">
            {/* Seamless Dark Edge Gradients */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D] via-transparent to-[#0B0B0D]/60 z-10 pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-[#0B0B0D]/50 z-10 pointer-events-none"></div>

            <img
              src={VELVET_OUD_WATCH_URL}
              alt="VelvetOud Bespoke Luxury Watch"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="w-full h-[320px] sm:h-[360px] object-cover brightness-95 contrast-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TermsHero;