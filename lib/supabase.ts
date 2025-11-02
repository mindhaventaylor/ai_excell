import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://itzdliomaodacwsxpmnw.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0emRsaW9tYW9kYWN3c3hwbW53Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5Mzk2MDIsImV4cCI6MjA3NzUxNTYwMn0.IOuFzW8ziX7f3p-FDfGvjM2oActqCGS-0Lv9ItJAtbI'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
