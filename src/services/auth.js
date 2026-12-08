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
  // TODO: call supabase.auth.resetPasswordForEmail with { redirectTo: window.location.origin + '/reset-password' } and return { data, error }
}

export async function updatePassword(newPassword) {
  // TODO: call supabase.auth.updateUser({ password: newPassword }) and return { data, error }
}

export async function logOut() {
  // TODO: call supabase.auth.signOut and return { data, error }
}
