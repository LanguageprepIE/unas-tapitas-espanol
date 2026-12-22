import {familyResources,recordings,units4,names,roles,gloss,lexicon,frames,tasks,pages,gaps} from './data/album.mjs';
import {unitHash} from './catalogue.mjs';
import {game,gameAction,gameDone} from './u4-game.mjs';
import {talk,talkAction,talkInput,talkDone} from './u4-talk.mjs';
export const fourCompleted=new Set();
const s={learn:0,explore:0,practise:0,speaker:2,owner:0,animal:0,subject:0,verb:0,answers:{},draft:{},tried:{},feedback:'',sorted:[],wrong:''};

Object.assign(s,{person:3,relative:3,target:2,people:2,pets:1,view:0,tiny:0,pup:-1,modeTalk:0,modeGame:0,stage:0,selected:[],hint:false,book:[0,1,2,3],nextId:4,aid:0,show:0,review:[],slots:[],round:0,miss:false});
const shoots=[
 ['Nico','Quiero una foto con mi hermana.','I want a photo with my sister.',[1,2]],
 ['Elena','Una foto de mis dos hijos, por favor.','Just my two children, please.',[1,2]],
 ['Vera','Una foto de mi abuela y mi hermano.','A photo of my grandma and brother.',[0,1]],
 ['Rosa','Quiero una foto con mi hija y mi nieta.','I want a photo with my daughter and granddaughter.',[0,2,3]],
 ['Dani','Quiero una foto con mis dos gatos.','I want a photo with both my cats.',[4,5,6]],
 ['Nico','Solo Pipo y yo. ¡Sin gatos!','Just Pipo and me. No cats!',[1,7]]
];
function studio(op,id,num){
 const n=+id;
 if('person relative target people pets view tiny pup modeTalk modeGame aid show'.split(' ').includes(op))s[op]=n;
 const toggle=a=>a.includes(n)?a.filter(i=>i!==n):[...a,n];
 if(op==='suggest'){
 const key='caption'+id;
 s.draft[key]=((s.draft[key]||'')+' '+num).trim().slice(0,280);s.review=[];
 }
 if(op==='slot'){
 const expected=[[0,1,3],[3,0,1]][s.round];
 s.miss=n!==expected[s.slots.length];if(!s.miss)s.slots.push(n);
 }
 if(op==='rebuild'){s.slots=[];s.miss=false;s.round=1-s.round}
 if(op==='cast'){s.selected=toggle(s.selected);s.hint=false}
 if(op==='snap'){
 const right=shoots[s.stage][3];
 s.hint=right.length!==s.selected.length||right.some(i=>!s.selected.includes(i));
 if(!s.hint){s.stage++;s.selected=[];if(s.stage===shoots.length)fourCompleted.add('play')}
 }
 if(op==='restart'){s.stage=0;s.hint=false;s.selected=[]}
 if(op==='review')s.review=toggle(s.review);
 if(['add','remove','move'].includes(op))s.review=[];
 if(op==='add'&&s.book.length<10){const key=s.nextId++;s.book.push(key);s.draft['face'+key]=n}
 if(op==='remove'&&s.book.length>1)s.book.splice(n,1);
 if(op==='move'&&n>0)[s.book[n-1],s.book[n]]=[s.book[n],s.book[n-1]];
 if(talkDone()&&s.review.length===3&&s.book.every(i=>s.draft['caption'+i]?.trim()))fourCompleted.add('communicate');
}


