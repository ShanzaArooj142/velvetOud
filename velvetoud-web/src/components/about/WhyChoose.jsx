import React from "react";
import { motion } from "framer-motion";
import { FadeIn, SlideLeft, SlideRight, SlideUp, ZoomIn } from "../utility/Animation";

const WhyChoose = () => {
  const features = [
    {
      title: "Clear Specs & Fair Pricing",
      description:
        "Every listing includes straightforward details on movement, sizing, and materials so you know what to expect upfront.",
    },
    {
      title: "Balanced Proportions",
      description:
        "Easy-to-wear case sizes and comfortable straps selected for clean wrist presence without excess bulk.",
    },
    {
      title: "Men's & Women's Options",
      description:
        "Thoughtful silhouettes suited to daily office wear, casual routines, and formal occasions.",
    },
    {
      title: "Easy Sizing & Guidance",
      description:
        "Clear reference points to help you pick the right fit or gift style before placing your order.",
    },
  ];

  return (
    <section className="bg-[#0B0B0D] text-white py-20 px-6 md:px-16 border-t border-[#C6A15B]/20">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div 
         variants={ZoomIn(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
         className="text-center mb-14">
          <p className="text-[#C6A15B] uppercase tracking-[4px] text-xs md:text-sm mb-3">
            The VelvetOud Difference
          </p>

          <h2 className="text-4xl md:text-5xl font-serif mb-4">
            Why Choose{" "}
            <span className="text-[#C6A15B] italic">
              VelvetOud?
            </span>
          </h2>

          <p className="text-gray-300 text-sm md:text-base max-w-xl mx-auto leading-[1.7]">
            Practical details, honest listings, and dependable watches
            you can wear with confidence every day.
          </p>
        </motion.div>

        {/* 4 Simple Columns */}
        <motion.div 
         variants={SlideUp(0.6)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
        
         className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item) => (
            <div key={item.title} className="border-t border-[#C6A15B]/50 pt-5">
              <h3 className="text-xl font-serif text-white mb-3">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm leading-[1.7]">
                {item.description}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Bottom Quote */}
        <motion.div 
         variants={FadeIn(0.6)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          className="text-center mt-14">
          <p className="text-[#C6A15B] text-xl font-serif italic">
            “Built for Everyday Wear.”
          </p>
        </motion.div>

      </div>

    </section>
  );
};

export default WhyChoose;