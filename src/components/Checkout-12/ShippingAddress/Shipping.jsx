import { useEffect, useState } from "react";
import { LuTrash2 } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { createOrder } from "../../../api/orderApi";
import PaymentSuccess from "../Payment Success/PaymentSuccess";
import SuccessPopup from "../Payment Method/SuccessPopup";
import NewPopup from "../Payment Method/NewPopup";

import { useSelector, useDispatch } from "react-redux";
import { removeCart } from "../../../redux";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const Shipping = () => {
  const cartProducts = useSelector((state) => state.cart.cartProducts);
  const dispatch = useDispatch();
  const [totalCartPrice, setTotalCartPrice] = useState(0);
  const [deliveryCharge] = useState(60);
  const [discount] = useState(0);
  const [successData, setSuccessData] = useState(null);
  const [errors, setErrors] = useState({});
  const [agree, setAgree] = useState(false);
  let productIds = [];
  const [loading, setLoading] = useState(false);
  // const [placingOrder, setPlacingOrder] = useState(false);

  useEffect(() => {
    if (cartProducts && Object.entries(cartProducts).length > 0) {
      setLoading(true);
      setTotalCartPrice(0);
      for (let cartProduct in cartProducts) {
        setTotalCartPrice(
          (prev) =>
            prev +
            cartProducts[cartProduct].price *
            cartProducts[cartProduct].cartQuantity
        );
        productIds.push({
          id: cartProducts[cartProduct].productId,
          quantity: cartProducts[cartProduct].cartQuantity,
          order_id: cartProducts[cartProduct]?.order_id,
          campaign_id: cartProducts[cartProduct]?.campaign_id,
        });
      }
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [cartProducts, productIds]);

  const navigate = useNavigate();
  const validateForm = (data) => {
    let newErrors = {};
    if (!data.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!/^(\d|[০-৯]){11}$/.test(data.mobile)) {
      newErrors.mobile = "Mobile number must be exactly 11 digits";
    }
    if (!data.address.trim()) {
      newErrors.address = "Address is required";
    }
    if (!agree) {
      newErrors.terms = "You must agree to the Terms & Conditions.";
    }
    // if (!data.shipmentPlace) {
    //   newErrors.shipmentPlace = "Please select delivery location";
    // }
    return newErrors;
  };
  // Load data from LocalStorage
  useEffect(() => {
    const savedData = localStorage.getItem("shippingData");
    if (savedData) {
      const parsed = JSON.parse(savedData);
      if (parsed.name) document.getElementById("name").value = parsed.name;
      if (parsed.mobile)
        document.getElementById("mobile").value = parsed.mobile;
      if (parsed.address)
        document.getElementById("address").value = parsed.address;
      if (parsed.shipmentPlace) {
        const radios = document.getElementsByName("shipmentPlace");
        radios.forEach((r) => {
          if (r.value === parsed.shipmentPlace) {
            r.checked = true;
          }
        });
      }
    }
  }, []);
  const handleContinuePayment = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const mobile = form.mobile.value;
    const address = form.address.value;
    // const shipmentPlace = form.shipmentPlace.value;
    // console.log("shipping data", { name, mobile, address });

    const formData = { name, mobile, address };

    // validation call
    const newErrors = validateForm(formData);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return; // stop if error found
    }
    if (!Object.entries(cartProducts).length) return;
    // setPlacingOrder(true);
    // ✅ Save in LocalStorage
    localStorage.setItem("shippingData", JSON.stringify(formData));

    let data = {
      deliveryName: name,
      deliveryPhone: mobile,
      deliveryAddress: address,
      products: productIds,
    };
    createOrder(data)
      .then((res) => {
        // console.log("data for pupup", res.data);

        if (res.statusCode === 200) {
          setSuccessData(res.data);
          dispatch(removeCart());
          navigate("/payment-success", {
            state: { successData: res.data },
          });
          // setIsPopupVisible(true);
        }
      })
      .catch((err) => {
        console.log(err);
      });
    // .finally(() => setPlacingOrder(false));
    // navigate('/payment-method')
  };

  return (
    <div className="bg-white flex-1 rounded-lg shadow-md pt-0 px-4 pb-4 md:p-8">
      <h2 className="text-2xl font-weight-500 mb-4 card__heading">
        Shipping Address
      </h2>
      <div className="space-y-2">
        <div className="">
          {/* {loading ? (
            <Skeleton width={150} height={25} />
          ) : (
            <div>
              Total Price: {totalCartPrice + deliveryCharge - discount} TK
            </div>
          )} */}
        </div>

        <form onSubmit={handleContinuePayment} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-2">
            <div>
              <label className="label">
                Your Name <span className="text-red-500">*</span>
              </label>
              <input
                placeholder="Full Name"
                name="name"
                id="name"
                className="w-full border border-gray-300 rounded-md px-4 py-3"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="label">
                Your Mobile Number <span className="text-red-500">*</span>
              </label>
              <input
                placeholder="01XXXXXXXXX"
                name="mobile"
                id="mobile"
                className="w-full border border-gray-300 rounded-md px-4 py-3"
              />
              {errors.mobile && (
                <p className="text-red-500 text-sm">{errors.mobile}</p>
              )}
            </div>
          </div>

          <div className="grid">
            <div>
              <label className="label">
                Shipping Address <span className="text-red-500">*</span>
              </label>
              <textarea
                name="address"
                id="address"
                className="w-full border border-gray-300 rounded-md px-4 py-3"
                placeholder="(House No, Road No) /  Village Name, Post Office, Thana, District, Division"
              ></textarea>
              {errors.address && (
                <p className="text-red-500 text-sm">{errors.address}</p>
              )}
            </div>
          </div>

          <div className="grid my-3">
            <label
              htmlFor="checkbox"
              className="flex md:items-center items-start"
            >
              <input
                type="checkbox"
                id="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mr-2 mt-1"
              />
              <span className="text-[#737373]">
                I agree with{" "}
                <a
                  href="/terms-conditions"
                  className="hover:underline text-green-400 transition"
                >
                  Terms & conditions{" "}
                </a>
                <a
                  href="/privacy-policy"
                  className="hover:underline text-orange-400 transition"
                >
                  Privacy Policy{" "}
                </a>
                <a
                  href="/return-refund"
                  className="hover:underline text-[#2731F5] transition"
                >
                  Return Refund Policy
                </a>
              </span>
            </label>
            {errors.terms && (
              <p className="text-red-500 text-sm mt-1">{errors.terms}</p>
            )}
          </div>
          <div className="grid">
            <div className="flex gap-5">
              <button className="md:flex-none flex-1 flex items-center justify-center px-6 py-3 rounded-sm font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 transition-colors duration-300 shadow-lg">
                Cancel
              </button>
              <button
                type="submit"
                className="md:flex-none flex-1 btn-primary cursor-pointer"
              >
                Place Order
                {/* {placingOrder ? (
                  <div className="w-8 h-8 border-4 border-gray-300 border-t-green-500 rounded-full animate-spin"></div>
                ) : (
                  "Continue to Payment"
                )} */}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Shipping;
