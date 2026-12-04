
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FadeIn,
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
  ZoomIn
} from "../utility/Animation";

const MotionLink = motion(Link);

const ExploreCollectionCta = () => {
  return (
    <section className="bg-[#0B0B0D] text-white py-20 px-6 md:px-16 border-t border-[#C6A15B]/20 overflow-hidden">

      <div className="max-w-4xl mx-auto text-center overflow-hidden">

        <motion.p
          variants={SlideDown(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-[#C6A15B] uppercase tracking-[4px] text-xs md:text-sm mb-3"
        >
          Ready When You Are
        </motion.p>

        <motion.h2
          variants={ZoomIn(0.4)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif mb-4"
        >
          Explore the{" "}
          <span className="text-[#C6A15B] italic">
            Collection
          </span>
        </motion.h2>

        <motion.p
          variants={SlideUp(0.6)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-gray-300 text-sm md:text-base max-w-xl mx-auto leading-[1.7] mb-8"
        >
          Browse current pieces, check sizing and case details, and find a
          watch that fits your daily routine.
        </motion.p>

        <MotionLink
          variants={ZoomIn(0.8)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          to="/shop"
          className="inline-block bg-[#C6A15B] text-black px-8 py-3 rounded-full font-medium hover:bg-white transition duration-300"
        >
          Shop Watches
        </MotionLink>

      </div>

    </section>
  );
};

export default ExploreCollectionCta;
