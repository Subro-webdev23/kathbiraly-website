import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { createCampaign } from "../../api/campaign";
import { campaignsData } from "../../api/campaignPopup";

const CampaignForm = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [trips, setTrips] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [loading, setLoading] = useState(false);
  const [campaigns, setCampaigns] = useState([]);

  // campaignsPopup data
  useEffect(() => {
    const fetchCampaignsPopup = async () => {
      try {
        const res = await campaignsData(); // API call
        console.log("API Response:", res);
        setCampaigns(res.data); //
      } catch (error) {
        console.error("Error fetching campaigns:", error);
      }
    };
    fetchCampaignsPopup();
  }, []);

  const lastCampaign =
    campaigns.length > 0 ? campaigns[campaigns.length - 1] : null;

  // const fullImageUrl = campaigns[0]?.campaignProducts?.[0]?.product
  //   ?.CheckoutDiscountImage
  //   ? `http://18.141.225.53:3000/${campaigns[0].campaignProducts[0].product.CheckoutDiscountImage}`
  //   : null;

  const fullImageUrl = lastCampaign?.checkoutImage
    ? `http://18.141.225.53:3000/${lastCampaign.checkoutImage}`
    : null;

  const productId = lastCampaign?.campaignProducts[0].productId;
  // const products = campaigns[]?.campaignProducts || [];

  console.log("productId d", productId);
  const handleBuyNowClick = () => {
    if (productId) {
      window.location.href = `/product-details/${productId}`;
    } else {
      console.error("Product ID not found!");
    }
  };

  const validatePhone = (value) => {
    const phoneRegex = /^01[0-9]{9}$/;
    setPhone(value);
    if (!phoneRegex.test(value)) {
      setPhoneError("Please enter a valid Bangladeshi phone number");
    } else {
      setPhoneError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    if (phoneError || !phone) {
      Swal.fire({
        title: "Validation Error!",
        text: "Please fix phone number before submitting.",
        icon: "warning",
      });
      setLoading(false);
      return;
    }

    const payload = {
      name,
      phone,
      email,
      address,
      trips,
    };
    // console.log("Form Data:", payload); // Debugging log

    try {
      const response = await createCampaign(payload);
      console.log("Server Response:", response);

      Swal.fire({
        html: `
    <div style="position:relative; display:block; margin:0; padding:0; text-align:center;">
      <!-- Title -->
      <h2 style="  font-size: 25px;  font-weight: bold; color: white; padding:17px; background: linear-gradient(to right, #EE5D20, #FF8717);  border-radius: 5px 5px 0 0;">
        Thank You. Submitted
      </h2>

      <!-- Image -->
      <img 
        src="${fullImageUrl || "fallback-image.jpg"}"
         onclick="handleImageClick()"
        style="width:500px;  display:block; margin:0;height: 400px; object-fit: cover; border-radius: 0 0 5px 5px; "
      />

      <!-- Buttons -->
      <div style="display:flex; ">
        <button id="thank-you-btn" 
          style="flex:1; background:#EE5D20; color:white; padding:10px 0; border-right:1px solid black;  cursor:pointer; border-radius: 0 0 0 5px; ">
          Thank You
        </button>
        <button  id="buy-now-btn"   style="flex:1; background:#FF8717; color:white; padding:10px 0;   cursor:pointer;border-radius: 0 0 5px 0; border-left: 1px solid black" >Buy Now</button>
      </div>
    </div>
  `,
        showConfirmButton: false,
        showCloseButton: true,
        background: "transparent", // pure look
        customClass: {
          popup:
            "!p-0 !m-0 !shadow-none !bg-transparent !rounded-none !w-auto !h-auto",
          htmlContainer: "!p-0 !m-0",
          closeButton: "!text-red-600 !text-[40px]",
        },
        willOpen: () => {
          const closeBtn = document.querySelector(".swal2-close");
          if (closeBtn) {
            closeBtn.style.position = "absolute";
            closeBtn.style.top = "-10px";
            closeBtn.style.right = "-10px";
            closeBtn.style.background = "#fff";
            closeBtn.style.borderRadius = "50%";
            closeBtn.style.width = "40px";
            closeBtn.style.height = "40px";
            closeBtn.style.display = "flex";
            closeBtn.style.alignItems = "center";
            closeBtn.style.justifyContent = "center";
            closeBtn.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
          }
        },
        backdrop: "rgba(0,0,0,0.7)",
        didOpen: () => {
          document
            .getElementById("buy-now-btn")
            .addEventListener("click", handleBuyNowClick);
          document
            .getElementById("thank-you-btn")
            .addEventListener("click", () => {
              Swal.close();
            });
        },
      });

      // form reset
      setName("");
      setPhone("");
      setEmail("");
      setAddress("");
      setTrips("");
      setLoading(false);
    } catch (error) {
      console.error("Error submitting form:", error);

      setLoading(false);
      Swal.fire({
        title: "Error!",
        text: "Something went wrong while submitting your form.",
        icon: "error",
      });
    }
  };

  return (
    <div className="w-full max-w-7xl bg-white rounded-3xl  p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row gap-8 md:gap-12 items-center justify-center">
      {/* Left Section: Send Message Form */}
      <div className="w-full md:w-1/2">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-300 pb-2 text-center">
          You are Smart Lady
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
              WhatsApp Number:
            </label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={phone}
              onChange={(e) => validatePhone(e.target.value)}
              placeholder="Phone Number"
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-orange-500 transition-colors"
              required
            />
            {phoneError && (
              <p className="text-red-500 text-sm mt-1">{phoneError}</p>
            )}
          </div>
          {/* <div>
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
              onChange={(e) => validateEmail(e.target.value)}
              placeholder="Email....."
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-orange-500 transition-colors"
              required
            />
            {emailError && (
              <p className="text-red-500 text-sm mt-1">{emailError}</p>
            )}
          </div> */}
          {/* <div>
            <label
              htmlFor="address"
              className="block text-gray-700 font-medium mb-2"
            >
              Gift Address:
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
          </div> */}
          <div>
            <label
              htmlFor="trips"
              className="block text-gray-700 font-medium mb-2"
            >
              Trip and Tricks
            </label>
            <textarea
              id="trips"
              name="trips"
              placeholder="trips....."
              value={trips}
              onChange={(e) => setTrips(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-orange-500 transition-colors"
              rows="4"
              required
            ></textarea>
          </div>
          {/* hide Question */}
          {/* <div className="border-2 border-gray-300 rounded-lg p-4 space-y-4">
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
          </div> */}

          <button
            type="submit"
            className="btn-primary w-full flex items-center justify-center"
          >
            {loading ? (
              <div className="w-8 h-8 border-4 border-gray-300 border-t-green-500 rounded-full animate-spin"></div>
            ) : (
              "Submit"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CampaignForm;
