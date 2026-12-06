import {courseHash,unitHash} from './catalogue.mjs';

const route=section=>unitHash(section,'1st-year','4');
const tabs=[['overview','Overview','Inicio'],['learn','Learn','Aprende'],['explore','Explore','Explora']];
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
const labMenu=[['articles','Articles','Artículos'],['possessives','Possessives','Posesivos']];

const scenes={
 coco:{noun:'perro',name:'Coco',place:'en el refugio',articles:['un','el'],wrong:['una','la'],specific:['Coco is the dog already introduced.','Coco es el perro del que ya estamos hablando.']},
 nube:{noun:'gata',name:'Nube',place:'en casa de Mara',articles:['una','la'],wrong:['un','el'],specific:['Nube is the cat already introduced.','Nube es la gata de la que ya estamos hablando.']}
};
export function newUnit4State(){return {scene:'coco',learn:null,learnBlock:'people',lab:'articles',lessonAnswers:{},possessive:{owner:'Mara',number:'one',speaker:'other'},answers:{coco:[null,null],nube:[null,null]}};}
export function unit4Choice(s,action,value){
 if(action==='u4-block'&&learnMenu.some(([id])=>id===value)){s.learnBlock=value;return true;}
 if(action==='u4-lab'&&labMenu.some(([id])=>id===value)){s.lab=value;return true;}
 if(action==='u4-learn-answer'&&Object.hasOwn(learnBlocks,s.learnBlock)&&['0','1','2'].includes(value)){s.lessonAnswers[s.learnBlock]=Number(value);return true;}
 if(action==='u4-owner'&&['Mara','Inés'].includes(value)){s.possessive.owner=value;return true;}
 if(action==='u4-number'&&['one','two'].includes(value)){s.possessive.number=value;return true;}
 if(action==='u4-speaker'&&['owner','other'].includes(value)){s.possessive.speaker=value;return true;}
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
export function renderUnit4(section,{state:s,mode,L,T,E}){
 const html=(x)=>E(x);
 const text=(es,en)=>`<strong lang="es">${html(es)}</strong>${mode==='es'?'':`<span lang="en" class="secondary">${html(en)}</span>`}`;
 const link=(to,en,es)=>`<a href="#${route(to)}">${L(en,es)}</a>`;
 const control=(id,action,value,label,selected)=>`<button id="${id}" type="button" class="${selected?'primary':'ghost'}" data-action="${action}" data-value="${html(value)}" aria-pressed="${selected}">${label}</button>`;
 const menu=(items,current,action,label)=>`<div class="flow-actions" role="group" aria-label="${html(T(...label))}">${items.map(([id,en,es])=>control(action+'-'+id,action,id,L(en,es),id===current)).join('')}</div>`;
 const learnNav=()=>menu(learnMenu,s.learnBlock,'u4-block',['Choose a Learn block','Elige un bloque de Learn']);
 const labNav=()=>menu(labMenu,s.lab,'u4-lab',['Choose an Explore activity','Elige una actividad de Explore']);
 let inner;
 if(section==='learn'&&s.learnBlock!=='people'){
  const b=learnBlocks[s.learnBlock],note=unit4LessonNote(s);
  inner=`${learnNav()}<section class="panel"><h2>${L(...b.label)}</h2><p>${L(...b.intro)}</p>
  <ul class="examples">${b.examples.map(([es,en])=>`<li>${text(es,en)}</li>`).join('')}</ul>
  <div role="group" aria-labelledby="u4-block-question"><h3 id="u4-block-question" lang="es">${html(b.question)}</h3><div class="flow-actions">${b.options.map((o,i)=>control('u4-learn-answer-'+i,'u4-learn-answer',String(i),`<span lang="es">${html(o)}</span>`,s.lessonAnswers[s.learnBlock]===i)).join('')}</div></div>
  <p>${note?L(...note):''}</p><p>${link('explore','Take the pattern to Explore','Prueba la estructura en Explore')}</p></section>`;
 }else if(section==='learn'){
  inner=`${learnNav()}<section class="panel" aria-labelledby="u4-people"><h2 id="u4-people">${L("Mara’s people","La gente de Mara")}</h2><p>${L('Read what each person says.','Lee lo que dice cada persona.')}</p><div class="catalogue-grid">${profiles.map(p=>`<article><h3>${p.name}</h3><p>${text(p.phrase,p.en)}</p></article>`).join('')}</div>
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
 ${inner}</div>`;
}
