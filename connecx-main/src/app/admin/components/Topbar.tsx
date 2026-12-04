'use client'

export default function Topbar({ title, sections, activeSection, onSectionChange }: {
  title: string
  sections: Record<string, string>
  activeSection: string
  onSectionChange: (id: string) => void
}) {
  return (
    <header className="h-[60px] bg-[#101010] border-b border-[#1e1e1e] flex items-center gap-4 px-6 sticky top-0 z-[100]">
      <select
        aria-label="Seção do painel"
        value={activeSection}
        onChange={event => onSectionChange(event.target.value)}
        className="hidden min-w-0 flex-1 rounded-md border border-white/15 bg-[#1a1a1a] px-2 py-1.5 text-sm text-white max-md:block"
      >
        {Object.entries(sections).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </select>
      <span className="font-syne font-bold text-[1rem] flex-1 text-white max-md:hidden">{title}</span>
      <div className="flex items-center gap-4 text-[0.8rem]">
        <a href="/" target="_blank" className="bg-[#1a1a1a] border border-[#1e1e1e] text-white px-3 py-1.5 rounded-[4px] hover:border-[#ff6b2b] transition-all">Ver Site</a>
        <div className="flex items-center gap-2 text-[#666] max-md:hidden">
          <span className="w-[7px] h-[7px] rounded-full bg-[#38a169] shadow-[0_0_6px_#38a169]"></span>
          <span className="text-white">Conectado</span>
        </div>
      </div>
    </header>
  )
}
