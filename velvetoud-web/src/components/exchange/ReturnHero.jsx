import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FadeIn, SlideDown, SlideLeft, SlideRight, SlideUp, ZoomIn } from "../utility/Animation";

const ReturnHero = () => {
  return (
    <section
      style={{
        backgroundImage: `url("https://i.pinimg.com/736x/fd/08/93/fd0893caa5d9168f29fdb7ce851af0b9.jpg")`,
      }}
      className="relative bg-cover bg-center bg-no-repeat text-white py-16 px-6 md:px-16"
    >
      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-[#0B0B0D]/80 pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

        {/* Left Column */}
        <div className="lg:col-span-7 border-l-2 border-[#C6A15B] pl-6 md:pl-10">
          <motion.p 
           variants={ZoomIn(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          
          
          className="text-[#C6A15B] text-xs uppercase tracking-[0.28em] mb-2">
            Returns & Exchanges
          </motion.p>

          <motion.h1
            variants={SlideRight(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
          
           className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-tight tracking-wide mb-7">
            <span className="block text-white">
              Returns Made <span className="italic text-[#C6A15B]">Simple</span>
            </span>
          </motion.h1>

          {/* Guarantee Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mb-8">

            <motion.div 
              variants={FadeIn(0.6)}
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true }}
            
             className="flex items-center gap-4 bg-[#121216]/90 border border-[#C6A15B]/30 rounded-xl p-4">
              <div className="w-10 h-10 rounded-lg border border-[#C6A15B]/50 flex items-center justify-center text-[#C6A15B] text-xs font-bold shrink-0">
                07
              </div>
              <div>
                <p className="text-white text-sm font-medium">7-Day</p>
                <p className="text-[#C6A15B] text-xs">Return Window</p>
              </div>
            </motion.div>

            <motion.div
              variants={FadeIn(0.6)}
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true }}
            
             className="flex items-center gap-4 bg-[#121216]/90 border border-[#C6A15B]/30 rounded-xl p-4">
              <div className="w-10 h-10 rounded-lg border border-[#C6A15B]/50 flex items-center justify-center text-[#C6A15B] text-sm shrink-0">
                ✓
              </div>
              <div>
                <p className="text-white text-sm font-medium">Insured</p>
                <p className="text-[#C6A15B] text-xs">Courier Returns</p>
              </div>
            </motion.div>

          </div>

          {/* CTA Button */}
          <motion.Link
           variants={ZoomIn(0.8)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            to="/contact"
            className="inline-block bg-[#C6A15B] text-[#0B0B0D] font-medium text-sm px-8 py-3.5 rounded-full hover:bg-[#d6b26d] transition duration-300 cursor-pointer"
          >
            Start a Return
          </motion.Link>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-5 flex justify-center overflow-hidden">
          <motion.div 
            variants={SlideLeft(0.10)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
           
           className="relative w-full max-w-[340px]">

            {/* Asymmetric Luxury Frame */}
            <div className="relative p-3 bg-gradient-to-br from-[#C6A15B]/30 via-[#171512] to-[#C6A15B]/10 rounded-tl-[65px] rounded-tr-[20px] rounded-br-[65px] rounded-bl-[20px] shadow-[0_15px_50px_rgba(198,161,91,0.15)]">

              {/* Inner Border */}
              <div className="absolute inset-1.5 rounded-tl-[55px] rounded-tr-[15px] rounded-br-[55px] rounded-bl-[15px] border border-[#C6A15B]/40 pointer-events-none"></div>

              {/* Top Label */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 bg-[#0B0B0D] border border-[#C6A15B]/60 px-5 py-1 rounded-full whitespace-nowrap">
                <span className="text-[#C6A15B] text-[9px] tracking-[0.3em] uppercase">
                  Insured Returns
                </span>
              </div>

              {/* Main Image */}
              <div className="relative overflow-hidden rounded-tl-[55px] rounded-tr-[15px] rounded-br-[55px] rounded-bl-[15px] border border-[#C6A15B]/30">
                <img
                  src="/exhnge1.png"
                  alt="Luxury watch on dark surface"
                  className="w-full h-[280px] sm:h-[320px] object-cover cursor-pointer hover:scale-105 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/50 via-transparent to-transparent pointer-events-none"></div>
              </div>

            </div>

            {/* Floating Second Watch Image */}
            <div className="absolute -right-5 bottom-8 z-30 w-[115px] h-[135px] p-1.5 bg-[#171512] border border-[#C6A15B] rounded-xl shadow-[0_10px_35px_rgba(0,0,0,0.7)] rotate-3 hover:rotate-0 transition duration-500 cursor-pointer">
              <div className="w-full h-full rounded-lg overflow-hidden border border-[#C6A15B]/30">
                <img
                  src="/return2.jpeg"
                  alt="Luxury watch detail"
                  className="w-full h-full object-cover cursor-pointer"
                />
              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default ReturnHero;