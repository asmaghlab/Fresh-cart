
// import { useQuery } from '@tanstack/react-query'
// import Styles from './Brands.module.css'
// import axios from 'axios';
// import { toast } from 'react-toastify';
// export default function Brands() {

// import { useDispatch, useSelector } from "react-redux";
// import { stor } from "../../store";

    
// async function addProductToCart(id) {
//   try {
//     let data = await addProductToCart(id);
//     // console.log(data);

//     if (data.status === "success") {
//       toast.success("Product added successfully!", {
//         position: "bottom-right",
//         theme: "dark",
//       });
//     }
//   } catch (err) {
//     toast.error("Failed to add product!", {
//       position: "bottom-right",
//       theme: "colored",
//     });
//     console.error(err);
//   }
// }


//     async function getProduct() {
//   let {data}=await  axios.get(`https://ecommerce.routemisr.com/api/v1/products`)
//    return data
//   }


// let {isLoading,isError,isFetched,isFetching,data}=useQuery({
//   queryKey:["products"],
//   queryFn:getProduct,
//   select:(data) => data.filter((ele)=>ele.price<25),
//   staleTime:1000*60,
//   refetchOnWindowFocus:true
// })
// console.log(data);
// console.log(isLoading);
// console.log(isError);
// console.log(isFetching);
// console.log(isFetched);

//   return (
//  <>
//   <div className="container">
//     {data ? (
//       data.map((product) => (
//         <ProductItem
//           addProductToCart={addProductToCart}
//           product={product}
//           key={product.id}
//         />
//       ))
//     ) : (
//       <p>Loading...</p>
//     )}
//   </div>
// </>
    
//   )
// }




// import React, { useMemo } from 'react'

// export default function Brands({title}) {

//   const filter=useMemo(()=>{
//     console.log("filtering");

//     return title.include("a")?title:""
    
//   },[title])
//   return (
//     <div>

//       <h1>hello {filter}</h1>
//     </div>
//   )
// }


// import React, { useCallback, useState } from 'react'
// import { useSelector } from 'react-redux';

// export default function BrandsParent() {
//   const [count,setCount]=useState(0);

//   const increment =useCallback(()=>{

//     setCount(c=>c+1)
//   },[])
//   return (
//     <>   
//     <h1 className='pt-5 mt-5'>count is {count}</h1>
//     <BrandChild onClick={increment}></BrandChild>
//     </>
//   )
// }


// function BrandChild({onClick}){
//   console.log("child");
//   return <button onClick={onClick}>+</button>
// }

// console.log(x);
import React from "react";
import { useSelector, useDispatch } from "react-redux"; // ✅ لازم
import { decrease, increase, increaseByvalue } from "../Slice/CounterSlice";
import { Helmet } from "react-helmet";



export default function Brands() {
  const x = useSelector((store) => store.counter.value);
  const dispatch = useDispatch();

  return (
    // document.title='homee',

    
    <div className="mt-5 text-center">
        <Helmet>
                <meta charSet="utf-8" />
                <title>My Title</title>
                <link rel="canonical" href="http://mysite.com/example" />
            </Helmet>
      <h2>Counter: {x}</h2>
      <button
        onClick={() => dispatch(decrease())}
        className="btn btn-danger mx-3"
      >
        Decrease
      </button>
      <button
        onClick={() => dispatch(increase())}
        className="btn btn-success"
      >
        Increase
      </button>
      <button
        onClick={() => dispatch(increaseByvalue(40))}
        className="btn btn-primary"
      >
        Increase
      </button>
    </div>
  );
}


