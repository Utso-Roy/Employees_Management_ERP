import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { FormField } from "./Presentation";

export default function PasswordField({ id, autoComplete, value, onChange }) {
  const [visible, setVisible] = useState(false);
  return (
    <FormField id={id} label="Password">
      <div className="password-field">
        <input
          className="field"
          id={id}
          name="password"
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
        />
        <button
          type="button"
          className="icon-button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible(!visible)}
        >
          {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
        </button>
      </div>
    </FormField>
  );
}
