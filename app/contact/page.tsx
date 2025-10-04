"use client";

import Link from "next/link";
import { FaRegCommentDots } from "react-icons/fa";
import React, { useState } from "react";
import Image from "next/image";

import {
  Phone,
  MapPin,
  Mail,
  HandHeart,
  MessageSquare,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

// Mock data for the Recent News section (reused for bottom layout consistency)
const mockNews = [
  {
    id: 1,
    title: "Free Eye Checkup Camp Success",
    date: "Sep 09, 2023",
    comments: 0,
    imageUrl: "https://placehold.co/80x80/6366f1/ffffff?text=Eye",
  },
  {
    id: 2,
    title: "Tree Plantation and Adoption Drive",
    date: "Aug 21, 2023",
    comments: 5,
    imageUrl: "https://placehold.co/80x80/10b981/ffffff?text=Tree",
  },
  {
    id: 3,
    title: "Empowering Women through Skill Training",
    date: "Jul 15, 2023",
    comments: 2,
    imageUrl: "https://placehold.co/80x80/f43f5e/ffffff?text=Wmn",
  },
];

const ContactPage = () => {
  // State to manage the success message display after form submission
  const [successMessage, setSuccessMessage] = useState("");

  const focusRingClasses =
    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-4 focus-visible:ring-offset-white motion-safe:transition-colors motion-safe:duration-300 rounded-xl";

  const inputClasses =
    "w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 placeholder:text-gray-400";

  // Explicitly typed event parameter (React.FormEvent) to resolve 'implicit any' error.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Volunteer request sent!");

    // Replace alert() with state-based success message (better UX)
    setSuccessMessage(
      "Thank you for your interest! Your volunteer request has been sent successfully. We will be in touch shortly."
    );

    // Clear the form fields after a short delay (simulating form reset)
    setTimeout(() => {
      setSuccessMessage("");
      (e.target as HTMLFormElement).reset(); // Type assertion for correct form reset
    }, 5000);
  };

  return (
    <section id="contact" className="bg-white py-12 sm:py-20 font-sans">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* --- Main Heading --- */}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-16 text-center">
          Contact us
        </h1>

        {/* --- Top Section: Contact Info & Volunteer Form (Two Columns) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column: Contact Information */}
          <div className="space-y-10 lg:sticky lg:top-20 lg:self-start">
            {/* Call Us */}
            <div>
              <h2 className="text-2xl font-bold text-indigo-600 tracking-tight mb-4">
                Call us
              </h2>
              <a
                href="tel:+919867117565"
                className={`inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-extrabold text-lg py-4 px-8 rounded-full shadow-lg shadow-green-500/40 transition-all duration-300 ease-out ${focusRingClasses} focus-visible:ring-green-500 w-full sm:w-auto`}
                aria-label="Call the organization"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                +91 9867117565
              </a>
            </div>

            {/* Address */}
            <div className="pt-4 border-t border-gray-100">
              <h2 className="text-2xl font-bold text-indigo-600 tracking-tight mb-4 flex items-center gap-2">
                <MapPin className="h-6 w-6" /> Address:
              </h2>
              <p className="text-lg text-gray-700 max-w-lg leading-relaxed">
                Shop no. 9, Himgiri CHS, Plot no. 195/A, Sector 20, Balaji
                mandir Road, Nerul West, Navi Mumbai – 400706
              </p>
            </div>

            {/* Email */}
            <div className="pt-4 border-t border-gray-100">
              <h2 className="text-2xl font-bold text-indigo-600 tracking-tight mb-4 flex items-center gap-2">
                <Mail className="h-6 w-6" /> Email ID:
              </h2>
              <a
                href="mailto:caringhandsocialsanstha@gmail.com"
                className="text-lg text-gray-700 hover:text-indigo-600 transition-colors font-semibold"
              >
                caringhandsocialsanstha@gmail.com
              </a>
            </div>
          </div>

          {/* Right Column: Become A Volunteer Form */}
          <div className="bg-gray-50 p-6 sm:p-10 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold text-indigo-600 tracking-tight mb-8 flex items-center gap-2">
              <HandHeart className="h-6 w-6" /> Become A Volunteer
            </h2>

            {/* Success Message Banner (replaces alert()) */}
            {successMessage && (
              <div className="flex items-start p-4 mb-6 bg-green-100 border border-green-300 text-green-800 rounded-lg shadow-inner">
                <CheckCircle className="h-6 w-6 mr-3 flex-shrink-0 mt-0.5" />
                <p className="font-medium text-sm sm:text-base">
                  {successMessage}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="sr-only">
                  Your Name (required)
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder="Your Name (required)"
                  className={inputClasses}
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="sr-only">
                  Your Email (required)
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="Your Email (required)"
                  className={inputClasses}
                />
              </div>

              {/* Contact Number */}
              <div>
                <label htmlFor="phone" className="sr-only">
                  Your Contact Number (required)
                </label>
                <input
                  type="tel"
                  id="phone"
                  required
                  placeholder="Your Contact Number (required)"
                  className={inputClasses}
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="sr-only">
                  Your Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Your Message (e.g., specific skills or availability)"
                  className={`${inputClasses} resize-none`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className={`w-full inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-400 text-white font-bold text-lg py-4 px-8 rounded-lg shadow-lg shadow-gray-900/30 transition-all duration-300 ease-out ${focusRingClasses} focus-visible:ring-gray-900`}
              >
                Send Request
              </button>
            </form>
          </div>
        </div>

        {/* --- Bottom Section: About & News --- */}
        <div className="mt-20 border-t pt-10 border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: About Section (Takes 2/3 space on desktop) */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-extrabold text-gray-900 border-b border-gray-200 pb-3 mb-6">
              About CARING HANDS SOCIAL SANSTHA
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              Established with the vision to serve humanity and nature, Caring
              Hands Social Sanstha works tirelessly to make lives better for the
              marginalized sections of society. From healthcare and education to
              environmental sustainability, every project reflects our mission
              of compassion, inclusivity, and sustainable growth for mankind and
              nature alike.
            </p>
            <a
              href="#about"
              className="mt-4 inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-800 transition-colors"
            >
              Read our full story <ArrowRight size={18} />
            </a>
          </div>

          {/* Right Column: Recent News (Takes 1/3 space on desktop) */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Recent News
            </h2>
            <ul className="space-y-6">
              {/* News Item 1 */}
              <Link
                href="/our-activities/health/free-eye-checkup"
                className="flex gap-4 items-center hover:bg-gray-100 p-2 rounded-md transition"
              >
                <Image
                  src="/image/slider4.jpg"
                  alt="Free Eye Checkup Camp"
                  width={80}
                  height={60}
                  className="w-20 h-20 rounded-md object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-800 hover:underline hover:text-blue-600">
                    Free Eye Checkup Camp
                  </p>
                  <div className="flex items-center text-sm text-gray-500 gap-4">
                    <span className="hover:underline hover:text-blue-600">
                      Sep 09, 2023
                    </span>
                    <span className="flex items-center gap-1 hover:underline hover:text-blue-600">
                      <MessageSquare size={14} /> 0
                    </span>
                  </div>
                </div>
              </Link>

              {/* News Item 2 */}
              <Link
                href="/our-activities/tree-plantaion/tree-plantation-drive"
                className="flex gap-4 items-center hover:bg-gray-100 p-2 rounded-md transition"
              >
                <Image
                  src="/image/slider5.jpg"
                  alt="Tree Plantation"
                  width={80}
                  height={80}
                  className="w-20 h-20 rounded-md object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-800 hover:underline hover:text-blue-600">
                    Tree Plantation and Adoption Drive
                  </p>
                  <div className="flex items-center text-sm text-gray-500 gap-4">
                    <span className="hover:underline hover:text-blue-600">
                      Sep 09, 2023
                    </span>
                    <span className="flex items-center gap-1 hover:underline hover:text-blue-600">
                      <MessageSquare size={14} /> 0
                    </span>
                  </div>
                </div>
              </Link>

              {/* News Item 3 */}
              <Link
                href="/our-activities/health/mask-distribution"
                className="flex gap-4 items-center hover:bg-gray-100 p-2 rounded-md transition"
              >
                <Image
                  src="/image/slider2-1.jpg"
                  alt="Tree Plantation"
                  width={80}
                  height={60}
                  className="w-20 h-20 rounded-md object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-800 hover:underline hover:text-blue-600">
                    Distribution of Free Masks To The Underprivileged
                  </p>
                  <div className="flex items-center text-sm text-gray-500 gap-4">
                    <span className="hover:underline hover:text-blue-600">
                      Sep 09, 2023
                    </span>
                    <span className="flex items-center gap-1 hover:underline hover:text-blue-600">
                      <MessageSquare size={14} /> 0
                    </span>
                  </div>
                </div>
              </Link>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
