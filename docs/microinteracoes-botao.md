# Microinterações de Botão — GottCured

## Objetivo

Explorar e implementar microinterações elegantes e sofisticadas nos botões da landing page, usando **Anime.js** (combinado com CSS quando fizer sentido).

As microinterações devem reforçar a percepção de qualidade e modernidade da marca, sem exageros.

## Botões prioritários

1. **Conhecer o produto** (cards do portfólio)
2. **Voltar** (páginas de detalhe)
3. **Botão flutuante do WhatsApp**
4. CTAs de contato (email / WhatsApp no footer e sidebar)
5. Botões de navegação (menu desktop e mobile)

## Microinterações recomendadas

### 1. Hover
- Leve aumento de escala (`scale: 1.03` ~ `1.05`)
- Elevação sutil (shadow mais forte)
- Mudança suave de cor de fundo ou texto
- Duração: 200–250ms
- Easing: `easeOutCubic`

### 2. Active / Press
- Escala ligeiramente menor (`scale: 0.97` ~ `0.98`)
- Feedback imediato ao clicar
- Duração curta: 100–150ms

### 3. Focus (acessibilidade)
- Outline elegante com a cor de destaque da marca (`#0F3D3E`)
- Não remover o focus ring — apenas estilizá-lo

### 4. Loading / Success (futuro)
- Preparar estrutura para estados de loading (ex: ao clicar em WhatsApp ou enviar formulário)

## Exemplo com Anime.js

```js
import anime from 'animejs';

// Hover
button.addEventListener('mouseenter', () => {
  anime({
    targets: button,
    scale: 1.04,
    duration: 220,
    easing: 'easeOutCubic'
  });
});

button.addEventListener('mouseleave', () => {
  anime({
    targets: button,
    scale: 1,
    duration: 220,
    easing: 'easeOutCubic'
  });
});

// Press
button.addEventListener('mousedown', () => {
  anime({
    targets: button,
    scale: 0.97,
    duration: 100,
    easing: 'easeOutCubic'
  });
});

button.addEventListener('mouseup', () => {
  anime({
    targets: button,
    scale: 1.04,
    duration: 150,
    easing: 'easeOutCubic'
  });
});
```

## Alternativa mais performática (recomendada na maioria dos casos)

Muitas microinterações de botão ficam melhores e mais leves apenas com **CSS transitions**:

```css
.btn {
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1),
              box-shadow 0.2s ease,
              background-color 0.2s ease;
}

.btn:hover {
  transform: scale(1.04);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
}

.btn:active {
  transform: scale(0.97);
}
```

Use Anime.js principalmente quando precisar de sequências mais complexas ou coordenação com outras animações da página.

## Princípios de design

- Rápido e sutil > lento e exagerado
- Manter a identidade limpa e premium da GottCured
- Priorizar feedback claro e acessível
- Sempre testar em mobile (hover não existe da mesma forma)
- Respeitar `prefers-reduced-motion`

## Resultado esperado

Os botões devem “responder” de forma viva e refinada ao usuário, transmitindo qualidade tecnológica sem poluir a interface.
