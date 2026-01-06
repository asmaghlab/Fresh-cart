import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useFormik } from "formik";
import axios from "axios";
import { ClipLoader } from "react-spinners";
import { TokenContext } from "../TokenContext/TokenContext";

export default function Login() {
  let { setToken } = useContext(TokenContext);
  const [isCallingApi, setIsCallingApi] = useState(false);
  const [apiError, setApiError] = useState(null);
  let navigate = useNavigate();

  const validationSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .matches(
        /^[A-Z][a-z0-9]{5,10}$/,
        "Password must start with uppercase and length 6-10"
      )
      .required("Password is required"),
  });

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema,
    onSubmit: callLoginApi,
  });

  async function callLoginApi(values) {
    try {
      setIsCallingApi(true);
      setApiError(null);
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signin",
        values
      );
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setIsCallingApi(false);
      navigate("/");
    } catch (error) {
      setApiError(
        error.response?.data?.message || "An unexpected error occurred"
      );
      setIsCallingApi(false);
    }
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center  p-5 p-md-0"
      style={{ minHeight: "100vh" }}
    >
      <form
        onSubmit={formik.handleSubmit}
        className="shadow-lg rounded-4 bg-white p-4 p-md-5 w-100"
        style={{ maxWidth: "500px" , background: "#f8f9fa"}}
      >
        <h3 className="mb-4 fw-bold text-center" style={{ color: "#0aad0a" }}>
          🔐 Login
        </h3>

        {apiError && (
          <div className="alert alert-danger text-center py-2">{apiError}</div>
        )}

        {/* Email */}
        <div className="form-floating mb-3">
          <input
            type="email"
            name="email"
            id="floatingEmail"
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
            name="password"
            id="floatingPassword"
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
              Login
            </button>
            <p className="text-center mb-0">
              Don’t have an account?{" "}
              <Link
                to="/register"
                className="fw-semibold"
                style={{ color: "#0aad0a" }}
              >
                Register Now
              </Link>
            </p>
          </div>
        )}
      </form>
    </div>
  );
}
