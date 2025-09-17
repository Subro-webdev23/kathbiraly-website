import React, { useState } from "react";
import sslCommerzLogo from "./../../../assets/ssl.png";
import OrderSummary from "../Order Summary/OrderSummary";
import { useNavigate } from "react-router-dom";
import SuccessPopup from "./SuccessPopup";

const PaymentMethod = () => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState("sslcommerz");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const totalPrice = "4,080.00"; // Example price
  const navigate = useNavigate();

  const handlePaymentMethodChange = (event) => {
    setSelectedPaymentMethod(event.target.value);
  };

  const handleTermsChange = (event) => {
    setAgreedToTerms(event.target.checked);
  };

  const handleCancel = () => {
    console.log("Order cancellation initiated.");
    // Add logic for canceling the order
  };

  const handlePay = () => {
    if (agreedToTerms) {
      console.log(
        `Payment initiated with ${selectedPaymentMethod} for ৳${totalPrice}`
      );
      navigate("/payment-success");

      setTimeout(() => {
        SuccessPopup();
      }, 200);
      // Add logic for payment processing
    } else {
      alert("Please agree to the Terms & conditions.");
      // Show an error message to the user
    }
  };
  return (
    <div className=" w-full">
      <div className="flex flex-col lg:flex-row bg-white rounded-lg w-full">
        {/* Left Section: Payment Success */}
        <div className="flex-1 p-6 flex flex-col items-start justify-center">
          <div>
            <div className="bg-white rounded-3xl  w-full">
              {/* Payment Method Section */}
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6">
                Payment Method
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {/* SSLCommerz Option */}
                <label
                  className={`
                                        flex items-center p-4 rounded-xl border-2 cursor-pointer
                                        ${
                                          selectedPaymentMethod === "sslcommerz"
                                            ? "border-[#F2AC1E] shadow-md"
                                            : "border-gray-300 hover:border-gray-400"
                                        }
                                        transition-all duration-200 w-full sm:w-1/2
                                        `}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="sslcommerz"
                    checked={selectedPaymentMethod === "sslcommerz"}
                    onChange={handlePaymentMethodChange}
                    className="hidden" // Hide default radio button
                  />
                  <div
                    className={`
                                        w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3
                                        ${
                                          selectedPaymentMethod === "sslcommerz"
                                            ? "border-[#F2AC1E] bg-[#F2AC1E]"
                                            : "border-gray-400"
                                        }
                                        `}
                  >
                    {selectedPaymentMethod === "sslcommerz" && (
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    )}
                  </div>
                  {/* Using a placeholder image for SSLCommerz logo */}
                  <img
                    src={sslCommerzLogo}
                    alt="SSLCommerz Logo"
                    className="h-10 object-contain"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://placehold.co/120x40/e0e0e0/333333?text=SSLCommerz`;
                    }}
                  />
                </label>

                {/* Cash On Delivery Option */}
                <label
                  className={`
                                        flex items-center p-4 rounded-xl border-2 cursor-pointer
                                        ${
                                          selectedPaymentMethod ===
                                          "cashondelivery"
                                            ? "border-[#F2AC1E] shadow-md"
                                            : "border-gray-300 hover:border-gray-400"
                                        }
                                        transition-all duration-200 w-full sm:w-1/2
                                        `}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cashondelivery"
                    checked={selectedPaymentMethod === "cashondelivery"}
                    onChange={handlePaymentMethodChange}
                    className="hidden" // Hide default radio button
                  />
                  <div
                    className={`
                                        w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3
                                        ${
                                          selectedPaymentMethod ===
                                          "cashondelivery"
                                            ? "border-[#F2AC1E] bg-[#F2AC1E]"
                                            : "border-gray-400"
                                        }
                                        `}
                  >
                    {selectedPaymentMethod === "cashondelivery" && (
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    )}
                  </div>
                  <span className="text-gray-700 font-medium">
                    Cash On Delivery
                  </span>
                </label>
              </div>

              {/* Cancellation Policy Section */}
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3">
                Cancellation Policy
              </h2>
              <p className="text-gray-600 mb-4">
                You may cancel specific order anytime. Just need to fulfill few
                policies.{" "}
                <a href="#" className="text-blue-600 hover:underline">
                  Read cancellation policy
                </a>
              </p>

              {/* Terms & Conditions Checkbox */}
              <label className="flex items-center mb-6 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={handleTermsChange}
                  className="hidden" // Hide default checkbox
                />
                <div
                  className={`
                                            w-5 h-5 rounded-md border-2 flex items-center justify-center mr-3 flex-shrink-0
                                            ${
                                              agreedToTerms
                                                ? "border-orange-500 bg-orange-500"
                                                : "border-gray-400 bg-white"
                                            }
                                            transition-colors duration-200
                                        `}
                >
                  {agreedToTerms && (
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      ></path>
                    </svg>
                  )}
                </div>
                <span className="text-gray-700">
                  Agree with the{" "}
                  <a href="#" className="text-orange-500 hover:underline">
                    Terms & conditions
                  </a>
                </span>
              </label>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <button
                  onClick={handleCancel}
                  className="flex-1 px-6 py-3 rounded-xl font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 transition-colors duration-300 shadow-lg"
                >
                  Cancel
                </button>
                {/* The GlobalButton now inherently has the 'btn-primary' design */}
                <button
                  onClick={handlePay}
                  className="flex-1 cursor-pointer btn-primary"
                >
                  Pay ৳ {totalPrice}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section: Order Summary */}
        <OrderSummary odi="" paidThrough="" />
      </div>
    </div>
  );
};

export default PaymentMethod;
