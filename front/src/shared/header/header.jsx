import "./header.css";
import { Link } from "react-router-dom";
import {FaBell,FaShoppingCart,FaEnvelope,} from "react-icons/fa";
import profileImg from "../../assets/img.jpg";

export const Header = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
        <div className="container-fluid">

          <span className="logo">SkillBridge </span>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">

              <li className="nav-item">
                <Link className="nav-link active" to="/">
                  Home
                </Link>
              </li>


              <li className="nav-item dropdown">
                <Link
                  to="/categories"
                  className="nav-link dropdown-toggle"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Categories
                </Link>

                <ul className="dropdown-menu">
                  <li>
                    <Link
                      className="dropdown-item"
                      to="/categories/web-development"
                    >
                      Web Development
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="dropdown-item"
                      to="/categories/mobile-development"
                    >
                      Mobile Development
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="dropdown-item"
                      to="/categories/graphic-design"
                    >
                      Graphic Design
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>

            {/* RIGHT SIDE */}
            <div className="d-flex align-items-center gap-4">

              {/* Notifications */}
              <Link to="/notifications" className="nav-icon">
                <FaBell />
              </Link>

              {/* Cart */}
              <Link to="/cart" className="nav-icon">
                <FaShoppingCart />
              </Link>

              {/* Messages */}
              <Link to="/messages" className="nav-icon">
                <FaEnvelope />
              </Link>

              {/* Profile Image */}
              <Link to="/profile">
                <img
                  src={profileImg}
                  alt="profile"
                  className="profile-img"
                />
              </Link>
              <Link to='/login' className="login-btn">Login</Link>

            </div>
          </div>
        </div>
      </nav>
    </>
  );
};