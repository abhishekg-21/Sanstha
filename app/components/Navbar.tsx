"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react"; // Using Lucide for modern icons

// --- Start: Next.js Link Component Stub for environment compatibility ---
// This component simulates the usage of next/link.
// In a real Next.js project, you would import Link from 'next/link'.
interface LinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  "aria-label"?: string;
  key?: string;
}

// --- End: Next.js Link Component Stub ---

interface NavLink {
  href: string;
  label: string;
  subLinks?: NavLink[];
}

export default function Navbar() {
  const [open, setOpen] = useState(false); // Mobile menu state (main overlay)
  // State to track which dropdown (by its href) is currently active (desktop/mobile sub-menus)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Type the refs to DOM elements
  const panelRef = useRef<HTMLDivElement | null>(null); // Mobile menu ref
  const buttonRef = useRef<HTMLButtonElement | null>(null); // Mobile toggle button ref

  // Helper to check if a dropdown is open
  const isDropdownOpen = (href: string) => activeDropdown === href;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        setActiveDropdown(null); // Close any active dropdown on escape
      }
    }

    function onClick(e: MouseEvent) {
      const target = e.target as Node;
      const panelEl = panelRef.current;
      const buttonEl = buttonRef.current;

      // Close mobile menu if click is outside of the panel and button
      if (
        open &&
        panelEl &&
        buttonEl &&
        !panelEl.contains(target) &&
        !buttonEl.contains(target)
      ) {
        setOpen(false);
      }

      // Close any active desktop dropdown if the click is outside the dropdown's button/panel.
      if (activeDropdown && buttonEl && !buttonEl.contains(target)) {
        const dropdownButton = document.querySelector(
          `[data-dropdown-for="${activeDropdown}"]`
        );
        const dropdownPanel = document.querySelector(
          `[data-panel-for="${activeDropdown}"]`
        );

        if (
          dropdownButton &&
          !dropdownButton.contains(target) &&
          dropdownPanel &&
          !dropdownPanel.contains(target)
        ) {
          setActiveDropdown(null);
        }
      }
    }

    // Add/remove event listeners only when the menu state changes
    if (open || activeDropdown) {
      document.addEventListener("keydown", onKey);
      document.addEventListener("click", onClick);
    }

    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open, activeDropdown]); // Dependency on both states

  // Define Navigation Structure
  const navLinks: NavLink[] = [
    { href: "/", label: "Home" },
    {
      href: "/about",
      label: "About us",
      subLinks: [
        { href: "/about", label: "About" },
        { href: "/vision", label: "Vision" },
        { href: "/board-members", label: "Board Members" },
        { href: "/awards-recognition", label: "Awards & Recognition" },
      ],
    },
    {
      href: "/activities",
      label: "Our activities",
      subLinks: [
        // Includes the requested sub-menus for Our activities
        {
          href: "/our-activities/tree-plantaion",
          label: "Tree Plantation",
        },
        { href: "/activities#skill-training", label: "Blood Donation" },
        { href: "/activities#disaster-relief", label: "Cleanliness Drive" },
        {
          href: "/our-activities/health",
          label: "Health Checkup And Medical Aid",
        },
        { href: "/activities-trai", label: "Women Empowerment" },
        { href: "/activitiesskill-trainin", label: "Drug Rehabilitation" },
        { href: "/activitiesskill-traini", label: "Care For Orphans" },
        { href: "/activitiesskill-train", label: "Care For Old Age" },
      ],
    },
    { href: "/contact", label: "Contact us" },
  ];

  // Reusable focus ring classes for consistency and elegance
  const focusRingClasses =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

  return (
    <nav
      aria-label="Primary"
      // Elevated Navbar: Subtle, but higher quality backdrop blur and shadow
      className="sticky top-0 z-50 w-full border-b border-gray-100/80 bg-white/90 backdrop-blur-xl supports-[backdrop-filter]:bg-white/80 shadow-lg"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between gap-8">
          {/* Brand/Logo - Mobile-friendly padding and sizing */}
          <Link
            href="/"
            className="flex items-center gap-3 group -ml-2 p-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            onClick={() => {
              setOpen(false);
              setActiveDropdown(null);
            }} // Close menus on click
          >
            {/* Logo Icon - Consistent size */}
            <div className="relative grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-indigo-600 to-blue-500 text-white shadow-xl shadow-indigo-500/30 group-hover:shadow-indigo-500/40 motion-safe:transition-shadow">
              <span className="text-lg font-bold tracking-tight">C</span>
            </div>
            {/* Brand Name - Responsive text sizing (text-xl is fine for most mobiles) */}
            <span className="select-none text-xl font-extrabold tracking-tight text-gray-900">
              Caring Hands{" "}
              <span className="text-indigo-600 font-bold">Sanstha</span>
            </span>
          </Link>

          {/* Desktop nav - Hidden on small screens */}
          <div className="hidden items-center gap-1 md:flex">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href} className="relative">
                  {link.subLinks ? (
                    <div className="relative">
                      {" "}
                      {/* Dropdown container */}
                      <button
                        type="button"
                        data-dropdown-for={link.href} // Identifier for click handler
                        onClick={() =>
                          setActiveDropdown((v) =>
                            v === link.href ? null : link.href
                          )
                        }
                        className={`inline-flex items-center rounded-lg px-3 py-2 text-base font-medium text-gray-700 hover:text-indigo-700 hover:bg-indigo-50/70 motion-safe:transition-colors ${focusRingClasses}`}
                        aria-expanded={isDropdownOpen(link.href)}
                      >
                        {link.label}
                        <ChevronDown
                          size={16}
                          className={`ml-1 transition-transform duration-300 ${
                            isDropdownOpen(link.href)
                              ? "rotate-180"
                              : "rotate-0"
                          }`}
                        />
                      </button>
                      {/* Dropdown Panel */}
                      <div
                        data-panel-for={link.href} // Identifier for click handler
                        className={`absolute left-1/2 mt-3 w-56 -translate-x-1/2 rounded-xl bg-white p-2 shadow-2xl ring-1 ring-black/5 transition-opacity duration-200 ${
                          isDropdownOpen(link.href)
                            ? "visible opacity-100 translate-y-0"
                            : "invisible opacity-0 translate-y-2"
                        }`}
                        style={{ minWidth: "12rem" }}
                      >
                        {link.subLinks.map((subLink, index) => (
                          <Link
                            key={`${subLink.href || "subLink"}-${index}`}
                            href={subLink.href}
                            onClick={() => setActiveDropdown(null)}
                            className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
                          >
                            {subLink.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link // Now uses <Link>
                      href={link.href}
                      // Desktop Link Styling
                      className={`inline-flex items-center rounded-lg px-3 py-2 text-base font-medium text-gray-700 hover:text-indigo-700 hover:bg-indigo-50/70 motion-safe:transition-colors ${focusRingClasses}`}
                      onClick={() => setActiveDropdown(null)} // Close any dropdown if a simple link is clicked
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            {/* Donate Button - Visually striking, high-contrast CTA */}
            <div className="ml-5">
              <Link // Now uses <Link>
                href="/donations"
                aria-label="Make a donation now"
                // CTA Styling: Vibrant Emerald/Teal gradient
                className={`inline-flex items-center rounded-full bg-indigo-600 px-6 py-2.5 text-base font-semibold text-white shadow-lg shadow-indigo-600/40 hover:from-emerald-600 hover:to-teal-600 motion-safe:transition-colors motion-safe:duration-300 ${focusRingClasses} focus-visible:ring-emerald-500`}
                onClick={() => setActiveDropdown(null)} // Close any dropdown
              >
                Donate Now
              </Link>
            </div>
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden">
            <button
              ref={buttonRef}
              type="button"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100 motion-safe:transition-colors ${focusRingClasses}`}
              aria-controls="primary-menu"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => {
                setOpen((v) => !v);
                // Close active dropdown when toggling main mobile menu
                setActiveDropdown(null);
              }}
            >
              {/* Using Lucide icons for a more polished look */}
              {open ? (
                <X className="h-6 w-6 stroke-2" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6 stroke-2" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        id="primary-menu"
        ref={panelRef}
        // Mobile panel transition: Uses max-h to handle the expanding content gracefully
        className={`absolute inset-x-0 transition-all duration-300 ease-out md:hidden overflow-hidden ${
          open
            ? "max-h-[800px] opacity-100 visible" // Increased max-height to accommodate new links
            : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-4">
          <div className="rounded-xl border border-gray-2  00 bg-white shadow-2xl ring-1 ring-black/5">
            <ul className="flex flex-col divide-y divide-gray-100">
              {navLinks.map((link) => (
                <li key={link.href}>
                  {link.subLinks ? (
                    // Mobile expandable section
                    <>
                      {/* Main link button: excellent touch target size (py-4) */}
                      <button
                        type="button"
                        data-dropdown-for={link.href} // Identifier for click handler
                        className={`flex justify-between items-center w-full px-4 py-4 text-base font-semibold text-gray-800 hover:bg-indigo-50 hover:text-indigo-700 ${focusRingClasses}`}
                        onClick={() =>
                          setActiveDropdown((v) =>
                            v === link.href ? null : link.href
                          )
                        }
                        aria-expanded={isDropdownOpen(link.href)}
                      >
                        {link.label}
                        <ChevronDown
                          size={20}
                          className={`transition-transform duration-300 ${
                            isDropdownOpen(link.href) ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {/* Sub-Links Container */}
                      <div
                        data-panel-for={link.href} // Identifier for click handler
                        className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${
                          isDropdownOpen(link.href)
                            ? "max-h-60 opacity-100"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <ul className="pl-6 border-l-4 border-indigo-50 mx-4 divide-y divide-gray-100 bg-indigo-50/20">
                          {link.subLinks.map((subLink) => (
                            <li key={subLink.href}>
                              <Link // Now uses <Link>
                                href={subLink.href}
                                // ENHANCEMENT: Increased horizontal padding (px-8) and vertical padding (py-3.5) for superior mobile touch targets and better visual nesting.
                                className={`block px-8 py-3.5 text-sm font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 ${focusRingClasses}`}
                                onClick={() => {
                                  setOpen(false);
                                  setActiveDropdown(null);
                                }} // Close all menus
                              >
                                {subLink.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    // Simple mobile link - excellent touch target size (py-4)
                    <Link // Now uses <Link>
                      href={link.href}
                      className={`block px-4 py-4 text-base font-semibold text-gray-800 hover:bg-indigo-50 hover:text-indigo-700 motion-safe:transition-colors ${focusRingClasses} focus-visible:bg-indigo-50 focus-visible:text-indigo-700`}
                      onClick={() => setOpen(false)} // Close main mobile menu
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
              <li className="p-4 pt-3">
                <Link // Now uses <Link>
                  href="/donations"
                  aria-label="Make a donation now"
                  // Mobile CTA: Full width, excellent height (py-3.5) for touch
                  className={`inline-flex w-full items-center justify-center rounded-full bg-indigo-600 to-teal-500 px-5 py-3.5 text-base font-bold text-white shadow-lg shadow-indigo-600/40 hover:from-emerald-600 hover:to-teal-600 motion-safe:transition-colors ${focusRingClasses} focus-visible:ring-emerald-500`}
                  onClick={() => setOpen(false)}
                >
                  Donate Now
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

// className={`inline-flex items-center rounded-full bg-indigo-600 px-6 py-2.5 text-base font-semibold text-white shadow-lg shadow-indigo-600/40 hover:from-emerald-600 hover:to-teal-600 motion-safe:transition-colors motion-safe:duration-300 ${focusRingClasses} focus-visible:ring-emerald-500`}
// className={`inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-500/30 hover:from-emerald-600 hover:to-teal-600 motion-safe:transition-colors ${focusRingClasses} focus-visible:ring-emerald-500`}
