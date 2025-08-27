import React, { useState } from 'react';
import ProductDescription from './ProductDescription';
import ProductReviewRating from './ProductReviewRating';

const ProductOverview = ({ product }) => {
    const [activeTab, setActiveTab] = useState('description');
    return (
        <div className='my-10'>
            <div className="flex mb-6">
                <div>
                    <button
                        onClick={() => setActiveTab('description')}
                        className={`
                        flex-1 py-3 px-4 text-center font-semibold rounded-s-sm
                        ${activeTab === 'description' ? 'bg-orange-500 text-white shadow' : 'text-gray-700 hover:bg-gray-300'}
                        transition-all duration-200
              `}
                    >
                        Description
                    </button>
                </div>
                {/* <div>
                    <button
                        onClick={() => setActiveTab('reviews')}
                        className={`
                        flex-1 py-3 px-4 text-center font-semibold rounded-s-sm
                        ${activeTab === 'reviews' ? 'bg-orange-500 text-white shadow' : 'text-gray-700 hover:bg-gray-300'}
                        transition-all duration-200
              `}
                    >
                        Reviews & Ratings
                    </button>
                </div> */}
            </div>
            <div className="flex flex-col lg:flex-row gap-10">
                {activeTab === 'description' && (
                    <div className="text-gray-700 w-full leading-relaxed">
                        <ProductDescription product={product} />
                    </div>
                )}
                {activeTab === 'reviews' &&
                    <ProductReviewRating />
                }

            </div>
        </div>
    );
};

export default ProductOverview;