import { Link, X } from "lucide-react";
import React from "react";
import domain from "../../../api/domain";

const NewPopup = ({ data, setIsPopupVisible }) => {
  if (!data || !data.CheckoutDiscountProduct) {
    setIsPopupVisible(false);
    return null; // Don't render the popup if there's no discount product
  }
  const onClose = () => {
    setIsPopupVisible(false);
  };
  // console.log("Popup data:", data);
  // console.log("Popup domain:", domain);
  const handleCheckoutProduct = () => {
    window.location.href = `/product-details/${data?.CheckoutDiscountProduct.id}/checkout-discount/${data?.CheckoutDiscountProduct.name}/?order=${data.order_id}`;
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl max-h-[80vh] rounded-lg overflow-hidden shadow-2xl bg-transparent"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#EE5D20] to-[#FF8717] text-white text-lg font-bold text-center py-1 rounded-t-lg">
          Thank You. Submitted
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 cursor-pointer bg-white rounded-full w-6 h-6 flex items-center justify-center shadow-md hover:bg-gray-100"
        >
          <X className="text-red-600" size={28} />
        </button>

        {/* Image */}
        <div
          onClick={handleCheckoutProduct}
          className="cursor-pointer flex items-center justify-center"
        >
          <img
            src={`${domain}/${data.CheckoutDiscountImage}`}
            alt="Offer"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Footer Buttons */}
        <div className="flex">
          <button
            onClick={onClose}
            className="flex-1 bg-[#EE5D20] text-white text-sm cursor-pointer font-semibold py-2 border-r border-black rounded-bl-lg hover:bg-[#d94f1a] transition"
          >
            Thank You
          </button>
          <button
            onClick={handleCheckoutProduct}
            className="flex-1 bg-[#FF8717] text-white text-sm cursor-pointer font-semibold py-2 border-l border-black rounded-br-lg hover:bg-[#e06f10] transition"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewPopup;
