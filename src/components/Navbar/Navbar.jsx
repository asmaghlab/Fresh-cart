import { useContext } from "react";
import logo from "../../assets/images/freshcart-logo.svg";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { TokenContext } from "./../TokenContext/TokenContext";
import { CartContext } from "../CartContext/CartContext";

export default function Navbar() {
  const { Token, setToken } = useContext(TokenContext);
  const { numOfCartItems } = useContext(CartContext);
  const navigate = useNavigate();

  function handleLogout() {
    alert("Are you sure you want to sign out?");
    localStorage.removeItem("token");
    setToken(null);
    navigate("/login");
  }

  return (
    <nav className="navbar navbar-expand-lg fixed-top bg-body-tertiary shadow-sm">
      <div className="container px-2 d-flex align-items-center justify-content-between">

        {/* Logo*/}
        <Link to="/" className="navbar-brand">
          <img src={logo} alt="FreshCart" style={{ height: "40px" }} />
        </Link>

        {Token ? (
          <>
            {/* ---------- Small Screens ---------- */}
            <div className="d-flex d-lg-none w-100 justify-content-between align-items-center">
              {/* Cart + Wishlist + Avatar on left */}
              <div className="d-flex gap-3 align-items-center">
                {/* Cart */}
                <div className="position-relative">
                  <Link to="cart" className="nav-link fs-5 text-dark">
                    <i className="fa-solid fa-cart-shopping text-main"></i>
                  </Link>
                  {numOfCartItems > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                          style={{ fontSize: "0.7rem", minWidth: "20px", height: "20px" }}>
                      {numOfCartItems}
                    </span>
                  )}
                </div>

                {/* Wishlist */}
                <div className="position-relative">
                  <Link to="wishlist" className="nav-link fs-5 text-dark">
                    <i className="fa-regular fa-heart text-main"></i>
                  </Link>
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                        style={{ fontSize: "0.7rem", minWidth: "20px", height: "20px" }}>
                    3
                  </span>
                </div>

                {/* Avatar */}
                <div className="dropdown">
                  <button className="btn p-0 border-0 bg-transparent" data-bs-toggle="dropdown" aria-expanded="false">
                    <img src="https://i.pravatar.cc/40" alt="User Avatar" className="rounded-circle border"
                         style={{ width: "35px", height: "35px", objectFit: "cover" }} />
                  </button>
                  <ul className="dropdown-menu dropdown-menu-start shadow-sm border-0 rounded-3 mt-2">
                    <li><Link className="dropdown-item" to="/profile"><i className="fa-regular fa-user"></i> Profile</Link></li>
                    <li><hr className="dropdown-divider"/></li>
                    <li>
                      <button className="dropdown-item text-danger" onClick={handleLogout}>
                        <i className="fa-solid fa-right-from-bracket"></i> Sign Out
                      </button>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Toggler on right */}
              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarCollapseToken"
                aria-controls="navbarCollapseToken"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon" />
              </button>
            </div>

            {/* ---------- Collapse Menu (Links) ---------- */}
            <div className="collapse navbar-collapse justify-content-center" id="navbarCollapseToken">
              <ul className="navbar-nav mb-2 mb-lg-0 gap-3 mt-3 mt-lg-0 text-center align-items-center">
                <li className="nav-item"><NavLink to="/" className="nav-link">Home</NavLink></li>
                <li className="nav-item"><NavLink to="categories" className="nav-link">Categories</NavLink></li>
                <li className="nav-item"><NavLink to="products" className="nav-link">Products</NavLink></li>
                <li className="nav-item"><NavLink to="brands" className="nav-link">Brands</NavLink></li>
              </ul>

              {/* Large Screens: Cart + Wishlist + Avatar on right */}
              <div className="d-none d-lg-flex align-items-center gap-3 ms-auto">
                {/* Cart */}
                <div className="position-relative">
                  <Link to="cart" className="nav-link fs-5 text-dark">
                    <i className="fa-solid fa-cart-shopping text-main"></i>
                  </Link>
                  {numOfCartItems > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                          style={{ fontSize: "0.7rem", minWidth: "20px", height: "20px" }}>
                      {numOfCartItems}
                    </span>
                  )}
                </div>

                {/* Wishlist */}
                <div className="position-relative">
                  <Link to="wishlist" className="nav-link fs-5 text-dark">
                    <i className="fa-regular fa-heart text-main"></i>
                  </Link>
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                        style={{ fontSize: "0.7rem", minWidth: "20px", height: "20px" }}>
                    3
                  </span>
                </div>

                {/* Avatar */}
                <div className="dropdown">
                  <button className="btn p-0 border-0 bg-transparent" data-bs-toggle="dropdown" aria-expanded="false">
                    <img src="https://i.pravatar.cc/40" alt="User Avatar" className="rounded-circle border"
                         style={{ width: "35px", height: "35px", objectFit: "cover" }} />
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 rounded-3 mt-2">
                    <li><Link className="dropdown-item" to="/profile"><i className="fa-regular fa-user"></i> Profile</Link></li>
                    <li><hr className="dropdown-divider"/></li>
                    <li>
                      <button className="dropdown-item text-danger" onClick={handleLogout}>
                        <i className="fa-solid fa-right-from-bracket"></i> Sign Out
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* ---------- No Token Large Screens ---------- */}
            <div className="d-none d-lg-flex w-100 justify-content-between align-items-center">
              {/* Social Icons Center */}
              <ul className="navbar-nav d-flex flex-row gap-2 mx-auto align-items-center">
                <li><a href="#" className="nav-link"><i className="fa-brands fa-instagram"></i></a></li>
                <li><a href="#" className="nav-link"><i className="fa-brands fa-facebook"></i></a></li>
                <li><a href="#" className="nav-link"><i className="fa-brands fa-twitter"></i></a></li>
                <li><a href="#" className="nav-link"><i className="fa-brands fa-tiktok"></i></a></li>
                <li><a href="#" className="nav-link"><i className="fa-brands fa-linkedin"></i></a></li>
                <li><a href="#" className="nav-link"><i className="fa-brands fa-youtube"></i></a></li>
              </ul>

              {/* Login/Register Right */}
              <ul className="navbar-nav d-flex flex-row gap-2 align-items-center">
                <li><NavLink to="/login" className="nav-link">Login</NavLink></li>
                <li><NavLink to="/register" className="nav-link">Register</NavLink></li>
              </ul>
            </div>

            {/* ---------- No Token Small Screens ---------- */}
            <div className="d-flex d-lg-none w-100  align-items-center gap-3">
              <NavLink to="/login" className="nav-link">Login</NavLink>
              <NavLink to="/register" className="nav-link">Register</NavLink>
            </div>
          </>
        )}
      </div>
    </nav>
  );
}
