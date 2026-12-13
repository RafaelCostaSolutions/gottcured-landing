# Animações de Entrada — GottCured

## Objetivo

Adicionar animações de entrada elegantes e leves em toda a landing page usando **Anime.js**.

## Requisitos

- Elementos devem animar ao entrar na viewport (scroll)
- Animações suaves (fade + translateY ou scale leve)
- Cards do portfólio com **stagger** (efeito cascata)
- Títulos e textos principais com entrada refinada
- Respeitar `prefers-reduced-motion`
- Performance boa (não travar o scroll)

## Elementos que devem ter animação de entrada

1. Hero (título principal + subtítulo)
2. Seção "Sobre a GottCured"
3. Cards da seção de Portfólio / Soluções (com stagger)
4. Títulos de seções
5. Mockup do WhatsApp
6. Seção de Ciência / Pesquisa
7. Footer (mais sutil)

## Exemplo de implementação (Anime.js)

```js
import anime from 'animejs';

// Exemplo com Intersection Observer
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      anime({
        targets: entry.target,
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        easing: 'easeOutCubic',
        delay: entry.target.dataset.delay || 0
      });
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

// Aplicar em todos os elementos com a classe .animate-in
document.querySelectorAll('.animate-in').forEach((el) => {
  el.style.opacity = '0';
  observer.observe(el);
});
```

### Stagger nos cards do portfólio

```js
anime({
  targets: '.portfolio-card',
  opacity: [0, 1],
  translateY: [40, 0],
  delay: anime.stagger(120),
  duration: 700,
  easing: 'easeOutCubic'
});
```

## Boas práticas

- Duração entre 600ms e 900ms
- Easing preferencial: `easeOutCubic` ou `easeOutExpo`
- Delay pequeno entre elementos (80~150ms no stagger)
- Não animar elementos que já estão na tela no carregamento inicial de forma exagerada
- Sempre ter fallback para usuários com `prefers-reduced-motion: reduce`

## Preferência de reduced motion

```js
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  // Não animar ou fazer apenas fade simples
}
```
