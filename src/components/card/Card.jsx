
import React from "react";
import { FaStar } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../../reduxToolkit/slices/cartSlice";


const Card = ({ productData }) => {
    const imageUrl = `http://localhost:1337${productData?.IMAGE?.url}`;
    const dispatch = useDispatch();
    const navigate = useNavigate();

    return (
        <div className="card">
            {productData?.features && (<div className="newBadge">
                <span>New</span>
            </div>)}
                <div className="image">
                <img
                    src={"http://localhost:1337" + productData?.IMAGE?.url}
                    alt={productData?.NAME}
                    loading="lazy"
                />  
                {/* {productData?.IMAGE?.length > 0 ? (
                    <img src={`http://localhost:1337${productData.IMAGE[0].url}`} />
                ) : (
                    <img src="/placeholder.png" />
                )} */}
                </div>
                <div className="card--price">
                    <div className="price">
                        <span>{productData?.PRICE} EGP</span>
                    </div>

                    {productData?.Rate && (
                        <div className="rate">
                            <FaStar />
                            <span>{productData?.Rate}</span>
                        </div>
                    )}
                </div>
            
                <div className="card--title">
                    <Link to={`/shop/${productData?.slug}`}>
                    {productData?.NAME}
                    
                    </Link>
                </div>
                <div className="card--option">
                    {productData?.PIECES && (
                        <div className="option">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <rect x="0.5" y="0.5" width="19" height="19" rx="9.5" stroke="#D62828" />
                                <path
                                    d="M8.39644 13.3107L5.14644 10.0607C4.95119 9.86541 4.95119 9.54883 5.14644 9.35355L5.85353 8.64644C6.04879 8.45117 6.36539 8.45117 6.56064 8.64644L8.75 10.8358L13.4394 6.14644C13.6346 5.95119 13.9512 5.95119 14.1465 6.14644L14.8536 6.85355C15.0488 7.0488 15.0488 7.36539 14.8536 7.56066L9.10355 13.3107C8.90828 13.5059 8.5917 13.5059 8.39644 13.3107Z"
                                    fill="#D62828"
                                />
                            </svg>
                            <span>{productData?.PIECES} Pieces</span>
                        </div>
                    )}
                    {productData?.TYPE && (
                        <div className="option">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <rect x="0.5" y="0.5" width="19" height="19" rx="9.5" stroke="#D62828" />
                                <path
                                    d="M8.39644 13.3107L5.14644 10.0607C4.95119 9.86541 4.95119 9.54883 5.14644 9.35355L5.85353 8.64644C6.04879 8.45117 6.36539 8.45117 6.56064 8.64644L8.75 10.8358L13.4394 6.14644C13.6346 5.95119 13.9512 5.95119 14.1465 6.14644L14.8536 6.85355C15.0488 7.0488 15.0488 7.36539 14.8536 7.56066L9.10355 13.3107C8.90828 13.5059 8.5917 13.5059 8.39644 13.3107Z"
                                    fill="#D62828"
                                />
                            </svg>
                            <span>{productData?.TYPE}</span>
                        </div>
                    )}
                </div>

                <div className="btn">
                {/* <button >Add To Cart</button> */}
                <button onClick={() => {
                    dispatch(addToCart(productData));
                    // navigate("/cart");
                }}>
                    Add To Cart
                </button>
                </div>
            </div>

      

        
    );
};

export default Card;