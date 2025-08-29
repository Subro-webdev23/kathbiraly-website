import { Link, X } from 'lucide-react';
import React from 'react';
import domain from '../../../api/domain';

const NewPopup = ({ data, setIsPopupVisible }) => {
    if (!data || !data.orderProducts || data.orderProducts.length === 0 || !data.orderProducts[0].product.CheckoutDiscountProduct) {
        setIsPopupVisible(false);
        return null; // Don't render the popup if there's no discount product

    }
    const onClose = () => {
        setIsPopupVisible(false);
    };
    console.log("Popup data:", data.orderProducts[0]);
    const handleCheckoutProduct = () => {
        window.location.href = `/product-details/${data?.orderProducts[0]?.product.CheckoutDiscountProduct.id}`;
    };


    return (
        <div
            className="fixed inset-0 bg-gray-900/50 bg-opacity-60 flex items-center justify-center z-50 p-4"
            onClick={onClose} // Close popup when clicking the overlay
        >
            {/* Popup container */}
            <div
                className="relative bg-gradient-to-b from-[#0052A6] to-[#00356C] rounded-2xl shadow-2xl w-full max-w-2xl text-white overflow-hidden"
                onClick={(e) => e.stopPropagation()} // Prevent clicks inside the popup from closing it
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 bg-white text-gray-700 rounded-full p-1.5 hover:bg-gray-200 transition-all z-10"
                    aria-label="Close popup"
                >
                    <X />
                </button>

                {/* Popup content */}
                <div className="p-6 sm:p-8 md:p-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                        {/* Left side text content */}
                        <div className="text-center md:text-left">
                            <h2 className="text-4xl sm:text-3xl font-bold text-yellow-400 uppercase tracking-wider" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                                {data.orderProducts[0].product.CheckoutDiscountProduct?.name || ''}
                            </h2>
                            <p className="text-lg sm:text-xl font-light">Discount Price</p>
                            <p className="mt-4 text-2xl sm:text-3xl font-bold">
                                ${data.orderProducts[0].product.CheckoutDiscountPrice} Taka
                            </p>




                        </div>

                        {/* Right side placeholder for images - simplified layout */}
                        <div className="relative h-64 md:h-full flex items-center justify-center mt-6 md:mt-0">
                            {/* Product Images - using placeholders */}
                            <img src={`${domain}/${data.orderProducts[0].product.CheckoutDiscountImage} `} alt="HQLED TV" className="relative z-10 w-48 h-60 object-cover sm:w-64 rounded-lg shadow-lg" />
                            {/* <img src="https://placehold.co/80x80/f0f0f0/000000?text=AC" alt="Air Conditioner" className="absolute top-0 left-0 w-20 sm:w-24 opacity-80" />
                            <img src="https://placehold.co/100x150/e0e0e0/000000?text=Fridge" alt="Refrigerator" className="absolute bottom-0 right-0 w-20 sm:w-24 opacity-80" /> */}
                        </div>
                    </div>

                    {/* Bottom section with "Buy Now" button */}
                    <div className="mt-8 text-center">
                        <button onClick={handleCheckoutProduct} className="bg-gradient-to-b from-orange-400 to-orange-600 text-white font-bold text-xl sm:text-2xl px-10 py-2 rounded-xl shadow-lg border-3 cursor-pointer border-orange-300 hover:from-orange-500 hover:to-orange-700 transition-all transform hover:scale-105">
                            BUY NOW
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewPopup;