import { Delete } from 'lucide-react';
import React from 'react';
import { LuTrash2 } from 'react-icons/lu';

const OrderSummary = ({ odi, paidThrough }) => {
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
                <div className="flex items-center">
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
    );
};

export default OrderSummary;