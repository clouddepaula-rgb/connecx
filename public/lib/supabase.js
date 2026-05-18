// ═══════════════════════════════════════════════════════
// Connecx — Client-side Supabase Integration
// Portfolio Privado: todas as tabelas do banco separado
// ═══════════════════════════════════════════════════════
const SUPABASE_URL = "https://dbfzolrdmbhjkrdgpjbq.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRiZnpvbHJkbWJoamtyZGdwamJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyMjMzMzcsImV4cCI6MjA5Mzc5OTMzN30.3iJBiKt2rOZrsKy-LE46f6S1-J26PT3h03uFmmM3UIg";

const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

window.ConnecxDB = {
  async getPortfolioConfig() {
    const { data, error } = await _supabase.from('portfolio_config').select('*').eq('id', 1).single();
    if (error) { console.error('[ConnecxDB] portfolio_config:', error.message); return null; }
    return data;
  },
  async getSiteConfig() {
    const { data, error } = await _supabase.from('site_config').select('*').eq('id', 1).single();
    if (error) { console.error('[ConnecxDB] site_config:', error.message); return null; }
    return data;
  },
  async getPortfolioSkills() {
    const { data, error } = await _supabase.from('portfolio_skills').select('*').eq('active', true).order('position');
    if (error) { console.error('[ConnecxDB] portfolio_skills:', error.message); return []; }
    return data || [];
  },
  async getPortfolioProcess() {
    const { data, error } = await _supabase.from('portfolio_process').select('*').eq('active', true).order('position');
    if (error) { console.error('[ConnecxDB] portfolio_process:', error.message); return []; }
    return data || [];
  },
  async getPortfolioPrivado() {
    const { data, error } = await _supabase.from('portfolio_projects').select('*').eq('active', true).order('position');
    if (error) { console.error('[ConnecxDB] portfolio_projects:', error.message); return []; }
    return data || [];
  },
  async getPortfolioApps() {
    const { data, error } = await _supabase.from('portfolio_apps').select('*').eq('active', true).order('position');
    if (error) { console.error('[ConnecxDB] portfolio_apps:', error.message); return []; }
    return data || [];
  }
};
