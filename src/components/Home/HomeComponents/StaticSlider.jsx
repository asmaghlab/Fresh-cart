import React from "react";
import Slider from "react-slick";

import slider1 from "../../../assets/images/slider-image-3.jpeg";
import slider3 from "../../../assets/images/slider-image-2.jpeg";
import static1 from "../../../assets/images/slider-image-1.jpeg";
import static2 from "../../../assets/images/assortment-citrus-fruits.png";

export default function StaticSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div className="container my-4">
      <div className="row px-0">
        {/* Slider Section */}
        <div className="col-lg-9 col-md-8 col-12 mb-5  mb-md-0 px-0 ">
          <Slider {...settings}  >
            
            <img
              src={slider1}
              alt="slider1"
              style={{
                width: "100%",
                height: "540px",
                objectFit: "cover",
              }}
            />
         
            <img
              src={static1}
              alt="static1"
              style={{
                width: "100%",
                height: "540px",
                objectFit: "cover",
              }}
            />
          </Slider>
        </div>

      
        <div className="col-lg-3 col-md-4 col-12 d-flex flex-column ">
          <img
            src={static1}
            alt="static1"
         
            style={{
              width: "100%",
              height: "270px",
              objectFit: "cover",
            }}
          />
          <img
            src={slider3}
            alt="static2"
            style={{
              width: "100%",
              height: "270px",
              objectFit: "cover",
            }}
          />
        </div>
      </div>
    </div>
  );
}
