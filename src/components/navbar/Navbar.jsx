import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { FaHeart } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";
import { MobileHandlerContext } from "../../utlis/mobileHandler";

import { CartContext } from "../../pages/cart/CartContext";


export const Navbar = () => {
    const { IsMobile, openMenu, setOpenMenu } = useContext(MobileHandlerContext);
    const { cart } = useContext(CartContext);
    return (
        <nav className='navbar'>
            <div className="container">
                <div className="logo">
                    <img src="./assets/Images/logo (1).png" alt="" />
                </div>
                <ul>
                    <NavLink to="/" end onClick={() => setOpenMenu(false)} className={({ isActive }) => isActive ? "active":""}>Home</NavLink>
                    <NavLink to="/about" onClick={() => setOpenMenu(false)} className={({ isActive }) => isActive ? "active" : ""}>About</NavLink>
                    <NavLink to="/shop" onClick={() => setOpenMenu(false)} className={({ isActive }) => isActive ? "active" : ""}>Shop</NavLink>
                    <NavLink to="/contact" onClick={() => setOpenMenu(false)} className={({ isActive }) => isActive ? "active" : ""}>Contact</NavLink>
                </ul>
                <div className="nav--icons">
                    <NavLink to={"/whishlist"}>
                        <div className="nav--icon">
                            <span>0</span>
                            <FaHeart />

                        </div>
                    </NavLink>
                   
                    <NavLink to={"/cart"}>
                        <div className="nav--icon">
                            <span>{cart.length}</span>
                            <MdOutlineShoppingCart />

                        </div>
                    </NavLink>

                </div>
                
                {IsMobile && <div className={`nav--baricon ${openMenu ? "menu-open" : ""}`}onClick={() => setOpenMenu(!openMenu)}>
                    <div></div>
                    <div></div>
                </div>}
                

            </div>

        </nav>
    )
}
