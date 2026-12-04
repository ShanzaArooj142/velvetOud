import React from "react";
import { motion } from "framer-motion";
import { FadeIn, SlideDown, SlideLeft, SlideRight, SlideUp, ZoomIn } from "../utility/Animation";

const bgImage =
  "https://img.magnific.com/free-vector/grey-hexagons-black-background_78370-2098.jpg?semt=ais_hybrid&w=740&q=80";

const OurCommitment = () => {
  const commitments = [
    {
      number: "01",
      title: "Verified Order Accuracy",
      description:
        "We match every order to its listed case size, dial details, and strap type before packing so there are no surprises on arrival.",
    },
    {
      number: "02",
      title: "Clear Warranty & Returns",
      description:
        "Every watch includes transparent warranty coverage and straightforward return or exchange rules with no hidden conditions.",
    },
    {
      number: "03",
      title: "Fast Issue Resolution",
      description:
        "If an item arrives damaged, defective, or incorrect, reach out to support for a prompt replacement or refund under our policy.",
    },
  ];

  return (
    <section
      style={{ backgroundImage: `url(${bgImage})` }}
      className="relative bg-cover bg-center bg-no-repeat bg-[#0B0B0D] text-white py-20 px-6 md:px-16 border-t border-[#C6A15B]/20 overflow-hidden"
    >
      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-[#0B0B0D]/80"></div>

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* Left Side Heading & Promise */}
        <div className="lg:col-span-5">
          <motion.p 
           variants={SlideDown(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
           className="text-[#C6A15B] uppercase tracking-[4px] text-xs md:text-sm mb-3">
            Our Promise To You
          </motion.p>

          <motion.h2 
            variants={SlideRight(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif leading-tight mb-5">
            Our{" "}
            <span className="text-[#C6A15B] italic block mt-1">
              Commitment
            </span>
          </motion.h2>

          <motion.p 
            variants={ZoomIn(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
           className="text-gray-300 text-sm md:text-base leading-[1.7] mb-8">
            At VelvetOud, trust comes from clear terms, careful
            packing, and standing behind every order we ship.
          </motion.p>

          <motion.div 
            variants={SlideRight(0.6)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
           className="border-l-2 border-[#C6A15B] pl-4">
            <p className="text-lg md:text-xl font-serif italic text-[#C6A15B]">
              “Straight Answers, Dependable Service.”
            </p>
            <p className="text-gray-500 text-xs mt-2 tracking-[4px]">
              VELVETOUD
            </p>
          </motion.div>
        </div>

        {/* Right Side Vertical Timeline */}
        <motion.div
          variants={SlideLeft(0.6)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        
         className="lg:col-span-7 relative pl-8 border-l border-[#C6A15B]/35 space-y-10">
          {commitments.map((item) => (
            <div key={item.number} className="relative">
              <span className="w-3 h-3 rounded-full bg-[#C6A15B] absolute -left-[38.5px] top-2"></span>

              <p className="text-xs tracking-[3px] text-[#C6A15B] mb-1">
                {item.number}
              </p>

              <h3 className="text-2xl font-serif text-white mb-2">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm md:text-base leading-[1.7]">
                {item.description}
              </p>
            </div>
          ))}
        </motion.div>

      </div>

    </section>
  );
};

export default OurCommitment;