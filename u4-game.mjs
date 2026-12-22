// Each photo represents a unique combination of three independent features.
// A fourth clue is useful but deliberately redundant. No guess can win on luck.
const questions = [
  ['¿Tienes un perro?', 'Do you have a dog?', 'No, tengo un gato.', 'Sí, tengo un perro.'],
  ['¿Es blanca tu mascota?', 'Is your pet white?', 'No, es negra.', 'Sí, es blanca.'],
  ['¿Tienes una hermana?', 'Do you have a sister?', 'No, tengo un hermano.', 'Sí, tengo una hermana.'],
  ['¿Quién cuida a tu mascota?', 'Who looks after your pet?', 'Mi abuela cuida a mi mascota.', 'Yo cuido a mi mascota.']
];
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
let level=1;
function start(round) {
  const size=4+level*2;
  const values = shuffle([0,1,2,3,4,5,6,7]).slice(0,size);
  const carers = shuffle([0,1,0,1,0,1,0,1].slice(0,size));
  const cards = values.map((n,i) => [n & 1, n >> 1 & 1, n >> 2 & 1, carers[i]]);
  return {round, cards, target:Math.floor(Math.random()*size), asked:[], pick:-1, notice:'', solved:false};
}
let s = start(1);
export const gameDone = () => s.solved || s.round > 1;
const mismatch = card => s.asked.find(i => card[i] !== s.cards[s.target][i]);
const remaining = () => s.cards.filter(card => mismatch(card) === undefined).length;

export function gameAction(key) {
  if(key.startsWith("level")){level=Number(key.at(-1));s=start(1);return}
  if (s.solved) {
    if (key === 'next') s = start(s.round+1);
    return;
  }
  if (/^q[0-3]$/.test(key)) {
    const i = Number(key[1]);
    if (s.asked.includes(i)) return;
    s.asked.push(i);
    s.notice = 'answer';
  } else if (/^p[0-7]$/.test(key)) {
    s.pick = Number(key[1]);
    s.notice = 'pick';
  } else if (key === 'check') {
    if (!s.asked.length) s.notice = 'ask';
    else if (s.pick < 0) s.notice = 'choose';
    else if (mismatch(s.cards[s.pick]) !== undefined) s.notice = 'conflict';
    else if (remaining() > 1) s.notice = 'more';
    else s.solved = true;
  }
}

