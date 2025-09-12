import { createClient } from '@supabase/supabase-js'
const supabaseUrl = "https://uflhnutgjtlkbhrokhjk.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVmbGhudXRnanRsa2Jocm9raGprIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjM5MjMzNSwiZXhwIjoyMDcxOTY4MzM1fQ.utdQ49lLQipavxZBFtVoV82pt4-WkW_uNsyvdCdPZ0g"
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
