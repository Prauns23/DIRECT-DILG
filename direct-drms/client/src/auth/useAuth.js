import { useContext } from "react";
import { AuthContext } from "./AuthContext";

// Lets components read the auth context and gives a clear error if the provider is missing.
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
