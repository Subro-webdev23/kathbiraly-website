import { FiMinus, FiPlus } from "react-icons/fi";
import { useSelector, useDispatch } from 'react-redux';
import { incrementQtyFromCart, decreamentQtyFromCart, removeFromCart } from '../../redux';
import domain from "../../api/domain";

const formatCurrency = (num) =>
    `${num.toLocaleString("en-IN")} tk`;

const CartItem = ({ item, onQuantityChange, onRemove }) => {
    const dispatch = useDispatch();
    const handleDecrement = () => {
        if (item.cartQuantity > 1) {
            dispatch(decreamentQtyFromCart(item));
        }
    };

    const handleIncrement = () => {
        if (item.cartQuantity < parseInt(item.quantity)) {
            dispatch(incrementQtyFromCart(item));
        }
    };

    return (
        <div className="flex flex-col md:flex-row gap-4 py-6 border-b last:border-b-0">
            {/* Image */}
            <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                <img
                    src={item.image ? `${domain}/${item.image}` : ""}
                    alt={item.name}
                    className="object-cover w-full h-full"
                />
            </div>

            {/* Info */}
            <div className="flex-1 flex flex-col justify-between">
                <div>
                    <div className="text-xs uppercase text-gray-500">{item.category}</div>
                    <h3 className="font-semibold text-base">{item.name}</h3>
                    <div className="text-sm text-gray-500 flex gap-4 mt-1">
                        <span>
                            Color: <span className="font-medium">{item.color}</span>
                        </span>
                        <span>
                            Size: <span className="font-medium">{item.size}</span>
                        </span>
                    </div>
                </div>
                <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    {/* Quantity */}
                    <div className="flex items-center border rounded-md overflow-hidden w-max">
                        <button
                            onClick={handleDecrement}
                            disabled={item.cartQuantity === 1}
                            className={`px-3 py-1 cursor-pointer transition-colors 
                            ${item.cartQuantity === 1
                                    ? "opacity-50 cursor-not-allowed"
                                    : "hover:bg-gray-100"
                                }`}
                            aria-label="decrease"
                        >
                            <FiMinus />
                        </button>

                        <div className="px-4 py-1 font-medium">{item.cartQuantity}</div>

                        <button
                            onClick={handleIncrement}
                            disabled={item.cartQuantity >= item.quantity || item.campaign_id}
                            className={`px-3 py-1 cursor-pointer transition-colors 
                           ${item.cartQuantity >= item.quantity
                                    ? "opacity-50 cursor-not-allowed"
                                    : "hover:bg-gray-100"
                                }`}
                            aria-label="increase"
                        >
                            <FiPlus />
                        </button>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="text-sm">
                            Price: <span className="font-medium">{formatCurrency(item.discountPrice ?? item.price)}</span>
                        </div>
                        <div className="text-sm font-semibold">
                            Total: {(formatCurrency((item.discountPrice ?? item.price) * item.cartQuantity))}
                        </div>
                    </div>
                    <button
                        onClick={() => dispatch(removeFromCart(item))}
                        className="text-xs text-red-500 hover:underline cursor-pointer"
                    >
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );
};


export default CartItem;