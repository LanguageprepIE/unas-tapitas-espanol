import {recordings,units4,names,roles,gloss,lexicon,frames,tasks,pages,gaps} from './data/album.mjs';
import {unitHash} from './catalogue.mjs';
import {game,gameAction,gameDone} from './u4-game.mjs';
import {talk,talkAction,talkInput,talkDone} from './u4-talk.mjs';
export const fourCompleted=new Set();
const s={learn:0,explore:0,practise:0,speaker:2,owner:0,animal:0,subject:0,verb:0,answers:{},draft:{},tried:{},feedback:'',sorted:[],wrong:''};
export function fourInput(el){
 if(el.dataset.talk)talkInput(el);
 else s.draft[el.dataset.fourInput]=el.value;
}
const nouns=[['hijas',3],['abuelo',0],['familia',1],['hermanos',2],['mascotas',3],['pez',0],['madres',3],['gatos',2],['tortuga',1],['padre',0]];
const articles=['el','la','los','las'];
export function fourAction(key){
 const [op,id,num]=key.split(':');
 s.feedback='';
 if(op==='game'){gameAction(key.slice(5));if(gameDone())fourCompleted.add('play')}
 if(op==='talk'){talkAction(key.slice(5));if(talkDone())fourCompleted.add('communicate')}
 if(op==='page'||op==='next')s[id]=+num;
 if(['speaker','owner','animal','subject','verb'].includes(op)){s[op]=+id}
 if(op==='try'){
  const ok=gaps[id]?(s.draft[id]||'').trim().toLowerCase()===gaps[id][1]:+num===tasks[id][2];
  s.answers[id]=ok;s.feedback=id;s.tried[id]=(s.tried[id]||0)+1;
 }
 if(op==='sort'&&nouns[s.sorted.length]){
  const [noun,answer]=nouns[s.sorted.length];
  s.wrong=answer===+id?'':(answer<2)!==(+id<2)?'number':'gender';
  if(!s.wrong)s.sorted.push(articles[answer]+' '+noun);
  if(s.sorted.length===nouns.length)s.answers.sort=true;
 }
 if(op==='again'){
  if(id==='explore'&&num==='1'){s.sorted=[];s.wrong=''}
  for(const k of pages[id][+num][1]){delete s.answers[k];delete s.tried[k];delete s.draft[k]}
 }
 for(const [section,sets] of Object.entries(pages))if(sets.every(([,ids])=>ids.every(k=>s.answers[k])))fourCompleted.add(section);
}
const link=id=>'#'+unitHash(id,'1st-year','4');
const es=t=>`<span lang="es">${t}</span>`;
const btn=(key,t,active)=>`<button data-four="${key}" ${active===undefined?'':'aria-pressed="'+active+'"'}>${t}</button>`;
const picker=(op,arr)=>`<div class="a4-row">${arr.map((t,i)=>btn(op+':'+i,es(t),s[op]===i)).join('')}</div>`;
export function unit4UI(ctx,id){
 const {L,E,T,mode}=ctx;
 const help=t=>mode==='es'?'':`<small lang="en">${t}</small>`;
 const detail=(a,b,t)=>`<details><summary>${L(a,b)}</summary>${t}</details>`;
 const photo=`<figure class="a4-photo"><img src="assets/illustrations/quito.webp" alt="${T('Rosa in glasses, Nico with a puppy, Vera in stripes and Elena in blue','Rosa con gafas, Nico con un cachorro, Vera a rayas y Elena de azul')}"><figcaption lang="es">Rosa · Nico · Vera · Elena</figcaption></figure>`;
 const audio=i=>`<audio controls preload="metadata" data-four-audio data-listening="album-${i}" aria-label="${i?'Dani':'Vera'}" src="assets/audio/unit4/${i?'dani':'vera'}.mp3"></audio><p hidden role="alert">${L('Audio unavailable. Open the transcript below.','Audio no disponible. Abre la transcripción.')}</p>${detail('Read the transcript','Leer la transcripción',es(recordings[i]))}`;
 const sounds=clips=>detail('Listen and repeat','Escucha y repite',`<div class="a4-words">${clips.map(([clip,t])=>`<div>${es(t)}<audio data-four-audio controls preload="metadata" aria-label="${t}" src="assets/audio/unit3/${clip}.mp3"></audio><p hidden role="alert">${L('Audio unavailable','Audio no disponible')}</p></div>`).join('')}</div>`);
 const dictionary=`<div class="a4-words">${lexicon.map(([word,h])=>`<div>${es(word)}${help(h)}</div>`).join('')}</div>`;
 const questions=frames.map(([q,h,r,a])=>detail(q+' · '+h,q,es(r)+help(a))).join('');
 const nav=`<nav class="a4-nav" aria-label="${T('Unit 4','Unidad 4')}">${units4.map(([k,a,b],i)=>`<a href="${link(k)}" ${id===k?'aria-current="page"':''}><b>${fourCompleted.has(k)?'✓':'0'+(i+1)}</b> ${L(a,b)}</a>`).join('')}</nav>`;
 const title=t=>`<h1 lang="es" id="u4-title" tabindex="-1">${t}</h1>`;
 if(id==='unit')return `<div class="page u4"><section class="a4-hero"><div><p class="a4-kicker">1st Year · 04 / Quito</p>${title('Mi familia')}<h2 lang="es">El álbum de Vera</h2><p>${L('One photo, four voices. How can Rosa be both “my mum” and “my grandmother”?','Una foto, cuatro voces. ¿Cómo puede ser Rosa «mi madre» y también «mi abuela»?')}</p><a class="a4-start" href="${link('learn')}">${L('Open the album','Abrir el álbum')} →</a></div>${photo}</section><div class="a4-index">${units4.map(([k,a,b,en,sp],i)=>`<a href="${link(k)}"><b>${fourCompleted.has(k)?'✓':'0'+(i+1)}</b><strong>${L(a,b)}</strong>${L(en,sp)}</a>`).join('')}</div></div>`;
 function task(k){
  const gap=gaps[k], [prompt,options,correct,en,sp]=tasks[k]||[gap[0],null,gap[1],gap[2],gap[3]];
  const ok=s.answers[k],answer=gap?correct:options[correct];
  const feedback=ok===undefined?'':`<div class="${ok?'a4-ok':'a4-retry'}" ${s.feedback===k?'id="u4-response" tabindex="-1"':''}>${ok?'✓ '+es(answer):L('Try again.','Inténtalo otra vez.')} · ${L(en,sp)}${!ok&&gap&&s.tried[k]>1?detail('Show model','Ver modelo',es(answer)):''}</div>`;
  return `<section class="a4-task"><h3 lang="es" id="ask-${k}">${prompt}</h3>${ok?'':gap?`<input lang="es" aria-labelledby="ask-${k}" maxlength="30" autocomplete="off" data-four-input="${k}" value="${E(s.draft[k]||'')}"> ${btn('try:'+k,L('Check','Comprobar'))}`:`<div class="a4-row">${options.map((t,i)=>btn('try:'+k+':'+i,es(t))).join('')}</div>`}${feedback}</section>`;
 }
 const intro=(a,b)=>`<p>${L(a,b)}</p>`;
 function content(){
 if(id==='learn')switch(s.learn){
 case 0:return `<div class="a4-split">${photo}<div>${intro('Listen to Vera twice. Count the people first, then listen for a description of Nico.','Escucha a Vera dos veces. Primero cuenta las personas y después busca la descripción de Nico.') }${audio(0)}${detail('Three clues','Tres pistas',es('somos · mi abuela · divertido')+help('we are · my grandmother · fun'))}</div></div>`;
 case 1:return `<div class="a4-split"><div>${photo}<p lang="es">Soy Vera. Esta es mi madre, Elena. Rosa es la madre de Elena. Nico es mi hermano.</p>${help('Esta es… = This is… · la madre de Elena = Elena’s mother')}</div><div>${intro('Open the questions and answer as Vera before reading her replies.','Abre las preguntas y contesta como Vera antes de leer sus respuestas.') }${questions}</div></div>${detail('Family and pets word bank','Banco de familia y mascotas',dictionary)}${intro('El, la, los and las all mean “the”. Match the noun in gender and number. La familia takes a singular adjective, even if it includes many people.','El, la, los y las concuerdan con el sustantivo en género y número. La familia lleva un adjetivo en singular aunque incluya a muchas personas.')}${es('El hijo → los hijos · La hija → las hijas · Mi familia es divertida.')}${sounds([['T01','divertido'],['T02','divertida'],['D08','Lleva gafas.']])}`;
 case 2:return `<div class="a4-split"><div><h2 lang="es">¡Un perrito!</h2><p lang="es">El perro de Nico se llama Pipo. Es pequeño, blanco y negro. Nico cuida a Pipo. Yo paseo con Pipo.</p>${help('cuida a = looks after · paseo con = I go for a walk with')}${intro('Perro → perrito, gata → gatita. Here -ito and -ita suggest small size or affection. Even a big dog can be someone’s perrito.','Perro → perrito, gata → gatita. Aquí -ito e -ita indican tamaño pequeño o cariño. Incluso un perro grande puede ser el perrito de alguien.')}</div><div class="a4-note"><h2 lang="es">¿Un día de perros?</h2>${es('Hoy Nico está de un humor de perros. ¡No quiere hablar con nadie!')}${intro('Nico is in a very bad mood. This describes his mood today. It tells us nothing about Pipo!','Nico está de muy mal humor. Hablamos de cómo está hoy, no de Pipo.')}</div></div>${sounds([['B02','blanca'],['B04','negra'],['T07','cariñosa']])}${dictionary}`;
 case 3:return `<div class="a4-split"><div>${photo}<h2 lang="es">Quito · Ecuador</h2>${intro('Vera’s fictional snapshot is set in Quito, the capital of Ecuador, high in the Andes. What would change in the background of an album set in Ireland?','La foto ficticia de Vera se sitúa en Quito, la capital de Ecuador, en los Andes. ¿Qué cambiaría en el fondo de un álbum de Irlanda?')}${es('En Quito hay montañas. En mi foto hay…')}${help('mountains · casas = houses · árboles = trees')}</div><div><h2 lang="es">Madrid · España</h2><p lang="es">El rey Felipe VI y la reina Letizia tienen dos hijas, Leonor y Sofía. La reina Sofía es la madre de Felipe y la abuela de las dos chicas.</p>${help('rey = king · reina = queen · infanta = Spanish royal title · tienen = they have')}${intro('Two people share a name. Read the titles and sketch three generations. How many generations appear in Vera’s photo?','Dos personas comparten nombre. Fíjate en los títulos y dibuja tres generaciones. ¿Cuántas hay en la foto de Vera?')}${detail('Compare','Compara',es('Tres en los dos casos. Rosa y la reina Sofía son abuelas.'))}</div></div>`;
 }
 if(id==='explore'){
 if(s.explore===0)return `<div class="a4-split">${photo}<div>${intro('Choose a speaker. Predict what they call Rosa before switching. Who calls her mi madre?','Elige quién habla. Antes de cambiar, piensa cómo llama a Rosa. ¿Quién dice mi madre?')}${picker('speaker',names)}<div class="a4-note" aria-live="polite">${names.map((n,i)=>`<div>${n} → <b lang="es">${roles[s.speaker][i]}</b>${help(gloss[s.speaker][i])}</div>`).join('')}</div></div></div>`;
 if(s.explore===1){
 const current=nouns[s.sorted.length];
 const hint=s.wrong==='number'?L('Check the number. Is there one or more than one?','Comprueba el número. ¿Hay uno o más de uno?'):L('Check gender. Think of the word in the album.','Comprueba el género. Busca la palabra en el álbum.');
 return intro('Sort the album labels. Pick the article for each noun, then read the whole label aloud.','Ordena las etiquetas del álbum. Elige el artículo de cada sustantivo y lee la etiqueta en voz alta.')+
 `<div class="a4-note" role="status">${s.sorted.length} / ${nouns.length} · ${current?es('___ '+current[0]):L('All labels restored!','¡Todas las etiquetas listas!')} ${s.wrong?hint:''}</div>
 <div class="a4-row">${current?articles.map((a,i)=>btn('sort:'+i,es(a))).join(''):''}</div>
 <div class="a4-words" lang="es">${s.sorted.map(t=>'<div>✓ '+t+'</div>').join('')}</div>`+
 detail('Article guide','Guía de artículos',intro('Masculine singular → el · feminine singular → la · masculine plural → los · feminine plural → las. Learn the article with the word.','Masculino singular → el · femenino singular → la · masculino plural → los · femenino plural → las. Aprende el artículo con la palabra.')+dictionary);
 }
 if(s.explore===2){
 const animal=['perro','perros','gata','gatas'][s.animal],article=['el','los','la','las'][s.animal];
 const possessive=['mi','tu','su','su'][s.owner]+(s.animal%2?'s':'');
 return intro('Choose an owner, then change just the animal. Can you make su change to sus without changing the owner?','Elige de quién es la mascota y cambia solo el animal. ¿Puedes cambiar su por sus sin cambiar de dueño?')+picker('owner',['yo','tú','Vera','Vera y Nico'])+picker('animal',['un perro','dos perros','una gata','dos gatas'])+`<div class="a4-note" aria-live="polite" lang="es">${s.owner>1?article+' '+animal+' de '+['','','Vera','Vera y Nico'][s.owner]+' → ':['yo →','tú →'][s.owner]} <b>${possessive} ${animal}</b></div>`+intro('Mi, tu and su mean my, your and his/her/their here. Add -s for several things. Use de + a name to show exactly whose. Replace the article with the possessive.','Mi, tu y su indican posesión. Añade -s para varias cosas. Usa de + nombre para aclarar de quién hablamos. El posesivo sustituye al artículo.')+es('El gato de Nico → su gato · El gato del abuelo (de + el = del).');
 }
 const endings=['o','as','a','amos','áis','an'],v=['cuid','pase','habl'][s.verb];
 return intro('Keep the action and change the people. Then try another verb. Which part stays the same?','Mantén la acción y cambia las personas. Después prueba otro verbo. ¿Qué parte se mantiene?')+picker('verb',['cuidar','pasear','hablar'])+picker('subject',['yo','tú','ella','nosotros','vosotras','ellos'])+`<div class="a4-note" aria-live="polite" lang="es">${['Yo','Tú','Ella','Nosotros','Vosotras','Ellos'][s.subject]} ${v}<mark>${endings[s.subject]}</mark> ${['al perro','con Pipo','con mi abuela'][s.verb]}.</div>`+help(['look after the dog','go for a walk with Pipo','speak to my grandmother'][s.verb])+intro('Regular present tense: remove -ar and add -o, -as, -a, -amos, -áis or -an. Él and ella share -a. The feminine and masculine plural forms also share endings. In Spain vosotros/as is informal plural you.','En el presente regular, quita -ar y añade -o, -as, -a, -amos, -áis o -an. Él y ella comparten la -a. En plural, el género tampoco cambia la terminación. En España usamos vosotros o vosotras en situaciones informales.')+es('Vera y yo → nosotros / nosotras · cuidar a + el perro → cuidar al perro.');
 }
 if(s.practise===0)return intro('Dani left a voice note for the album. Listen once for the animals and again for the colours and the walking partner.','Dani ha dejado un mensaje para el álbum. Escucha primero los animales y después los colores y quién sale a pasear.')+audio(1)+detail('Word clues','Pistas',es('las orejas · mi padre · paseamos')+help('ears · my father · we go for a walk'));
 if(s.practise===1)return `<div class="a4-split"><article class="a4-poster" lang="es"><img src="assets/illustrations/miel.webp" alt="Gatita naranja con un ovillo"><div><b>EN ADOPCIÓN</b><h2>¡Soy Miel!</h2>Tengo cinco meses. Soy pequeña y cariñosa. Busco una casa sin perros y con alguien en casa por la tarde.</div></article><div>${intro('Read the shelter poster. Choose a family for Miel and point out the two clues behind your choice.','Lee el cartel de la protectora. Elige una familia para Miel y señala las dos pistas que justifican tu elección.')}${detail('Reading clues','Pistas de lectura',es('busco · sin · alguien · por la tarde · fuera de casa')+help('I’m looking for · without · someone · in the afternoon · away from home'))}</div></div>`;
 return intro('Restore three missing words. Say each complete caption aloud before typing the missing word.','Recupera tres palabras. Lee cada pie de foto en voz alta antes de escribir la palabra que falta.');
 }
 const index=units4.findIndex(([key])=>key===id),next=units4[index+1];
 let body='';
 if(pages[id]){
 const n=s[id],[heading,ids]=pages[id][n],done=ids.every(k=>s.answers[k]);
 const tabs=pages[id].map(([label,keys],i)=>btn('page:'+id+':'+i,es((keys.every(k=>s.answers[k])?'✓ ':String(i+1)+' · ')+label),i===n)).join('');
 body=`<div class="a4-row">${tabs}</div><article class="a4-paper">${title(heading)}${content()}${ids.filter(k=>k!=='sort').map(task).join('')}<div class="a4-row">${done?btn('again:'+id+':'+n,L('Try again','Repetir')):''}${n+1<pages[id].length?btn('next:'+id+':'+(n+1),L('Next','Siguiente')+' →'):''}</div></article>`;
 }else body=title(id==='play'?'El reto final':'El estudio de fotografía')+(id==='play'?game(ctx):talk(ctx));
 return `<div class="page u4">${nav}${body}<div class="a4-foot"><a href="${link('overview')}">← Mi familia</a><a href="${link(next?.[0]||'overview')}">${next?L(next[1],next[2]):L('Return to album','Volver al álbum')} →</a></div></div>`;
}
