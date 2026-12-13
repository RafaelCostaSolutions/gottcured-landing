# Animações de Transição de Página — GottCured

## Objetivo

Criar transições suaves e elegantes entre as “páginas” da landing (Home ↔ Detalhe de produto) usando **Anime.js**.

Como a landing atual funciona com troca de estado (não tem rotas reais), as transições devem acontecer na mudança de view controlada pelo React.

## Cenários que precisam de transição

1. **Home → Página de produto**  
   Quando o usuário clica em “Conhecer o produto” em qualquer card do portfólio.

2. **Página de produto → Home**  
   Quando o usuário clica no botão “Voltar”.

3. (Opcional) Transições entre seções internas da Home, se houver navegação por âncora mais elaborada.

## Requisitos de qualidade

- Transição rápida e suave (ideal entre 400ms e 700ms)
- Sem flash branco ou conteúdo “pulando”
- Header/navegação deve permanecer estável
- Conteúdo antigo sai → conteúdo novo entra
- Respeitar `prefers-reduced-motion`
- Não bloquear interação do usuário por muito tempo

## Abordagem recomendada (React + Anime.js)

### Fluxo básico

1. Usuário clica no card
2. Anima a saída do conteúdo atual (fade out + leve translateY)
3. Troca o estado (muda a view)
4. Anima a entrada do novo conteúdo (fade in + translateY)

### Exemplo de lógica

```js
import anime from 'animejs';

async function transitionToProduct(productId) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    // troca direta sem animação
    setCurrentView(productId);
    return;
  }

  // 1. Saída
  await anime({
    targets: '.page-content',
    opacity: [1, 0],
    translateY: [0, -20],
    duration: 350,
    easing: 'easeInCubic'
  }).finished;

  // 2. Troca de conteúdo
  setCurrentView(productId);
  window.scrollTo(0, 0);

  // 3. Entrada
  anime({
    targets: '.page-content',
    opacity: [0, 1],
    translateY: [30, 0],
    duration: 500,
    easing: 'easeOutCubic'
  });
}
```

## Estilo visual sugerido

- **Saída**: opacity 1 → 0 + translateY leve para cima
- **Entrada**: opacity 0 → 1 + translateY de baixo para cima
- Easing: `easeInCubic` na saída e `easeOutCubic` na entrada
- Evitar slides laterais pesados (não combina com a identidade limpa da GottCured)

## Boas práticas

- Sempre testar com `prefers-reduced-motion: reduce`
- Não animar a header junto com o conteúdo
- Manter o botão de WhatsApp fixo (não deve sumir durante a transição)
- Garantir que o foco de acessibilidade seja movido corretamente após a transição
- Evitar múltiplas transições simultâneas

## Resultado esperado

A navegação entre Home e produtos deve parecer fluida e premium, no mesmo nível de qualidade dos sites de referência de Three.js e Anime.js.
