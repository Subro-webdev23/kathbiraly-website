import React from 'react';
import watch1 from './../../assets/watch1.png'
import watch2 from './../../assets/watch2.png'
import watch3 from './../../assets/watch3.png'
import watch4 from './../../assets/watch4.png'
import ProductImage from './Product Image/ProductImage';
import ProductActions from './Product Actions/ProductActions';
import ProductOverview from './Product Overview/ProductOverview';

const ProductDetails = () => {
    const product = {
        id: 1,
        name: "Omega Wrist Watch| ChronoMaster 3000",
        discount: "35% Off",
        rating: 4.1,
        reviews: 332,
        currentPrice: "8,950",
        oldPrice: "14,800",
        inStock: 24,
        images: [
            watch1, watch2, watch3, watch4
        ],
        deliveryCharge: {
            insideDhaka: "70 Tk",
            outsideDhaka: "130 Tk",
        },
        deliveryTimeline: {
            insideDhaka: "1-2 working days",
            outsideDhaka: "2-3 working days",
        },
        phoneNumber: "+880 1328 519 407",
    };


    return (
        <div className=" max-w-7xl mx-auto bg-white ">
            <div className=" rounded-3xl w-full flex flex-col lg:flex-row gap-6 lg:gap-8">
                {/* Left Section: Product Image Gallery */}
                <ProductImage product={product} />

                {/* Right Section: Product Details and Actions */}
                <ProductActions product={product} />

            </div>
            {/* Product Overview */}
            <ProductOverview />
        </div>
    );
};

export default ProductDetails;