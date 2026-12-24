// Uma semana do método: três posts, cada um com um trabalho.
const TRABALHO = ['Para acharem você', 'Para confiarem em você', 'Para chamarem você'];
const DIAS = ['Segunda', 'Quarta', 'Sexta'];
const RAMOS = {
  Clínica: ['Três sinais de que não dá mais para adiar a consulta', 'Como é a primeira consulta aqui, do começo ao fim', 'O que perguntar antes de escolher onde se tratar'],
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
    const dia = document.createElement('i'); dia.textContent = DIAS[i];
    const caixa = document.createElement('div');
    const t = document.createElement('b'); t.textContent = texto;
    const s = document.createElement('span'); s.textContent = TRABALHO[i];
    caixa.append(t, s); li.append(dia, caixa);
    if (!primeira && !calmo) caixa.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: i * 70, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
    return li;
  }));
  const depois = posts.offsetHeight;
  if (!primeira && !calmo && antes !== depois) posts.animate([{ height: `${antes}px` }, { height: `${depois}px` }], { duration: 450, easing: 'cubic-bezier(.32,.72,0,1)' });
}
escolher(ramos.querySelector('button'));
new ResizeObserver(posicionar).observe(ramos);
document.fonts.ready.then(posicionar);

// A frase no meio da tela fica em destaque; a letra gigante troca com o texto ao lado.
const perto = (els, h) => els.reduce((m, el, i) => {
  const r = el.getBoundingClientRect(); const d = Math.abs(r.top + r.height / 2 - h * .5);
  return d < m[1] ? [i, d] : m;
}, [0, Infinity])[0];
const frases = [...document.querySelectorAll('.dores li')];
const textos = [...document.querySelectorAll('.ser article')];
const fita = document.querySelector('.letra-fita');
aoRolar((h) => {
  const f = perto(frases, h);
  frases.forEach((li, i) => li.classList.toggle('agora', i === f));
  fita.style.setProperty('--n', perto(textos, h));
});

document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = document.getElementById('arroba').value.trim().replace(/^@/, '');
  const texto = `Oi Karen, quero o Método SER.com na minha empresa.${nome ? ` Meu perfil é @${nome}.` : ''}`;
  window.open(`https://wa.me/5585998370928?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
});
