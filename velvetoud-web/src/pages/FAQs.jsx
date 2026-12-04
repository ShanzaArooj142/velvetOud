import React, { useState } from "react";
import { Link } from "react-router-dom";

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const questions = [
    {
      question: "What styles of watches does VelvetOud carry?",
      answer:
        "We curate everyday dress, minimalist, and classic strap watches for both men and women—selected for clean dials, comfortable wrist fit, and reliable daily timekeeping.",
    },
    {
      question: "Are the watches checked before shipping?",
      answer:
        "Yes. Every timepiece goes through a pre-dispatch inspection for accurate timekeeping, clasp security, and clean dial/case finishing before it is packed.",
    },
    {
      question: "How do I know which case size will fit my wrist?",
      answer:
        "Each product listing mentions case diameter and strap details. Generally, 36mm–40mm suits slim to medium wrists, while 40mm–42mm gives a fuller presence. You can also message us for a quick fit recommendation.",
    },
    {
      question: "How long does delivery take?",
      answer:
        "Orders are dispatched within 24–48 hours after confirmation. Standard delivery typically takes 2–5 business days depending on your city, with tracking shared once shipped.",
    },
    {
      question: "What payment methods are available?",
      answer:
        "We support Cash on Delivery (COD) as well as standard online payment options shown at checkout.",
    },
    {
      question: "What is your return and exchange policy?",
      answer:
        "If a watch arrives damaged, defective, or different from what you ordered, contact us within 7 days of delivery in unused condition with original packaging for an exchange or refund. Full details are on our Returns page.",
    },
    {
      question: "Do your watches come with a warranty?",
      answer:
        "Yes, our watches include movement warranty coverage against manufacturing defects. Normal strap wear or accidental physical damage is not covered.",
    },
    {
      question: "How can I reach VelvetOud for order help?",
      answer:
        "You can reach our support team anytime through the Contact page with your order number, and we will get back to you promptly.",
    },
  ];

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#0B0B0D] text-white py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* Left Side Sticky Header & Support Note */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="text-[#C6A15B] uppercase tracking-[4px] text-xs md:text-sm mb-3">
            Need To Know
          </p>

          <h1 className="text-4xl md:text-5xl font-serif leading-tight mb-5">
            Frequently Asked{" "}
            <span className="text-[#C6A15B] italic block mt-1">
              Questions
            </span>
          </h1>

          <div className="w-16 h-[1px] bg-[#C6A15B] mb-6"></div>

          <p className="text-gray-300 text-sm md:text-base leading-[1.7] mb-8">
            Straightforward answers about our watches, pre-dispatch checks,
            delivery timelines, and returns.
          </p>

          <div className="border-l-2 border-[#C6A15B] pl-4">
            <p className="text-sm text-gray-300 leading-[1.7] mb-3">
              Still have a question about sizing or an active order?
            </p>
            <Link
              to="/contact"
              className="inline-block text-sm text-[#C6A15B] hover:text-white transition duration-300 underline underline-offset-4"
            >
              Contact Support →
            </Link>
          </div>
        </div>

        {/* Right Side Clean Borderless Accordion */}
        <div className="lg:col-span-7 divide-y divide-[#C6A15B]/25 border-t border-b border-[#C6A15B]/25">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="py-5">
                <button
                  onClick={() => toggleQuestion(index)}
                  className="w-full flex justify-between items-center text-left gap-6 cursor-pointer group"
                >
                  <span
                    className={`text-lg md:text-xl font-serif transition duration-300 ${
                      isOpen
                        ? "text-[#C6A15B]"
                        : "text-white group-hover:text-[#C6A15B]"
                    }`}
                  >
                    {item.question}
                  </span>

                  <span className="text-[#C6A15B] text-2xl font-light shrink-0">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-3 pr-8 text-gray-400 text-sm md:text-base leading-[1.7]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQs;