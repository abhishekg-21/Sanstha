"use client";

import Image from "next/image";
import { FaRegCommentDots } from "react-icons/fa";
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
export default function TreePlantationList() {
  return (
    <section className="bg-white text-gray-800 px-6 md:px-16 lg:px-24 py-12 space-y-12">
      {/* Heading */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Tree Plantation
        </h1>
      </div>

      {/* Featured Activity Card */}
      <div className="flex flex-col md:flex-row bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden">
        {/* Thumbnail */}
        <div className="relative md:w-1/3 h-64 md:h-auto">
          <Image
            src="/images/tree-plantation.jpg"
            alt="Tree Plantation and Adoption Drive"
            fill
            className="object-cover"
          />
        </div>

        {/* Activity Info */}
        <div className="p-6 flex flex-col justify-between md:w-2/3">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Tree Plantation and Adoption Drive
            </h2>
            <p className="text-gray-700 mb-4">
              On the occasion of the birthday of Nirankari Baba Hardev Singh Ji
              Maharaj, we carried out a tree plantation and adoption drive to
              plant trees for a better environment in Igatpuri and other parts
              of Maharashtra and India.
            </p>
          </div>
          <div className="flex flex-wrap items-center text-gray-500 text-sm gap-4">
            <Link
              href="./tree-plantaion/tree-plantation-drive"
              className="text-blue-600 font-semibold hover:underline"
            >
              Read More
            </Link>
            <span>chss</span>
            <span>September 13, 2023</span>
          </div>
        </div>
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
            welfare.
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
