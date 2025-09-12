import { Delete } from "lucide-react";
import React, { useState, useEffect } from "react";
import { LuTrash2 } from "react-icons/lu";

import { useSelector, useDispatch } from "react-redux";
import {
  cartAddProduct,
  decreamentQtyFromCart,
  removeFromCart,
} from "../../../redux";
import domain from "../../../api/domain";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const OrderSummary = ({ odi, paidThrough }) => {
  const cartProducts = useSelector((state) => state.cart.cartProducts);
  const [totalCartPrice, setTotalCartPrice] = useState(0);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTotalCartPrice(0);
    if (cartProducts && Object.keys(cartProducts).length > 0) {
      setLoading(false);
    }
    for (let cartProduct in cartProducts) {
      setTotalCartPrice(
        (prev) =>
          prev +
          cartProducts[cartProduct].price *
            cartProducts[cartProduct].cartQuantity
      );
    }
  }, [cartProducts]);

  return (
    <div className="lg:w-4/12 border-3 rounded-xl border-gray-200 p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Order Summary</h2>
        {odi || paidThrough ? (
          <a href="#" className="text-blue-600 text-sm hover:underline">
            Track Order
          </a>
        ) : (
          ""
        )}
      </div>
      <p className="text-gray-600 text-sm mb-2">{odi}</p>
      <p className="text-gray-600 text-sm mb-6">{paidThrough}</p>

      {/* Order Items */}
      <div className="space-y-5 mb-8">
        {loading
          ? Array(3)
              .fill(0)
              .map((_, index) => (
                <div key={index} className="flex items-center">
                  <Skeleton
                    width={64}
                    height={64}
                    className="rounded-md mr-4"
                  />
                  <div className="flex-1">
                    <Skeleton width="80%" height={20} />
                    <Skeleton width="60%" height={15} />
                  </div>
                  <Skeleton width={50} height={20} />
                </div>
              ))
          : Object.entries(cartProducts).map((cartProduct, index) => (
              <div key={index} className="flex items-center">
                <img
                  src={
                    cartProduct[1].image
                      ? `${domain}/${cartProduct[1].image}`
                      : ""
                  }
                  alt={cartProduct[1].name}
                  className="w-16 h-16 rounded-md mr-4 object-cover"
                />
                <div className="flex-1">
                  <p className="text-gray-800 font-medium">
                    {cartProduct[1].name}
                  </p>
                  <p className="text-gray-500 text-sm">
                    ৳ {cartProduct[1].price} x {cartProduct[1].cartQuantity}
                  </p>
                </div>
                <p className="text-gray-800 font-semibold text-lg">
                  ৳ {cartProduct[1].cartQuantity * cartProduct[1].price}
                </p>
                {odi || paidThrough ? (
                  ""
                ) : (
                  <button
                    className="text-red-500 cursor-pointer ml-4"
                    onClick={() => dispatch(removeFromCart(cartProduct[1]))}
                  >
                    <LuTrash2 />
                  </button>
                )}
              </div>
            ))}

        {/* <div className="flex items-center">
                    <img src="https://placehold.co/70x70/E0E0E0/333333?text=T" alt="Off White Trendy T-shirtsz" className="w-16 h-16 rounded-md mr-4 object-cover" />
                    <div className="flex-1">
                        <p className="text-gray-800 font-medium">Off White Trendy T-shirtsz</p>
                        <p className="text-gray-500 text-sm">৳ 450 x 1</p>
                    </div>
                    <p className="text-gray-800 font-semibold text-lg">৳ 450.00</p>
                    {odi || paidThrough ? "" : <button className="text-red-500 cursor-pointer ml-4"><LuTrash2 /></button>}
                </div>
                <div className="flex items-center">
                    <img src="https://placehold.co/70x70/E0E0E0/333333?text=C" alt="Black Slim-Fit Chinos" className="w-16 h-16 rounded-md mr-4 object-cover" />
                    <div className="flex-1">
                        <p className="text-gray-800 font-medium">Black Slim-Fit Chinos</p>
                        <p className="text-gray-500 text-sm">৳ 1100 x 2</p>
                    </div>
                    <p className="text-gray-800 font-semibold text-lg">৳ 2,200.00</p>
                    {odi || paidThrough ? "" : <button className="text-red-500 cursor-pointer ml-4"><LuTrash2 /></button>}
                </div>
                <div className="flex items-center">
                    <img src="https://placehold.co/70x70/E0E0E0/333333?text=O" alt="TW Onion Oil" className="w-16 h-16 rounded-md mr-4 object-cover" />
                    <div className="flex-1">
                        <p className="text-gray-800 font-medium">TW Onion Oil</p>
                        <p className="text-gray-500 text-sm">৳ 2500 x 1</p>
                    </div>
                    <p className="text-gray-800 font-semibold text-lg">৳ 1,400</p>
                    {odi || paidThrough ? "" : <button className="text-red-500 cursor-pointer ml-4"><LuTrash2 /></button>}
                </div> */}
      </div>

      {/* Price Details */}
      <div className="space-y-3 text-gray-700 text-base">
        {/* <div className="flex justify-between">
                    <span>Delivery</span>
                    <span>৳ 80.00</span>
                </div>
                <div className="flex justify-between">
                    <span>Discount</span>
                    <span className="text-green-600">- ৳ 50.00</span>
                </div>
                <div className="flex justify-between">
                    <span>VAT (5%)</span>
                    <span>N/A</span>
                </div> */}
        <div className="flex justify-between font-bold text-xl text-gray-800 pt-4 border-t border-gray-200 mt-4">
          <span>Total</span>
          <span>৳ {totalCartPrice}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;

{
  /* <div className="space-y-5 mb-8">
                
                {
                    Object.entries(cartProducts).map((cartProduct, index) =>
                        <div key={index} className="flex items-center">
                            <img src={cartProduct[1].image ? `${domain}/${cartProduct[1].image}` : ""} alt={cartProduct[1].name} className="w-16 h-16 rounded-md mr-4 object-cover" />
                            <div className="flex-1">
                                <p className="text-gray-800 font-medium">{cartProduct[1].name}</p>
                                <p className="text-gray-500 text-sm">৳ {cartProduct[1].price} x {cartProduct[1].cartQuantity}</p>
                            </div>
                            <p className="text-gray-800 font-semibold text-lg">৳ {cartProduct[1].cartQuantity * cartProduct[1].price}</p>
                            {odi || paidThrough ? "" : <button className="text-red-500 cursor-pointer ml-4" onClick={() => dispatch(removeFromCart(cartProduct[1]))}><LuTrash2 /></button>}
                        </div>
                    )
                }
                {/* <div className="flex items-center">
                    <img src="https://placehold.co/70x70/E0E0E0/333333?text=T" alt="Off White Trendy T-shirtsz" className="w-16 h-16 rounded-md mr-4 object-cover" />
                    <div className="flex-1">
                        <p className="text-gray-800 font-medium">Off White Trendy T-shirtsz</p>
                        <p className="text-gray-500 text-sm">৳ 450 x 1</p>
                    </div>
                    <p className="text-gray-800 font-semibold text-lg">৳ 450.00</p>
                    {odi || paidThrough ? "" : <button className="text-red-500 cursor-pointer ml-4"><LuTrash2 /></button>}
                </div>
                <div className="flex items-center">
                    <img src="https://placehold.co/70x70/E0E0E0/333333?text=C" alt="Black Slim-Fit Chinos" className="w-16 h-16 rounded-md mr-4 object-cover" />
                    <div className="flex-1">
                        <p className="text-gray-800 font-medium">Black Slim-Fit Chinos</p>
                        <p className="text-gray-500 text-sm">৳ 1100 x 2</p>
                    </div>
                    <p className="text-gray-800 font-semibold text-lg">৳ 2,200.00</p>
                    {odi || paidThrough ? "" : <button className="text-red-500 cursor-pointer ml-4"><LuTrash2 /></button>}
                </div>
                <div className="flex items-center">
                    <img src="https://placehold.co/70x70/E0E0E0/333333?text=O" alt="TW Onion Oil" className="w-16 h-16 rounded-md mr-4 object-cover" />
                    <div className="flex-1">
                        <p className="text-gray-800 font-medium">TW Onion Oil</p>
                        <p className="text-gray-500 text-sm">৳ 2500 x 1</p>
                    </div>
                    <p className="text-gray-800 font-semibold text-lg">৳ 1,400</p>
                    {odi || paidThrough ? "" : <button className="text-red-500 cursor-pointer ml-4"><LuTrash2 /></button>}
                </div> */
}
//</div> */}
