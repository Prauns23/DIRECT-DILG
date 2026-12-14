import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import TextField from "../UI/TextField";

export default function PasswordField({ label = "Password", ...props }) {
  const [visible, setVisible] = useState(false);

  // Hidden is the default: when focus leaves both the input and the eye button,
  // go back to masked, however the password got into the field.
  const handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setVisible(false);
  };

  return (
    <div onBlur={handleBlur}>
      <TextField
        label={label}
        type={visible ? "text" : "password"}
        inputClassName="pr-14"
        rightSlot={
          <button
            type="button"
            // keeps focus in the input when the eye is clicked
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[#6b6e72] opacity-0 transition-opacity group-focus-within:pointer-events-auto group-focus-within:opacity-100"
          >
            {visible ? <Eye size={24} /> : <EyeOff size={24} />}
          </button>
        }
        {...props}
      />
    </div>
  );
}
