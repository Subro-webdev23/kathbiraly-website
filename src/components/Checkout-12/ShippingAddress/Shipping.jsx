import { useEffect, useState } from "react";
import { LuTrash2 } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { createOrder } from "../../../api/orderApi";
import PaymentSuccess from "../Payment Success/PaymentSuccess";
import SuccessPopup from "../Payment Method/SuccessPopup";
import NewPopup from "../Payment Method/NewPopup";

import { useSelector, useDispatch } from 'react-redux';
import { removeCart } from '../../../redux';

const Shipping = () => {
    const cartProducts = useSelector(state => state.cart.cartProducts);
    const dispatch = useDispatch();
    const [totalCartPrice, setTotalCartPrice] = useState(0);
    const [deliveryCharge] = useState(60);
    const [discount] = useState(0);
    const [successData, setSuccessData] = useState(null);
    const [errors, setErrors] = useState({});
    let productIds = [];


    useEffect(() => {
        setTotalCartPrice(0);
        for (let cartProduct in cartProducts) {
            setTotalCartPrice(prev => prev + cartProducts[cartProduct].price * cartProducts[cartProduct].cartQuantity)
            productIds.push({
                id: cartProducts[cartProduct].productId,
                quantity: cartProducts[cartProduct].cartQuantity
            })
        }
    }, [cartProducts, productIds]);

    const navigate = useNavigate();
    const validateForm = (data) => {
        let newErrors = {};
        if (!data.name.trim()) {
            newErrors.name = "Name is required";
        }
        if (!/^\d{11}$/.test(data.mobile)) {
            newErrors.mobile = "Mobile number must be exactly 11 digits";
        }
        if (!data.address.trim()) {
            newErrors.address = "Address is required";
        }
        if (!data.shipmentPlace) {
            newErrors.shipmentPlace = "Please select delivery location";
        }
        return newErrors;
    };


    const handleContinuePayment = (e) => {
        e.preventDefault()
        const form = e.target;
        const name = form.name.value;
        const mobile = form.mobile.value;
        const address = form.address.value;
        const shipmentPlace = form.shipmentPlace.value;
        // console.log("shipping data", { name, mobile, address });

        const formData = { name, mobile, address, shipmentPlace };

        // validation call
        const newErrors = validateForm(formData);
        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return; // stop if error found
        }
        let data = {
            deliveryName: name,
            deliveryPhone: mobile,
            deliveryAddress: address,
            products: productIds,
        };
        createOrder(data)
            .then(res => {
                // console.log(res.data)

                if (res.statusCode === 200) {
                    setSuccessData(res.data);
                    dispatch(removeCart());
                    navigate("/payment-success", {
                        state: { successData: res.data },
                    });
                    // setIsPopupVisible(true);
                }
            })
            .catch(err => {
                console.log(err)
            })
        // navigate('/payment-method')
    }


    return (
        <div className="bg-white flex-1 rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-weight-500 mb-4 card__heading">
                Shipping Address
            </h2>
            <div className='space-y-2'>
                <form onSubmit={handleContinuePayment} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-2">
                        <div>
                            <label className="label">
                                Your Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                placeholder="Full Name"
                                name="name"
                                className="w-full border border-gray-300 rounded-md px-4 py-3"
                            />
                            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="label">
                                Your Mobile Number <span className="text-red-500">*</span>
                            </label>
                            <input
                                placeholder="01XXXXXXXXX"
                                name="mobile"
                                className="w-full border border-gray-300 rounded-md px-4 py-3"
                            />
                            {errors.mobile && (
                                <p className="text-red-500 text-sm">{errors.mobile}</p>)}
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
                            <textarea
                                name="address"
                                className="w-full border border-gray-300 rounded-md px-4 py-3" placeholder='(House No, Road No) /  Village Name, Post Office, Thana, District, Division'>

                            </textarea>
                            {errors.address && (<p className="text-red-500 text-sm">{errors.address}</p>)}
                        </div>
                    </div>

                    <div className='grid'>
                        <div className='flex items-center'>
                            <label htmlFor="">
                                Delivary Location <span className="text-red-500">*</span>
                            </label>
                        </div>
                        <div className="grid md:grid-cols-2 gap-2 h-16">
                            <div className='flex items-center gap-3 border border-gray-300 px-3 rounded-md'>
                                <label className="space-x-3 py-3 w-full hover:cursor-pointer">
                                    <input
                                        type='radio'
                                        name='shipmentPlace'
                                    />
                                    <span className="">Inside Dhaka</span>
                                </label>
                            </div>
                            <div className='flex items-center gap-3 border border-gray-300 px-3 rounded-md'>
                                <label className="space-x-3 py-3 w-full hover:cursor-pointer">
                                    <input
                                        type='radio'
                                        name='shipmentPlace'
                                    />
                                    <span className="">Outside Dhaka</span>
                                </label>
                            </div>
                            {errors.shipmentPlace && (<p className="text-red-500 text-sm">{errors.shipmentPlace}</p>)}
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
                            <button type="submit" className="btn-primary cursor-pointer">Continue to Payment</button>
                            {/* onClick={handleContinuePayment}  */}
                        </div>
                    </div>
                </form>

            </div>
        </div>

    );
};

export default Shipping;