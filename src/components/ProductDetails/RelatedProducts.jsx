import axios from "axios";
import React, { useState, useEffect, useContext } from "react";
import ProductItem from "../Shared/ProductItem";
import Loader from "../Shared/Loader";
import { CartContext } from "../CartContext/CartContext";
import { toast } from "react-toastify";

export default function RelatedProducts({ categoryId }) {
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  function getProducts() {
    setLoading(true);
    axios
      .get("https://ecommerce.routemisr.com/api/v1/products")
      .then(({ data }) => {
        const res = data.data.filter(
          (product) => product.category._id === categoryId
        );
        setRelatedProducts(res);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }

  useEffect(() => {
    if (categoryId) {
      getProducts();
    }
  }, [categoryId]);

 
  async function addProductToCart(id) {
    try {
      let data = await addToCart(id);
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
      console.log(err);
      
    }
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="d-flex flex-wrap mt-5">
      {relatedProducts.length > 0 ? (
        relatedProducts.map((product) => (
          <ProductItem
            product={product}
            key={product._id}
            addProductToCart={addProductToCart}
          />
        ))
      ) : (
        <p className="text-muted">No related products found.</p>
      )}
    </div>
  );
}
