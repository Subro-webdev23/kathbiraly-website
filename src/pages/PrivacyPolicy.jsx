import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="flex items-center justify-center p-4 sm:p-6 md:p-8">
            <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 lg:p-10 max-w-6xl w-full">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                    Privacy Policy – <span className="text-orange-600">Kathbiraly</span>
                </h1>

                <p className="text-gray-700 leading-relaxed mb-8">
                    At Kathbiraly, your privacy is our priority. This Privacy Policy outlines how we collect, use, and protect your personal information when you interact with our website (<a href="http://kathbiraly.xyz" className="text-blue-600 hover:underline">http://kathbiraly.xyz</a>). By using our services, you agree to the terms outlined in this policy.
                </p>

                {/* 1. Information We Collect Section */}
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                    1. Information We Collect
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                    To enhance your shopping experience, we collect the following types of information:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8 ml-4">
                    <li>
                        <strong className="text-gray-800">Personal Information:</strong> Name, email address, phone number, shipping and billing address, payment details.
                    </li>
                    <li>
                        <strong className="text-gray-800">Non-Personal Information:</strong> Browsing data, device information, and cookies to improve our website's performance and user experience.
                    </li>
                </ul>

                {/* 2. How We Use Your Information Section */}
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                    2. How We Use Your Information
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                    We use your information for the following purposes:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8 ml-4">
                    <li>To process and fulfill your orders.</li>
                    <li>To communicate with you about your orders, promotions, or inquiries.</li>
                    <li>To improve our products, services, and website.</li>
                    <li>To ensure secure transactions and prevent fraud.</li>
                </ul>

                {/* 3. How We Protect Your Information Section */}
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                    3. How We Protect Your Information
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                    Your information's security is important to us. We use:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8 ml-4">
                    <li>SSL encryption to protect your personal and payment details.</li>
                    <li>Secure servers to store your data.</li>
                    <li>Strict access controls to ensure your information is only accessible by authorized personnel.</li>
                </ul>

                {/* 4. Cookies Section */}
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                    4. Cookies
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                    Our website uses cookies to improve your browsing experience. Cookies help us:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8 ml-4">
                    <li>Recognize you on your next visit.</li>
                    <li>Track website performance and user behavior.</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-8">
                    You can disable cookies in your browser settings, but this may impact your site experience.
                </p>

                {/* 5. Third-Party Sharing Section */}
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                    5. Third-Party Sharing
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                    We do not sell, trade, or share your personal information with third parties, except:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8 ml-4">
                    <li>When required to complete a transaction (e.g., payment gateways, delivery services).</li>
                    <li>When required by law or to prevent fraudulent activities.</li>
                </ul>

                {/* 6. Your Rights Section */}
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                    6. Your Rights
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                    You have the right to:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8 ml-4">
                    <li>Access and review the personal information we hold about you.</li>
                    <li>Request corrections or deletions of your data.</li>
                    <li>Opt out of marketing communication by contacting us.</li>
                </ul>

                {/* 7. Updates to This Policy Section */}
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                    7. Updates to This Policy
                </h2>
                <p className="text-gray-700 leading-relaxed mb-8">
                    We may update this Privacy Policy to reflect changes in our practices or for legal reasons. Updates will be posted on this page, and we encourage you to review it periodically.
                </p>

                {/* 8. Contact Us Section */}
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                    8. Contact Us
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                    If you have any questions or concerns about our Privacy Policy, please contact us:
                </p>
                <p className="text-gray-700 leading-relaxed">
                    <strong className="text-gray-800">Email:</strong> <a href="mailto:info@kathbiraly.xyz" className="text-blue-600 hover:underline">info@kathbiraly.xyz</a><br />
                    <strong className="text-gray-800">Phone:</strong> +8801758-241541<br />
                    <strong className="text-gray-800">Address:</strong> #30-32, Road 10, Sector 15, Uttara 1230 Dhaka
                </p>

                <p className="text-gray-700 leading-relaxed text-center font-medium mt-10">
                    Thank you for choosing <strong className="text-gray-800">Kathbiraly</strong>! Your privacy matters to us!
                </p>
            </div>
        </div>
    );
};

export default PrivacyPolicy;