"use client";
import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Trophy } from "lucide-react"; // Added Trophy icon

// Define the expected props interface for ImagePlaceholder
interface ImagePlaceholderProps {
  src: string;
  alt: string;
}

const awards = [
  // Using placeholder images for compatibility, added descriptions
  {
    id: 1,
    image: "https://placehold.co/800x600/374151/fcd34d?text=AWARD+2019",
    title: "Best NGO Award 2019",
    description:
      "Recognized for outstanding organizational commitment and effectiveness in serving local communities.",
  },
  {
    id: 2,
    image: "https://placehold.co/800x600/1e3a8a/93c5fd?text=IMPACT+2020",
    title: "Social Impact Award 2020",
    description:
      "Awarded for significant, measurable, and positive transformation in underserved populations through innovative programs.",
  },
  {
    id: 3,
    image: "https://placehold.co/800x600/059669/d1fae5?text=GREEN+2021",
    title: "Environmental Excellence 2021",
    description:
      "Honored for our leading sustainability efforts and dedication to protecting local natural ecosystems.",
  },
  {
    id: 4,
    image: "https://placehold.co/800x600/7c3aed/f5d0fe?text=SERVICE+2022",
    title: "Community Service Recognition",
    description:
      "Acknowledged for exceptional long-term volunteering and comprehensive community service initiatives.",
  },
];

// Placeholder for Image component - now strongly typed
const ImagePlaceholder = ({ src, alt }: ImagePlaceholderProps) => (
  <img
    src={src}
    alt={alt}
    // Apply object-cover for a clean look, ensuring the image fills the container
    style={{ width: "100%", height: "100%", objectFit: "cover" }}
    className="w-full h-full"
    onError={(e) => {
      // Fallback to a neutral placeholder on error
      e.currentTarget.src =
        "https://placehold.co/800x600/4f46e5/ffffff?text=Award+Image";
      e.currentTarget.onerror = null;
    }}
  />
);

export default function Awards() {
  const [current, setCurrent] = useState(0);

  // Function to move to the previous slide
  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? awards.length - 1 : prev - 1));
  };

  // Function to move to the next slide
  const nextSlide = () => {
    setCurrent((prev) => (prev === awards.length - 1 ? 0 : prev + 1));
  };

  // Accessibility and styling classes for arrows
  const btnClasses =
    "z-10 absolute p-4 rounded-full bg-white text-indigo-600 shadow-2xl border border-zinc-100 hover:bg-indigo-600 hover:text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300/80";

  // Custom transition style for the slides
  const transformStyle = {
    transform: `translateX(-${current * 100}%)`,
  };

  return (
    <section className="py-20 sm:py-28 bg-zinc-50 overflow-hidden" id="awards">
      <div className="text-center mb-16 px-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-rose-600 mb-2 flex items-center justify-center gap-2">
          <Trophy size={16} className="text-rose-600" />
          Excellence Acknowledged
        </h2>
        <p className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900">
          Awards & <span className="text-indigo-600">Recognition</span>
        </p>
        <p className="text-lg text-zinc-600 mt-4 max-w-2xl mx-auto">
          Honored for our unwavering dedication towards social welfare and
          community service on a global scale.
        </p>
      </div>

      {/* Slider Container - Increased Max Width for Grand Look */}
      <div className="relative max-w-6xl mx-auto flex items-center justify-center px-6">
        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          aria-label="Previous award"
          className={`-left-4 md:-left-9 ${btnClasses}`}
        >
          <ChevronLeft size={24} />
        </button>

        {/* Award Slide Wrapper */}
        <div className="w-full overflow-hidden rounded-3xl">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={transformStyle}
          >
            {awards.map((award, index) => (
              <div
                key={award.id}
                // Increased horizontal padding for slide content
                className="flex-shrink-0 w-full px-2 sm:px-4"
                style={{ minWidth: "100%" }}
              >
                {/* The Award Card - Active card has a subtle scale and glow */}
                <div
                  className={`bg-white rounded-3xl overflow-hidden shadow-2xl ring-2 ring-indigo-50 transform transition-all duration-500 ${
                    index === current
                      ? "scale-[1.03] shadow-indigo-200/50"
                      : "opacity-70"
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-7">
                    {/* Image Area - takes 3/7 width */}
                    <div className="md:col-span-3 aspect-square md:aspect-[4/3] w-full">
                      <ImagePlaceholder src={award.image} alt={award.title} />
                    </div>

                    {/* Content Area - takes 4/7 width */}
                    <div className="md:col-span-4 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative">
                      {/* Decorative Line for visual separation */}
                      <div className="hidden md:block absolute left-0 h-2/3 w-0.5 bg-rose-500/30 self-center"></div>

                      <h3 className="text-xl font-semibold uppercase tracking-wider text-rose-600">
                        {index + 1} of {awards.length} - Acknowledged
                      </h3>
                      <p className="mt-3 text-3xl lg:text-4xl font-extrabold text-zinc-900 leading-tight">
                        {award.title}
                      </p>
                      <p className="mt-4 text-lg text-zinc-600">
                        {award.description}
                      </p>
                      <a
                        href={`/awards/${award.id}`}
                        className="mt-8 inline-flex self-start items-center text-indigo-600 font-bold hover:text-rose-600 transition-colors group"
                      >
                        <span className="group-hover:translate-x-1 transition-transform duration-300">
                          View Our Impact Report
                        </span>
                        <ChevronRight
                          size={18}
                          className="ml-1 group-hover:translate-x-1 transition-transform duration-300"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          aria-label="Next award"
          className={`-right-4 md:-right-8 ${btnClasses}`}
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Pagination Dots - More prominent and interactive */}
      <div className="flex justify-center mt-12 gap-3">
        {awards.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-4 h-4 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300/80 ${
              index === current
                ? "bg-indigo-600 w-8"
                : "bg-zinc-300 hover:bg-zinc-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
