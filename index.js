import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://cedaizbponbzmymbibtb.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNlZGFpemJwb25iem15bWJpYnRiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY2MTk5OTIsImV4cCI6MjA5MjE5NTk5Mn0.97wgaITIYjHq49RmkV_kkO5hMO9jnLzr1Yd-0pptUrk'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
const { data, error } = await supabase
.from('estudiantes')
.select('*')

if (error) {
console.log('Error:' , error)
} else {
console.log('Datos:' , data)
}
}

obtenerEstudiantes()