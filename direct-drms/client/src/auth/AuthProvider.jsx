import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthContext } from "./AuthContext";

// Select the auth implementation. The mock is for development only; production
// stays signed out until a real authentication provider is connected.
async function loadProvider() {
  if (import.meta.env.DEV) return import("./mockAuth");
  throw new Error("Real authentication is not connected yet.");
}

export default function AuthProvider({ children }) {
  // `user` is shared with the whole app; `loading` prevents premature route redirects.
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore a saved session once at startup. If restoration fails, continue signed out.
  useEffect(() => {
    let active = true;
    loadProvider()
      .then((provider) => provider.getSession())
      .then((session) => active && setUser(session))
      .catch(() => {})
      .finally(() => active && setLoading(false));
    // Avoid updating React state if this provider unmounts before restoration finishes.
    return () => {
      active = false;
    };
  }, []);

  // Authenticate and publish the returned session to every component using this context.
  const signIn = useCallback(async (email, password) => {
    const provider = await loadProvider();
    const session = await provider.signIn(email, password);
    setUser(session);
    return session;
  }, []);

  // Create an account. Registration does not sign the new user in.
  const signUp = useCallback(async (data) => {
    const provider = await loadProvider();
    return provider.signUp(data);
  }, []);

  // Clear the stored session first, then update the app's shared user state.
  const signOut = useCallback(async () => {
    const provider = await loadProvider();
    await provider.signOut();
    setUser(null);
  }, []);

  // Keep the context value stable unless one of its contents changes.
  const value = useMemo(
    () => ({ user, loading, signIn, signUp, signOut }),
    [user, loading, signIn, signUp, signOut],
  );

  // Makes auth state and actions available to all child routes and components.
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
