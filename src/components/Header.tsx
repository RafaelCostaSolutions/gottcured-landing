export default function Header() {
  return (
    <header
      className="sticky z-50 border-b border-[#E5E5E5] bg-white/80 backdrop-blur-xl"
      style={{ top: 'var(--safe-area-inset-top)' }}
    >
      <div className="mx-auto flex h-[72px] max-w-[1160px] items-center justify-between px-5">
        <a href="#inicio" className="flex items-center gap-2.5" aria-label="GottCured">
          <img src="/imagens/logo-gc.png" alt="GottCured" className="h-8 w-auto object-contain" /> GottCured
        </a>
        <nav className="flex items-center gap-7 text-[15px] font-medium text-[#111111]">
          <a href="#solucoes" className="hover:text-[#0F3D3E]">Soluções</a>
          <a href="#pesquisa" className="hover:text-[#0F3D3E]">Ciência</a>
          <a href="#contato" className="hover:text-[#0F3D3E]">Contato</a>
        </nav>
      </div>
    </header>
  )
}