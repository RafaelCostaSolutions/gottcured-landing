export default function Footer() {
  return (
    <footer id="contato" className="border-t border-[#E5E5E5] bg-white">
      <div className="mx-auto max-w-[1160px] px-5 pt-16 pb-14 sm:pt-20 sm:pb-16">
        <p className="max-w-[760px] text-[22px] leading-snug font-semibold tracking-tight text-[#111111] sm:text-[28px]">
          A IA auxilia. A decisão é humana.
        </p>
        <div className="mt-12 flex flex-col gap-12 sm:flex-row sm:items-start sm:justify-between sm:gap-16">
          <nav
            className="flex flex-col gap-4 text-[18px] font-medium text-[#111111] sm:text-[19px]"
            aria-label="Navegação do rodapé"
          >
            <a href="#inicio" className="hover:text-[#0F3D3E]">Início</a>
            <a href="#empresa" className="hover:text-[#0F3D3E]">GottCured</a>
            <a href="#solucoes" className="hover:text-[#0F3D3E]">Soluções</a>
            <a href="#contato" className="hover:text-[#0F3D3E]">Contato</a>
          </nav>
          <div className="text-[18px] sm:text-[19px]">
            <p className="text-[15px] font-semibold tracking-[.16em] text-[#0F3D3E] uppercase">
              Contato
            </p>
            <div className="mt-5 flex flex-col items-start gap-4">
              <a
                href="mailto:contato@gottcured.com"
                className="font-semibold text-[#0F3D3E] underline underline-offset-4"
              >
                contato@gottcured.com
              </a>
              {/* TODO: trocar pelo número oficial do WhatsApp */}
              <a
                href="https://wa.me/5500000000000"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-3 font-medium text-[#111111]"
              >
                WhatsApp
              </a>
              <a href="#" aria-label="LinkedIn da GottCured" className="inline-flex items-center gap-3 font-medium text-[#111111]">
                LinkedIn
              </a>
              <a href="#" aria-label="Instagram da GottCured" className="inline-flex items-center gap-3 font-medium text-[#111111]">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-[#E5E5E5]">
        <p className="mx-auto max-w-[1160px] px-5 py-7 text-[16px] leading-relaxed text-[#555555]">
          © 2026 GottCured. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}