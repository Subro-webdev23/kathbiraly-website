import React, { useState } from 'react';
import domain from '../../../api/domain';


const ProductImage = ({ product }) => {
    const [mainImage, setMainImage] = useState(product.image);
    // console.log(product.images[0], 'dd');
    // console.log(mainImage);
    const images = [product?.image, product?.image2, product?.image3, product?.image4].filter(Boolean);
    // console.log(product, 'all images');



    return (
        <div className="lg:w-1/2 flex flex-col items-center">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-lg mb-4">
                <img
                    // src={domain + "/" + product?.image}
                    src={mainImage ? domain + "/" + mainImage : domain + "/" + product?.image}
                    // alt={product?.name}
                    className="w-full h-auto md:h-[480px] object-cover rounded-2xl"

                />
                {product?.discountPrice && product?.discountPrice < product?.price && 
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-red-700 text-white text-sm font-bold px-3 py-1 rounded-full">
                        {product?.discountPrice ? (100 - (product?.discountPrice * 100) / product?.price).toFixed(0) : null} % OFF
                    </div>
                }
            </div>
            <div className="flex justify-center flex-wrap gap-2 w-full">
                {images.map((img, index) => (
                    <img
                        key={index}
                        src={domain + "/" + img}
                        alt={`Thumbnail ${index + 1}`}
                        className={`
                  w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg cursor-pointer border-2
                  ${mainImage === img ? 'border-orange-500 shadow-md' : 'border-gray-200 hover:border-gray-400'}
                  transition-all duration-200
                `}
                        onClick={() => setMainImage(img)}

                    />
                ))}
            </div>
        </div>
    );
};

export default ProductImage;