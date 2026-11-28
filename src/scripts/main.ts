/* Interações leves: cabeçalho, menu móvel, revelação na rolagem, vídeo e parallax do hero e seção ativa. */

import { initHeroVideo } from './hero-video';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Cabeçalho com fundo ao rolar ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => {
  if (!header) return;
  header.toggleAttribute('data-scrolled', window.scrollY > 24);
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Menu móvel ---------- */
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
const label = document.querySelector<HTMLElement>('[data-menu-label]');

function setMenu(open: boolean, focusToggle = false) {
  if (!toggle || !menu) return;
  toggle.setAttribute('aria-expanded', String(open));
  menu.toggleAttribute('data-open', open);
  if (label) label.textContent = open ? 'Fechar menu' : 'Abrir menu';
  if (open) menu.querySelector<HTMLAnchorElement>('a')?.focus();
  else if (focusToggle) toggle.focus();
}

toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu?.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') setMenu(false, true);
});
document.addEventListener('click', (e) => {
  if (toggle?.getAttribute('aria-expanded') !== 'true') return;
  const t = e.target as Node;
  if (!menu?.contains(t) && !toggle.contains(t)) setMenu(false);
});
window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => {
  if (e.matches) setMenu(false);
});

/* ---------- Revelação na rolagem ---------- */
const revealables = document.querySelectorAll<HTMLElement>('[data-reveal]');
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  revealables.forEach((el) => io.observe(el));
} else {
  revealables.forEach((el) => el.classList.add('is-visible'));
}

/* ---------- Vídeo de abertura do hero (o script inline do Hero decide se ele roda) ---------- */
const heroStage = document.querySelector<HTMLElement>('.hero__stage');
const heroVideo = document.querySelector<HTMLElement>('[data-hero-video]');
if (heroStage && heroVideo && document.documentElement.classList.contains('hero-video')) {
  initHeroVideo(heroStage, heroVideo);
}

/* ---------- Parallax suave do hero (apenas ponteiro fino e sem movimento reduzido) ---------- */
const hero = document.querySelector<HTMLElement>('[data-parallax]');
const stage = document.querySelector<HTMLElement>('.hero__stage');
if (stage && hero && window.matchMedia('(pointer: fine)').matches && !reduceMotion.matches) {
  let raf = 0;
  hero.addEventListener('pointermove', (e) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const r = hero.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      stage.style.setProperty('--px', x.toFixed(3));
      stage.style.setProperty('--py', y.toFixed(3));
    });
  });
  hero.addEventListener('pointerleave', () => {
    stage.style.setProperty('--px', '0');
    stage.style.setProperty('--py', '0');
  });
}

/* ---------- Link ativo na navegação ---------- */
const links = new Map<string, HTMLAnchorElement>();
document.querySelectorAll<HTMLAnchorElement>('.site-nav__link').forEach((a) => {
  links.set(a.hash.slice(1), a);
});
if ('IntersectionObserver' in window && links.size) {
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const link = links.get(entry.target.id);
        if (!link) continue;
        if (entry.isIntersecting) {
          links.forEach((l) => l.removeAttribute('aria-current'));
          link.setAttribute('aria-current', 'true');
        }
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  links.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) spy.observe(section);
  });
}

/* ---------- Copiar endereço ---------- */
function legacyCopy(text: string): boolean {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* cai no método alternativo */
  }
  return legacyCopy(text);
}

document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  btn.hidden = false;
  const label = btn.querySelector<HTMLElement>('[data-copy-label]');
  const status = btn.parentElement?.querySelector<HTMLElement>('[data-copy-status]');
  let timer = 0;
  btn.addEventListener('click', async () => {
    const ok = await copyText(btn.dataset.copy ?? '');
    btn.toggleAttribute('data-copied', ok);
    if (label) label.textContent = ok ? 'Endereço copiado' : 'Não foi possível copiar';
    if (status) status.textContent = ok ? 'Endereço copiado para a área de transferência.' : 'Não foi possível copiar o endereço.';
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      btn.removeAttribute('data-copied');
      if (label) label.textContent = 'Copiar endereço';
      if (status) status.textContent = '';
    }, 2600);
  });
});
