import * as Yup from "yup";
import { useFormik } from "formik";
import axios from "axios";
import { ClipLoader } from "react-spinners";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [isCallingApi, setIsCallingApi] = useState(false);
  const [apiError, setApiError] = useState(null);
  let navigate = useNavigate();

  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .min(3, "Min length is 3")
      .max(15, "Max length is 15")
      .required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .matches(
        /^[A-Z][a-z0-9]{5,10}$/,
        "Password must start with uppercase and length 6-10"
      )
      .required("Password is required"),
    rePassword: Yup.string()
      .oneOf([Yup.ref("password")], "RePassword must match password")
      .required("RePassword is required"),
    phone: Yup.string()
      .matches(/^01[0125][0-9]{8}$/, "Phone must be Egyptian")
      .required("Phone is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    validationSchema,
    onSubmit: callRegisterApi,
  });

  async function callRegisterApi(values) {
    try {
      setIsCallingApi(true);
      setApiError(null);
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signup",
        values
      );

      setIsCallingApi(false);
      navigate("/login");
      console.log(data);
    } catch (error) {
      setApiError(error.response?.data?.message || "Something went wrong");
      setIsCallingApi(false);
    }
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center p-5 p-md-0"
      style={{ minHeight: "100vh"}}
    >
      <form
        onSubmit={formik.handleSubmit}
        className="shadow-lg rounded-4 bg-white my-5 px-5 py-4 w-100"
        style={{ maxWidth: "550px" , background: "#f8f9fa" }}
      >
        <h3 className="mb-4 fw-bold text-center text-main" >
          Create Your Account
        </h3>

        {apiError && (
          <div className="alert alert-danger text-center py-2">{apiError}</div>
        )}

        {/* Name */}
        <div className="form-floating mb-3">
          <input
            type="text"
            id="floatingName"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`form-control ${
              formik.touched.name && formik.errors.name ? "is-invalid" : ""
            }`}
            placeholder="Enter name"
          />
          <label htmlFor="floatingName">Name</label>
          {formik.touched.name && formik.errors.name && (
            <div className="invalid-feedback">{formik.errors.name}</div>
          )}
        </div>

        {/* Email */}
        <div className="form-floating mb-3">
          <input
            type="email"
            id="floatingEmail"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`form-control ${
              formik.touched.email && formik.errors.email ? "is-invalid" : ""
            }`}
            placeholder="Enter email"
          />
          <label htmlFor="floatingEmail">Email</label>
          {formik.touched.email && formik.errors.email && (
            <div className="invalid-feedback">{formik.errors.email}</div>
          )}
        </div>

        {/* Password */}
        <div className="form-floating mb-3">
          <input
            type="password"
            id="floatingPassword"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`form-control ${
              formik.touched.password && formik.errors.password
                ? "is-invalid"
                : ""
            }`}
            placeholder="Enter password"
          />
          <label htmlFor="floatingPassword">Password</label>
          {formik.touched.password && formik.errors.password && (
            <div className="invalid-feedback">{formik.errors.password}</div>
          )}
        </div>

        {/* RePassword */}
        <div className="form-floating mb-3">
          <input
            type="password"
            id="floatingRePassword"
            name="rePassword"
            value={formik.values.rePassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`form-control ${
              formik.touched.rePassword && formik.errors.rePassword
                ? "is-invalid"
                : ""
            }`}
            placeholder="Confirm password"
          />
          <label htmlFor="floatingRePassword">Confirm Password</label>
          {formik.touched.rePassword && formik.errors.rePassword && (
            <div className="invalid-feedback">{formik.errors.rePassword}</div>
          )}
        </div>

        {/* Phone */}
        <div className="form-floating mb-4">
          <input
            type="tel"
            id="floatingPhone"
            name="phone"
            value={formik.values.phone}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`form-control ${
              formik.touched.phone && formik.errors.phone ? "is-invalid" : ""
            }`}
            placeholder="Enter phone"
          />
          <label htmlFor="floatingPhone">Phone</label>
          {formik.touched.phone && formik.errors.phone && (
            <div className="invalid-feedback">{formik.errors.phone}</div>
          )}
        </div>

        {/* Submit */}
        {isCallingApi ? (
          <div className="d-flex justify-content-center">
            <ClipLoader color="#0aad0a" size={35} />
          </div>
        ) : (
          <div className="d-flex flex-column gap-3 mt-3">
            <button
              type="submit"
              className="btn mybtn fw-semibold py-2 rounded-pill"
              disabled={!formik.isValid || formik.isSubmitting}
            >
              Register
            </button>
            <p className="text-center mb-0">
              Already have an account?{" "}
              <Link
                to="/login"
                className="fw-semibold"
                style={{ color: "#0aad0a" }}
              >
                Login Now
              </Link>
            </p>
          </div>
        )}
      </form>
    </div>
  );
}
