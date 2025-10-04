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
export default function FreeEyeCheckupCamp() {
  return (
    <div className="bg-white text-gray-800 px-6 md:px-12 lg:px-20 py-12">
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold mb-2">
        Free Eye Checkup Camp
      </h1>

      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-8">
        CARING HAND SOCIAL SANSTHA &gt; Health Checkup and Medical Aid &gt; Free
        Eye Checkup Camp
      </p>

      {/* Main Image */}
      <div className="w-full mb-8">
        <Image
          src="/image/slider4.jpg"
          alt="Free Eye Checkup Camp"
          width={1200}
          height={600}
          className="object-cover mx-auto"
        />
      </div>

      {/* Event Description */}
      <div className="mb-12 leading-relaxed text-gray-700">
        <p className="mb-4">
          As an immense gratitude to the Indian police service we conducted a
          free eye checkup camp on <b>3rd June 2019</b>, where a free eye
          checkup to nearly <b>100 police officers</b> along with spectacle
          replacement to a few and also free cataract operation was made
          available to few police officers and their family members.
        </p>
        <p>
          This initiative aimed to recognize the invaluable service of our
          police personnel and to contribute towards their health and wellbeing.
        </p>
      </div>

      {/* Previous Navigation */}
      <div className="mb-12">
        <Link
          href="/our-activities/tree-plantaion/tree-plantation-drive"
          className="text-blue-600 hover:underline flex items-center gap-2"
        >
          ← Tree Plantation and Adoption Drive
        </Link>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* About Section */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-gray-900">
            About CARING HANDS SOCIAL SANSTHA
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Caring Hands Social Sanstha is a non-profit organization dedicated
            to improving lives through health, education, and environmental
            initiatives. We believe in collective efforts to create meaningful
            change and bring hope to communities in need.
          </p>
        </div>

        {/* Recent News */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-gray-900">Recent News</h2>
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
  );
}
