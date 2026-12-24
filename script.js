// Uma semana do método: três posts, cada um com um trabalho.
const TRABALHO = ['Para acharem você', 'Para confiarem em você', 'Para chamarem você'];
const DIAS = ['Segunda', 'Quarta', 'Sexta'];
const RAMOS = {
  Nutrição: ['3 erros no café da manhã que dão fome antes do almoço', 'Como é a primeira consulta, do começo ao fim', 'O que perguntar antes de escolher quem cuida da sua alimentação'],
  Salão: ['O corte que mais pedem e para quem ele não combina', 'Um atendimento inteiro, sem cortes, com a conversa junto', 'Como escolher o horário para sair pronta para o evento'],
  Restaurante: ['O prato que quase saiu do cardápio e hoje é o mais pedido', 'Seis da manhã na cozinha, antes de abrir', 'Quanto pedir para quatro pessoas sem sobrar nem faltar'],
  Loja: ['O erro que faz a roupa boa parecer barata', 'Por que eu devolvi metade desta coleção ao fornecedor', 'Três looks com a mesma peça, em tamanhos diferentes'],
  Oficina: ['O barulho que você ignora e que sai caro depois', 'Mostrei a peça velha ao cliente antes de trocar', 'O que olhar no orçamento antes de aprovar'],
  Obra: ['Onde a reforma estoura o orçamento, quase sempre', 'O que tem dentro da parede antes do acabamento', 'O que eu preciso saber para passar um preço certo'],
};
const ramos = document.getElementById('ramos');
const posts = document.getElementById('posts');
const marca = document.createElement('i');
ramos.append(marca, ...Object.keys(RAMOS).map((r) => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = r;
  b.addEventListener('click', () => escolher(b));
  return b;
}));
let ativo;
function posicionar() {
  marca.style.cssText = `width:${ativo.offsetWidth}px;height:${ativo.offsetHeight}px;transform:translate(${ativo.offsetLeft}px,${ativo.offsetTop}px)`;
}
function escolher(b) {
  if (b === ativo) return;
  const primeira = !ativo;
  ativo = b;
  ramos.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
  posicionar();
  const antes = posts.offsetHeight;
  posts.replaceChildren(...RAMOS[b.textContent].map((texto, i) => {
    const li = document.createElement('li');
    const dia = document.createElement('span'); dia.textContent = DIAS[i];
    const t = document.createElement('b'); t.textContent = texto;
    const p = document.createElement('small'); p.textContent = TRABALHO[i];
    li.append(dia, t, p);
    if (!primeira && !calmo) li.animate([{ opacity: 0, transform: 'translateY(30px) rotate(1.5deg)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: i * 90, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
    return li;
  }));
  const depois = posts.offsetHeight;
  if (!primeira && !calmo && antes !== depois) posts.animate([{ height: `${antes}px` }, { height: `${depois}px` }], { duration: 450, easing: 'cubic-bezier(.32,.72,0,1)' });
}
escolher(ramos.querySelector('button'));
new ResizeObserver(posicionar).observe(ramos);
document.fonts.ready.then(posicionar);

// Um post se transforma conforme a pessoa rola: sem método, sincero, estratégico, rentável.
const cena = document.querySelector('.transforma-grade');
const passos = [...cena.querySelectorAll('.cena-passo')];
const palcoCel = cena.querySelector('.palco-celular');
// No celular, cada letra tem o seu telefone inteiro: ele chega como estava antes e se transforma na frente da pessoa.
passos.forEach((p, n) => {
  const c = document.createElement('div');
  c.className = 'cena-celular'; c.dataset.p = n; c.setAttribute('aria-hidden', 'true');
  c.append(palcoCel.querySelector('.celular').cloneNode(true));
  p.append(c);
  if (calmo) return;
  c.dataset.p = Math.max(n - 1, 0);
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { p.classList.add('chegou'); o.disconnect(); } }, { rootMargin: '99999px 0px -12% 0px' }).observe(p);
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { setTimeout(() => { c.dataset.p = n; }, 450); o.disconnect(); } }, { threshold: .55 }).observe(c);
});
if (!calmo) {
  aoRolar((h) => {
    const linha = h * (innerWidth > 900 ? .6 : .82);
    let n = 0;
    passos.forEach((p, i) => { if (p.getBoundingClientRect().top < linha) n = i; });
    if (palcoCel.dataset.p === String(n) && cena.dataset.vivo) return;
    cena.dataset.vivo = 1;
    palcoCel.dataset.p = n;
    passos.forEach((p, i) => p.classList.toggle('ativo', i === n));
  });
  // As camadas das bordas deslizam em sentidos opostos conforme a rolagem.
  const bordas = [...document.querySelectorAll('.borda')];
  aoRolar((h) => bordas.forEach((b) => {
    const r = b.getBoundingClientRect();
    if (r.bottom > 0 && r.top < h) b.style.setProperty('--x', ((r.top / h) * 2 - 1).toFixed(3));
  }));

  const capa = document.querySelector('.capa-m');
  aoRolar((h) => { if (scrollY < h * 1.3) capa.style.setProperty('--r', (scrollY / h).toFixed(3)); });
}

document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = document.getElementById('arroba').value.trim().replace(/^@/, '');
  const texto = `Oi Karen, quero o Método SER.com na minha empresa.${nome ? ` Meu perfil é @${nome}.` : ''}`;
  window.open(`https://wa.me/5585998370928?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
});
