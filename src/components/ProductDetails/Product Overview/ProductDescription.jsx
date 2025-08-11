import React from 'react';

const ProductDescription = ({ product }) => {

    return (
        <div className="text-gray-700 leading-relaxed space-y-8">
            {/* Product Overview */}
            <section>
                <h3 className="text-lg font-semibold mb-4">Product Overview</h3>
                <div className="space-y-2">
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">Brand:</div>
                        <div>{product.brand}</div>
                    </div>
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">Model:</div>
                        <div>{product.model}</div>
                    </div>
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">SKU Number:</div>
                        <div>{product.skuNumber}</div>
                    </div>
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">Main Color:</div>
                        <div>{product.mainColor}</div>
                    </div>
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">Warranty Details:</div>
                        <div>{product.warrantyDetails}</div>
                    </div>
                </div>
            </section>

            {/* Body */}
            <section>
                <h3 className="text-lg font-semibold mb-4">Body</h3>
                <div className="space-y-2">
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">Weight:</div>
                        <div>{product.weight}</div>
                    </div>
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">Material Type:</div>
                        <div>{product.materialType}</div>
                    </div>
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">Dimensions:</div>
                        <div>{product.dimensions}</div>
                    </div>
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">Connectivity:</div>
                        <div>{product.connectivity}</div>
                    </div>
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">Water Resistance:</div>
                        <div>{product.waterResistance}</div>
                    </div>
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">Battery:</div>
                        <div>{product.battery}</div>
                    </div>
                </div>
            </section>


            <section className="mb-6">
                <h3 className="text-lg font-semibold mb-4">Inside Bag</h3>
                <div className="flex">
                    <div className="w-32 font-medium text-gray-600">You'll Get:</div>
                    <ul className="list-disc pl-5 space-y-1 text-gray-800">
                        <li>Omega Wrist Watch</li>
                        <li>Warranty card for 2 years</li>
                        <li>Extra battery for extended use</li>
                        <li>User manual for setup and care</li>
                        <li>Stylish gift box for presentation</li>
                        <li>Quick start guide for easy setup</li>
                        <li>Cleaning cloth for maintenance</li>
                    </ul>
                </div>
            </section>

            {/* Other Feature(s) */}
            <section className="">
                <h3 className="text-lg font-semibold mb-4">Other Feature(s)</h3>
                <div className="space-y-2">
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">LED Night Light:</div>
                        <div>Yes</div>
                    </div>
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">International Time:</div>
                        <div>Yes</div>
                    </div>
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">Stopwatch:</div>
                        <div>
                            <div>Yes</div>
                            <div className="text-gray-500 text-sm">with last 20 data</div>
                        </div>
                    </div>
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">Alarm:</div>
                        <div>Yes</div>
                    </div>
                    <div className="flex">
                        <div className="w-40 font-medium text-gray-600">Calendar:</div>
                        <div>Full auto-calendar</div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ProductDescription;