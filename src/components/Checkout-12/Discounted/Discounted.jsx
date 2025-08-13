import { ArrowLeft, ArrowRight } from 'lucide-react';
import Card from './Card';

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




    return (
        <div className="  flex items-center justify-center py-20 ">
            <div className="rounded-3xl bg-[#fe9a0008]  p-4 sm:p-6 lg:p-8 w-full border-2 border-transparent"
                style={{ borderImage: 'linear-gradient(to right, #F2AC1E) 1' }}>
                {/* Header Section */}
                <div className="flex flex-col md:flex-row items-center justify-between mb-8 space-y-4 md:space-y-0">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800 text-center md:text-left">
                        Let's Grab <span className="text-[#fe9a00]">Flat 35% Discount</span> on Selected Items
                    </h2>

                    <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                        {/* <div className="flex items-center space-x-2 text-lg font-semibold text-gray-700">
                            Ends in:
                            <span className="bg-red-500 text-white px-2 py-1 rounded-md text-sm sm:text-base">{timeLeft.hours}</span>:
                            <span className="bg-red-500 text-white px-2 py-1 rounded-md text-sm sm:text-base">{timeLeft.minutes}</span>:
                            <span className="bg-red-500 text-white px-2 py-1 rounded-md text-sm sm:text-base">{timeLeft.seconds}</span>
                        </div> */}
                        <button className="btn-primary ">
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
                        <Card key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Discounted;