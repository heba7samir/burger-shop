import React from 'react'
import { BreadCrumbs } from '../../components/BreadCrumbs/BreadCrumbs'
export const About = () => {
  return (
   <>
      <BreadCrumbs />
      <div className="main-section">
        <div className="container">
  
          <div className="text-content">
            <p>What's New ?</p>
            <h2>About Us</h2>
          </div>
          <div className="about-us">
            <p>
              We are passionate about delivering high-quality products that combine
              style, comfort, and performance.
            </p>
          </div>
          <div className="about__cards">
            <div className="card-holder">
              <div className="cards">
                <h3>Our Mission</h3>
                <p>
                  To create products that inspire confidence and elevate everyday
                  experiences.
                </p>
              </div>

              <div className="cards">
                <h3>Our Vision</h3>
                <p>
                  To become a leading brand known for quality and innovation.
                </p>
              </div>
              <div className="cards">
                <h3>Why Choose Us</h3>
                <p>
                  Because we focus on every detail to give you the best experience.
                </p>
              </div>
            </div>
            <div className="image">
              <img src="../../../public/assets/Images/Hero-Banner.jpg" alt="" />
            </div>
          </div>
          <div className="about__story">
            <h2>Our Story</h2>
            <p>
              Founded with a vision to redefine quality, our journey started with
              a simple idea: deliver excellence.
            </p>
          </div>

          
        </div>
      </div>
      
    </>
  )
}
