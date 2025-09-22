import { useEffect, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import { Link } from "react-router-dom";
import { getCategoryWomen } from "../../api/categoryApi";
import ProductCardSkeleton from "./ProductCardSkeleton";
import { useSelector } from 'react-redux';

const HomeCategory = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false)
    const categories = useSelector((state) => state.category.categories);
    // console.log(categories)
    // useEffect(() => {
    //     setLoading(true)
    //     getCategoryWomen()
    //         .then((data) => {
    //             setProducts(data.data.slice(0, 4));
    //             setLoading(false)
    //         });
    // }, []);
    return (
        <>
        { categories.map(category =>
        <div className="container mx-auto my-10 flex flex-col py-10">
            <div className="flex flex-col items-center md:flex-row md:justify-between md:items-center mb-5">
                <h2 className="text-xl lg:text-3xl mb-5 font-semibold">
                    {category.name} Collection
                </h2>
                <Link
                    to={"/products?category=" + category.name}
                    className="btn-secondary"
                >
                    View All
                </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  gap-5 items-center justify-center place-items-center ">
                {loading ? (
                    [...Array(4)].map((_, index) => <ProductCardSkeleton key={index} />)
                ) : (
                    category.product.slice(0,4).map(product => <ProductCard key={product.id} item={product} />)
                )}
            </div>
        </div>
        )}
    </>
    );
};

export default HomeCategory;
