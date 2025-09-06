import React, { useState } from "react";
import { Link } from "react-router-dom";

const TermsCondition = () => {
  const [activeSection, setActiveSection] = useState("modifications");

  const sections = [
    { id: "modifications", title: "Modifications to Terms" },
    { id: "use-of-site", title: "Use of the Site" },
    { id: "products", title: "Products & Services" },
    { id: "orders", title: "Orders & Payments" },
    { id: "delivery", title: "Delivery & Shipping" },
    { id: "returns", title: "Returns & Refunds" },
    { id: "liability", title: "Limitation of Liability" },
    { id: "property", title: "Intellectual Property" },
    { id: "law", title: "Governing Law" },
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-orange-600 mb-4">
            Terms & Conditions
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Please read these terms carefully before using our website. By
            accessing our site, you agree to be bound by these terms.
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
              <h2 className="text-xl font-semibold text-orange-600 mb-4">
                On this page
              </h2>
              <ul className="space-y-2">
                {sections.map((section) => (
                  <li key={section.id}>
                    <button
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-200 ${
                        activeSection === section.id
                          ? "bg-indigo-100 text-orange-600 font-medium"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {section.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-8 md:p-12">
                <p className="text-lg text-gray-700 mb-8">
                  Welcome to
                  <strong className="text-indigo-600">
                    <Link to="/"> kathbiraly.com </Link>
                  </strong>
                  (hereinafter referred to as "we", "us", "our" or
                  "Kathbiraly"). Please read these Terms & Conditions carefully
                  before using this website (the "Site"). By accessing or using
                  the Site, you acknowledge and agree to be bound by these Terms
                  & Conditions (the "User Agreement"). If you do not agree with
                  any of these terms, please do not access, register with, or
                  use this Site.
                </p>

                <p className="bg-indigo-50 p-4 rounded-lg border-l-4 text-orange-600 italic text-gray-700 mb-10">
                  This Site is owned and operated by Kathbiraly E-commerce Zone.
                </p>

                <section
                  id="modifications"
                  className="py-6 border-b border-gray-100"
                >
                  <h2 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                    <span className="bg-indigo-100 p-2 rounded-lg mr-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-orange-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                    </span>
                    Modifications to Terms
                  </h2>
                  <p className="text-gray-700">
                    We reserve the right to change, modify, add, or remove
                    portions of these Terms & Conditions at any time without
                    prior notice. Any changes will be effective once posted on
                    the Site. It is your responsibility to check these Terms &
                    Conditions periodically for updates. Continued use of the
                    Site after changes have been posted shall be deemed as
                    acceptance of those changes.
                  </p>
                </section>

                <section
                  id="use-of-site"
                  className="py-6 border-b border-gray-100"
                >
                  <h2 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                    <span className="bg-indigo-100 p-2 rounded-lg mr-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-orange-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </span>
                    Use of the Site
                  </h2>
                  <ul className="list-disc pl-5 space-y-2 text-gray-700">
                    <li>You may use this Site for lawful purposes only.</li>
                    <li>
                      You agree not to misuse the Site, engage in fraudulent
                      activity, or violate any applicable laws and regulations.
                    </li>
                    <li>
                      Any breach of these Terms may result in termination of
                      your access to the Site.
                    </li>
                  </ul>
                </section>

                <section
                  id="products"
                  className="py-6 border-b border-gray-100"
                >
                  <h2 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                    <span className="bg-indigo-100 p-2 rounded-lg mr-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-orange-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                        />
                      </svg>
                    </span>
                    Products & Services
                  </h2>
                  <p className="text-gray-700">
                    We strive to display accurate descriptions, images, and
                    prices of all products offered. However, occasional errors
                    may occur, and we reserve the right to correct them at any
                    time.
                  </p>
                  <p className="text-gray-700">
                    Availability of products and services is subject to change
                    without notice.
                  </p>
                  <p className="text-gray-700">
                    We reserve the right to limit quantities or discontinue
                    products at our sole discretion.
                  </p>
                </section>

                <section id="orders" className="py-6 border-b border-gray-100">
                  <h2 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                    <span className="bg-indigo-100 p-2 rounded-lg mr-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-orange-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                        />
                      </svg>
                    </span>
                    Orders & Payments
                  </h2>
                  <p className="text-gray-700">
                    All orders placed on the Site are subject to acceptance and
                    confirmation.
                  </p>
                  <p className="text-gray-700">
                    You must provide accurate and complete information when
                    placing an order.
                  </p>
                  <p className="text-gray-700">
                    We accept multiple forms of payment; however, Kathbiraly
                    reserves the right to refuse or cancel any order if fraud or
                    unauthorized transactions are suspected.
                  </p>
                </section>

                <section
                  id="delivery"
                  className="py-6 border-b border-gray-100"
                >
                  <h2 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                    <span className="bg-indigo-100 p-2 rounded-lg mr-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-orange-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                    Delivery & Shipping
                  </h2>
                  <p className="text-gray-700">
                    Delivery timelines vary depending on location and product
                    availability.
                  </p>
                  <p className="text-gray-700">
                    Risk of loss or damage passes to you upon delivery of the
                    product.
                  </p>
                  <p className="text-gray-700">
                    Additional delivery policies may apply (see Delivery Policy
                    section separately).
                  </p>
                </section>

                <section id="returns" className="py-6 border-b border-gray-100">
                  <h2 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                    <span className="bg-indigo-100 p-2 rounded-lg mr-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-orange-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        />
                      </svg>
                    </span>
                    Returns & Refunds
                  </h2>
                  <p className="text-gray-700">
                    Returns and refunds are subject to our Return & Refund
                    Policy, which is available on the Site.
                  </p>
                  <p className="text-gray-700">
                    Products must be returned in unused and original condition
                    unless defective.
                  </p>
                </section>

                <section
                  id="liability"
                  className="py-6 border-b border-gray-100"
                >
                  <h2 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                    <span className="bg-indigo-100 p-2 rounded-lg mr-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-orange-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                      </svg>
                    </span>
                    Limitation of Liability
                  </h2>
                  <p className="text-gray-700">
                    Kathbiraly shall not be liable for any indirect, incidental,
                    or consequential damages arising from the use of the Site or
                    products purchased.
                  </p>
                  <p className="text-gray-700">
                    Our liability, if any, shall not exceed the total amount
                    paid by you for the product(s) in question.
                  </p>
                </section>

                <section
                  id="property"
                  className="py-6 border-b border-gray-100"
                >
                  <h2 className="text-2xl font-bold text-orange-600  mb-4 flex items-center">
                    <span className="bg-indigo-100 p-2 rounded-lg mr-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-orange-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </span>
                    Intellectual Property
                  </h2>
                  <p className="text-gray-700">
                    All content on this Site, including logos, images, text,
                    graphics, and software, are the property of Kathbiraly or
                    its licensors. Unauthorized reproduction, distribution, or
                    use of content is strictly prohibited.
                  </p>
                </section>

                <section id="law" className="py-6">
                  <h2 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                    <span className="bg-indigo-100 p-2 rounded-lg mr-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-orange-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                    </span>
                    Governing Law
                  </h2>
                  <p className="text-gray-700">
                    These Terms & Conditions shall be governed by and construed
                    under the laws of Bangladesh. Any disputes shall be subject
                    to the exclusive jurisdiction of the courts in Dhaka,
                    Bangladesh.
                  </p>
                </section>

                <hr className="my-8 border-gray-200" />

                <div className="bg-indigo-50 rounded-xl p-6 text-center mt-10">
                  <p className="text-lg font-medium text-orange-600">
                    ✨ Kathbiraly — Trust in Every Package.
                  </p>
                  <p className="text-gray-600 mt-2">
                    Last updated: September 3, 2025
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsCondition;
