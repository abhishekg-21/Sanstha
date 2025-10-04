"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MapPin,
  Mail,
  HandHeart,
  MessageSquare,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { FaRegCommentDots } from "react-icons/fa";

export default function About() {
  // const news = [
  //   {
  //     id: 1,
  //     title: "Free Eye Checkup Camp",
  //     date: "Sep 09, 2023",
  //     image: "/image/eye-camp.jpg",
  //     comments: 0,
  //   },
  //   {
  //     id: 2,
  //     title: "Tree Plantation and Adoption Drive",
  //     date: "Jun 05, 2023",
  //     image: "/image/tree-plantation.jpg",
  //     comments: 0,
  //   },
  //   {
  //     id: 3,
  //     title: "Distribution of Free Masks",
  //     date: "Feb 23, 2023",
  //     image: "/image/mask-distribution.jpg",
  //     comments: 0,
  //   },
  // ];

  return (
    <section className="bg-white py-16 px-6 md:px-12 lg:px-24">
      {/* Top Section */}
      <h1 className="text-5xl font-extrabold text-gray-900 md:w-1/3">About</h1>
      <div className="flex flex-col md:flex-row items-center mb-16 mt-5">
        <div className="w-50 h-50 flex items-center ml-4 mb-4  ">
          <Image
            src="/image/IMG-20210222-WA0036.jpg"
            alt="Caring Hands Logo"
            width={170}
            height={100}
          />
        </div>
        <div className="flex items-center md:w-2/3">
          <p className="text-gray-700 text-lg leading-relaxed">
            <strong>THE CARING HANDS SOCIAL SANSTHA</strong> is a registered
            public charitable and secular trust based in Thane, Maharashtra,
            founded in 2009. Guided by a dedicated board of trustees with a
            presence across India and abroad, the organization is committed to
            uplifting underprivileged communities and protecting nature through
            impactful initiatives and compassionate service.
          </p>
        </div>
      </div>

      {/* Two Columns */}
      <div className="mt-20 border-t pt-10 border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-12 mx-auto justify-items-center">
        {/* Left Column: About Section (Takes 2/3 space on desktop) */}
        <div className="">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            About CARING HANDS SOCIAL SANSTHA
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Established with the vision to serve humanity and nature, Caring
            Hands Social Sanstha works tirelessly to make lives better for the
            marginalized sections of society. From healthcare and education to
            environmental sustainability, every project reflects our mission of
            compassion, inclusivity, and sustainable growth for mankind and
            nature alike.
          </p>
        </div>

        {/* Right - Recent News */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent News</h2>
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
    </section>
  );
}
