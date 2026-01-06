import { useContext, useState } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import { ClipLoader } from "react-spinners";
import { CartContext } from "./../CartContext/CartContext";
import { toast } from "react-toastify";

export default function ShippingForm() {
  const [isCallingApi, setIsCallingApi] = useState(false);
  const [apiError, setApiError] = useState(null);
  const { cashOnDelivery, onlinePayment } = useContext(CartContext);
  const [isonline, setIsonline] = useState(false);
  // ✅ Validation Schema
  const validationSchema = Yup.object().shape({
    details: Yup.string().required("Details are required"),
    phone: Yup.string().required("Phone is required"),
    city: Yup.string().required("City is required"),
  });

  // ✅ Formik
  const shippingForm = useFormik({
    initialValues: {
      details: "",
      phone: "",
      city: "",
    },
    validationSchema,
    onSubmit: callPayment,
  });

  // ✅ API Call
  async function callPayment(values) {
    console.log(isonline);

    try {
      setIsCallingApi(true);
      if (isonline) {
        let data = await onlinePayment(values);
        console.log("API Response:", data);
        window.location.href=data.session.url
      } else {
        let data = await onlinePayment(values);
        console.log("API Response:", data);
      }

      setIsCallingApi(false);
    } catch (error) {
      setApiError("Something went wrong!");
      toast.error("❌ Failed to place order", {
        position: "top-center",
        autoClose: 3000,
      });
      setIsCallingApi(false);
      console.log(error);
    }
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center mt-0"
      style={{ minHeight: "100vh" }}
    >
      <form
        onSubmit={shippingForm.handleSubmit}
        className="shadow-lg rounded-4 bg-white p-4 p-md-5 w-100"
        style={{ maxWidth: "500px", background: "#f8f9fa" }}
      >
        <h3 className="mb-4 fw-bold text-center" style={{ color: "#0aad0a" }}>
          🚚 Shipping Address
        </h3>

        {apiError && (
          <div
            className="alert alert-danger text-danger p-1 mt-1 text-center"
            role="alert"
          >
            {apiError}
          </div>
        )}

        {/* ✅ Details */}
        <div className="form-floating mb-3">
          <input
            type="text"
            value={shippingForm.values.details}
            onChange={shippingForm.handleChange}
            onBlur={shippingForm.handleBlur}
            className={`form-control ${
              shippingForm.touched.details && shippingForm.errors.details
                ? "is-invalid"
                : ""
            }`}
            id="floatingDetails"
            placeholder="Enter details"
            name="details"
          />
          <label htmlFor="floatingDetails">Details</label>
          {shippingForm.touched.details && shippingForm.errors.details && (
            <div className="invalid-feedback">
              {shippingForm.errors.details}
            </div>
          )}
        </div>

        {/* Phone */}
        <div className="form-floating mb-3">
          <input
            type="tel"
            className={`form-control ${
              shippingForm.touched.phone && shippingForm.errors.phone
                ? "is-invalid"
                : ""
            }`}
            value={shippingForm.values.phone}
            onChange={shippingForm.handleChange}
            onBlur={shippingForm.handleBlur}
            id="floatingPhone"
            placeholder="Enter phone"
            name="phone"
          />
          <label htmlFor="floatingPhone">Phone</label>
          {shippingForm.touched.phone && shippingForm.errors.phone && (
            <div className="invalid-feedback">{shippingForm.errors.phone}</div>
          )}
        </div>

        {/*  City */}
        <div className="form-floating mb-3">
          <input
            type="text"
            value={shippingForm.values.city}
            onChange={shippingForm.handleChange}
            onBlur={shippingForm.handleBlur}
            className={`form-control ${
              shippingForm.touched.city && shippingForm.errors.city
                ? "is-invalid"
                : ""
            }`}
            id="floatingCity"
            placeholder="Enter city"
            name="city"
          />
          <label htmlFor="floatingCity">City</label>
          {shippingForm.touched.city && shippingForm.errors.city && (
            <div className="invalid-feedback">{shippingForm.errors.city}</div>
          )}
        </div>

        <div className=" ms-2">
          <input
            type="checkbox"
            value={"online"}
            id="online"
            onChange={() => {
              setIsonline(true);
            }}
          />
          <label htmlFor="online" className="ms-2">
            Online
          </label>
        </div>

        {/*  Button with loading state */}
        <div className="d-flex justify-content-center mt-4">
          <button
            type="submit"
            className="btn mybtn px-4 py-2 rounded-pill fw-semibold w-100 d-flex justify-content-center align-items-center"
            disabled={
              !shippingForm.isValid || shippingForm.isSubmitting || isCallingApi
            }
          >
            {isCallingApi ? (
              <ClipLoader color="#fff" size={20} />
            ) : (
              "Confirm Payment"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
