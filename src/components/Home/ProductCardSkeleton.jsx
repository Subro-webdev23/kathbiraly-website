import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css'

const ProductCardSkeleton = () => {
    return (
        <div className="overflow-hidden w-full">
            <div className="relative w-full">
                {/* Card Skeleton */}
                <div className="card w-full rounded-2xl border border-gray-200 shadow-sm">
                    {/* Image Placeholder */}
                    <Skeleton height={224} className="rounded-t-xl" />

                    <div className="card-body p-4">
                        {/* Rating Placeholder */}
                        <Skeleton width={120} height={20} />

                        {/* Title Placeholder */}
                        <div className="h-15 mt-2">
                            <Skeleton count={2} />
                        </div>

                        {/* Stock Placeholder */}
                        <Skeleton width={80} className="mt-1" />

                        {/* Price + Button Placeholder */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mt-3">
                            {/* Price Placeholders */}
                            <div className="flex gap-2 items-center">
                                <Skeleton width={80} height={28} />
                                <Skeleton width={60} />
                            </div>
                            {/* Button Placeholder */}
                            <Skeleton width={100} height={40} className="rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCardSkeleton;