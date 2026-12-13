# GottCured Landing Page

Landing page institucional da **GottCured Health Tech**.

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
5. Atualizar a seção de **Portfólio / Soluções** com a lista oficial abaixo.
6. Organizar o código de forma limpa e manutenível.
7. Garantir responsividade completa.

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

- Transição suave ao navegar da Home para a página de detalhe de um produto (ex: GC Robotics, GC Intelligence, etc.)
- Transição de volta (botão "Voltar") também animada
- Preferência por fade + leve movimento (translateY ou scale) em vez de slides pesados
- Evitar flash branco ou conteúdo “pulando”
- Manter a header/navegação estável durante a transição
- Respeitar `prefers-reduced-motion`

Sugestão de abordagem:
- Controlar a troca de view com estado React + Anime.js (timeline de saída → troca de conteúdo → timeline de entrada)
- Ou usar uma biblioteca de page transitions leve em cima do Anime.js

---

## Portfólio Oficial (Famílias de Produtos)

| Família          | Área de atuação                              |
|------------------|----------------------------------------------|
| **GC Intelligence** | Inteligência artificial e gestão em saúde |
| **GC Robotics**     | Robótica médica e cirurgia assistida      |
| **GC Prótese**      | Próteses e substituição funcional         |
| **GC Motion**       | Mobilidade, biomimética e reabilitação    |
| **GC BioMaterials** | Biomateriais e engenharia de tecidos      |
| **GC Nano**         | Nanotecnologia e nanorrobótica médica     |
| **GC Regenera**     | Regeneração de órgãos e tecidos           |

> **Nota importante:**  
> O arquivo `Institucional-Gottcured-Health-Tech.html` atual é um artefato compilado (bundle React + assets em base64).  
> Para implementar animações e o novo portfólio de forma sustentável, o desenvolvedor deve migrar para um projeto React + Vite.

---

**Contato:** contato@gottcured.com
