import React from "react";

const AboutUs = () => {
  return (
    <div className="flex items-center justify-center p-4 sm:p-6 md:p-8 ">
      <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 lg:p-10 max-w-6xl w-full">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
          About Us – <span className="text-orange-600">Kathbiraly</span>
        </h1>

        <p className="text-gray-700 leading-relaxed mb-8">
          Welcome to <strong className="text-gray-800">Kathbiraly</strong>, your
          trusted online destination for premium gadgets and tech accessories in
          Bangladesh. We are passionate about bringing you the latest and most
          innovative gadgets, ensuring your life stays connected, convenient,
          and cutting edge.
        </p>

        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
          Our Mission
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          At <strong className="text-gray-800">Kathbiraly</strong>, we strive to
          simplify technology and make it accessible to everyone. Our mission is
          to deliver high-quality products that enhance your daily life, all
          while providing an exceptional shopping experience.
        </p>

        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
          What We Offer
        </h2>
        <ul className="list-disc list-inside space-y-3 text-gray-700 mb-8 ml-4">
          <li>
            <strong className="text-gray-800">
              Diverse Range of Products:
            </strong>{" "}
            From smartphones and smartwatches to accessories and home tech, we
            handpick gadgets that meet the needs of tech enthusiasts and
            everyday users alike.
          </li>
          <li>
            <strong className="text-gray-800">Reliability and Quality:</strong>{" "}
            We prioritize authentic, top-quality products, ensuring you get the
            best value for your money.
          </li>
          <li>
            <strong className="text-gray-800">
              Exceptional Customer Support:
            </strong>{" "}
            Your satisfaction is our priority. Our dedicated team is here to
            assist you at every step of your shopping journey.
          </li>
        </ul>

        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
          Why Choose Kathbiraly?
        </h2>
        <ul className="list-disc list-inside space-y-3 text-gray-700 mb-8 ml-4">
          <li>
            <strong className="text-gray-800">Convenient Shopping:</strong>{" "}
            Explore and shop from the comfort of your home with our
            user-friendly platform.
          </li>
          <li>
            <strong className="text-gray-800">Fast & Secure Delivery:</strong>{" "}
            Receive your orders quickly and safely, no matter where you are in
            Bangladesh.
          </li>
          <li>
            <strong className="text-gray-800">
              Customer-Centric Approach:
            </strong>{" "}
            We value your feedback and are committed to constantly improving
            your experience.
          </li>
        </ul>

        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
          Trade License & TIN Information
        </h2>
        <ul className="list-disc list-inside space-y-3 text-gray-700 mb-8 ml-4">
          <li>Taxpayer’s Identification Number (TIN): 673906165849</li>
        </ul>

        <p className="text-gray-700 leading-relaxed text-center font-medium">
          Thank you for choosing{" "}
          <strong className="text-gray-800">Kathbiraly</strong>. Together, let’s
          embrace the future of technology!
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
