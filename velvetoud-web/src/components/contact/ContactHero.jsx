import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FadeIn, SlideLeft, SlideRight, SlideUp, ZoomIn,SlideDown } from "../utility/Animation";

const bgImage =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTci9C7bIsY4Rzn8LyQJvrbZEiLFPlkAEkQV_blIC5m-w&s=10";

const ContactHero = () => {
  return (
    <section className="bg-[#0B0B0D] text-white px-6 md:px-16 py-16 overflow-hidden">
      
      {/* Rectangular Banner Box with Curved Edges */}
      <div
        style={{ backgroundImage: `url(${bgImage})` }}
        className="relative max-w-6xl mx-auto min-h-[55vh] flex items-center bg-cover bg-[position:85%_center] bg-no-repeat border border-[#C6A15B]/45 rounded-2xl p-8 sm:p-12 md:p-14 overflow-hidden"
      >
        {/* Left-to-right Gradient Overlay so Text Stays Clear */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/95 via-[#0B0B0D]/80 to-[#0B0B0D]/45"></div>

        {/* Hero Content */}
        <div className="relative max-w-xl">
          <motion.p
            variants={SlideUp(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
           
           className="text-[#C6A15B] uppercase tracking-[4px] text-xs md:text-sm mb-3">
            Customer Support
          </motion.p>

          <motion.h1
            variants={SlideRight(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
           
           className="text-4xl sm:text-5xl md:text-6xl font-serif leading-tight mb-4">
            Get in{" "}
            <span className="text-[#C6A15B] italic">Touch</span>
          </motion.h1>

          <motion.p 
            variants={SlideLeft(0.6)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          
           className="text-gray-200 text-sm md:text-base leading-[1.7] mb-8">
            Questions about watch sizing, order status, or returns? Reach out to
            our team and we will reply within one business day.
          </motion.p>

          <motion.div 
            variants={ZoomIn(0.8)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          
           className="flex flex-wrap items-center gap-4">
            <a
              href="#contact-form"
              className="inline-block bg-[#C6A15B] text-black px-7 py-3 rounded-full text-sm font-medium hover:bg-white transition duration-300"
            >
              Send a Message
            </a>

            <Link
              to="/faq"
              className="inline-block border border-[#C6A15B] bg-transparent text-[#E5C687] px-7 py-3 rounded-full text-sm font-medium hover:border-white hover:text-white transition duration-300"
            >
              Check Quick FAQs
            </Link>
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default ContactHero;