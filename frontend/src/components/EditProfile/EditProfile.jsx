import { useNavigate } from "react-router-dom";
import "./EditProfile.css";
import EditUserForm from "../EditUserForm/EditUserForm";
import AppLayout from "../AppLayout/AppLayout";
import { useState, useEffect } from "react";

function EditProfile() {
  const navigate = useNavigate();
  const [errors, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const [formdata, setformdata] = useState({
    name: "",
    email: "",
    gender: "",
    dob: "",
    profilephoto: "",
    phone: "",
    country: "",
    state: "",
    city: "",
    bio: "",
  });

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_URL}/api/getprofile`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (!res.ok) {
          const data = await res.json();
          console.error("backend error", data.message);
          return;
        }

        const data = await res.json();
        setformdata({
          name: data.user.name || "",
          email: data.user.email || "",
          gender: data.user.gender || "",
          dob: data.user.dob
            ? new Date(data.user.dob).toISOString().split("T")[0]
            : "",
          profilephoto: data.user.profilephoto || "",
          phone: data.user.phone || "",
          country: data.user.country || "",
          state: data.user.state || "",
          city: data.user.city || "",
          bio: data.user.bio || "",
        });
      } catch (err) {
        console.error("Error fetching profile data:", err);
      }
    };
    fetchProfileData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (formdata.name.trim() === "") {
      newErrors.name = "Name is required";
    } else if (formdata.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    } else if (formdata.name.trim().length > 50) {
      newErrors.name = "Name cannot exceed 50 characters";
    }
    const email = formdata.email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (email === "") {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(email)) {
      newErrors.email = "Please enter a valid email";
    } else if (!gmailPattern.test(email)) {
      newErrors.email = "Please enter a valid Gmail address";
    }
    if (!formdata.dob) {
      newErrors.dob = "Date of Birth is required";
    }
    if (!formdata.gender) {
      newErrors.gender = "Gender is required";
    }
    if (!formdata.profilephoto) {
      newErrors.profilephoto = "Profile photo is required";
    }

    setError(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }
    const sendata = new FormData();
    Object.entries(formdata).forEach(([key, value]) => {
      sendata.append(key, typeof value === "string" ? value.trim() : value);
    });

    try {
      setLoading(true);
      const res = await fetch(`${import.meta.env.VITE_URL}/api/edit-profile`, {
        method: "PUT",
        body: sendata,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        console.log("backend error", data.message);
        return;
      }
      console.log("profile updated successfully:", data);
      navigate("/profile");
    } catch (err) {
      console.error("network error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handlechange = (e) => {
    const { name, value, type, files } = e.target;
    setformdata((prevData) => ({
      ...prevData,
      [name]: type === "file" ? files[0] : value,
    }));

    setError({
      ...errors,
      [name]: "",
    });
  };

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
              errors={errors}
              formdata={formdata}
              handlechange={handlechange}
              handeSubmit={handleSubmit}
            />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

export default EditProfile;
