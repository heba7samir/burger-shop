import React, { useState } from 'react'

export const FilterCategoryItem = ({ categoryData, isActive, onClick }) => {
 
    const imageUrl = categoryData?.products?.[0]?.IMAGE?.url
        ? `http://localhost:1337${categoryData.products[0].IMAGE.url}`
        : "/placeholder.png";
    return (
      
        <div className={`filterCategory--container  ${isActive ? "active" : ""}`} onClick={onClick}>
          <div className="filter-image">
                {/* <img src="./assets/Images/747ba988e9e46d6503b1af4251a66afb588478fb.jpg" alt="" /> */}
                <img src={imageUrl} alt="" />
                <span>{categoryData.title}</span>
                {/* {isActive && <span className="check-icon">✔</span>} */}
          </div>
         
              
    </div>
  )
}
// export const FilterCategoryItem = ({ category, activeCategory, setActiveCategory }) => {
//     const isActive = activeCategory === category.title;

//     return (
//         <div
//             className={`filterCategory--container ${isActive ? "active" : ""}`}
//             onClick={() => setActiveCategory(category.title)}
//         >
//             <div className="filter-image">
//                 <img src="./assets/Images/747ba988e9e46d6503b1af4251a66afb588478fb.jpg" />
//                 <span>{category.title}</span>
//             </div>
//         </div>
//     );
// };

// import React from "react";

// export const FilterCategoryItem = ({ title }) => {
//     return (
//         <div className="filterCategory--container">
//             <div className="filter-image">
//                 <img
//                     src={"http://localhost:1337" + title?.IMAGE?.data?.url}
//                     alt=""
//                 />
//                 <span>{title}</span>
//             </div>
//         </div>
//     );
// };
// export const FilterCategoryItem = ({ category }) => {


//     const imageUrl = category?.products?.IMAGE?.url
//         ? `http://localhost:1337${category.products.IMAGE.url}`
//         : "/placeholder.png";

//     return (
//         <div className="filterCategory--container">
//             <div className="filter-image">

//                 <img src={imageUrl} alt={category?.title} />

//                 <span>{title}</span>

//             </div>
//         </div>
//     );
// };
/////

