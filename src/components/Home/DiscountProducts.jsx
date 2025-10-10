import { useEffect, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import { Link } from "react-router-dom";
import Card from "../Checkout-12/Discounted/Card";
import { getDiscountedProducts } from "../../api/productApi";
import Skeleton from "react-loading-skeleton";
import 'react-loading-skeleton/dist/skeleton.css'
import ProductCardSkeleton from "./ProductCardSkeleton";



const DiscountProducts = () => {
    const [products, setProducts] = useState([])
    const [discountPercent, setDiscountPercent] = useState(0)
    const [loading, setLoading] = useState(false)
    useEffect(() => {
        setLoading(true)
        getDiscountedProducts()
            // .then((res) => res.json())
            .then((data) => {
                setProducts(data.data.slice(0, 4));
                setLoading(false);
            })

    }, [])
    useEffect(() => {
        products.forEach(product => {
            let discount = product.discountPrice ? (100 - ((product.discountPrice * 100) / product.price)).toFixed(0) : 0;
            if (discount > 0 && discount > discountPercent) setDiscountPercent(discount);
        })
    }, [products])
    return (
        // protom line e items-center hobe 
        <>
            {discountPercent!=0 &&
                <div className="container mx-auto  flex flex-col py-2 md:py-5 ">
                    <div className="flex flex-col items-center md:flex-row md:justify-between md:items-center">
                        <h2 className="text-xl lg:text-3xl my-3 md:my-5">🔥  Upto <span className="text-amber-500 font-bold">{discountPercent}% Discount</span></h2>
                        {/* <Link to={'/products'} className="btn-secondary">View All</Link> */}
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4  gap-2 md:gap-5 items-center justify-center place-items-center ">

                        {loading ? (
                            [...Array(4)].map((_, index) => <ProductCardSkeleton key={index} />)
                        ) : (
                            products.map(product => <ProductCard key={product.id} item={product} />)
                        )}
                    </div>
                </div>}
        </>
    );
};

export default DiscountProducts;