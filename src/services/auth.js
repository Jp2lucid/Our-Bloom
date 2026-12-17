import { supabase } from "../supabaseClient";

export async function signUp(fullName, email, password) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });
  return { data, error };
}

export async function logIn(email, password) {
  // TODO: call supabase.auth.signInWithPassword and return { data, error }
}

export async function sendPasswordReset(email) {
  // Email a reset link. redirectTo is the page that link should open.
  // window.location.origin is this site's address, like http://localhost:5173.
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: window.location.origin + "/reset-password",
  });
  return { data, error };
}

export async function updatePassword(newPassword) {
  // The reset link signs the person in for a moment, so this can set a new password.
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  });
  return { data, error };
}

export async function logOut() {
  // TODO: call supabase.auth.signOut and return { data, error }
}
