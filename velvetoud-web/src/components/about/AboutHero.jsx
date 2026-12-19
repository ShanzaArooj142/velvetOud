
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight, SlideUp, ZoomIn } from "../utility/Animation";

const bgImage =
  "https://img.magnific.com/premium-vector/black-background-with-luxurious-gold-effect-vector-illustration_41084-762.jpg?semt=ais_hybrid&w=740&q=80";

const AboutHero = () => {
  return (
    <section
      style={{ backgroundImage: `url(${bgImage})` }}
      className="relative bg-cover bg-center bg-no-repeat bg-[#0B0B0D] text-white px-6 md:px-16 py-20 overflow-hidden"
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#0B0B0D]/75"></div>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <motion.div
            variants={SlideUp(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="w-8 h-[1px] bg-[#C6A15B]"></span>

            <p className="text-[#C6A15B] uppercase tracking-[4px] text-xs md:text-sm">
              About VORA
            </p>
          </motion.div>

          <motion.h1
            variants={SlideRight(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-6xl md:text-7xl leading-[1.08] mb-6 font-serif"
          >
            Time Defines

            <span className="text-[#C6A15B] italic bg-gradient-to-r from-[#E5C687] via-[#C6A15B] to-[#9E7B3B] bg-clip-text text-transparent block mt-1 font-serif">
              Elegance
            </span>
          </motion.h1>

          <motion.p
            variants={SlideUp(0.6)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-gray-300 text-sm md:text-base leading-[1.7] max-w-md mb-8"
          >
            Clean dials, balanced proportions and dependable build, checked
            before every dispatch.
          </motion.p>

          <motion.div
            variants={ZoomIn(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Link
              to="/shop"
              className="inline-flex items-center gap-3 border border-[#C6A15B] bg-[#C6A15B]/15 text-[#E5C687] px-7 py-3 rounded-full text-sm font-medium hover:bg-[#C6A15B] hover:text-black transition duration-300"
            >
              <span>Explore Collection</span>
              <span>→</span>
            </Link>
          </motion.div>
        </div>

        {/* Right Side Image */}
        <div className="flex justify-center md:justify-end py-6">
          <motion.div
            variants={SlideLeft(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative w-full max-w-[400px] -rotate-3 hover:rotate-0 transition-transform duration-500"
          >
            <img
              src="/aboutimg1.jpeg"
              alt="VORA Watch"
              className="w-full h-[320px] md:h-[400px] object-cover rounded-xl border border-[#C6A15B]/70 shadow-[0_10px_35px_rgba(198,161,91,0.12)] transition-transform duration-500 hover:scale-[1.02]"
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default AboutHero;
