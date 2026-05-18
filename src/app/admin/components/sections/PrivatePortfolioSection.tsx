'use client'
import { useState } from 'react'
import { updatePortfolioConfig, deletePortfolioProject, upsertPortfolioProject, upsertPortfolioSkill, deletePortfolioSkill, upsertPortfolioApp, deletePortfolioApp, upsertPortfolioProcessStep, deletePortfolioProcessStep } from '../../actions'

const inputCls = "bg-[#1a1a1a] border border-[#1e1e1e] rounded-[6px] text-white p-2.5 outline-none focus:border-[#ff6b2b] w-full"
const labelCls = "text-[0.8rem] font-semibold text-[#666] uppercase tracking-[0.04em]"
const btnSave = "bg-[#ff6b2b] text-white font-semibold rounded-[6px] py-3 mt-2 hover:bg-[#ff8c55] transition-colors disabled:opacity-50"
const btnAdd = "bg-[#ff6b2b] text-white text-[0.8rem] font-bold px-4 py-1.5 rounded-[6px] hover:bg-[#ff8c55]"
const btnEdit = "bg-[#1a1a1a] border border-[#1e1e1e] text-[#666] hover:text-white hover:border-[#ff6b2b] rounded-[4px] px-3 py-1.5 transition-all text-[0.7rem] font-bold"
const btnDel = "bg-[#1a1a1a] border border-[#1e1e1e] text-[#666] hover:text-[#e53e3e] hover:border-[#e53e3e] rounded-[4px] px-3 py-1.5 transition-all text-[0.7rem] font-bold"
const cardCls = "bg-[#141414] border border-[#1e1e1e] rounded-[10px] p-8"
const formCard = "bg-[#181818] border border-[#ff6b2b40] rounded-[10px] p-8 mb-4 animate-in zoom-in-95 duration-200"

function ConfigForm({ title, fields, portfolioConfig, saving, setSaving }: any) {
  return (
    <div className={cardCls}>
      <h3 className="font-syne font-bold text-[1rem] mb-6 text-white border-b border-[#1e1e1e] pb-3">{title}</h3>
      <form action={async (fd) => {
        setSaving(true)
        const result = await updatePortfolioConfig(Object.fromEntries(fd))
        setSaving(false)
        if (result.error) alert('❌ ' + result.error)
        else alert('✅ Salvo!')
      }} className="flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-4">
          {fields.map((f: any) => (
            <div key={f.name} className={`flex flex-col gap-1.5 ${f.full ? 'col-span-2' : ''}`}>
              <label className={labelCls}>{f.label}</label>
              {f.textarea
                ? <textarea name={f.name} defaultValue={portfolioConfig[f.name]} className={inputCls + ' min-h-[80px]'} />
                : <input name={f.name} defaultValue={portfolioConfig[f.name]} placeholder={f.placeholder} className={inputCls} />
              }
            </div>
          ))}
        </div>
        <button type="submit" disabled={saving} className={btnSave}>{saving ? 'Salvando...' : 'Salvar'}</button>
      </form>
    </div>
  )
}

