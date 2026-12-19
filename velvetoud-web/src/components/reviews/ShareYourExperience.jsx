
import React, { useState } from "react";

const EXPERIENCE_WATCH_IMG =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3hgVGNuw9ozyzmLZUC_-P4P_JHveES95rBNBP5_Y9Cfd7aB3h3_sMIsk&s=10";

const ShareYourExperience = () => {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [experience, setExperience] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !experience.trim()) return;
    setSubmitted(true);
    setName("");
    setExperience("");
  };

  return (
    <section
      id="share-experience"
      aria-labelledby="share-experience-heading"
      className="bg-[#0B0B0D] text-neutral-200 py-16 px-6 border-t border-[#C6A15B]/15"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-[#C6A15B] text-xs tracking-[0.26em] uppercase mb-2.5">
            WE VALUE YOUR VOICE
          </p>

          <h2
            id="share-experience-heading"
            className="font-serif text-3xl sm:text-5xl text-white tracking-wide"
          >
            SHARE{" "}
            <span className="text-[#C6A15B] italic font-normal">
              YOUR EXPERIENCE
            </span>
          </h2>

          <p className="text-neutral-400 text-sm mt-3">
            Your experience inspires us to deliver timeless elegance. Tell us
            what makes your VelvetOud journey special.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left: Unique Luxury Image */}
          <div className="lg:col-span-5">

            <div className="relative group max-w-md mx-auto">

              {/* Background Glow */}
              <div className="absolute -inset-4 bg-[#C6A15B]/10 blur-3xl rounded-full"></div>

              {/* Decorative Top Line */}
              <div className="absolute -top-3 left-8 w-28 h-[2px] bg-[#C6A15B]"></div>

              {/* Image Frame */}
              <div className="relative p-2 bg-gradient-to-br from-[#C6A15B]/50 via-[#171717] to-[#C6A15B]/20 rounded-tl-[90px] rounded-br-[90px]">

                <div className="relative overflow-hidden rounded-tl-[85px] rounded-br-[85px]">

                  <img
                    src={EXPERIENCE_WATCH_IMG}
                    alt="VelvetOud luxury watch"
                    className="w-full h-[320px] sm:h-[390px] object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20"></div>

                  {/* Image Content */}
                  <div className="absolute bottom-7 left-7 right-5">

                    <p className="text-[#C6A15B] text-[10px] tracking-[0.3em] uppercase mb-3">
                      THE ART OF TIME
                    </p>

                    <h3 className="text-white font-serif text-2xl sm:text-3xl tracking-wide">
                      EVERY WATCH
                      <br />
                      HAS A STORY.
                    </h3>

                    <div className="w-14 h-[2px] bg-[#C6A15B] mt-4"></div>

                  </div>

                </div>
              </div>

              {/* Side Decorative Line */}
              <div className="absolute -right-3 top-16 h-28 w-[2px] bg-[#C6A15B]/70"></div>

              {/* Bottom Decorative Line */}
              <div className="absolute -bottom-3 right-12 w-24 h-[2px] bg-[#C6A15B]/70"></div>

              {/* Floating Label */}
              <div className="absolute top-7 -right-4 sm:-right-7 bg-[#171717] border border-[#C6A15B]/50 px-4 py-3 shadow-xl">
                <p className="text-[#C6A15B] text-[9px] tracking-[0.2em] uppercase">
                  VELVETOUD
                </p>
                <p className="text-white text-xs font-serif tracking-wider mt-1">
                  TIMELESS LUXURY
                </p>
              </div>

            </div>

            {/* Image Description */}
            <div className="mt-9 space-y-3">
              <p className="text-[#C6A15B] text-xs tracking-[0.22em] uppercase">
                EVERY TIMEPIECE HAS A STORY
              </p>

              <p className="text-neutral-400 text-sm leading-relaxed max-w-md">
                Every VelvetOud piece is crafted for quiet confidence and
                lasting character.
              </p>
            </div>

          </div>

          {/* Right: Review Form */}
          <div className="lg:col-span-7 bg-[#121214] border border-[#C6A15B]/25 rounded-2xl p-6 sm:p-7">

            <form onSubmit={handleSubmit} className="space-y-4">

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">

                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Your Name"
                  required
                  className="w-full sm:w-1/2 rounded-xl bg-[#0B0B0D] border border-[#C6A15B]/30 focus:border-[#C6A15B] focus:outline-none px-4 py-2.5 text-sm text-white placeholder-neutral-500 transition-colors"
                />

                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`${star} stars`}
                      className={`text-lg cursor-pointer transition-transform hover:scale-110 ${
                        star <= rating
                          ? "text-[#C6A15B]"
                          : "text-neutral-600"
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>

              </div>

              <textarea
                rows={3}
                value={experience}
                onChange={(e) => {
                  setExperience(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Write a few words about your VelvetOud watch..."
                required
                className="w-full rounded-xl bg-[#0B0B0D] border border-[#C6A15B]/30 focus:border-[#C6A15B] focus:outline-none px-4 py-3 text-sm text-white placeholder-neutral-500 transition-colors resize-none"
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">

                <p className="text-xs text-neutral-400">
                  Your feedback helps us improve. Your personal information will
                  remain private.
                </p>

                <button
                  type="submit"
                  className="bg-[#C6A15B] text-[#0B0B0D] font-semibold text-xs tracking-[0.16em] uppercase px-6 py-3 rounded-xl hover:bg-[#d2b16f] transition-colors cursor-pointer shrink-0"
                >
                  SUBMIT REVIEW
                </button>

              </div>

              {submitted && (
                <p className="text-xs text-[#C6A15B] pt-1">
                  Thank you — your review note has been recorded.
                </p>
              )}

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ShareYourExperience;
