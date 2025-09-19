import React, { useEffect, useState } from 'react';
import { getComboProducts } from '../api/productApi';
import Skeleton from 'react-loading-skeleton';
import CompanyInfo from '../components/shared/CompanyInfo';
import ProductCardSkeleton from '../components/Home/ProductCardSkeleton';
import ProductCard from '../components/ProductCard/ProductCard';
import 'react-loading-skeleton/dist/skeleton.css';
import ComboCard from '../components/Combo/ComboCard';

const Combo = () => {
    const [loading, setLoading] = useState(false);
    const [comboProducts, setComboProducts] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCombo = async () => {
            setLoading(true);
            setError("");
            try {
                const p = await getComboProducts();
                setComboProducts(p.data || []);
            } catch (err) {
                console.error("Failed to load products:", err);
                setComboProducts([]);
                setError("Failed to load products. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchCombo();
    }, []);

    // console.log("cp", comboProducts);

    return (
        <div className="bg-white">
            <div className="container mx-auto flex flex-col py-10">
                <div className="flex flex-col items-center md:flex-row md:justify-between md:items-center mb-5">
                    <h2 className="text-xl lg:text-3xl mb-5 font-semibold">
                        {loading ? (
                            <Skeleton width={250} height={30} />
                        ) : (
                            "Combo Products"
                        )}
                    </h2>
                </div>

                {error && (
                    <div className="text-center text-red-500 mb-5">{error}</div>
                )}

                <div className="flex justify-center">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-start justify-center place-items-center">
                        {loading ? (
                            [...Array(8)].map((_, index) => (
                                <ProductCardSkeleton key={index} />
                            ))
                        ) : (
                            comboProducts.map((item, i) => (
                                <ComboCard key={i} item={item} />
                            ))
                        )}
                    </div>
                    {!loading && comboProducts.length === 0 && !error && (
                        <div className="text-center text-gray-500 mt-10">
                            No products found.
                        </div>
                    )}
                </div>
            </div>
            <CompanyInfo />
        </div>
    );
};

export default Combo;
