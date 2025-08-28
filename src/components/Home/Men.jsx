import { useEffect, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import { Link } from "react-router-dom";
import { getCategoryMen } from "../../api/categoryApi";

const Men = () => {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        getCategoryMen()
            .then((data) => {
                // console.log(data.data);

                setProducts(data.data.slice(0, 4));
            });
    }, []);
    return (

        <div className="container mx-auto my-10 flex flex-col py-10 ">
            <div className="flex flex-col items-center md:flex-row md:justify-between md:items-center mb-5">
                <h2 className="text-xl lg:text-3xl mb-5 font-semibold">Men Collection</h2>
                <Link to={"/products?category=men"} className="btn-secondary">View All</Link>
            </div>
            {/* Corrected grid layout below */}
            <div className="grid grid-cols-2 mx-auto sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {
                    products.map((item, index) => <ProductCard key={index} item={item} />)
                }
            </div>
        </div>
    );
};

export default Men;