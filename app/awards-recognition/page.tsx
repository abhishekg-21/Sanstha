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
export default function Awards() {
  return (
    <section className="bg-white text-gray-900 py-16 px-6 md:px-12">
      {/* Heading */}
      <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">
        Awards and Recognition
      </h2>

      {/* Certificates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {/* Certificate 1 */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
          <Image
            src="/images/cert-education.jpg"
            alt="शिक्षा संकल्प प्रमाणपत्र"
            width={400}
            height={300}
            className="w-full h-auto object-cover shadow"
          />
          <div className="p-4">
            <p className="text-sm text-gray-600 italic">
              शिक्षा संकल्प प्रमाणपत्र
              <br />
              Date: August 15, 2023 <br />
              ID: EDU-2023-CHSS-001
            </p>
          </div>
        </div>

        {/* Certificate 2 */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
          <Image
            src="/images/cert-nature.jpg"
            alt="Unite for Nature Pledge Certificate"
            width={400}
            height={300}
            className="w-full h-auto object-cover shadow"
          />
          <div className="p-4">
            <p className="text-sm text-gray-600 italic">
              Unite for Nature Pledge Certificate
              <br />
              Date: August 15, 2023 <br />
              ID: NATURE-2023-CHSS-002
            </p>
          </div>
        </div>

        {/* Certificate 3 */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
          <Image
            src="/images/cert-narcotics.jpg"
            alt="NARCOTICS CONTROL BUREAU Certificate"
            width={400}
            height={300}
            className="w-full h-auto object-cover shadow"
          />
          <div className="p-4">
            <p className="text-sm text-gray-600 italic">
              Say Yes to Life, No to Drugs Certificate
              <br />
              Date: August 15, 2023 <br />
              ID: NCB-2023-CHSS-003
            </p>
          </div>
        </div>
      </div>

      {/* Two-column section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* About */}
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            About CARING HANDS SOCIAL SANSTHA
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Caring Hands Social Sanstha is dedicated to serving humanity and
            nature through impactful initiatives. From healthcare to education
            and environmental awareness, our mission is to empower individuals
            and create a better ecosystem for generations to come.
          </p>
        </div>

        {/* Recent News */}
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Recent News</h3>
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
