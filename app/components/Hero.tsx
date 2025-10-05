"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  const focusRingClasses =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-safe:transition-colors motion-safe:duration-200 motion-reduce:transition-none";

  const images = [
    "/image/slider4.jpg",
    "/image/slider5.jpg",
    "/image/slider2-1.jpg",
    "/image/1-e1678098310266.jpg",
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
      className="relative isolate min-h-[90svh] overflow-hidden bg-gray-900"
    >
      {/* Image Slider (optimized) */}
      <div className="absolute inset-0">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === currentIndex ? "opacity-40" : "opacity-0"
            }`}
          >
            <Image
              src={img}
              alt="Hero Banner"
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0" />

      {/* Content */}
      <div className="relative mx-auto flex min-h-[90svh] max-w-7xl items-center px-4 sm:px-6 text-center sm:text-left">
        <div className="max-w-4xl mx-auto">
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

          <p className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl mx-auto sm:mx-0">
            We empower the underprivileged and lead preservation initiatives,
            driven by compassion and the goal of creating lasting, positive
            change in rural and urban areas.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
            <Link
              href="/donations"
              className={`inline-flex items-center justify-center rounded-full bg-indigo-600 px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold text-white shadow-xl shadow-indigo-600/30 hover:bg-indigo-700 ${focusRingClasses}`}
            >
              Donate Today & Make an Impact
            </Link>
            <Link
              href="/about"
              className={`inline-flex items-center justify-center rounded-full border border-white/20 px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold text-white backdrop-blur-sm bg-white/5 hover:bg-white/10 ${focusRingClasses}`}
            >
              Learn About Our Mission
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
