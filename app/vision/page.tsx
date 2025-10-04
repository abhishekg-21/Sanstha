"use client";

import Link from "next/link";
import Image from "next/image";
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
export default function VisionPage() {
  return (
    <div className="bg-white text-gray-800 px-6 md:px-16 lg:px-24 py-12 space-y-12">
      {/* Vision Heading */}
      <h1 className="text-4xl font-bold text-gray-900 mb-6">Vision</h1>

      {/* Vision Statement Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Text Block */}
        <div className="border border-green-300 rounded-lg p-6 bg-green-50">
          <p className="italic text-lg leading-relaxed font-sans">
            “We intend to serve the humanity and nature in the best possible
            ways and make lives easier. We at Caring Hands believe that every
            human is special and given an opportunity every man has the capacity
            to rise up and make a difference. Nature has a huge impact on
            mankind as it creates the right ecosystem to exist and we in our
            best possible power serve nature to create an ecosystem for mankind
            to exist.”
          </p>
        </div>

        {/* Image Block */}
        <div className="flex justify-center">
          <Image
            src="/image/vision.jpg" // 👉 replace with your image path
            alt="Hand holding plant sprout"
            width={500}
            height={350}
            className="rounded-lg shadow-md object-cover"
          />
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid md:grid-cols-3 gap-12 mt-16">
        {/* About Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            About CARING HANDS SOCIAL SANSTHA
          </h2>
          <p className="leading-relaxed text-gray-700">
            THE CARING HANDS SOCIAL SANSTHA is a public charitable, secular
            trust, registered in Thane, Maharashtra. Since its inception in
            2009, the organization has been dedicated to serving society and
            nature through impactful initiatives such as free medical camps,
            tree plantation drives, and distribution of essential resources to
            the underprivileged. Guided by a vision of compassion and service,
            the trust continues to work towards building a sustainable and
            inclusive future for all.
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
    </div>
  );
}
