import React from "react";
import { Leaf, HandHeart, MessageSquare, ArrowRight } from "lucide-react";

// Mock data for the Recent News section
const mockNews = [
  {
    id: 1,
    title: "Free Eye Checkup Camp Success",
    date: "Sep 09, 2023",
    comments: 0,
    imageUrl: "/image/slider2-1.jpg",
  },
  {
    id: 2,
    title: "Tree Plantation and Adoption Drive",
    date: "Aug 21, 2023",
    comments: 5,
    imageUrl: "/image/slider4.jpg",
  },
  {
    id: 3,
    title: "Empowering Women through Skill Training",
    date: "Jul 15, 2023",
    comments: 2,
    imageUrl: "/image/slider5.jpg",
  },
];

const DonationPage = () => {
  const focusRingClasses =
    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-4 focus-visible:ring-offset-white motion-safe:transition-colors motion-safe:duration-300 rounded-xl";

  return (
    <section id="how-to-give" className="bg-white py-12 sm:py-20 font-sans">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* --- Top Section: How to Give & CSR Message --- */}
        <div className="md:grid md:grid-cols-2 md:gap-x-12 lg:gap-x-16">
          {/* Left Column: Monetary Gifts & Bullet Points */}
          <div>
            <h2 className="text-3xl font-extrabold text-indigo-500 tracking-tight">
              HOW TO GIVE ?
            </h2>
            <h3 className="mt-6 text-xl font-bold text-gray-900 tracking-tight">
              MONETARY GIFTS
            </h3>
            <ul className="mt-4 space-y-2 text-gray-600 list-inside list-disc">
              <li>As an Individual</li>
              <li>As a Corporate</li>
              <li>As a society / foundation</li>
            </ul>
          </div>

          {/* Right Column: CSR and Partnership Message */}
          <div className="mt-10 md:mt-0">
            <div className="bg-gray-50 p-6 sm:p-8 rounded-xl border border-gray-100 shadow-lg">
              <p className="text-lg leading-relaxed text-gray-700">
                With the rising awareness towards corporate social
                responsibility we understand that our corporate counterparts
                look for a support system towards the upliftment of the society.
                Hence we are here looking forward to tie-up with the corporate’s
                and join hands with them for the upliftment of the society in
                various domains such as **tree plantation**, **blood donation**,
                **cleanliness drive**, **medical aid for the underprivileged**,
                **women empowerment**, etc.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 border-t pt-8 border-gray-100">
          {/* Tax Deductible Statement */}
          <p className="text-lg sm:text-xl font-semibold text-center text-indigo-600 p-4 bg-indigo-50/50 rounded-xl shadow-inner">
            Donations made to Yog Dhyan Foundation are tax deductible u/s 80G
            (5) (vi) of Income Tax Act, 1961.
          </p>
        </div>

        {/* --- Center Section: Donate CTA and Instructions --- */}
        <div className="mt-12 sm:mt-16 flex flex-col items-center text-center">
          {/* Donate Now Button */}
          <a
            href="#donate-form"
            aria-label="Click here to donate now"
            className={`inline-flex items-center justify-center gap-3 bg-indigo-600 hover:from-emerald-600 hover:to-indigo-700 text-white font-extrabold text-xl py-4 px-10 rounded-full shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-600/60 transition-all duration-300 ease-out ${focusRingClasses} focus-visible:ring-emerald-500`}
          >
            <HandHeart className="h-6 w-6" aria-hidden="true" />
            Donate Now
          </a>

          {/* Donation Instructions and Notes */}
          <div className="mt-10 max-w-2xl space-y-6 text-left">
            {/* Online Process */}
            <div className="text-gray-700 text-base">
              <p className="font-semibold text-gray-900 mb-2">
                Online Donation Process:
              </p>
              <p>
                You can donate online through Debit Card, Credit Card, Net
                Banking, e-wallets, UPI by clicking on the **Donate Now** button
                above. YDF affiliated with **PayU** for accepting online
                donation.
              </p>
            </div>

            {/* Convenience Fee Note */}
            <p className="text-sm font-bold text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
              <span className="text-red-800">Please Note:</span> Convenience Fee
              will be charged by PayU (Payment Gateway Service Provider) and is
              deducted from the final amount received by the organization.
            </p>

            {/* Cheque/DD Details */}
            <div className="text-gray-700 text-base">
              <p className="font-semibold text-gray-900 mb-2">
                Cheque/DD Donations:
              </p>
              <p>
                Cheque/DD should be in favor of **CARING HAND SOCIAL SANSTHA**
                payable at Mumbai. Please mail the cheque to our registered
                address.
              </p>
            </div>

            {/* Contact for Queries */}
            <div className="text-gray-700 text-base">
              <p className="font-semibold text-gray-900 mb-2">
                In case of any query:
              </p>
              <p>
                Please connect with us on **
                <a
                  href="tel:+919867117565"
                  className="text-indigo-600 hover:text-indigo-800"
                >
                  +91-9867117565
                </a>
                ** or email us at **
                <a
                  href="mailto:caringhandsocialsanstha@gmail.com"
                  className="text-indigo-600 hover:text-indigo-800"
                >
                  caringhandsocialsanstha@gmail.com
                </a>
                **.
              </p>
            </div>
          </div>
        </div>

        {/* --- Bottom Section: About & News (Two Columns on Desktop) --- */}
        <div className="mt-20 border-t pt-10 border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: About Section (Takes 2/3 space on desktop) */}
          <div className="">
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
          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <h3 className="text-2xl font-extrabold text-gray-900 border-b border-gray-200 pb-3 mb-6">
              Recent News
            </h3>
            <div className="space-y-6">
              {mockNews.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.imageUrl}
                    alt={`Thumbnail for ${item.title}`}
                    className="w-20 h-20 flex-shrink-0 object-cover rounded-lg shadow-md"
                  />
                  {/* Details */}
                  <div className="flex flex-col justify-center">
                    <a
                      href={`#news-${item.id}`}
                      className="text-base font-semibold text-gray-800 hover:text-indigo-600 transition-colors leading-snug"
                    >
                      {item.title}
                    </a>
                    <div className="mt-1 flex items-center justify-between text-sm text-gray-500">
                      <span>{item.date}</span>
                      <div className="flex items-center gap-1">
                        <MessageSquare size={14} />
                        <span>{item.comments}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <a
              href="#all-news"
              className="mt-6 inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-800 transition-colors"
            >
              View All News <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationPage;
