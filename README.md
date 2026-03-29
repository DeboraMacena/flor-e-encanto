# 🌹 Flor & Encanto — Floricultura Artesanal

Landing page para floricultura artesanal com catálogo de produtos e carrinho de compras funcional.

## Demonstração

![Preview do projeto](https://raw.githubusercontent.com/DeboraMacena/floricultura/main/preview.png)

## Funcionalidades

- **Catálogo de produtos** com filtro por categoria (Buquês, Arranjos, Plantas)
- **Carrinho de compras** lateral com controle de quantidade e remoção de itens
- **Finalização via WhatsApp** com resumo automático do pedido
- **Menu responsivo** com hamburguer para mobile
- **Animações de entrada** ao rolar a página
- **Cursor customizado** para desktop
- **Seção de depoimentos** com carrossel automático
- **Marquee** animado com diferenciais da loja

## Tecnologias

| Tecnologia | Uso |
|---|---|
| HTML5 semântico | Estrutura (`header`, `main`, `section`, `article`, `ol`, `blockquote`) |
| CSS3 | Estilização, Grid, Flexbox, animações, variáveis CSS |
| JavaScript (ES6+) | Carrinho, filtros, depoimentos, cursor, menu mobile |
| Google Fonts | Cormorant Garamond + Jost |

## Estrutura

```
floricultura/
├── floricultura.html   # Estrutura e conteúdo
├── style.css           # Estilos e responsividade
└── script.js           # Interatividade e lógica do carrinho
```

## Como usar

1. Clone o repositório:
   ```bash
   git clone https://github.com/DeboraMacena/floricultura.git
   ```
2. Abra `floricultura.html` no navegador — não requer servidor ou dependências.

## Acessibilidade

- `aria-label` e `role="img"` nos elementos interativos e emojis
- `aria-live="polite"` no carrossel de depoimentos
- `aria-hidden="true"` em elementos puramente decorativos
- Suporte a `prefers-reduced-motion`
- Navegação por teclado (menu, carrinho fecha com `Esc`)
- Cursor nativo restaurado em dispositivos touch

## Personalização

Para adaptar o projeto à sua loja, edite as variáveis de cor em `style.css`:

```css
:root {
  --cream:      #FAF5F0;
  --rose:       #C5404A;
  --rose-light: #E07878;
  --bark:       #2C1A1A;
}
```

E atualize o número do WhatsApp em `script.js` e `floricultura.html`:

```js
// script.js — linha do link de finalização
`https://wa.me/SEU_NUMERO?text=...`
```

---

Desenvolvido por [Debora Macena](https://github.com/DeboraMacena)
