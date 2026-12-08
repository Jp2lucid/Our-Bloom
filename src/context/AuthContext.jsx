import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

// AuthContext shares the signed-in person with every page.
// Call useAuth() to read { user, loading }.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // loading starts true so pages can wait for the session check below.
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO 1: call supabase.auth.getSession() and set user from session, then set loading false.
    // TODO 2: subscribe with supabase.auth.onAuthStateChange((event, session) => ...) to update user.
    // TODO 3: return a cleanup that unsubscribes.

    // Remove once you finish step 1. This keeps pages from waiting forever.
    setLoading(false);
  }, []);

  // supabase is imported for the TODOs above. This line only marks it as used
  // until you call it in step 1.
  void supabase;

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
