// supabase-config.js
const SUPABASE_URL = 'https://xnvazesqwefujqehfyrw.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhudmF6ZXNxd2VmdWpxZWhmeXJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg4NDY2MzIsImV4cCI6MjA4NDQyMjYzMn0.sHViDK8WztvPQkAW1FngaDiKclY2jIRKw561bCw23p4';
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
window.supabaseClient = supabase;