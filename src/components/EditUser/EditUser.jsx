import { useNavigate } from "react-router-dom";
import AppLayout from "../AppLayout/AppLayout";
import "./EditUser.css";
import EditUserForm from "../EditUserForm/EditUserForm";

function EditUser() {
  const navigate = useNavigate();

  return (
    <AppLayout title="Edit User" subtitle="Update user information">
      <div className="page-container-form">
        <div className="card register-edit-card">
          <div className="register-edit-body">
            <div className="edit-user-form-header">
              <div className="edit-user-header-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
              </div>

              <div className="edit-user-header-content">
                <h3>Edit user information</h3>
                <p>Update the user&apos;s personal and profile information.</p>
              </div>
            </div>

            <div className="edit-user-divider" />

            <EditUserForm
              submitText="Save Changes"
              onCancel={() => navigate("/admin/users")}
              variant="admin"
            />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

export default EditUser;
