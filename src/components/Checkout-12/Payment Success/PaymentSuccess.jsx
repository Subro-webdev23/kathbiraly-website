import { CheckCircle, Gift } from "lucide-react";
import React, { useEffect, useState } from "react";
import peyment from "./../../../assets/peyment.png";
import OrderSummary from "../Order Summary/OrderSummary";
import { useLocation, useNavigate } from "react-router-dom";
import NewPopup from "../Payment Method/NewPopup";
import SuccessOrderSummary from "../Order Summary/SuccessOrderSummary";

const PaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isPopupVisible, setIsPopupVisible] = useState(true);
  const { successData } = location.state || {};
  const [discountProduct, setDiscountProduct] = useState(null);

  // console.log("Success Data payment:", successData);
  useEffect(() => {
    // console.log("Success Data in useEffect:", successData);

    for (const orderProduct of successData?.orderProducts || []) {
      // console.log("ss", orderProduct?.product?.CheckoutDiscountProduct);

      if (!orderProduct?.product?.CheckoutDiscountProduct?.deletedAt) {
        // console.log("Product in order:", orderProduct);
        setDiscountProduct(orderProduct?.product);
        // console.log("data for popup", orderProduct?.product);

        setIsPopupVisible(true);
        break;
      }
    }
    window.history.pushState(null, "", window.location.href);
    window.onpopstate = function () {
      navigate("/", { replace: true }); // Back dile home page e
    };


  }, [navigate, successData]);
  // console.log("Discount Product:", discountProduct);

  return (
    <div className=" w-full">
      {isPopupVisible && (
        <NewPopup
          setIsPopupVisible={setIsPopupVisible}
          data={discountProduct}
          successData={successData}
        />
      )}
      <div className="flex flex-col lg:flex-row bg-white rounded-lg w-full">
        {/* Left Section: Payment Success */}
        <div className="flex-1 p-8 flex flex-col items-center justify-center text-center">
          <img
            src={peyment}
            className="text-green-500 w-20 h-20 mb-4 animate-bounce"
            alt="icon"
          />
          {/* <CheckCircle  className="text-green-500 w-20 h-20 mb-4 animate-bounce"  /> */}
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Order Successful.
          </h2>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Thank You!</h3>
          <p className="text-gray-600 mb-8">
            Your order has been placed. We've sent a confirmation sms.
          </p>

          {/* <div className="border-2 border-dashed border-pink-400 bg-pink-50 text-pink-700 rounded-lg px-8 py-4 text-xl font-semibold flex flex-col items-center justify-center">
                        <Gift className="w-6 h-6 mr-2 mb-2" />
                        <span>Enjoy <span className="text-red-600 font-extrabold">flat 35% off</span> complementary items</span>
                        <span>for your recent purchase</span>
                    </div> */}
        </div>

        {/* Right Section: Order Summary */}
        <SuccessOrderSummary
          successData={successData}
          paidThrough="Paid Through: Cash On Delivary"
        />
      </div>
    </div>
  );
};

export default PaymentSuccess;
