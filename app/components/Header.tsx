"use client";
import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
} from "lucide-react";

export default function Header() {
  const socialIcons = [
    {
      label: "Facebook",
      icon: <Facebook size={16} aria-hidden="true" />,
      href: "#",
    },
    {
      label: "Twitter",
      icon: <Twitter size={16} aria-hidden="true" />,
      href: "#",
    },
    {
      label: "Instagram",
      icon: <Instagram size={16} aria-hidden="true" />,
      href: "#",
    },
    {
      label: "YouTube",
      icon: <Youtube size={16} aria-hidden="true" />,
      href: "#",
    },
    {
      label: "LinkedIn",
      icon: <Linkedin size={16} aria-hidden="true" />,
      href: "#",
    },
  ];

  // Consistent focus ring classes for accessibility and styling
  const focusRingClasses =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded";

  return (
    <>
      {/* Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xl focus-visible:outline-none"
      >
        Skip to main content
      </a>

      {/* Top Bar Header */}
      <header className="bg-zinc-900/95 border-b border-indigo-700/50 text-zinc-300 text-sm shadow-xl z-20 relative hidden md:block">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Enhanced Mobile Layout: Increased vertical padding on mobile (py-3.5) */}
          <div className="flex items-center justify-between gap-4 py-3.5 sm:gap-6 sm:py-2">
            {/* Contact Info: Stacks vertically on mobile (flex-col) and shifts to horizontal (sm:flex-row) on larger screens. */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-1">
              {/* Phone */}
              <span className="flex items-center gap-2">
                <Phone
                  size={16}
                  className="text-indigo-400 flex-shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="tel:+911234567890"
                  // Added font-medium for better mobile visibility
                  className={`text-zinc-300/80 font-medium hover:text-rose-400 ${focusRingClasses} focus-visible:ring-rose-400 focus-visible:ring-offset-zinc-900`}
                >
                  +91-1234567890
                </a>
              </span>

              {/* Email */}
              <span className="flex items-center gap-2">
                <Mail
                  size={16}
                  className="text-indigo-400 flex-shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:info@caringhands.org"
                  // Added font-medium for better mobile visibility
                  className={`text-zinc-300/80 font-medium hover:text-rose-400 ${focusRingClasses} focus-visible:ring-rose-400 focus-visible:ring-offset-zinc-900`}
                >
                  info@caringhands.org
                </a>
              </span>

              {/* Location (Still hidden until md: breakpoint) */}
              <span className="hidden md:flex items-center gap-2">
                <MapPin
                  size={16}
                  className="text-indigo-400 flex-shrink-0"
                  aria-hidden="true"
                />
                <span className="text-zinc-300/80">Thane, Maharashtra</span>
              </span>
            </div>

            {/* Social Media - Optimized for mobile touch targets */}
            <nav aria-label="Social media links">
              <ul className="flex flex-wrap gap-1.5">
                {socialIcons.map(({ label, icon, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      // Ensured a good minimum touch size (h-8 w-8)
                      className={`group inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-rose-400 motion-safe:transition-colors ${focusRingClasses} focus-visible:ring-rose-400 focus-visible:ring-offset-zinc-900`}
                    >
                      {icon}
                      <span className="sr-only">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
