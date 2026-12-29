import "./UserList.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "../AppLayout/AppLayout";
import UserActionMenu from "../UserActionMenu/UserActionMenu";

const sampleUsers = [
  {
    _id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    gender: "male",
    dob: "15/08/1998",
    role: "admin",
  },
  {
    _id: "2",
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    gender: "female",
    dob: "22/03/2000",
    role: "user",
  },
  {
    _id: "3",
    name: "Amit Patel",
    email: "amit.patel@example.com",
    gender: "male",
    dob: "10/11/1997",
    role: "user",
  },
];

function UserList() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [menuState, setMenuState] = useState({
    open: false,
    user: null,
    reference: null,
  });

  const stats = [
    {
      label: "Total Users",
      value: sampleUsers.length,
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
        </svg>
      ),
    },
    {
      label: "Current Page",
      value: "1 / 1",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      ),
    },
    {
      label: "Showing",
      value: sampleUsers.length,
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
      ),
    },
  ];

  return (
    <AppLayout
      title="Users"
      subtitle={`${sampleUsers.length} registered users`}
    >
      <div className="page-container-users">
        <div className="users-container">
          <div className="users-stats">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <div className="stat-card-icon">{stat.icon}</div>
                <div className="stat-card-label">{stat.label}</div>
                <div className="stat-card-value">{stat.value}</div>
              </div>
            ))}
          </div>

          <div className="users-toolbar">
            <div className="search-wrap">
              <svg
                className="search-icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>

              <input
                type="search"
                placeholder="Search by name or email..."
                className="search-input"
              />
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate("/admin/users/addNewUser")}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add user
            </button>
          </div>

          <div className="users-panel card">
            <div className="table-wrap">
              <table className="user-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Gender</th>
                    <th>Date of birth</th>
                    <th>Role</th>
                    <th className="actions-col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sampleUsers.map((user) => (
                    <tr key={user._id}>
                      <td>
                        <div className="user-cell">
                          <img
                            className="user-avatar"
                            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}`}
                            alt={user.name}
                          />
                          <span className="user-name">{user.name}</span>
                        </div>
                      </td>

                      <td className="email-cell">{user.email}</td>

                      <td>
                        <span className="badge">{user.gender}</span>
                      </td>

                      <td>{user.dob}</td>

                      <td>
                        {user.role === "admin" ? (
                          <span className="admin-badge">Admin</span>
                        ) : (
                          <span className="user-badge">User</span>
                        )}
                      </td>

                      <td>
                        <div className="action-menu">
                          <button
                            type="button"
                            className="menu-trigger"
                            onClick={(e) => {
                              if (
                                menuState.open &&
                                menuState.user?._id === user._id
                              ) {
                                setMenuState({
                                  open: false,
                                  user: null,
                                  reference: null,
                                });
                                return;
                              }

                              setMenuState({
                                open: true,
                                user,
                                reference: e.currentTarget,
                              });
                            }}
                          >
                            ⋮
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pagination">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled
              >
                Previous
              </button>

              <span className="page-info">
                Page <strong>1</strong> of <strong>1</strong>
              </span>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled
              >
                Next
              </button>
            </div>
          </div>
        </div>

        {menuState.open && (
          <UserActionMenu
            reference={menuState.reference}
            user={menuState.user}
            navigate={navigate}
            onDeleteClick={() => setShowModal(true)}
            onClose={() =>
              setMenuState({
                open: false,
                user: null,
                reference: null,
              })
            }
          />
        )}

        {showModal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-icon">!</div>
              <h3>Delete this user?</h3>
              <p>
                This action cannot be undone. The user will be permanently
                removed.
              </p>
              <div className="modal-buttons">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => setShowModal(false)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}

export default UserList;
