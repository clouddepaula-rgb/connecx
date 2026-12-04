-- ================================================================
-- Migração: Criação da Tabela connecx_projects
-- Execute este script no SQL Editor do seu Dashboard do Supabase
-- ================================================================

-- 1. Criar a tabela de projetos específicos da Landing Page do Connecx
CREATE TABLE IF NOT EXISTS connecx_projects (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  url_display TEXT NOT NULL,
  position INT DEFAULT 0,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Habilitar Row Level Security (RLS)
ALTER TABLE connecx_projects ENABLE ROW LEVEL SECURITY;

-- 3. Configurar Políticas de RLS
-- Permissão pública para leitura de projetos ativos
CREATE POLICY "connecx_projects_read" 
  ON connecx_projects 
  FOR SELECT 
  USING (true);

-- Permissões completas para usuários autenticados (Painel Admin)
CREATE POLICY "connecx_projects_insert" 
  ON connecx_projects 
  FOR INSERT 
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "connecx_projects_update" 
  ON connecx_projects 
  FOR UPDATE 
  USING (auth.role() = 'authenticated');

CREATE POLICY "connecx_projects_delete" 
  ON connecx_projects 
  FOR DELETE 
  USING (auth.role() = 'authenticated');

-- 4. Copiar os dados existentes da tabela portfolio_projects como estado inicial (opcional)
-- Descomente as linhas abaixo se desejar migrar os dados atuais:
-- INSERT INTO connecx_projects (title, category, url_display, position, active, created_at)
-- SELECT title, category, url_display, position, active, created_at FROM portfolio_projects;
