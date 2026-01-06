import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RelatedProducts from "./RelatedProducts";
import Slider from "react-slick";
import Loader from "../Shared/Loader";
import { CartContext } from "../CartContext/CartContext";
import { toast } from "react-toastify";

export default function ProductDetails() {
  const { id, categoryId } = useParams();
  const cleanId = id.trim();
  let { addToCart } = useContext(CartContext);
  const [productDetails, setProductDetails] = useState(null);
  const [addingToCart, setAddingToCart] = useState(false); // loader state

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

  async function addProductToCart(id) {
    if (addingToCart) return; 
    setAddingToCart(true);

    //  Show loading toast
    const toastId = toast.loading("Adding product to cart...");

    try {
      let data = await addToCart(id);
      // console.log(data);

      if (data.status === "success") {
        //  Update toast success
        toast.update(toastId, {
          render: "✅ Product added successfully!",
          type: "success",
          isLoading: false,
          autoClose: 1000,
          theme: "dark",
          position: "bottom-right",
          onClose: () => setAddingToCart(false),
        });
      } else {
        throw new Error("Add to cart failed");
      }
    } catch (err) {
      //  Update toast error
      toast.update(toastId, {
        render: "❌ Failed to add product!",
        type: "error",
        isLoading: false,
        autoClose: 2000,
        theme: "colored",
        position: "bottom-right",
        onClose: () => setAddingToCart(false),
      });
      console.error(err);
    }
  }

  function getProductDetails() {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/products/${cleanId}`)
      .then(({ data }) => {
        setProductDetails(data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  useEffect(() => {
    getProductDetails();
  }, [id]);

  if (!productDetails) {
    return <Loader />;
  }

  return (
    <div className="container py-5">
      <div className="row align-items-center mb-5">
        <div className="col-md-4">
          <Slider {...settings}>
            {productDetails.images.map((src, index) => (
              <img
                key={index}
                src={src}
                alt={productDetails.title}
                className="w-100 rounded shadow-sm"
              />
            ))}
          </Slider>
        </div>

        <div className="col-md-8">
          <h3 className="fw-bold mb-4 mt-3 mt-lg-0">{productDetails.title}</h3>
          <p className="text-muted">{productDetails.description}</p>
          <span className="badge text-main mb-3">
            {productDetails.category?.name}
          </span>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <p className="mb-0 fw-bold">{productDetails.price} EGP</p>
            <p className="mb-0 text-warning">
              <i className="fa fa-star me-1"></i>
              {productDetails.ratingsAverage}
            </p>
          </div>

          <button
            onClick={() => addProductToCart(productDetails.id)}
            className="mybtn btn mt-5 w-100"
            disabled={addingToCart} 
          >
            {addingToCart ? (
              <>
                <i className="fa fa-spinner fa-spin me-2"></i>
                Adding...
              </>
            ) : (
              <>
                <i className="fa fa-cart-plus me-2"></i>
                Add To Cart
              </>
            )}
          </button>
        </div>
      </div>

      <h2 className="fw-bold my-4">Related Products</h2>
      <RelatedProducts categoryId={categoryId} />
    </div>
  );
}
