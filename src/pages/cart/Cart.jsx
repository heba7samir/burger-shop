
import { BreadCrumbs } from '../../components/BreadCrumbs/BreadCrumbs'
import { Link } from 'react-router-dom'
import React, { useEffect, useState } from 'react'
//
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../../reduxToolkit/slices/cartSlice";



export const Cart = () => {
  // const [cartItems, setCartItems] = useState([]);
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  // useEffect(() => {
  //   const cart = JSON.parse(localStorage.getItem("cart")) || [];
  //   setCartItems(cart);
  // }, []);
  return (
    <>
      <BreadCrumbs />
      <div className="main-section">
        <div className="container">
          {cartItems.length === 0 ? (
            <>
              <div className="text-content">
                <h2>Your Cart Is currently empty</h2>
              </div>

              <div className="btn">
                <Link to={"/shop"}>return to shop</Link>
              </div>
            </>
          ) : (
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="image">
                    <img
                      src={`http://localhost:1337${item?.IMAGE?.url}`}
                      alt={item.NAME}
                      width="100"
                    />
              </div>

                  <h3>{item.NAME}</h3>
                  <div className="prices">
                    <p>{item.PRICE} EGP</p>
                    <p>Qty: {item.quantity}</p>
                  </div>

                  <div className="btn">
                    <button onClick={() => dispatch(removeFromCart(item.id))}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}

                <div className="btn">
                  <button onClick={() => dispatch(clearCart())}>
                    Clear Cart
                  </button>
              </div>
            </div>
          )}

          {/* <div className="text-content">
            <h2>Your Cart Is currently empty</h2>
          </div>
          
          <div className="btn">
            <Link to={"/shop"}>return to shop</Link>
          </div> */}
        </div>
      </div>
    </>
  )
  
}
