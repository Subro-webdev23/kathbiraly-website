import { CheckCircle, Gift } from 'lucide-react';
import React from 'react';

const PaymentSuccess = () => {
    return (
        <div className=" w-full">
            <div className="flex flex-col lg:flex-row bg-white rounded-lg shadow-lg w-full">
                {/* Left Section: Payment Success */}
                <div className="flex-1 p-8 flex flex-col items-center justify-center text-center">
                    <CheckCircle className="text-green-500 w-20 h-20 mb-4 animate-bounce" />
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Payment Successful.</h2>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Thank You!</h3>
                    <p className="text-gray-600 mb-8">Your order has been placed. We've sent a confirmation sms.</p>

                    <div className="border-2 border-dashed border-pink-400 bg-pink-50 text-pink-700 rounded-lg px-8 py-4 text-xl font-semibold flex flex-col items-center justify-center">
                        <Gift className="w-6 h-6 mr-2 mb-2" />
                        <span>Enjoy <span className="text-red-600 font-extrabold">flat 35% off</span> complementary items</span>
                        <span>for your recent purchase</span>
                    </div>
                </div>

                {/* Right Section: Order Summary */}
                <div className="lg:w-4/12 border-5 rounded-xl border-gray-200 p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-800">Order Summary</h2>
                        <a href="#" className="text-blue-600 text-sm hover:underline">Track Order</a>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">#OID 1234567</p>
                    <p className="text-gray-600 text-sm mb-6">Paid Through: SSL Commerze</p>

                    {/* Order Items */}
                    <div className="space-y-5 mb-8">
                        <div className="flex items-center">
                            <img src="https://placehold.co/70x70/E0E0E0/333333?text=T" alt="Off White Trendy T-shirtsz" className="w-16 h-16 rounded-md mr-4 object-cover" />
                            <div className="flex-1">
                                <p className="text-gray-800 font-medium">Off White Trendy T-shirtsz</p>
                                <p className="text-gray-500 text-sm">৳ 450 x 1</p>
                            </div>
                            <p className="text-gray-800 font-semibold text-lg">৳ 450.00</p>
                        </div>
                        <div className="flex items-center">
                            <img src="https://placehold.co/70x70/E0E0E0/333333?text=C" alt="Black Slim-Fit Chinos" className="w-16 h-16 rounded-md mr-4 object-cover" />
                            <div className="flex-1">
                                <p className="text-gray-800 font-medium">Black Slim-Fit Chinos</p>
                                <p className="text-gray-500 text-sm">৳ 1100 x 2</p>
                            </div>
                            <p className="text-gray-800 font-semibold text-lg">৳ 2,200.00</p>
                        </div>
                        <div className="flex items-center">
                            <img src="https://placehold.co/70x70/E0E0E0/333333?text=O" alt="TW Onion Oil" className="w-16 h-16 rounded-md mr-4 object-cover" />
                            <div className="flex-1">
                                <p className="text-gray-800 font-medium">TW Onion Oil</p>
                                <p className="text-gray-500 text-sm">৳ 2500 x 1</p>
                            </div>
                            <p className="text-gray-800 font-semibold text-lg">৳ 1,400</p>
                        </div>
                    </div>

                    {/* Price Details */}
                    <div className="space-y-3 text-gray-700 text-base">
                        <div className="flex justify-between">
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
                        </div>
                        <div className="flex justify-between font-bold text-xl text-gray-800 pt-4 border-t border-gray-200 mt-4">
                            <span>Total</span>
                            <span>৳ 4,080.00</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;