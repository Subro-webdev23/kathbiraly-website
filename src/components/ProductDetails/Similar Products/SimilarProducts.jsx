import { ArrowLeft, ArrowRight, Heart } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import ProductCard from '../../ProductCard/ProductCard';
import { Link } from 'react-router-dom';

const SimilarProducts = ({ category }) => {

    const [similarProducts, setSimilarProducts] = useState([]);
    // const similarProducts = [
    //     {
    //         id: 101,
    //         image: "https://i.ibb.co.com/zHRv3R0j/product-jpeg.jpg",
    //         name: "Omega Wrist Watch",
    //         currentPrice: "8,960",
    //         oldPrice: "14,800",
    //         discount: "20%",
    //     },
    //     {
    //         id: 102,
    //         image: "https://i.ibb.co.com/TqMCdYGv/61x-OJu-PQIj-L-AC-SL1500.webp",
    //         name: "Haller Cricket Ball",
    //         currentPrice: "950",
    //         oldPrice: "1,050",
    //     },
    //     {
    //         id: 103,
    //         image: "https://images.unsplash.com/photo-1527430253228-e93688616381",
    //         name: "Wireless Headphones",
    //         currentPrice: "9,150",
    //         oldPrice: "11,000",
    //         discount: "20%",
    //     },
    //     {
    //         id: 104,
    //         image: "https://i.ibb.co.com/PzMFg1js/canon-eos-r10-product-gallery-4-4c3e4de40d0041329dc2c3b50be964cb.webp",
    //         name: "Andress Mesh Router",
    //         currentPrice: "3,550",
    //         oldPrice: "4,000",
    //         discount: "12%",
    //     },

    // ];

    useEffect(() => {
        fetch(`http://18.141.225.53:3000/products/category-search/${category}`)
            .then((res) => res.json())
            .then((data) => {
                // console.log(data.data);

                setSimilarProducts(data.data.slice(0, 4));
            });
    }, [category]);
    // console.log("similarProducts", similarProducts);


    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Similar Products</h2>
                <div className="flex space-x-2">
                    <Link
                        to={`/products?category=${category}`}
                        className="btn-secondary">
                        View All
                    </Link>

                </div>
            </div>

            <div className="flex justify-around gap-5">
                {similarProducts.map((item) => (
                    <ProductCard key={item.id} item={item} />

                    // <div key={p.id} className="flex-none w-75 group bg-white rounded-2xl shadow-md overflow-hidden relative border-2 border-gray-200 hover:shadow-lg transition-shadow duration-300">
                    //     {p.discount && (
                    //         <div className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-red-700 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                    //             -{p.discount}
                    //         </div>
                    //     )}
                    //     <button className="absolute top-3 right-3 p-1 rounded-full bg-white bg-opacity-75 hover:bg-opacity-100 z-10">
                    //         <Heart size={20} className="text-gray-500 cursor-pointer hover:text-red-500 transition-colors" />
                    //     </button>

                    //     <img
                    //         src={p.image}
                    //         alt={p.name}
                    //         className="w-full cursor-pointer h-40 object-cover group-hover:scale-110 transition duration-300 rounded-t-xl"
                    //         onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/300x300/e0e0e0/333333?text=Image+Error`; }}
                    //     />

                    //     <div className="p-4">
                    //         <h3 className="text-lg font-semibold cursor-pointer hover:text-amber-500 text-gray-800 mb-2">{p.name}</h3>
                    //         <div className="flex items-baseline gap-5 mb-4">
                    //             <div>
                    //                 <span className="text-xl font-bold text-gray-900">৳{p.currentPrice}</span>
                    //                 {p.oldPrice && (
                    //                     <span className="text-sm text-gray-400 line-through ml-2">৳{p.oldPrice}</span>
                    //                 )}
                    //             </div>
                    //             <button
                    //                 onClick={() => handleAddToCart(p.id)}
                    //                 className="btn-primary"
                    //             >
                    //                 Buy Now
                    //             </button>
                    //         </div>


                    //     </div>
                    // </div>
                ))}
            </div>
        </div>
    );
};

export default SimilarProducts;