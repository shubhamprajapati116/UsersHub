import "./RegisterForm.css";
import UserFormFields from "../UserFormFields/UserFormFields";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
// import { FaMarsDouble } from "react-icons/fa";

function RegisterForm() {
  const [loading, setloading] = useState(false);
  const [formdata, setformdata] = useState({
    name: "",
    email: "",
    gender: "",
    password: "",
    profilephoto: "",
    dob: "",
  });
  const [errors, seterror] = useState({});
  const navigate = useNavigate();
  const handlechange = (e) => {
    const { name, value, type, files } = e.target;

    setformdata({
      ...formdata,
      [name]: type === "file" ? files[0] : value,
    });
    seterror({
      ...errors,
      [name]: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    const trimedname = (formdata.name || "").trim();
    if (trimedname === "") {
      newErrors.name = "Name is required";
    } else if (trimedname.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    } else if (trimedname.length > 50) {
      newErrors.name = "Name cannot exceed 50 characters";
    }

    const email = (formdata.email || "").trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (email === "") {
      newErrors.email = "email is  required";
    } else if (!emailPattern.test(email)) {
      newErrors.email = "please enter a valid email";
    } else if (!gmailPattern.test(email)) {
      newErrors.email = "please enter a valid email";
    }

    if (!formdata.dob) {
      newErrors.dob = "Date of Birth is required";
    } else {
      const birthDate = new Date(formdata.dob);
      if (isNaN(birthDate.getTime())) {
        newErrors.dob = "Enter a valid Date of Birth";
      } else if (birthDate > new Date()) {
        newErrors.dob = "Date of Birth cannot be in the future";
      }
    }

    if (formdata.password === "") {
      newErrors.password = "password is required";
    } else if (formdata.password.length < 8) {
      newErrors.password = "pasasword must be at least 8 characters";
    }
    if (
      !formdata.gender ||
      !["male", "female", "other"].includes(formdata.gender)
    ) {
      newErrors.gender = "Please select gender";
    }

    if (!formdata.profilephoto) {
      newErrors.profilephoto = "profilphoto is required";
    }

    seterror(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    } else {
      console.log(formdata);
    }
    const senddata = new FormData();
    Object.entries(formdata).forEach(([key, value]) => {
      senddata.append(key, typeof value === "string" ? value.trim() : value);
    });

    try {
      setloading(true);
      const res = await fetch(`${import.meta.env.VITE_URL}/api/register`, {
        method: "POST",
        body: senddata,
      });
      const data = await res.json();
      if (!res.ok) {
        console.log("backend error", data.message);
        return;
      }
      console.log("registration successfully:", data);
      navigate("/login");
    } catch (err) {
      console.log("network:", err);
    } finally {
      setloading(false);
    }
  };

  return (
    <div className="auth-split register-split">
      <div className="auth-split-brand">
        <div className="auth-brand-content">
          <div className="auth-brand-logo">
            <div className="auth-brand-logo-icon">U</div>
            <span>UserHub</span>
          </div>
          <h1 className="auth-brand-headline">Join UserHub today</h1>
          <p className="auth-brand-desc">
            Create your account and start managing your profile securely.
          </p>
        </div>
        <div className="auth-brand-features">
          <div className="auth-brand-feature">
            <span className="auth-brand-feature-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </span>
            <p>Create your account in seconds</p>
          </div>

          <div className="auth-brand-feature">
            <span className="auth-brand-feature-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </span>
            <p>Upload your profile photo securely</p>
          </div>

          <div className="auth-brand-feature">
            <span className="auth-brand-feature-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="4" rx="1" />
                <rect x="14" y="10" width="7" height="11" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
              </svg>
            </span>
            <p>Access your dashboard anywhere</p>
          </div>
        </div>
      </div>

      <div className="auth-split-form register-form-side">
        <div className="register-container">
          <div className="auth-mobile-logo">
            <div className="auth-mobile-logo-icon">U</div>
            <span>UserHub</span>
          </div>
          <div className="register-header">
            <div className="register-title-block">
              <h2>Create account</h2>
              <p>Fill in your details to get started</p>
            </div>
          </div>
          <UserFormFields
            formdata={formdata}
            buttontext="Create Account"
            showLoginLink={true}
            handlechange={handlechange}
            handleSubmit={handleSubmit}
            errors={errors}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}

export default RegisterForm;
