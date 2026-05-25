import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaUnlockAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import './forget-password.css';
export const ForgetPassword = () => {
    return (
        <>
      <div className="login-container">
      <form className="login-form">
       <div className="locker"><FaUnlockAlt className="lock-icon" /></div>
        <h2 className="welcome">Forget Password?</h2>
        <p className="text">Enter your email address and we'll send you a link to reset your password.</p>

   
          <div className="mb-3">
             <label htmlFor="email" className="form-label">Email </label>
        <div className="input-box">
          <FaEnvelope className="icon left" />
          <input
            type="email"
            placeholder="name@company.com"
            className="form-control input-with-icon"
          />
        </div>
        </div>
       
        <button type="submit" className="btn-login">
          Send Reset Link
        </button>

        <p className="signup-text">
           <Link to="/login" className="link">Back to Login</Link>
        </p>
      </form>
    </div>
        </>
    )
}