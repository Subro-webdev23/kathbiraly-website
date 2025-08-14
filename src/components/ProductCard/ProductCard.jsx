
import { Rating } from "@smastrom/react-rating";
import '@smastrom/react-rating/style.css'
import { Link, useNavigate } from "react-router-dom";

const ProductCard = ({ item }) => {
    const navigate = useNavigate();
    const handleDetails = (id) => {
        navigate(`/product-details/${id}`)
    }
    const handleBuyNow = () => {
        navigate("/shipping", { state: { product: item } });
    };
    const {
        id,
        image,
        rating,
        reviews,
        name,
        currentPrice,
        oldPrice,
        inStock,
        discount
    } = item || {}
    return (
        <div className="overflow-hidden group  ">
            <div className="w-[320px] xl:w-[300px] 2xl:w-[340px] relative  ">

                {
                    discount > 0 && <p className="bg-rose-600 font-bold text-white text-center -rotate-45 z z-20 absolute top-8 -left-12 px-14">{`${discount}`}</p>
                }

                <div className="card w-full rounded-2xl border-3 border-gray-200">
                    <figure>
                        <img
                            onClick={() => handleDetails(id)}
                            className="w-full h-48 object-cover group-hover:scale-110 transition duration-300 rounded-t-xl"
                            src={image}
                            alt={name} />
                    </figure>
                    <div className="card-body">

                        <div className="flex gap-3">
                            <Rating
                                style={{ maxWidth: 80 }}
                                value={rating}
                                readOnly
                            />
                            <span>({reviews})</span>

                        </div>

                        <div >
                            <h2 onClick={() => handleDetails(id)} className="card-title cursor-pointer font-bold text-lg text-gray-600">
                                {name}
                            </h2>
                            <p>
                                {inStock} piece
                            </p>
                        </div>
                        <div className="flex justify-between">
                            <div className="flex gap-3 items-center">
                                <h1 className="font-bold text-xl">$ {currentPrice}</h1> <span className="line-through">$ {oldPrice}</span>
                            </div>
                            <div className="">
                                <button
                                    onClick={() => handleBuyNow()}
                                    className="px-2 py-1 rounded-md text-white text-lg font-bold bg-amber-500 hover:bg-amber-600"
                                >
                                    Buy Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;