function CrudSection({ title, items, fields, onUpsert, onDelete, saving, setSaving }: any) {
  const [editing, setEditing] = useState<any>(null)
  const [adding, setAdding] = useState(false)

  return (
    <div className="flex flex-col gap-4 mt-4">
      <div className="flex justify-between items-center">
        <h3 className="font-syne font-bold text-[1rem] text-white">{title}</h3>
        {!adding && !editing && <button onClick={() => setAdding(true)} className={btnAdd}>Adicionar</button>}
      </div>
      {(adding || editing) && (
        <div className={formCard}>
          <h4 className="text-white font-bold mb-6">{adding ? 'Novo' : 'Editar'}</h4>
          <form action={async (fd) => {
            setSaving(true)
            const data: any = Object.fromEntries(fd)
            const payload: any = { ...(editing?.id ? { id: editing.id } : {}), ...data }
            if (payload.position) payload.position = Number(payload.position)
            const result = await onUpsert(payload)
            setSaving(false)
            if (result.error) alert('❌ ' + result.error)
            else { alert('✅ Salvo!'); setEditing(null); setAdding(false); }
          }} className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4">
              {fields.map((f: any) => (
                <div key={f.name} className={`flex flex-col gap-1.5 ${f.full ? 'col-span-2' : ''}`}>
                  <label className="text-[0.7rem] text-[#666] uppercase">{f.label}</label>
                  {f.textarea
                    ? <textarea name={f.name} defaultValue={editing?.[f.name] || f.default} required={f.required} className={inputCls + ' min-h-[80px]'} />
                    : <input name={f.name} type={f.type||'text'} defaultValue={editing?.[f.name] || f.default} required={f.required} placeholder={f.placeholder} className={inputCls} />
                  }
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="bg-[#ff6b2b] text-white font-bold rounded-[6px] px-6 py-2.5 hover:bg-[#ff8c55] transition-all flex-1">
                {saving ? 'Salvando...' : 'Salvar'}
              </button>
              <button type="button" onClick={() => { setAdding(false); setEditing(null); }} className="bg-[#1a1a1a] border border-[#1e1e1e] text-white rounded-[6px] px-6 py-2.5 hover:bg-[#222]">Cancelar</button>
            </div>
          </form>
        </div>
      )}
      <div className="grid grid-cols-1 gap-3">
        {items.map((item: any) => (
          <div key={item.id} className="bg-[#141414] border border-[#1e1e1e] rounded-[10px] p-5 flex items-center justify-between gap-6 hover:border-[#2a2a2a] transition-all">
            <div className="flex items-center gap-4">
              {item.icon && <div className="w-[42px] h-[42px] bg-[#1a1a1a] rounded-[8px] border border-[#1e1e1e] flex items-center justify-center text-[1.2rem]">{item.icon}</div>}
              {item.step_num && <div className="font-syne font-black text-[#ff6b2b] text-[1.2rem] opacity-40 w-[36px]">{item.step_num}</div>}
              <div>
                <strong className="block text-white text-[0.85rem]">{item.title}</strong>
                <span className="text-[#666] text-[0.7rem] uppercase tracking-wider font-semibold">{item.category || item.tools || item.description?.slice(0,50)+'...'}</span>
              </div>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => { setEditing(item); setAdding(false); }} className={btnEdit}>Editar</button>
              <button onClick={async () => {
                if(confirm(`Excluir "${item.title}"?`)) { setSaving(true); await onDelete(item.id); setSaving(false); alert('✅ Removido!'); }
              }} className={btnDel}>Excluir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function PrivatePortfolioSection({ portfolioConfig, projects = [], portfolioSkills = [], portfolioApps = [], portfolioProcess = [], saving, setSaving }: any) {
  return (
    <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-7">
        <h1 className="font-syne text-[1.6rem] font-extrabold tracking-[-0.03em] text-white">Portfólio Privado</h1>
        <p className="text-[#666] text-[0.9rem] -mt-1">Gerencie sua página de portfólio pessoal — todas as seções</p>
      </div>
      
      <div className="flex flex-col gap-6 max-w-[800px]">
        {/* Navegação & Geral */}
        <ConfigForm title="Navegação & Geral" portfolioConfig={portfolioConfig} saving={saving} setSaving={setSaving} fields={[
          { name:'nav_tag', label:'Tag de Navegação' },
          { name:'nav_cta', label:'Texto Botão Nav' },
          { name:'whatsapp_number', label:'WhatsApp (número)', placeholder:'5513988169425' },
          { name:'whatsapp_message', label:'WhatsApp (mensagem)', placeholder:'Oi, vi seu portfólio!' },
        ]} />

        {/* Hero */}
        <ConfigForm title="Hero do Portfólio" portfolioConfig={portfolioConfig} saving={saving} setSaving={setSaving} fields={[
          { name:'hero_badge', label:'Badge', full:true },
          { name:'hero_h1_line1', label:'H1 Linha 1' },
          { name:'hero_h1_line2', label:'H1 Linha 2' },
          { name:'hero_sub', label:'Subtítulo', full:true, textarea:true },
          { name:'hero_cta1', label:'Botão 1 (Ver projetos)' },
          { name:'hero_cta2', label:'Botão 2 (WhatsApp)' },
        ]} />

        {/* Estatísticas */}
        <ConfigForm title="Estatísticas do Hero" portfolioConfig={portfolioConfig} saving={saving} setSaving={setSaving} fields={[
          { name:'stat1_num', label:'Stat 1 Número' }, { name:'stat1_label', label:'Stat 1 Texto' },
          { name:'stat2_num', label:'Stat 2 Número' }, { name:'stat2_label', label:'Stat 2 Texto' },
          { name:'stat3_num', label:'Stat 3 Número' }, { name:'stat3_label', label:'Stat 3 Texto' },
        ]} />

        {/* Títulos das Seções */}
        <ConfigForm title="Títulos das Seções" portfolioConfig={portfolioConfig} saving={saving} setSaving={setSaving} fields={[
          { name:'skills_label', label:'Skills — Tag' }, { name:'skills_h2', label:'Skills — Título' },
          { name:'skills_p', label:'Skills — Subtítulo', full:true, textarea:true },
          { name:'proj_label', label:'Projetos — Tag' }, { name:'proj_h2', label:'Projetos — Título' },
          { name:'proj_sub', label:'Projetos — Subtítulo', full:true },
          { name:'apps_label', label:'Apps — Tag' }, { name:'apps_h2', label:'Apps — Título' },
          { name:'apps_sub', label:'Apps — Subtítulo', full:true },
          { name:'process_label', label:'Processo — Tag' }, { name:'process_h2', label:'Processo — Título' },
          { name:'cta_label', label:'CTA — Tag' }, { name:'cta_h2', label:'CTA — Título' },
          { name:'cta_p', label:'CTA — Subtítulo', full:true }, { name:'cta_btn', label:'CTA — Botão' },
          { name:'cta_note', label:'CTA — Nota', full:true },
        ]} />

        {/* Footer & Redes */}
        <ConfigForm title="Footer & Redes Sociais" portfolioConfig={portfolioConfig} saving={saving} setSaving={setSaving} fields={[
          { name:'social_linkedin', label:'LinkedIn', placeholder:'linkedin.com/in/...' },
          { name:'social_instagram', label:'Instagram', placeholder:'instagram.com/...' },
          { name:'social_email', label:'E-mail', placeholder:'contato@...' },
          { name:'footer_copy', label:'Copyright', full:true },
        ]} />

        {/* CRUD: Skills */}
        <CrudSection
          title="🛠️ Gerenciar Habilidades (Skills)"
          items={portfolioSkills}
          onUpsert={upsertPortfolioSkill}
          onDelete={deletePortfolioSkill}
          saving={saving} setSaving={setSaving}
          fields={[
            { name:'icon', label:'Emoji/Ícone', default:'🚀', required:true },
            { name:'title', label:'Título', required:true },
            { name:'description', label:'Descrição', full:true, textarea:true, required:true },
            { name:'tools', label:'Tecnologias (separadas por vírgula)', full:true, placeholder:'Next.js, React, Node.js', required:true },
            { name:'position', label:'Posição', type:'number', default:'0' },
          ]}
        />

        {/* CRUD: Apps */}
        <CrudSection
          title="📱 Gerenciar Aplicações (Apps)"
          items={portfolioApps}
          onUpsert={upsertPortfolioApp}
          onDelete={deletePortfolioApp}
          saving={saving} setSaving={setSaving}
          fields={[
            { name:'icon', label:'Emoji/Ícone', default:'🚀' },
            { name:'title', label:'Título', required:true },
            { name:'category', label:'Categoria', placeholder:'Dashboard · Fintech' },
            { name:'description', label:'Descrição', full:true, textarea:true },
            { name:'url_href', label:'URL (link real)', placeholder:'https://...' },
            { name:'url_display', label:'URL (exibição)', placeholder:'app.example.com' },
            { name:'tech_stack', label:'Tech Stack (vírgula)', full:true, placeholder:'Next.js, Supabase, Vercel' },
            { name:'position', label:'Posição', type:'number', default:'0' },
          ]}
        />

        {/* CRUD: Process */}
        <CrudSection
          title="⚡ Gerenciar Processo (Steps)"
          items={portfolioProcess}
          onUpsert={upsertPortfolioProcessStep}
          onDelete={deletePortfolioProcessStep}
          saving={saving} setSaving={setSaving}
          fields={[
            { name:'step_num', label:'Número (ex: 01)', required:true },
            { name:'title', label:'Título', required:true },
            { name:'description', label:'Descrição', full:true, textarea:true, required:true },
            { name:'position', label:'Posição', type:'number', default:'0' },
          ]}
        />

        {/* CRUD: Projetos */}
        <CrudSection
          title="💼 Gerenciar Projetos"
          items={projects}
          onUpsert={upsertPortfolioProject}
          onDelete={deletePortfolioProject}
          saving={saving} setSaving={setSaving}
          fields={[
            { name:'title', label:'Título', required:true },
            { name:'category', label:'Categoria', required:true },
            { name:'url_display', label:'URL do Site', placeholder:'https://...', required:true, full:true },
            { name:'position', label:'Posição', type:'number', default:'0' },
          ]}
        />
      </div>
    </section>
  )
}
