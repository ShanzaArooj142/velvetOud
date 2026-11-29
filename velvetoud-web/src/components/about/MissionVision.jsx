import React from "react";

const bgImage =
 " https://media.istockphoto.com/id/1822889082/vector/luxury-background-curved-shapes-lines-lights-and-shadows.jpg?s=612x612&w=0&k=20&c=jfMsPDaJITe72HyX6w2qQP7yT8rNJQlL4tUEYpttMMI=";

const MissionVision = () => {
  return (
    <section
      style={{ backgroundImage: `url(${bgImage})` }}
      className="relative bg-cover bg-center bg-no-repeat text-white py-20 px-6 md:px-16 border-t border-[#C6A15B]/20"
    >
      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-[#0B0B0D]/75"></div>

      <div className="relative max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-[#C6A15B] uppercase tracking-[4px] text-xs md:text-sm mb-3">
            What Drives VelvetOud
          </p>

          <h2 className="text-4xl md:text-5xl font-serif">
            Our{" "}
            <span className="italic bg-gradient-to-r from-[#E5C687] via-[#C6A15B] to-[#9E7B3B] bg-clip-text text-transparent">
              Purpose
            </span>
          </h2>
        </div>

        {/* Mission Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center pb-14 border-b border-[#C6A15B]/20">
          <div>
            <p className="text-[#C6A15B] text-xs uppercase tracking-[3px] mb-3">
              01 · Mission
            </p>
            <h3 className="text-3xl font-serif mb-4">
              Our Mission
            </h3>
            <p className="text-gray-300 leading-8">
              To offer elegant and stylish timepieces that bring quality,
              confidence and beauty to everyday moments. We aim to make every
              customer feel special with our collections.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#C6A15B]/30">
            <img
              src="/about4.jpeg"
              alt="Luxury Watch"
              className="w-full h-64 object-cover transition duration-300 hover:scale-105"
            />
          </div>
        </div>

        {/* Vision Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center pt-14">
          <div className="order-2 md:order-1 overflow-hidden rounded-xl border border-[#C6A15B]/30">
            <img
              src="/about5.jpeg"
              alt="Elegant Watch"
              className="w-full h-64 object-cover transition duration-300 hover:scale-105"
            />
          </div>

          <div className="order-1 md:order-2">
            <p className="text-[#C6A15B] text-xs uppercase tracking-[3px] mb-3">
              02 · Vision
            </p>
            <h3 className="text-3xl font-serif mb-4">
              Our Vision
            </h3>
            <p className="text-gray-300 leading-8">
              To become a trusted watch brand known for timeless designs,
              customer satisfaction and lasting elegance. We envision a brand
              that makes every moment meaningful.
            </p>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-14">
          <p className="text-[#C6A15B] text-xl md:text-2xl font-serif italic">
            Every Moment Matters
          </p>
        </div>

      </div>

    </section>
  );
};

export default MissionVision;