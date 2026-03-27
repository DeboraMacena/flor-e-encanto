// ── CURSOR CUSTOMIZADO ──
document.body.classList.add('custom-cursor');

const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

function updateCursor() {
  cursor.style.left = `${mouseX}px`;
  cursor.style.top  = `${mouseY}px`;
  ringX += (mouseX - ringX) * 0.2;
  ringY += (mouseY - ringY) * 0.2;
  ring.style.left = `${ringX}px`;
  ring.style.top  = `${ringY}px`;
  requestAnimationFrame(updateCursor);
}

document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
updateCursor();

document.querySelectorAll('button, a, .prod-card, .cat-pill').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '18px'; cursor.style.height = '18px';
    ring.style.width   = '52px'; ring.style.height   = '52px';
    ring.style.opacity = '.25';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '10px'; cursor.style.height = '10px';
    ring.style.width   = '36px'; ring.style.height   = '36px';
    ring.style.opacity = '.5';
  });
});

// ── TOAST ──
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ── DELEGAÇÃO DE CLIQUES: data-toast e data-scroll-to num único handler ──
document.addEventListener('click', e => {
  const toastEl = e.target.closest('[data-toast]');
  if (toastEl) { showToast(toastEl.dataset.toast); return; }

  const scrollEl = e.target.closest('[data-scroll-to]');
  if (scrollEl) {
    e.preventDefault();
    document.getElementById(scrollEl.dataset.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
  }
});

// ── HAMBURGER / NAV MOBILE ──
const navbar    = document.getElementById('navbar');
const navBurger = document.getElementById('navBurger');

navBurger?.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('open');
  navBurger.setAttribute('aria-expanded', String(isOpen));
  navBurger.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});

// Fecha ao clicar em um link do menu
document.querySelector('.nav-links')?.addEventListener('click', e => {
  if (e.target.closest('a')) closeNav();
});

// Fecha ao clicar fora
document.addEventListener('click', e => {
  if (navbar.classList.contains('open') && !navbar.contains(e.target)) closeNav();
});

function closeNav() {
  navbar.classList.remove('open');
  navBurger?.setAttribute('aria-expanded', 'false');
  navBurger?.setAttribute('aria-label', 'Abrir menu');
}

// ── NAV STICKY ──
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', scrollY > 40);
});

// ── SCROLL REVEAL ──
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ── FILTRO DE CATEGORIAS (com fade) ──
document.querySelector('.cats-row')?.addEventListener('click', e => {
  const btn = e.target.closest('.cat-pill');
  if (!btn) return;

  document.querySelectorAll('.cat-pill').forEach(c => {
    c.classList.remove('active');
    c.setAttribute('aria-pressed', 'false');
  });
  btn.classList.add('active');
  btn.setAttribute('aria-pressed', 'true');

  const cat = btn.dataset.cat;

  document.querySelectorAll('.prod-card').forEach(card => {
    const match = cat === 'todos' || card.dataset.category === cat;
    if (match) {
      showCard(card);
    } else {
      hideCard(card);
    }
  });
});

function showCard(card) {
  card.style.display = '';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    card.style.opacity   = '1';
    card.style.transform = '';
  }));
}

function hideCard(card) {
  card.style.opacity   = '0';
  card.style.transform = 'scale(0.95)';
  setTimeout(() => { card.style.display = 'none'; }, 300);
}

// ── MODAL ──
function openModal({ name, emoji, desc, price, tag }) {
  const modal = document.getElementById('modal');
  document.getElementById('modal-emoji').textContent = emoji;
  document.getElementById('modal-title').textContent = name;
  document.getElementById('modal-desc').textContent  = desc;
  document.getElementById('modal-price').textContent = price;
  document.getElementById('modal-tag').textContent   = tag;
  document.getElementById('modal-btn').onclick = () => {
    showToast(`✅ ${name} adicionado!`);
    closeModal();
  };
  modal.classList.add('open');
  document.querySelector('.modal-close-btn').focus();
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
}

document.addEventListener('click', e => {
  const btn = e.target.closest('.prod-overlay-btn[data-modal-name]');
  if (!btn) return;
  openModal({
    name:  btn.dataset.modalName,
    emoji: btn.dataset.modalEmoji,
    desc:  btn.dataset.modalDesc,
    price: btn.dataset.modalPrice,
    tag:   btn.dataset.modalTag,
  });
});

document.getElementById('modal')?.addEventListener('click', e => {
  if (e.target.id === 'modal') closeModal();
});

document.querySelector('.modal-close-btn')?.addEventListener('click', closeModal);

window.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeNav(); }
});

// ── FORMULÁRIO DE CONTATO ──
document.getElementById('contact-form')?.addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm(e.target)) return;
  showToast('✅ Mensagem enviada! Retornaremos em breve.');
  e.target.reset();
  e.target.querySelectorAll('.form-row').forEach(row => row.classList.remove('has-error'));
});

function validateForm(form) {
  let valid = true;
  let firstError = null;

  // Campos obrigatórios
  form.querySelectorAll('[required]').forEach(field => {
    const row   = field.closest('.form-row');
    const errEl = row.querySelector('.form-error');
    if (!field.value.trim()) {
      row.classList.add('has-error');
      if (errEl) errEl.textContent = 'Este campo é obrigatório.';
      if (!firstError) firstError = field;
      valid = false;
    } else {
      row.classList.remove('has-error');
      if (errEl) errEl.textContent = '';
    }
  });

  // Validação de formato: e-mail ou telefone
  const contactField = form.querySelector('#cf-contact');
  if (contactField?.value.trim()) {
    const val     = contactField.value.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    const isPhone = /^[\d\s()\-+]{8,}$/.test(val);
    if (!isEmail && !isPhone) {
      const row   = contactField.closest('.form-row');
      const errEl = row.querySelector('.form-error');
      row.classList.add('has-error');
      if (errEl) errEl.textContent = 'Informe um e-mail ou telefone válido.';
      if (!firstError) firstError = contactField;
      valid = false;
    }
  }

  firstError?.focus();
  return valid;
}
