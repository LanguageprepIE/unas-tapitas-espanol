// A photographer identifies a missing portrait. Only fictional details, kept in memory.
const prompts=[
 ['¿Cuántas personas hay en tu familia?', 'How many people are in your family?'],
 ['¿Tienes hermanos?', 'Do you have any brothers or sisters?'],
 ['¿Cómo es tu familia?', 'What is your family like?'],
 ['¿Tienes mascotas?', 'Do you have any pets?'],
 ['¿Cómo se llama tu mascota?', 'What’s your pet called?']
];
const portraits=[
 ['Somos cuatro.', 'Tengo una hermana.', 'Mi familia es divertida.', 'Tengo un perro blanco.', 'Cuatro','Una hermana','Divertida','Un perro blanco','Mi hermana y yo paseamos con el perro.'],
 ['Somos cuatro.', 'Tengo un hermano.', 'Mi familia es tranquila.', 'Tengo una gata negra.', 'Cuatro','Un hermano','Tranquila','Una gata negra','Mi hermano y yo cuidamos a la gata.'],
 ['Somos tres.', 'Tengo una hermana.', 'Mi familia es tranquila.', 'Tengo una gata negra.', 'Tres','Una hermana','Tranquila','Una gata negra','Mi hermana y yo cuidamos a la gata.'],
 ['Somos tres.', 'Tengo un hermano.', 'Mi familia es divertida.', 'Tengo un perro blanco.', 'Tres','Un hermano','Divertida','Un perro blanco','Mi hermano y yo paseamos con el perro.']
];
for(const [i,p] of portraits.entries())p.push('Se llama '+['Coco','Luna','Miel','Pipo'][i]+'.');
const reply=(p,i)=>p[i===4?9:i];
const criteria=[
 ['I wrote how many people there are and named a relative.', 'He dicho cuántos somos y he mencionado a un familiar.'],
 ['My description agrees with familia. I checked the ending.', 'He comprobado que el adjetivo concuerda con «familia».'],
 ['My reader can identify the pet and its colour.', 'Se entiende qué mascota tengo y de qué color es.']
];
const start=()=>({stage:'start',target:-1,asked:[],guess:-1,draft:'',checks:[],frames:false,translations:false});
let s=start();
export function talkDone(){return s.stage==='review'&&s.checks.length===criteria.length}
export function talkInput(el){
 if(el.dataset.talk==='caption'&&s.stage==='write')s.draft=el.value.slice(0,420);
}
export function talkAction(key){
 const [op,n]=key.split('-'), i=Number(n);
 if(op==='again'){
  const last=s.target;
  s=start(); s.target=(last+1+Math.floor(Math.random()*3))%4;
  return;
 }
 if(op==='pair'||op==='solo'){
  if(s.target===-1)s.target=Math.floor(Math.random()*4);
  s.pair=op==='pair'; s.stage=s.pair?'role':'find';
 }else if(op==='hide'){s.stage='find'}
 else if(op==='frames'||op==='translations'){s[op]=!s[op]}
 else if(op==='ask'&&prompts[i]&&!s.asked.includes(i)){s.asked.push(i);s.guess=-1}
 else if(op==='pick'&&portraits[i]&&s.asked.length>=2){
  s.guess=i;
  if(i===s.target)s.stage='write';
 }else if(op==='review'){
  if(!s.draft.trim()){s.empty=true;return}
  s.stage='review';s.empty=false;
 }else if(op==='edit'){s.stage='write';s.checks=[]}
 else if(op==='check'&&criteria[i]){
  s.checks=s.checks.includes(i)?s.checks.filter(j=>j!==i):[...s.checks,i];
 }
}
export function talk({L,E,mode}){
 const btn=(k,label,cls='',pressed)=>`<button type="button" class="${cls}" data-four="talk:${k}"${pressed===undefined?'':` aria-pressed="${pressed}"`}>${label}</button>`;
 const es=str=>`<span lang="es">${str}</span>`;
 const card=portraits[s.target];
 const ribbon=(i)=>`<b class="t4-number">0${i+1}</b>`;
 const title=(i,en,sp)=>`<h3>${ribbon(i)} ${L(en,sp)}</h3>`;
 const intro=`<header class="t4-header"><div><h2 lang="es">Fuera de plano</h2><p>${L('Four portraits, one missing caption. Interview the person in the photo and put their words back in the family album.', 'Cuatro retratos y un pie de foto perdido. Entrevista a la persona de la foto y recupera su historia para el álbum.')}</p></div><div class="t4-camera" aria-hidden="true"><i></i></div></header>`;
 let body='';
 if(s.stage==='start'){
  body=`<p>${L('Use fictional details only. On a shared screen, choose the solo version so the secret stays hidden.', 'Usa solo datos ficticios. Si proyectáis la pantalla, elegid la versión individual para mantener el secreto.')}</p>
   <div class="t4-options">
    ${btn('pair',`<strong>${L('In pairs','En pareja')}</strong>${L('One device. B sees the secret first. A looks away.', 'Un dispositivo. B ve el secreto primero. A aparta la mirada.')}`)}
    ${btn('solo',`<strong>${L('On my own','Por mi cuenta')}</strong>${L('Ask each question aloud, then uncover the reply.', 'Haz cada pregunta en voz alta y descubre la respuesta.')}`)}
   </div>`;
 }else if(s.stage==='role'){
  body=`${title(0,'B · Your secret','B · Tu secreto')}
   <p>${L('Remember your four clues. Hide the card, pass the screen to A and answer in Spanish. If you forget, ask A to look away and check again.', 'Recuerda las cuatro pistas. Oculta la tarjeta, pasa la pantalla a A y responde en español. Si se te olvida algo, pide a A que aparte la mirada y vuelve a mirar.')}</p>
   <div class="t4-secret" lang="es">${[...card.slice(0,4),card[9]].map(x=>`<b>${x}</b>`).join('')}</div>
   ${btn('hide',L('Hide and pass to A','Ocultar y pasar a A'),'primary')}`;
 }else if(s.stage==='find'){
  const enough=s.asked.length>=2;
  const diff=s.guess<0?-1:s.asked.find(i=>reply(portraits[s.guess],i)!==reply(card,i));
  body=`${title(0,'A · Behind the camera','A · Tras la cámara')}
   <p>${s.pair?L('Ask B at least two questions aloud. Tap each question after B answers. Listen carefully and pick the right portrait below.', 'Haz al menos dos preguntas en voz alta. Toca cada pregunta después de que B responda. Escucha y elige el retrato correcto.') : L('Say at least two questions aloud. Tap each to read the reply. Which portrait matches?', 'Haz al menos dos preguntas en voz alta. Toca cada una para leer la respuesta. ¿Qué retrato coincide?')}</p>
   <div class="t4-options">${prompts.map(([q,en],i)=>btn('ask-'+i,es(q)+(s.translations?`<small lang="en">${en}</small>`:'')+(s.asked.includes(i)?`<strong>${s.pair?'✓ '+L('Asked','Hecha'):es(reply(card,i))}</strong>`:''),'',s.asked.includes(i))).join('')}</div>
   <div class="t4-actions">${mode!=='es'?btn('translations',s.translations?'Hide English':'Show English','',s.translations):''}
   ${s.pair?btn('pair',L('B only · Check secret','Solo B · Ver secreto')):''}</div>
   <p role="status">${!enough?L('Ask two questions to unlock the portraits.','Haz dos preguntas para desbloquear los retratos.'):s.guess<0?L('Pick a portrait. If two still fit, ask another question.', 'Elige un retrato. Si todavía hay dos posibles, haz otra pregunta.'):diff===undefined?L('That one fits so far. Ask one more question to tell them apart.', 'Ese encaja por ahora. Haz otra pregunta para distinguirlos.'):L('Check this clue again. Ask or read the reply once more.', 'Revisa esta pista. Vuelve a preguntar o a leer la respuesta.')+' '+es(prompts[diff][0])}</p>
   <div class="t4-strip">${portraits.map((p,i)=>{
    const label=ribbon(i)+es([...p.slice(4,8),p[9]].join(' · '));
    return enough?btn('pick-'+i,label,'',s.guess===i):`<div>${label}</div>`;
   }).join('')}</div>`;
 }else if(s.stage==='write'){
  body=`${title(1,'Found it! Write the caption','¡Lo encontraste! Escribe el pie de foto')}
   <p>${L('Write as the person in the photo. Use the clues to write three or four sentences in Spanish. Read them to a new partner. Can they find your portrait?', 'Escribe como la persona de la foto. Usa las pistas para escribir tres o cuatro frases en español. Léeselas a otra persona. ¿Encuentra tu retrato?')}</p>
   <div class="t4-secret" lang="es">${card.slice(4,8).map(x=>`<b>${x}</b>`).join('')}</div>
   ${btn('frames',s.frames?L('Hide starters','Ocultar inicios'):L('Sentence starters','Inicios de frase'),'',s.frames)}
   ${s.frames?'<p lang="es">En mi familia somos… Tengo… Mi familia es… Mi mascota es…</p>':''}
   <label class="t4-field">${L('Fictional caption · no personal details. Cleared on reload.', 'Pie de foto ficticio · sin datos personales. Se borra al recargar.')}
   <textarea lang="es" data-talk="caption" id="t4-caption" rows="4" maxlength="420">${E(s.draft)}</textarea></label>
   ${s.empty?`<p role="alert">${L('Start with the number of people.','Empieza por el número de personas.')}</p>`:''}
   ${btn('review',L('Compare my caption','Comparar mi texto'),'primary')}`;
 }else{
  body=`${title(2,'Read your caption aloud','Lee tu texto en voz alta')}
   <div class="t4-options"><div><strong>${L('Your caption','Tu texto')}</strong><p lang="es" class="t4-draft">${E(s.draft)}</p></div>
   <div><strong>${L('One possible version','Una versión posible')}</strong><p lang="es">${card.slice(0,4).join(' ')}</p></div></div>
   <p>${L('Check the meaning yourself. Different wording is fine. Tick each point you covered.', 'Comprueba el sentido. Puedes expresarlo de otra forma. Marca los puntos que has incluido.')}</p>
   <div class="t4-checks">${criteria.map((c,i)=>btn('check-'+i,(s.checks.includes(i)?'✓ ':'○ ')+L(...c),'',s.checks.includes(i))).join('')}</div>
   <p role="status">${talkDone()?L('Album complete! Try adding an action. Then swap roles.', '¡Álbum completo! Prueba a añadir una acción. Después, intercambiad los papeles.')+' '+es(card[8]):s.checks.length+' / 3'}</p>
   <div class="t4-actions">${btn('edit',L('Edit caption','Editar texto'))}${btn('again',L('New round · clear text','Otra ronda · borrar texto'),'primary')}</div>`;
 }
 return `<section class="t4">${intro}<div class="t4-body">${body}</div></section>`;
}
