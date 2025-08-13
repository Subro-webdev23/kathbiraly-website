import React from 'react';
import Shipping from './Shipping';
import OrderSummary from '../Order Summary/OrderSummary';

const ShippingAddress = () => {
    return (
        <div className=" w-full">
            <div className="flex gap-10 flex-col justify-around lg:flex-row bg-white rounded-lg w-full">
                <Shipping />
                <OrderSummary odi='' paidThrough='' />
            </div>
        </div>
    );
};

export default ShippingAddress;