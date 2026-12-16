import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";
import PasswordField from "../../components/auth/PasswordField";
import TextField from "../../components/UI/TextField";

export default function SignUp() {
  // Keep all registration fields together so the shared change handler can update them.
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});

  // Update only the form field named by the input that changed.
  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // Client-side checks run before registration is sent to the auth provider.
  const validate = () => {
    const next = {};
    if (form.password.length < 8) next.password = "Use at least 8 characters.";
    if (form.confirm !== form.password)
      next.confirm = "Passwords do not match.";
    if (!agreed) next.terms = "Please accept the Terms & Conditions.";
    return next;
  };

  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Validate, create a pending account, then send the user to sign-in with a notice.
  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitError("");
    setSubmitting(true);
    try {
      // No role is sent. The server decides it, and an admin approves the account.
      await signUp({
        fullName: form.name,
        email: form.email,
        password: form.password,
      });
      navigate("/login", {
        replace: true,
        state: {
          notice:
            "Account created. An admin needs to approve it before you can sign in.",
        },
      });
    } catch (err) {
      setSubmitError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Registration form */}
      <div className="text-center text-navy-card">
        <h1 className="text-[40px] font-bold tracking-[-0.03em]">Sign up</h1>
        <p className="mt-3 text-xl">
          Get instant access to your workspace, documents, and team dashboard.
        </p>
      </div>

      {/* Native required/email checks complement the custom password and terms checks. */}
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

        {/* The checkbox is controlled by React; acceptance is required by validate(). */}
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

        {/* Show provider errors; lock the button while the request is in progress. */}
        {submitError && (
          <p role="alert" className="text-base font-medium text-required">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="mt-3 h-14.5 w-full rounded-lg bg-navy-card text-xl font-semibold text-field transition hover:bg-navy-button disabled:opacity-60"
        >
          {submitting ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-10 text-center text-base font-medium text-navy-card">
        Already have an account?{" "}
        <Link to="/login" className="text-link">
          Sign in here
        </Link>
      </p>
    </>
  );
}
