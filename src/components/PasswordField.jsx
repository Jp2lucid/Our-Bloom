import { useState } from "react";

// A labeled password box with a Show/Hide button.
// `id`, `label`, `value`, and `onChange` are props from the form.
export default function PasswordField({ id, label, value, onChange, autoComplete }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="password-field">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <div className="password-box">
        <input
          id={id}
          className="pill-input"
          type={visible ? "text" : "password"}
          value={value}
          autoComplete={autoComplete}
          onChange={onChange}
        />
        <button
          className="show-toggle"
          type="button"
          onClick={() => setVisible(!visible)}
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}
