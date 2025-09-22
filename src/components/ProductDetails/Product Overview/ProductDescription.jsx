import React from "react";

const ProductDescription = ({ product }) => {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: product?.description }}
      className="text-gray-700 leading-relaxed space-y-2 mce-content-body"
    ></div>
  );
};

export default ProductDescription;
