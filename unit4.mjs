import {courseHash,unitHash} from './catalogue.mjs';

const route=section=>unitHash(section,'1st-year','4');
const tabs=[['overview','Overview','Inicio'],['learn','Learn','Aprende'],['explore','Explore','Explora']];
const profiles=[
 {name:'Mara',phrase:'Soy Mara.',en:"I'm Mara."},
 {name:'Inés',phrase:'Soy Inés, la prima de Mara.',en:"I'm Inés, Mara's cousin."},
 {name:'Teo',phrase:'Soy Teo, el hermano de Mara.',en:"I'm Teo, Mara's brother."},
 {name:'Luz',phrase:'Soy Luz, una amiga de Mara.',en:"I'm Luz, a friend of Mara's."}
];
const scenes={
 coco:{noun:'perro',name:'Coco',place:'en el refugio',articles:['un','el'],wrong:['una','la'],specific:['Coco is the dog already introduced.','Coco es el perro del que ya estamos hablando.']},
 nube:{noun:'gata',name:'Nube',place:'en casa de Mara',articles:['una','la'],wrong:['un','el'],specific:['Nube is the cat already introduced.','Nube es la gata de la que ya estamos hablando.']}
};
export function newUnit4State(){return {scene:'coco',learn:null,answers:{coco:[null,null],nube:[null,null]}};}
export function unit4Choice(s,action,value){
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
export function renderUnit4(section,{state:s,mode,L,T,E}){
 const html=(x)=>E(x);
 const text=(es,en)=>`<strong lang="es">${html(es)}</strong>${mode==='es'?'':`<span lang="en" class="secondary">${html(en)}</span>`}`;
 const link=(to,en,es)=>`<a href="#${route(to)}">${L(en,es)}</a>`;
 const control=(id,action,value,label,selected)=>`<button id="${id}" type="button" class="${selected?'primary':'ghost'}" data-action="${action}" data-value="${html(value)}" aria-pressed="${selected}">${label}</button>`;
 let inner;
 if(section==='learn'){
  inner=`<section class="panel" aria-labelledby="u4-people"><h2 id="u4-people">${L("Mara’s people","La gente de Mara")}</h2><p>${L('Read what each person says.','Lee lo que dice cada persona.')}</p><div class="catalogue-grid">${profiles.map(p=>`<article><h3>${p.name}</h3><p>${text(p.phrase,p.en)}</p></article>`).join('')}</div>
  <div role="group" aria-labelledby="u4-question"><h3 id="u4-question" lang="es">¿Quién es la prima de Mara?</h3><div class="flow-actions">${profiles.slice(1).map((p,i)=>control('u4-person-'+i,'u4-person',p.name,p.name,s.learn===p.name)).join('')}</div></div>
  <p id="u4-note">${s.learn===null?'':s.learn==='Inés'?L('Yes. Inés says “la prima de Mara”.','Sí. Inés dice «la prima de Mara».'):L('Read the cards again. Look for “la prima”.','Vuelve a leer las fichas. Busca «la prima».')}</p>
  <p>${link('explore','Explore articles with Coco and Nube','Explora los artículos con Coco y Nube')}</p></section>`;
 }else if(section==='explore'){
  const x=scenes[s.scene],notes=unit4Feedback(s);
  inner=`<section class="panel"><h2>${L('Meet an animal. Then refer to it again.','Presenta un animal. Después, vuelve a hablar de él.')}</h2>
  <div class="flow-actions" role="group" aria-label="${html(T('Choose a scene','Elige una escena'))}">${Object.entries(scenes).map(([id,y])=>control('u4-scene-'+id,'u4-scene',id,y.name,s.scene===id)).join('')}</div>
  <p>${L('Try an article in each sentence. Both sentences are about the same animal. You can try again.','Prueba un artículo en cada frase. Las dos frases hablan del mismo animal. Puedes volver a intentarlo.')}</p>
  ${[0,1].map(i=>{const a=s.answers[s.scene][i]??'___';const words=i===0?`Hay ${a} ${x.noun} ${x.place}.`:`${a==='___'?a:a[0].toUpperCase()+a.slice(1)} ${x.noun} se llama ${x.name}.`;
    return `<div role="group" aria-labelledby="u4-sentence-${i}"><h3 id="u4-sentence-${i}" lang="es">${html(words)}</h3><div class="flow-actions">${['un','una','el','la'].map(v=>control('u4-article-'+i+'-'+v,'u4-article',i+':'+v,`<span lang="es">${v}</span>`,a===v)).join('')}</div><p id="u4-note-${i}">${notes[i]?L(...notes[i]):''}</p></div>`;
  }).join('')}
  <p><a id="u4-agreement" data-action="open-library" href="#library/agreement">${L('Help: articles, gender and number','Ayuda: artículos, género y número')}</a></p></section>`;
 }else{
  inner=`<section class="panel"><h2>${L('Introduce the people around Mara','Presenta a la gente de Mara')}</h2><p>${L('Start with friends and family. Then explore how articles introduce and pick out the same animal.','Empieza por las amistades y la familia. Después, explora cómo presentamos un animal y volvemos a hablar de él.')}</p><p>${link('learn','Start Learn A','Empieza Learn A')}</p></section>`;
 }
 return `<div class="page"><div class="breadcrumb"><a href="#${courseHash('1st-year')}">1st Year</a> / <span lang="es">Mi gente</span></div>
 <nav class="step-nav" aria-label="${html(T('Unit 4 sections','Secciones de la Unidad 4'))}">${tabs.map(([id,en,es])=>`<a href="#${route(id)}"${id===section?' aria-current="page"':''}>${L(en,es)}</a>`).join('')}</nav>
 <div class="section-title"><p class="eyebrow">${L('Unit 4 · Prototype','Unidad 4 · Prototipo')}</p><h1 lang="es">Mi gente</h1></div>
 ${inner}</div>`;
}
