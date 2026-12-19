import {aulaSections,inlineLabel} from './el-aula.mjs';
import {unitHash} from './catalogue.mjs';
import {homes,items,listening,plans} from './data/unit5.mjs';

const hash=section=>unitHash(section,'1st-year','5');
export const newUnit5State=()=>({role:'solo',drafts:{solo:'',host:'',visitor:''},position:'encima',answers:{},checked:new Set()});
const options = [
 ['host','A · Host','A · Anfitrión/a'],
 ['visitor','B · Visitor','B · Visita'],
 ['solo','On my own','Individual']
];
const samples=[
 ['A · Origen y domicilio','Soy de Valparaíso y vivo en Santiago de Chile.','I’m from Valparaíso and I live in Santiago, Chile.'],
 ['B · La casa','En casa hay una cocina. La cocina está al lado del salón.','There’s a kitchen at home. The kitchen is next to the living room.'],
 ['C · El plano','El baño está enfrente de la entrada. La mochila está debajo de la mesa.','The bathroom is opposite the entrance. The backpack is under the table.'],
 ['D · Vivir y comer','Yo vivo en Santiago. Tú vives en Dublín. Álex vive en Dublín. Yo como; tú comes; Sofía come.','Compare I, you and the third person with vivir (live) and comer (eat).']
];

