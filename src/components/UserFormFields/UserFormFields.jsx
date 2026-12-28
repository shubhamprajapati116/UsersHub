import { Link } from "react-router-dom";
import PasswordInput from "../PasswordInput/PasswordInput";

function UserFormFields({
  showLoginLink = false,
  showCancelButton = false,
  onCancel,
  buttontext = "Submit",
}) {
  return (
    <form
      noValidate
      onSubmit={(e) => e.preventDefault()}
      className="register-form"
    >
      <div className="form-grid">
        <div className="form-field">
          <label className="form-label" htmlFor="name">
            Full name
          </label>
          <input
            className="form-input"
            maxLength={50}
            type="text"
            id="name"
            name="name"
            placeholder="John Doe"
          />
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
          />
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
        />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label className="form-label" htmlFor="gender">
            Gender
          </label>
          <select className="form-select" id="gender" name="gender">
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="dob">
            Date of birth
          </label>
          <input className="form-input" type="date" id="dob" name="dob" />
        </div>
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="profilephoto">
          Profile photo
        </label>
        <input
          className="form-input"
          type="file"
          id="profilephoto"
          name="profilephoto"
          accept="image/*"
        />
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

        <button type="submit" className="btn btn-primary">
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
