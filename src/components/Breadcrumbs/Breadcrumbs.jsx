import React from 'react';
import { Link } from 'react-router-dom';

const Breadcrumbs = () => {
    return (
        <div>
            <div className="flex text-sm text-gray-500 mb-4">
                <Link className="hover:underline">Home</Link>
                <span className="mx-1">&gt;</span>
                <Link className="hover:underline">Order Details</Link>
                <span className="mx-1">&gt;</span>
                <Link className="hover:underline">Address</Link>
                <span className="mx-1">&gt;</span>
                <span className="text-gray-700">Checkout</span>
            </div>
        </div>
    );
};

export default Breadcrumbs;