import "./register.css";
import { Link } from "react-router-dom";
import { useState, useRef } from "react";
import { authService } from "../../services/auth-service";
import { useNavigate } from "react-router-dom";
import {
  FaBriefcase,
  FaUserTie,
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaImage,
} from "react-icons/fa";


export const Register = () => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState("client");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [register, setRegister] = useState({ loading: false, result: {}, error: null, })
  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();
  const [image, setImage] = useState(null);


  const submit = async (e) => {
    e.preventDefault();
    try {
      setRegister({ ...register, loading: true, error: null });
      if (passwordRef.current.value !== confirmPasswordRef.current.value) {
        setRegister({ ...register, loading: false, error: "Passwords do not match" });
        return;
      }

      // Backend uses [FromBody] → must send JSON, not FormData
      const payload = {
        name: nameRef.current.value,
        email: emailRef.current.value,
        password: passwordRef.current.value,
        confirmPassword: confirmPasswordRef.current.value,
        role: userType === "provider" ? 2 : 3,
      };

      if (userType === "provider") {
        await authService.registerProvider(payload);
      } else {
        await authService.registerClient(payload);
      }

      setRegister({ ...register, loading: false });
      navigate("/login");
    } catch (error) {
      setRegister({ ...register, loading: false, error: error.response?.data?.message || "Registration failed" });
    }
  };

  const loadingSpinner = () => {
    return (
      <div className="container min-vh-100 d-flex justify-content-center align-items-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  };




  const error = () => {
    return (
      <div className="container mt-4">
        {register.error && (
          <div className="alert alert-danger" role="alert">
            {register.error}
          </div>
        )}
      </div>
    );
  };




  return (
    <>
      {register.error !== null && error()}
      {register.loading === true ? (
        loadingSpinner()
      ) : (
        <div className="register-page">
          {/* Main */}
          <main className="register-main">
            {/* Left Side */}
            <div className="left-section">
              <h1>Unlock your professional potential.</h1>
              <p>
                Join over 50,000 businesses and professionals connecting to build
                the future of work with SkillBridge.
              </p>

              <div className="image-box">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDWKe_5VCz2laqfw1fZLe46J8ajaa2lsIm5qQSpDwA4VntiW2QDngX8oydCCVCDu7BGRrGGfytG0wQEj1TuZ4QTArMjp36m4JJAILOE9xziZUnUAIXKRV2xUzIYv85160eX5ClfWU1EPNmSgDhbtBDDjx0zj0C7PUGwS3GdNuZDLe74Xr-PM9RknJXx2z811IpzRZ6ieOpcXPAKK2D-7cc0JLauElSilJ1alv6SjfVISpSrtM2m1AsMdelGL7Zjb9LDdEAIYKU7M0"
                  alt="team"
                />
              </div>

              <div className="quote-box">
                <p className="title">Trusted by Industry Leaders</p>
                <p className="text">
                  "SkillBridge changed how we scale our creative team. The quality
                  of talent is unmatched."
                </p>
              </div>
            </div>

            {/* Right Side */}

            <div className="right-section">
              <form onSubmit={submit} className="register-form">
                <h2>Join SkillBridge</h2>
                <p className="text">Select your account type to get started</p>

                {/* USER TYPE */}
                <div className="user-type">
                  <div id="card"

                    className={`role-card ${userType === "client" ? "active" : ""}`}
                    onClick={() => setUserType("client")}
                  >
                    <FaBriefcase className="role-icon" />
                    <h3 className="role-type">Client</h3>
                    <p className="role-text">Hire professionals</p>
                  </div>

                  <div
                    className={`role-card ${userType === "provider" ? "active" : ""}`}
                    onClick={() => setUserType("provider")}
                  >
                    <FaUserTie className="role-icon" />
                    <h3 className="role-type">Provider</h3>
                    <p className="role-text">Offer services</p>
                  </div>
                </div>

                {/* NAME */}
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    name{" "}
                  </label>
                  <div className="input-box">
                    <FaUser className="icon left" />
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="form-control input-with-icon"
                      ref={nameRef}
                      required
                    />
                  </div>
                </div>

                {/* EMAIL */}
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
                      required
                    />
                  </div>
                </div>


                {/*image upload for providers */}
                {/* {userType === "provider" && (
              <div className="image-input">
                <FaImage />
                <input type="file" ref={imageRef} required />
              </div>
            )} */}
                {userType === "provider" && (
                  <div className="image-upload-box">
                    <label className="form-label">Profile Image</label>
                    <label className="image-upload-label">
                      <FaImage className="upload-icon" />
                      <div className="upload-text">
                        <span className="sub-text">Click or drag image here</span>
                      </div>
                      <input
                        type="file"
                        className="hidden-input"
                        accept="image/*"
                        onChange={(e) => setImage(e.target.files[0])}
                      />
                    </label>
                  </div>
                )}


                {/* PASSWORD */}
                <div className="mb-3">
                  <label className="form-label">Password</label>

                  <div className="input-box">
                    <FaLock className="icon left" />

                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      className="form-control input-with-icon"
                      ref={passwordRef}
                      required
                    />

                    <span
                      className="icon right eye"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>
                  </div>
                </div>


                {/* CONFIRM PASSWORD */}
                <div className="mb-3">
                  <label className="form-label">Confirm Password</label>

                  <div className="input-box">
                    <FaLock className="icon left" />

                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm password"
                      className="form-control input-with-icon"
                      ref={confirmPasswordRef}
                      required
                    />

                    <span
                      className="icon right eye"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>
                  </div>
                </div>


                {/* PASSWORD HINT */}
                <p className="hint">
                  Must be at least 8 characters with one number.
                </p>
                <button className="register-btn">Create Account →</button>
                <p className="login-link">
                  Already have an account? <Link to="/login">Login</Link>
                </p>
              </form>
            </div>
          </main>
        </div>
      )}
    </>
  );
}
