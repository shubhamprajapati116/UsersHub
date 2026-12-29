import { useNavigate } from "react-router-dom";
import AppLayout from "../AppLayout/AppLayout";
import "./ChangePassword.css";
import PasswordInput from "../PasswordInput/PasswordInput";

function ChangePassword() {
  const navigate = useNavigate();

  return (
    <AppLayout title="Change Password" subtitle="Update your account password">
      <div className="page-container-form">
        <div className="settings-grid">
          <div className="card change-password-layout">
            <div className="change-password-body">
              <div className="change-password-info">
                <div className="setting-info-icon security">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <div>
                  <h3>Update your password</h3>
                  <p>Ensure your new password is at least 8 characters long.</p>
                </div>
              </div>

              <form
                className="change-password-form"
                onSubmit={(e) => e.preventDefault()}
              >
                <label className="form-label" htmlFor="currentPassword">
                  Current Password
                </label>
                <PasswordInput
                  id="currentPassword"
                  name="currentPassword"
                  placeholder="Enter current password"
                />

                <label className="form-label" htmlFor="newPassword">
                  New Password
                </label>
                <PasswordInput
                  id="newPassword"
                  name="newPassword"
                  placeholder="Enter new password"
                />

                <label className="form-label" htmlFor="confirmPassword">
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  className="form-input"
                  name="confirmPassword"
                  placeholder="Confirm new password"
                />

                <div className="change-password-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate("/settings")}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Change Password
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

export default ChangePassword;