export function unit5UI(section,{L,T,E,mode},state){
 const s=(es)=>`<span lang="es">${E(es)}</span>`;
 const b=(en,es)=>inlineLabel(mode,E,en,es);
 const link=(section,en,es)=>`<a href="#${hash(section)}">${b(en,es)}</a>`;
 const panel=(title,body)=>`<section class="panel"><h2>${title}</h2>${body}</section>`;
 const check=id=>{
  const [en,es,choices,correct,hintEn,hintEs]=items[id];
  const answer=state.answers[id];
  const feedback=state.checked.has(id)?answer===correct?L('That fits.','Encaja.'):L(hintEn,hintEs):'';
  return `<form class="u5-question" data-u5-check="${id}">
    <label for="u5-answer-${id}">${L(en,es)}</label>
    <div class="flow-actions"><select id="u5-answer-${id}" required><option value="">${E(T('Choose…','Elige…'))}</option>${choices.map(c=>`<option value="${E(c)}" lang="es"${answer===c?' selected':''}>${E(c)}</option>`).join('')}</select>
    <button class="ghost" type="submit">${b('Check','Comprobar')}</button></div>
    <p id="u5-feedback-${id}" role="status">${feedback}</p></form>`;
 };
 const floor=(id)=>{
  const plan=plans[id];
  return `<table class="u5-floor"><caption>${s(id==='S'?'Plano S · Santiago de Chile':'Plano D · Dublín')}<br>${L('Read from left to right as you enter.','Lee de izquierda a derecha tal como entras.')}</caption>
   <thead><tr><td></td>${[['Left','Izquierda'],['Middle','Centro'],['Right','Derecha']].map(([en,es])=>`<th scope="col">${b(en,es)}</th>`).join('')}</tr></thead>
   <tbody>${plan.grid.map((row,i)=>`<tr><th scope="row">${i?b('Near row','Fila de entrada'):b('Far row','Fila del fondo')}</th>${row.map(room=>`<td lang="es">${E(homes[room][1])}${room===plan.mochila.habitación?`<small>sofá · mochila ${E(plan.mochila.posición)} de la mesa</small>`:''}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
 };
 const links=`<nav class="step-nav" aria-label="${E(T('Unit sections','Apartados de la unidad'))}">${aulaSections.map(([id,en,es],i)=>`<a href="#${hash(id)}"${id===section?' aria-current="page"':''}>${i+1}. ${b(en,es)}</a>`).join('')}</nav>`;
 const languageHelp=`<a href="#library/agreement" id="u5-library" data-action="open-library">${b('Library: articles, gender and number','Biblioteca: artículos, género y número')}</a>`;
 let content='';
 switch(section){
 case 'unit':
  content=panel(b('Help your visitor','Orienta a una visita'),`<p>${L('Work out where Sofía lives, read a floor plan and give a visitor two useful directions. All people and homes are fictional.','Averigua dónde vive Sofía, interpreta un plano y da dos indicaciones útiles a una visita. Las personas y viviendas son ficticias.')}</p><p>${link('learn','Start in Learn','Empieza en Learn')}</p>`);
  break;
 case 'learn':
  content=samples.map(([title,es,en],i)=>panel(s(title),`<p><strong>${s(es)}</strong></p>${mode!=='es'?`<p lang="en">${E(en)}</p>`:''}${i===0?`${check('origin')}${check('residence')}<p><strong>${s('Álex: Soy de Dublín y vivo en Dublín.')}</strong></p><p>${L('Sometimes the two answers are the same. The questions still ask different things.','A veces las dos respuestas coinciden. Las preguntas siguen pidiendo datos distintos.')}</p>${check('fixResidence')}`:i===1?`<p>${['la entrada|entrance','la cocina|kitchen','el salón|living room','el baño|bathroom','el dormitorio|bedroom','la mesa|table','la silla|chair','la cama|bed','el sofá|sofa'].map(item=>{const [es,en]=item.split('|');return `<span class="tag">${s(es)}${mode!=='es'?` <span lang="en">(${en})</span>`:''}</span>`;}).join(' ')}</p><p>${s('Una cocina pequeña → dos cocinas pequeñas. Mi habitación → mis habitaciones.')}</p>`:i===2?floor('S'):`<p>${s('Vivo / vives / vive · Como / comes / come')}</p><p>${link('explore','Try the change of speaker','Prueba el cambio de persona')}</p>`}`)).join('');
  break;
 case 'explore':
  content=panel(b('Introduce, locate or describe','Presenta, localiza o describe'),floor('S')+['introduce','locate','describe'].map(check).join(''))+
   panel(b('Move the book, keep the table','Mueve el libro, mantén la mesa'),`<p>${L('Choose a position. What part of the sentence changes?','Elige una posición. ¿Qué parte de la frase cambia?')}</p><div class="flow-actions">${['encima','debajo'].map(v=>`<button id="u5-position-${v}" class="ghost" data-action="u5-position" data-value="${v}" aria-pressed="${v===state.position}" lang="es">${v}</button>`).join('')}</div><p role="status">${s('El libro está ')}<strong lang="es">${state.position}</strong>${s(' de la mesa.')}</p>`);
  content+=panel(b('Same visit, different speaker','La misma visita, cambia la persona'),`
    <p>${L('Álex is in Dublín. He sends Sofía a message and then passes on her reply. Watch the ending as he changes from talking about himself to asking Sofía and then talking about her.','Álex está en Dublín. Envía un mensaje a Sofía y luego transmite su respuesta. Fíjate en la terminación: primero habla de sí mismo, después pregunta a Sofía y al final habla de ella.')}</p>
    ${['speakHome','askHome','reportHome','reportMeal'].map(check).join('')}
    <p>${L('Now change roles. You are Sofía. Answer in two short sentences: say which city you live in and whether you eat in the living room or the kitchen. Use the fictional clues. Then ask Álex one question about his home or where he eats. Do this aloud or in your notebook.','Ahora cambia de papel: eres Sofía. Responde con dos frases breves: di en qué ciudad vives y si comes en el salón o en la cocina. Usa las pistas ficticias. Después haz una pregunta a Álex sobre dónde vive o dónde come. Hazlo en voz alta o en el cuaderno.')}</p>
    <details><summary>${b('Compare after you try','Compara después de intentarlo')}</summary>
      <p>${s('Vivo en Santiago y como en el salón. ¿Tú comes en la cocina?')}</p>
      <p>${L('Your question may use «vives» or «comes». Check who is speaking and who is being asked.','Tu pregunta puede usar «vives» o «comes». Comprueba quién habla y a quién se dirige.')}</p>
    </details>`);
  break;
 case 'practise':
  content=panel(b('Two homes, two clues','Dos viviendas, dos pistas'),
    `<p>${L('Compare these two fictional examples, not housing in either country as a whole.','Compara estos dos ejemplos ficticios, no las viviendas de cada país en general.')}</p>
    <p>${s('S · Vivo en Santiago de Chile. En mi casa hay una cocina pequeña. La cocina está al lado del salón. El baño está enfrente de la entrada.')}</p>
    <p>${s('D · Vivo en Dublín. La cocina está enfrente de la entrada. En el salón hay un sofá y una mesa. Mi mochila está encima de la mesa.')}</p>${check('reading')}
    <ol>
      <li>${L('From text D, write or say the shortest phrase that proves where the kitchen is. Include the reference point.','Del texto D, escribe o di el fragmento más breve que demuestra dónde queda la cocina. Incluye el punto de referencia.')}</li>
      <li>${L('From text S, find a different clue about the kitchen. What room does it name? Use both clues to explain one difference to a partner.','En el texto S, busca otra pista sobre la cocina. ¿Qué habitación menciona? Usa las dos pistas para explicar una diferencia a tu compañero.')}</li>
    </ol>
    <details><summary>${b('Compare after giving your evidence','Compara después de dar tus pistas')}</summary>
      <p>${s('D: enfrente de la entrada. S: al lado del salón.')}</p>
      <p>${L('In both cases the clue works because it refers to a place the visitor can find.','En los dos casos la pista funciona porque señala un lugar que la visita puede encontrar.')}</p>
    </details>`)+
   panel(s('Una visita a casa de Sofía'),
    `<p class="notice">${L('Teacher or partner read-aloud in this draft. The recording is not available yet.','Lectura en voz alta por el profesor o un compañero en este borrador. La grabación aún no está disponible.')}</p>
    <h3>${b('First listen · city and object','Primera escucha · ciudad y objeto')}</h3>${['city','object'].map(check).join('')}
    <h3>${b('Second listen · locations','Segunda escucha · lugares')}</h3>
    <p>${L('Choose from the dialogue first. Open the plan afterwards to check.','Elige según el diálogo. Abre el plano después para comprobar.')}</p>
    ${['bath','kitchen','bag'].map(check).join('')}
    <details><summary>${b('Open plan S','Abrir plano S')}</summary>${floor('S')}</details>
    <details><summary>${b('Read-aloud script / transcript','Guion de lectura / transcripción')}</summary>
    ${listening.map(([who,line])=>`<p lang="es"><strong>${who}:</strong> ${line}</p>`).join('')}</details>`);
  break;
 case 'communicate':
  content=panel(b('A visitor needs two directions','Una visita necesita dos indicaciones'),`
    <p>${L('Choose a role on each device. Keep the plan hidden until the visitor repeats both directions.','Elegid un papel por dispositivo. No enseñéis el plano a la visita hasta que repita las dos indicaciones.')}</p>
    <div class="flow-actions">${options.map(([id,en,es])=>`<button id="u5-role-${id}" class="ghost" data-action="u5-role" data-value="${id}" aria-pressed="${state.role===id}">${b(en,es)}</button>`).join('')}</div>
    ${state.role==='visitor'?`<p>${s('Estoy en la entrada. Necesito encontrar el baño y la mochila.')}</p><p>${s('¿Dónde está…? Entonces…, ¿verdad?')}</p>`:floor('S')}
    <p>${state.role==='solo'?L('Write 3–4 sentences and add one question a visitor might ask.','Escribe 3–4 frases y añade una pregunta que podría hacer la visita.'):L('Ask and answer about both places. The visitor repeats where the bathroom is and where the backpack is before checking the plan. Then write 3–4 sentences to leave a useful note.','Preguntad y responded por los dos lugares. La visita repite dónde están el baño y la mochila antes de comprobarlo con el plano. Después, escribe 3–4 frases para dejar una nota útil.')}</p>
    <details><summary>${b('Writing help: hay, está, es','Ayuda para escribir: hay, está, es')}</summary>
      <ul>
        <li>${s('En casa hay una cocina.')} ${L('(introduces something)','(presenta algo)')}</li>
        <li>${s('La cocina está al lado del salón.')} ${L('(says where it is)','(dice dónde está)')}</li>
        <li>${s('La cocina es pequeña.')} ${L('(describes it)','(lo describe)')}</li>
      </ul>
      <p>${L('Use the bathroom or the backpack in your own example. Which pattern helps you give directions?','Usa el baño o la mochila en tu propio ejemplo. ¿Qué modelo te sirve para dar indicaciones?')}</p>
    </details>
    <label for="u5-draft">${b('My fictional note','Mi nota ficticia')}</label>
    <textarea id="u5-draft" rows="5" spellcheck="false" lang="es">${E(state.drafts[state.role])}</textarea>
    <p class="small">${L('Use no real names or addresses. Your draft is kept only until you reload or close this tab.','No uses nombres reales ni direcciones. El borrador dura hasta que recargas o cierras esta pestaña.')}</p>
    <ul class="small"><li>${L('I used two different references.','He usado dos referencias distintas.')}</li><li>${L('My partner can find both places.','Mi compañero puede encontrar los dos lugares.')}</li></ul>
    <p>${languageHelp}</p>`);
  break;
 case 'play':
  content=panel(b('The clue has changed','Ha cambiado la pista'),`
    <p>${L('The visitor is now in home D. Keep the note that still works. Rewrite the other, then answer the new question.','La visita llega ahora a la vivienda D. Conserva la nota que todavía sirve. Corrige la otra y responde a la pregunta nueva.')}</p>
    ${floor('D')}
    <ol lang="es"><li>La mochila está en el salón.</li><li>La mochila está debajo de la mesa.</li></ol>
    ${['retain','rewrite','transfer'].map(check).join('')}
    <h3>${b('Leave two directions for the visitor','Deja dos indicaciones para la visita')}</h3>
    <p>${L('Your visitor is in the entrance of home D. Say or write two directions: where the backpack is now and which room is opposite the entrance. Keep the clue that is still useful.','La visita está en la entrada de la casa D. Di o escribe dos indicaciones: dónde está ahora la mochila y qué habitación queda enfrente de la entrada. Conserva la pista que todavía sirve.')}</p>
    <ul>
      <li>${L('With a partner: read your directions without pointing. Can your partner point to both places?','En pareja: lee tus indicaciones sin señalar. ¿Puede tu compañero señalar los dos lugares?')}</li>
      <li>${L('On your own: trace both clues on the plan. Check the room and the position of the backpack.','Individual: sigue las dos indicaciones en el plano. Comprueba la habitación y la posición de la mochila.')}</li>
    </ul>
    <details><summary>${b('Compare after giving your directions','Compara después de dar tus indicaciones')}</summary>
      <p>${s('La mochila sigue en el salón, pero ahora está encima de la mesa. La cocina está enfrente de la entrada.')}</p>
      <p>${L('Your words can be different. Both directions need to work on the plan.','Puedes usar otras palabras. Las dos indicaciones tienen que funcionar en el plano.')}</p>
    </details>`);
  break;
 }
 return `<div class="page u5"><p class="eyebrow">1st Year · ${b('Unit 5 · Development preview','Unidad 5 · Vista de desarrollo')}</p><h1 lang="es">Donde vivo</h1>${links}${content}</div>`;
}
