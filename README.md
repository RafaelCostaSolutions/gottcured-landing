# GottCured Landing Page

Landing page institucional da **GottCured Health Tech**.

## Stack

- React 19 + TypeScript
- Vite 8
- CSS do visual original (`src/styles/site.css`) e regras do projeto (`src/styles/base.css`)
- Planejadas para as próximas tarefas: **Three.js** com React Three Fiber (GCL-3) e **Anime.js** (GCL-4)

## Como rodar

Pré-requisito: Node.js 22 ou superior.

```bash
npm install      # instala as dependências
npm run dev      # servidor de desenvolvimento em http://localhost:5173
npm run build    # verifica os tipos e gera a pasta dist/
npm run preview  # testa o build gerado
npm run lint     # analisa o código com oxlint
```

## Estrutura do projeto

```text
data/
  portfolio.json        fonte oficial das famílias de produtos
public/
  imagens/              fotos, vídeos e logo usados no site
src/
  components/           peças reutilizáveis: Header, FamilyCard, Button, WhatsAppButton
  sections/             seções da página: Hero, Intro, Solution, Portfolio,
                        WhatsAppSection, Science, Footer
  data/portfolio.ts     tipo Family e lista exportada a partir do JSON
  styles/site.css       CSS do visual original (gerado, não editar à mão)
  styles/base.css       regras próprias do projeto
  App.tsx               ordem das seções da página
  main.tsx              ponto de entrada
docs/                   especificações das animações (GCL-4)
Institucional-Gottcured-Health-Tech.html   versão original compilada, usada como referência
```

## Ordem da página

1. Header (menu com âncoras)
2. Hero (`#inicio`)
3. Intro (`#empresa`)
4. Soluções sofisticadas (`#solucoes`)
5. Portfólio (`#produtos`)
6. WhatsApp: mock do celular (`#whatsapp`)
7. Ciência (`#pesquisa`)
8. Rodapé (`#contato`)
9. Botão flutuante do WhatsApp (fixo na tela)

## Como editar o conteúdo

- **Famílias de produtos:** edite `data/portfolio.json`. Cada família tem `id`, `name`, `fullName`, `area`, `description` e, opcionalmente, `image`. O campo `image` aponta para um arquivo em `public/imagens/`, por exemplo `"/imagens/portfolio-robotics.webp"`.
- **Imagens e vídeos:** coloque os arquivos em `public/imagens/` e referencie com o caminho começando em `/imagens/`.
- **Textos das seções:** edite diretamente o componente da seção, em `src/sections/`.

## Estilos

O visual foi trazido do HTML original, que foi gerado com Tailwind CSS. Por isso, as classes como `text-[52px]` e `font-bold` são usadas diretamente nos componentes, e as regras estão em `src/styles/site.css`.

- Não edite o `site.css` à mão. Ajustes de aparência devem ser feitos nas classes dos componentes ou em `base.css`.
- `base.css` contém as regras próprias do projeto, como o botão flutuante do WhatsApp.
- Organizar os estilos por componente é uma melhoria planejada, prevista no critério de "estilos organizados" da GCL-6.

## Status atual

**Pronto**

- Base React + Vite com TypeScript
- Cabeçalho com logo e menu
- Hero, Intro e seção de Soluções com títulos e vídeos de fundo
- Portfólio com os sete cards, lidos de `data/portfolio.json`
- Mock do celular da seção WhatsApp
- Seção Ciência e rodapé (sem os ícones)
- Botão flutuante do WhatsApp

**Pendente**

- Ícones de sinal, bateria e da barra de mensagens do mock, que usam símbolos de texto em vez dos ícones originais
- Ícones do rodapé (LinkedIn, Instagram, WhatsApp), que dependem da biblioteca `lucide-react`
- Número oficial do WhatsApp: está marcado com `TODO` em `WhatsAppButton.tsx` e `Footer.tsx`
- Links oficiais de LinkedIn e Instagram, que estão com `#`
- Decidir se o cabeçalho terá links de menu, já que o HTML mais recente não os tem
- Famílias BioMaterials, Nano e Regenera, que ainda não têm imagem
- Botões "Conhecer o produto", que hoje não levam a páginas de produto
- Testes de responsividade nas larguras de 360, 390, 768, 1024 e 1280 pixels
- Animações de entrada, transição e microinterações (GCL-4)
- Cena 3D com Three.js (GCL-3)

