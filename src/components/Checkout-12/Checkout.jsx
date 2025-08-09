import React from 'react';
import Breadcrumbs from '../Breadcrumbs/Breadcrumbs';
import PaymentSuccess from './Payment Success/PaymentSuccess';
import Discounted from './Discounted/Discounted';

const Checkout = () => {
    return (
        <div className='max-w-7xl mx-auto px-4 py-8'>
            <Breadcrumbs />
            <PaymentSuccess />
            {/* Discounted Items Section */}
            <Discounted />

        </div>
    );
};

export default Checkout;