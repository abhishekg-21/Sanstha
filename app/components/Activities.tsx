"use client"; // REQUIRED to use event handlers like onError

import { ExternalLink, Calendar, Users } from "lucide-react";

// NOTE: Next.js specific imports (Image and Link) removed for environment compatibility.
// They have been replaced with standard <img> and <a> tags.

type Activity = {
  title: string;
  dateDisplay: string;
  datetimeStart: string; // ISO: YYYY-MM-DD (or YYYY-MM)
  datetimeEnd?: string; // optional for ranges
  desc: string;
  img: string;
  href: string;
};

export default function Activities() {
  const activities: Activity[] = [
    {
      title: "Free Eye Checkup Camp",
      dateDisplay: "3rd June 2019",
      datetimeStart: "2019-06-03",
      desc: "Organized free eye checkup camp for police officers and their families.",
      // Using a placeholder for compatibility, replace with your optimized image path in Next.js
      img: "/image/slider4.jpg",
      href: "/our-activities/health/free-eye-checkup",
    },
    {
      title: "Tree Plantation Drive",
      dateDisplay: "23rd Feb 2021",
      datetimeStart: "2021-02-23",
      desc: "Tree plantation and adoption drive across Maharashtra and India.",
      img: "/image/slider5.jpg",
      href: "/our-activities/tree-plantaion/tree-plantation-drive",
    },
    {
      title: "Mask Distribution",
      dateDisplay: "2020–2021",
      datetimeStart: "2020-01",
      datetimeEnd: "2021-12",
      desc: "Distribution of free masks to underprivileged people.",
      img: "/image/slider2-1.jpg",
      href: "/our-activities/health/mask-distribution",
    },
  ];

  // Reusable focus ring class for consistency
  const focusRingClasses =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-safe:transition-colors motion-safe:duration-300";

  return (
    <section
      aria-labelledby="activities-title"
      className="bg-gray-50 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-base font-semibold uppercase tracking-widest text-indigo-600">
            Our Work in Action
          </p>
          <h2
            id="activities-title"
            className="mt-2 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl"
          >
            Recent Community Activities
          </h2>
          {/* Divider updated to match primary color */}
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-indigo-500" />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((act) => (
            <article
              key={act.title}
              // Card Styling: Increased shadow, smoother rounding, and a clear hover state
              className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl transition-all motion-safe:duration-500 hover:shadow-2xl hover:scale-[1.01]"
            >
              <figure className="relative">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  {/* Replaced Next.js Image with standard <img> */}
                  <img
                    src={act.img}
                    alt={act.title}
                    // Tailwind classes for fill/cover behavior
                    className="absolute inset-0 h-full w-full transition-transform motion-safe:duration-700 group-hover:scale-[1.08] motion-reduce:transition-none"
                    // Add standard error handling and placeholder fallback
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/800x500/6366f1/ffffff?text=Activity+Image";
                      e.currentTarget.onerror = null;
                    }}
                  />
                </div>

                {/* Subtle gradient for legibility of text over image */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-black/0 to-transparent" />

                {/* Date/Category Pill */}
                <figcaption className="pointer-events-none absolute bottom-0 left-0 right-0 p-4 pt-10">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-sm font-bold text-gray-900 backdrop-blur-sm shadow-md ring-1 ring-white/20">
                    <Calendar
                      className="h-4 w-4 text-indigo-500"
                      aria-hidden="true"
                    />
                    {act.dateDisplay}
                  </span>
                </figcaption>
              </figure>

              <div className="p-6">
                <h3 className="text-2xl font-extrabold text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {/* Title is a hidden link target - Replaced Next.js Link with standard <a> */}
                  <a
                    href={act.href}
                    className="absolute inset-0"
                    aria-label={`Read more about ${act.title}`}
                  >
                    <span aria-hidden="true" className="absolute inset-0" />
                    {act.title}
                  </a>
                </h3>

                <p className="mt-3 text-base text-gray-700 line-clamp-3 relative z-10">
                  {act.desc}
                </p>

                <div className="mt-6 relative z-10">
                  {/* Read More Button - Replaced Next.js Link with standard <a> */}
                  <a
                    href={act.href}
                    className={`inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-700 transition-all ${focusRingClasses} focus-visible:ring-indigo-600`}
                  >
                    Full Details
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Secondary CTA to view all activities - Replaced Next.js Link with standard <a> */}
        <div className="mt-16 text-center">
          <a
            href="/activities"
            className={`inline-flex items-center gap-3 rounded-full border border-gray-300 bg-white px-8 py-3 text-base font-semibold text-gray-900 shadow-md hover:bg-gray-100 transition-all ${focusRingClasses} focus-visible:ring-gray-900`}
          >
            <Users className="h-5 w-5 text-gray-600" />
            View All Impact Stories
          </a>
        </div>
      </div>
    </section>
  );
}
