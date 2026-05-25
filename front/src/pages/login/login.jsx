import "./login.css";
import { Link } from "react-router-dom";
import { useState, useRef } from "react";
import { setAuthToken } from "../../helpers/auth";
import { authService } from "../../services/auth-service";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

export const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [login, setLogin] = useState({ loading: false, error: null });
  const emailRef = useRef();
  const passwordRef = useRef();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      setLogin({ ...login, loading: true, error: null });
      const data = await authService.login({
        email: emailRef.current.value,
        password: passwordRef.current.value,
      });
      console.log(jwtDecode(data.token));
      setLogin({loading: false,error: null,
      });
      console.log(data);
      const user = jwtDecode(data.token);
      setAuthToken(data.token);
      if (user.role === "Admin") {
        navigate("/admin-dashboard");
      } else if (user.role === "ServiceProvider") {
        navigate("/provider");
      } else {
        navigate("/Home");
      }
    } catch (error) {
      console.log(error);
      setLogin({
        ...login,
        loading: false,
        error: error.response?.data?.message || "Login failed",
      });
    }
  };

  const loadingSpinner = () => {
    return (
      <div className="spinner-border text-light" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    );
  };

  const error = () => {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{login.error}</div>
      </div>
    );
  };
  return (
    <>
      {login.error !== null && error()}
      {login.loading === true ? (
        loadingSpinner()
      ) : (
        <div className="login-container">
          <form onSubmit={submit} className="login-form">
            <h3 className="title">SkillBridge</h3>
            <h2 className="welcome">Welcome Back</h2>
            <p className="text">
              Enter your credentials to access your secure workspace
            </p>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email{" "}
              </label>
              <div className="input-box">
                <FaEnvelope className="icon left" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="form-control input-with-icon"
                  ref={emailRef}
                />
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <div className="input-box">
                <FaLock className="icon left" />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  className="form-control input-with-icon"
                  ref={passwordRef}
                />

                <span
                  className="icon right eye"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            <div className="options">
              <Link to="/forget-password" className="link">
                Forgot Password?
              </Link>
            </div>

            <button type="submit" className="btn-login">
              Login
            </button>

            <p className="signup-text">
              Don’t have an account?{" "}
              <Link to="/register" className="link">
                Create an account
              </Link>
            </p>
          </form>
        </div>
      )}
    </>
  );
};
