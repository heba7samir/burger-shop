
import React, { useEffect } from 'react'
import { Banner } from '../../components/banner/Banner'
import  Card  from '../../components/card/Card'
import  Video  from '../../components/video/Video';
import { FaArrowRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay, Scrollbar } from "swiper/modules"
import { FaArrowLeft } from "react-icons/fa";
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { useDispatch, useSelector } from 'react-redux';
import { getMostSelling } from "../../reduxToolkit/slices/GetAllProducts";
export const Home = () => {
  const dispatch = useDispatch();
  const { productData } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(getMostSelling());
  }, [dispatch]);
  return (
    <>
      <Banner />

      <div className="main-section">
        <div className="container">

          <div className="text-content">
            <p>Most Selling</p>
            <h2>Most Selling</h2>
          </div>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={4.5}
            spaceBetween={30}
            loop={true}
            // navigation
            // pagination={{ clickable: true }}
            modules={[Navigation,Scrollbar]}
            navigation={{ nextEl: ".right-arrow", prevEl:".left-arrow"}}
            scrollbar={{el:".swiper--progress"}}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            breakpoints={{
              320: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 4 },
            }}
          >
            {productData?.map((item) => (
              <SwiperSlide key={item.id}>
                <Card productData={item} />
              </SwiperSlide>
            
                ),
            )}
            
          </Swiper>
          <div className="swiper--option">
            <div className="swiper--progress"></div>
            <div className="swiper--arrows">
              <div className="left-arrow arrow">
                <FaArrowLeft />
              </div>
              <div className="right-arrow arrow">
                <FaArrowRight />
              </div>
              
            </div>
            
          </div>
          

        </div>
      </div>
      <Video />
    </>
  )
}