import React, { useState } from "react";

const WATCH_IMG =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtXrVT1BYCLpXTqqmpySozbbQEvuVzjSnpxWug1hTB5kVWU_a6r0gSlfw&s=10";

const slides = [
  [
    {
      name: "Daniyal Siddiqui",
      city: "Lahore",
      date: "Nov 18, 2026",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
      text: "The weight and balance on the wrist feel genuinely bespoke. Gold markers catch soft evening light nicely.",
    },
    {
      name: "Hina Mansoor",
      city: "Islamabad",
      date: "Oct 29, 2026",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
      text: "From the box to the bezel finish, every detail feels calm and deliberate. Great for formal evenings.",
    },
    {
      name: "Tariq Mehmood",
      city: "Karachi",
      date: "Sep 14, 2026",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
      text: "Clean dial proportions and comfortable strap. Brings quiet elegance to everyday wear.",
    },
  ],
  [
    {
      name: "Ayesha Farooq",
      city: "Dubai",
      date: "Aug 22, 2026",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=160&q=80",
      text: "Arrived safely and looks even richer in person. The dark dial with gold detail stands out cleanly.",
    },
    {
      name: "Bilal Qureshi",
      city: "Sargodha",
      date: "Jul 19, 2026",
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
      text: "No clutter at all—sharp contrast, solid clasp, and dependable timekeeping every day.",
    },
    {
      name: "Zoya Kamran",
      city: "London",
      date: "Jun 05, 2026",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
      text: "Got it as a special gift and loved the build quality. Black and gold feels timeless.",
    },
  ],
];

const featuredList = [
  {
    quote:
      "A rare piece that balances bold presence with quiet refinement. It sits smoothly under a cuff and feels genuinely well-crafted.",
    author: "Kamran Nadeem",
    watch: "VelvetOud Sovereign Gold Edition",
  },
  {
    quote:
      "Ordering and unboxing felt effortless. The matte black finish paired with warm gold accents looks refined in every setting.",
    author: "Nadia Raza",
    watch: "VelvetOud Obsidian Reserve",
  },
];

const ReviewsMain = () => {
  const [page, setPage] = useState(0);
  const [brokenImgs, setBrokenImgs] = useState({});

  const cards = slides[page];
  const featured = featuredList[page % featuredList.length];

  const prevPage = () => {
    setPage((p) => (p === 0 ? slides.length - 1 : p - 1));
  };

  const nextPage = () => {
    setPage((p) => (p === slides.length - 1 ? 0 : p + 1));
  };

  return (
    <section className="bg-[#0B0B0D] text-neutral-200 pt-8 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-[#C6A15B] text-xs tracking-[0.25em] uppercase mb-2.5">
            REAL STORIES • REAL EXPERIENCES
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-white">
            WORDS THAT DEFINE{" "}
            <span className="text-[#C6A15B] italic font-normal">OUR CRAFT</span>
          </h2>
          <p className="text-neutral-400 text-sm mt-2.5">
            Discover the experiences of customers who chose VelvetOud for
            timeless elegance.
          </p>
        </div>

        {/* 3 Equal-Height Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {cards.map((item, i) => {
            const key = `${page}-${i}`;
            const showFallback = brokenImgs[key];

            return (
              <div
                key={key}
                className="h-full bg-[#121214] border border-[#C6A15B]/25 rounded-2xl p-6 hover:border-[#C6A15B]/60 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[#C6A15B] text-sm tracking-widest">
                      ★★★★★
                    </span>
                    <span className="font-serif text-2xl text-[#C6A15B]/50">
                      &ldquo;
                    </span>
                  </div>

                  <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                    {item.text}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    {!showFallback ? (
                      <img
                        src={item.avatar}
                        alt={item.name}
                        onError={() =>
                          setBrokenImgs((prev) => ({ ...prev, [key]: true }))
                        }
                        className="w-9 h-9 rounded-full object-cover border border-[#C6A15B]/45 shrink-0"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-[#19191D] border border-[#C6A15B]/40 flex items-center justify-center text-xs font-serif text-[#C6A15B] shrink-0">
                        {item.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="text-white text-sm truncate">{item.name}</p>
                      <p className="text-[11px] text-[#C6A15B] truncate">
                        Verified Buyer • {item.city}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] text-neutral-400 shrink-0">
                    {item.date}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Arrows & Dots */}
        <div className="flex items-center justify-center gap-4 mt-9">
          <button
            type="button"
            onClick={prevPage}
            aria-label="Previous"
            className="w-9 h-9 rounded-full bg-[#121214] border border-[#C6A15B]/40 text-[#C6A15B] hover:bg-[#C6A15B]/10 transition cursor-pointer"
          >
            ←
          </button>

          <div className="flex items-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPage(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  page === idx ? "w-6 bg-[#C6A15B]" : "w-2 bg-neutral-700"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextPage}
            aria-label="Next"
            className="w-9 h-9 rounded-full bg-[#121214] border border-[#C6A15B]/40 text-[#C6A15B] hover:bg-[#C6A15B]/10 transition cursor-pointer"
          >
            →
          </button>
        </div>

        {/* Featured Review */}
        <div className="mt-12 bg-[#121214] border border-[#C6A15B]/35 rounded-2xl p-6 sm:p-8 hover:border-[#C6A15B]/60 transition-all duration-300">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <span className="font-serif text-5xl text-[#C6A15B] leading-none block">
                &ldquo;
              </span>
              <p className="text-neutral-200 text-base leading-relaxed">
                {featured.quote}
              </p>
              <div className="pt-2 flex items-center gap-3 text-xs">
                <span className="font-serif text-sm text-white">
                  {featured.author}
                </span>
                <span className="text-neutral-600">•</span>
                <span className="text-[#C6A15B] uppercase tracking-widest">
                  Verified Buyer
                </span>
              </div>
            </div>

            <div className="md:col-span-4 flex justify-center md:justify-end">
              <div className="w-48 bg-[#0B0B0D] border border-[#C6A15B]/30 rounded-xl p-2">
                <img
                  src={WATCH_IMG}
                  alt={featured.watch}
                  className="w-full h-36 object-cover rounded-lg"
                />
                <p className="text-[11px] text-neutral-400 text-center mt-2">
                  {featured.watch}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsMain;