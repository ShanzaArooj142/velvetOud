import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {  FiPackage,  FiTruck,  FiCheckCircle, FiRefreshCw, FiArrowRight, FiAlertCircle,} from "react-icons/fi";
import { FadeIn, SlideDown, SlideUp, ZoomIn } from "../utility/Animation";

const MotionLink = motion.create(Link);

const ReturnGuide = () => {
  const steps = [
    {
      num: "1",
      title: "Request Return",
      desc: "Submit your return request within 7 days of delivery.",
      icon: <FiPackage size={24} />,
    },
    {
      num: "2",
      title: "Ship It Back",
      desc: "Send the watch via insured courier once approved.",
      icon: <FiTruck size={24} />,
    },
    {
      num: "3",
      title: "We Inspect",
      desc: "We’ll inspect the watch within 2–3 business days.",
      icon: <FiCheckCircle size={24} />,
    },
    {
      num: "4",
      title: "Get Refund",
      desc: "Refund or exchange completed within 5–7 business days after inspection.",
      icon: <FiRefreshCw size={24} />,
    },
  ];

  const policyRules = [
    "Return or exchange requests must be submitted within 7 days of delivery.",
    "Timepieces must be unworn, unscratched, and unresized with original box, tags, and papers.",
    "Damaged, defective, or incorrect items must be reported within 7 days of delivery with clear photos.",
    "Refunds take up to 10 business days total after we receive your return (2–3 days inspection + 5–7 days processing) via original payment method or bank transfer for COD orders.",
    "Exchanges are subject to stock availability; if out of stock, a refund or store credit option will be offered.",
  ];

  const exceptions = [
    "Watches showing wear, scratches, removed protective films, or resized links/straps cannot be returned.",
    "Returns missing the original presentation box, warranty card, or authenticity papers are ineligible.",
    "Courier pickup availability depends on city coverage; some locations may require drop-off or scheduled dispatch.",
    "Replacement shipping terms for exchanges depend on whether the issue is an error/defect or a preference change.",
  ];

  return (
    <section className="bg-[#0B0B0D] text-white py-12 px-6 md:px-16 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Top Heading */}
        <div  className="text-center mb-10"  >
          <motion.p 
            variants={SlideUp(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          
           className="text-[#C6A15B] text-xs uppercase tracking-[0.28em] mb-2">
            Simple Returns
          </motion.p>
          <motion.h2 
            variants={ZoomIn(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          
           className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-wide text-white mb-2">
            How It <span className="italic text-[#C6A15B]">Works</span>
          </motion.h2>
          <motion.p 
            variants={SlideDown(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          
           className="text-gray-400 text-sm">
            A clear, insured, and hassle-free process
          </motion.p>
        </div>

        {/* 4 Steps Row with Gold Hover Effect */}
        <div className="grid grid-cols-1 md:grid-cols-7 gap-5 items-start mb-9">
          {steps.map((step, index) => (
            <React.Fragment key={step.num}>
              <motion.div
                variants={FadeIn(0.2 + index * 0.15)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="group flex flex-col items-center text-center cursor-pointer"
              >
                <div className="w-14 h-14 rounded-full bg-[#121216] border border-[#C6A15B]/60 flex items-center justify-center text-[#C6A15B] mb-4 transition-all duration-300 group-hover:bg-[#C6A15B] group-hover:text-[#0B0B0D] group-hover:border-[#C6A15B] group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(198,161,91,0.4)]">
                  {step.icon}
                </div>
                <h3 className="font-serif text-lg font-normal text-white mb-1.5 whitespace-nowrap transition-colors duration-300 group-hover:text-[#C6A15B]">
                  {step.num}. {step.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-[215px]">
                  {step.desc}
                </p>
              </motion.div>

              {index < steps.length - 1 && (
                <div className="hidden md:flex justify-center items-center pt-5 text-[#C6A15B]/80">
                  <FiArrowRight size={20} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Pill-Shaped Gold CTA Button */}
        <div className="text-center mb-12">
          <MotionLink
            variants={ZoomIn(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            to="/contact"
            className="inline-block bg-[#C6A15B] text-[#0B0B0D] font-medium text-sm px-9 py-3.5 rounded-full hover:bg-[#d6b26d] transition duration-300"
          >
            Start a Return
          </MotionLink>
        </div>

        {/* Bottom Two Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Left Card: Our Return Policy */}
          <motion.div
            variants={FadeIn(0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-[#121216] border border-[#C6A15B]/30 rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full bg-[#C6A15B] text-[#0B0B0D] flex items-center justify-center font-bold text-sm shrink-0">
                ✓
              </div>
              <h3 className="font-serif text-2xl font-normal text-white">
                Our Return <span className="italic text-[#C6A15B]">Policy</span>
              </h3>
            </div>

            <ul className="space-y-3.5">
              {policyRules.map((rule, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-full bg-[#C6A15B]/15 border border-[#C6A15B]/60 text-[#C6A15B] flex items-center justify-center text-xs shrink-0 mt-0.5">
                    ✓
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Card: Conditions & Exceptions + Link to Full FAQ Page */}
          <motion.div
            variants={FadeIn(0.45)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-[#121216] border border-[#C6A15B]/30 rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-full bg-[#C6A15B] text-[#0B0B0D] flex items-center justify-center shrink-0">
                  <FiAlertCircle size={18} />
                </div>
                <h3 className="font-serif text-2xl font-normal text-white">
                  Conditions & <span className="italic text-[#C6A15B]">Exceptions</span>
                </h3>
              </div>

              <ul className="space-y-3.5 mb-6">
                {exceptions.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B] shrink-0 mt-2"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#C6A15B]/15 flex items-center justify-between text-xs sm:text-sm">
              <span className="text-gray-400">Have more questions?</span>
              <Link
                to="/faq"
                className="text-[#C6A15B] hover:underline font-medium"
              >
                Visit Full FAQs →
              </Link>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default ReturnGuide;