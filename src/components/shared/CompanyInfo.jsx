import React from 'react';
import { LuFileBox, LuHeadset, LuSendToBack, LuShieldCheck } from 'react-icons/lu';
import CompanyInfoCard from './CompanyInfoCard';

const CompanyInfo = () => {
    return (
        <div className='max-w-7xl mx-auto my-10'>
            <div className="md:grid space-y-2 text-center grid-cols-4 gap-4">
                <CompanyInfoCard
                    icon={LuFileBox}
                    text="All Bangladesh Cash On Delivary (COD)"
                    desc="All Bangladesh Cash On Delivary (COD)"
                />
                <CompanyInfoCard
                    icon={LuSendToBack}
                    text="Return And Refund Policy"
                    desc="We Have Clear Return And Refund Policy"
                />
                <CompanyInfoCard
                    icon={LuShieldCheck}
                    text="Secure Paymant System"
                    desc="Our Payment System Is Secure And Easy"
                />
                <CompanyInfoCard
                    icon={LuHeadset}
                    text="24/7 Customer Support"
                    desc="We Are Ready To Help Customer 24/7"
                />
            </div>
        </div>
    );
};

export default CompanyInfo;