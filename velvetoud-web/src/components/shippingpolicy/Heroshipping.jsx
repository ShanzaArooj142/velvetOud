import React from "react";
import { motion } from "framer-motion";
import { FadeIn, SlideUp } from "../utility/Animation";

const ShippingPolicy = () => {
  return (
    <section
      style={{
        backgroundImage: `url("https://i.pinimg.com/736x/d6/45/38/d6453804ff4c563885e57b459d6e6e87.jpg")`,
      }}
      className="relative bg-cover bg-center bg-no-repeat text-white py-20 px-5 text-center border-b border-[#C6A15B]/70 overflow-hidden"
    >
      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-[#0B0B0D]/80 pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.p
          variants={FadeIn(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-[#C6A15B] text-[10px] tracking-[0.4em] uppercase mb-3"
        >
          Customer Support
        </motion.p>

        <motion.h1
          variants={SlideUp(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wide"
        >
          Shipping <span className="text-[#C6A15B] italic">Policy</span>
        </motion.h1>

        <motion.div
          variants={FadeIn(0.3)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="w-14 h-[2px] bg-[#C6A15B] mx-auto mt-4 mb-5"
        ></motion.div>

        <motion.p
          variants={SlideUp(0.4)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-gray-300 text-sm md:text-base max-w-lg mx-auto leading-relaxed"
        >
          Transparent details on order dispatch, delivery timelines, and secure watch packaging.
        </motion.p>
      </div>
    </section>
  );
};

export default ShippingPolicy;