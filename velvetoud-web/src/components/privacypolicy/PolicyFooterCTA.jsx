import React from "react";
import { Link } from "react-router-dom";

const PolicyFooterCTA = () => {
  return (
    <section className="bg-[#0B0B0D] text-neutral-200 pb-20 pt-6 px-5">
      <div className="max-w-6xl mx-auto">
        {/* MAIN LUXURY CTA CARD */}
        <div className="bg-[#111114] border border-neutral-800 rounded-xl p-8 md:p-12 text-center relative overflow-hidden">
          {/* Subtle Top Gold Accent Line */}
          <div className="w-16 h-[2px] bg-[#C6A15B] mx-auto mb-6"></div>

          <p className="text-[#C6A15B] text-xs tracking-[0.25em] uppercase mb-3">
            Your Data, Your Control
          </p>

          <h2 className="font-serif text-2xl md:text-3xl text-white tracking-wide mb-4">
            HAVE QUESTIONS ABOUT YOUR{" "}
            <span className="text-[#C6A15B] italic">PRIVACY?</span>
          </h2>

          <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            Whether you want to request a copy of your personal records, update
            your preferences, or ask a security question, our dedicated support
            team is here to assist you.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
            <Link
              to="/contact"
              className="bg-[#C6A15B] text-[#0B0B0D] font-medium text-sm px-7 py-3 rounded-md hover:bg-[#d4b06a] transition-colors"
            >
              Contact Privacy Team
            </Link>

            <a
              href="mailto:privacy@velvetoud.com"
              className="border border-neutral-700 text-neutral-300 text-sm px-7 py-3 rounded-md hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"
            >
              privacy@velvetoud.com
            </a>
          </div>

          {/* Bottom Quick Legal Navigation */}
          <div className="pt-6 border-t border-neutral-800/80 flex flex-wrap justify-center gap-6 text-xs text-neutral-400">
            <Link
              to="/terms"
              className="hover:text-[#C6A15B] transition-colors"
            >
              Terms & Conditions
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
    </section>
  );
};

export default PolicyFooterCTA;