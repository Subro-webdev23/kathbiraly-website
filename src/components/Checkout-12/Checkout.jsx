import React from 'react';
import Breadcrumbs from '../Breadcrumbs/Breadcrumbs';
import PaymentSuccess from './Payment Success/PaymentSuccess';
import Discounted from './Discounted/Discounted';
import PaymentMethod from './Payment Method/PaymentMethod';
import CompanyInfo from '../shared/CompanyInfo';

const Checkout = ({ children }) => {
    return (
        <div className='max-w-7xl mx-auto px-2 py-8'>
            {/* <Breadcrumbs /> */}
            {children}
            <CompanyInfo />
        </div>
    );
};

export default Checkout;