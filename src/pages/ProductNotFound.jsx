import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductNotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="bg-white shadow-xl rounded-lg p-10 max-w-lg w-full text-center border-t-4 border-red-500">
                <span className="text-8xl mb-6 block" role="img" aria-label="Not Found">
                    ⚠️
                </span>
                {/* Title */}
                <h1 className="text-3xl font-bold text-gray-800 mb-4">
                    Product Not Found
                </h1>
                {/* Message */}
                <p className="text-lg text-gray-600 mb-8">
                    We couldn't find the product you're looking for. It might have been removed, or the link may be incorrect.
                </p>
                <button
                    onClick={() => navigate("/")}
                    className="px-6 py-3 bg-red-600 cursor-pointer text-white font-semibold rounded-lg shadow-md hover:bg-red-700 transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
                >
                    Browse To Home
                </button>

                <p className="mt-6 text-sm text-gray-400">
                    Error Code: 404 - Resource Missing
                </p>
            </div>
        </div>
    );
};

export default ProductNotFound;