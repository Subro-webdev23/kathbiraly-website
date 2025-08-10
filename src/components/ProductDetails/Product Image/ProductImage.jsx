import React, { useState } from 'react';


const ProductImage = ({ product }) => {
    const [mainImage, setMainImage] = useState(product.images[0]);
    return (
        <div className="lg:w-1/2 flex flex-col items-center">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-lg mb-4">
                <img
                    src={mainImage}
                    alt={product.name}
                    className="w-full h-auto object-cover rounded-2xl"
                    onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/600x600/e0e0e0/333333?text=Image+Error`; }}
                />
                <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-red-700 text-white text-sm font-bold px-3 py-1 rounded-full">
                    {product.discount}
                </div>
            </div>
            <div className="flex justify-center flex-wrap gap-2 w-full">
                {product.images.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt={`Thumbnail ${index + 1}`}
                        className={`
                  w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg cursor-pointer border-2
                  ${mainImage === img ? 'border-orange-500 shadow-md' : 'border-gray-200 hover:border-gray-400'}
                  transition-all duration-200
                `}
                        onClick={() => setMainImage(img)}
                        onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/100x100/e0e0e0/333333?text=Error`; }}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProductImage;