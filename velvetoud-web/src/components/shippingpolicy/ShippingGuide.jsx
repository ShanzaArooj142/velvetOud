import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FadeIn, SlideLeft, SlideRight, SlideUp, ZoomIn } from "../utility/Animation";

const ShippingGuide = () => {
  const shippingSteps = [
    {
      number: "01",
      title: "Order Dispatch",
      description:
        "All timepiece orders are processed and dispatched within 24 to 48 hours, subject to secure payment verification.",
    },
    {
      number: "02",
      title: "Delivery Window",
      description:
        "Express insured courier delivery takes 2–5 business days globally. Signature is required upon arrival.",
    },
    {
      number: "03",
      title: "Safe Packaging & Tracking",
      description:
        "Every watch is shipped in our signature secure box, fully insured, with real-time tracking shared via email.",
    },
  ];

  return (
    <main className="bg-[#0B0B0D] min-h-screen text-white py-20 px-6 md:px-16 overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Heading & Support Button */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <motion.p 
           variants={SlideUp(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          
          
          className="text-[#C6A15B] text-xs uppercase tracking-[3px] mb-4">
            Customer Support
          </motion.p>

          <motion.h1
            variants={SlideRight(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
           className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-6">
            Shipping <br /> Policy
          </motion.h1>

          <motion.p  
            variants={SlideRight(0.6)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          
           className="text-gray-400 text-sm md:text-base leading-relaxed mb-8 max-w-sm">
            Your watch is a masterpiece, which is why we ensure its journey to
            you is nothing short of exceptional.
          </motion.p>

          <motion.Link

            variants={ZoomIn(0.8)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            to="/contact"
            className="inline-flex items-center gap-2 border border-[#C6A15B] text-[#C6A15B] text-sm px-6 py-3 rounded-lg hover:bg-[#C6A15B] hover:text-[#0B0B0D] transition duration-300"
          >
            Contact Support <span>↗</span>
          </motion.Link>
        </div>

        {/* Right Column: 3 Gold-Accented Cards */}
        <div className="lg:col-span-7 space-y-6">
          {shippingSteps.map((step, index) => (
            <motion.div
              key={step.number}
              variants={SlideLeft(0.2 + index * 0.2)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              className="relative bg-[#121216] border border-[#C6A15B]/30 rounded-xl p-8 pt-12 hover:border-[#C6A15B] transition duration-300"
            >
              {/* Gold Number Ribbon */}
              <div className="absolute top-0 left-8 bg-[#C6A15B] text-[#0B0B0D] text-xs font-bold px-3 py-2 rounded-b-md">
                {step.number}
              </div>

              <h2 className="font-serif text-2xl text-[#C6A15B] mb-3">
                {step.title}
              </h2>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </main>
  );
};

export default ShippingGuide;