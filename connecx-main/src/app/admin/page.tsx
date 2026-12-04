import { createClient } from '@/lib/supabase/server'
import AdminDashboard from './components/AdminDashboard'
import { getAdminVideos } from '@/lib/video-portfolio.server'

export default async function AdminPage() {
  const supabase = await createClient()

  if (!supabase) {
    return <p className="p-6">Configure o Supabase para acessar o painel administrativo.</p>
  }

  // Busca TODOS os dados para o dashboard e formulários
  const [leadsRes, connecxProjectsRes, projectsRes, cardsRes, stepsRes, diffsRes, configRes, portfolioConfigRes, portfolioSkillsRes, portfolioAppsRes, portfolioProcessRes, videoPortfolio] = await Promise.all([
    supabase.from('leads').select('*').order('created_at', { ascending: false }),
    supabase.from('connecx_projects').select('*').order('position'),
    supabase.from('portfolio_projects').select('*').order('position'),
    supabase.from('target_cards').select('*').order('position'),
    supabase.from('process_steps').select('*').order('position'),
    supabase.from('differentials').select('*').order('position'),
    supabase.from('site_config').select('*').eq('id', 1).single(),
    supabase.from('portfolio_config').select('*').eq('id', 1).single(),
    supabase.from('portfolio_skills').select('*').order('position'),
    supabase.from('portfolio_apps').select('*').order('position'),
    supabase.from('portfolio_process').select('*').order('position'),
    getAdminVideos(supabase),
  ])

  const initialData = {
    leads: leadsRes.data || [],
    connecxProjects: connecxProjectsRes.data || projectsRes.data || [], // fallback seguro se a tabela connecx_projects não existir
    projects: projectsRes.data || [],
    cards: cardsRes.data || [],
    steps: stepsRes.data || [],
    diffs: diffsRes.data || [],
    config: configRes.data || {},
    portfolioConfig: portfolioConfigRes.data || {},
    portfolioSkills: portfolioSkillsRes.data || [],
    portfolioApps: portfolioAppsRes.data || [],
    portfolioProcess: portfolioProcessRes.data || [],
  }

  return <AdminDashboard initialData={initialData} videoPortfolio={videoPortfolio} />
}
