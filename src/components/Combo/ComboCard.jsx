import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { cartAddProduct } from "../../redux";
import domain from "../../api/domain";

const ComboCard = ({ item }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleDetails = (id) => {
        navigate(`/product-details/${id}`);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleBuyNow = () => {
        dispatch(cartAddProduct(item));
        navigate("/shipping", { state: { product: item } });
    };

    const {
        id,
        image,
        name, quantity,
        description,
        discountPrice,
        price, stock,
        currentPrice = discountPrice
    } = item || {};

    return (
        <div className="rounded-xl w-full md:w-[280px] shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 
                        bg-gradient-to-br from-orange-50 via-white to-orange-100">
            <div className="bg-orange-500">
                <div className="px-5 py-2 text-start">
                    <h2
                        className="text-xl font-bold text-center text-gray-100 line-clamp-1 cursor-pointer"
                    // onClick={handleBuyNow} // In future
                    >
                        {name}
                    </h2>
                </div>
            </div>
            {/* Image */}
            <div
                className="relative cursor-pointer group"
            // onClick={handleBuyNow} // In Future
            >
                <img
                    src={`${domain}/${image}`}
                    alt={name}
                    className="w-full h-48 object-cover  group-hover:scale-105 transition-transform duration-300"
                />
            </div>

            {/* Content */}
            <div className="px-5 pb-5 text-start">
                {/* Title */}


                {/* Description */}
                <p
                    dangerouslySetInnerHTML={{ __html: description }}
                    className="text-gray-500 text-sm mt-2 line-clamp-3"
                />
                {/* <hr className="text-gray-400" /> */}
                {/* Price */}
                <div className="flex items-center ml-1 justify-between gap-2 mt-0">

                    <span className="text-sm font-bold text-orange-500">{quantity} Pics</span>
                    <span className="text-lg font-bold text-gray-800">৳{currentPrice ? currentPrice?.toLocaleString("en-IN") : price}</span>
                </div>

                {/* Buttons */}
                <div className="flex justify-center gap-3 mt-4">
                    <button
                        onClick={handleBuyNow}
                        className="bg-orange-500 cursor-pointer hover:bg-orange-600 w-full text-white px-4 py-2 rounded-sm text-sm font-medium shadow-md transition"
                    >
                        Order Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ComboCard;
