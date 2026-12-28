import { useNavigate } from "react-router-dom";
import AppLayout from "../AppLayout/AppLayout";
import UserFormFields from "../UserFormFields/UserFormFields";
import "../RegisterForm/RegisterForm.css";
import "../EditUser/EditUser.css";

function AddUser() {
  const navigate = useNavigate();

  return (
    <AppLayout title="Add User" subtitle="Create a new user account">
      <div className="page-container-form">
        <div className="card register-edit-card">
          <div className="register-edit-body">
            <div className="edit-user-form-header">
              <div className="edit-user-header-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21a8 8 0 0 0-16 0" />
                  <circle cx="12" cy="8" r="4" />
                  <line x1="20" y1="8" x2="20" y2="14" />
                  <line x1="17" y1="11" x2="23" y2="11" />
                </svg>
              </div>

              <div className="edit-user-header-content">
                <h3>Add new user</h3>
                <p>Enter the user&apos;s information to create a new account.</p>
              </div>
            </div>

            <div className="edit-user-divider" />

            <UserFormFields
              buttontext="Add User"
              showCancelButton={true}
              onCancel={() => navigate("/admin/users")}
            />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

export default AddUser;
