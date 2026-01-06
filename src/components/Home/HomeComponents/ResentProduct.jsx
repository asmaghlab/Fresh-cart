import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import ProductItem from "../../Shared/ProductItem";
import Loader from "../../Shared/Loader";
import { CartContext } from "../../CartContext/CartContext";
import { toast } from "react-toastify";

export default function ResentProduct() {
  let {addToCart}=useContext(CartContext)
  const [Products, setProducts] = useState([]);

  function GetProducts() {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/products")
      .then(({ data }) => {
        setProducts(data.data);
        console.log(data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  useEffect(() => {
    GetProducts();
  }, []);


async function addProductToCart(id) {
  try {
    let data = await addToCart(id);
    // console.log(data);

    if (data.status === "success") {
      toast.success("Product added successfully!", {
        position: "bottom-right",
        theme: "dark",
      });
    }
  } catch (err) {
    toast.error("Failed to add product!", {
      position: "bottom-right",
      theme: "colored",
    });
    console.error(err);
  }
}

  return (
    <>
      <div className="d-flex flex-wrap my-5">


{Products.length==0 &&<Loader/> }
        
{Products.length !==0 && Products.map(product=> <ProductItem addProductToCart={addProductToCart}  product={product}  key={product.id} />)



}

       
      </div>
    </>
  );
}
