import { createClient } from "@supabase/supabase-js";

// Backend owns provisioning the actual project + sharing keys securely (not via the repo).
// Frontend just needs these two public env vars set locally / in the host's env config.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Table names, kept here so nobody hardcodes strings in multiple places.
// Confirm exact field names with Backend before building any form UI against these.
export const TABLES = {
  alumniSubmissions: "alumni_submissions",
  contactInquiries: "contact_inquiries",
  newsEvents: "news_events",
} as const;
