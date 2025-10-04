import {
  Heart,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  // Consistent Tailwind classes for link focus states
  const focusRingClasses =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950";

  // Using a deep, premium black background
  return (
    <footer className="bg-zinc-950 text-white border-t border-indigo-900/50">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* 1. Brand/Mission Section (Primary prominence) */}
          <section aria-labelledby="footer-brand" className="lg:col-span-2">
            <h3
              id="footer-brand"
              className="flex items-center text-3xl font-extrabold tracking-tighter mb-4 text-indigo-400"
            >
              <Heart
                className="w-8 h-8 mr-3 fill-indigo-500 text-indigo-500"
                aria-hidden="true"
              />
              Caring Hands Sanstha
            </h3>
            <p className="text-zinc-400 leading-relaxed text-base mt-4 max-w-md">
              Committed to building resilient, vibrant communities and
              protecting our environment through sustained efforts in education,
              health, and tree plantation drives across India.
            </p>
          </section>

          {/* 2. Quick Links/Navigation */}
          <nav aria-labelledby="footer-links">
            <h3
              id="footer-links"
              className="font-semibold text-lg tracking-wide mb-5 uppercase text-indigo-400"
            >
              Quick Links
            </h3>
            <ul className="text-zinc-300 space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Impact", href: "/impact" },
                { label: "Activities & News", href: "/activities" },
                { label: "How to Donate", href: "/donate" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`text-base hover:text-indigo-400 transition-colors ${focusRingClasses}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* 3. Contact Information */}
          <section aria-labelledby="footer-contact">
            <h3
              id="footer-contact"
              className="font-semibold text-lg tracking-wide mb-5 uppercase text-indigo-400"
            >
              Get In Touch
            </h3>
            <address className="not-italic text-zinc-300 space-y-3">
              <p className="text-base">Mumbai, Maharashtra, India</p>
              <p>
                <a
                  href="mailto:info@caringhands.org"
                  className={`text-base hover:text-indigo-400 transition-colors ${focusRingClasses}`}
                >
                  info@caringhands.org
                </a>
              </p>
              <p>
                <a
                  href="tel:+911234567890"
                  className={`text-base hover:text-indigo-400 transition-colors ${focusRingClasses}`}
                >
                  +91 12345 67890
                </a>
              </p>
            </address>
          </section>
        </div>

        {/* --- Footer Bottom: Social, Copyright, Legal Links --- */}
        <div className="border-t border-zinc-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Social navigation */}
          <nav aria-label="Social media">
            <ul className="flex flex-wrap gap-4">
              {[
                // REPLACED Fa ICONS WITH LUCIDE ICONS
                {
                  label: "Facebook",
                  icon: <Facebook aria-hidden="true" />,
                  href: "https://facebook.com",
                },
                {
                  label: "Twitter (X)",
                  icon: <Twitter aria-hidden="true" />,
                  href: "https://x.com",
                },
                {
                  label: "Instagram",
                  icon: <Instagram aria-hidden="true" />,
                  href: "https://instagram.com",
                },
                {
                  label: "YouTube",
                  icon: <Youtube aria-hidden="true" />,
                  href: "https://youtube.com",
                },
                {
                  label: "LinkedIn",
                  icon: <Linkedin aria-hidden="true" />,
                  href: "https://linkedin.com",
                },
              ].map(({ label, icon, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    // Enhanced social icon styling
                    className={`group inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 text-xl text-zinc-400 transition-all duration-300 hover:bg-indigo-600 hover:text-white hover:ring-2 hover:ring-indigo-600 ${focusRingClasses}`}
                  >
                    {icon}
                    <span className="sr-only">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Copyright & Legal Links */}
          <div className="text-zinc-500 text-sm flex flex-col items-center md:items-end gap-3 md:gap-0">
            <span className="order-2 md:order-1 mt-4 md:mt-0">
              © {year} Caring Hands Social Sanstha. All rights reserved.
            </span>

            <div className="order-1 md:order-2 flex flex-wrap justify-center md:justify-end gap-x-4 gap-y-1">
              {[
                { label: "Privacy Policy", href: "#" },
                { label: "Terms & Conditions", href: "#" },
                { label: "FAQs", href: "#" },
              ].map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`text-zinc-400 hover:text-indigo-400 transition-colors ${focusRingClasses}`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