export function fourInput(el){
 if(el.dataset.talk)talkInput(el);
 else {s.draft[el.dataset.fourInput]=el.value;if(el.dataset.fourInput.startsWith('caption'))s.review=[];}
}
const nouns=[['hijas',3],['abuelo',0],['familia',1],['hermanos',2],['mascotas',3],['pez',0],['madres',3],['gatos',2],['tortuga',1],['padre',0]];
const articles=['el','la','los','las'];
export function fourAction(key){
 const [op,id,num]=key.split(':');
 s.feedback='';studio(op,id,num);
 if(op==='game'){gameAction(key.slice(5));if(gameDone())fourCompleted.add('play')}
 if(op==='talk'){talkAction(key.slice(5));studio('checkReview')}
 if(op==='page'||op==='next')s[id]=+num;
 if(['speaker','owner','animal','subject','verb'].includes(op)){s[op]=+id}
 if(op==='try'){
  const ok=gaps[id]?(s.draft[id]||'').trim().toLowerCase()===gaps[id][1].toLowerCase():+num===tasks[id][2];
  s.answers[id]=ok;s.feedback=id;s.tried[id]=(s.tried[id]||0)+1;
 }
 if(op==='sort'&&nouns[s.sorted.length]){
  const [noun,answer]=nouns[s.sorted.length];
  s.wrong=answer===+id?'':(answer<2)!==(+id<2)?'number':'gender';
  if(!s.wrong)s.sorted.push(articles[answer]+' '+noun);
  if(s.sorted.length===nouns.length)s.answers.sort=true;
 }
 if(op==='again'){
  if(id==='practise')s.repeat=!(s.repeat??false);
  if(id==='practise')delete s.draft['free'+num];
  if(id==='practise'&&num==='0'){s.sorted=[];s.wrong=''}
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
 const questions=frames.slice(0,3).map(([q,h,r,a])=>'<details><summary>'+es(q)+help(h)+'</summary>'+es(r)+help(a)+'</details>').join('');
 const nav=`<nav class="a4-nav" aria-label="${T('Unit 4','Unidad 4')}">${units4.map(([k,a,b],i)=>`<a href="${link(k)}" ${id===k?'aria-current="page"':''}><b>${fourCompleted.has(k)?'✓':'0'+(i+1)}</b> ${L(a,b)}</a>`).join('')}</nav>`;
 const title=t=>`<h1 lang="es" id="u4-title" tabindex="-1">${t}</h1>`;
 if(id==='unit')return `<div class="page u4"><section class="a4-hero"><div><p class="a4-kicker">1st Year · 04 / Quito</p>${title('Mi familia')}<h2 lang="es">El álbum de Vera</h2><p>${L('One photo, four voices. How can Rosa be both “my mum” and “my grandmother”?','Una foto, cuatro voces. ¿Cómo puede ser Rosa «mi madre» y también «mi abuela»?')}</p><a class="a4-start" href="${link('learn')}">${L('Open the album','Abrir el álbum')} →</a></div>${photo}</section><div class="a4-index">${units4.map(([k,a,b,en,sp],i)=>`<a href="${link(k)}"><b>${fourCompleted.has(k)?'✓':'0'+(i+1)}</b><strong>${L(a,b)}</strong>${L(en,sp)}</a>`).join('')}</div></div>`;
 function task(k){
  const gap=gaps[k], [prompt,options,correct,en,sp]=tasks[k]||[gap[0],null,gap[1],gap[2],gap[3]];
  const ok=s.answers[k],answer=gap?correct:options[correct];
  const feedback=ok===undefined?'':`<div class="${ok?'a4-ok':'a4-retry'}" ${s.feedback===k?'id="u4-response" tabindex="-1"':''}>${ok?'✓ '+es(answer):L('Try again.','Inténtalo otra vez.')} · ${L(en,sp)}${!ok&&s.tried[k]>1?detail('Show model','Ver modelo',es(answer)):''}</div>`;
  return `<section class="a4-task"><h3 lang="es" id="ask-${k}">${prompt}</h3>${ok?'':gap?`<input lang="es" aria-labelledby="ask-${k}" maxlength="30" autocomplete="off" data-four-input="${k}" value="${E(s.draft[k]||'')}"> ${btn('try:'+k,L('Check','Comprobar'))}`:`<div class="a4-row">${options.map((t,i)=>btn('try:'+k+':'+i,es(t)))[s.repeat?'reverse':'slice']().join('')}</div>`}${feedback}</section>`;
 }
 const intro=(a,b)=>`<p>${L(a,b)}</p>`;

 const tile=i=>`<i class="u4-face" aria-hidden="true" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%"></i>`;
 const line=(t,h)=>`<div class="u4-line">${es(t)}${help(h)}</div>`;
 const unit=(name,body)=>`<section class="u4-leaf"><h2 lang="es">${name}</h2>${body}</section>`;
 const words=rows=>`<div class="a4-words">${rows.map(([i,w,h,model])=>`<div>${tile(i)}${es(w)}${help(h)}<p lang="es">${model}</p></div>`).join('')}</div>`;
 const family=()=>words([
 [3,'la madre','mother','Elena es mi madre.'],[5,'el padre','father','Luis es mi padre.'],[1,'el hermano','brother','Mi hermano se llama Nico.'],[2,'la hermana','sister','Vera es mi hermana.'],
 [2,'la hija','daughter','Soy la hija de Elena.'],[1,'el hijo','son','Nico es mi hijo.'],[0,'la abuela','grandmother','Mi abuela es Rosa.'],[4,'el abuelo','grandfather','Mi abuelo lleva gafas.'],
 [1,'el nieto','grandson','Nico es mi nieto.'],[2,'la nieta','granddaughter','Vera es mi nieta.'],[5,'el tío','uncle','Es el hermano de mi madre.'],[3,'la tía','aunt','Es la hermana de mi padre.'],[7,'el primo','male cousin','Es el hijo de mi tío.'],[6,'la prima','female cousin','Es la hija de mi tía.']
 ])+detail('Every family is different','Todas las familias son diferentes',line('el padrastro · la madrastra · el hermanastro · la hermanastra','stepfather · stepmother · stepbrother · stepsister')+line('Tengo dos madres. · En mi familia somos mi padre y yo.','I have two mums. · My family is my dad and me.'));
 const pets=()=>words([
 [8,'el perro · la perra','dog','Tengo un perro.'],[9,'el gato · la gata','cat','Mi gata se llama Miel.'],[10,'el conejo','rabbit','Mi conejo es pequeño.'],[11,'el pez','fish','Un pez → dos peces.'],[12,'el pájaro','bird','Es amarillo.'],[13,'la tortuga','tortoise / turtle','Tengo una tortuga.'],[14,'el hámster','hamster','Es pequeño.'],[15,'la mascota','pet','Mi mascota es blanca.']
 ])+line('el lápiz → los lápices · el pez → los peces','Change final z to c before -es.');
 const plurals=()=>line('el hermano → los hermanos · la hermana → las hermanas','the brother → the brothers / siblings · the sister → the sisters')+line('Un hermano y una hermana → dos hermanos.','Hermanos can mean brothers or siblings. Context tells you which.')+line('el padre + la madre → los padres · el hijo + la hija → los hijos','parents · children')+line('los abuelos · los nietos · los tíos · los primos','grandparents · grandchildren · aunts and uncles · cousins')+intro('Learn the article with the word. Use el / los for masculine and la / las for feminine.','Aprende el artículo con la palabra. Usa el / los para el masculino y la / las para el femenino. Un grupo mixto puede llevar el plural masculino.');
 const poss=()=>line('mi hermana → mis hermanas · mi hermano → mis hermanos','my sister(s) · my brother(s)')+line('tu gato → tus gatos · su gata → sus gatas','your cat(s) · his, her or their cat(s)')+intro('Replace the article. Count the things described, not their owners. Use de + name to make the owner clear.','El posesivo sustituye al artículo. Cuenta lo que se posee. Usa de + nombre para aclarar quién es el dueño.')+line('Vera y Nico → su perro. Vera → sus dos gatos.','Two owners, one dog. One owner, two cats.');
 const verbs=()=>intro('Remove -ar. Keep the stem and add the ending for the person doing the action.','Quita -ar. Conserva la raíz y añade la terminación de quien realiza la acción.')+['yo','tú','él / ella','nosotros / nosotras'].map((p,i)=>{const a=['o','as','a','amos'][i];return line(`${p} → cuid<mark>${a}</mark> a Pipo · pase<mark>${a}</mark> con Pipo`,['I look after / walk with','you look after / walk with','he or she looks after / walks with','we look after / walk with'][i]+' Pipo')}).join('')+line('Mi padre y yo paseamos con Chispa.','My dad and I go for a walk with Chispa.')+detail('Extra endings','Otras terminaciones',es('Vosotros cuidáis · ellas cuidan · vosotras paseáis · ellos pasean.'));
 const tiny=()=>picker('tiny',['perro','gata','hermano','hermana'])+`<div class="a4-note" role="status">${es(['Mi perro → mi perrito','Mi gata → mi gatita','Mi hermano → mi hermanito','Mi hermana → mi hermanita'][s.tiny])}</div>`+intro('Here, replace the final vowel with -ito or -ita. This can suggest small size or affection, even for a big dog.','Aquí cambiamos la vocal final por -ito o -ita. Puede indicar tamaño o cariño, incluso con un perro grande.');
 const scene=()=>{const n=s.people+2,p=s.pets;
 return intro('Choose a speaker, then change the size of the group and the number of dogs. Watch who is counted.','Elige la voz y cambia el número de personas y perros. Observa a quién contamos.')+picker('view',['Vera',T('Narrator','Narrador')])+picker('people',['2 personas','3 personas','4 personas','5 personas'])+picker('pets',['0 perros','1 perro','2 perros'])+
 `<div class="a4-note" role="status"><div class="u4-strip">${[2,1,3,0,4].slice(0,n).concat([8,15].slice(0,p)).map(tile).join('')}</div>`+
 line(`Hay ${['dos','tres','cuatro','cinco'][s.people]} personas en la foto.`, `There are ${n} people in the photo.`)+
 line((s.view?'En la foto son ':'En la foto somos ')+['dos','tres','cuatro','cinco'][s.people]+'.',s.view?'The speaker is outside the picture.':'Vera includes herself.')+
 line((s.view?'Vera ':'')+(p?'':s.view?'no ':'No ')+(s.view?'tiene':'tengo')+' '+['perros','un perro','dos perros'][p]+'.',s.view?'A narrator describes Vera’s pets.':'Vera speaks about her pets.')+'</div>'};
 const refs=()=>`<details class="u4-help"><summary>${L('Quick help · words and grammar','Ayuda rápida · palabras y gramática')}</summary><div class="u4-links">${[...familyResources.map(r=>[r.id,...r.title]),['u1-age','Age','Edad'],['u1-names','Names','Nombres'],['u1-numbers','Numbers','Números'],['agreement','Articles','Artículos'],['objects','Hay / tengo','Hay / tengo'],['describir-a-alguien','Descriptions','Descripciones'],['fechas-y-cumpleanos','Birthdays','Cumpleaños'],['gustar','Likes','Gustos']].map(([key,a,b])=>`<a id="u4-${key}" data-action="aula-resource" data-id="${key}" href="#library/${key}">${T(a,b)}</a>`) .join(' ')}</div></details>`;
 const quick=(question,answer,en)=>detail(question,question,line(answer,en));
 const resource=familyResources.find(r=>r.id===id);
 if(resource)return `<div class="page u4"><article class="a4-paper"><a href="#library">← ${L('Library','Biblioteca')}</a>${title(T(...resource.title))}${ctx.back||''}${({familia:()=>family()+plurals(),mascotas:()=>pets()+tiny(),posesivos:()=>poss()+picker('owner',['yo','tú','Vera','Vera y Nico'])+picker('animal',['perro','perros','gata','gatas'])+line(['mi','tu','su','su'][s.owner]+(s.animal%2?'s':'')+' '+['perro','perros','gata','gatas'][s.animal],'Change one thing at a time.'),'verbos-ar':verbs})[id]()}${detail('Try it first, then open the model','Inténtalo y abre el modelo',es(['Rosa es la ___ de Vera. → abuela','Dos ___ (pez) → peces','Los gatos de Ana → sus gatos','Nico y yo ___ (cuidar) a Pipo. → cuidamos'][familyResources.indexOf(resource)]))}</article></div>`;
 const peopleButtons=op=>`<div class="a4-row">${names.map((name,i)=>btn(op+':'+i,tile(i)+name,s[op]===i)).join('')}</div>`;
 const learn=()=>[
 ()=>`<div class="a4-split">${photo}<div>${intro('Vera introduces her family. Tap a portrait. Mi means my.','Vera presenta a su familia. Pulsa un retrato.')}${peopleButtons('person')}<div role="status" class="a4-note">${line(...[['Esta es mi abuela. Se llama Rosa. Lleva gafas.','This is my grandmother. Her name is Rosa. She wears glasses.'],['Este es mi hermano. Se llama Nico. Es divertido.','This is my brother. His name is Nico. He is fun.'],['¡Soy yo! Me llamo Vera.','That’s me! My name is Vera.'],['Esta es mi madre. Se llama Elena. Es cariñosa.','This is my mother. Her name is Elena. She is caring.']][s.person])}</div>${sounds([['T01','divertido'],['T02','divertida'],['D08','Lleva gafas.']])}</div></div>`+
 unit('A2 · Palabra a palabra',intro('These examples change speaker and family. Read each label with its article.','Los ejemplos cambian de familia y de narrador. Lee cada palabra con su artículo.')+family())+unit('A3 · ¿Hermano o hermanos?',plurals())+unit('A4 · Reconstruye la foto',rebuild()),
 ()=>unit('B1 · La madre de Vera',intro('English puts Vera first in Vera’s mother. Spanish starts with the relationship and uses de before the name. Pick two different people.','En español ponemos primero el parentesco y después de + nombre. Elige dos personas distintas.')+peopleButtons('relative')+es('¿Qué relación tiene con…?')+peopleButtons('target')+`<div class="a4-note" role="status">${s.relative===s.target?L('Pick someone else.','Elige a otra persona.'):line(`${names[s.relative]} es ${[0,2,3].includes(s.relative)?'la':'el'} ${roles[s.target][s.relative].slice(3)} de ${names[s.target]}.`,`${names[s.relative]} is ${names[s.target]}’s ${gloss[s.target][s.relative].slice(3)}.`)}</div>`)+unit('B2 · Mi, tu, su',poss()+quick('Tú tienes dos gatos. ¿Tu o tus?','Tus gatos.','Two cats, so use the plural.'))+unit('B3 · Una foto, cuatro voces',intro('Who calls Rosa my mother? Predict before switching.','¿Quién llama a Rosa «mi madre»? Piensa antes de cambiar.')+peopleButtons('speaker')+line(names[s.speaker]+' → '+(s.speaker?'Rosa es '+roles[s.speaker][0]+'.':'Soy yo.'),gloss[s.speaker][0]))+unit('B4 · Completa el álbum',intro('Now complete the captions below.','Ahora completa los pies de foto.')),
 ()=>unit('C1 · Hay, somos o tengo',line('¿Cuántas personas hay en tu familia? En mi familia somos cuatro.','How many people are in your family? There are four of us. Hay says what is there. Somos includes me. Tengo tells you what I have.')+scene())+unit('C2 · ¿Tienes hermanos?',line('¿Tienes hermanos?','Do you have any brothers or sisters?')+line('Tengo un hermano y una hermana. · Tengo dos hermanas.','I have a brother and a sister. · I have two sisters.')+line('No tengo hermanos. Soy hijo único. / Soy hija única.','I have no siblings. I am an only child. Use no before tengo and leave out the article for a general negative.'))+unit('C3 · ¿Cómo es tu familia?',line('Mi familia es pequeña / grande / divertida / tranquila.','My family is small / big / fun / quiet. Familia is one feminine noun, even with many members.')+es('Mi familia es divertida. Mis hermanos son divertidos.')+questions)+unit('C4 · Un mensaje de Vera',intro('First listen for the group. Replay for names and personality.','Escucha primero quiénes son y después los nombres y el carácter.')+audio(0)),
 ()=>unit('D1 · ¿Tienes mascotas?',line('¿Tienes mascotas? Sí, tengo un perro.','Do you have pets? Yes, I have a dog.')+pets())+unit('D2 · Pistas de color',line('No tengo mascotas. · Tengo dos gatos y una tortuga.','I have no pets. · I have two cats and a tortoise.')+line('¿Cómo se llama tu mascota? Mi perro se llama Coco. Es pequeño y cariñoso.','What’s your pet called? My dog is called Coco. He is small and affectionate.')+line('Tiene las orejas negras y la cola blanca.','He has black ears and a white tail. Match each colour with the body part.')+sounds([['B02','blanca'],['B04','negra'],['T07','cariñosa']]))+unit('D3 · Pequeños y queridos',tiny())+unit('D4 · ¿Quién cuida a Chispa?',verbs()+quick('Vera y yo… ¿cuido o cuidamos?','Vera y yo cuidamos a Pipo.','The speaker is included, so choose -amos.'))+unit('D5 · El mensaje de Dani',intro('Listen for the pets, then picture the walk. Which dog fits the description?','Escucha qué mascotas tiene e imagina el paseo. ¿Qué perro coincide con la descripción?')+audio(1)+picker('pup',[tile(8)+T('Dog A','Perro A'),tile(15)+T('Dog B','Perro B')])+(s.pup<0?'':s.pup?L('Yes, black ears on a white dog.','Sí, orejas negras y cuerpo blanco.'):L('Check the colour of the body again.','Vuelve a escuchar el color del cuerpo.'))),
 ()=>unit('E1 · Una postal desde Quito',`<div class="a4-split">${photo}<div>${intro('Find Ecuador on the Pacific side of South America. Quito, its capital, is high in the Andes, just south of the equator. What would change in the background of an Irish photo?','Busca Ecuador en la costa del Pacífico de Sudamérica. Quito, su capital, está en los Andes, al sur de la línea ecuatorial. ¿Qué cambiaría en el fondo de una foto de Irlanda?')}<svg viewBox="0 0 300 150" role="img" aria-label="Ecuador · Sudamérica"><rect width="300" height="150" rx="14" fill="#dbf2ee"/><path fill="#8db99a" d="M92 12L113 2 146 12 161 30 196 45 183 82 158 94 143 122 135 143 122 127 119 89 93 66 81 39Z"/><path stroke="#884631" stroke-dasharray="4 4" d="M0 32H300"/><circle cx="87" cy="34" r="5" fill="#962c12"/><text x="12" y="52">Quito</text><text x="215" y="26">0°</text><text x="164" y="114">Sudamérica</text></svg>${line('En Quito hay montañas. En mi foto hay…','mountains · casas = houses · árboles = trees')}</div></div>`)+unit('E2 · Dos Sofías',`<div class="u4-tree" lang="es">La reina Sofía<br>↓<br>Felipe VI + Letizia<br>↙　↘<br>Leonor · La infanta Sofía</div>`+line('La reina Sofía es la madre de Felipe. Felipe y Letizia tienen dos hijas.','Queen Sofía is Felipe’s mother. Felipe and Letizia have two daughters. Infanta is a Spanish royal title.')+intro('Who is Leonor’s grandmother? Compare the three generations with Vera’s photo.','¿Quién es la abuela de Leonor? Compara las tres generaciones con la foto de Vera.'))+unit('E3 · ¿Sabías que…?',line('Nico dice que el abuelo tiene malas pulgas. ¡Pipo busca las pulgas!','Grandad has a bad temper. Pipo takes it literally and looks for fleas!')+es('Tener malas pulgas significa tener mal carácter.'))
 ][s.learn]();


 const rebuild=()=>{
 const answer=[[0,1,3],[3,0,1]][s.round];
 return intro('Act as Vera. Follow the family labels from left to right. Repeat without names.','Habla como Vera. Sigue las etiquetas de izquierda a derecha. Repite sin nombres.')+
 `<div class="a4-note" role="status">${answer.map((i,j)=>j<s.slots.length?'✓ '+names[i]:roles[2][i]).join(' · ')} ${s.miss?L('Check the generation and try again.','Fíjate en la generación e inténtalo otra vez.') :''}</div>`+
 (s.slots.length===3?btn('rebuild',L('Switch round','Cambiar de ronda')):`<div class="a4-row">${[3,1,0,2].map(i=>btn('slot:'+i,tile(i)+(s.round?`<span class="u4-sr">${names[i]}</span>`:names[i]))).join('')}</div>`)}
 const shoot=()=>{
 const shot=shoots[s.stage],cast=[...names,'Dani','Milo','Sol','Pipo'];
 const cards=ids=>ids.map(i=>tile([0,1,2,3,7,9,9,8][i])).join('');
 return `<article class="a4-paper">${intro('Select everyone requested, then press the shutter. Con means the speaker joins in. De names only the subjects.','Selecciona a quienes deben salir y pulsa el disparador. Con incluye a quien habla. De indica a quién fotografiar.')}<div class="u4-strip">${shoots.slice(0,s.stage).map(([name,q,,ids])=>`<div class="u4-print">${cards(ids)}<small>${name} · ${q}</small></div>`).join('')}</div>`+
 (!shot?unit('¡Álbum completo!',btn('restart',L('Play again','Jugar de nuevo'))):
 `<div class="a4-note" role="status">${s.stage+1} / 6 · ${es(shot[0]+' «'+shot[1]+'»')}${detail('Clue','Pista',line('Rosa → Elena → Vera y Nico · Dani → Milo y Sol',shot[2]))}</div>
 <div class="a4-row">${cast.map((name,i)=>btn('cast:'+i,cards([i])+name,s.selected.includes(i))).join('')}</div>
 <div class="u4-frame">${cards(s.selected)||'＋'}</div>${btn('snap','📷 '+L('Take photo','¡Foto!'))}
 ${s.hint?`<p role="alert">${L('Oops! Pipo bumped the tripod. Check who is speaking and whether they want to join.','¡Pipo ha movido el trípode! Comprueba quién habla y si quiere salir.')}</p>`:''}`)+'</article>'
 }
 const album=()=>{
 const labels=['Rosa','Nico','Vera','Elena','Luis','Raúl','Inés','Dani','Pipo','Miel','Coco','Sol','Pío','Lola','Paz','Chispa'];
 const field=(k,a,b,ph)=>`<label>${L(a,b)}<input data-four-input="${k}" value="${E(s.draft[k]||'')}" placeholder="${ph}" maxlength="50"></label>`;
 const choices=(key,values)=>'<div class="a4-row">'+values.map(v=>btn('suggest:'+key+':'+v,es(v))).join('')+'</div>';
 const criteria=[['I introduced my family.','He presentado a mi familia.'],['I checked mi / mis and the endings.','He comprobado mi / mis y las terminaciones.'],['I can present without reading.','Puedo presentar sin leer.']];
 return `<article class="a4-paper">${intro('Make a fictional album. Use invented details only. Your draft lasts until you reload.','Crea un álbum ficticio con datos inventados. El borrador dura hasta que recargues la página.')}${picker('show',[T('Edit','Editar'),T('Read','Leer'),T('Present','Presentar')])}
 ${s.show?'':`${picker('aid',[T('Help me','Ayúdame'),T('Give me a hint','Una pista'),T('Let me try','Lo intento')])}${s.aid===2?'':`<div class="a4-note">${es(s.aid?'Somos… · Mi… · Se llama… · Tiene… · Es…':'En mi familia somos tres. Mi hermana se llama Alba. Tiene doce años. Su cumpleaños es el dos de junio. Es muy divertida. Tengo una gata blanca.')}${s.aid?'':help('madre · padre · hermana · abuelo · mascota · pequeña · cariñosa · inteligente')}</div>`}
 ${unit('＋ '+T('Add portraits','Añade retratos'),s.book.length===10?'10 / 10':`<div class="a4-row">${labels.map((v,i)=>btn('add:'+i,tile(i)+v)).join('')}</div>`)}
 ${field('headline','Cover line','Portada','En mi familia somos…')}`}
 ${s.show===1?`<h2>${E(s.draft.headline||'Mi familia')}</h2>`:''}
 <div class="u4-grid">${s.book.map((k,i)=>{
 const f=s.draft['face'+k]??k;
 return `<section class="u4-print">${tile(f)}${s.show?(s.show===1?`<b>${E(s.draft['name'+k]||labels[f])}</b><p>${E(s.draft['facts'+k]||'')}</p><p>${E(s.draft['caption'+k]||'')}</p>`:`<span class="u4-sr">${labels[f]}</span>`):
 `${field('name'+k,'Name','Nombre',labels[f])}${field('facts'+k,'Age / birthday','Edad / cumpleaños','12 · 3 de mayo')}
 ${s.aid===2?'':detail('Choose details for your caption','Elige detalles para tu pie de foto',choices(k,['Es mi madre.','Es mi padre.','Es mi hermana.','Es mi hermano.','Es mi mascota.','Tiene el pelo castaño.','Lleva gafas.','Es inteligente.','Es divertida.','Es divertido.','Es cariñosa.','Es cariñoso.']))}
 <label>${L('Caption','Pie de foto')}<textarea maxlength="280" data-four-input="caption${k}" placeholder="Es mi…">${E(s.draft['caption'+k]||'')}</textarea></label>
 <div class="a4-row">${i?btn('move:'+i,'← '+T('Earlier','Antes')):''}${s.book.length>1?btn('remove:'+i,T('Remove','Quitar')):''}</div>`}</section>`}).join('')}</div>
 ${s.show===2?'':unit('¿Listo para presentar?',s.book.every(i=>s.draft['caption'+i]?.trim())?`<div class="a4-row">${criteria.map((c,i)=>btn('review:'+i,L(...c),s.review.includes(i))).join('')}</div>`:s.show===1?btn('show:0',L('Return to edit and finish every caption','Vuelve a editar y completa los pies de foto')):btn('show:1',L('Write a caption for each portrait, then review','Escribe un pie por retrato y revisa')))}
 </article>`
 }

 function sorter(){ const current=nouns[s.sorted.length];
 const hint=s.wrong==='number'?L('Check the number. Is there one or more than one?','Comprueba el número. ¿Hay uno o más de uno?'):L('Check gender. Think of the word in the album.','Comprueba el género. Busca la palabra en el álbum.');
 return intro('Sort the album labels. Pick the article for each noun, then read the whole label aloud.','Ordena las etiquetas del álbum. Elige el artículo de cada sustantivo y lee la etiqueta en voz alta.')+
 `<div class="a4-note" role="status">${s.sorted.length} / ${nouns.length} · ${current?es('___ '+current[0]):L('All labels restored!','¡Todas las etiquetas listas!')} ${s.wrong?hint:''}</div>
 <div class="a4-row">${current?articles.map((a,i)=>btn('sort:'+i,es(a))).join(''):''}</div>
 <div class="a4-words" lang="es">${s.sorted.map(t=>'<div>✓ '+t+'</div>').join('')}</div>`+
 detail('Article guide','Guía de artículos',intro('Masculine singular → el · feminine singular → la · masculine plural → los · feminine plural → las. Learn the article with the word.','Masculino singular → el · femenino singular → la · masculino plural → los · femenino plural → las. Aprende el artículo con la palabra.')+dictionary);
 }
 function content(){if(id==='learn')return learn();
 if(id==='explore'){
 if(s.explore===0)return `<div class="a4-split">${photo}<div>${intro('Choose a speaker. Predict what they call Rosa before switching. Who calls her mi madre?','Elige quién habla. Antes de cambiar, piensa cómo llama a Rosa. ¿Quién dice mi madre?')}${picker('speaker',names)}<div class="a4-note" aria-live="polite">${names.map((n,i)=>`<div>${n} → <b lang="es">${roles[s.speaker][i]}</b>${help(gloss[s.speaker][i])}</div>`).join('')}</div></div></div>`;
if(s.explore===1)return scene();
 if(s.explore===2){
 const animal=['perro','perros','gata','gatas'][s.animal],article=['el','los','la','las'][s.animal];
 const possessive=['mi','tu','su','su'][s.owner]+(s.animal%2?'s':'');
 return intro('Choose an owner, then change just the animal. Can you make su change to sus without changing the owner?','Elige de quién es la mascota y cambia solo el animal. ¿Puedes cambiar su por sus sin cambiar de dueño?')+picker('owner',['yo','tú','Vera','Vera y Nico'])+picker('animal',['un perro','dos perros','una gata','dos gatas'])+`<div class="a4-note" aria-live="polite" lang="es">${s.owner>1?article+' '+animal+' de '+['','','Vera','Vera y Nico'][s.owner]+' → ':['yo →','tú →'][s.owner]} <b>${possessive} ${animal}</b></div>`+intro('Mi, tu and su mean my, your and his/her/their here. Add -s for several things. Use de + a name to show exactly whose. Replace the article with the possessive.','Mi, tu y su indican posesión. Añade -s para varias cosas. Usa de + nombre para aclarar de quién hablamos. El posesivo sustituye al artículo.')+es('El gato de Nico → su gato · El gato del abuelo (de + el = del).');
 }
 const endings=['o','as','a','amos','áis','an'],v=['cuid','pase','habl'][s.verb];
 return intro('Keep the action and change the people. Then try another verb. Which part stays the same?','Mantén la acción y cambia las personas. Después prueba otro verbo. ¿Qué parte se mantiene?')+picker('verb',['cuidar','pasear','hablar'])+picker('subject',['yo','tú','ella','nosotros','vosotras','ellos'])+`<div class="a4-note" aria-live="polite" lang="es">${['Yo','Tú','Ella','Nosotros','Vosotras','Ellos'][s.subject]} ${v}<mark>${endings[s.subject]}</mark> ${['al perro','con Pipo','con mi abuela'][s.verb]}.</div>`+help(['look after the dog','go for a walk with Pipo','speak to my grandmother'][s.verb])+intro('Regular present tense: remove -ar and add -o, -as, -a, -amos, -áis or -an. Él and ella share -a. The feminine and masculine plural forms also share endings. In Spain vosotros/as is informal plural you.','En el presente regular, quita -ar y añade -o, -as, -a, -amos, -áis o -an. Él y ella comparten la -a. En plural, el género tampoco cambia la terminación. En España usamos vosotros o vosotras en situaciones informales.')+es('Vera y yo → nosotros / nosotras · cuidar a + el perro → cuidar al perro.');
 }

 if(id==='practise'){
 if(s.practise===0)return intro('Restore the articles, then recall the words without a bank.','Recupera los artículos y escribe las palabras sin consultar la lista.')+sorter();
 if(s.practise===1)return photo+intro('Follow the speaker. Change the caption without changing the relationship.','Sigue a quien habla. Cambia el pie sin cambiar la relación.');
 if(s.practise===2)return intro('Listen once for the topic. Replay for details. Use the transcript only if you need reading support.','Escucha primero el tema y después los detalles. Puedes consultar la transcripción como apoyo.');
 if(s.practise===3)return `<div class="a4-split"><article class="a4-poster" lang="es"><img src="assets/illustrations/miel.webp" alt="Miel"><div><b>EN ADOPCIÓN</b><h2>¡Soy Miel!</h2>Soy una gatita de cinco meses. Soy pequeña, tranquila y cariñosa. Busco una casa sin perros. Necesito compañía por la tarde.</div></article><div>${intro('Find a home. Identify two clues in the poster to explain your choice.','Busca un hogar. Justifica tu elección con dos pistas del cartel.')}${line('busco · sin · necesito compañía · por la tarde · fuera de casa','I’m looking for · without · I need company · in the afternoon · away from home')}${es(tasks.home[1].join(' '))}</div></div>`;
 return intro('Restore each caption. Then write your own for a different family.','Completa cada pie de foto. Después escribe uno para otra familia.');
 }

}
 const index=units4.findIndex(([key])=>key===id),next=units4[index+1];
 let body='';
 if(pages[id]){
 const n=s[id],[heading,ids]=pages[id][n],done=ids.every(k=>s.answers[k]);
 const tabs=pages[id].map(([label,keys],i)=>btn('page:'+id+':'+i,es((keys.every(k=>s.answers[k])?'✓ ':String(i+1)+' · ')+label),i===n)).join('');
 body=`<div class="a4-row">${tabs}</div><article class="a4-paper">${title(heading)}${content()}${ids.filter(k=>k!=='sort').map(k=>(k==='topic'?unit('Vera',audio(0)):k==='cats'?unit('Dani',audio(1)):'')+task(k)).join('')}
 ${id==='practise'&&n>=3?unit(n===3?'Dos pistas':'Una familia nueva',n===4?'<div class="u4-strip">'+[5,6,9].map(tile).join('')+'</div>':'')+'<label>'+L('Write your answer and compare','Escribe y compara')+'<textarea data-four-input="free'+n+'">'+E(s.draft['free'+n]||'')+'</textarea></label>'+detail('Example','Ejemplo',es(n===3?'Leo no tiene perros y está en casa por la tarde.':'Mi padre y yo somos dos. Tengo una gata. Es pequeña.')):''}<div class="a4-row">${done?btn('again:'+id+':'+n,L('Try again','Repetir')):''}${n+1<pages[id].length?btn('next:'+id+':'+(n+1),L('Next','Siguiente')+' →'):''}</div></article>`;
 }else body=title(id==='play'?'El reto final':'El estudio de fotografía')+(id==='play'?picker('modeGame',['El misterio de la fotografía','¡Todos a la foto!'])+(s.modeGame?shoot():game(ctx)):picker('modeTalk',['El fotógrafo despistado','Crea tu álbum'])+(s.modeTalk?album():talk(ctx)));
 return `<div class="page u4">${nav}${refs()}${body}<div class="a4-foot"><a href="${link('overview')}">← Mi familia</a><a href="${link(next?.[0]||'overview')}">${next?L(next[1],next[2]):L('Return to album','Volver al álbum')} →</a></div></div>`;
}
