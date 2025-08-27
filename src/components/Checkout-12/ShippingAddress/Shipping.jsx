
import { LuTrash2 } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

const Shipping = () => {
    const navigate = useNavigate();
    const handleContinuePayment = () => {
        navigate('/payment-method')
    }
    return (

        <div className="bg-white flex-1 rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-weight-500 mb-4 card__heading">
                Shipping Address
            </h2>
            <div className='space-y-2'>
                <div className="grid md:grid-cols-2 gap-2">
                    <div>
                        <label className="label">
                            Your Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            placeholder="Full Name"
                            className="w-full border border-gray-300 rounded-md px-4 py-3"
                        />
                    </div>

                    <div>
                        <label className="label">
                            Your Mobile Number <span className="text-red-500">*</span>
                        </label>
                        <input
                            placeholder="01XXXXXXXXX"
                            className="w-full border border-gray-300 rounded-md px-4 py-3"
                        />
                    </div>
                </div>

                {/* <div className="grid md:grid-cols-2 gap-3">
                    <div>
                        <label className="label">
                            Division <span className="text-red-500">*</span>
                        </label>
                        <select className="w-full border border-gray-300 rounded-md px-4 py-3">
                            <option value="" className='border border-gray-300 rounded-md px-4 py-3'>Division-1</option>
                            <option value="" className='border border-gray-300 rounded-md px-4 py-3'>Division-2</option>
                        </select>
                    </div>
                    <div>
                        <label className="label">
                            District <span className="text-red-500">*</span>
                        </label>
                        <select className="w-full border border-gray-300 rounded-md px-4 py-3">
                            <option value="" className='border border-gray-300 rounded-md px-4 py-3'>District-1</option>
                            <option value="" className='border border-gray-300 rounded-md px-4 py-3'>District-2</option>
                        </select>
                    </div>
                </div>


                <div className="grid md:grid-cols-2 gap-3">
                    <div>
                        <label className="label">
                            Upazila <span className="text-red-500">*</span>
                        </label>
                        <select className="w-full border border-gray-300 rounded-md px-4 py-3">
                            <option value="" className='border border-gray-300 rounded-md px-4 py-3'>Upazila-1</option>
                            <option value="" className='border border-gray-300 rounded-md px-4 py-3'>Upazila-2</option>
                        </select>
                    </div>
                    <div>
                        <label className="label">
                            Post Code <span className="text-red-500">*</span>
                        </label>
                        <input
                            placeholder="Post Code"
                            className="w-full border border-gray-300 rounded-md px-4 py-3"
                        />
                    </div>
                </div> */}

                <div className="grid">
                    <div>
                        <label className="label">
                            Shipping Address <span className="text-red-500">*</span>
                        </label>
                        <textarea className="w-full border border-gray-300 rounded-md px-4 py-3" placeholder='(House No, Road No) /  Village Name, Post Office, Thana, District, Division'>

                        </textarea>
                    </div>
                </div>

                <div className='grid'>
                    <div className='flex items-center'>
                        <label htmlFor="">
                            Delivary Location <span className="text-red-500">*</span>
                        </label>
                    </div>
                    <div className="grid md:grid-cols-2 gap-2 h-16">
                        <div className='flex items-center gap-3 border border-gray-300 p-3 rounded-md'>
                            <label className="space-x-3 hover:cursor-pointer">
                                <input
                                    type='radio'
                                    name='shipmentPlace'
                                />
                                <span className="">Inside Dhaka</span>
                            </label>
                        </div>
                        <div className='flex items-center gap-3 border border-gray-300 p-3 rounded-md'>
                            <label className="space-x-3 hover:cursor-pointer">
                                <input
                                    type='radio'
                                    name='shipmentPlace'
                                />
                                <span className="">Outside Dhaka</span>
                            </label>
                        </div>
                    </div>
                </div>


                <div className="grid my-3">
                    <label htmlFor="checkbox">
                        <input type="checkbox" id='checkbox' />
                        <span className="ml-3 text-[#737373]">Billing address is same as shipping address</span>
                    </label>
                </div>
                <div className="grid">
                    <div className="flex gap-5">
                        <button className="flex items-center justify-center px-6 py-3 rounded-sm font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 transition-colors duration-300 shadow-lg">Cancle</button>
                        <button onClick={handleContinuePayment} className="btn-primary cursor-pointer">Continue to Payment</button>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Shipping;