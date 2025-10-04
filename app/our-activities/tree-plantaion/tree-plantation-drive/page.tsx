"use client";

import Link from "next/link";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight, FaRegCommentDots } from "react-icons/fa";
import {
  Phone,
  MapPin,
  Mail,
  HandHeart,
  MessageSquare,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
export default function TreePlantationActivity() {
  return (
    <section className="bg-white text-gray-800 px-6 md:px-16 lg:px-24 py-12 space-y-12">
      {/* Heading */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Tree Plantation and Adoption Drive
        </h1>
        <p className="text-gray-500 text-sm">
          CARING HAND SOCIAL SANSTHA &gt; Tree Plantation &gt; Tree Plantation
          and Adoption Drive
        </p>
      </div>

      {/* Main Image */}
      {/* <div className="grid md:grid-cols-2 gap-6"> */}
      <div className="relative h-72 md:h-136">
        <Image
          src="/image/slider5.jpg"
          alt="Tree Plantation Activity Left"
          fill
          className="object-contain "
        />
      </div>

      {/* </div> */}

      {/* Event Description */}
      <div className="space-y-4">
        <p className="leading-relaxed text-gray-700">
          On the occasion of the birthday of Nirankari Baba Hardev Singh Ji
          Maharaj on 23rd Feb 2021 and on 5th June 2010, 2011, 2012, we carried
          out a tree plantation and adoption drive along with Manas Lifestyle
          Resort at Igatpuri and various other parts of Maharashtra and India.
          During this initiative, numerous trees were planted to help build a
          better environment around us.
        </p>
        <p className="italic text-gray-600">
          Pradushan Andar ho ya bahar dono hi hanikarak hai – Nirankari Baba
          Hardev Singh Ji Maharaj
        </p>
      </div>

      {/* Navigation Links */}
      <div className="flex justify-between items-center mt-8">
        <a
          href="/our-activities/health/mask-distribution"
          className="flex items-center text-blue-600 font-semibold hover:underline"
        >
          <FaArrowLeft className="mr-2" /> Distribution of free masks to the
          underprivileged
        </a>
        <a
          href="/our-activities/health/free-eye-checkup"
          className="flex items-center text-blue-600 font-semibold hover:underline"
        >
          Free Eye Checkup Camp <FaArrowRight className="ml-2" />
        </a>
      </div>

      {/* Two-column section */}
      <div className="grid md:grid-cols-3 gap-12 mt-16">
        {/* About Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            About CARING HANDS SOCIAL SANSTHA
          </h2>
          <p className="leading-relaxed text-gray-700">
            THE CARING HANDS SOCIAL SANSTHA is a public charitable, secular
            trust, registered in Thane, Maharashtra. Founded in 2009, the
            organization has been dedicated to serving society through
            initiatives in healthcare, education, environment, and community
            welfare. Guided by its compassionate members, the trust continues to
            expand its outreach for sustainable social development.
          </p>
        </div>

        {/* Recent News Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent News</h2>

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
