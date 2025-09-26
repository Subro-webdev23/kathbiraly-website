import React from 'react';
import { Link } from 'react-router-dom';

const Breadcrumbs = ({product}) => {
    return (
        <div>
            <div className="flex text-sm text-gray-500 mb-4">
                <Link to={'/'} className="hover:underline">Home</Link>
                <span className="mx-1">&gt;</span>
                {/* <Link to={'/products'} className="hover:underline">All Products</Link> */}
                <Link to={'/products?category='+product?.category?.name} className="hover:underline">{product?.category?.name}</Link>
                <span className="mx-1">&gt;</span>
                <span className="hover:underline">{product.name}</span>
                {/* <span className="mx-1">&gt;</span>
                <Link className="hover:underline">Address</Link>
                <span className="mx-1">&gt;</span>
                <span className="text-gray-700">Checkout</span> */}
            </div>
        </div>
    );
};

export default Breadcrumbs;