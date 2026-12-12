const root='#course/2nd-year/unit/2y-u1/';
export const fridayClubs=[
 {name:'Baloncesto',time:'13:00',place:'Pista',gear:'zapatillas',note:'Trae zapatillas.'},
 {name:'Música',time:'13:10',place:'Biblioteca',gear:'auriculares',note:'Trae auriculares.'},
 {name:'Baile',time:'13:10',place:'Gimnasio',gear:null,note:'No necesitas material.'}
];
const cards={
 A:'El viernes solo puedo a las 13:00. Tengo zapatillas y auriculares. Me gusta jugar al baloncesto.',
 B:'El viernes puedo a las 13:00 y a las 13:10. Tengo zapatillas, pero no tengo auriculares. Me gusta escuchar música.'
};
const change='Ya no puedo a las 13:00. Ahora solo puedo a las 13:10.';
export const newFriday=()=>({role:'',drafts:{A:'',B:'',solo:''}});
export function fridayChoices(round=0){
 const aTime=round===0?'13:00':'13:10';
 const bGear=round===2?['zapatillas','auriculares']:['zapatillas'];
 return fridayClubs.filter(c=>c.time===aTime&&(!c.gear||bGear.includes(c.gear))&&!(round===2&&c.name==='Baile'));
}
export function fridayUI({L,T,E},state,overview=false){
 const h=(en,es)=>L(en,es);
 const control=(name,label,active)=>'<button type="button" class="ghost" data-action="friday-role" data-value="'+name+'" aria-pressed="'+active+'">'+label+'</button>';
 const spanish=(s,id='')=>'<p lang="es"'+(id?' id="'+id+'"':'')+'>'+s+'</p>';
 const head='<div class="section-title"><p class="eyebrow">2nd Year · '+h('Unit 1','Unidad 1')+'</p><h1 lang="es">'+(overview?'Mis pasatiempos':'Clubes del viernes')+'</h1></div>';
 if(overview)return '<div class="page">'+head+'<section class="panel"><h2>'+h('Communicate','Comunica')+'</h2><p>'+h('Choose a Friday club with your partner. Then change your plan when new information arrives. This is a preview of one activity, not the full unit.','Elegid un club del viernes y cambiad el plan cuando llegue información nueva. Es la vista previa de una actividad, no de toda la unidad.')+'</p><a class="primary" href="'+root+'communicate">'+h('Open Friday clubs','Abrir Clubes del viernes')+'</a></section></div>';
 const s=state.role, solo=s==='solo';
 const card=(role)=>'<section class="panel friday-card" aria-label="'+E(T('Card '+role,'Tarjeta '+role))+'"><h3>'+h('Card '+role,'Tarjeta '+role)+'</h3>'+spanish(cards[role],'friday-card-'+role)+'</section>';
 const stage= s? (solo?card('A')+card('B'):card(s)):'<p>'+h('Choose one role on each device. Keep your screen to yourself.','Elegid un papel en cada dispositivo. No enseñéis vuestra pantalla.')+'</p>';
 const changed=(s==='A'||solo)?'<details class="friday-screen"><summary>'+h('Change card: open only when your teacher says','Cambio: abre la tarjeta solo cuando lo indique tu profesor o profesora')+'</summary>'+spanish(change)+'</details>':'';
 const privacy=solo?'<p>'+h('This is writing practice, not a partner speaking task. Write what B says after hearing the change.','Es práctica escrita, no una tarea oral. Escribe qué dice B al enterarse del cambio.')+'</p>':'';
 const timetable='<div class="catalogue-grid">'+fridayClubs.map(c=>'<article class="panel"><h3 lang="es">'+c.name+'</h3>'+spanish(c.time+' · '+c.place)+spanish(c.note)+'</article>').join('')+'</div>';
 return '<div class="page friday-task">'+head+
 '<nav class="step-nav friday-screen" aria-label="'+E(T('Unit sections','Secciones de la unidad'))+'"><a href="'+root+'overview">'+h('Unit overview','Inicio de la unidad')+'</a><a href="'+root+'communicate" aria-current="page">'+h('Communicate','Comunica')+'</a></nav>'+
 '<section><h2>'+h('Friday timetable','Horario del viernes')+'</h2>'+timetable+'</section>'+
 '<section><h2>'+h('1. Choose your role','1. Elige tu papel')+'</h2><div class="flow-actions friday-screen">'+control('A',h('Card A','Tarjeta A'),s==='A')+control('B',h('Card B','Tarjeta B'),s==='B')+control('solo',h('Working alone','Trabajo individual'),solo)+(s?'<button type="button" class="ghost" data-action="friday-print">'+h('Print the cards on this screen','Imprimir las tarjetas de esta pantalla')+'</button>':'')+'</div>'+stage+privacy+'</section>'+
 '<section class="panel"><h2>'+h('2. Agree and explain','2. Acordad el plan y explicadlo')+'</h2><ol>'+
 '<li>'+h('Each person asks and answers about a time or a piece of equipment. Agree on a club and give a reason for rejecting each other club.','Cada persona pregunta y responde sobre la hora o el material. Elegid un club y dad un motivo para descartar cada uno de los otros dos.')+'</li>'+
 '<li lang="es">B puede ir a las 13:10. Para ir a música, ¿qué le falta a B?</li>'+
 '<li>'+h('When your teacher signals, A shares the change aloud. Update the activity, time and place. Tell another pair why the plan changed.','Cuando lo indique el profesorado, A cuenta el cambio en voz alta. Cambiad la actividad, la hora y el lugar. Explicad a otra pareja por qué cambió el plan.')+'</li></ol>'+changed+
 '<details class="friday-screen"><summary>'+h('Useful phrases','Frases útiles')+'</summary>'+spanish('¿Puedes a las…? ¿Tienes…? No puedo a las… No tengo… Elegimos… porque…')+'</details>'+
 '<div class="friday-screen"><label for="friday-draft">'+h('Your plan and why it changed','Vuestro plan y por qué cambió')+'</label><textarea id="friday-draft" maxlength="1600" rows="5">'+E(state.drafts[s])+'</textarea><p class="small">'+h('Notes stay here until you refresh or close the page.','Las notas se conservan hasta que recargues o cierres la página.')+'</p></div></section></div>';
}
