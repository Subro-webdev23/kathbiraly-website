
import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard/ProductCard";
import CompanyInfo from "../components/shared/CompanyInfo";
import { getProducts } from "../api/productApi";
import { getCategory } from "../api/categoryApi";
import ProductCardSkeleton from "../components/Home/ProductCardSkeleton";
import Skeleton from "react-loading-skeleton";
import 'react-loading-skeleton/dist/skeleton.css';

const Products = () => {
    const [searchParams] = useSearchParams();
    const category = searchParams.get("category")?.toLowerCase() || "";
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            setError("");
            try {
                let data = [];
                if (category) {
                    data = await getCategory(category);
                } else {
                    data = await getProducts();
                }

                // Defensive: make sure data is an array
                setProducts(
                    Array.isArray(data)
                        ? data
                        : Array.isArray(data.data)
                            ? data.data
                            : []
                );
            } catch (err) {
                console.error("Failed to load products:", err);
                setProducts([]);
                setError("Failed to load products. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [category]);


    return (
        <div className="bg-white px-2">
            <div className="container mx-auto flex flex-col py-4 md:py-10">
                <div className="flex flex-col items-center md:flex-row md:justify-between md:items-center md:mb-5">
                    <h2 className="text-xl lg:text-3xl mb-4 md:mb-5 font-semibold">
                        {loading ? (
                            <Skeleton width={250} height={30} />
                        ) : (
                            category
                                ? `${category.charAt(0).toUpperCase() + category.slice(1)} Products`
                                : "All Products"
                        )}
                    </h2>
                </div>

                {error && (
                    <div className="text-center text-red-500 mb-5">{error}</div>
                )}

                <div className="flex justify-center">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-5 items-start justify-center place-items-center">
                        {loading ? (
                            [...Array(8)].map((_, index) => <ProductCardSkeleton key={index} />)
                        ) : (
                            products.map((item) => (
                                <ProductCard key={item._id || item.title} item={item} />
                            ))
                        )}
                    </div>
                    {!loading && products.length === 0 && !error && (
                        <div className="text-center text-gray-500 mt-10">No products found.</div>
                    )}
                </div>
            </div>
            <CompanyInfo />
        </div>
    );
};

export default Products;
