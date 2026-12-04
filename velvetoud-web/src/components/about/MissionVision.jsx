import React from "react";
import { motion } from "framer-motion";
import { FadeIn, SlideLeft, SlideRight, SlideUp, ZoomIn } from "../utility/Animation";

const bgImage =
  "https://img.magnific.com/premium-vector/print_42098-3425.jpg?semt=ais_hybrid&w=740&q=80";

const MissionVision = () => {
  return (
    <section
      style={{ backgroundImage: `url(${bgImage})` }}
      className="relative bg-cover bg-center bg-no-repeat text-white py-20 px-6 md:px-16 border-t overflow-hidden border-[#C6A15B]/20"
    >
      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-[#0B0B0D]/75"></div>

      <div className="relative max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div 
          variants={ZoomIn(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        
         className="text-center mb-16">
          <p className="text-[#C6A15B] uppercase tracking-[4px] text-xs md:text-sm mb-3">
            What Drives VelvetOud
          </p>

          <h2 className="text-4xl md:text-5xl font-serif">
            Our{" "}
            <span className="italic bg-gradient-to-r from-[#E5C687] via-[#C6A15B] to-[#9E7B3B] bg-clip-text text-transparent">
              Purpose
            </span>
          </h2>
        </motion.div>

        {/* Mission Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center pb-14 border-b border-[#C6A15B]/20 overflow-hidden">
          <motion.div 
            variants={SlideRight(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
           >
            <h3 className="text-3xl font-serif mb-4">
              Our Mission
            </h3>
            <p className="text-gray-300 leading-[1.7]">
              To curate watches with clear specifications, honest pricing,
              and dependable build quality so buyers know exactly what they
              are getting before they order. We focus on secure packaging
              and straightforward support from checkout to delivery.
            </p>
          </motion.div>

          <motion.div 
            variants={SlideLeft(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
           
           className="overflow-hidden rounded-xl border border-[#C6A15B]/30">
            <img
              src="/img8.jpeg"
              alt="Watch on wrist"
              className="w-full h-64 object-cover transition duration-300 hover:scale-105"
            />
          </motion.div>
        </div>

        {/* Vision Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center pt-14">
          <motion.div 
           variants={SlideRight(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
          
           className="order-2 md:order-1 overflow-hidden rounded-xl border border-[#C6A15B]/30">
            <img
              src="/img9.jpeg"
              alt="Classic timepiece display"
              className="w-full h-64 object-cover transition duration-300 hover:scale-105"
            />
          </motion.div>

          <motion.div 
           variants={SlideLeft(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          
           className="order-1 md:order-2">
            <h3 className="text-3xl font-serif mb-4">
              Our Vision
            </h3>
            <p className="text-gray-300 leading-[1.7]">
              To build lasting trust as an online watch destination where
              repeat buyers return for consistent accuracy, transparent
              policies, and classic designs that stay relevant well beyond
              passing trends.
            </p>
          </motion.div>
        </div>

        {/* Bottom Text */}
        <motion.div 
           variants={ZoomIn(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
         className="text-center mt-14">
          <p className="text-[#C6A15B] text-xl md:text-2xl font-serif italic">
            “Built to Last Beyond the Moment”
          </p>
        </motion.div>

      </div>

    </section>
  );
};

export default MissionVision;