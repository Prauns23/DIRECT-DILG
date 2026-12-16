import { useAuth } from "../auth/useAuth";

export default function Dashboard() {
  // ProtectedRoute ensures a user exists before this page is rendered.
  const { user, signOut } = useAuth();

  return (
    <main className="min-h-screen bg-sky p-8 text-navy-section">
      <h1 className="text-3xl font-semibold">Welcome, {user.fullName}</h1>
      <p className="mt-2 text-lg">
        Role: {user.role ?? "none yet"} · Status: {user.status}
      </p>
      {/* signOut clears the session and user state, then ProtectedRoute sends the visitor to login. */}
      <button
        type="button"
        onClick={signOut}
        className="mt-6 rounded-lg bg-navy-card px-5 py-3 text-white"
      >
        Log out
      </button>
    </main>
  );
}
