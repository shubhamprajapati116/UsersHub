import { useNavigate } from "react-router-dom";
import "./EditProfile.css";
import EditUserForm from "../EditUserForm/EditUserForm";
import AppLayout from "../AppLayout/AppLayout";

function EditProfile() {
  const navigate = useNavigate();

  return (
    <AppLayout title="Edit Profile" subtitle="Update your personal information">
      <div className="page-container-form">
        <div className="card register-edit-card">
          <div className="register-edit-body">
            <div className="edit-profile-form-header">
              <div className="edit-profile-header-icon">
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

              <div className="edit-profile-header-content">
                <h3>Edit profile</h3>
                <p>Manage your personal information and account details.</p>
              </div>
            </div>

            <div className="edit-profile-divider" />

            <EditUserForm
              submitText="Save Changes"
              onCancel={() => navigate("/profile")}
              variant="profile"
            />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

export default EditProfile;
