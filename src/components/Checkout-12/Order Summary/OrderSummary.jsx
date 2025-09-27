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
import { getBrowserIp, getFbbCookie } from "../../../api/gtagApi";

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
          (cartProducts[cartProduct].discountPrice ?? cartProducts[cartProduct].price) *
          cartProducts[cartProduct].cartQuantity
      );
    }
  }, [cartProducts]);

  useEffect(() => {
    if(Object.keys(cartProducts).length && totalCartPrice){
      dataLayer.push({ ecommerce: null });
      let items=[];
      Object.entries(cartProducts).forEach((cartProduct, index) => {
        let signleProduct = cartProduct[1];
        items.push({
            item_name     : signleProduct.name,
            item_id       : signleProduct.productId,
            price         : signleProduct.price,
            discount      : signleProduct.discountPrice && signleProduct.discountPrice<signleProduct.price? signleProduct.price-signleProduct.discountPrice:0,
            item_brand    : "",
            item_category : signleProduct.category,
            item_category2: "",
            item_category3: "",
            item_category4: "",
            item_variant  : "",
            item_list_name: "",  
            item_list_id  : "", 
            index         : 0, 
            quantity      : signleProduct.cartQuantity,
        })
      })
      dataLayer.push({
          event    : "begin_checkout",
          currency: "BDT",
          event_time: Math.floor(Date.now() / 1000),
          fbp: getFbbCookie("_fbp"),
          value: totalCartPrice,
          external_id: getBrowserIp(), 
          ecommerce: {
              items: items
          }
      });
    }
  }, [cartProducts, totalCartPrice]);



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
                  ৳ {cartProduct[1].discountPrice ?? cartProduct[1].price} x {cartProduct[1].cartQuantity}
                </p>
              </div>
              <p className="text-gray-800 font-semibold text-lg">
                ৳ {(cartProduct[1].cartQuantity * (cartProduct[1].discountPrice ?? cartProduct[1].price)).toLocaleString("en-IN")}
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

        {/* Price Details */}
        <div className="space-y-3 text-gray-700 text-base">
          <div className="flex justify-between font-bold text-xl text-gray-800 pt-4 border-t border-gray-200 mt-4">
            <span>Total</span>
            <span>৳ {totalCartPrice.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
