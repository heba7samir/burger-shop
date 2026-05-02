import React from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
export const BreadCrumbs = ({ page }) => {

    const { pathname } = useLocation();
    return (
        
       <section className='breadCrumbs'>
            <div className="breadCrumbs--text">
                {/* <Link to="/">Home </Link>  */}
                <NavLink to="/">Home</NavLink>
                <span className='page'> -{pathname.slice(1)}</span>
            </div>
        </section>
        
    )
}