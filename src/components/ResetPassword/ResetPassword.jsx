import { Link } from "react-router-dom";
import "../ForgotPassword/ForgotPassword.css";
import PasswordInput from "../PasswordInput/PasswordInput";

function ResetPassword() {
  return (
    <div className="auth-split">
      <div className="auth-split-brand">
        <div className="auth-brand-content">
          <div className="auth-brand-logo">
            <div className="auth-brand-logo-icon">U</div>
            <span>UserHub</span>
          </div>
          <h1 className="auth-brand-headline">Create a new password</h1>
          <p className="auth-brand-desc">
            Choose a strong password to keep your account secure. Use at least 8
            characters with a mix of letters and numbers.
          </p>
        </div>
      </div>

      <div className="auth-split-form">
        <div className="auth-form-wrap">
          <div className="auth-mobile-logo">
            <div className="auth-mobile-logo-icon">U</div>
            <span>UserHub</span>
          </div>

          <h2>Set new password</h2>
          <p className="auth-subtitle">Enter your new password below.</p>

          <form noValidate onSubmit={(e) => e.preventDefault()}>
            <label className="form-label" htmlFor="password">
              New Password
            </label>
            <PasswordInput
              id="password"
              name="password"
              placeholder="Enter new password"
            />

            <label className="form-label" htmlFor="confirmPassword">
              Confirm Password
            </label>
            <input
              className="form-input"
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm password"
            />

            <button
              type="submit"
              className="btn btn-primary btn-full reset-btn"
            >
              Reset Password
            </button>

            <div className="auth-footer">
              <Link to="/login">Back to Login</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
