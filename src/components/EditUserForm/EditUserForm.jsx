function EditUserForm({ submitText = "Save Changes", onCancel, variant = "" }) {
  return (
    <form
      noValidate
      onSubmit={(e) => e.preventDefault()}
      className={`edit-user-form ${variant}`}
    >
      {/* ================= Profile Photo ================= */}
      <section className="edit-form-section">
        <div className="edit-form-section-header">
          <h3>Profile Photo</h3>
          <p>Upload a new profile picture.</p>
        </div>

        <div className="profile-upload-container">
          <div className="profile-preview">
            <div className="profile-placeholder">No Photo</div>
          </div>

          <div className="profile-upload-content">
            <label className="form-label" htmlFor="profilephoto">
              Choose New Photo
            </label>
            <input
              className="form-input"
              type="file"
              id="profilephoto"
              name="profilephoto"
              accept="image/*"
            />
          </div>
        </div>
      </section>

      {/* ================= Personal Information ================= */}
      <section className="edit-form-section">
        <div className="edit-form-section-header">
          <h3>Personal Information</h3>
          <p>Basic details about the user.</p>
        </div>

        <div className="edit-form-grid">
          <div className="form-field">
            <label className="form-label" htmlFor="name">
              Full Name
            </label>
            <input
              className="form-input"
              type="text"
              id="name"
              name="name"
              maxLength={50}
              placeholder="John Doe"
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="email">
              Email Address
            </label>
            <input
              className="form-input"
              type="email"
              id="email"
              name="email"
              placeholder="you@gmail.com"
            />
          </div>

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
              Date of Birth
            </label>
            <input className="form-input" type="date" id="dob" name="dob" />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="phone">
              Phone
            </label>
            <input
              className="form-input"
              type="tel"
              id="phone"
              name="phone"
              placeholder="9876543210"
            />
          </div>
        </div>
      </section>

      {/* ================= Location ================= */}
      <section className="edit-form-section">
        <div className="edit-form-section-header">
          <h3>Location</h3>
          <p>User location information.</p>
        </div>

        <div className="edit-form-grid">
          <div className="form-field">
            <label className="form-label" htmlFor="country">
              Country
            </label>
            <input
              className="form-input"
              type="text"
              id="country"
              name="country"
              placeholder="India"
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="state">
              State
            </label>
            <input
              className="form-input"
              type="text"
              id="state"
              name="state"
              placeholder="Gujarat"
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="city">
              City
            </label>
            <input
              className="form-input"
              type="text"
              id="city"
              name="city"
              placeholder="Ahmedabad"
            />
          </div>
        </div>
      </section>

      {/* ================= About ================= */}
      <section className="edit-form-section">
        <div className="edit-form-section-header">
          <h3>About</h3>
          <p>Additional profile information.</p>
        </div>

        <div className="form-field form-field-full">
          <label className="form-label" htmlFor="bio">
            Bio
          </label>
          <textarea
            className="form-input"
            id="bio"
            name="bio"
            rows="5"
            maxLength={250}
            placeholder="Tell us something about yourself..."
          />
        </div>
      </section>

      <div className="form-actions">
        <button
          type="button"
          className="btn btn-outline register-submit"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button type="submit" className="btn btn-primary register-submit">
          {submitText}
        </button>
      </div>
    </form>
  );
}

export default EditUserForm;
