import { Linkedin, Mail, MapPin, MapPinCheck, Phone } from "lucide-react";
import React, { useState } from "react";
import { BsInstagram, BsTwitter, BsTwitterX, BsYoutube } from "react-icons/bs";
import { CgInstagram, CgYoutube } from "react-icons/cg";
import { FaFacebook } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaYoutube, FaCcVisa } from "react-icons/fa";
import { FaLinkedin, FaTiktok, FaXTwitter } from "react-icons/fa6";
import { createContact } from "../api/contact_us";
import Swal from "sweetalert2";

const ContactUs = () => {
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log("Message sent:", formData);
    setLoading(true);
    setSuccessMsg("");
    setFieldErrors({ fullName: "", email: "", phone: "", message: "" });

    let errors = {};

    // validation
    if (!formData.fullName.trim()) {
      errors.fullName = "Name is required";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Enter a valid email";
    }
    if (!formData.phone.trim()) {
      errors.phone = "Phone is required";
    } else if (!/^(\+8801[3-9][0-9]{8}|01[3-9][0-9]{8})$/.test(formData.phone.trim())) {
      errors.phone = "Enter a valid Bangladeshi phone number";
    }

    if (!formData.message.trim()) {
      errors.message = "Message is required";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setLoading(false);
      return;
    }

    try {
      const response = await createContact({
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      });
      // console.log("Api Response", response);
      setSuccessMsg("Message sen successfully");

      setTimeout(() => {
        setSuccessMsg("");
      }, 1500);
      if (response.statusCode === 200) {
        Swal.fire({
          icon: "success",
          title: "Success",
          text: "Your message has been sent successfully!",
          confirmButtonColor: "#f97316", // Orange color
        });
      }

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error("Error sending message:", error);
      setFieldErrors("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Default map coordinates for Kathbiraly Office in Dhaka (example)
  const mapCoordinates = {
    lat: 23.8103, // Latitude for Dhaka, Bangladesh
    lng: 90.4125, // Longitude for Dhaka, Bangladesh
  };
  return (
    <div className=" flex flex-col items-center p-4 sm:p-6 md:p-8 ">
      {/* Map Section */}
      <div className="w-full max-w-7xl bg-white rounded-3xl shadow-xl overflow-hidden mb-8 h-80 sm:h-96">
        {/* Using an iframe for Google Maps embed as google-map-react caused compilation issues */}
        <iframe
          title="Kathbiraly Office Location"
          src={`https://maps.google.com/maps?q=${mapCoordinates.lat},${mapCoordinates.lng}&hl=en&z=14&output=embed`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        {/* <a href={`https://www.google.com/maps/search/?api=1&query=${mapCoordinates.lat},${mapCoordinates.lng}`} target="_blank" rel="noopener noreferrer" className="block text-center text-blue-600 hover:underline py-2">
                    View larger map
                </a> */}
      </div>

      <div className="w-full max-w-7xl bg-white rounded-3xl shadow-xl p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row gap-8 md:gap-12">
        {/* Left Section: Send Message Form */}
        <div className="md:w-1/2">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 border-b-2 border-orange-500 pb-2">
            Send Message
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
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your Full Name"
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-orange-500 transition-colors"
              />
              {fieldErrors.fullName && (
                <p className="text-red-500 text-sm mt-1">
                  {fieldErrors.fullName}
                </p>
              )}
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
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your Email"
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-orange-500 transition-colors"
              />
              {fieldErrors.email && (
                <p className="text-red-500 text-sm mt-1">{fieldErrors.email}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="phone"
                className="block text-gray-700 font-medium mb-2"
              >
                Phone:
              </label>
              <input
                type="phone"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-orange-500 transition-colors"
              />
              {fieldErrors.phone && (
                <p className="text-red-500 text-sm mt-1">{fieldErrors.phone}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-gray-700 font-medium mb-2"
              >
                Message:
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message"
                rows="5"
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-orange-500 transition-colors resize-y"
              ></textarea>
              {fieldErrors.message && (
                <p className="text-red-500 text-sm mt-1">
                  {fieldErrors.message}
                </p>
              )}
            </div>
            <button type="submit" className="btn-primary w-full">
              {loading ? "Sending..." : "Send Message"}
            </button>
            {/* {successMsg && <p className="text-green-600">{successMsg}</p>}
            {errorMsg && <p className="text-red-600">{errorMsg}</p>} */}
            {/* ✅ Error message */}

            {/* ✅ Success message */}
            {successMsg && (
              <p className="text-green-600 text-sm font-medium">{successMsg}</p>
            )}
          </form>
        </div>

        {/* Right Section: Get In Touch */}
        <div className="md:w-1/2">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 border-b-2 border-orange-500 pb-2">
            Get In Touch
          </h2>
          <div className="space-y-4 text-gray-700">
            <p className="flex items-start">
              <MapPinCheck
                size={24}
                className="text-orange-500 mr-3 flex-shrink-0 mt-1"
              />
              <strong className="block">Address:</strong> #30-32, Road 10,
              Sector 15, Uttara 1230 Dhaka
            </p>
            <p className="flex items-start">
              <Phone
                size={24}
                className="text-orange-500 mr-3 flex-shrink-0 mt-1"
              />
              <strong className="block">Contact Number:</strong>{" "}
              <a
                href="tel:+8801758241541"
                className="text-blue-600 hover:underline"
              >
                +8801758-241541
              </a>
            </p>
            <p className="flex items-start">
              <Mail
                size={24}
                className="text-orange-500 mr-3 flex-shrink-0 mt-1"
              />
              <strong className="block">Email Address:</strong>{" "}
              <a
                href="mailto:info@kathbiraly.com"
                className="text-blue-600 hover:underline"
              >
                info@kathbiraly.com
              </a>
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Stay connected with Kathbiraly
            </h3>
            <div className="flex gap-4 mt-2">
              <a
                href="https://web.facebook.com/kathbiralyofficialpage"
                aria-label="Facebook"
                className="w-9 h-9 flex items-center justify-center bg-orange-400 rounded-full hover:bg-orange-600 transition"
                target="_blank"
              >
                <FaFacebookF className="text-sm" />
              </a>
              <a
                href="https://www.linkedin.com/company/kathbiraly"
                aria-label="Facebook"
                className="w-9 h-9 flex items-center justify-center bg-orange-400 rounded-full hover:bg-orange-600 transition"
                target="_blank"
              >
                <FaLinkedin className="text-sm" />
              </a>
              <a
                href="https://www.instagram.com/kathbiraly.official/"
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center bg-orange-400 rounded-full hover:bg-orange-600 transition"
                target="_blank"
              >
                <FaInstagram className="text-sm" />
              </a>
              <a
                href="https://www.youtube.com/@KathBiraly.Official"
                aria-label="YouTube"
                className="w-9 h-9 flex items-center justify-center bg-orange-400 rounded-full hover:bg-orange-600 transition"
                target="_blank"
              >
                <FaYoutube className="text-sm" />
              </a>
              <a
                href="https://www.tiktok.com/@kathbiraly.official"
                aria-label="YouTube"
                className="w-9 h-9 flex items-center justify-center bg-orange-400 rounded-full hover:bg-orange-600 transition"
                target="_blank"
              >
                <FaTiktok className="text-sm" />
              </a>
              <a
                href="https://x.com/kathbiraly"
                aria-label="YouTube"
                className="w-9 h-9 flex items-center justify-center bg-orange-400 rounded-full hover:bg-orange-600 transition"
                target="_blank"
              >
                <FaXTwitter className="text-sm" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
