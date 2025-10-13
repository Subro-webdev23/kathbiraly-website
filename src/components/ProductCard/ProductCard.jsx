import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { useNavigate } from "react-router-dom";
import domain from "../../api/domain";
import { useDispatch, useSelector } from "react-redux";
import { cartAddProduct, decreamentQtyFromCart } from "../../redux";

const ProductCard = ({ item }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  // console.log("ProductCard item:", item);

  const handleDetails = (id) => {
    navigate(`/product-details/${id}/${category?.name}/${encodeURIComponent(name)}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleBuyNow = () => {
    dispatch(cartAddProduct(item));
    navigate("/shipping", { state: { product: item } });
  };

  const {
    id,
    image,
    image4,
    image2,
    image3,
    rating = 5,
    reviews = 500,
    name,
    discountPrice,
    price,
    category,
    quantity,
    currentPrice = discountPrice ?? price,
    stock,
    discount = discountPrice
      ? (100 - (discountPrice * 100) / price).toFixed(0)
      : null,
  } = item || {};

  return (
    <div className="overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl border border-gray-200 bg-gradient-to-br from-orange-50 via-white to-orange-100 group w-full">
      <div className="relative w-full">
        {/* Discount Badge */}
        {discount > 0 && (
          <p className="bg-rose-600 z-10 font-bold text-white text-center -rotate-45 absolute top-6 -left-10 px-12 text-sm">
            {`${discount}%`}
          </p>
        )}

        {/* Card */}
        <div className="card w-full  ">
          <figure>
            <img
              onClick={() => handleDetails(id)}
              className="w-full h-44 sm:h-52 md:h-56 lg:h-60 object-cover group-hover:scale-105 transition duration-300 rounded-t-xl cursor-pointer"
              src={domain + "/" + image || image2 || image3 || image4}
              alt={name}
            />
          </figure>

          <div className="card-body p-4 ">
            {/* Rating */}
            <div className="flex gap-2 items-center">
              <Rating style={{ maxWidth: 80 }} value={rating} readOnly />
              <span className="text-sm text-gray-500">({reviews})</span>
            </div>

            {/* Title */}
            <div className="h-10 md:h-15">
              <h2
                onClick={() => handleDetails(id)}
                className="cursor-pointer font-bold text-base md:text-lg text-gray-700 line-clamp-2 hover:text-amber-600"
              >
                {name}
              </h2>
            </div>
            <div
              className={`flex items-center font-medium ${quantity > 0 ? "text-green-600" : "text-red-600"
                }`}
            >
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                ></path>
              </svg>
              <div>
                {quantity > 0
                  ? <p>{`In Stock (${quantity})`}</p>
                  : <p>Out of Stock</p>
                }
              </div>
            </div>

            {/* Price + Button */}
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-1 xl:gap-3">
              <div className="flex gap-2 items-center">
                <h1 className="font-bold text-sm md:text-lg text-gray-800">
                  {currentPrice.toLocaleString("en-IN")} tk
                </h1>
                {currentPrice < price && (
                  <span className="line-through text-gray-400 text-sm">
                    {price.toLocaleString("en-IN")} tk
                  </span>
                )}
              </div>
              <button
                disabled={parseInt(quantity) === 0}
                onClick={() => handleBuyNow()}
                className={` w-full xl:w-auto ${parseInt(quantity) === 0
                  ? "btn-disabled"
                  : "btn-primary cursor-pointer"
                  }`}
              >
                {"Buy Now"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
