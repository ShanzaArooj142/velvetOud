import React from "react";
import { motion } from "framer-motion";
import { FiShield, FiLock } from "react-icons/fi";
import { FadeIn, SlideUp } from "../utility/Animation";

function PrivacyHero() {
  return (
    <section
      style={{
        backgroundImage: `url("https://images.pexels.com/photos/11607481/pexels-photo-11607481.jpeg?auto=compress&w=1260&h=750&dpr=1")`,
      }}
      className="relative bg-cover bg-center bg-no-repeat text-white py-20 px-5 text-center border-b border-[#C6A15B]/70 overflow-hidden"
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#0B0B0D]/65 pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Top Label */}
        <motion.p
          variants={FadeIn(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-[#C6A15B] text-[10px] tracking-[0.4em] uppercase mb-3"
        >
          Legal &amp; Data Protection
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          variants={SlideUp(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wide"
        >
          Privacy <span className="text-[#C6A15B] italic">Policy</span>
        </motion.h1>

        {/* Gold Divider */}
        <motion.div
          variants={FadeIn(0.3)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="w-14 h-[2px] bg-[#C6A15B] mx-auto mt-4 mb-5"
        ></motion.div>

        {/* Description */}
        <motion.p
          variants={SlideUp(0.4)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-gray-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed mb-7"
        >
          Your trust matters to us. Learn how we collect, safeguard, and use your
          personal and order information with complete transparency.
        </motion.p>

        {/* Minimal Trust Badges */}
        <motion.div
          variants={FadeIn(0.5)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-3 text-xs text-gray-300"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#121216]/90 border border-[#C6A15B]/40">
            <FiLock className="text-[#C6A15B]" /> Encrypted Checkout
          </span>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#121216]/90 border border-[#C6A15B]/40">
            <FiShield className="text-[#C6A15B]" /> Zero Third-Party Data Sale
          </span>
        </motion.div>
      </div>
    </section>
  );
}

export default PrivacyHero;