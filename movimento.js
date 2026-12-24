// Movimento compartilhado. Sem este arquivo a página continua completa, só fica parada.
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const raiz = document.documentElement;

if (!calmo) {
  // Títulos sobem de trás de uma máscara; linhas das listas se desenham. Uma vez só.
  document.querySelectorAll('main h2, .slogan').forEach((h) => {
    const s = document.createElement('span');
    s.className = 'mascara';
    s.append(...h.childNodes);
    h.append(s);
    h.classList.add('surge');
  });
  document.querySelectorAll('.linhas, .vem').forEach((l) => [...l.children].forEach((c, i) => c.style.setProperty('--i', i)));
  const ver = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('visto'); ver.unobserve(e.target); }
  }), { rootMargin: '99999px 0px -10% 0px' });
  document.querySelectorAll('.surge, .linhas, .vem').forEach((el) => ver.observe(el));
  raiz.classList.add('movimento');
}

// Tudo o que acompanha a rolagem passa por aqui, no máximo uma vez por quadro.
const tarefas = [];
let marcado = false;
function rolar() { marcado = false; tarefas.forEach((t) => t(innerHeight)); }
function pedir() { if (!marcado) { marcado = true; requestAnimationFrame(rolar); } }
function aoRolar(t) { tarefas.push(t); pedir(); }
addEventListener('scroll', pedir, { passive: true });
addEventListener('resize', pedir);
const limite = (n) => Math.min(1, Math.max(0, n));

// No fim da página nada pode continuar escondido.
aoRolar((h) => { if (scrollY + h > raiz.scrollHeight - 40) document.querySelectorAll('.surge, .linhas, .vem').forEach((el) => el.classList.add('visto')); });

const topo = document.querySelector('.topo');
if (topo) aoRolar(() => topo.classList.toggle('rolou', scrollY > 8));
