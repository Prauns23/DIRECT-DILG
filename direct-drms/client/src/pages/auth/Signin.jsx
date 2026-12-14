import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import PasswordField from "../../components/auth/PasswordField";
import TextField from "../../components/UI/TextField";

export default function SignIn() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: call the real login API once the backend exists
    console.log("sign in attempt for", form.email);
  };

  return (
    <AuthLayout slideStart={2}>
      <div className="text-center text-navy-card">
        <h1 className="text-[40px] font-semibold">Sign in</h1>
        <p className="mt-4 text-xl">
          Good to see you again! Let’s pick up where you left off.
        </p>
      </div>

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

        <div className="pt-6 text-right">
          <Link
            to="/forgot-password"
            className="text-base font-medium text-navy-card"
          >
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          className="mt-5.5 h-14.5 w-full rounded-lg bg-navy-card text-xl font-semibold text-field transition hover:bg-navy-button"
        >
          Sign in
        </button>
      </form>

      <p className="mt-10 text-center text-base font-medium text-navy-card">
        Don’t have an account?{" "}
        <Link to="/signup" className="text-link">
          Create here
        </Link>
      </p>
    </AuthLayout>
  );
}
