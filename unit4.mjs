import {nubeDialogue,nubeQuestions,nubeRecording,unit4Models} from './data/unit4-listening.mjs';
import {careRounds,careResult} from './data/unit4-care.mjs';
import {courseHash,unitHash} from './catalogue.mjs';

const route=section=>unitHash(section,'1st-year','4');
const tabs=[['overview','Overview','Inicio'],['learn','Learn','Aprende'],['explore','Explore','Explora'],['practise','Practise','Practica'],['communicate','Communicate','Comunica'],['play','Play','Juega']];
const profiles=[
 {name:'Mara',phrase:'Soy Mara.',en:"I'm Mara."},
 {name:'Inés',phrase:'Soy Inés, la prima de Mara.',en:"I'm Inés, Mara's cousin."},
 {name:'Teo',phrase:'Soy Teo, el hermano de Mara.',en:"I'm Teo, Mara's brother."},
 {name:'Luz',phrase:'Soy Luz, una amiga de Mara.',en:"I'm Luz, a friend of Mara's."}
];

const learnBlocks={
 pets:{label:['B · Pets','B · Las mascotas'],intro:['Notice how the article and the adjective change with the animal.','Fíjate en cómo cambian el artículo y el adjetivo según el animal.'],examples:[
 ['Hay una gata. La gata se llama Nube.','There is a cat. The cat is called Nube.'],['un perro tranquilo / una perra tranquila','a calm male dog / a calm female dog'],['una gata curiosa / dos gatas curiosas','one curious cat / two curious cats'],['el conejo pequeño / la coneja pequeña','the small male rabbit / the small female rabbit']],question:'El cartel dice: «Buscamos a una persona para cuidar a una gata tranquila». ¿Qué ficha encaja?',options:['Nube: una gata tranquila','Coco: un perro tranquilo','Brisa: una gata curiosa'],answer:0,ok:['Nube matches both clues: a cat and calm.','Nube encaja con las dos pistas: es una gata y es tranquila.'],retry:['Check both clues: the animal and what it is like.','Comprueba las dos pistas: el animal y cómo es.']},
 possession:{label:['C · Whose is it?','C · ¿De quién es?'],intro:['Use de + name to make the owner clear. Mi/mis and su/sus change when the number of things changes.','Usa de + nombre para aclarar quién es el dueño. Mi/mis y su/sus cambian si cambia el número de cosas.'],examples:[
 ['Es el perro de Mara. Es su perro.','It is Mara’s dog. It is her dog.'],['Son los perros de Mara. Son sus perros.','They are Mara’s dogs. They are her dogs.'],['Es mi gata. Son mis gatas.','It is my cat. They are my cats.']],question:'Hay dos perros de Mara. ¿Qué dice Inés?',options:['Son su perros.','Son sus perros.','Son mis perros.'],answer:1,ok:['Use sus for more than one animal belonging to someone else.','Usa sus para más de un animal que pertenece a otra persona.'],retry:['There are two dogs, and they belong to Mara, not Inés.','Son dos perros y son de Mara, no de Inés.']},
 care:{label:['D · Looking after Coco','D · Cuidamos a Coco'],intro:['For regular -ar verbs, change the ending to show who does the action: yo -o, tú -as, él/ella -a.','En los verbos regulares en -ar, cambia la terminación según quién actúa: yo -o, tú -as, él/ella -a.'],examples:[
 ['Yo cuido a Coco. Tú cuidas a Coco. Inés cuida a Coco.','I look after Coco. You look after Coco. Inés looks after Coco.'],['Teo alimenta a Coco. Luz ayuda a Mara.','Teo feeds Coco. Luz helps Mara.'],['Mara pasea a Coco.','Mara takes Coco for a walk.']],question:'Mara dice: «Yo ___ a Coco por la tarde». ¿Qué forma va en el hueco?',options:['paseas','pasea','paseo'],answer:2,ok:['Paseo has the -o ending for yo.','Paseo termina en -o porque la persona es yo.'],retry:['Look at yo. Which form ends in -o?','Fíjate en yo. ¿Qué forma termina en -o?']}
};
const learnMenu=[['people','A · People','A · Mi gente'],...Object.entries(learnBlocks).map(([k,b])=>[k,...b.label])];
const practiceMenu=[['reading','Adoption reading','Lectura de adopción'],['nube','Nube: guided listening','Nube: escucha guiada']];
const labMenu=[['articles','Articles','Artículos'],['possessives','Possessives','Posesivos']];

