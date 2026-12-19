import React from "react";
import { Link } from "react-router-dom";

const TermsFooterCTA = () => {
  return (
    <section className="bg-[#0B0B0D] text-neutral-200 pb-16 pt-4 px-5">
      <div className="max-w-5xl mx-auto">
        {/* SPLIT-ROW LUXURY CONCIERGE CARD */}
        <div className="bg-[#111114] border border-neutral-800/90 rounded-xl p-7 md:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-7 border-b border-neutral-800/80">
            {/* Left Copy */}
            <div className="max-w-xl">
              <p className="text-[#C6A15B] text-[11px] tracking-[0.25em] uppercase font-medium mb-2">
                VelvetOud Concierge & Legal Desk
              </p>
              <h2 className="font-serif text-2xl md:text-3xl text-white tracking-wide mb-2">
                NEED CLARIFICATION ON{" "}
                <span className="text-[#C6A15B] italic font-normal">
                  OUR TERMS?
                </span>
              </h2>
              <p className="text-neutral-400 text-xs md:text-sm leading-relaxed">
                Before placing a bespoke or international order, reach out to
                our concierge team for personalized guidance on warranty,
                customs, or service terms.
              </p>
            </div>

            {/* Right Action Buttons */}
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
              <Link
                to="/contact"
                className="bg-[#C6A15B] text-[#0B0B0D] font-medium text-xs md:text-sm px-6 py-3 rounded-lg text-center hover:bg-[#d4b06a] transition-colors"
              >
                Contact Concierge
              </Link>
              <a
                href="mailto:legal@velvetoud.com"
                className="border border-neutral-700 text-neutral-300 text-xs md:text-sm px-6 py-3 rounded-lg text-center hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"
              >
                legal@velvetoud.com
              </a>
            </div>
          </div>

          {/* Bottom Legal Cross-Navigation */}
          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
            <span>© 2026 VelvetOud Horology. All rights reserved.</span>

            <div className="flex flex-wrap items-center justify-center gap-5 text-neutral-400">
              <Link
                to="/privacy-policy"
                className="hover:text-[#C6A15B] transition-colors"
              >
                Privacy Policy
              </Link>
              <span>•</span>
              <Link
                to="/shipping-policy"
                className="hover:text-[#C6A15B] transition-colors"
              >
                Shipping & Delivery
              </Link>
              <span>•</span>
              <Link
                to="/return-policy"
                className="hover:text-[#C6A15B] transition-colors"
              >
                Returns & Warranty
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TermsFooterCTA;