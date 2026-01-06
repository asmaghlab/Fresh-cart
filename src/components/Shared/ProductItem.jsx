import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function ProductItem({ product, addProductToCart }) {
  let { imageCover, title, category, price, ratingsAverage, id } = product;

  const [loading, setLoading] = useState(false);

  async function handleAddToCart() {
    try {
      setLoading(true);
      await addProductToCart(id); 
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2 m-auto p-2">
      <div className="product h-100 shadow-sm border-0 d-flex flex-column">
        
        <Link to={`/productdetails/${id}/${category._id}`}>
          <img
            src={imageCover}
            alt={title}
            className="card-img-top"
            style={{
              height: "220px",
              objectFit: "cover",
              borderTopLeftRadius: "0.5rem",
              borderTopRightRadius: "0.5rem",
            }}
          />
          <div className="card-body d-flex flex-column p-3">
            <span className="text-main small mb-1">{category.name}</span>
            <h6
              className="fw-bold mb-2"
              style={{
                minHeight: "40px",
                overflow: "hidden",
                textOverflow: "ellipsis",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
              }}
            >
              {title}
            </h6>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <p className="mb-0">{price} EGP</p>
              <p className="mb-0">
                <i className="fa fa-star me-1 rating-color"></i>
                {ratingsAverage}
              </p>
            </div>
          </div>
        </Link>

        <div className="px-3 pb-3 mt-auto">
          <button
            onClick={handleAddToCart}
            className="mybtn btn mw-100"
            disabled={loading}
          >
            {loading ? (
              <>
                <i className="fa fa-spinner fa-spin me-2"></i>
                <span className="font-sm">Adding...</span>
              </>
            ) : (
              <>
                <i className="fa fa-cart-plus me-2"></i>
                <span className="font-sm">Add To Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
