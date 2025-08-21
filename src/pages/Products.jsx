// ProductsPage.jsx
import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard/ProductCard";
import CompanyInfo from "../components/shared/CompanyInfo";

const Products = () => {
    const [searchParams] = useSearchParams();
    const category = searchParams.get("category")?.toLowerCase() || ""; 
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
    setLoading(true);

    let url = "http://18.141.225.53:3000/products";
    if (category) {
        url = `http://18.141.225.53:3000/products/category-search/${category}`;
    }

    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            
            if (Array.isArray(data)) {
                setProducts(data);
            } else if (Array.isArray(data.data)) {
                setProducts(data.data);
            } else {
                setProducts([]);
                // console.error("Unexpected API response:", data);
            }
        })
        .catch((err) => {
            // console.error("Failed to load products:", err);
            setProducts([]);
        })
        .finally(() => setLoading(false));
}, [category]);


    if (loading) return <div className="p-10">Loading...</div>;

    return (
        <div className="bg-white">
            <div className="container mx-auto flex flex-col py-10 ">
                <div className="flex flex-col items-center md:flex-row md:justify-between md:items-center mb-5">
                    <h2 className="text-xl lg:text-3xl mb-5 font-semibold">
                        {category
                            ? `${category.charAt(0).toUpperCase() + category.slice(1)} Products`
                            : "All Products"}
                    </h2>
                </div>
                {products.length === 0 ? (
                    <div className="text-center text-gray-500">No products found.</div>
                ) : (
                    <div className="flex justify-center">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-center justify-center place-items-center">
                            {products.map((item) => (
                                <ProductCard key={item._id || item.title} item={item} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
            <CompanyInfo />
        </div>
    );
};

export default Products;
