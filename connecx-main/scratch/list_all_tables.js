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

async function listTables() {
  const { data, error } = await supabase.rpc('get_tables');
  if (error) {
    // If RPC doesn't exist, let's query postgres schema table directly
    const { data: data2, error: error2 } = await supabase.from('site_config').select('*').limit(1);
    console.log("Could not run RPC get_tables, querying information_schema via sql next. Let's list what we can by calling common tables.");
    const commonTables = [
      'site_config', 'target_cards', 'process_steps', 'differentials', 'leads',
      'portfolio_config', 'portfolio_skills', 'portfolio_apps', 'portfolio_process', 'portfolio_projects',
      'connecx_projects', 'main_projects', 'projects', 'apps'
    ];
    for (const t of commonTables) {
      const { data, error } = await supabase.from(t).select('*').limit(1);
      if (error) {
        if (!error.message.includes('does not exist')) {
          console.log(`Table [${t}] error: ${error.message}`);
        }
      } else {
        console.log(`Table [${t}] EXISTS!`);
      }
    }
  } else {
    console.log("Tables:", data);
  }
}

listTables();
