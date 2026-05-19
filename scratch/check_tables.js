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

async function checkAll() {
  const tables = ['portfolio_apps', 'portfolio_skills', 'portfolio_process', 'portfolio_config', 'portfolio_projects'];
  for (const t of tables) {
    const { data, error } = await supabase.from(t).select('*').limit(1);
    if (error) console.log(`[${t}] ❌ ${error.message}`);
    else console.log(`[${t}] ✅ Columns: ${data && data[0] ? Object.keys(data[0]).join(', ') : '(empty table)'}`);
  }
}

checkAll();
