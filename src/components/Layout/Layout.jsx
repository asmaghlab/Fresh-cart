// import React, { useEffect, useState } from 'react'
import Styles from './Layout.module.css'
import Navbar from './../Navbar/Navbar';
import Footer from './../Footer/Footer';
import { Outlet } from 'react-router-dom';
export default function Layout() {
  
  return (
   <>
   <Navbar/>

   <div className={Styles.container}>
        <Outlet />
      </div>

   <Footer/>
   
   
   </>
  )
}
