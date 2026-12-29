import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";
import AppLayout from "../AppLayout/AppLayout";

const profileInfo = [
  { label: "Full Name", value: "John Doe" },
  { label: "Email", value: "john.doe@example.com" },
  { label: "Gender", value: "male" },
  { label: "Date of Birth", value: "15 August 1998" },
  { label: "Account Type", value: "Admin" },
  { label: "Phone", value: "9876543210" },
  { label: "Country", value: "India" },
  { label: "State", value: "Gujarat" },
  { label: "City", value: "Ahmedabad" },
  { label: "Last Login", value: "Today" },
];

const avatarSrc = "https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff";

function Profile() {
  const navigate = useNavigate();
  const [showImageModal, setShowImageModal] = useState(false);
  const [showCompletion, setShowCompletion] = useState(true);
  const fileInputRef = useRef(null);
  const percentage = 80;

  return (
    <AppLayout title="My Profile" subtitle="Manage your account settings">
      <div className="page-container-centered">
        <div className="profile-layout card">
          <div className="profile-banner">
            <div className="banner-blue-glow"></div>
          </div>

          <div className="profile-body">
            <div className="profile-header">
              <div className="profile-avatar-wrap">
                <img
                  className="profile-avatar"
                  src={avatarSrc}
                  alt="John Doe"
                  onClick={() => setShowImageModal(true)}
                />

                <button
                  type="button"
                  className="avatar-edit-btn"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Change profile photo"
                  title="Change photo"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                </button>

                <input ref={fileInputRef} type="file" accept="image/*" hidden />
              </div>

              <div className="profile-identity">
                <p className="profile-joined">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  Joined 1 January 2026
                </p>
              </div>

              <div className="profile-header-actions">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => navigate("/profile/EditProfile")}
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                  Edit Profile
                </button>
              </div>
            </div>

            {showCompletion && (
              <div className="profile-completion-card">
                <div className="completion-header">
                  <div>
                    <h3 className="completion-title">Profile Completion</h3>
                    <p className="completion-subtitle">
                      Keep your profile up to date.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="completion-close-btn"
                    onClick={() => setShowCompletion(false)}
                  >
                    ✕
                  </button>
                </div>

                <div className="completion-progress">
                  <span className="completion-percentage">
                    {percentage}% Complete
                  </span>

                  <div className="completion-bar">
                    <div
                      className="completion-fill"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>

                <p className="completion-text">
                  Complete your profile to unlock the best experience.
                </p>
              </div>
            )}

            <div className="profile-section">
              <h3 className="profile-section-title">Personal Information</h3>

              <div className="profile-meta">
                {profileInfo.map((item) => (
                  <div className="meta-item" key={item.label}>
                    <span className="meta-label">{item.label}</span>
                    <span className="meta-value">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="profile-section">
              <h3 className="profile-section-title">About Me</h3>

              <div className="bio-card">
                <p className="bio-empty">No bio added yet.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showImageModal && (
        <div className="image-modal" onClick={() => setShowImageModal(false)}>
          <img
            className="image-modal-photo"
            src={avatarSrc}
            alt="John Doe"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </AppLayout>
  );
}

export default Profile;
