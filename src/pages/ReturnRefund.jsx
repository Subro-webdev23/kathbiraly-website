import React from 'react';

const ReturnRefund = () => {
    return (
        <div className=" flex items-center justify-center p-4 sm:p-6 md:p-8">
            <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 lg:p-10 max-w-6xl w-full">
                {/* Delivery Policy Section */}
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                    Delivery Policy – <span className="text-orange-600">Kathbiraly</span>
                </h1>

                <p className="text-gray-700 leading-relaxed mb-8">
                    At Kathbiraly, we are committed to ensuring a smooth and efficient delivery process for all our customers. Below are the details of our shipping methods, timelines, and associated charges.
                </p>

                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                    Cash on Delivery
                </h2>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8 ml-4">
                    <li>
                        <strong className="text-gray-800">Cash on Delivery (COD)</strong> is available only <strong className="text-gray-800">Inside Dhaka City</strong> for your convenience.
                    </li>
                    <li>
                        Unfortunately, COD is <strong className="text-gray-800">not available</strong> for deliveries <strong className="text-gray-800">outside Dhaka</strong> at this time.
                    </li>
                </ul>

                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                    Delivery Timeline
                </h2>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8 ml-4">
                    <li>
                        <strong className="text-gray-800">Inside Dhaka City:</strong> Orders are typically delivered within <strong className="text-gray-800">24 to 48 hours</strong>.
                    </li>
                    <li>
                        <strong className="text-gray-800">Outside Dhaka:</strong> Deliveries usually take <strong className="text-gray-800">3 to 5 days</strong>.
                    </li>
                    <li>
                        Deliveries may be handled by a trusted third-party courier service to ensure timely and reliable service.
                    </li>
                </ul>

                <p className="text-gray-700 leading-relaxed mb-8">
                    We are continuously working to establish a dedicated, automated delivery system to enhance your experience.
                </p>

                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                    Delivery Charges
                </h2>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8 ml-4">
                    <li>
                        <strong className="text-gray-800">Inside Dhaka City:</strong> A flat delivery fee of <strong className="text-gray-800">Tk. 70</strong> applies.
                    </li>
                    <li>
                        <strong className="text-gray-800">Outside Dhaka:</strong> A delivery fee of <strong className="text-gray-800">Tk. 100</strong> applies.
                    </li>
                </ul>

                {/* Refund Policy Section */}
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 mt-10">
                    Refund Policy – <span className="text-orange-600">Kathbiraly</span>
                </h1>

                <p className="text-gray-700 leading-relaxed mb-8">
                    Your satisfaction is our top priority, and we ensure that your money is safe with us. Below are the conditions under which refunds are applicable:
                </p>

                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                    Refund Eligibility
                </h2>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8 ml-4">
                    <li>
                        <strong className="text-gray-800">Wrong Product Delivered:</strong> If you receive a product different from what you ordered, you are eligible for a full refund.
                    </li>
                    <li>
                        <strong className="text-gray-800">Order Cancellation:</strong> If you change your mind, you may cancel your order <strong className="text-gray-800">before it is dispatched</strong> for a full refund.
                    </li>
                </ul>

                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                    Refund Process
                </h2>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8 ml-4">
                    <li>
                        <strong className="text-gray-800">Cash Refunds:</strong> Refunds for cash payments will be processed within <strong className="text-gray-800">7 working days</strong> after receiving and reviewing the returned product.
                    </li>
                    <li>
                        <strong className="text-gray-800">Card Payments:</strong> Refunds for debit/credit card transactions will be processed directly to your bank account within <strong className="text-gray-800">7 to 10 working days</strong> (subject to bank policies).
                    </li>
                    <li>
                        <strong className="text-gray-800">Mobile Payments (Bkash/Nagad):</strong> Refunds will be sent to your mobile account within <strong className="text-gray-800">7 to 10 working days</strong>.
                    </li>
                </ul>

                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                    Important Notes
                </h2>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8 ml-4">
                    <li>
                        Refunds for card payments can only be made to the cardholder's account and cannot be refunded partially due to bank policies.
                    </li>
                    <li>
                        Refund requests for card transactions must be initiated through the payment gateway provider.
                    </li>
                </ul>

                <p className="text-gray-700 leading-relaxed mb-4">
                    For any questions or assistance regarding delivery or refunds, feel free to contact us:
                </p>
                <p className="text-gray-700 leading-relaxed">
                    <strong className="text-gray-800">Email:</strong> <a href="mailto:info@kathbiraly.xyz" className="text-blue-600 hover:underline">info@kathbiraly.xyz</a><br />
                    <strong className="text-gray-800">Phone:</strong> +8801758-241541<br />
                    <strong className="text-gray-800">Address:</strong> #30-32, Road 10, Sector 15, Uttara 1230 Dhaka
                </p>

                <p className="text-gray-700 leading-relaxed text-center font-medium mt-10">
                    Thank you for choosing <strong className="text-gray-800">Kathbiraly</strong>!
                </p>
            </div>
        </div>
    );
};

export default ReturnRefund;