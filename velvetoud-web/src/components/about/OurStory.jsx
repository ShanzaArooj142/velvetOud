
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FadeIn, SlideLeft, SlideRight, SlideUp, ZoomIn } from "../utility/Animation";

const OurStory = () => {
  return (
    <section className="bg-[#0B0B0D] text-white py-20 px-6 overflow-hidden">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side Images */}
        <div className="grid grid-cols-2 gap-4">

          <motion.div
            variants={ZoomIn(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="mt-10"
          >
            <Link
              to="/shop"
              className="group block cursor-pointer overflow-hidden rounded-xl"
            >
              <img
                src="/about2.jpeg"
                alt="Men's Watch"
                className="w-full h-[320px] object-cover rounded-xl transition duration-300 group-hover:scale-105"
              />
            </Link>
          </motion.div>

          <motion.div
            variants={ZoomIn(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
          >
            <Link
              to="/shop"
              className="group block cursor-pointer overflow-hidden rounded-xl"
            >
              <img
                src="/about3.jpeg"
                alt="Women's Watch"
                className="w-full h-[320px] object-cover rounded-xl transition duration-300 group-hover:scale-105"
              />
            </Link>
          </motion.div>

        </div>

        {/* Right Side Content */}
        <div>

          <motion.p
            variants={SlideRight(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="text-[#C6A15B] tracking-[4px] text-sm mb-4"
          >
            THE STORY BEHIND OUR BRAND
          </motion.p>

          <motion.h2
            variants={SlideRight(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="text-4xl md:text-5xl font-serif mb-6"
          >
            Our <span className="text-[#C6A15B] italic">Story</span>
          </motion.h2>

          <motion.div
            variants={ZoomIn(0.6)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="w-20 h-[2px] bg-[#C6A15B] mb-6"
          ></motion.div>

          <motion.h3
            variants={SlideRight(0.8)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="text-2xl font-serif italic text-[#C6A15B] mb-5"
          >
            “Every Second Tells a Story”
          </motion.h3>

          <motion.p
            variants={SlideRight(0.10)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="text-gray-400 leading-[1.7] mb-5"
          >
            VelvetOud started with a simple idea: a good watch
            should fit naturally into daily life without feeling
            overdone. We focus on clean dials, balanced proportions,
            and comfortable straps that sit right on the wrist.
          </motion.p>

          <motion.p
            variants={SlideRight(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="text-gray-400 leading-[1.7] mb-8"
          >
            Each piece in our catalog is selected from trusted
            suppliers and checked before dispatch so what arrives
            at your door feels dependable, whether you wear it to
            work, formal evenings, or give it as a gift.
          </motion.p>

          <motion.div
            variants={ZoomIn(0.8)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
          >
            <Link
              to="/shop"
              className="inline-block bg-[#C6A15B] text-black
              px-8 py-3 rounded-full font-medium
              hover:bg-white transition duration-300"
            >
              Discover Our Collection
            </Link>
          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default OurStory;