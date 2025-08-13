import React from 'react';

const CompanyInfoCard = ({ icon: Icon, text, desc }) => {
    return (
        <div className='border-2 text-center  border-gray-200 rounded-2xl p-6'>
            <div className='flex justify-center'>
                <Icon className="h-16  w-16 stroke-1" />
            </div>
            <div className='mt-3'>
                <h3 className='text-2xl my-3'>{text}</h3>
                <p className='text-md'>{desc}</p>
            </div>
        </div>
    );
};

export default CompanyInfoCard;