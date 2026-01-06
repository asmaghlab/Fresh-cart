import axios from "axios";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";

export default function PopularCategory() {
  const [Categories, setCategories] = useState([]);

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 7,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  async function GetCategory() {
    try {
      let { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/categories`
      );
      console.log(data);
      setCategories(data.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    GetCategory();
  }, []);

  return (
    <div className="container my-5">
      <h2 className="fw-bold mb-4 ">Shop Popular Category</h2>

     <Slider {...settings}>
  {Categories?.map(category => (
    <div key={category._id} className="px-2">
      <div className="card border-0 shadow-sm rounded-3 overflow-hidden mb-4 h-100">
       
        <div style={{ height: "220px", overflow: "hidden" }}>
          <img
            src={category.image}
            className="w-100"
            alt={category.name}
            style={{ height: "100%", objectFit: "cover" }}
          />
        </div>

      
        <div className="card-body text-center d-flex align-items-center justify-content-center" style={{ minHeight: "70px" }}>
          <h6 className="card-title fw-bold mb-0">{category.name}</h6>
        </div>
      </div>
    </div>
  ))}
</Slider>

    </div>
  );
}
