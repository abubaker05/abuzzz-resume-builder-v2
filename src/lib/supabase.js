import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://uvckznpdjiuqxvuejjzg.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV2Y2t6bnBkaml1cXh2dWVqanpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MTYxODQsImV4cCI6MjA5NjQ5MjE4NH0.apcNrzGWTyLuc2hVznyC3QcVpE6bINddOp0ASDEKaV8'

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
)

