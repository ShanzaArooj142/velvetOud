import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#0B0B0D] text-white border-t border-[#C6A15B]/40 mt-10">

      <div className="max-w-7xl mx-auto px-6 py-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand Section */}
          <div>
            <a href="/" className="group inline-flex items-center gap-3 mb-3">
              <div className="p-1.5 rounded-full border border-[#C6A15B]/50 bg-[#141417] shadow-[0_0_15px_rgba(198,161,91,0.18)] group-hover:border-[#C6A15B] transition">
                <img
                  src="/watchlogo.jpeg"
                  alt="VelvetOud"
                  className="h-14 w-14 rounded-full object-cover group-hover:scale-105 transition"
                />
              </div>

              <div>
                <h2 className="text-2xl text-[#C6A15B] font-serif tracking-wider">
                  VelvetOud
                </h2>
                <span className="text-[11px] uppercase tracking-[0.2em] text-gray-400">
                  Luxury Watches
                </span>
              </div>
            </a>

            <p className="text-gray-400 text-xs leading-6">
              Discover timeless elegance with our premium
              watch collection. Style, quality and luxury
              in every moment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#C6A15B] text-base font-medium mb-3">
              Quick Links
            </h3>

            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/" className="hover:text-[#C6A15B] transition">Home</a></li>
              <li><a href="/shop" className="hover:text-[#C6A15B] transition">Shop</a></li>
              <li><a href="/about" className="hover:text-[#C6A15B] transition">About Us</a></li>
              <li><a href="/reviews" className="hover:text-[#C6A15B] transition">Reviews</a></li>
              <li><a href="/contact" className="hover:text-[#C6A15B] transition">Contact</a></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-[#C6A15B] text-base font-medium mb-3">
              Customer Support
            </h3>

            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/faq" className="hover:text-[#C6A15B] transition">FAQs</a></li>
              <li><a href="/shipping" className="hover:text-[#C6A15B] transition">Shipping Policy</a></li>
              <li><a href="/returns" className="hover:text-[#C6A15B] transition">Return & Exchange</a></li>
              <li><a href="/privacy" className="hover:text-[#C6A15B] transition">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-[#C6A15B] transition">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-[#C6A15B] text-base font-medium mb-3">
              Stay Connected
            </h3>

            <p className="text-gray-400 text-xs mb-3 leading-5">
              Subscribe to receive updates about our latest
              collections and special offers.
            </p>

            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-[#171719] border border-[#C6A15B]/40
                px-3.5 py-2 text-sm rounded-md outline-none
                focus:border-[#C6A15B] text-white"
              />

              <button
                type="button"
                className="bg-[#C6A15B] text-black py-2 text-sm
                rounded-md font-medium hover:bg-[#d8b979] transition cursor-pointer">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar: Social + Copyright */}
        <div className="border-t border-[#C6A15B]/30 mt-6 pt-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-400">
          <p className="text-gray-500">
            © 2026 <span className="text-[#C6A15B]">VelvetOud</span>. Timeless Elegance.
          </p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-[#C6A15B] transition">Instagram</a>
            <a href="#" className="hover:text-[#C6A15B] transition">Facebook</a>
            <a href="#" className="hover:text-[#C6A15B] transition">Pinterest</a>
          </div>
        </div>

      </div>

    </footer>
  );
};

export default Footer;