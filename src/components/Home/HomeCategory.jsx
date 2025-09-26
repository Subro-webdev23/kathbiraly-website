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
            {categories.map(category =>
                <div className="container mx-auto flex flex-col md:py-5">
                    <div className="flex justify-between items-center md:flex-row md:justify-between md:items-center my-3 md:mb-5">
                        <h2 className="text-xl lg:text-3xl font-semibold">
                            {category.name} Collection
                        </h2>
                        <Link
                            to={"/products?category=" + category.name}
                            className="btn-secondary"
                        >
                            View All
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-5 items-center justify-center place-items-center ">
                        {loading ? (
                            [...Array(4)].map((_, index) => <ProductCardSkeleton key={index} />)
                        ) : (
                            category.product.slice(0, 4).map(product => <ProductCard key={product.id} item={{...product, category}} />)
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export default HomeCategory;
