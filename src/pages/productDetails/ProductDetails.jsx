// import React from 'react'
// import { BreadCrumbs } from '../../components/BreadCrumbs/BreadCrumbs'

// export const ProductDetails = () => {
//   return (
//       <main>
//           <BreadCrumbs/>
//    </main>
//   )
// }

// import React, { useEffect } from "react";
// import { BreadCrumbs } from "../../components/breadCrumbs/BreadCrumbs";
// import { useDispatch, useSelector } from "react-redux";
// import { useParams } from "react-router-dom";
// import { getProductDetails } from "../../reduxToolkit/slices/GetAllProducts";

// const ProductDetails = () => {
//   const { slug } = useParams();
//   const dispatch = useDispatch();
//   useEffect(() => {
//     if (slug) {
//       dispatch(getProductDetails(slug));
//     }
//   }, [slug, dispatch]);

//   return (
//     <main className="productDetails">
//       <BreadCrumbs />

//       <div className="productDetails--container">
//         <div className="productDetails--image">
//           <img
//             src={"http://localhost:1337" + productDetails?.data?.attributes?.image?.data?.attributes?.url} alt={productDetails?.data?.attributes?.slug}
//             alt={productDetails?.NAME}
//             loading="lazy"
//           />
//         </div>

//         <div className="productDetails--content">
//           <h4>{productDetails?.data?.attributes?.name}</h4>
//           <p>{productDetails?.data?.attributes?.description}</p>

//           <span> {productDetails?.data?.attributes?.price}  EGP
//           </span>

//           <div className="card--btn">
//             <button>Add To Cart</button>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default ProductDetails;
//

import React, { useEffect } from "react";
import { BreadCrumbs } from "../../components/breadCrumbs/BreadCrumbs";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getProductDetails } from "../../reduxToolkit/slices/GetAllProducts";
import { FaStar } from "react-icons/fa";
const ProductDetails = () => {
  const { slug }= useParams();
  const dispatch = useDispatch();
  const { productDetails, isLoading} = useSelector(
    (state) => state.products
  );
  const imageUrl = `http://localhost:1337${productDetails?.IMAGE?.url}`;
  useEffect(() => {
    if (slug) {
      dispatch(getProductDetails(slug));
      console.log(productDetails);
    }
  }, [slug, dispatch]);

  if (isLoading) return <p>Loading...</p>;

  return (
    <main className="productDetails">
      <BreadCrumbs />

      <div className="productDetails--container">
        <div className="productDetails--image">
          <img
            src={
              productDetails?.IMAGE?.url
                ? `http://localhost:1337${productDetails?.IMAGE?.url}`
                : "/placeholder.png"
            }
            alt={productDetails?.NAME || "product"}
          />
        </div>

        <div className="productDetails--content">
          <h4>{productDetails?.NAME}</h4>
          <p>{productDetails?.DESCRIPTION}</p>

          <span>{productDetails?.PRICE} EGP</span>
          <div className="div-rate">
            <FaStar />
            <span>{productDetails?.Rate}</span>
            
          </div>
           <div className="card--btn">
            <button>Add To Cart</button>
          </div>
        </div>
       </div>
    </main>
  );
};

export default ProductDetails;