import { Link } from "react-router-dom";
import PasswordInput from "../PasswordInput/PasswordInput";

function UserFormFields({
  showLoginLink = false,
  showCancelButton = false,
  onCancel,
  buttontext = "Submit",
  handlechange = () => {},
  handleSubmit = (e) => e.preventDefault(),
  loading,
  errors = {},
  formdata = {
    name: "",
    email: "",
    dob: "",
    gender: "",
    password: "",
    profilephoto: "",
  },
}) {
  return (
    <form noValidate onSubmit={handleSubmit} className="register-form">
      <div className="form-grid">
        <div className="form-field">
          <label className="form-label" htmlFor="name">
            Full name
          </label>
          <input
            className="form-input"
            onChange={handlechange}
            maxLength={50}
            type="text"
            id="name"
            name="name"
            value={formdata.name}
            placeholder="John Doe"
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="email">
            Email address
          </label>
          <input
            className="form-input"
            type="email"
            id="email"
            name="email"
            placeholder="you@gmail.com"
            onChange={handlechange}
            value={formdata.email}
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="password">
          Password
        </label>
        <PasswordInput
          id="password"
          name="password"
          placeholder="Minimum 8 characters"
          onChange={handlechange}
          value={formdata.password}
        />
        {errors.password && (
          <span className="form-error">{errors.password}</span>
        )}
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label className="form-label" htmlFor="gender">
            Gender
          </label>
          <select
            className="form-select"
            id="gender"
            name="gender"
            value={formdata.gender}
            onChange={handlechange}
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          {errors.gender && <span className="form-error">{errors.gender}</span>}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="dob">
            Date of birth
          </label>
          <input
            className="form-input"
            type="date"
            id="dob"
            name="dob"
            onChange={handlechange}
            value={formdata.dob}
          />
          {errors.dob && <span className="form-error">{errors.dob}</span>}
        </div>
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="profilephoto">
          profilephoto
        </label>
        <input
          className="form-input"
          type="file"
          id="profilephoto"
          name="profilephoto"
          accept="image/*"
          onChange={handlechange}
        />
        {errors.profilephoto && (
          <span className="form-error">{errors.profilephoto}</span>
        )}
      </div>

      <div className="form-actions">
        {showCancelButton && (
          <button
            type="button"
            className="btn btn-outline register-submit"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}

        <button type="submit" disabled={loading} className="btn btn-primary">
          {buttontext}
        </button>
      </div>

      {showLoginLink && (
        <div className="auth-footer">
          Already have an account?
          <Link to="/login">Sign in</Link>
        </div>
      )}
    </form>
  );
}

export default UserFormFields;
