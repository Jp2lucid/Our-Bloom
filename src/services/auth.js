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
  // Ask Supabase to check the email and password and sign the person in.
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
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
  // Ask Supabase to sign the person out.
  const { error } = await supabase.auth.signOut();
  return { data: null, error };
}
