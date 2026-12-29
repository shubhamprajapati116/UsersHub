import { Link } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {
  return (
    <div className="auth-split">
      <div className="auth-split-brand">
        <div className="auth-brand-content">
          <div className="auth-brand-logo">
            <div className="auth-brand-logo-icon">U</div>
            <span>UserHub</span>
          </div>
          <h1 className="auth-brand-headline">Forgot your password?</h1>
          <p className="auth-brand-desc">
            No worries — we&apos;ll send you a secure link to reset your
            password and get back into your account.
          </p>
        </div>
      </div>

      <div className="auth-split-form">
        <div className="auth-form-wrap">
          <div className="auth-mobile-logo">
            <div className="auth-mobile-logo-icon">U</div>
            <span>UserHub</span>
          </div>

          <h2>Reset password</h2>
          <p className="auth-subtitle">
            Enter your email and we&apos;ll send you a reset link.
          </p>

          <form noValidate onSubmit={(e) => e.preventDefault()}>
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              className="form-input"
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
            />

            <button
              className="btn btn-primary btn-full forgot-submit"
              type="submit"
            >
              Send reset link
            </button>

            <div className="auth-footer">
              <Link to="/login">← Back to sign in</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
