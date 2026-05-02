import React, { useEffect, useState } from 'react'
import { BreadCrumbs } from '../../components/BreadCrumbs/BreadCrumbs';
import  {FilterCategoryItem}  from '../../components/FilterCategoryItem/FilterCategoryItem';
import  Card  from '../../components/card/Card';
import { useDispatch, useSelector } from 'react-redux';
import { filterCategory, getAllCategories, getAllProducts } from '../../reduxToolkit/slices/GetAllProducts';

export const Shop = () => {
  // const { allCategories } = useSelector((state) => state.products);
  const { allCategories, filterCategoryItems } = useSelector((state) => state.products);
  const [activeIndex, setActiveIndx] = useState(2);
  const [activeTitle, setActiveTitle] = useState("Burgers");
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAllCategories());
    dispatch(filterCategory(activeTitle))
  }, [dispatch, activeTitle]);
  console.log(filterCategoryItems);
  
  
  return (
    <>
    <BreadCrumbs />
    <div className="main-section">
      <div className="container">
        <div className="text-content">
          <p>All Products</p>
            <h2>All Products</h2>
          </div>
          <div className="filter--category" >
            {allCategories?.data?.map((category,index) => (
              <FilterCategoryItem categoryData={category} key={category.id} isActive={activeIndex === index}
                onClick={() => {
                  setActiveIndx(index);
                  setActiveTitle(category?.title);
            

                }}
                />
            ))
            }
            
          </div>
          
          <div className="shop--items">
          
            {filterCategoryItems?.map((category) =>
              category?.products?.map((product) => (
                <Card key={product.id} productData={product} />
              ))
            )}

            </div>
          </div>
      </div>
    
  </>
    
      
  )
};

// import React, { useEffect } from "react";
// import { BreadCrumbs } from "../../components/BreadCrumbs/BreadCrumbs";
// import { FilterCategoryItem } from "../../components/FilterCategoryItem/FilterCategoryItem";
// import Card from "../../components/card/Card";
// import { useDispatch, useSelector } from "react-redux";
// import { getAllCategories, getAllProducts } from "../../reduxToolkit/slices/GetAllProducts";

// export const Shop = () => {
//   const dispatch = useDispatch();

//   const { allCategories, productData } = useSelector(
//     (state) => state.products
//   );
//   console.log(allCategories);

//   useEffect(() => {
//     dispatch(getAllCategories());
//     dispatch(getAllProducts());
//   }, [dispatch]);

//   return (
//     <>
//       <BreadCrumbs />

//       <div className="main-section">
//         <div className="container">

//           {/* FILTER */}
//           <div className="filter--category">
//             {allCategories?.map((cat) => (
//               <FilterCategoryItem
               
//                 key={cat.id}
//                 title={cat.title}
//               />
//             ))}
//           </div>

//           {/* PRODUCTS */}
//           <div className="shop--items">
//             {productData?.map((item) => (
//               <Card key={item.id} productData={item.title} />
//             ))}
//           </div>

//         </div>
//       </div>
//     </>
//   );
// };