const scenes={
 coco:{noun:'perro',name:'Coco',place:'en el refugio',articles:['un','el'],wrong:['una','la'],specific:['Coco is the dog already introduced.','Coco es el perro del que ya estamos hablando.']},
 nube:{noun:'gata',name:'Nube',place:'en casa de Mara',articles:['una','la'],wrong:['un','el'],specific:['Nube is the cat already introduced.','Nube es la gata de la que ya estamos hablando.']}
};
const adoptionCards=[
 ['A · Jornada de adopción en Quito (Ecuador)','Hay perros y gatos. Conoce a Coco. Es un perro tranquilo.'],
 ['B · Animales en adopción en Fingal (Irlanda)','Esta es Brisa. Es una gata curiosa. Vive con una familia de acogida.']
];
const readingQuestions=[
 {q:['Which animals are at the Quito event?','¿Qué animales hay en la jornada de Quito?'],options:['Solo perros','Perros y gatos','Solo gatos'],answer:1,
  hint:['Look for a sentence with hay.','Busca una frase con hay.'],
  ok:['The notice says «Hay perros y gatos». The word «y» links both animals.','El cartel dice «Hay perros y gatos». La palabra «y» une los dos animales.'],
  retry:['Reread the first sentence of card A. Does it name one type of animal or more?','Vuelve a leer la primera frase de la tarjeta A. ¿Nombra un tipo de animal o más?']},
 {q:['Where does Brisa live?','¿Dónde vive Brisa?'],options:['En el refugio','En el parque','Con una familia de acogida'],answer:2,
  hint:['Look for «Vive con…» on card B.','Busca «Vive con…» en la tarjeta B.'],
  ok:['The profile says «Vive con una familia de acogida». A foster family looks after her temporarily.','La ficha dice «Vive con una familia de acogida». La familia la cuida temporalmente.'],
  retry:['Look at card B again. Does it say she lives in a place, or with someone?','Vuelve a la tarjeta B. ¿Dice que vive en un lugar o con alguien?']}
];
const purposes=['A announces an event («Jornada de adopción»). B introduces Brisa («Esta es Brisa»). Card A mentions Coco too, but its main purpose is to announce the event.','A anuncia una jornada («Jornada de adopción»). B presenta a Brisa («Esta es Brisa»). A también menciona a Coco, pero su objetivo principal es anunciar la jornada.'];
export function unit4ReadingFeedback(s,action,value){
 if(action==='u4-reading-model')return s.readingModel?purposes:null;
 const index=Number(value.split(':')[0]),q=readingQuestions[index];
 if(!q)return null;
 if(action==='u4-reading-hint')return s.readingHints[index]?q.hint:null;
 const answer=s.readingAnswers[index];
 return answer===null?null:answer===q.answer?q.ok:q.retry;
}
export function newUnit4State(){return {practiceView:'reading',nubeAnswers:{},nubeTranscript:false,careChoices:[null,null],careDraft:'',careExample:false,readingAnswers:[null,null],readingHints:[false,false],readingModel:false,scene:'coco',learn:null,learnBlock:'people',lab:'articles',lessonAnswers:{},possessive:{owner:'Mara',number:'one',speaker:'other'},answers:{coco:[null,null],nube:[null,null]}};}
export function unit4Choice(s,action,value){
 if(action==='u4-block'&&learnMenu.some(([id])=>id===value)){s.learnBlock=value;return true;}
 if(action==='u4-lab'&&labMenu.some(([id])=>id===value)){s.lab=value;return true;}
 if(action==='u4-learn-answer'&&Object.hasOwn(learnBlocks,s.learnBlock)&&['0','1','2'].includes(value)){s.lessonAnswers[s.learnBlock]=Number(value);return true;}
 if(action==='u4-owner'&&['Mara','Inés'].includes(value)){s.possessive.owner=value;return true;}
 if(action==='u4-number'&&['one','two'].includes(value)){s.possessive.number=value;return true;}
 if(action==='u4-speaker'&&['owner','other'].includes(value)){s.possessive.speaker=value;return true;}
 if(action==='u4-practice'&&practiceMenu.some(([id])=>id===value)){s.practiceView=value;return true;}
 if(action==='u4-nube-transcript'&&value==='toggle'){s.nubeTranscript=!s.nubeTranscript;return true;}
 if(action==='u4-nube-answer'&&/^(animal|ines|teo):[012]$/.test(value)){
   const [id,choice]=value.split(':');s.nubeAnswers[id]=Number(choice);return true;
 }
 if(action==='u4-care-example'&&value==='toggle'){s.careExample=!s.careExample;return true;}
 if(action==='u4-care-choice'&&/^[01]:(ines|teo|luz)$/.test(value)){
   const [i,id]=value.split(':');s.careChoices[Number(i)]=id;return true;
 }
 if(action==='u4-reading-model'&&value==='toggle'){s.readingModel=!s.readingModel;return true;}
 if(action==='u4-reading-hint'&&['0','1'].includes(value)){
   const i=Number(value);s.readingHints[i]=!s.readingHints[i];return true;
 }
 if(action==='u4-reading-answer'&&/^[01]:[012]$/.test(value)){
   const [i,choice]=value.split(':').map(Number);s.readingAnswers[i]=choice;return true;
 }
 if(action==='u4-person'&&profiles.some(p=>p.name===value)){s.learn=value;return true;}
 if(action==='u4-scene'&&Object.hasOwn(scenes,value)){s.scene=value;return true;}
 if(action==='u4-article'){
   const [slot,article]=value.split(':');const i=Number(slot),data=scenes[s.scene];
   if(!['0','1'].includes(slot)||![...data.articles,...data.wrong].includes(article))return false;
   s.answers[s.scene][i]=article;return true;
 }
 return false;
}
export function unit4Feedback(s){
 const x=scenes[s.scene],a=s.answers[s.scene];
 const note=(i)=>!a[i]?null:a[i]===x.articles[i]?(i===0?['This introduces an animal for the first time.','Así se presenta un animal por primera vez.']:x.specific)
  :x.wrong.includes(a[i])?['Check whether the noun goes with a masculine or feminine article.','Comprueba si el sustantivo lleva artículo masculino o femenino.']
  :i===0?['In this story, the animal has not been introduced yet.','En este relato todavía no se ha presentado al animal.']
  :['Which article points back to the same animal?','¿Qué artículo señala al mismo animal del que ya hablamos?'];
 return a.map((_,i)=>note(i));
}
export function unit4Possession(s){
 const {owner,number,speaker}=s.possessive;
 const plural=number==='two',first=speaker==='owner';
 const noun=plural?'perros':'perro',verb=plural?'Son':'Es',article=plural?'los':'el';
 const possessive=first?(plural?'mis':'mi'):(plural?'sus':'su');
 return {explicit:`${verb} ${article} ${noun} de ${owner}.`,sentence:`${verb} ${possessive} ${noun}.`};
}
export function unit4LessonNote(s){
 const b=learnBlocks[s.learnBlock],answer=s.lessonAnswers[s.learnBlock];
 return b&&answer!==undefined?(answer===b.answer?b.ok:b.retry):null;
}
const careNotes={
 day:['That person is available on a different day. Check lunes or martes.','Esa persona puede otro día. Comprueba si es lunes o martes.'],
 time:['The day fits, but the time of day does not. Check mañana or tarde.','El día coincide, pero el momento no. Comprueba si es por la mañana o por la tarde.'],
 tasks:['The day and time fit. Find someone who can do both jobs.','El día y el momento coinciden. Busca a alguien que pueda hacer las dos tareas.'],
 match:['The day, time and both jobs match.','Coinciden el día, el momento y las dos tareas.']
};
export function unit4CareNote(s,index){
 const round=careRounds[index];
 return round?careNotes[careResult(round,s.careChoices[index])]??null:null;
}
export function editUnit4(s,id,value){
 if(id!=='u4-care-draft'||typeof value!=='string')return false;
 s.careDraft=value.slice(0,600);return true;
}
export function unit4NubeFeedback(s,value){
 const id=value.split(':')[0],q=nubeQuestions.find(x=>x.id===id);
 return !q||s.nubeAnswers[id]===undefined?null:s.nubeAnswers[id]===q.correct?q.ok:q.retry;
}
export function renderUnit4(section,{state:s,mode,L,T,E,recording=nubeRecording,models=unit4Models}){
 const html=(x)=>E(x);
 const text=(es,en)=>`<strong lang="es">${html(es)}</strong>${mode==='es'?'':`<span lang="en" class="secondary">${html(en)}</span>`}`;
 const link=(to,en,es)=>`<a href="#${route(to)}">${L(en,es)}</a>`;
 const control=(id,action,value,label,selected)=>`<button id="${id}" type="button" class="${selected?'primary':'ghost'}" data-action="${action}" data-value="${html(value)}" aria-pressed="${selected}">${label}</button>`;
 const menu=(items,current,action,label)=>`<div class="flow-actions" role="group" aria-label="${html(T(...label))}">${items.map(([id,en,es])=>control(action+'-'+id,action,id,L(en,es),id===current)).join('')}</div>`;
 const modelPlayer=(block,example)=>{
  const model=models[block];
  if(!model?.recording||model.text!==example)return '';
  const id='u4-model-'+block;
  return `<audio id="${id}" data-u4-model controls preload="metadata" src="${html(model.recording)}" aria-label="${html(T('Pronunciation model: ','Modelo de pronunciación: ')+example)}"></audio><p id="${id}-error" role="status" hidden>${L('The recording did not load. The example is still available to read.','No se ha cargado el audio. Puedes leer el ejemplo.')}</p>`;
 };
 const learnNav=()=>menu(learnMenu,s.learnBlock,'u4-block',['Choose a Learn block','Elige un bloque de Learn']);
 const labNav=()=>menu(labMenu,s.lab,'u4-lab',['Choose an Explore activity','Elige una actividad de Explore']);
 let inner;
 if(section==='communicate'||section==='play'){
  const play=section==='play',index=play?1:0,round=careRounds[index],selection=s.careChoices[index];
  const note=unit4CareNote(s,index),match=careResult(round,selection)==='match';
  inner=`<section class="panel" aria-labelledby="u4-care-title"><h2 id="u4-care-title">${play?L('The shift has changed','Ha cambiado el turno'):L('Find someone to care for Coco','Busca a alguien que cuide a Coco')}</h2>
  <p>${play?L('Find a match for the new notice. A person who was free before might not fit now.','Busca a alguien para el nuevo aviso. Que una persona pudiera antes no significa que pueda ahora.'):L('Read the notice and profiles. Match the day, time and both jobs, then write to the shelter.','Lee el aviso y las fichas. Cruza día, momento y las dos tareas. Después escribe al refugio.')}</p>
  <article lang="es"><h3>Aviso del refugio ficticio</h3><p>Coco es un perro tranquilo. El <strong>${html(round.day)} por la ${html(round.time)}</strong> necesita un paseo y comida.</p></article>
  <p>${L('In pairs: one person reads out the notice; the other checks the profiles. Take turns explaining a clue.','En pareja: una persona lee el aviso y la otra revisa las fichas. Turnaos para explicar una pista.')}</p>
  <div class="catalogue-grid">${round.people.map(p=>`<article lang="es"><h3>${html(p.name)}</h3><p>${html(p.profile)}</p></article>`).join('')}</div>
  <div role="group" aria-labelledby="u4-care-q"><h3 id="u4-care-q">${L('Who can do both jobs?','¿Quién puede hacer las dos tareas?')}</h3>
  <div class="flow-actions">${round.people.map(p=>control('u4-care-'+p.id,'u4-care-choice',index+':'+p.id,p.name,p.id===selection)).join('')}</div>
  ${note?`<p id="u4-care-feedback">${L(...note)}</p>`:''}</div>
  ${play?(match?`<p>${L('Say why one other person does not fit. Which of the three clues rules them out?','Explica por qué no encaja otra persona. ¿Cuál de las tres pistas la descarta?')}</p>`: ''):`
   <p>${L('Introduce the person and say why you choose them. Use only the invented names.','Presenta a la persona y explica por qué la eliges. Usa solo los nombres inventados.')}</p>
   <p><label for="u4-care-draft">${L('Your message to the shelter','Tu mensaje al refugio')}</label></p>
   <textarea id="u4-care-draft" rows="5" maxlength="600" aria-describedby="u4-care-privacy">${html(s.careDraft)}</textarea>
   <p class="small" id="u4-care-privacy">${L('Your draft is not graded or stored. Copy it before closing this page.','El borrador no se califica ni se guarda. Cópialo antes de cerrar esta página.')}</p>
   ${control('u4-care-example','u4-care-example','toggle',L('Show a different example','Ver un ejemplo distinto'),s.careExample)}
   ${s.careExample?`<p lang="es">«Hola. Dani es el primo de Eva. Es amable. Elijo a Dani porque el jueves por la mañana pasea y alimenta a Max».</p>`:''}
   <p>${L('Before you finish: did you name the person, describe them, give the time and explain both jobs?','Antes de terminar: ¿has nombrado y descrito a la persona, indicado el momento y explicado las dos tareas?')}</p>
   <p><a id="u4-care-library" data-action="open-library" href="#library/agreement">${L('Check gender and number','Comprueba el género y el número')}</a></p>
   <p>${link('play','Try the changed shift','Prueba con el nuevo turno')}</p>`}
  </section>`;
 }else if(section==='practise'&&s.practiceView==='nube'){
  const group=(q,i)=>{
   const note=unit4NubeFeedback(s,q.id);
   return `<div role="group" aria-labelledby="u4-nube-q-${q.id}"><h4 id="u4-nube-q-${q.id}">${i}. ${L(...q.prompt)}</h4><div class="flow-actions">
   ${q.options.map((o,j)=>control('u4-nube-'+q.id+'-'+j,'u4-nube-answer',q.id+':'+j,`<span lang="es">${html(o)}</span>`,s.nubeAnswers[q.id]===j)).join('')}</div>
   ${note?`<p id="u4-nube-feedback-${q.id}">${L(...note)}</p>`:''}</div>`;
  };
  inner=`<section class="panel" aria-labelledby="u4-nube-title"><h2 id="u4-nube-title">${L('Who looks after Nube?','¿Quién cuida a Nube?')}</h2>
  ${recording?`<p>${L('Play the dialogue twice. You can pause, replay or change the speed.','Escucha el diálogo dos veces. Puedes parar, repetir o cambiar la velocidad.')}</p>
  <audio id="u4-nube-audio" data-listening="u4-nube" controls preload="metadata" src="${html(recording)}" aria-labelledby="u4-nube-title"></audio>
  <p id="u4-nube-audio-error" role="status" hidden>${L('The recording did not load. Ask someone to read it, or use the transcript as a reading activity.','No se ha cargado el audio. Pídele a alguien que lea el diálogo o usa la transcripción como actividad de lectura.')}</p>`:`  <p>${L('For this preview, ask your teacher or a partner to read the dialogue. If you are working alone, open the transcript and use it as a reading activity.','En este avance, pídele al profesor o a otra persona que lea el diálogo. Si trabajas por tu cuenta, abre la transcripción y úsala como lectura.')}</p>`}
  <h3>${L('First listen: identify the animal','Primera escucha: identifica al animal')}</h3>${group(nubeQuestions[0],1)}
  <h3>${L('Second listen: match the person and the task','Segunda escucha: relaciona a cada persona con su tarea')}</h3>${nubeQuestions.slice(1).map((q,i)=>group(q,i+2)).join('')}
  <p>${control('u4-nube-transcript','u4-nube-transcript','toggle',s.nubeTranscript?L('Hide the transcript','Oculta la transcripción'):L('Read the transcript','Lee la transcripción'),s.nubeTranscript)}</p>
  ${s.nubeTranscript?`<div lang="es" id="u4-nube-script">${nubeDialogue.map(([speaker,line])=>`<p><strong>${html(speaker)}:</strong> ${html(line)}</p>`).join('')}</div>`:''}
  <p>${link('communicate','Use these clues to choose who looks after Coco','Usa estas pistas para elegir quién cuida a Coco')}</p></section>`;
 }else if(section==='practise'){
  inner=`<section class="panel" aria-labelledby="u4-reading-title"><h2 id="u4-reading-title">${L('Two ways to talk about adoption','Dos formas de hablar de adopción')}</h2>
  <p>${L('Read both cards in Spanish. Find the clue that helped you answer.','Lee las dos tarjetas en español. Busca la pista que te ayuda a responder.')}</p>
  <p class="small">${L('Two fictional classroom examples, not live notices.','Dos ejemplos inventados para la clase, no avisos reales.')}</p>
  <div class="catalogue-grid">${adoptionCards.map(([title,copy])=>`<article lang="es"><h3>${html(title)}</h3><p>${html(copy)}</p></article>`).join('')}</div>
  ${readingQuestions.map((q,i)=>{
   const note=unit4ReadingFeedback(s,'u4-reading-answer',String(i));
   const hint=control('u4-reading-hint-'+i,'u4-reading-hint',String(i),L('Reading clue','Pista de lectura'),s.readingHints[i]);
   return `<div role="group" aria-labelledby="u4-reading-q-${i}"><h3 id="u4-reading-q-${i}">${i+1}. ${L(...q.q)}</h3><div class="flow-actions">${q.options.map((o,j)=>control('u4-reading-answer-'+i+'-'+j,'u4-reading-answer',i+':'+j,`<span lang="es">${html(o)}</span>`,s.readingAnswers[i]===j)).join('')}</div>
   <p>${hint}</p>${s.readingHints[i]?`<p>${L(...q.hint)}</p>`:''}${note?`<p id="u4-reading-feedback-${i}">${L(...note)}</p>`:''}</div>`;
  }).join('')}
  <div role="group" aria-labelledby="u4-reading-compare"><h3 id="u4-reading-compare">${L('Compare the two cards','Compara las dos tarjetas')}</h3>
  <p>${L('Which card mainly announces an event, and which mainly introduces one animal?','¿Qué tarjeta se usa sobre todo para anunciar una jornada y cuál para presentar a un animal?')}</p>
  ${control('u4-reading-model','u4-reading-model','toggle',L('Compare with a model','Compara con un modelo'),s.readingModel)}
  ${s.readingModel?`<p>${L(...purposes)}</p>`:''}</div>
  <p><a id="u4-reading-agreement" data-action="open-library" href="#library/agreement">${L('Help: articles, gender and number','Ayuda: artículos, género y número')}</a></p><p>${link('communicate','Choose who looks after Coco','Elige quién cuida a Coco')}</p></section>`;
 }else if(section==='learn'&&s.learnBlock!=='people'){
  const b=learnBlocks[s.learnBlock],note=unit4LessonNote(s);
  inner=`${learnNav()}<section class="panel"><h2>${L(...b.label)}</h2><p>${L(...b.intro)}</p>
  <ul class="examples">${b.examples.map(([es,en])=>`<li>${text(es,en)}${modelPlayer(s.learnBlock,es)}</li>`).join('')}</ul>
  <div role="group" aria-labelledby="u4-block-question"><h3 id="u4-block-question" lang="es">${html(b.question)}</h3><div class="flow-actions">${b.options.map((o,i)=>control('u4-learn-answer-'+i,'u4-learn-answer',String(i),`<span lang="es">${html(o)}</span>`,s.lessonAnswers[s.learnBlock]===i)).join('')}</div></div>
  <p>${note?L(...note):''}</p><p>${link('explore','Take the pattern to Explore','Prueba la estructura en Explore')}</p>${s.learnBlock==='pets'?`<p>${link('practise','Read two adoption cards','Lee dos tarjetas de adopción')}</p>`:''}</section>`;
 }else if(section==='learn'){
  inner=`${learnNav()}<section class="panel" aria-labelledby="u4-people"><h2 id="u4-people">${L("Mara’s people","La gente de Mara")}</h2><p>${L('Read what each person says.','Lee lo que dice cada persona.')}</p><div class="catalogue-grid">${profiles.map(p=>`<article><h3>${p.name}</h3><p>${text(p.phrase,p.en)}</p>${modelPlayer('people',p.phrase)}</article>`).join('')}</div>
  <div role="group" aria-labelledby="u4-question"><h3 id="u4-question" lang="es">¿Quién es la prima de Mara?</h3><div class="flow-actions">${profiles.slice(1).map((p,i)=>control('u4-person-'+i,'u4-person',p.name,p.name,s.learn===p.name)).join('')}</div></div>
  <p id="u4-note">${s.learn===null?'':s.learn==='Inés'?L('Yes. Inés says “la prima de Mara”.','Sí. Inés dice «la prima de Mara».'):L('Read the cards again. Look for “la prima”.','Vuelve a leer las fichas. Busca «la prima».')}</p>
  <p>${link('explore','Explore articles with Coco and Nube','Explora los artículos con Coco y Nube')}</p></section>`;
 }else if(section==='explore'&&s.lab==='possessives'){
  const p=unit4Possession(s);
  inner=`${labNav()}<section class="panel"><h2>${L('One owner, one or more pets','La misma persona, una o más mascotas')}</h2>
  <p>${L('Keep the owner and speaker the same. Change the number first. Then change the owner. Watch what happens to the possessive.','Mantén el dueño y la persona que habla. Cambia primero cuántas mascotas hay. Cambia después el dueño. Observa qué le pasa al posesivo.')}</p>
  ${menu([['one','One dog','Un perro'],['two','Two dogs','Dos perros']],s.possessive.number,'u4-number',['Number of animals','Número de animales'])}
  ${menu([['Mara','Mara owns the pets','Las mascotas son de Mara'],['Inés','Inés owns the pets','Las mascotas son de Inés']],s.possessive.owner,'u4-owner',['Choose the owner','Elige al dueño'])}
  ${menu([['other','Someone else speaks','Habla otra persona'],['owner','The owner speaks','Habla quien tiene las mascotas']],s.possessive.speaker,'u4-speaker',['Choose the speaker','Elige quién habla'])}
  <p lang="es">${html(p.explicit)} <strong id="u4-possessive-output">${html(p.sentence)}</strong></p>
  <p>${L('Su and sus don’t tell you the owner’s name. If it isn’t clear, use de + name.','Su y sus no dicen quién es el dueño. Si no está claro, usa de + nombre.')}</p>
  <p><a id="u4-agreement" data-action="open-library" href="#library/agreement">${L('Help: articles, gender and number','Ayuda: artículos, género y número')}</a></p></section>`;
 }else if(section==='explore'){
  const x=scenes[s.scene],notes=unit4Feedback(s);
  inner=`${labNav()}<section class="panel"><h2>${L('Meet an animal. Then refer to it again.','Presenta un animal. Después, vuelve a hablar de él.')}</h2>
  <div class="flow-actions" role="group" aria-label="${html(T('Choose a scene','Elige una escena'))}">${Object.entries(scenes).map(([id,y])=>control('u4-scene-'+id,'u4-scene',id,y.name,s.scene===id)).join('')}</div>
  <p>${L('Try an article in each sentence. Both sentences are about the same animal. You can try again.','Prueba un artículo en cada frase. Las dos frases hablan del mismo animal. Puedes volver a intentarlo.')}</p>
  ${[0,1].map(i=>{const a=s.answers[s.scene][i]??'___';const words=i===0?`Hay ${a} ${x.noun} ${x.place}.`:`${a==='___'?a:a[0].toUpperCase()+a.slice(1)} ${x.noun} se llama ${x.name}.`;
    return `<div role="group" aria-labelledby="u4-sentence-${i}"><h3 id="u4-sentence-${i}" lang="es">${html(words)}</h3><div class="flow-actions">${['un','una','el','la'].map(v=>control('u4-article-'+i+'-'+v,'u4-article',i+':'+v,`<span lang="es">${v}</span>`,a===v)).join('')}</div><p id="u4-note-${i}">${notes[i]?L(...notes[i]):''}</p></div>`;
  }).join('')}
  <p><a id="u4-agreement" data-action="open-library" href="#library/agreement">${L('Help: articles, gender and number','Ayuda: artículos, género y número')}</a></p></section>`;
 }else{
  inner=`<section class="panel"><h2>${L('Introduce the people around Mara','Presenta a la gente de Mara')}</h2><p>${L('Meet friends, family and pets. Then explore articles and possessives before the care mission.','Conoce a amigos, familiares y mascotas. Después, explora los artículos y los posesivos antes de la misión de cuidado.')}</p><p>${link('learn','Start Learn A','Empieza Learn A')}</p></section>`;
 }
 return `<div class="page"><div class="breadcrumb"><a href="#${courseHash('1st-year')}">1st Year</a> / <span lang="es">Mi gente</span></div>
 <nav class="step-nav" aria-label="${html(T('Unit 4 sections','Secciones de la Unidad 4'))}">${tabs.map(([id,en,es])=>`<a href="#${route(id)}"${id===section?' aria-current="page"':''}>${L(en,es)}</a>`).join('')}</nav>
 <div class="section-title"><p class="eyebrow">${L('Unit 4 · Prototype','Unidad 4 · Prototipo')}</p><h1 lang="es">Mi gente</h1></div>
 ${section==='practise'?menu(practiceMenu,s.practiceView,'u4-practice',['Choose a Practise activity','Elige una actividad de Practise']):''}
 ${inner}</div>`;
}
