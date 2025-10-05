"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  const images = [
    "/image/slider4.jpg",
    "/image/slider5.jpg",
    "/image/slider2-1.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate h-[100vh] sm:min-h-[90vh] overflow-hidden bg-gray-900"
    >
      {/* Optimized Image Slider */}
      <div className="absolute inset-0">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-all duration-1000 ${
              idx === currentIndex
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105"
            }`}
          >
            <Image
              src={img}
              alt="Hero Banner"
              fill
              sizes="100vw"
              priority={idx === 0}
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Gradient Overlay (lighter for mobile) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 h-full max-w-4xl mx-auto">
        <p className="text-sm sm:text-base font-medium uppercase tracking-widest text-indigo-400 mb-4">
          Community Impact
        </p>

        <h1
          id="hero-title"
          className="text-white text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight sm:leading-snug"
        >
          A Commitment to <span className="text-indigo-400">Resilient</span>{" "}
          Communities and <span className="text-rose-400">Sustainable</span>{" "}
          Growth
        </h1>

        <p className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
          We empower the underprivileged and lead preservation initiatives,
          driven by compassion and the goal of creating lasting, positive change
          in rural and urban areas.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/donations"
            className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold text-white shadow-xl shadow-indigo-600/30 hover:bg-indigo-700"
          >
            Donate Today & Make an Impact
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold text-white backdrop-blur-sm bg-white/5 hover:bg-white/10"
          >
            Learn About Our Mission
          </Link>
        </div>
      </div>
    </section>
  );
}
