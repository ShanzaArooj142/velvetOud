import React from "react";

const WhyChoose = () => {
  const features = [
    {
      number: "01",
      title: "Timeless Designs",
      description:
        "Discover elegant watches designed to match every style and every special moment.",
    },
    {
      number: "02",
      title: "Quality & Craftsmanship",
      description:
        "Every timepiece reflects attention to detail, thoughtful design and quality.",
    },
    {
      number: "03",
      title: "Styles for Everyone",
      description:
        "Explore beautiful collections of watches for both men and women.",
    },
    {
      number: "04",
      title: "Customer Satisfaction",
      description:
        "We aim to make every shopping experience special with care and trust.",
    },
  ];

  return (
    <section className="bg-[#0B0B0D] text-white py-20 px-6 md:px-16 border-t border-[#C6A15B]/20">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-[#C6A15B] uppercase tracking-[4px] text-xs md:text-sm mb-3">
            The VelvetOud Difference
          </p>

          <h2 className="text-4xl md:text-5xl font-serif mb-4">
            Why Choose{" "}
            <span className="text-[#C6A15B] italic">
              VelvetOud?
            </span>
          </h2>

          <p className="text-gray-300 text-sm md:text-base max-w-xl mx-auto leading-7">
            More than just a watch, it's a reflection of your style,
            personality and timeless elegance.
          </p>
        </div>

        {/* 4 Simple Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item) => (
            <div key={item.number} className="border-t border-[#C6A15B]/50 pt-5">
              <p className="text-xs tracking-[3px] text-[#C6A15B] mb-3">
                {item.number}
              </p>

              <h3 className="text-xl font-serif text-white mb-3">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm leading-7">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Quote */}
        <div className="text-center mt-14">
          <p className="text-[#C6A15B] text-xl font-serif italic">
            "Elegance in Every Second."
          </p>
        </div>

      </div>

    </section>
  );
};

export default WhyChoose;