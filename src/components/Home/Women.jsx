import { useEffect, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import { Link } from "react-router-dom";

const Women = () => {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        fetch(`http://18.141.225.53:3000/products/category-search/women`)
            .then((res) => res.json())
            .then((data) => {       
                // console.log(data.data);
                         
                setProducts(data.data.slice(0, 4));
            });
    }, []);
    return (
        <div className="container mx-auto my-10 flex flex-col py-10">
            <div className="flex flex-col items-center md:flex-row md:justify-between md:items-center mb-5">
                <h2 className="text-xl lg:text-3xl mb-5 font-semibold">
                    Women Collection
                </h2>
                <Link
                    to={"/products?category=women"}
                    className="btn-secondary"
                >
                    View All
                </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  gap-5 items-center justify-center place-items-center ">
                {products.map((item) => (
                    <ProductCard key={item._id || item.title} item={item} />
                ))}
            </div>
        </div>
    );
};

export default Women;
