import { ArrowLeft, ArrowRight, ShoppingCart, Star } from 'lucide-react';
import React, { useEffect, useState } from 'react';

const Discounted = () => {
    const products = [
        {
            id: 1,
            image: 'https://i.ibb.co.com/chnNSqwr/Rectangle2123.png',
            discount: "25%",
            rating: 4,
            reviews: 18,
            name: "Rolex Submariner",
            weight: "59gm",
            currentPrice: "16,500",
            oldPrice: "22,000",
        },
        {
            id: 2,
            image: 'https://i.ibb.co.com/chnNSqwr/Rectangle2123.png',
            discount: "40%",
            rating: 4,
            reviews: 45,
            name: "SIEKO Automatic Diver",
            weight: "48gm",
            currentPrice: "12,300",
            oldPrice: "20,500",
        },
        {
            id: 3,
            image: 'https://i.ibb.co.com/chnNSqwr/Rectangle2123.png',
            discount: "15%",
            rating: 4,
            reviews: 8,
            name: "Tissot Heritage Classic",
            weight: "78gm",
            currentPrice: "25,500",
            oldPrice: "30,000",
        },
        {
            id: 4,
            image: 'https://i.ibb.co.com/chnNSqwr/Rectangle2123.png',
            discount: "50%",
            rating: 4,
            reviews: 112,
            name: "SIEKO Eco-Drive",
            weight: "91gm",
            currentPrice: "9,750",
            oldPrice: "19,500",
        },
    ];

    const [timeLeft, setTimeLeft] = useState({
        hours: '00',
        minutes: '00',
        seconds: '00'
    });

    useEffect(() => {
        // Simple countdown for demonstration (23 hours, 11 minutes, 1 second initially)
        let totalSeconds = (23 * 3600) + (11 * 60) + 1;

        const timer = setInterval(() => {
            if (totalSeconds <= 0) {
                clearInterval(timer);
                return;
            }

            totalSeconds--;
            const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
            const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
            const seconds = String(totalSeconds % 60).padStart(2, '0');

            setTimeLeft({ hours, minutes, seconds });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="  flex items-center justify-center py-20 ">
            <div className="rounded-3xl bg-[#feeaeb] shadow-xl p-4 sm:p-6 lg:p-8 w-full border-2 border-transparent"
                style={{ borderImage: 'linear-gradient(to right, #ff6b6b, #ffcb6b, #ff8c6b) 1' }}>
                {/* Header Section */}
                <div className="flex flex-col md:flex-row items-center justify-between mb-8 space-y-4 md:space-y-0">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800 text-center md:text-left">
                        Let's Grab <span className="text-red-600">Flat 35% Discount</span> on Selected Items
                    </h2>

                    <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                        <div className="flex items-center space-x-2 text-lg font-semibold text-gray-700">
                            Ends in:
                            <span className="bg-red-500 text-white px-2 py-1 rounded-md text-sm sm:text-base">{timeLeft.hours}</span>:
                            <span className="bg-red-500 text-white px-2 py-1 rounded-md text-sm sm:text-base">{timeLeft.minutes}</span>:
                            <span className="bg-red-500 text-white px-2 py-1 rounded-md text-sm sm:text-base">{timeLeft.seconds}</span>
                        </div>
                        <button className="bg-red-500 text-white px-5 py-2 rounded-full font-semibold hover:bg-red-600 transition-colors shadow-lg text-sm sm:text-base">
                            View Full Collection
                        </button>
                        <div className="flex space-x-2">
                            <button className="bg-gray-200 text-gray-700 p-2 rounded-full hover:bg-gray-300 transition-colors shadow-lg">
                                <ArrowLeft size={20} />
                            </button>
                            <button className="bg-gray-200 text-gray-700 p-2 rounded-full hover:bg-gray-300 transition-colors shadow-lg">
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Product Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <div key={product.id} className="bg-white rounded-2xl shadow-md overflow-hidden relative border-2 border-gray-200 hover:shadow-lg transition-shadow duration-300">
                            {/* Discount Badge */}
                            <div className="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                                -{product.discount}
                            </div>

                            {/* Product Image */}
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-48 object-cover rounded-t-xl"

                            />

                            <div className="p-4">
                                {/* Rating */}
                                <div className="flex items-center mb-2">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={16}
                                            fill={i < product.rating ? "#FFD700" : "#E5E7EB"}
                                            stroke={i < product.rating ? "#FFD700" : "#9CA3AF"}
                                            className="mr-1"
                                        />
                                    ))}
                                    <span className="text-gray-600 text-sm ml-1">({product.reviews})</span>
                                </div>

                                {/* Product Name & Weight */}
                                <h3 className="text-lg font-semibold text-gray-800 mb-1">{product.name}</h3>
                                <p className="text-gray-500 text-sm mb-3">{product.weight}</p>

                                {/* Price */}
                                <div className="flex items-baseline mb-4">
                                    <span className="text-lg font-bold text-gray-900">৳{product.currentPrice}</span>
                                    <span className="text-sm text-gray-400 line-through ml-2">৳{product.oldPrice}</span>
                                </div>

                                {/* Buy Now Button */}
                                <button className="w-full flex items-center justify-center btn-primary">
                                    <ShoppingCart size={20} className="mr-2" /> Buy Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Discounted;