// The shapes convey the clues; matching text is always available below the illustration.
function portrait([dog,white], i) {
  const ink = '#182f42', fur = white ? '#fffdf1' : '#293949', eye = white ? ink : '#ffebae';
  const bg = ['#ffc285','#89d6c6','#c4bef8','#acd6f4','#f2a9ae','#e6ce8f','#badf9c','#facdb5'][i];
  return `<svg viewBox="0 0 174 95" aria-hidden="true" focusable="false">
    <rect width="174" height="95" fill="${bg}"/>
    <circle cx="87" cy="69" r="60" fill="#ffffff" opacity=".36"/>
    <path d="M23 15l3 9 8 3-8 3-3 9-3-9-8-3 8-3zM145 48l3 8 7 3-7 3-3 8-3-8-7-3 7-3z" fill="#fff9db"/>
    <g stroke="${ink}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
      <path d="M54 102Q56 68 87 68T120 102Z" fill="${fur}"/>
      <path d="M63 77Q87 87 111 77L109 87Q87 95 65 87Z" fill="#cb4e38"/>
      <circle cx="87" cy="91" r="5" fill="#ffd556"/>
      ${dog ? `<path fill="${fur}" d="M50 54Q48 15 87 14Q126 15 124 54Q127 81 87 82Q47 81 50 54Z"/>
      <path fill="${white ? '#e5e3d6' : ink}" d="M63 20C40 14 29 56 39 61Q54 66 63 20ZM111 20C134 14 145 56 135 61Q120 66 111 20Z"/>
      <path fill="#f5898b" d="M81 63V73A6 6 0 0 0 93 73V63Z"/>`
      : `<path fill="${fur}" d="M51 47L53 8L75 24Q87 21 99 24L121 8L123 47Q131 82 87 82Q43 82 51 47Z"/>
      <path fill="#f5898b" stroke="none" d="M58 19L69 28L57 34ZM116 19L105 28L117 34Z"/>`}
      <g fill="${eye}" stroke="none"><ellipse cx="70" cy="46" rx="4" ry="5"/><ellipse cx="104" cy="46" rx="4" ry="5"/></g>
      <path d="M75 64Q81 71 87 62Q93 71 99 64" stroke="${eye}" fill="none"/>
      <path d="M81 56Q87 54 93 56L87 62Z" fill="${dog ? eye : '#f09197'}" stroke="${eye}"/>
      ${dog ? '' : `<path d="M60 58L39 54M61 63L41 68M114 58L135 54M113 63L133 68" stroke="${white ? ink : '#996531'}"/>`}
    </g></svg>`;
}
const letter = i => 'ABCDEFGH'[i];
const answer = i => `<span lang="es">${questions[i][2+s.cards[s.target][i]]}</span>`;
function feedback(L) {
  if (s.solved) return `<strong>${L('Photo '+letter(s.pick)+' recovered!','¡Foto '+letter(s.pick)+' recuperada!')}</strong> ${L('Tell a partner about the pet and who looks after it. Can they find your photo?', 'Describe la mascota y di quién la cuida. ¿Puede tu pareja encontrar la foto?')}`;
  switch (s.notice) {
    case 'answer': return answer(s.asked.at(-1));
    case 'pick': return L('Your choice is '+letter(s.pick)+'. Check the clues.', 'Has elegido la foto '+letter(s.pick)+'. Comprueba las pistas.');
    case 'ask': return L('Ask a question to get your first clue.', 'Haz una pregunta para conseguir la primera pista.');
    case 'choose': return L('Choose a photo first.', 'Elige una foto primero.');
    case 'conflict': {
      const i = mismatch(s.cards[s.pick]);
      return L('Check '+['the animal','the colour','the sibling','the carer'][i]+' in photo '+letter(s.pick)+'. The reply was', 'Revisa '+['el animal','el color','el hermano o la hermana','quién cuida a la mascota'][i]+' en la foto '+letter(s.pick)+'. La respuesta fue')+' '+answer(i);
    }
    case 'more': return L(remaining()+' photos still fit. Ask about a difference between them.', 'Todavía encajan '+remaining()+' fotos. Pregunta por una diferencia entre ellas.');
    default: return L('Try to solve it in three questions. You can use all four.', 'Intenta resolverlo con tres preguntas. Puedes usar las cuatro.');
  }
}
export function game({L,mode}) {
  const btn = (key,body,attrs='') => `<button type="button" data-four="game:${key}" ${attrs}>${body}</button>`;
  return `<section class="g4">
    <div class="g4-head"><h2 lang="es">La foto sin nombre</h2><b>${L('Round','Ronda')} ${s.round}</b></div>
    <div class="a4-row">${[0,1,2].map(i=>btn('level'+i,L('Level ','Nivel ')+(i+1)+' · '+(4+i*2),'aria-pressed="'+(i===level)+'"')).join('')}</div><p>${L('A classmate has lost a pet photo. Ask them questions, then choose the only photo that matches every reply. Each family here has one pet and each speaker has one sibling.', 'Alguien de tu clase ha perdido una foto de su mascota. Haz preguntas y elige la única foto que encaja con todas las respuestas. Aquí cada familia tiene una mascota y cada persona que responde tiene un hermano o una hermana.')}</p>
    <div class="g4-layout">
      <div class="g4-talk">
      ${questions.map(([es],i) => {
        const used = s.asked.includes(i);
        return btn('q'+i,`<span lang="es">${es}</span>${used ? '<strong>↳ '+answer(i)+'</strong>' : ''}`,used || s.solved ? 'disabled' : '');
      }).join('')}
      ${mode==='es'?'':`<details><summary lang="en">English help</summary>${questions.map(([es,en])=>`<p><span lang="es">${es}</span> <span lang="en">${en}</span></p>`).join('')}<p lang="en">mascota = pet · perro = dog · gato = cat · blanco/blanca = white · negro/negra = black · abuela = grandmother · yo = I · hermano = brother · hermana = sister · cuido = I look after</p></details>`}
      </div>
      <div class="g4-sheet">
        ${s.cards.map((card,i) => btn('p'+i,`${portrait(card,i)}
          <span lang="es"><b>${letter(i)}</b> ${card[0]?'Perro':'Gato'} ${card[1]?'blanco':'negro'}<br>
          ${card[2]?'Una hermana':'Un hermano'}<br>
          ${card[3]?'Yo cuido a mi mascota.':'Mi abuela cuida a mi mascota.'}</span>`,`aria-pressed="${s.pick===i}" ${s.solved?'disabled':''}`)).join('')}
      </div>
    </div>
    <div class="g4-end">
      <div role="status"><b>${s.asked.length}/4</b> · ${feedback(L)}</div>
      ${s.solved ? btn('next',L('New round','Otra ronda'),'class="primary"') : btn('check',L('Return photo','Devolver foto')+(s.pick>=0?' '+letter(s.pick):''),'class="primary"')}
    </div>
  </section>`;
}
