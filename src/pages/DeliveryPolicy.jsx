import React, { useState } from "react";

const DeliveryPolicy = () => {
  const [activeSection, setActiveSection] = useState("coverage");

  const sections = [
    { id: "coverage", title: "Delivery Coverage" },
    { id: "time", title: "Delivery Time" },
    { id: "charges", title: "Delivery Charges" },
    { id: "cod", title: "Cash on Delivery" },
    { id: "tracking", title: "Order Tracking" },
    { id: "failed", title: "Failed Deliveries" },
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-orange-600 mb-4">
            Delivery Policy
          </h1>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
              <h2 className="text-xl font-semibold text-orange-600 mb-4">
                Delivery Policy
              </h2>
              <ul className="space-y-2">
                {sections.map((section) => (
                  <li key={section.id}>
                    <button
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-200 ${
                        activeSection === section.id
                          ? "bg-purple-100 text-orange-600 font-medium"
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
                  At Kathbiraly, we are dedicated to ensuring that your products
                  are delivered on time and in perfect condition. Please read
                  our delivery policy carefully:
                </p>

                <section
                  id="coverage"
                  className="py-6 border-b border-gray-100"
                >
                  <h2 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                    <span className="bg-purple-100 p-2 rounded-lg mr-3">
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
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </span>
                    Delivery Coverage
                  </h2>
                  <ul className="list-disc pl-5 space-y-2 text-gray-700">
                    <li>We deliver to all districts across Bangladesh.</li>
                    <li>
                      Within Dhaka City, delivery is provided through home
                      delivery.
                    </li>
                    <li>
                      For areas outside Dhaka, products are shipped via reliable
                      courier services.
                    </li>
                  </ul>
                </section>

                <section id="time" className="py-6 border-b border-gray-100">
                  <h2 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                    <span className="bg-purple-100 p-2 rounded-lg mr-3">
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
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </span>
                    Delivery Time
                  </h2>
                  <ul className="list-disc pl-5 space-y-2 text-gray-700">
                    <li>
                      <strong>Dhaka City:</strong> Orders are typically
                      delivered within 24–48 hours of confirmation.
                    </li>
                    <li>
                      <strong>Outside Dhaka:</strong> Orders are generally
                      delivered within 2–4 business days, depending on the
                      location.
                    </li>
                    <li>
                      Please note that delivery times may be affected by
                      unavoidable circumstances such as natural disasters,
                      political unrest, or transportation delays.
                    </li>
                  </ul>
                </section>

                <section id="charges" className="py-6 border-b border-gray-100">
                  <h2 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                    <span className="bg-purple-100 p-2 rounded-lg mr-3">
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
                          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </span>
                    Delivery Charges
                  </h2>
                  <ul className="list-disc pl-5 space-y-2 text-gray-700">
                    <li>
                      <strong>Dhaka City:</strong> Delivery charges start from
                      ৳60 (charges may vary depending on product size/weight).
                    </li>
                    <li>
                      <strong>Outside Dhaka:</strong> Courier charges start from
                      ৳130 (charges may vary depending on location and product
                      type).
                    </li>
                    <li>
                      Free delivery offers may apply for purchases above a
                      specified amount, subject to ongoing promotional
                      campaigns.
                    </li>
                  </ul>
                </section>

                <section id="cod" className="py-6 border-b border-gray-100">
                  <h2 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                    <span className="bg-purple-100 p-2 rounded-lg mr-3">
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
                          d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                    </span>
                    Cash on Delivery (COD)
                  </h2>
                  <ul className="list-disc pl-5 space-y-2 text-gray-700">
                    <li>
                      Customers may pay for their orders after receiving the
                      products via Cash on Delivery.
                    </li>
                    <li>
                      For deliveries outside Dhaka, courier representatives will
                      collect the payment upon delivery.
                    </li>
                  </ul>
                </section>

                <section
                  id="tracking"
                  className="py-6 border-b border-gray-100"
                >
                  <h2 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                    <span className="bg-purple-100 p-2 rounded-lg mr-3">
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
                    Order Tracking
                  </h2>
                  <ul className="list-disc pl-5 space-y-2 text-gray-700">
                    <li>
                      Once your order is confirmed, you will receive SMS, phone,
                      or email updates regarding delivery status.
                    </li>
                    <li>
                      Customers may also track their orders by contacting our
                      Customer Care Team.
                    </li>
                  </ul>
                </section>

                <section id="failed" className="py-6">
                  <h2 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                    <span className="bg-purple-100 p-2 rounded-lg mr-3">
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
                    Failed or Problematic Deliveries
                  </h2>
                  <p className="text-gray-700 mb-4">Delivery may fail if:</p>
                  <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                    <li>The customer provides an incorrect address.</li>
                    <li>The customer is unreachable by phone.</li>
                    <li>The customer refuses to accept the product.</li>
                  </ul>
                  <p className="text-gray-700">
                    If a product is received in a damaged condition, please
                    contact our Customer Care immediately for prompt assistance.
                  </p>
                </section>

                <hr className="my-8 border-gray-200" />

                <div className="bg-purple-50 rounded-xl p-6 text-center mt-10">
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

export default DeliveryPolicy;
