// import React, { useEffect, useState } from 'react'
import Styles from "./Home.module.css";
import PopularCategory from "./HomeComponents/PopularCategory";
import ResentProduct from "./HomeComponents/ResentProduct";
import StaticSlider from "./HomeComponents/StaticSlider";
export default function Home() {
  return (
    <div className="container">
      <StaticSlider/>
      <PopularCategory/>
      <ResentProduct />
    </div>
  );
}
