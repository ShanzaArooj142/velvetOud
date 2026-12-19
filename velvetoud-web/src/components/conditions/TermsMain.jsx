import React, { useState } from "react";

const TermsMain = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const [activeCard, setActiveCard] = useState(null);

  const renderGuaranteeIcon = (type, isHighlighted) => {
    const iconClass = `w-4 h-4 transition-colors duration-300 ${
      isHighlighted ? "text-[#C6A15B]" : "text-neutral-300 group-hover:text-[#C6A15B]"
    }`;

    if (type === "medal") {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconClass}
        >
          <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
          <path d="M11 12 5.12 2.2" />
          <path d="m13 12 5.88-9.8" />
          <path d="M8 7h8" />
          <circle cx="12" cy="17" r="5" />
          <path d="M12 18v-2h-.5" />
        </svg>
      );
    }

    if (type === "shield") {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconClass}
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={iconClass}
      >
        <circle cx="12" cy="12" r="6" />
        <polyline points="12 10 12 12 13.5 13" />
        <path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" />
        <path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" />
      </svg>
    );
  };

  const quickHighlights = [
    {
      num: "01",
      title: "Authentic Craftsmanship",
      desc: "Every VelvetOud timepiece comes with a serialized certificate of authenticity.",
      iconType: "medal",
    },
    {
      num: "02",
      title: "Insured Global Delivery",
      desc: "All orders are shipped in tamper-proof packaging with full transit insurance.",
      iconType: "shield",
    },
    {
      num: "03",
      title: "2-Year Warranty",
      desc: "Covers movement defects and manufacturing craftsmanship from delivery date.",
      iconType: "watch",
    },
  ];

  const termsClauses = [
    {
      num: "01",
      title: "Acceptance of Terms & Eligibility",
      content:
        "By accessing the VelvetOud website or placing an order, you agree to be bound by these Terms & Conditions. You must be at least 18 years old or have parental consent to make a purchase. Our services are subject to strict regulatory compliance and global authenticity standards.",
    },
    {
      num: "02",
      title: "Orders, Pricing & Payment Security",
      content:
        "All prices are listed in the selected store currency and include applicable taxes unless stated otherwise. VelvetOud reserves the right to verify order details before dispatch to prevent unauthorized transactions.",
    },
    {
      num: "03",
      title: "Shipping, Customs & Delivery Timelines",
      content:
        "Orders are processed within 1–2 business days. International shipments may be subject to local customs duties, which remain the responsibility of the buyer unless prepaid at checkout.",
    },
    {
      num: "04",
      title: "Returns, Exchanges & 2-Year Warranty",
      content:
        "Unworn timepieces in original packaging with intact protective seals may be returned or exchanged within 14 days of delivery. Our 2-year international warranty covers internal movement defects.",
    },
    {
      num: "05",
      title: "Intellectual Property & Brand Rights",
      content:
        "All designs, watch dial artwork, logos, photography, and written content on this website are the exclusive property of VelvetOud and may not be copied or reproduced without written permission.",
    },
  ];

  const toggleClause = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleCardClick = (num) => {
    setActiveCard((prev) => (prev === num ? null : num));
  };

  return (
    <section className="bg-[#0B0B0D] text-neutral-200 py-14 px-5">
      <div className="max-w-5xl mx-auto">
        {/* TOP 3 GUARANTEE CARDS WITH HOVER & CLICK STATE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {quickHighlights.map((item) => {
            const isSelected = activeCard === item.num;

            return (
              <button
                key={item.num}
                type="button"
                onClick={() => handleCardClick(item.num)}
                className={`group text-left bg-[#111114] p-6 rounded-xl border transition-all duration-300 cursor-pointer transform hover:-translate-y-1 ${
                  isSelected
                    ? "border-[#C6A15B] -translate-y-1 shadow-[0_0_24px_rgba(198,161,91,0.16)] bg-[#151519]"
                    : "border-neutral-800/90 hover:border-[#C6A15B]/70 hover:shadow-[0_0_20px_rgba(198,161,91,0.1)]"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[#C6A15B] text-[11px] tracking-[0.2em] uppercase font-medium">
                    {item.num} • Guarantee
                  </span>
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 border ${
                      isSelected
                        ? "bg-[#C6A15B]/15 border-[#C6A15B] scale-105"
                        : "bg-[#18181C] border-neutral-700/80 group-hover:border-[#C6A15B]/60 group-hover:bg-[#C6A15B]/10 group-hover:scale-105"
                    }`}
                  >
                    {renderGuaranteeIcon(item.iconType, isSelected)}
                  </span>
                </div>

                <h3
                  className={`font-serif text-base mb-2 transition-colors duration-300 ${
                    isSelected
                      ? "text-[#C6A15B]"
                      : "text-white group-hover:text-[#C6A15B]"
                  }`}
                >
                  {item.title}
                </h3>

                <p className="text-neutral-400 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* CENTERED SECTION HEADER */}
        <div className="text-center mb-8">
          <h2 className="font-serif text-2xl md:text-3xl text-white tracking-wide">
            SERVICE{" "}
            <span className="text-[#C6A15B] italic font-normal">CLAUSES</span>
          </h2>
          <p className="text-neutral-400 text-xs md:text-sm mt-2">
            Click any section below to expand and read the full terms.
          </p>
        </div>

        {/* EXPANDABLE ACCORDION CLAUSES */}
        <div className="max-w-3xl mx-auto space-y-3.5">
          {termsClauses.map((clause, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={clause.num}
                className={`bg-[#111114] border rounded-xl transition-colors ${
                  isOpen ? "border-[#C6A15B]/60" : "border-neutral-800"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleClause(index)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[#C6A15B] font-serif text-sm">
                      {clause.num} /
                    </span>
                    <span className="text-white font-serif text-sm md:text-base">
                      {clause.title}
                    </span>
                  </div>
                  <span className="text-[#C6A15B] text-xl font-light leading-none">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-2 text-neutral-400 text-xs md:text-sm leading-relaxed border-t border-neutral-800/60">
                    {clause.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TermsMain;