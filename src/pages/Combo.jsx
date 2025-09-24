import React, { useEffect, useState } from 'react';
import { getComboProducts } from '../api/productApi';
import Skeleton from 'react-loading-skeleton';
import CompanyInfo from '../components/shared/CompanyInfo';
import ProductCardSkeleton from '../components/Home/ProductCardSkeleton';
import ProductCard from '../components/ProductCard/ProductCard';
import 'react-loading-skeleton/dist/skeleton.css';
import ComboCard from '../components/Combo/ComboCard';
import Confetti from "react-confetti";

const Combo = () => {
    const [loading, setLoading] = useState(false);
    const [comboProducts, setComboProducts] = useState([]);
    const [error, setError] = useState("");
    const [showConfetti, setShowConfetti] = useState(false);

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

    useEffect(() => {
        if (!loading && comboProducts.length > 0) {
            setShowConfetti(true);
            const timer = setTimeout(() => setShowConfetti(false), 8000); // confetti lasts 3s
            return () => clearTimeout(timer);
        }
    }, [loading, comboProducts]);

    // console.log("cp", comboProducts);

    return (
        <div className="bg-white px-2">
            <div className="container mx-auto flex flex-col py-4 md:py-10">
                <div className="flex flex-col items-center md:flex-row md:justify-between md:items-center mb-4">
                    <h2 className="text-xl lg:text-3xl md:mb-5 font-semibold">
                        {loading ? (
                            <Skeleton width={250} height={30} />
                        ) : (
                            <h2 className="relative">Combo Product</h2>
                        )}
                        {showConfetti && <Confetti className="absolute left-0 top-0 z-0 size-full" numberOfPieces={500} recycle={false} />}
                    </h2>
                </div>

                {error && (
                    <div className="text-center text-red-500 mb-5">{error}</div>
                )}

                <div className="flex justify-center">
                    <div className="grid grid-cols-1 md:grid-cols-4  md:gap-5  items-start justify-center place-items-center">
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
