import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { createCampaign } from "../api/campaign";

const CampaignForm = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [q1, setQ1] = useState("");
  const [q2, setQ2] = useState("");
  const [q3, setQ3] = useState("");
  const [q4, setQ4] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name,
      phone,
      email,
      address,
      answer1: q1,
      answer2: q2,
      answer3: q3,
      answer4: q4,
    };
    // console.log("Form Data:", payload); // Debugging log

    try {
      const response = await createCampaign(payload);
      console.log("Server Response:", response);

      Swal.fire({
        title: "Success!",
        text: "Your campaign form has been submitted.",
        icon: "success",
        showConfirmButton: false,
        showCloseButton: true,
        html: `
        <button id="custom-btn" class="swal2-confirm swal2-styled" style="background:#f97316">
          Buy Now
        </button>
      `,
        didOpen: () => {
          const customBtn = document.getElementById("custom-btn");
          if (customBtn) {
            customBtn.addEventListener("click", () => {
              window.open(
                "https://i.ibb.co/1Y8ZmjCH/88bab7f03dd26429e8ce00f700e45e9571204cb7.jpg",
                "_blank"
              );
            });
          }
        },
      });

      // ফর্ম রিসেট
      setName("");
      setPhone("");
      setEmail("");
      setAddress("");
      setQ1("");
      setQ2("");
      setQ3("");
      setQ4("");
    } catch (error) {
      console.error("Error submitting form:", error);
      Swal.fire({
        title: "Error!",
        text: "Something went wrong while submitting your form.",
        icon: "error",
      });
    }
  };

  return (
    <div className="w-full max-w-7xl bg-white rounded-3xl shadow-xl p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row gap-8 md:gap-12 items-center justify-center">
      {/* Left Section: Send Message Form */}
      <div className="md:w-1/2">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-300 pb-2">
          Campaign Form
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="fullName"
              className="block text-gray-700 font-medium mb-2"
            >
              Full Name:
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-orange-500 transition-colors"
              required
            />
          </div>
          <div>
            <label
              htmlFor="phoneNumber"
              className="block text-gray-700 font-medium mb-2"
            >
              Phone Number:
            </label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number"
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-orange-500 transition-colors"
              required
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-gray-700 font-medium mb-2"
            >
              Email:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email....."
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-orange-500 transition-colors"
              required
            />
          </div>
          <div>
            <label
              htmlFor="address"
              className="block text-gray-700 font-medium mb-2"
            >
              address:
            </label>
            <input
              type="text"
              id="address"
              name="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="address....."
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-orange-500 transition-colors"
              required
            />
          </div>
          <div className="border-2 border-gray-300 rounded-lg p-4 space-y-4">
            <div>
              <label
                htmlFor="q1"
                className="block text-gray-700 font-medium mb-2"
              >
                Question 1:
              </label>
              <input
                type="text"
                id="q1"
                name="q1"
                value={q1}
                onChange={(e) => setQ1(e.target.value)}
                placeholder="Answer....."
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-orange-500 transition-colors"
                required
              />
            </div>

            <div>
              <label
                htmlFor="q2"
                className="block text-gray-700 font-medium mb-2"
              >
                Question 2:
              </label>
              <input
                type="text"
                id="q2"
                name="q2"
                value={q2}
                onChange={(e) => setQ2(e.target.value)}
                placeholder="Answer....."
                className="w-full px-4 py-3 rounded-lg border-1 border-gray-200 focus:outline-none focus:border-orange-500 transition-colors"
                required
              />
            </div>
            <div>
              <label
                htmlFor="q3"
                className="block text-gray-700 font-medium mb-2"
              >
                Question 3:
              </label>
              <input
                type="text"
                id="q3"
                name="q3"
                value={q3}
                onChange={(e) => setQ3(e.target.value)}
                placeholder="Answer....."
                className="w-full px-4 py-3 rounded-lg border-1 border-gray-200 focus:outline-none focus:border-orange-500 transition-colors"
                required
              />
            </div>
            <div>
              <label
                htmlFor="q4"
                className="block text-gray-700 font-medium mb-2"
              >
                Question 4:
              </label>
              <input
                type="text"
                id="q4"
                name="q4"
                value={q4}
                onChange={(e) => setQ4(e.target.value)}
                placeholder="Answer....."
                className="w-full px-4 py-3 rounded-lg border-1 border-gray-200 focus:outline-none focus:border-orange-500 transition-colors"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-primary w-full">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default CampaignForm;
