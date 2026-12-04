const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
  const match = line.match(/^\s*([^#=\s]+)\s*=\s*(.*)\s*$/);
  if (match) env[match[1]] = match[2].trim();
});

const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY);

async function dump() {
  const skills = await supabase.from('portfolio_skills').select('*').order('position');
  const process = await supabase.from('portfolio_process').select('*').order('position');
  console.log('SKILLS:', JSON.stringify(skills.data, null, 2));
  console.log('PROCESS:', JSON.stringify(process.data, null, 2));
}

dump();
