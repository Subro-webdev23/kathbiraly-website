import React, { useEffect, useState } from "react";
import watch1 from "./../../assets/watch1.png";
import watch2 from "./../../assets/watch2.png";
import watch3 from "./../../assets/watch3.png";
import watch4 from "./../../assets/watch4.png";
import ProductImage from "./Product Image/ProductImage";
import ProductActions from "./Product Actions/ProductActions";
import ProductOverview from "./Product Overview/ProductOverview";
import SimilarProducts from "./Similar Products/SimilarProducts";
import { Navigate, useParams, useSearchParams } from "react-router-dom";
import CompanyInfo from "../shared/CompanyInfo";
import { getSingleProduct } from "../../api/productApi";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Breadcrumbs from "../Breadcrumbs/Breadcrumbs";
import { dataLayer, getBrowserIp } from "../../api/gtagApi";

const ProductDetails = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const [signleProduct, setSignleProduct] = useState({});
  const [loading, setLoading] = useState(false);
  const order = searchParams.get("order");
  const campaign = searchParams.get("campaign");
  console.log("signleP", signleProduct);

  useEffect(() => {
    if (id) {
      setLoading(true);
      getSingleProduct(id, order, campaign)
        .then((data) => {
          // console.log(data, 'single product');

          setSignleProduct({ ...data.data, rating: 5, reviews: 500 });
        })
        .catch((err) => {
          setSignleProduct({rating: 5, reviews: 500 });
          console.log("Product fetch failed:", err);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [id]);

  useEffect(() => {
    // <<<<<<< skeleton
    //     if (signleProduct) {
    //       dataLayer.push({ ecommerce: null });
    //       dataLayer.push({
    //         event: "view_item",
    //         ecommerce: {
    //           items: [{
    //             item_name: signleProduct.name,
    //             item_id: signleProduct.id,
    //             price: signleProduct.price,
    //             discount: signleProduct.discountPrice && signleProduct.discountPrice < signleProduct.price ? signleProduct.price - signleProduct.discountPrice : 0,
    //             item_brand: "",
    //             item_category: signleProduct?.category?.name ?? "",
    //             item_category2: "",
    //             item_category3: "",
    //             item_category4: "",
    //             item_variant: "",
    //             item_list_name: "",
    //             item_list_id: "",
    //             index: 0,
    //             quantity: 1,
    //           }]
    //         }
    //       });
    // =======
    if (Object.keys(signleProduct).length) {
      dataLayer.push({ ecommerce: null });
      dataLayer.push({
        event: "view_item",
        content_ids: [10000 + signleProduct.id],
        content_name: signleProduct.name,
        currency: "BDT",
        external_id: getBrowserIp(),
        value: signleProduct.discountPrice || signleProduct.price,
        ecommerce: {
          items: [{
            item_name: signleProduct.name,
            item_id: signleProduct.id,
            price: signleProduct.price,
            discount: signleProduct.discountPrice && signleProduct.discountPrice < signleProduct.price ? signleProduct.price - signleProduct.discountPrice : 0,
            item_brand: "",
            item_category: signleProduct?.category?.name ?? "",
            item_category2: "",
            item_category3: "",
            item_category4: "",
            item_variant: "",
            item_list_name: "",
            item_list_id: "",
            index: 0,
            quantity: 1,
          }]
        }
      });
      //  main
    }

  }, [signleProduct]);

  if (Object.keys(signleProduct).length && !signleProduct.id) {
    return <Navigate to="/not-found" replace />;
  }

  // if (isNaN(Number(id))) {
  //   return <Navigate to="/not-found" replace />;
  // }
  return (
    <div className=" max-w-7xl mx-auto bg-white ">
      <Breadcrumbs product={signleProduct} />
      <div className=" rounded-3xl w-full flex flex-col lg:flex-row gap-6 lg:gap-8">
        {/* Left Section: Product Image Gallery */}

        {loading ? (
          <Skeleton height={490} width={590} />
        ) : (
          <ProductImage product={signleProduct} />
        )}

        {/* Right Section: Product Details and Actions */}
        {loading ? (
          <div className="flex flex-col gap-3 w-full">
            <Skeleton height={40} width="70%" />
            <Skeleton height={30} width="60%" />
            <Skeleton height={60} width="80%" />
            <Skeleton count={3} height={20} />
          </div>
        ) : (
          <ProductActions product={signleProduct} />
        )}
      </div>
      {/* Product Overview */}

      <div className="mt-0 md:mt-6">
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
