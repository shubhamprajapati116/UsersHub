import "./ViewUser.css";
import { Link } from "react-router-dom";
import AppLayout from "../AppLayout/AppLayout";
import {
  FaArrowLeft,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaUserTag,
  FaCheckCircle,
  FaVenusMars,
  FaBirthdayCake,
  FaGlobe,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaEdit,
} from "react-icons/fa";

function ViewUser() {
  return (
    <AppLayout title="User Details" subtitle="View complete user information">
      <div className="userview-page">
        <div className="userview-container">
          <Link to="/admin/users" className="userview-back-link">
            <FaArrowLeft />
            <span>Back to Users</span>
          </Link>

          <div className="userview-header">
            <div className="userview-image">
              <img
                src="https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff"
                alt="John Doe"
              />
            </div>

            <h2 className="userview-name">John Doe</h2>

            <div className="userview-badges">
              <span className="badge verified-badge">
                <FaCheckCircle />
                Verified
              </span>

              <span className="badge joined-badge">
                <FaCalendarAlt />
                Joined 1 Jan 2026
              </span>
            </div>
          </div>

          <div className="userview-info-section">
            <div className="userview-card">
              <h3>Account Information</h3>

              <div className="userview-grid">
                <div className="userview-item">
                  <FaUser />
                  <div>
                    <span>Name</span>
                    <strong>John Doe</strong>
                  </div>
                </div>

                <div className="userview-item">
                  <FaEnvelope />
                  <div>
                    <span>Email</span>
                    <strong>john.doe@example.com</strong>
                  </div>
                </div>

                <div className="userview-item">
                  <FaPhone />
                  <div>
                    <span>Phone</span>
                    <strong>9876543210</strong>
                  </div>
                </div>

                <div className="userview-item">
                  <FaUserTag />
                  <div>
                    <span>Role</span>
                    <strong>Admin</strong>
                  </div>
                </div>

                <div className="userview-item">
                  <FaCheckCircle />
                  <div>
                    <span>Status</span>
                    <strong>Verified</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="userview-card">
              <h3>Personal Information</h3>

              <div className="userview-grid">
                <div className="userview-item">
                  <FaVenusMars />
                  <div>
                    <span>Gender</span>
                    <strong>Male</strong>
                  </div>
                </div>

                <div className="userview-item">
                  <FaBirthdayCake />
                  <div>
                    <span>Date of Birth</span>
                    <strong>15/08/1998</strong>
                  </div>
                </div>

                <div className="userview-item">
                  <FaGlobe />
                  <div>
                    <span>Country</span>
                    <strong>India</strong>
                  </div>
                </div>

                <div className="userview-item">
                  <FaMapMarkerAlt />
                  <div>
                    <span>State</span>
                    <strong>Gujarat</strong>
                  </div>
                </div>

                <div className="userview-item">
                  <FaMapMarkerAlt />
                  <div>
                    <span>City</span>
                    <strong>Ahmedabad</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="userview-card">
            <h3>About Me</h3>
            <div className="userview-about">
              <p className="empty-bio">This user hasn&apos;t added a bio yet.</p>
            </div>
          </div>

          <div className="userview-bottom-section">
            <div className="userview-card">
              <h3>System Information</h3>

              <div className="userview-grid">
                <div className="userview-item">
                  <FaCalendarAlt />
                  <div>
                    <span>Joined Date</span>
                    <strong>1 January 2026</strong>
                  </div>
                </div>

                <div className="userview-item">
                  <FaClock />
                  <div>
                    <span>Last Login</span>
                    <strong>Today</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="userview-button-group">
            <Link to="/admin/users" className="userview-back-btn">
              Back
            </Link>

            <Link to="/admin/users/1/userEdit" className="userview-edit-btn">
              <FaEdit />
              Edit User
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

export default ViewUser;
