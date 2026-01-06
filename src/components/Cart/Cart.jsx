import React, { useContext, useState } from "react";
import { CartContext } from "../CartContext/CartContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Loader from "../Shared/Loader";
import { useNavigate } from "react-router-dom";


export default function Cart() {
  let { cartDetails, removeProduct, updateQuantity } = useContext(CartContext);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();


  async function deleteProduct(id) {
    if (isProcessing) return;
    setIsProcessing(true);

    const toastId = toast.loading("Removing product...");
    try {
      let data = await removeProduct(id);

      toast.update(toastId, {
        render: "✅ Product removed successfully!",
        type: "success",
        isLoading: false,
        autoClose: 2000,
        onClose: () => setIsProcessing(false),
      });

      console.log(data);
    } catch (error) {
      toast.update(toastId, {
        render: "❌ Failed to remove product!",
        type: "error",
        isLoading: false,
        autoClose: 2000,
        onClose: () => setIsProcessing(false),
      });
      console.log(error);
    }
  }

  function increaseQuantity(id, currentCount) {
    updateQuantity(id, currentCount + 1);
  }

  function decreaseQuantity(id, currentCount) {
    if (currentCount > 1) {
      updateQuantity(id, currentCount - 1);
    } else {
      toast.warning("⚠️ Minimum quantity is 1", {
        autoClose: 1500,
        position: "bottom-right",
      });
    }
  }

  if (!cartDetails) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <Loader />
      </div>
    );
  }

  const products = cartDetails?.data?.products || [];

  return (
    <div className="container my-5  pt-3">
      <h2 className="fw-bold mb-4" style={{ color: "#0aad0a" }}>
        🛒 Your Shopping Cart
      </h2>

      <div className="table-responsive shadow rounded-3">
        <table className="table align-middle text-center mb-0">
          <thead style={{ backgroundColor: "#0aad0a", color: "white" }}>
            <tr>
              <th scope="col">Image</th>
              <th scope="col">Product</th>
              <th scope="col">Price</th>
              <th scope="col">Quantity</th>
              <th scope="col">Total</th>
              <th scope="col">Remove</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((product) => (
                <tr key={product.product._id}>
                  <td>
                    <img
                      src={product.product.imageCover}
                      alt={product.product.title}
                      style={{
                        width: "90px",
                        height: "90px",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                  </td>
                 <td>{product?.product?.title? product.product.title.split(" ").slice(0, 2).join(" "): ""}</td>
                  <td className="fw-bold text-success">{product.price} EGP</td>
                  <td>
                    <div className="btn-group" role="group">
                      <button
                        className="btn btn-sm btn-outline-success"
                        onClick={() =>
                          decreaseQuantity(product.product._id, product.count)
                        }
                      >
                        −
                      </button>
                      <span className="px-3 fw-bold">{product.count}</span>
                      <button
                        className="btn btn-sm btn-outline-success"
                        onClick={() =>
                          increaseQuantity(product.product._id, product.count)
                        }
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="fw-bold">
                    {product.price * product.count} EGP
                  </td>
                  <td>
                    <button
                      className="btn btn-sm"
                      style={{ backgroundColor: "#ff4d4d", color: "white" }}
                      onClick={() => deleteProduct(product.product._id)}
                      disabled={isProcessing}
                    >
                      🗑
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                 <td colSpan="6" className="text-muted py-5">
                  <h3 className="mb-3 ">Your cart is empty 🛒 </h3>
                  <button
                    className="btn mt-3"
                    style={{ backgroundColor: "#0aad0a", color: "white" }}
                    onClick={() => navigate("/products")} 
                  >
                   Continue Shopping &nbsp; ➝
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {products.length > 0 && (
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 mt-4 p-4 bg-white rounded-3 shadow-sm border">
          <h5 className="mb-0 text-center text-md-start">
            Total Items:{" "}
            <span className="fw-bold text-success">
              {cartDetails.numOfCartItems}
            </span>
          </h5>

          <h5 className="mb-0 text-center">
            Cart Total:{" "}
            <span className="fw-bold" style={{ color: "#0aad0a" }}>
              {cartDetails.data.totalCartPrice} EGP
            </span>
          </h5>

          <button
            className="btn w-md-auto px-4 py-2 fw-semibold shadow-sm"
             onClick={() => navigate("/checkout")}
            style={{
              backgroundColor: "#0aad0a",
              color: "white",
              borderRadius: "8px",
              width:"58%"
            }}

          >
            ✅ Proceed to Checkout
          </button>
        </div>
      )}

      <ToastContainer />
    </div>
  );
}
