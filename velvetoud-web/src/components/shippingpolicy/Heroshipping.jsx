import React from "react";
import { motion } from "framer-motion";

const Heroshipping= () => {
  return (
    <section className="bg-[#0B0B0D] text-white py-16 sm:py-20 px-6 md:px-16 border-b border-[#C6A15B]/25 text-center overflow-x-hidden">
      <div className="max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: false }}
          className="text-xs uppercase tracking-[4px] text-[#C6A15B] mb-3"
        >
          Customer Support
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: false }}
          className="text-3xl sm:text-5xl font-serif uppercase tracking-[3px] text-white mb-4"
        >
          Shipping <span className="text-[#C6A15B] italic">Policy</span>
        </motion.h1>

        <div className="w-16 h-[2px] bg-[#C6A15B] mx-auto mb-4" />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: false }}
          className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed"
        >
          Transparent details on order dispatch, delivery timelines, and secure
          watch packaging.
        </motion.p>
      </div>
    </section>
  );
};

export default Heroshipping;