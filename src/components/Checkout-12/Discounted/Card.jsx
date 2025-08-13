import { ShoppingCart, Star } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Card = ({ product }) => {
    const navigate = useNavigate();
    const handleBuyNow = () => {
        navigate('/shipping');
    }
    const handleDetails = (id) => {
        navigate(`/product-details/${id}`)
    }
    return (
        <div className="bg-white group rounded-2xl shadow-md overflow-hidden relative border-2 border-gray-200 hover:shadow-lg transition-shadow duration-300">
            {/* Discount Badge */}
            <div className="absolute top-3 left-3 bg-[#F05C21] cursor-pointer text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                -{product.discount}
            </div>

            {/* Product Image */}
            <img
                onClick={() => handleDetails(product.id)}
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover group-hover:scale-110 transition duration-300 rounded-t-xl"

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
                <h3 onClick={() => handleDetails(product.id)} className="text-lg cursor-pointer font-semibold text-gray-800 mb-1">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-3">{product.weight}</p>

                {/* Price */}
                <div className="flex items-baseline mb-4">
                    <span className="text-lg font-bold text-gray-900">৳{product.currentPrice}</span>
                    <span className="text-sm text-gray-400 line-through ml-2">৳{product.oldPrice}</span>
                </div>

                {/* Buy Now Button */}
                <button onClick={handleBuyNow} className="w-full cursor-pointer flex items-center justify-center btn-primary">
                    <ShoppingCart size={20} className="mr-2" /> Buy Now
                </button>
            </div>
        </div>
    );
};

export default Card;