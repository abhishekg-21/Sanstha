"use client";
import { CheckCircle, Zap } from "lucide-react";

export default function About() {
  // Consistent Tailwind classes for link focus states
  const focusRingClasses =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-safe:transition-colors motion-safe:duration-200 motion-reduce:transition-none";

  return (
    // Clean background to contrast the Hero/Footer
    <section aria-labelledby="about-title" className="bg-white py-10 sm:py-28">
      <div className="mx-auto max-w-7xl grid grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:gap-20">
        {/* Content Section (Col 1) */}
        <div className="lg:col-span-6 xl:col-span-7">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 mb-2">
            Our Foundation
          </p>
          <h2
            id="about-title"
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 leading-snug"
          >
            Driving Impact, <span className="text-indigo-600">Sustaining</span>{" "}
            the Future
          </h2>
          <p className="mt-6 text-xl text-zinc-600 leading-relaxed max-w-2xl">
            Caring Hands Social Sanstha is a charitable trust dedicated to
            uplifting underprivileged communities and protecting our natural
            world through measurable, long-term, and sustainable initiatives.
          </p>

          <div className="mt-10 grid gap-6">
            <div className="flex items-start gap-4">
              <CheckCircle
                className="mt-1 h-6 w-6 flex-shrink-0 text-indigo-600"
                aria-hidden="true"
              />
              <p className="text-lg font-medium text-zinc-800">
                <strong className="text-zinc-900">
                  Registered and Global:
                </strong>{" "}
                Founded in 2009 in Thane, Maharashtra, with trustees and support
                spanning India, USA, Canada, and England.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle
                className="mt-1 h-6 w-6 flex-shrink-0 text-indigo-600"
                aria-hidden="true"
              />
              <p className="text-lg font-medium text-zinc-800">
                <strong className="text-zinc-900">Programs for Change:</strong>{" "}
                Focus on health, education, and environmental protection to
                ensure tangible, lasting community benefits.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <Zap
                className="mt-1 h-6 w-6 flex-shrink-0 text-rose-600"
                aria-hidden="true"
              />
              <p className="text-lg font-medium text-zinc-800">
                <strong className="text-zinc-900">
                  Transparency Commitment:
                </strong>{" "}
                We are committed to ethical governance and complete transparency
                in financial operations and project reporting.
              </p>
            </div>
          </div>

          <div className="mt-12">
            <a
              href="/about"
              // Updated CTA style to be larger and use the primary indigo color
              className={`inline-flex items-center rounded-lg bg-indigo-600 px-8 py-3 text-lg font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-700 ${focusRingClasses} focus-visible:ring-indigo-600 focus-visible:ring-offset-white`}
            >
              Discover Our Full Story
            </a>
          </div>
        </div>

        {/* Media Section (Col 2) */}
        <div className="relative lg:col-span-6 xl:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full relative h-96 lg:h-full lg:aspect-[4/5] max-w-md lg:max-w-none">
            {/* Image (Placeholder and standard <img> for compatibility) */}
            <img
              src="/image/IMG-20210222-WA0036.jpg" // Placeholder URL
              alt="Volunteers planting trees and helping children."
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
              className="hover:scale-[1.01]"
              // Add standard error handling
              onError={(e) => {
                e.currentTarget.src =
                  "https://placehold.co/800x1000/312e81/ffffff?text=Our+Mission";
                e.currentTarget.onerror = null;
              }}
            />
            {/* Decorative element for depth */}
            <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-indigo-500/10 -z-10 hidden lg:block animate-pulse-slow"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
