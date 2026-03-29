document.addEventListener('DOMContentLoaded', () => {

  // ── Carrinho ──────────────────────────────────────────────
  const cart = [];

  function formatPrice(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function getCartItem(id) {
    return cart.find(item => item.id === id);
  }

  function addToCart(id, name, price, emoji) {
    const existing = getCartItem(id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id, name, price, emoji, qty: 1 });
    }
    renderCart();
    openCart();
  }

  function removeFromCart(id) {
    const idx = cart.findIndex(item => item.id === id);
    if (idx !== -1) cart.splice(idx, 1);
    renderCart();
  }

  function updateQty(id, delta) {
    const item = getCartItem(id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else renderCart();
  }

  function getTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function renderCart() {
    const cartItemsEl  = document.getElementById('cart-items');
    const cartEmptyEl  = document.getElementById('cart-empty');
    const cartFooterEl = document.getElementById('cart-footer');
    const cartTotalEl  = document.getElementById('cart-total-value');
    const cartBadgeEl  = document.getElementById('cart-badge');
    const cartBtnEl    = document.getElementById('cart-btn');

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

    // Atualiza badge
    cartBadgeEl.textContent = totalQty;
    cartBadgeEl.classList.toggle('visible', totalQty > 0);
    cartBtnEl.setAttribute('aria-label',
      `Abrir carrinho (${totalQty} ${totalQty === 1 ? 'item' : 'itens'})`);

    if (cart.length === 0) {
      cartItemsEl.style.display  = 'none';
      cartFooterEl.style.display = 'none';
      cartEmptyEl.style.display  = 'flex';
      return;
    }

    cartItemsEl.style.display  = 'block';
    cartFooterEl.style.display = 'block';
    cartEmptyEl.style.display  = 'none';

    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-emoji" role="img" aria-label="${item.name}">${item.emoji}</div>
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-price">${formatPrice(item.price * item.qty)}</p>
        </div>
        <div class="cart-item-controls">
          <div class="qty-controls">
            <button class="qty-btn" aria-label="Diminuir quantidade"
                    data-id="${item.id}" data-delta="-1">−</button>
            <span class="qty-value" aria-label="Quantidade: ${item.qty}">${item.qty}</span>
            <button class="qty-btn" aria-label="Aumentar quantidade"
                    data-id="${item.id}" data-delta="1">+</button>
          </div>
          <button class="cart-item-remove"
                  data-id="${item.id}"
                  aria-label="Remover ${item.name}">Remover</button>
        </div>
      </div>
    `).join('');

    cartTotalEl.textContent = formatPrice(getTotal());

    // Eventos dos botões de quantidade e remoção
    cartItemsEl.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => updateQty(btn.dataset.id, parseInt(btn.dataset.delta)));
    });
    cartItemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => removeFromCart(btn.dataset.id));
    });

    // Link do WhatsApp com resumo do pedido
    const lines = cart.map(i => `${i.qty}x ${i.name} (${formatPrice(i.price)})`).join('%0A');
    const total = `%0A%0ATotal: ${formatPrice(getTotal())}`;
    document.getElementById('cart-whatsapp').href =
      `https://wa.me/5511999999999?text=Ol%C3%A1! Gostaria de fazer um pedido:%0A${lines}${total}`;
  }

  function openCart() {
    const panel = document.getElementById('cart-panel');
    const overlay = document.getElementById('cart-overlay');
    panel.classList.add('open');
    overlay.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    const panel = document.getElementById('cart-panel');
    const overlay = document.getElementById('cart-overlay');
    panel.classList.remove('open');
    overlay.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Abre e fecha o carrinho
  document.getElementById('cart-btn').addEventListener('click', openCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
  document.getElementById('cart-overlay').addEventListener('click', closeCart);

  // Fecha o carrinho com Esc
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeCart();
  });

  // Botões "Adicionar ao carrinho" dos cards
  document.querySelectorAll('.product-add').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      addToCart(
        card.dataset.id,
        card.dataset.name,
        parseFloat(card.dataset.price),
        card.dataset.emoji
      );
    });
  });

  // Render inicial (estado vazio)
  renderCart();

  // ── Cursor customizado (somente em dispositivos com mouse) ──
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');

  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    ring.style.left = e.clientX + 'px';
    ring.style.top = e.clientY + 'px';
  });

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1.8)';
      ring.style.transform = 'translate(-50%,-50%) scale(1.6)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      ring.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });

  // ── Nav: estilo ao rolar ──
  window.addEventListener('scroll', () => {
    document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 60);
  });

  // ── Menu hamburguer (mobile) ──
  const hamburger = document.getElementById('nav-hamburger');
  const navLinks = document.querySelector('.nav-links');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    hamburger.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Abrir menu');
    });
  });

  // ── Animações de entrada ao rolar ──
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // ── Filtro de produtos ──
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.product-card').forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
      });
    });
  });

  // ── Carrossel de depoimentos ──
  const testimonials = [
    {
      quote: '"O buquê chegou ainda mais lindo do que esperava. Minha namorada ficou emocionada — a embalagem, o aroma, tudo perfeito. Com certeza voltarei sempre."',
      author: '— Marcos Oliveira · São Paulo'
    },
    {
      quote: '"Encomendei para o casamento da minha irmã e superou todas as expectativas. Os arranjos eram de tirar o fôlego. Toda a família ficou encantada."',
      author: '— Ana Lima · Santo André'
    },
    {
      quote: '"Presente perfeito para o Dia das Mães. Minha mãe chorou de emoção quando viu o arranjo. A Flor & Encanto transformou um momento em memória eterna."',
      author: '— Juliana Castro · São Bernardo'
    }
  ];

  let currentT = 0;
  let autoPlay;

  function changeTestimonial(idx) {
    currentT = idx;
    const t = testimonials[idx];
    const wrap = document.getElementById('testimonial-text');
    wrap.style.opacity = '0';
    wrap.style.transition = 'opacity 0.3s';
    setTimeout(() => {
      wrap.innerHTML = `
        <blockquote class="testimonial-quote">${t.quote}</blockquote>
        <cite class="testimonial-author">${t.author}</cite>
      `;
      wrap.style.opacity = '1';
    }, 300);
    document.querySelectorAll('.t-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  function startAutoPlay() {
    clearInterval(autoPlay);
    autoPlay = setInterval(() => changeTestimonial((currentT + 1) % testimonials.length), 5000);
  }

  document.querySelectorAll('.t-dot').forEach((dot, i) => {
    dot.addEventListener('click', () => {
      changeTestimonial(i);
      startAutoPlay();
    });
  });

  startAutoPlay();

  // ── Ano dinâmico no footer ──
  document.getElementById('footer-year').textContent = new Date().getFullYear();

});
