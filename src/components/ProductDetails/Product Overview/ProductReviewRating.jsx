import React from 'react';
import { MdReviews } from 'react-icons/md';

const ProductReviewRating = () => {
    return (
        <div className='p-6 w-full text-center'>
            <div className='flex flex-col items-center justify-center'>
                <div>
                    <MdReviews size={40} />
                </div>
                <div>
                    <h3 className='text-[24px] mt-1 mb-2'>
                        No Review Yet
                    </h3>
                    <p className='text-[#555] mb-[16px]'>
                        Be the first one to review this product
                    </p>
                    <p>
                        <button className='text-[24px] text-[#1C77F0]'>
                            <span className='mr-2'>+</span>
                            <span className=''>Add Review</span>
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ProductReviewRating;