"use client";
import React, { useState } from "react";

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

const boardMembers = [
  {
    name: "Vivek Kumar Singh (President)",
    bio: "Vivek Kumar Singh brings over 20 years of experience in social service, community development, and leadership. Under his guidance, the organization has expanded its outreach programs across Maharashtra and internationally. His vision emphasizes empowering underprivileged communities through education, healthcare, and environmental sustainability.",
  },
  {
    name: "Anjali Mehra (Vice President)",
    bio: "Anjali Mehra has extensive experience in healthcare initiatives and women empowerment projects. She has played a vital role in establishing free medical camps and vocational training programs for rural women, ensuring long-term social impact.",
  },
  {
    name: "Ramesh Patil (Treasurer)",
    bio: "With a strong background in finance and administration, Ramesh Patil ensures transparency and effective allocation of resources for maximum social impact. He oversees funding, audits, and the strategic distribution of charitable donations.",
  },
  {
    name: "Dr. Priya Nair (Secretary)",
    bio: "A medical professional with a passion for community health, Dr. Priya Nair has been instrumental in launching initiatives like free eye check-up camps and vaccination drives. Her expertise bridges healthcare with social outreach.",
  },
  {
    name: "Arun Sharma (Trustee)",
    bio: "Arun Sharma is actively engaged in environmental protection programs. He has led several tree plantation drives and awareness campaigns, promoting sustainability and conservation of natural resources.",
  },
  {
    name: "Neha Joshi (Trustee)",
    bio: "Specializing in child welfare and education, Neha Joshi works tirelessly to support underprivileged children with scholarships, mentoring programs, and after-school activities that enhance personal growth.",
  },
  {
    name: "Rajesh Gupta (Trustee)",
    bio: "Rajesh Gupta focuses on rural development initiatives, creating employment opportunities and infrastructure projects that improve the quality of life in marginalized communities.",
  },
  {
    name: "Sunita Deshmukh (Trustee)",
    bio: "An advocate for women's rights, Sunita Deshmukh has initiated multiple campaigns to raise awareness about gender equality and has worked closely with local communities to empower women through education and entrepreneurship.",
  },
];

export default function BoardMembersPage() {
  return (
    <div className="bg-white text-gray-800 px-6 md:px-16 lg:px-24 py-12 space-y-12">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-gray-900 mb-10">Board Members</h1>

      {/* Board Members Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {boardMembers.map((member, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg p-6 bg-gray-50 shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-blue-600 font-bold text-lg mb-3">
              {member.name}
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              {member.bio}
            </p>
          </div>
        ))}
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
            trust, registered in Thane, Maharashtra. Founded in 2009, the
            organization is committed to serving society through impactful
            projects in healthcare, education, environment, and community
            welfare. Guided by its compassionate board members, the trust
            continues to expand its initiatives for sustainable social
            development.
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
