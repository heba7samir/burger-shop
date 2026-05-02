import React from 'react'
import { BreadCrumbs } from '../../components/BreadCrumbs/BreadCrumbs'
import { FaUser } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
export const Contact = () => {
  return (
    <>
       <BreadCrumbs />
       <div className="main-section">
         <div className="container">
   
           <div className="text-content">
            <p>Shop by category</p>
            <h2>Send Us Message</h2>
          </div>
          <div className="div">
            <div className="form">
              <div className="data">
                <input
                  type="text"
                  placeholder="Name"
                  
                  className='name'
                  
                />
                
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className='phone'
                  
                />
               
                <input
                  type="text"
                  placeholder="Subject"
                  className='subject'
                  
                />
                
              </div>
              <div className="message">
                <textarea
                  placeholder="Message"
                  rows="6"
                 className='msg'
                ></textarea>
              </div>
              <div className="btn">
                <button
                  type="submit"
                 
                >
                  Send Message
                </button>
              </div>

            </div>
          </div>
          
          
          
          
         </div>
       </div>
     </>
  )
}
