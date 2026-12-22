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
    // Step 1: when the site opens, ask Supabase if someone is already signed in.
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    // Step 2: whenever someone logs in or out, update who is signed in.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    // Step 3: stop listening when this is no longer needed.
    return () => {
      subscription.unsubscribe();
    };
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
