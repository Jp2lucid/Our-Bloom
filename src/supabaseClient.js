import { createClient } from "@supabase/supabase-js";

// One shared client. Copy .env.example to .env.local and fill in both values
// before you run the app, or this line throws "supabaseUrl is required."
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
);
