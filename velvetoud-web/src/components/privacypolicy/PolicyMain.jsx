import React, { useState } from "react";

const PolicyMain = () => {
  const [activeSection, setActiveSection] = useState("overview");

  const navItems = [
    { id: "overview", label: "01 / Overview & Scope" },
    { id: "collect", label: "02 / Information We Collect" },
    { id: "usage", label: "03 / How We Use Your Data" },
    { id: "security", label: "04 / Security & Encryption" },
    { id: "rights", label: "05 / Cookies & Your Rights" },
  ];

  const collectedData = [
    {
      title: "Personal Identity",
      desc: "Full name, email address, phone number, billing and shipping address.",
    },
    {
      title: "Order & Transaction",
      desc: "Purchase history, encrypted payment details, and warranty registration.",
    },
    {
      title: "Technical Data",
      desc: "IP address, browser type, device info, and basic cookie preferences.",
    },
  ];

  const usagePoints = [
    "Order fulfillment, safe packaging, and insured delivery.",
    "Warranty validation, service history, and authenticity certificates.",
    "Secure customer support and order status updates.",
  ];

  return (
    <section className="bg-[#0B0B0D] text-neutral-200 font-sans border-t border-neutral-800/80">
      <div className="max-w-6xl mx-auto px-5 py-16 flex flex-col md:flex-row gap-12 items-start">
        {/* LEFT SIDEBAR (Table of Contents) */}
        <aside className="w-full md:w-64 md:sticky md:top-8 bg-[#111114] border border-neutral-800/80 p-6 rounded-lg">
          <h3 className="text-xs text-[#C6A15B] tracking-widest uppercase font-semibold mb-4">
            Table of Contents
          </h3>
          <ul className="space-y-3">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`block text-sm transition-all duration-200 ${
                    activeSection === item.id
                      ? "text-[#C6A15B] pl-1.5 font-medium"
                      : "text-neutral-400 hover:text-[#C6A15B] hover:pl-1"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-4 border-t border-neutral-800 text-xs text-neutral-500 space-y-1">
            <p>Last updated: December 2026</p>
            <p>Version 2.4</p>
          </div>
        </aside>

        {/* RIGHT POLICY CONTENT */}
        <div className="flex-1 space-y-14">
          {/* Section 01 */}
          <div id="overview" className="scroll-mt-8">
            <h2 className="font-serif text-xl text-white tracking-wide mb-4">
              <span className="text-[#C6A15B]">01 /</span> OVERVIEW & SCOPE
            </h2>
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed mb-5">
              This Privacy Policy explains how we collect, use, protect, and
              disclose your personal information when you visit our website or
              make a purchase.
            </p>
            <div className="bg-[#131316] border-l-2 border-[#C6A15B] p-4 rounded-r text-sm text-neutral-300">
              <strong className="text-white">Key Principle:</strong> Your data
              belongs to you. We never sell, rent, or trade customer information
              with third parties for marketing purposes.
            </div>
          </div>

          {/* Section 02 */}
          <div id="collect" className="scroll-mt-8">
            <h2 className="font-serif text-xl text-white tracking-wide mb-4">
              <span className="text-[#C6A15B]">02 /</span> INFORMATION WE COLLECT
            </h2>
            <p className="text-neutral-400 text-sm md:text-base mb-5">
              We collect only the information necessary to fulfill your orders
              and enhance your experience.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {collectedData.map((card, index) => (
                <div
                  key={index}
                  className="bg-[#111114] border border-neutral-800 hover:border-[#C6A15B] transition-colors p-5 rounded-lg"
                >
                  <h4 className="text-white font-medium text-sm mb-2">
                    {card.title}
                  </h4>
                  <p className="text-neutral-400 text-xs leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 03 */}
          <div id="usage" className="scroll-mt-8">
            <h2 className="font-serif text-xl text-white tracking-wide mb-4">
              <span className="text-[#C6A15B]">03 /</span> HOW WE USE YOUR DATA
            </h2>
            <ul className="space-y-3">
              {usagePoints.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm md:text-base text-neutral-300"
                >
                  <span className="text-[#C6A15B] font-bold">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 04 */}
          <div id="security" className="scroll-mt-8">
            <h2 className="font-serif text-xl text-white tracking-wide mb-4">
              <span className="text-[#C6A15B]">04 /</span> SECURITY & ENCRYPTION
            </h2>
            <div className="bg-[#111114] border border-neutral-800 p-6 rounded-lg">
              <h4 className="text-[#C6A15B] font-medium text-base mb-2">
                256-Bit SSL Encryption & Secure Vaults
              </h4>
              <p className="text-neutral-400 text-sm leading-relaxed">
                All transactions and personal records are transmitted via
                encrypted channels and stored on protected servers following
                strict international data standards.
              </p>
            </div>
          </div>

          {/* Section 05 */}
          <div id="rights" className="scroll-mt-8">
            <h2 className="font-serif text-xl text-white tracking-wide mb-4">
              <span className="text-[#C6A15B]">05 /</span> COOKIES & YOUR RIGHTS
            </h2>
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
              You can request a copy of your personal data, update your details,
              or ask for complete account deletion at any time.
            </p>
          </div>

          {/* Bottom Contact Bar */}
          <div className="bg-[#131316] border border-neutral-800 p-5 rounded-lg text-center text-sm text-neutral-400">
            Have questions? Contact our Privacy Team at{" "}
            <span className="text-[#C6A15B] font-medium">
              privacy@velvetoud.com
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolicyMain;