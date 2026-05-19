-- ================================================
-- Migration: Portfolio Privado — Nova tabela portfolio_apps + colunas extras
-- Execute no Supabase SQL Editor
-- ================================================

-- 1. Tabela portfolio_apps (Showcase de Aplicações Full Stack)
CREATE TABLE IF NOT EXISTS portfolio_apps (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  url_href TEXT,
  url_display TEXT,
  tech_stack TEXT,
  icon TEXT DEFAULT '🚀',
  position INT DEFAULT 0,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Novas colunas em portfolio_config
ALTER TABLE portfolio_config
ADD COLUMN IF NOT EXISTS proj_label TEXT DEFAULT 'Projetos',
ADD COLUMN IF NOT EXISTS proj_h2 TEXT DEFAULT 'O que já foi construído.',
ADD COLUMN IF NOT EXISTS proj_sub TEXT DEFAULT 'Clique em um projeto para ver ao vivo.',
ADD COLUMN IF NOT EXISTS apps_label TEXT DEFAULT 'Aplicações',
ADD COLUMN IF NOT EXISTS apps_h2 TEXT DEFAULT 'Aplicações reais em produção.',
ADD COLUMN IF NOT EXISTS apps_sub TEXT DEFAULT 'Soluções completas — do banco de dados à interface.',
ADD COLUMN IF NOT EXISTS whatsapp_number TEXT DEFAULT '5513988169425',
ADD COLUMN IF NOT EXISTS whatsapp_message TEXT DEFAULT 'Oi Gabriel, vi seu portfólio e quero conversar!';

-- 3. RLS para portfolio_apps
ALTER TABLE portfolio_apps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "portfolio_apps_read" ON portfolio_apps FOR SELECT USING (true);
CREATE POLICY "portfolio_apps_insert" ON portfolio_apps FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "portfolio_apps_update" ON portfolio_apps FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "portfolio_apps_delete" ON portfolio_apps FOR DELETE USING (auth.role() = 'authenticated');

-- 4. Seed de exemplo
INSERT INTO portfolio_apps (title, description, category, url_href, url_display, tech_stack, icon, position) VALUES
('ArbDash Monitor', 'Dashboard de monitoramento de arbitragem USDT/BRL em tempo real. Integração com múltiplas exchanges, alertas automáticos e histórico de spreads.', 'Dashboard · Fintech', 'https://arbdash.example.com', 'arbdash.example.com', 'Node.js, Express, Supabase, Chart.js', '📊', 0),
('Connecx Platform', 'Plataforma completa de criação e gestão de sites institucionais com painel admin, CMS dinâmico e deploy automatizado.', 'SaaS · CMS', 'https://connecx.com.br', 'connecx.com.br', 'Next.js, Supabase, Vercel, TypeScript', '⚡', 1);
