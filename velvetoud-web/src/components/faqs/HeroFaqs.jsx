import React from "react";
import { motion } from "framer-motion";
import { SlideRight, SlideUp } from "../utility/Animation";

const bgImage =
  "https://media.istockphoto.com/id/1822889082/vector/luxury-background-curved-shapes-lines-lights-and-shadows.jpg?s=612x612&w=0&k=20&c=jfMsPDaJITe72HyX6w2qQP7yT8rNJQlL4tUEYpttMMI=";

const FaqHero = () => {
  return (
    <section
      style={{ backgroundImage: `url(${bgImage})` }}
      className="relative bg-cover bg-center bg-no-repeat bg-[#0B0B0D] text-white py-24 md:py-28 px-6 md:px-16 overflow-hidden overflow-x-hidden border-b border-white/10"
    >
      {/* Soft Dark Overlay */}
      <div className="absolute inset-0 bg-[#0B0B0D]/80"></div>

      {/* Minimal Centered Content */}
      <div className="relative max-w-3xl mx-auto text-center">
        <motion.div
          variants={SlideUp(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mb-4"
        >
          <span className="w-8 h-[1px] bg-[#C6A15B]"></span>
          <p className="text-[#C6A15B] uppercase tracking-[4px] text-xs">
            Help & Support
          </p>
          <span className="w-8 h-[1px] bg-[#C6A15B]"></span>
        </motion.div>

        <motion.h1
          variants={SlideRight(0.4)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-6xl font-serif leading-[1.12] mb-5"
        >
          Frequently Asked{" "}
          <span className="italic bg-gradient-to-r from-[#E5C687] via-[#C6A15B] to-[#9E7B3B] bg-clip-text text-transparent">
            Questions
          </span>
        </motion.h1>

        <motion.div
          variants={SlideUp(0.5)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="w-16 h-[1.5px] bg-[#C6A15B] mx-auto mb-6"
        ></motion.div>

        <motion.p
          variants={SlideUp(0.6)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-gray-300 text-sm md:text-base leading-[1.75] max-w-xl mx-auto"
        >
          Quick, clear answers about orders, delivery, warranty, and care for
          your VelvetOud timepiece.
        </motion.p>
      </div>
    </section>
  );
};

export default FaqHero;