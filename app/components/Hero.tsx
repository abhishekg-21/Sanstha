"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function Hero() {
  const focusRingClasses =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-safe:transition-colors motion-safe:duration-200 motion-reduce:transition-none";

  // List of images for hero banner
  const images = [
    "/image/slider4.jpg",
    "/image/slider5.jpg",
    "/image/slider2-1.jpg",
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 5s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 1000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate min-h-[90svh] overflow-hidden bg-"
    >
      {/* Image Slider */}
      {images.map((img, idx) => (
        <img
          key={idx}
          src={img}
          alt=""
          aria-hidden="true"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          className={`absolute inset-0 pointer-events-none select-none opacity-0 transition-opacity duration-1000 ${
            idx === currentIndex ? "opacity-40" : ""
          }`}
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/1920x1080/1e293b/ffffff?text=Uplifting+Community";
            e.currentTarget.onerror = null;
          }}
        />
      ))}

      {/* Overlays */}
      {/* <div className="absolute inset-0 " /> */}
      <div className="absolute inset-0 mix-blend-multiply" />

      {/* Content */}
      <div className="relative mx-auto flex min-h-[90svh] max-w-7xl items-center px-6">
        <div className="max-w-4xl">
          <p className="text-base sm:text-xl font-medium uppercase tracking-widest text-indigo-400 drop-shadow-lg mb-4">
            Community Impact
          </p>
          <h1
            id="hero-title"
            className="text-white text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tighter leading-tight sm:leading-snug drop-shadow-2xl"
          >
            A Commitment to <span className="text-indigo-400">Resilient</span>
            Communities and <span className="text-rose-400">Sustainable</span>
            Growth
          </h1>

          <p className="mt-8 text-lg sm:text-xl text-zinc-300 leading-normal max-w-3xl">
            We empower the underprivileged and lead preservation initiatives,
            driven by compassion and the goal of creating lasting, positive
            change in rural and urban areas.
          </p>

          <div className="mt-12 flex flex-col items-stretch gap-y-4 sm:flex-row sm:items-center sm:gap-x-6">
            <Link
              href="/donations"
              className={`inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-indigo-600 px-6 sm:px-8 py-3.5 text-base sm:text-lg font-semibold text-white shadow-xl shadow-indigo-600/30 hover:from-indigo-700 hover:to-rose-700 ${focusRingClasses} focus-visible:ring-indigo-500 focus-visible:ring-offset-zinc-950/30`}
            >
              Donate Today & Make an Impact
            </Link>
            <Link
              href="/about"
              className={`inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/20 px-6 sm:px-8 py-3.5 text-base sm:text-lg font-semibold text-white backdrop-blur-sm bg-white/5 hover:bg-white/10 ${focusRingClasses} focus-visible:ring-white focus-visible:ring-offset-zinc-950/30`}
            >
              Learn About Our Mission
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
