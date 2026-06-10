import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!url) {
  throw new Error(
    "[Supabase] VITE_SUPABASE_URL is not set.\n" +
      "1. Go to https://supabase.com → Your Project → Settings → API\n" +
      "2. Copy the Project URL into .env.local as VITE_SUPABASE_URL"
  );
}

if (!key) {
  throw new Error(
    "[Supabase] VITE_SUPABASE_ANON_KEY is not set.\n" +
      "1. Go to https://supabase.com → Your Project → Settings → API\n" +
      "2. Copy the anon/public key into .env.local as VITE_SUPABASE_ANON_KEY"
  );
}

export const supabase = createClient(url, key);
