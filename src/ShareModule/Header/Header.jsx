
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  handleLoggedOut,
  handleRedirectRegistration,
} from "../../Redux/loginSlice";

import "./headerStyle.css";

export default function Header() {
  const { isLoggedIn } = useSelector((state) => state.logContent);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [logged_in, setLogged_In] = useState("");

  useEffect(() => {
    const first_name = localStorage.getItem("first_name");
    setLogged_In(first_name || "");
  }, [isLoggedIn]);

  const signout = () => {
    dispatch(handleLoggedOut());
    dispatch(handleRedirectRegistration());
    navigate("/signin");
  };

  return (
    <div className="header-area">
      <div className="container-fluid">
        <nav className="navbar justify-content-between navbar-expand-lg navbar-light">

          {/* Logo */}
          <Link to="/" className="navbar-brand">
            <img
              src="/images/logo-2.png"
              alt="logo"
              className="img-fluid"
            />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-toggle="collapse"
            data-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav ml-auto align-items-center">

              <li className="nav-item">
                <NavLink className="nav-link" to="/">
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/about">
                  About
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/ourproduct">
                  Our Products
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/product/detail">
                  Product Details
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/blogs">
                  Blogs
                </NavLink>
              </li>

              {/* Dropdown */}
              <li className="nav-item dropdown">
                <button
                  className="nav-link dropdown-toggle btn btn-links"
                  type="button"
                  id="navbarDropdownMenuLink"
                  data-toggle="dropdown"
                  aria-expanded="false"
                >
                  Pages
                </button>

                <ul
                  className="dropdown-menu"
                  aria-labelledby="navbarDropdownMenuLink"
                >
                  <li>
                    <NavLink
                      className="dropdown-item"
                      to="/user/profile-details"
                    >
                      User Details
                    </NavLink>
                  </li>

                  <li>
                    <NavLink className="dropdown-item" to="/nodata">
                      404 Page
                    </NavLink>
                  </li>
                </ul>
              </li>

              {/* Sign In / Sign Out */}
              <li className="nav-item">
                {isLoggedIn ? (
                  <button
                    type="button"
                    className="sign-out"
                    onClick={signout}
                  >
                    SignOut
                  </button>
                ) : (
                  <Link className="nav-link" to="/signin">
                   <button type="button" className="sign-in">SignIn</button> 
                  </Link>
                )}
              </li>

              {/* Username */}
              {isLoggedIn && (
                <li className="nav-item user_name">
                  {logged_in}
                </li>
              )}

            </ul>
          </div>
        </nav>
      </div>
    </div>
  );
}
