"use client";

import { createBrowserClient } from "@supabase/ssr";
import { supabaseAnonKey, supabaseUrl } from "@/lib/env";

// Browser client for the admin login form.
export function createClient() {
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