## Pontos a confirmar com a equipe

- O uso das fotos e dos vídeos extraídos do HTML original precisa ser confirmado antes de publicar.
- Mudanças em `data/portfolio.json` devem ser revisadas, porque a lista é a fonte oficial das famílias.

## Referências

- Especificações das animações: pasta `docs/`
- Versão original compilada: `Institucional-Gottcured-Health-Tech.html`, usada apenas como referência visual

---

## Para o desenvolvedor

Este repositório é destinado ao desenvolvimento e manutenção da landing page.

**Prioridade principal:**
- Trabalhar com as bibliotecas **Three.js** e **Anime.js**
- Melhorar a experiência visual e interativa do site
- Manter a identidade visual atual (limpa, moderna e sofisticada)
- Tornar o site totalmente responsivo (mobile, tablet e desktop)

### Objetivo

Tornar a landing page visualmente impactante e fluida, no mesmo nível de qualidade dos sites oficiais do Three.js e do Anime.js, sem perder a clareza e o foco em saúde e tecnologia.

### O que deve ser feito

1. Integrar **Three.js** (preferencialmente com React Three Fiber) para elementos 3D e cenas interativas.
2. Usar **Anime.js** para animações de interface, scroll e micro-interações.
3. **Adicionar animações de entrada** (entrada suave de textos, cards, seções e elementos ao entrar na viewport).
4. **Adicionar animações de transição de página** (transições suaves entre Home e páginas de produto / seções).
5. **Explorar e implementar microinterações de botão** (hover, press, focus e feedback visual elegante).
6. Atualizar a seção de **Portfólio / Soluções** com a lista oficial abaixo.
7. Organizar o código de forma limpa e manutenível.
8. Garantir responsividade completa.

---

## Animações de Entrada (obrigatório)

Implementar com **Anime.js**:

- Textos e títulos devem aparecer com fade + leve translateY (ou similar)
- Cards do portfólio devem entrar com stagger (um após o outro)
- Seções principais devem ter reveal suave ao scroll
- Respeitar `prefers-reduced-motion`
- Animações devem ser leves, elegantes e não atrapalhar a leitura

---

## Animações de Transição de Página (obrigatório)

Implementar com **Anime.js**:

- Transição suave ao navegar da Home para a página de detalhe de um produto
- Transição de volta (botão "Voltar") também animada
- Preferência por fade + leve movimento (translateY ou scale)
- Evitar flash branco ou conteúdo "pulando"
- Manter a header/navegação estável durante a transição
- Respeitar `prefers-reduced-motion`

---

## Microinterações de Botão (obrigatório)

Explorar e implementar microinterações elegantes nos botões principais usando **Anime.js** (ou CSS + Anime.js quando fizer sentido):

- Hover com escala sutil, mudança de cor ou elevação
- Efeito de press/active (feedback ao clicar)
- Focus visible acessível e bonito
- Botões principais: "Conhecer o produto", "Voltar", WhatsApp, CTAs de contato
- Microinterações devem ser rápidas (150–300ms) e sofisticadas
- Não exagerar (manter a identidade limpa da marca)

---

## Portfólio Oficial (Famílias de Produtos)

| Família | Área de atuação |
|---------|-----------------|
| **GC Intelligence** | Inteligência artificial e gestão em saúde |
| **GC Robotics** | Robótica médica e cirurgia assistida |
| **GC Prótese** | Próteses e substituição funcional |
| **GC Motion** | Mobilidade, biomimética e reabilitação |
| **GC BioMaterials** | Biomateriais e engenharia de tecidos |
| **GC Nano** | Nanotecnologia e nanorrobótica médica |
| **GC Regenera** | Regeneração de órgãos e tecidos |

> **Nota importante:**
> O arquivo `Institucional-Gottcured-Health-Tech.html` atual é um artefato compilado (bundle React + assets em base64).
> Para implementar animações e o novo portfólio de forma sustentável, o desenvolvedor deve migrar para um projeto React + Vite.
> Esta migração já foi iniciada na branch `feature/GCL-6-react-base`.

---

**Contato:** contato@gottcured.com