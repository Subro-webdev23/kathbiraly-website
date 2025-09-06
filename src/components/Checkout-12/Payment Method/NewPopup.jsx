import { Link, X } from 'lucide-react';
import React from 'react';
import domain from '../../../api/domain';

const NewPopup = ({ data, setIsPopupVisible }) => {
    if (!data || !data.CheckoutDiscountProduct) {
        setIsPopupVisible(false);
        return null; // Don't render the popup if there's no discount product

    }
    const onClose = () => {
        setIsPopupVisible(false);
    };
    // console.log("Popup data:", data);
    const handleCheckoutProduct = () => {
        window.location.href = `/product-details/${data?.CheckoutDiscountProduct.id}`;
    };


    return (
        <div
            className="fixed inset-0 bg-gray-900/50 bg-opacity-60 flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >

            <div
                className=" rounded-2xl shadow-2xl w-full max-w-2xl text-white overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close button */}


                {/* Popup content */}
                <div className="relative">
                    <button
                        onClick={onClose}
                        className="absolute top-3 right-3 bg-white text-gray-700 rounded-full p-1.5 hover:bg-gray-200 transition-all z-100"
                        aria-label="Close popup"
                    >
                        <X />
                    </button>
                    <div onClick={handleCheckoutProduct} className="relative w-full h-50 md:h-full flex items-center cursor-pointer justify-center mt-6 md:mt-0">

                        <img src={`${domain}/${data.CheckoutDiscountImage} `} alt="HQLED TV" className="relative z-10 w-full md:h-90 object-cover rounded-lg shadow-lg" />

                    </div>


                    {/* Bottom section with "Buy Now" button */}
                    {/* <div className="mt-8 text-center">
                        <button className="bg-gradient-to-b from-orange-400 to-orange-600 text-white font-bold text-xl sm:text-2xl px-10 py-2 rounded-xl shadow-lg border-3 cursor-pointer border-orange-300 hover:from-orange-500 hover:to-orange-700 transition-all transform hover:scale-105">
                            BUY NOW
                        </button>
                    </div> */}
                </div>
            </div>
        </div>
    );
};

export default NewPopup;