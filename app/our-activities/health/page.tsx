"use client";

import Image from "next/image";
import Link from "next/link";
import { FaRegCommentDots } from "react-icons/fa";
import {
  Phone,
  MapPin,
  Mail,
  HandHeart,
  MessageSquare,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
export default function HealthCheckupPage() {
  return (
    <section className="bg-white text-gray-800 px-6 md:px-16 lg:px-24 py-12 space-y-12">
      {/* Page Heading */}
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Health Checkup and Medical Aid
      </h1>

      {/* Activity Cards */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Card 1 */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden flex flex-col">
          <div className="relative h-56">
            <Image
              src="/image/slider4.jpg"
              alt="Free Eye Checkup Camp"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6 flex flex-col justify-between flex-1">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Free Eye Checkup Camp
              </h2>
              <p className="text-gray-700 mb-4">
                As an immense gratitude to the Indian police service we
                organized a free eye checkup camp, ensuring proper healthcare
                support for our frontline heroes.
              </p>
            </div>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <Link
                href="./health/free-eye-checkup"
                className="text-blue-600 font-semibold hover:underline"
              >
                Read More
              </Link>
              <div className="flex gap-4">
                <span>chss</span>
                <span>September 13, 2023</span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden flex flex-col">
          <div className="relative h-56">
            <Image
              src="/image/slider2-1.jpg"
              alt="Distribution of Free Masks"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6 flex flex-col justify-between flex-1">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Distribution of Free Masks
              </h2>
              <p className="text-gray-700 mb-4">
                Due to the rising cases of Covid in the year, we distributed
                free masks to the underprivileged to safeguard them from
                infection and promote public health.
              </p>
            </div>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <Link
                href="./health/mask-distribution"
                className="text-blue-600 font-semibold hover:underline"
              >
                Read More
              </Link>
              <div className="flex gap-4">
                <span>chss</span>
                <span>September 13, 2023</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Two-column Section */}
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
