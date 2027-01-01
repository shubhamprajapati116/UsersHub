import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function PasswordInput({ name, placeholder, id, onChange, value }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="password-field">
      <div className="input-wrapper">
        <input
          type={showPassword ? "text" : "password"}
          name={name}
          placeholder={placeholder}
          className="form-input"
          id={id}
          onChange={onChange}
          value={value}
        />
        <button
          type="button"
          className="password-toggle"
          onClick={() => setShowPassword((prev) => !prev)}
          aria-label={showPassword ? "Hide Password" : "Show Password"}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>
    </div>
  );
}

export default PasswordInput;
