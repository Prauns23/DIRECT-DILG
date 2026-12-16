import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";

import PasswordField from "../../components/auth/PasswordField";
import TextField from "../../components/UI/TextField";

export default function SignIn() {
  // Controlled form values: React state is the source of truth for both fields.
  const [form, setForm] = useState({ email: "", password: "" });

  // Update the field whose `name` matches the input that changed.
  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // Auth actions come from the provider; location carries notices/return URLs.
  const { signIn } = useAuth();
  const location = useLocation();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const notice = location.state?.notice;

  // Ask the auth provider to sign in. On success, GuestRoute redirects automatically.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await signIn(form.email, form.password);
      // GuestRoute redirects to the dashboard once the user is set
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Show a one-time message passed from another page, such as successful signup. */}
      <div className="text-center text-navy-card">
        <h1 className="text-[40px] font-semibold">Sign in</h1>
        <p className="mt-4 text-xl">
          Good to see you again! Let’s pick up where you left off.
        </p>
        {notice && (
          <p
            role="status"
            className="mt-6 rounded-lg bg-white/60 px-4 py-3 text-base font-medium"
          >
            {notice}
          </p>
        )}
      </div>

      {/* Submitting the form calls handleSubmit instead of reloading the browser page. */}
      <form onSubmit={handleSubmit} className="mt-12 space-y-3.5">
        <TextField
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Enter email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <PasswordField
          label="Password"
          name="password"
          autoComplete="current-password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
          required
        />

        {/* This link is for the future password-recovery flow. */}
        <div className="pt-6 text-right">
          <Link
            to="/forgot-password"
            className="text-base font-medium text-navy-card"
          >
            Forgot Password?
          </Link>
        </div>

        {/* Display authentication errors and prevent duplicate requests while waiting. */}
        {error && (
          <p role="alert" className="text-base font-medium text-required">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="mt-5.5 h-14.5 w-full rounded-lg bg-navy-card text-xl font-semibold text-field transition hover:bg-navy-button disabled:opacity-60"
        >
          {submitting ? "Signing in…" : "Sign in"}
        </button>

      </form>

      <p className="mt-10 text-center text-base font-medium text-navy-card">
        Don’t have an account?{" "}
        <Link to="/signup" className="text-link">
          Create here
        </Link>
      </p>
    </>
  );
}
