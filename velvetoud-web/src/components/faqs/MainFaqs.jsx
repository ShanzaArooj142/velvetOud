import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FadeIn, SlideLeft, SlideRight, SlideUp, ZoomIn } from "../utility/Animation";

const faqData = [
  {
    id: 1,
    category: "Orders & Delivery",
    question: "How long does order processing and delivery take?",
    answer:
      "Every watch goes through a quick quality check before dispatch. Orders are usually packed within 24 hours and delivered within 2 to 4 business days depending on your city.",
  },
  {
    id: 2,
    category: "Orders & Delivery",
    question: "Can I track my order after it is dispatched?",
    answer:
      "Yes. Once your parcel leaves for delivery, we share your tracking details so you can follow its progress until it reaches your door.",
  },
  {
    id: 3,
    category: "Warranty & Care",
    question: "Do VelvetOud watches come with a warranty?",
    answer:
      "Yes, eligible watches include coverage against manufacturing defects in movement and craftsmanship. Normal wear, strap aging, or accidental impact is not covered.",
  },
  {
    id: 4,
    category: "Warranty & Care",
    question: "How should I care for my watch strap and dial?",
    answer:
      "Wipe the case and strap gently with a soft dry cloth, keep leather or suede straps away from excess moisture and perfume, and store the watch in its box when not in use.",
  },
  {
    id: 5,
    category: "Returns",
    question: "What if I receive a damaged item or need an exchange?",
    answer:
      "If your watch arrives damaged or isn't quite right, reach out within our return window with the watch unworn and in its original packaging so we can help with a replacement or return.",
  },
  {
    id: 6,
    category: "Orders & Delivery",
    question: "Are VelvetOud watches suitable for gifting?",
    answer:
      "Definitely. Clean dial styling and neat presentation make them a reliable choice for birthdays, anniversaries, graduations, and formal occasions.",
  },
];

const MainFaqs = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openId, setOpenId] = useState(1);

  const filteredFaqs = [];
  for (let i = 0; i < faqData.length; i++) {
    if (
      selectedCategory === "All" ||
      faqData[i].category === selectedCategory
    ) {
      filteredFaqs.push(faqData[i]);
    }
  }

  return (
    <section className="bg-[#0B0B0D] text-white py-16 px-6 md:px-16 overflow-x-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left Side */}
        <div>
          <motion.p
            variants={SlideRight(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="text-[#C6A15B] uppercase tracking-[4px] text-xs mb-3"
          >
            Client Support
          </motion.p>

          <motion.h2
            variants={SlideRight(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="text-3xl sm:text-4xl font-serif mb-4"
          >
            Common <span className="text-[#C6A15B] italic">Questions</span>
          </motion.h2>

          <motion.div
            variants={ZoomIn(0.5)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="w-14 h-[2px] bg-[#C6A15B] mb-5"
          ></motion.div>

          <motion.p
            variants={SlideUp(0.6)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="text-gray-400 text-sm leading-relaxed mb-7"
          >
            Filter by topic or browse our most asked questions about delivery,
            warranty protection, and watch care.
          </motion.p>

          {/* Simple Category Buttons */}
          <motion.div
            variants={SlideUp(0.7)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="flex flex-wrap gap-2 mb-8"
          >
            <button
              onClick={() => setSelectedCategory("All")}
              className={`px-4 py-2 rounded-full text-xs border cursor-pointer ${
                selectedCategory === "All"
                  ? "bg-[#C6A15B] text-black border-[#C6A15B] font-medium"
                  : "text-gray-300 border-white/20 hover:border-[#C6A15B]"
              }`}
            >
              All
            </button>

            <button
              onClick={() => setSelectedCategory("Orders & Delivery")}
              className={`px-4 py-2 rounded-full text-xs border cursor-pointer ${
                selectedCategory === "Orders & Delivery"
                  ? "bg-[#C6A15B] text-black border-[#C6A15B] font-medium"
                  : "text-gray-300 border-white/20 hover:border-[#C6A15B]"
              }`}
            >
              Orders & Delivery
            </button>

            <button
              onClick={() => setSelectedCategory("Warranty & Care")}
              className={`px-4 py-2 rounded-full text-xs border cursor-pointer ${
                selectedCategory === "Warranty & Care"
                  ? "bg-[#C6A15B] text-black border-[#C6A15B] font-medium"
                  : "text-gray-300 border-white/20 hover:border-[#C6A15B]"
              }`}
            >
              Warranty & Care
            </button>

            <button
              onClick={() => setSelectedCategory("Returns")}
              className={`px-4 py-2 rounded-full text-xs border cursor-pointer ${
                selectedCategory === "Returns"
                  ? "bg-[#C6A15B] text-black border-[#C6A15B] font-medium"
                  : "text-gray-300 border-white/20 hover:border-[#C6A15B]"
              }`}
            >
              Returns
            </button>
          </motion.div>

          {/* Contact Link */}
          <motion.div
            variants={ZoomIn(0.8)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="pt-6 border-t border-white/10"
          >
            <p className="text-gray-400 text-xs mb-3">
              Need personal help with an order?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-[#C6A15B] text-[#E5C687] px-6 py-2.5 rounded-full text-xs font-medium hover:bg-[#C6A15B] hover:text-black transition duration-300"
            >
              <span>Message Our Team</span>
              <span>→</span>
            </Link>
          </motion.div>
        </div>

        {/* Right Side - FAQ List */}
        <motion.div
          variants={SlideLeft(0.3)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="divide-y divide-white/10 border-t border-b border-white/10"
        >
          {filteredFaqs.map((item) => (
            <motion.div
              key={item.id}
              variants={FadeIn(0.2)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              className="py-5"
            >
              <button
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div>
                  <span className="text-[11px] uppercase tracking-[2px] text-[#C6A15B] block mb-1">
                    {item.category}
                  </span>
                  <h3 className="text-base md:text-lg font-medium text-white hover:text-[#C6A15B]">
                    {item.question}
                  </h3>
                </div>

                <span className="text-[#C6A15B] text-2xl">
                  {openId === item.id ? "−" : "+"}
                </span>
              </button>

              {openId === item.id && (
                <p className="text-gray-400 text-sm leading-relaxed pt-3">
                  {item.answer}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MainFaqs;