import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMail, FiPhone, FiClock, FiMapPin } from "react-icons/fi";
import { motion } from "framer-motion";
import { FadeIn, SlideLeft, SlideRight, SlideUp, ZoomIn,SlideDown } from "../utility/Animation";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill in your name, email, and message.");
      return;
    }

    // Replace this block with Formspree / EmailJS / your backend API when ready
    try {
      setSubmitted(true);
      setName("");
      setEmail("");
      setTopic("");
      setMessage("");
    } catch {
      setErrorMsg("Could not send your message right now. Please try again.");
    }
  };

  return (
    <section
      id="contact-form"
      className="bg-[#0B0B0D] text-white py-16 md:py-20 px-6 md:px-16 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top Heading */}
        <div className="max-w-2xl mb-12 md:mb-14">
          <p className="text-[#C6A15B] uppercase tracking-[4px] text-xs md:text-sm mb-3">
            Direct Support
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-4">
            Contact <span className="text-[#C6A15B] italic">VelvetOud</span>
          </h2>

          <p className="text-gray-200 text-sm md:text-base leading-[1.7]">
            Have a question about wrist sizing, an active order, or returns?
            Send us a message and we will reply within one business day.
          </p>
        </div>

        {/* Main 2-Column Layout (Stacks cleanly on mobile: Left Info first, Right Form second) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-8 border-t border-[#C6A15B]/25 pt-8">
            <div className="flex items-start gap-4">
              <FiMail className="text-[#C6A15B] text-xl mt-1 shrink-0" />
              <div>
                <h3 className="font-serif text-lg text-white mb-1">
                  Email Support
                </h3>
                <p className="text-gray-300 text-sm">support@velvetoud.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FiPhone className="text-[#C6A15B] text-xl mt-1 shrink-0" />
              <div>
                <h3 className="font-serif text-lg text-white mb-1">
                  Phone &amp; WhatsApp
                </h3>
                <p className="text-gray-300 text-sm">
                  +92 300 0000000{" "}
                  <span className="text-gray-400">(Replace with active number)</span>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FiClock className="text-[#C6A15B] text-xl mt-1 shrink-0" />
              <div>
                <h3 className="font-serif text-lg text-white mb-1">
                  Support Hours
                </h3>
                <p className="text-gray-300 text-sm">
                  Monday – Saturday, 10:00 AM – 8:00 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FiMapPin className="text-[#C6A15B] text-xl mt-1 shrink-0" />
              <div>
                <h3 className="font-serif text-lg text-white mb-1">
                  Dispatch &amp; Office
                </h3>
                <p className="text-gray-300 text-sm">
                  VelvetOud Online Store — Sargodha &amp; Nationwide Delivery
                </p>
              </div>
            </div>

            {/* Quick Links Box */}
            <div className="border-l-2 border-[#C6A15B] pl-4 pt-1">
              <p className="text-sm text-gray-200 leading-[1.7] mb-2">
                Looking for instant answers on shipping or exchanges?
              </p>
              <div className="flex gap-5 text-sm">
                <Link
                  to="/faq"
                  className="text-[#C6A15B] underline underline-offset-4 hover:text-white transition"
                >
                  Read FAQs
                </Link>
                <Link
                  to="/returns"
                  className="text-[#C6A15B] underline underline-offset-4 hover:text-white transition"
                >
                  Return Policy
                </Link>
              </div>
            </div>
          </div>

          {/* Right Side: Clean Contact Form */}
          <div className="lg:col-span-7 border-t border-[#C6A15B]/25 pt-8">
            {submitted && (
              <div
                role="status"
                className="mb-6 border-l-2 border-[#C6A15B] bg-[#C6A15B]/10 px-4 py-3 text-sm text-[#E5C687]"
              >
                Thanks, we&apos;ll reply within one business day.
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="mb-6 border-l-2 border-red-400 bg-red-500/10 px-4 py-3 text-sm text-red-200"
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs uppercase tracking-[2px] text-gray-300 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full bg-transparent border-b border-[#C6A15B]/40 py-2.5 text-sm text-white placeholder:text-white/55 focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs uppercase tracking-[2px] text-gray-300 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-transparent border-b border-[#C6A15B]/40 py-2.5 text-sm text-white placeholder:text-white/55 focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs uppercase tracking-[2px] text-gray-300 mb-2"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className={`w-full bg-[#0B0B0D] border-b border-[#C6A15B]/40 py-2.5 px-0 text-sm focus:outline-none focus:border-[#C6A15B] ${
                    topic ? "text-white" : "text-white/55"
                  }`}
                >
                  <option value="" disabled className="bg-[#0B0B0D] text-white/60">
                    Select a topic
                  </option>
                  <option value="Sizing help" className="bg-[#0B0B0D] text-white">
                    Sizing help
                  </option>
                  <option value="Order status" className="bg-[#0B0B0D] text-white">
                    Order status
                  </option>
                  <option value="Returns & warranty" className="bg-[#0B0B0D] text-white">
                    Returns &amp; warranty
                  </option>
                  <option value="Other" className="bg-[#0B0B0D] text-white">
                    Other
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs uppercase tracking-[2px] text-gray-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message or include your order number..."
                  className="w-full bg-transparent border-b border-[#C6A15B]/40 py-2.5 text-sm text-white placeholder:text-white/55 focus:outline-none focus:border-[#C6A15B] resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-[#C6A15B] text-black px-8 py-3 rounded-full text-sm font-medium hover:bg-white transition duration-300 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;