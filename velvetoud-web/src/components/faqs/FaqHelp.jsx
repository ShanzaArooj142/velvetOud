import React, { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn, SlideUp, ZoomIn } from "../utility/Animation";

const FaqHelp = () => {
  const [question, setQuestion] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    setSubmitted(true);
    setQuestion("");
  };

  return (
    <section className="bg-[#0B0B0D] text-white py-14 px-6 md:px-16 border-t border-white/10 overflow-x-hidden">
      <div className="max-w-3xl mx-auto text-center">
        <motion.p
          variants={SlideUp(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="text-[#C6A15B] uppercase tracking-[4px] text-xs mb-2"
        >
          Quick Assistance
        </motion.p>

        <motion.h2
          variants={SlideUp(0.3)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="text-2xl sm:text-3xl font-serif mb-3"
        >
          Didn’t Find <span className="text-[#C6A15B] italic">Your Answer?</span>
        </motion.h2>

        <motion.p
          variants={FadeIn(0.4)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="text-gray-400 text-sm mb-7 max-w-lg mx-auto"
        >
          Drop your question below and our team will get back to you with clear
          details.
        </motion.p>

        <motion.form
          variants={ZoomIn(0.4)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center gap-3 max-w-xl mx-auto"
        >
          <input
            type="text"
            value={question}
            onChange={(e) => {
              setQuestion(e.target.value);
              setSubmitted(false);
            }}
            placeholder="Ask about strap size, delivery, or warranty..."
            className="w-full flex-1 bg-transparent border border-white/20 focus:border-[#C6A15B] outline-none rounded-full px-5 py-3 text-sm text-white placeholder:text-gray-500"
          />

          <button
            type="submit"
            className="w-full sm:w-auto bg-[#C6A15B] text-black px-7 py-3 rounded-full text-sm font-medium hover:bg-white transition duration-300 cursor-pointer"
          >
            Ask Now
          </button>
        </motion.form>

        {submitted && (
          <p className="text-[#E5C687] text-xs sm:text-sm mt-4">
            Thank you! Your question has been noted.
          </p>
        )}
      </div>
    </section>
  );
};

export default FaqHelp;