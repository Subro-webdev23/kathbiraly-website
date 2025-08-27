import {
  Check,
  Heart,
  Minus,
  Phone,
  Plus,
  Share2,
  ShoppingCart,
  Star,
} from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ProductActions = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const phoneNumber = "+880 1328 519 407";

  const handleQuantityChange = (type) => {
    // console.log(type);

    if (type === "increment" && quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    } else if (type === "decrement" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
    // console.log(quantity);
  };

  const handleAddToCart = () => {
    console.log(`Added ${quantity} of ${product.name} to cart.`);
    // Add to cart logic here
  };
  const handleShare = async () => {
    const productUrl = window.location.pathname;

    if (navigator.share) {
      try {
        await navigator.share({
          url: productUrl,
        });
      } catch (err) {
        console.error("Share failed:", err);
      }
    } else {
      console.error("Sharing not supported on this browser");
    }
  };

  const handleBuyNow = () => {
    navigate("/shipping");
    console.log(`Buying ${quantity} of ${product.name} now.`);
    // Buy now logic here
  };

  const copyToClipboard = (text) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
    document.body.removeChild(textarea);
  };

  return (
    <div className="lg:w-1/2 flex flex-col">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
        {product?.name}
      </h1>

      {/* Reviews and Share */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <span className="text-orange-500 font-semibold text-sm mr-2">
            {product.rating}
          </span>
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                fill={i < Math.floor(product.rating) ? "#FBBF24" : "#E5E7EB"}
                stroke={i < Math.floor(product.rating) ? "#FBBF24" : "#9CA3AF"}
                className="mr-0.5"
              />
            ))}
          </div>
          <span className="text-gray-600 text-sm ml-2">
            {product.reviews} Reviews
          </span>
          <button className="text-blue-600 text-sm ml-4 cursor-pointer hover:underline">
            + Add Review
          </button>
        </div>
        <div className="flex items-center space-x-4">
          <button
            className="text-gray-600 hover:text-orange-500 cursor-pointer flex items-center gap-2 transition-colors"
            onClick={handleShare}
          >
            <Share2 size={20} /> <span className="text-orange-500">Share</span>
          </button>
          <button className="text-gray-600 hover:text-orange-500 cursor-pointer transition-colors">
            <Heart size={20} />
          </button>
        </div>
      </div>

      {/* Price */}
      <div className="flex items-baseline mb-6">
        <span className="text-3xl sm:text-4xl font-bold text-gray-900">
          ৳{product.price - product.discountPrice}
        </span>
        <span className="text-base sm:text-lg text-gray-400 line-through ml-3">
          ৳{product.price}
        </span>
      </div>

      {/* Quantity Selector */}
      <div className="flex items-center mb-6">
        <span className="text-gray-700 font-medium mr-4">Quantity: </span>
        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
          <button
            onClick={() => handleQuantityChange("decrement")}
            className="p-2 cursor-pointer border-r border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <Minus size={18} />
          </button>
          <input
            type="text"
            value={quantity}
            readOnly
            className="w-12 text-center text-gray-800 font-semibold bg-white focus:outline-none"
          />
          <button
            onClick={() => handleQuantityChange("increment")}
            className="p-2 border-l cursor-pointer border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <Plus size={18} />
          </button>
        </div>
        <span className="text-gray-700 font-medium ml-4">
          Unit: {product.stock} Pcs
        </span>
        <span className="text-green-600 flex items-center ml-auto font-medium">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            ></path>
          </svg>
          In Stock {product.inStock} Pcs
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <button
          onClick={handleBuyNow}
          className="flex-1 flex items-center justify-center px-6 py-3 cursor-pointer rounded-xl font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 transition-colors duration-300 shadow-lg"
        >
          <ShoppingCart size={20} className="mr-2" /> Add to Cart
        </button>
        <button
          onClick={handleBuyNow}
          className="flex-1 cursor-pointer btn-primary"
        >
          Buy Now
        </button>
      </div>

      {/* Delivery Information */}
      <div className="space-y-3 bg-orange-500/10 p-8 rounded-2xl text-gray-700 mb-8">
        <p className="font-semibold">Delivery Charge:</p>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>Inside Dhaka: 90 Taka</li>
          <li>Outside Dhaka: 150 Taka</li>
        </ul>
        <p className="font-semibold mt-4">Delivery Timeline:</p>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>Inside Dhaka: 1 Days</li>
          <li>Outside Dhaka: 3 Days</li>
        </ul>
        {/* For Any Query */}
        <div className="flex items-center text-gray-700">
          <span className="font-semibold mr-2">For Any Query:</span>
          <span
            className="flex items-center text-blue-600 font-medium cursor-pointer hover:underline"
            onClick={() => copyToClipboard(phoneNumber)}
          >
            <Phone size={18} className="mr-1" /> {phoneNumber}
          </span>
          <button
            onClick={() => copyToClipboard(phoneNumber)}
            className="ml-2 p-1 rounded-md cursor-pointer bg-gray-200 hover:bg-gray-300 transition-colors flex items-center justify-center"
            title="Copy to clipboard"
          >
            {copied ? (
              <Check size={18} className="text-green-500" />
            ) : (
              <svg
                className="w-3 h-3 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                ></path>
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

//   const copyToClipboard = (text) => {
//     const textarea = document.createElement("textarea");
//     textarea.value = text;
//     document.body.appendChild(textarea);
//     textarea.select();
//     try {
//       console.log("Phone number copied to clipboard!");
//     } catch (err) {
//       console.error("Failed to copy text: ", err);
//     }
//     document.body.removeChild(textarea);
//   };
//   return (
//     <div className="lg:w-1/2 flex flex-col">
//       <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
//         {product?.name}
//       </h1>

//       {/* Reviews and Share */}
//       <div className="flex items-center justify-between mb-4">
//         <div className="flex items-center">
//           <span className="text-orange-500 font-semibold text-sm mr-2">
//             {product.rating}
//           </span>
//           <div className="flex items-center">
//             {[...Array(5)].map((_, i) => (
//               <Star
//                 key={i}
//                 size={16}
//                 fill={i < Math.floor(product.rating) ? "#FBBF24" : "#E5E7EB"}
//                 stroke={i < Math.floor(product.rating) ? "#FBBF24" : "#9CA3AF"}
//                 className="mr-0.5"
//               />
//             ))}
//           </div>
//           <span className="text-gray-600 text-sm ml-2">
//             {product.reviews} Reviews
//           </span>
//           <button className="text-blue-600 text-sm ml-4 cursor-pointer hover:underline">
//             + Add Review
//           </button>
//         </div>
//         <div className="flex items-center space-x-4">
//           <button className="text-gray-600 hover:text-orange-500 cursor-pointer flex items-center gap-2 transition-colors">
//             <Share2 size={20} /> <span className="text-orange-500">Share</span>
//           </button>
//           <button className="text-gray-600 hover:text-orange-500 cursor-pointer transition-colors">
//             <Heart size={20} />
//           </button>
//         </div>
//       </div>

//       {/* Price */}
//       <div className="flex items-baseline mb-6">
//         <span className="text-3xl sm:text-4xl font-bold text-gray-900">
//           ৳{product.price - product.discountPrice}
//         </span>
//         <span className="text-base sm:text-lg text-gray-400 line-through ml-3">
//           ৳{product.price}
//         </span>
//       </div>

//       {/* Quantity Selector */}
//       <div className="flex items-center mb-6">
//         <span className="text-gray-700 font-medium mr-4">Quantity: </span>
//         <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
//           <button
//             onClick={() => handleQuantityChange("decrement")}
//             className="p-2 cursor-pointer border-r border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors"
//           >
//             <Minus size={18} />
//           </button>
//           <input
//             type="text"
//             value={quantity}
//             readOnly
//             className="w-12 text-center text-gray-800 font-semibold bg-white focus:outline-none"
//           />
//           <button
//             onClick={() => handleQuantityChange("increment")}
//             className="p-2 border-l cursor-pointer border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors"
//           >
//             <Plus size={18} />
//           </button>
//         </div>
//         <span className="text-gray-700 font-medium ml-4">
//           Unit: {product.stock} Pcs
//         </span>
//         <span className="text-green-600 flex items-center ml-auto font-medium">
//           <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
//             <path
//               fillRule="evenodd"
//               d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//               clipRule="evenodd"
//             ></path>
//           </svg>
//           In Stock {product.inStock} Pcs
//         </span>
//       </div>

//       {/* Action Buttons */}
//       <div className="flex flex-col sm:flex-row gap-4 mb-8">
//         <button
//           onClick={handleAddToCart}
//           className="flex-1 flex items-center justify-center px-6 py-3 cursor-pointer rounded-xl font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 transition-colors duration-300 shadow-lg"
//         >
//           <ShoppingCart size={20} className="mr-2" /> Add to Cart
//         </button>
//         <button
//           onClick={handleBuyNow}
//           className="flex-1 cursor-pointer btn-primary"
//         >
//           Buy Now
//         </button>
//       </div>

//       {/* Delivery Information */}
//       <div className="space-y-3 bg-orange-500/10 p-8 rounded-2xl text-gray-700 mb-8">
//         <p className="font-semibold">Delivery Charge:</p>
//         <ul className="list-disc list-inside ml-4 space-y-1">
//           <li>Inside Dhaka: {product?.deliveryCharge?.insideDhaka}</li>
//           <li>Outside Dhaka: {product?.deliveryCharge?.outsideDhaka}</li>
//         </ul>
//         <p className="font-semibold mt-4">Delivery Timeline:</p>
//         <ul className="list-disc list-inside ml-4 space-y-1">
//           <li>Inside Dhaka: {product?.deliveryTimeline?.insideDhaka}</li>
//           <li>Outside Dhaka: {product?.deliveryTimeline?.outsideDhaka}</li>
//         </ul>
//         {/* For Any Query */}
//         <div className="flex items-center text-gray-700">
//           <span className="font-semibold mr-2">For Any Query:</span>
//           <span
//             className="flex items-center text-blue-600 font-medium cursor-pointer hover:underline"
//             onClick={() => copyToClipboard(product.phoneNumber)}
//           >
//             <Phone size={18} className="mr-1" /> 01328 519 407
//           </span>
//           <button
//             onClick={() => copyToClipboard(product.phoneNumber)}
//             className="ml-2 p-1 rounded-md bg-gray-200 hover:bg-gray-300 transition-colors"
//             title="Copy to clipboard"
//           >
//             <svg
//               className="w-4 h-4 text-gray-600 cursor-pointer"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
//               ></path>
//             </svg>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

export default ProductActions;
