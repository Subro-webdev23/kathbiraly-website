import React, { useEffect, useState } from 'react';
import domain from '../../../api/domain';
import { getFbbCookie } from '../../../api/gtagApi';

const SuccessOrderSummary = ({ odi, paidThrough, successData }) => {
    const [data, setData] = useState();
    // console.log("Success data in order summary:", successData);

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (successData?.orderProducts) {
                    setData(successData.orderProducts);
                }
            } catch (error) {
                console.error("Error setting order products:", error);
            }
        };

        fetchData();
    }, [successData]);

    useEffect(() => {
        if(Object.keys(successData).length){
          dataLayer.push({ ecommerce: null });
          let items=[];
          successData?.orderProducts.forEach((orderProduct, index) => {
            let signleProduct = orderProduct.product;
            items.push({
                item_name     : signleProduct.name,
                item_id       : signleProduct.productId,
                price         : orderProduct.price,
                discount      : orderProduct.discountPrice && orderProduct.discountPrice<orderProduct.price? orderProduct.price-orderProduct.discountPrice:0,
                item_brand    : "",
                item_category : signleProduct?.category,
                item_category2: "",
                item_category3: "",
                item_category4: "",
                item_variant  : "",
                item_list_name: "",  
                item_list_id  : "", 
                index         : 0, 
                quantity      : orderProduct.quantity,
            })
          })
          dataLayer.push({
              event    : "purchase",
              currency: "BDT",                          // transaction currency
              event_time: Math.floor(Date.now() / 1000), // Unix timestamp (seconds)
              fbp: getFbbCookie("_fbp"),                   // FB browser ID cookie
              value: successData.totallPrice,                  // total order value
              external_id: 10000+successData?.userId || null,            // user ID / hashed email / phone

            // 🔹 Custom customer fields
              customer_name: successData.user?.name ?? "",
              customer_phone: successData.user?.phone ?? "",
              ecommerce: {
                    transaction_id: successData.orderId,
                    affiliation   : "",
                    value         : successData.totallPrice,
                    tax           : 0,
                    shipping      : 60,
                    currency      : "BDT",
                    coupon        : "",
                  items: items
              }
          });
        }
      }, [successData]);

    // console.log("Order summary data:", data);

    const totalCartPrice = data?.reduce(
        (acc, item) => acc + ((item?.discountPrice ?? item?.price) || 0),
        0
    );
    return (
        <div className="lg:w-4/12 border-3 rounded-xl border-gray-200 p-8">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Order Summary</h2>
                {
                    odi || paidThrough ? <a href="#" className="text-blue-600 text-sm hover:underline">Track Order</a> : ''
                }

            </div>
            <p className="text-gray-600 text-sm mb-2">{odi}</p>
            <p className="text-gray-600 text-sm mb-6">{paidThrough}</p>

            {/* Order Items */}
            <div className="space-y-5 mb-8">
                {data?.map((item, index) => (
                    <div key={index} className="flex items-center">
                        <img
                            src={item?.product?.image ? `${domain}/${item?.product?.image}` : ""}
                            alt={item.product?.name}
                            className="w-16 h-16 rounded-md mr-4 object-cover"
                        />
                        <div className="flex-1">
                            <p className="text-gray-800 font-medium">{item?.product?.name}</p>
                            <p className="text-gray-500 text-sm"> Quantity : {item?.quantity} * {(item?.discountPrice ?? item?.price)/item?.quantity}</p>

                        </div>
                        <p className="text-gray-800 font-semibold text-lg">৳ {(item?.discountPrice ?? item?.price) }</p>
                    </div>
                ))}
            </div>

            {/* Price Details */}
            <div className="space-y-3 text-gray-700 text-base">
                <div className="flex justify-between font-bold text-xl text-gray-800 pt-4 border-t border-gray-200 mt-4">
                    <span>Total</span>
                    <span>৳ {totalCartPrice}</span>
                </div>
            </div>
        </div>
    );
};

export default SuccessOrderSummary;