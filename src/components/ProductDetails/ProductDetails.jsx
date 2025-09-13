import React, { useEffect, useState } from "react";
import watch1 from "./../../assets/watch1.png";
import watch2 from "./../../assets/watch2.png";
import watch3 from "./../../assets/watch3.png";
import watch4 from "./../../assets/watch4.png";
import ProductImage from "./Product Image/ProductImage";
import ProductActions from "./Product Actions/ProductActions";
import ProductOverview from "./Product Overview/ProductOverview";
import SimilarProducts from "./Similar Products/SimilarProducts";
import { useParams } from "react-router-dom";
import CompanyInfo from "../shared/CompanyInfo";
import { getSingleProduct } from "../../api/productApi";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ProductDetails = () => {
  const { id } = useParams();

  // const product = {
  //     id: 1,
  //     name: "Omega Wrist Watch| ChronoMaster 3000",
  //     discount: "35% Off",
  //     rating: 4.1,
  //     reviews: 332,
  //     currentPrice: "8,950",
  //     oldPrice: "14,800",
  //     inStock: 24,
  //     images: [
  //         watch1, watch2, watch3, watch4
  //     ],
  //     deliveryCharge: {
  //         insideDhaka: "70 Tk",
  //         outsideDhaka: "130 Tk",
  //     },
  //     deliveryTimeline: {
  //         insideDhaka: "1-2 working days",
  //         outsideDhaka: "2-3 working days",
  //     },
  //     phoneNumber: "+880 1328 519 407",
  //     brand: "Omega",
  //     model: "ChronoMaster 3000",
  //     skuNumber: "CM3000-2023",
  //     mainColor: "Black",
  //     warrantyDetails: "1 year manufacturer warranty 2 years service warranty",
  //     weight: "65 grams",
  //     materialType: "Lightweight Alloy (65 grams)",
  //     dimensions: "125 x 68 x 50",
  //     connectivity: "N/A",
  //     waterResistance: "Up to 50 meters",
  //     battery: "High-capacity battery designed for wristwatches, ensuring long-lasting performance and reliability."
  // };
  const [signleProduct, setSignleProduct] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      setLoading(true);
      getSingleProduct(id)
        .then((data) => {
          // console.log(data, 'single product');

          setSignleProduct({ ...data.data, rating: 5, reviews: 500 });
        })
        .catch((err) => {
          console.log("Product fetch failed:", err);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [id]);

  return (
    <div className=" max-w-7xl mx-auto bg-white ">
      <div className=" rounded-3xl w-full flex flex-col lg:flex-row gap-6 lg:gap-8">
        {/* Left Section: Product Image Gallery */}

        {loading ? (
          <Skeleton height={400} width={400} />
        ) : (
          <ProductImage product={signleProduct} />
        )}

        {/* Right Section: Product Details and Actions */}
        {loading ? (
          <div className="flex flex-col gap-3 w-full">
            <Skeleton height={30} width="70%" />
            <Skeleton height={25} width="50%" />
            <Skeleton height={40} width="40%" />
            <Skeleton count={3} height={20} />
          </div>
        ) : (
          <ProductActions product={signleProduct} />
        )}
      </div>
      {/* Product Overview */}

      <div className="mt-6">
        {loading ? (
          <Skeleton count={5} height={15} />
        ) : (
          <ProductOverview product={signleProduct} />
        )}
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array(4)
              .fill(0)
              .map((_, i) => (
                <div key={i} className="p-4 border rounded-lg">
                  <Skeleton height={160} className="mb-2" />
                  <Skeleton width="80%" height={20} />
                  <Skeleton width="40%" height={15} />
                </div>
              ))}
          </div>
        ) : (
          <SimilarProducts category={signleProduct?.category?.name} />
        )}
      </div>
    </div>
  );
};

export default ProductDetails;

//  <div className=" max-w-7xl mx-auto bg-white ">
//             <div className=" rounded-3xl w-full flex flex-col lg:flex-row gap-6 lg:gap-8">
//                 {/* Left Section: Product Image Gallery */}

//                 <ProductImage product={signleProduct} />

//                 {/* Right Section: Product Details and Actions */}
//                 <ProductActions product={signleProduct} />

//             </div>
//             {/* Product Overview */}
//             <ProductOverview product={signleProduct} />
//             <SimilarProducts category={signleProduct?.category?.name} />

//         </div>
