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
4. Atualizar a seção de **Portfólio / Soluções** com a lista oficial abaixo.
5. Organizar o código de forma limpa e manutenível.
6. Garantir responsividade completa.

---

## Animações de Entrada (obrigatório)

Implementar com **Anime.js**:

- Textos e títulos devem aparecer com fade + leve translateY (ou similar)
- Cards do portfólio devem entrar com stagger (um após o outro)
- Seções principais devem ter reveal suave ao scroll
- Respeitar `prefers-reduced-motion` (desativar ou simplificar animações quando o usuário preferir menos movimento)
- Animações devem ser leves, elegantes e não atrapalhar a leitura

Sugestão de abordagem:
- Usar Intersection Observer + Anime.js
- Ou timeline do Anime.js controlada por scroll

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
> Para atualizar o portfólio e adicionar animações de forma sustentável, o desenvolvedor deve migrar para um projeto React + Vite e usar a lista acima como fonte da verdade.

---

**Contato:** contato@gottcured.com
