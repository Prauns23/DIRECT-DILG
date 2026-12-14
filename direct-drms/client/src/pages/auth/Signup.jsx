import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import PasswordField from "../../components/auth/PasswordField";
import TextField from "../../components/UI/TextField";

export default function SignUp() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const validate = () => {
    const next = {};
    if (form.password.length < 8) next.password = "Use at least 8 characters.";
    if (form.confirm !== form.password)
      next.confirm = "Passwords do not match.";
    if (!agreed) next.terms = "Please accept the Terms & Conditions.";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    // TODO: call the register API. Note: no role is sent, the server decides it.
    console.log("create account for", form.email);
  };

  return (
    <AuthLayout slideStart={1}>
      <div className="text-center text-navy-card">
        <h1 className="text-[40px] font-bold tracking-[-0.03em]">Sign up</h1>
        <p className="mt-3 text-xl">
          Get instant access to your workspace, documents, and team dashboard.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-3.5">
        <TextField
          label="Full Name"
          name="name"
          autoComplete="name"
          placeholder="Full name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <TextField
          label="Email Address"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Email address"
          value={form.email}
          onChange={handleChange}
          required
        />

        <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-x-2">
          <PasswordField
            label="Create Password"
            name="password"
            autoComplete="new-password"
            placeholder="Create Password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            required
          />
          <PasswordField
            label="Confirm Password"
            name="confirm"
            autoComplete="new-password"
            placeholder="Confirm Password"
            value={form.confirm}
            onChange={handleChange}
            error={errors.confirm}
            required
          />
        </div>

        <p className="pt-1 text-lg font-medium text-navy-button/80">
          At least 8 characters
        </p>

        <div className="pt-3">
          <label className="flex items-center gap-3 text-lg font-medium text-navy-card">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="size-4 accent-navy-card"
            />
            <span>
              By registering you agree with our{" "}
              <Link to="/terms" className="text-[#1f54c8]">
                Terms &amp; Conditions
              </Link>
            </span>
          </label>
          {errors.terms && (
            <p className="mt-1.5 text-base font-medium text-required">
              {errors.terms}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="mt-3 h-14.5 w-full rounded-lg bg-navy-card text-xl font-semibold text-field transition hover:bg-navy-button"
        >
          Create account
        </button>
      </form>

      <p className="mt-10 text-center text-base font-medium text-navy-card">
        Already have an account?{" "}
        <Link to="/login" className="text-link">
          Sign in here
        </Link>
      </p>
    </AuthLayout>
  );
}
