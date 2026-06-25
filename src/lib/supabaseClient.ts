import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // Allow the app to compile even if env vars aren’t set yet.
  // Runtime calls will fail with a clearer error.
}


export const supabase = createClient(supabaseUrl ?? "", supabaseAnonKey ?? "");

