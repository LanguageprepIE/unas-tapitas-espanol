import {welcomeCards,workshops} from '../data/communicate.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import * as content from '../data/unit1.mjs';
import * as catalogue from '../catalogue.mjs';
import * as progress from '../progress.mjs';
import * as engine from '../engine.mjs';
import * as explore from '../explore.mjs';
import * as playEngine from '../play-engine.mjs';
import * as week from '../unit2-week.mjs';
import * as journey from '../unit2-journey.mjs';
import * as day from '../unit2-day.mjs';
// A rendering harness, not a browser or an accessibility audit.
function element(){return {innerHTML:'',textContent:'',value:'',listeners:{},classList:{toggle(){}},addEventListener(k,fn){this.listeners[k]=fn;},setAttribute(){},contains(){return false;},append(){},focus(){},scrollIntoView(){},closest(){return this;},querySelector(){return null;}};}
async function harness({initialHash='',initialStorage=new Map(),blockedStorage=false}={}){const elements=new Map();const get=s=>{if(!elements.has(s))elements.set(s,element());return elements.get(s);};const document={activeElement:null,documentElement:element(),body:element(),querySelector:get,getElementById:id=>elements.get("#"+id)??null,createElement:()=>element()};const window={listeners:{},addEventListener(k,fn){this.listeners[k]=fn;},scrollTo(){}};const location={hash:initialHash};window.history={replaceState(_s,_t,hash){location.hash=hash;}};const storage=initialStorage;const localStorage={get length(){return storage.size;},key:i=>[...storage.keys()][i],getItem:k=>{if(blockedStorage)throw Error('blocked');return storage.get(k);},setItem:(k,v)=>{if(blockedStorage)throw Error('blocked');storage.set(k,v);},removeItem:k=>{if(blockedStorage)throw Error('blocked');storage.delete(k);}};const url=new URL('../app.js',import.meta.url),source=await readFile(url,'utf8');
 const imports=/^import \{([^}]+)\} from '([^']+)';\n/gm;
 const bindings=Object.fromEntries((await Promise.all([...source.matchAll(imports)].map(async ([,names,path])=>{
  const module=await import(new URL(path,url));
  return names.split(',').map(name=>{
   const [exported,local=exported]=name.trim().split(/\s+as\s+/);
   assert(Object.hasOwn(module,exported),`${path} does not export ${exported}`);
   return [local,module[exported]];
  });
 }))).flat());
 vm.runInNewContext(source.replace(imports,''),{...bindings,document,window,location,localStorage,console,setTimeout,Blob,URL});return {get,document,window,location,storage,route(id){location.hash='#'+id;window.listeners.hashchange();},mode(value){get('#mode').listeners.change({target:{value}});}};}
test('all eight views render in all three language modes without runtime failures',async()=>{const h=await harness();for(const mode of ['en','bi','es']){h.mode(mode);for(const route of ['home','learn','explore','practise','communicate','grammar','vocabulary','listening']){h.route(route);const html=h.get('#main').innerHTML;assert(html.includes('<h1>'),`${mode}/${route}`);assert(!html.includes('undefined'),`${mode}/${route}`);if(mode==='bi')assert(html.includes('lang="en"')&&html.includes('lang="es"'));}}});
test('language switches and route changes preserve text and escape entered markup',async()=>{const h=await harness();h.route('communicate');const input=h.get('#main').listeners.input;input({target:{id:'draft',value:'Hola <script>private</script>'}});input({target:{id:'reflection',value:'Puedo pedir ayuda.'}});for(const mode of ['bi','es','en']){h.mode(mode);const html=h.get('#main').innerHTML;assert(html.includes('Hola &lt;script&gt;private&lt;/script&gt;'));assert(html.includes('Puedo pedir ayuda.'));}h.route('home');h.route('communicate');assert(h.get('#main').innerHTML.includes('Hola &lt;script&gt;private&lt;/script&gt;'));});
test('a practice answer survives language switching and contextual help',async()=>{const h=await harness();h.route('practise');h.document.body.listeners.click({target:{closest:()=>({dataset:{action:'q-choice',value:'Me llamo Leo.'}})}});h.mode('es');assert(h.get('#main').innerHTML.includes('aria-pressed="true"'));h.route('grammar');h.route('practise');assert(h.get('#main').innerHTML.includes('aria-pressed="true"'));});

test('skip-to-content retains the current learning section',async()=>{const h=await harness();h.route('explore');const before=h.get('#main').innerHTML;h.route('main');assert.equal(h.get('#main').innerHTML,before);});

function click(h,action,extra={}){h.document.body.listeners.click({target:{closest:()=>({dataset:{action,...extra}})}});}
test('visiting all activities without answering never completes the practice section',async()=>{const h=await harness();h.route('practise');for(let i=0;i<content.questions.length;i++)click(h,'q-next');assert(h.get('#main').innerHTML.includes('No sections marked yet.'));});
test('attempting the full practice set records practice without a grade gate',async()=>{const h=await harness();h.route('practise');for(const q of content.questions){if(q.type==='order'){for(const token of q.answers[0].split(' '))click(h,'q-token',{index:String(q.tokens.indexOf(token))});}else if(q.type==='text'){h.get('#main').listeners.input({target:{id:'practice-answer',value:'an incorrect attempt'}});}else click(h,'q-choice',{value:q.options[0]});h.document.body.listeners.submit({target:{id:'practice-form'},preventDefault(){}});click(h,'q-next');}assert(h.get('#main').innerHTML.includes('1 of 4 sections marked as practised.'));});
test('every topic set and every question renders in all modes',async()=>{const h=await harness();for(const mode of ['en','bi','es']){h.mode(mode);for(const topic of ['all',...content.topics.map(t=>t[0]),'reading']){h.route('practise');h.get('#main').listeners.change({target:{id:'practice-topic',value:topic}});const qs=topic==='all'?content.questions:content.questions.filter(q=>q.topic===topic);for(const q of qs){const html=h.get('#main').innerHTML;assert(html.includes(q.prompt[mode==='es'?1:0]),q.id);assert(!html.includes('undefined'));if(q.reading)assert(html.includes('reading-text'));click(h,'q-next');}}}});
test('opening a learning explanation retains its revealed state when language changes',async()=>{const h=await harness();h.route('learn');click(h,'learn-check',{id:'greetings'});h.mode('es');assert(h.get('#main').innerHTML.includes(content.lessons[0].checkpoint.answer[1]));h.mode('bi');assert(h.get('#main').innerHTML.includes(content.lessons[0].checkpoint.answer[0]));});
test('a filtered answer survives switching topics and returning',async()=>{const h=await harness();h.route('practise');h.get('#main').listeners.change({target:{id:'practice-topic',value:'age'}});click(h,'q-choice',{value:'tengo'});h.get('#main').listeners.change({target:{id:'practice-topic',value:'greetings'}});h.get('#main').listeners.change({target:{id:'practice-topic',value:'age'}});assert(h.get('#main').innerHTML.includes('data-value="tengo" aria-pressed="true"'));});
test('optional detail is closed initially and retains its state across language switches',async()=>{const h=await harness();h.route('learn');assert(h.get('#main').innerHTML.includes('id="extra-age" hidden'));click(h,'learn-extra',{id:'age'});assert(h.get('#main').innerHTML.includes('id="extra-age" >'));h.mode('es');assert(h.get('#main').innerHTML.includes('id="extra-age" >'));assert(!h.get('#main').innerHTML.includes('**'));click(h,'learn-extra',{id:'age'});assert(h.get('#main').innerHTML.includes('id="extra-age" hidden'));});
test('listening choices and transcript visibility survive language switches',async()=>{const h=await harness();h.route('listening');assert(h.get('#main').innerHTML.includes('id="transcript-l1" hidden'));h.get('#main').listeners.change({target:{dataset:{listeningQuestion:'l1-name',recording:'l1'},value:'Sara'}});click(h,'listening-transcript',{id:'l1'});h.mode('es');assert(h.get('#main').innerHTML.includes('value="Sara" selected'));assert(h.get('#main').innerHTML.includes('id="transcript-l1" >'));click(h,'listening-check',{id:'l1'});assert(!h.get('#main').innerHTML.includes('undefined'));h.mode('bi');assert(h.get('#main').innerHTML.includes('She says Me llamo Sara.'));assert(h.get('#main').innerHTML.includes('Dice Me llamo Sara.'));});
test('a language switch restores audio position, volume and playback intent',async()=>{const h=await harness();h.route('listening');const old={dataset:{listening:'l1'},currentTime:7.25,playbackRate:1,volume:.6,muted:false,paused:false};let played=false;const next={dataset:{listening:'l1'},currentTime:0,play(){played=true;return Promise.resolve();}};let n=0;h.get('#main').querySelectorAll=()=>++n===1?[old]:[next];h.mode('bi');assert.equal(next.currentTime,7.25);assert.equal(next.volume,.6);assert.equal(next.playbackRate,.80);assert(played);});
test('leaving the listening route does not request playback on the next render',async()=>{const h=await harness();h.route('listening');const old={dataset:{listening:'l1'},currentTime:3,playbackRate:1,volume:1,muted:false,paused:false};let played=false;const next={dataset:{listening:'l1'},currentTime:0,play(){played=true;return Promise.resolve();}};let n=0;h.get('#main').querySelectorAll=()=>++n===1?[old]:[next];h.route('home');assert(!played);});
test('Explore navigation and controls respond within the existing route',async()=>{const h=await harness();h.route('explore');click(h,'ex-lab',{value:'numbers'});click(h,'ex-pick-number',{value:'20'});assert(h.get('#main').innerHTML.includes('veinte'));h.get('#main').listeners.change({target:{id:'ex-number',value:'16'}});assert(h.get('#main').innerHTML.includes('dieciséis'));click(h,'ex-lab',{value:'person'});h.get('#main').listeners.change({target:{id:'ex-person',value:'alba'}});assert(h.get('#main').innerHTML.includes('Alba <mark>tiene</mark> trece años.'));h.mode('es');assert(h.get('#main').innerHTML.includes('Alba <mark>tiene</mark> trece años.'));h.route('home');h.route('explore');assert(h.get('#main').innerHTML.includes('Alba <mark>tiene</mark> trece años.'));});
test('a failed Explore recording reveals a visible fallback',async()=>{const h=await harness();const fallback={hidden:true},audio={hidden:false,nextElementSibling:fallback,matches:s=>s==='audio[data-explore-audio]'};h.get('#main').listeners.error({target:audio});assert.equal(audio.hidden,true);assert.equal(fallback.hidden,false);});

test('Question Machine announces the actual question and feedback after either piece or a button changes',async()=>{
 const h=await harness();h.route('explore');click(h,'ex-lab',{value:'questions'});
 const change=(id,value)=>h.get('#main').listeners.change({target:{id,value}});
 change('ex-q-lead','Cuántos');let message=h.get('#announcement').textContent;
 assert(message.includes('¿Cuántos te llamas?'));assert(message.includes('Your question and answer don’t quite match.'));
 change('ex-q-tail','años tienes');message=h.get('#announcement').textContent;assert(message.includes('The question itself works'));
 click(h,'ex-q-goal',{value:'age'});assert(h.get('#announcement').textContent.includes('That works!'));
 click(h,'ex-q-punct',{value:'open'});assert(h.get('#announcement').textContent.includes('needs both'));
});

test('Play is reachable without changing academic progress and all games retain state across language switches',async()=>{
 const h=await harness();h.route('play');assert(h.get('#main').innerHTML.includes('pg-catalogue'));
 click(h,'pg-open',{value:'anagrams'});click(h,'pg-letter',{value:'0'});h.mode('bi');assert(h.get('#main').innerHTML.includes('pg-built'));h.route('unit');assert(h.get('#main').innerHTML.includes('No sections marked yet.'));h.route('play');assert(h.get('#main').innerHTML.includes('pg-workbench'));
 click(h,'pg-menu');click(h,'pg-open',{value:'alien'});click(h,'pg-alien-token',{value:'0'});click(h,'pg-alien-send');h.mode('es');assert(h.get('#main').innerHTML.includes('Hola. ¿Cómo te llamas?'));click(h,'pg-menu');click(h,'pg-open',{value:'code'});click(h,'pg-room',{value:'voices'});assert(h.get('#main').innerHTML.includes('Panel de voces en espera'));
});

test('catalogue, all courses, LC levels and U1 sections render in three modes',async()=>{
 const h=await harness();
 for(const mode of ['en','es','bi']){h.mode(mode);for(const route of ['home',...catalogue.courses.map(c=>catalogue.courseHash(c.id)),'course/lc/hl','course/lc/ol',...catalogue.sections.map(s=>catalogue.unitHash(s))]){h.route(route);const html=h.get('#main').innerHTML;assert(html.includes('<h1>'),mode+'/'+route);assert(!html.includes('undefined'));if(mode==='bi')assert(html.includes('lang="en"')&&html.includes('lang="es"'));}}
 h.mode('en');h.route('home');assert.equal((h.get('#main').innerHTML.match(/class="panel course-card"/g)??[]).length,4);
 h.route('course/1st-year');const html=h.get('#main').innerHTML;assert(html.includes('El aula'));assert(html.includes('first morning'));assert(html.includes('/unit/2/overview'));
 h.route('course/lc');assert(h.get('#main').innerHTML.includes('#course/lc/hl'));assert(h.get('#main').innerHTML.includes('#course/lc/ol'));
});
test('every generated navigation link resolves and unavailable deep links stay outside U1',async()=>{
 const h=await harness();for(const route of ['home','course/1st-year','course/2nd-year','course/3rd-year','course/lc','course/lc/hl','course/lc/ol',...catalogue.sections.map(s=>catalogue.unitHash(s))]){h.route(route);for(const region of ['#main','#nav'])for(const [,hash] of h.get(region).innerHTML.matchAll(/href="#([^"]+)"/g)){const parsed=catalogue.parseRoute(hash);assert.equal(catalogue.routeHash(parsed),hash,route+' → '+hash);}}
 for(const route of ['course/1st-year/unit/2/grammar','course/2nd-year/unit/1/play','course/lc/hl/unit/1/learn']){h.route(route);assert(!h.get('#main').innerHTML.includes('step-nav'));assert(!h.get('#main').innerHTML.includes('pg-catalogue'));assert.equal(catalogue.parseRoute(h.location.hash).kind,'course');}
});
test('navigation away and back retains answers, writing, games and U1 completion without leaking into another course',async()=>{
 const h=await harness();h.route('communicate');h.get('#main').listeners.input({target:{id:'draft',value:'Fictional draft'}});click(h,'mission-complete');h.route('play');click(h,'pg-open',{value:'anagrams'});click(h,'pg-letter',{value:'0'});
 h.route('course/2nd-year');assert(!h.get('#main').innerHTML.includes('Fictional draft'));h.route('course/lc/ol');h.route('communicate');assert(h.get('#main').innerHTML.includes('Fictional draft'));h.route('unit');assert(h.get('#main').innerHTML.includes('1 of 4 sections'));h.route('play');assert(h.get('#main').innerHTML.includes('pg-built'));
});
test('legacy U1 data migrates with checkpoints, survives reload, and is never written to a pending unit',async()=>{
 const play=playEngine.newPlayState();playEngine.updatePlay(play,'pg-open','code');play.code.terminal=true;
 const old=JSON.stringify(engine.savedSnapshot({mode:'bi',section:'play',completed:new Set(['learn','explore'])}));const storage=new Map([['tapitas-orilla-v1',old],['tapitas-play-v1',JSON.stringify(playEngine.playSnapshot(play))]]);
 let h=await harness({initialStorage:storage});assert(h.get('#main').innerHTML.includes('Your Spanish journey'));h.route('unit');assert(h.get('#main').innerHTML.includes('2 of 4 sections'));h.route('play');assert(h.get('#main').innerHTML.includes('pg-catalogue'));assert.equal(progress.loadUnitProgress({getItem:k=>storage.get(k)},'1st-year','1').play.code.terminal,true);assert(storage.has(progress.progressKey('1st-year','1')));assert.equal(storage.get('tapitas-orilla-v1'),old);
 h.route('course/1st-year/unit/2/learn');assert(!storage.has(progress.progressKey('1st-year','2')));
 h=await harness({initialStorage:storage,initialHash:'#'+catalogue.unitHash('play')});assert(h.get('#main').innerHTML.includes('pg-catalogue'));assert.equal(progress.loadUnitProgress({getItem:k=>storage.get(k)},'1st-year','1').play.code.terminal,true);
});
test('saving stays opt-in; disabling or forgetting removes only Tapitas practice, including old backups',async()=>{
 const storage=new Map([['other-app','keep']]);const h=await harness({initialStorage:storage});h.route('learn');click(h,'learn-done');assert.equal(storage.size,1);
 const toggle=checked=>h.get('#options').listeners.change({target:{id:'save-progress',checked}});toggle(true);assert(storage.has(progress.progressKey('1st-year','1')));storage.set(progress.progressKey('lc','1','hl'),'{}');storage.set('tapitas-orilla-v1','old');toggle(false);assert.deepEqual([...storage],[['other-app','keep']]);
 toggle(true);h.get('#options').close=()=>{};click(h,'forget');assert.deepEqual([...storage],[['other-app','keep']]);h.route('unit');assert(h.get('#main').innerHTML.includes('No sections marked yet.'));
});
test('blocked and corrupt storage allow learning and show the storage notice',async()=>{
 for(const args of [{blockedStorage:true},{initialStorage:new Map([['tapitas-orilla-v1','broken JSON']])}]){const h=await harness(args);h.route('learn');assert(h.get('#main').innerHTML.includes('Your first Spanish toolkit'));h.get('#options').showModal=()=>{};click(h,'options');assert(h.get('#options-content').innerHTML.includes('could not read or save practice'));}
});

test('Unit 2 Learn A works in every language mode and retains its object selection',async()=>{
 const h=await harness();h.route('course/1st-year/unit/2/learn');
 for(const mode of ['en','bi','es']){h.mode(mode);const html=h.get('#main').innerHTML;assert(html.includes('¿Qué hay en mi mochila?'));assert(html.includes('u2-scene-objects'));assert(!html.includes('pg-catalogue'));assert(!html.includes('undefined'));}
 click(h,'u2-object',{value:'pencil'});assert(h.get('#main').innerHTML.includes('id="u2-object-audio"'));
 h.mode('bi');assert(h.get('#main').innerHTML.includes('1Y_U02_AUD_OBJ_01_v1.mp3'));
 click(h,'u2-group',{value:'tools'});click(h,'u2-object',{value:'scissors'});
 assert(h.get('#main').innerHTML.includes('1Y_U02_AUD_OBJ_11_v1.mp3'));
 click(h,'u2-phrase',{value:'plural'});assert(h.get('#main').innerHTML.includes('id="u2-phrase-audio"'));
 click(h,'u2-quantity',{value:'3'});assert(h.get('#main').innerHTML.includes('Hay tres libros.'));
 click(h,'u2-check',{value:'pencil'});assert(h.get('#main').innerHTML.includes('A single pencil: <strong class="key-language" lang="es">es un lápiz</strong>.'));
 click(h,'u2-next-check');assert(h.get('#main').innerHTML.includes('1Y_U02_AUD_EXP_04_v1.mp3'));
 click(h,'u2-check',{value:'notebooks'});assert(h.get('#main').innerHTML.includes('Several notebooks: <strong class="key-language" lang="es">son unos cuadernos</strong>.'));
 h.route('course/1st-year/unit/1/learn');assert(!h.get('#main').innerHTML.includes('u2-scene-objects'));
 h.route('course/1st-year/unit/2/learn');assert(h.get('#main').innerHTML.includes('1Y_U02_AUD_OBJ_11_v1.mp3'));
});

test('Block B navigation, timetable selection, recordings and answers persist across modes without changing Block A',async()=>{
 const h=await harness();h.route('course/1st-year/unit/2/learn');click(h,'u2-object',{value:'pencil'});
 click(h,'u2b-open');assert(h.get('#main').innerHTML.includes('Mi semana escolar'));
 for(const mode of ['en','es','bi']){h.mode(mode);for(let n=0;n<5;n++){click(h,'u2b-stage',{value:String(n)});assert(!h.get('#main').innerHTML.includes('undefined'));}}
 click(h,'u2b-stage',{value:'1'});click(h,'u2b-subject',{value:'irish'});assert(h.get('#main').innerHTML.includes('1Y_U02_AUD_ASI_15_v1.mp3'));
 click(h,'u2b-stage',{value:'2'});click(h,'u2b-cell',{value:'4:1'});h.mode('en');assert(h.get('#main').innerHTML.includes('1Y_U02_AUD_ASI_04_v1.mp3'));assert(h.get('#main').innerHTML.includes('Tengo cuatro clases.'));
 click(h,'u2b-stage',{value:'4'});click(h,'u2b-answer',{value:'lunes'});h.mode('es');assert(h.get('#main').innerHTML.includes('Dice «Hoy es lunes»'));
 click(h,'u2b-back');assert(h.get('#main').innerHTML.includes('1Y_U02_AUD_OBJ_01_v1.mp3'));
 h.route('learn');assert(h.get('#main').innerHTML.includes('Tus primeras herramientas de español'));assert(!h.get('#main').innerHTML.includes('u2b-blocks'));
});

test('Learn C discovery navigation and selections survive modes while A, B and Unit 1 stay independent',async()=>{
 const h=await harness();h.route('course/1st-year/unit/2/overview');assert(h.get('#main').innerHTML.includes('data-action="u2c-open"'));
 click(h,'u2c-open');h.route('course/1st-year/unit/2/learn');
 for(const mode of ['en','es','bi']){h.mode(mode);for(let n=0;n<5;n++){click(h,'u2c-stage',{value:String(n)});assert(h.get('#main').innerHTML.includes('Learn C'));assert(!h.get('#main').innerHTML.includes('undefined'));}}
 click(h,'u2c-stage',{value:'0'});click(h,'u2c-arrival',{value:'car'});assert(h.get('#main').innerHTML.includes('Normalmente voy en coche con mi padre.'));
 click(h,'u2c-stage',{value:'1'});assert(h.get('#main').innerHTML.includes('Construye la respuesta'));assert(!h.get('#main').innerHTML.includes('u2c-mode-picks'));click(h,'u2c-say-intent',{value:'reason'});click(h,'u2c-say-step',{value:'2'});assert(h.get('#main').innerHTML.includes('Voy andando porque vivo cerca.'));assert(h.get('#main').innerHTML.includes('1Y_U02_AUD_EXP_18_v1.mp3'));assert(!h.get('#main').innerHTML.includes('1Y_U02_AUD_TRA_05_v1.mp3'));
 click(h,'u2c-stage',{value:'3'});assert(h.get('#main').innerHTML.includes('1Y_U02_AUD_EXP_20_v1.mp3'));click(h,'u2c-listen-choice',{value:'near'});assert(h.get('#main').innerHTML.includes('Vivo cerca del colegio.'));click(h,'u2c-phase',{value:'personal'});for(const [action,value] of [['u2c-transport','bus'],['u2c-distance','far'],['u2c-minutes','20']])click(h,action,{value});h.mode('es');assert(h.get('#main').innerHTML.includes('Tardo veinte minutos en llegar.'));assert(!h.get('#main').innerHTML.includes('<audio'));
 click(h,'u2b-open');assert(h.get('#main').innerHTML.includes('Learn B'));assert(!h.get('#main').innerHTML.includes('u2c-content'));
 click(h,'u2b-back');assert(h.get('#main').innerHTML.includes('u2-scene-objects'));
 click(h,'u2c-open');assert(h.get('#main').innerHTML.includes('Tardo veinte minutos en llegar.'));
 h.route('course/1st-year/unit/1/learn');assert(!h.get('#main').innerHTML.includes('u2c-content'));assert(!h.get('#main').innerHTML.includes('u2b-blocks'));
});
test('failed Learn C audio reveals a visible error without a synthetic replacement',async()=>{
 const h=await harness();const fallback={hidden:true},audio={hidden:false,nextElementSibling:fallback,matches:s=>s==='audio[data-journey-audio]'};h.get('#main').listeners.error({target:audio});assert.equal(audio.hidden,true);assert.equal(fallback.hidden,false);
});
test('Learn C prevents overlapping recordings and pauses playback on discovery changes',async()=>{
 const h=await harness();h.route('course/1st-year/unit/2/learn');click(h,'u2c-open');let pauses=0;
 const a={pause(){pauses++;},matches:s=>s==='audio[data-journey-audio]'},b={pause(){pauses++;}};
 h.get('#main').querySelectorAll=s=>s==='audio[data-journey-audio]'?[a,b]:[];
 h.get('#main').listeners.play({target:a});assert.equal(pauses,1);
 click(h,'u2c-stage',{value:'1'});assert.equal(pauses,3);
});
test('Learn D opens within Unit 2, keeps its state across modes and returns to approved blocks',async()=>{
 const h=await harness();h.route('course/1st-year/unit/2/overview');
 assert(h.get('#main').innerHTML.includes('Open Block D'));
 h.route('course/1st-year/unit/2/learn');click(h,'u2d-open');
 assert(h.get('#main').innerHTML.includes('Un día de colegio en España'));
 click(h,'u2d-stage',{value:'1'});click(h,'u2d-day',{value:'4'});
 assert(h.get('#main').innerHTML.includes('13:15'));
 h.mode('es');assert(h.get('#main').innerHTML.includes('Entrada y salida'));
 assert(h.get('#main').innerHTML.includes('D · Un día de colegio en Cádiz'));
 click(h,'u2d-stage',{value:'2'});
 const libraryClick=(id,kind)=>h.document.body.listeners.click({target:{closest:()=>({dataset:{action:'select',id},closest:()=>({dataset:{libraryKind:kind}})})}});
 assert(!h.get('#main').innerHTML.includes('class="activity-transcript"'));
 libraryClick('friday','listening');assert(!h.get('#main').innerHTML.includes('class="activity-transcript"'));
 libraryClick('monday','listening');assert(h.get('#main').innerHTML.includes('Hoy es lunes.'));
 h.mode('bi');assert(h.get('#main').innerHTML.includes('class="activity-transcript"'));
 click(h,'u2b-open');assert(h.get('#main').innerHTML.includes('Mi semana escolar'));
 click(h,'u2c-open');assert(h.get('#main').innerHTML.includes('¿Cómo voy al colegio?'));
 click(h,'u2b-back');assert(h.get('#main').innerHTML.includes('¿Qué hay en mi mochila?'));
});

test('Unit 2 Explore deep link, controls and language switching preserve all four labs without leaking into U1',async()=>{
 const h=await harness();h.route('course/1st-year/unit/2/overview');assert(h.get('#main').innerHTML.includes('href="#course/1st-year/unit/2/explore"'));
 h.route('course/1st-year/unit/2/explore');assert(h.get('#main').innerHTML.includes('u2x-stage'));
 click(h,'u2x-count',{value:'3'});click(h,'u2x-article',{value:'unos'});click(h,'u2x-form',{value:'plural'});h.mode('es');assert(h.get('#main').innerHTML.includes('Las palabras encajan'));
 click(h,'u2x-lab',{value:'preferences'});h.get('#main').listeners.change({target:{id:'u2x-pref-subject-0',value:'maths'}});assert(h.get('#main').innerHTML.includes('gustan</mark> las matemáticas'));
 click(h,'u2x-lab',{value:'timetable'});h.get('#main').listeners.change({target:{id:'u2x-time-breakDuration',value:'30'}});click(h,'u2x-finish');h.mode('bi');assert(h.get('#main').innerHTML.includes('16:10'));
 click(h,'u2x-lab',{value:'journeys'});click(h,'u2x-journey-pin');click(h,'u2x-transport',{value:'bus'});assert(h.get('#main').innerHTML.includes('El trayecto ha cambiado, pero el tiempo es el mismo'));
 h.route('course/1st-year/unit/1/explore');assert(!h.get('#main').innerHTML.includes('u2x-stage'));h.route('course/1st-year/unit/2/explore');assert(h.get('#main').innerHTML.includes('El trayecto ha cambiado, pero el tiempo es el mismo'));
 for(const mode of ['en','bi','es']){h.mode(mode);h.route('course/1st-year/unit/2/learn');assert(h.get('#main').innerHTML.includes('href="#course/1st-year/unit/2/explore"'));h.route('course/1st-year/unit/2/explore');}
});

test('timetable print button invokes native printing and style/duration selections survive language changes',async()=>{
 const h=await harness();let prints=0;h.window.print=()=>{prints++;};h.route('course/1st-year/unit/2/explore');
 click(h,'u2x-lab',{value:'timetable'});click(h,'u2x-finish');click(h,'u2x-print-style',{value:'mono'});click(h,'u2x-print');assert.equal(prints,1);h.mode('bi');assert(h.get('#main').innerHTML.includes('u2x-print-mono'));
 click(h,'u2x-lab',{value:'journeys'});h.get('#main').listeners.change({target:{id:'u2x-journey-minutes',value:'30'}});h.mode('es');assert(h.get('#main').innerHTML.includes('treinta minutos'));assert(h.get('#main').innerHTML.includes('value="30" selected'));
});

test('Communicate checks each reply in place, finishes at part four and keeps the welcome-card choice during review',async()=>{
 const h=await harness();h.route('communicate');
 const html=()=>h.get('#main').innerHTML;
 const go=action=>click(h,action);
 const choose=(action,value)=>click(h,action,{value});
 let focus;
 h.get('#comm-cards-title').focus=()=>{focus='cards';};
 h.get('#comm-encounter-title').focus=()=>{focus='encounter';};
 assert(!html().includes('id="meeting-final"'));
 choose('m-choice','Tengo trece años.');
 go('m-check');assert.match(html(),/Try a different reply/);
 go('m-next');assert.match(html(),/1 \/ 4/);
 for(const [i,turn] of content.mission.entries()){
  choose('m-choice',turn.answer);assert(!html().includes('That reply fits.'));
  go('m-check');assert.match(html(),/That reply fits/);
  assert.match(html(),new RegExp(`${i+1} / 4`));
  if(i<3)go('m-next');
 }
 assert(!html().includes('data-action="m-next"'));
 assert.match(html(),/Finish conversation/);
 go('m-finish');assert.equal(focus,'cards');
 assert.match(html(),/Find Inés’s welcome card/);
 for(const [id,name,age] of welcomeCards){
  const card=html().match(new RegExp(`data-value="${id}" aria-pressed="false">(.*?)</button>`,'s'))?.[1];
  assert(card?.includes(name)&&card.includes(String(age)));
 }
 for(const [choice,clue] of [['A','The name matches'],['C','Look closely at the name']]){
  choose('meeting-choice',choice);assert(!html().includes('id="comm-card-feedback"'));
  go('meeting-check');assert(html().includes(clue));assert(!html().includes('Card B matches both'));
 }
 choose('meeting-choice','B');go('meeting-check');
 assert.match(html(),/Card B matches both details/);
 go('meeting-review');assert.equal(focus,'encounter');assert.match(html(),/4 \/ 4/);
 go('m-back');assert.match(html(),/3 \/ 4/);
 go('m-next');go('m-finish');
 assert.match(html(),/data-value="B" aria-pressed="true"/);
 assert.match(html(),/Card B matches both details/);
});

test('Communicate offers a complete individual and partner workflow for each task and keeps private notes separate',async()=>{
 const h=await harness();h.route('communicate');
 const html=()=>h.get('#main').innerHTML;
 const set=(action,value)=>click(h,action,{value});
 const write=(id,value)=>h.get('#main').listeners.input({target:{id,value}});
 assert.match(html(),/data-value="solo" aria-pressed="true"/);
 write('draft','Private greeting');
 for(const t of workshops){
  set('comm-task',t.id);
  for(const mode of ['en','bi','es']){
   h.mode(mode);
   for(const [kind,index] of [['solo',0],['partner',1]]){
    set('comm-mode',kind);
    const actual=kind==='solo'?t.solo:t.partner;
    for(const [language,i] of [['en',0],['es',1]]){
     assert.equal(html().includes(actual[i]),mode==='bi'||mode===language);
     assert.equal(html().includes(t.check[index][i]),mode==='bi'||mode===language);
    }
    assert.equal(html().includes('id="comm-support-guests"'),kind==='solo'&&t.id==='list');
    write('comm-work',`Notes: ${t.id} ${kind}`);
   }
  }
 }
 set('comm-mode','solo');set('comm-task','list');
 assert.match(html(),/Notes: list solo/);assert(!html().includes('Notes: list partner'));
 h.route('learn');h.route('communicate');
 assert.match(html(),/Private greeting/);assert.match(html(),/Notes: list solo/);
 assert(!JSON.stringify([...h.storage]).includes('Private greeting'));
});

test('Unit 2 help is scoped to two labs, with Spanish examples and the selected support language',async()=>{
 const h=await harness();
 h.route('course/1st-year/unit/2/explore');
 const html=()=>h.get('#main').innerHTML;
 const help=()=>html().match(/<details class="context-help".*?<\/details>/s)?.[0];
 for(const [lab,id,examples,en,es] of [
  ['words','articles-gender',['el libro / los libros','la mochila / las mochilas'],'The ending does not always','La terminación no siempre'],
  ['preferences','gusta-gustan',['Me gusta el inglés.','Me gustan las matemáticas.','Me gusta estudiar español.'],'With an infinitive','Con un infinitivo']
 ]){
  click(h,'u2x-lab',{value:lab});
  for(const mode of ['en','bi','es']){
   h.mode(mode);
   const card=help();
   assert(card.includes(`data-context-help="${id}"><summary`));
   assert.equal(card.includes(en),mode!=='es');
   assert.equal(card.includes(es),mode!=='en');
   for(const ex of examples)assert(card.includes(`<strong lang="es">${ex}</strong>`));
  }
 }
 for(const lab of ['timetable','journeys']){
  click(h,'u2x-lab',{value:lab});
  assert.equal(help(),undefined);
 }
});

test('Unit 2 contextual Learn visits return to the same disclosure and preserve lab selections',async()=>{
 const h=await harness();
 const explore='course/1st-year/unit/2/explore',learn='course/1st-year/unit/2/learn';
 h.route(explore);
 const html=()=>h.get('#main').innerHTML;
 const action=(type,id)=>h.document.body.listeners.click({preventDefault(){},target:{closest:()=>({dataset:{action:type,id}})}});
 for(const [lab,help,title,change,verify] of [
  ['words','articles-gender','u2-notice-title',()=>{click(h,'u2x-count',{value:'2'});click(h,'u2x-word-pin');},/aria-pressed="true" class="selected">.*?2<\/span>|2 drawings: book/],
  ['preferences','gusta-gustan','u2b-title',()=>{h.get('#main').listeners.change({target:{id:'u2x-pref-subject-0',value:'science'}});h.get('#main').listeners.change({target:{id:'u2x-pref-sentiment-0',value:'favourite'}});click(h,'u2x-pref-level',{value:'who'});click(h,'u2x-pref-perspective',{value:'self'});},/Mi asignatura favorita es ciencias\.[\s\S]*?A mí no me <mark>gustan<\/mark> las matemáticas\./]
 ]){
  click(h,'u2x-lab',{value:lab});
  change();
  assert.match(html(),verify);
  const origin=h.get('#context-help-'+help),destination=h.get('#'+title);
  let focused;
  origin.focus=()=>{focused=help;};
  destination.focus=()=>{focused=title;};
  const disclosure={open:true,dataset:{contextHelp:help}};
  h.get('#main').querySelector=selector=>selector==='details[data-context-help]'?disclosure:null;
  action('u2-help-more',help);
  assert.equal(h.location.hash,'#'+learn);
  h.route(learn);
  assert.equal(focused,title);
  assert.match(html(),new RegExp(`id="${title}"[^>]*>.*?</h[1-6]><div class="context-help-return">`));
  h.get('#main').querySelector=()=>null;
  h.window.history.back=()=>h.route(explore);
  action('u2-help-return');
  assert.equal(focused,help);
  assert.match(html(),new RegExp(`data-context-help="${help}" open`));
  assert.match(html(),verify);
 }
 h.route(learn);
 assert(!html().includes('u2-help-return'));
});

test('Open unit from the 1st Year course replaces the course with the Unit 1 overview',async()=>{
 const h=await harness({initialHash:'#course/1st-year'});
 const main=h.get('#main');
 assert.match(main.innerHTML,/<h1><span lang="en">1st Year<\/span><\/h1>/);
 const link=main.innerHTML.match(/<a href="#([^"]+\/unit\/1\/overview)"[^>]*><span lang="en">Open unit<\/span><\/a>/);
 assert(link,'the course offers an Open unit link for Unit 1');
 h.route(link[1]);
 assert.match(main.innerHTML,/<h1><span lang="en">Your Spanish starts<br>with a hello\.<\/span><\/h1>/);
 assert.match(main.innerHTML,/<h2>01 · Hola y bienvenidos<\/h2>/);
 assert.match(main.innerHTML,new RegExp(`${workshops.length+1} communication tasks`));
 assert(!main.innerHTML.includes('class="catalogue-grid"'),'the course view was replaced');
});

test('the Unit 2 overview links all five sections and the library is on the main navigation',async()=>{
 const h=await harness({initialHash:'#course/1st-year/unit/2/overview'});
 const page=h.get('#main');
 for(const section of ['learn','explore','practise','communicate','play'])assert(page.innerHTML.includes('/unit/2/'+section));
 assert(h.get('#nav').innerHTML.includes('href="#library"'));
});

test('linked library practice restores the card draft and return focus in the new language',async()=>{
 const h=await harness(),card='course/1st-year/unit/2/communicate',id='aula-open-card-gustar';
 h.route(card);
 const main=h.get('#main');
 const input=(id,value)=>main.listeners.input({target:{id,value}});
 const link=h.get('#'+id);
 let focused=false;link.focus=()=>{focused=true;};
 input('aula-draft','El lunes: inglés. <prueba>');
 click(h,'aula-pair',{value:'B'});
 h.document.body.listeners.click({preventDefault(){},target:{closest:()=>({id,dataset:{action:'aula-resource',id:'gustar'}})}});
 assert.equal(h.location.hash,'#library/gustar');
 h.route('library/gustar');
 assert.match(main.innerHTML,/Back to my activity/);
 click(h,'aula-answer',{value:'Me gustan las ciencias.'});click(h,'aula-check');
 assert.match(main.innerHTML,/That fits\./);
 h.mode('es');assert.match(main.innerHTML,/Volver a mi actividad/);
 h.route(card);
 assert(focused);
 assert.match(main.innerHTML,/El lunes: inglés\. &lt;prueba&gt;/);
 assert.match(main.innerHTML,/id="aula-role-B" data-value="B" aria-pressed="true"/);
 assert(!JSON.stringify([...h.storage]).includes('prueba'));
});

test('the practise link returns to the same round, question and selection',async()=>{
 const h=await harness(),origin='course/1st-year/unit/2/practise';
 h.route(origin);
 click(h,'aula-round',{value:'1'});
 click(h,'aula-next');
 click(h,'aula-answer',{value:'español'});
 h.document.body.listeners.click({preventDefault(){},target:{closest:()=>({id:'aula-open-practice-week-school-week',dataset:{action:'aula-resource',id:'school-week'}})}});
 h.route('library/school-week');h.route(origin);
 assert.match(h.get('#main').innerHTML,/El martes, ¿qué clase hay a las 10:00/);
 assert.match(h.get('#main').innerHTML,/data-value="español" aria-pressed="true"/);
});

test('unit tabs have separated bilingual labels and mark the real active section',async()=>{
 const h=await harness();h.mode('bi');
 for(const [unit,sections] of [[1,['learn','explore','practise','communicate','play']],[2,['learn','explore','practise','communicate','play']]]){
  for(const section of sections){
   const route=`course/1st-year/unit/${unit}/${section}`;
   h.route(route);
   const tabs=h.get('#main').innerHTML.match(/<nav class="step-nav"[^>]*>.*?<\/nav>/)?.[0];
   assert(tabs,route);
   assert(tabs.includes('<span lang="en">Communicate</span> · <span lang="es">Comunica</span>'),route);
   assert(tabs.includes('<span lang="en">Learn</span> · <span lang="es">Aprende</span>'),route);
   assert.match(tabs,new RegExp(`href="#${route}"\\s+aria-current="page"`));
   assert.equal((tabs.match(/<a /g)??[]).length,5);
  }
 }
});

test('Learn A and B teach the foundational patterns before pupils use them, in all three modes',async()=>{
 const h=await harness(),base='course/1st-year/unit/2/';
 for(const mode of ['en','bi','es']){
  h.mode(mode);
  h.route(base+'learn');
  click(h,'u2b-back');
  let html=h.get('#main').innerHTML;
  assert(html.indexOf('id="u2-foundations-title"')>=0);
  assert(html.indexOf('id="u2-foundations-title"')<html.indexOf('class="u2-dialogues"'));
  assert(html.indexOf('class="u2-dialogues"')<html.indexOf('id="u2-check-title"'));
  for(const example of ['el día','la mano','rotulador → rotuladores','lápiz → lápices','Hay un libro / Hay tres libros','No tengo regla'])assert(html.includes(example),example);
  assert.equal(html.includes('class="key-language" lang="es"'),mode!=='es');
  click(h,'u2b-open');click(h,'u2b-stage',{value:'2'});
  assert.match(h.get('#main').innerHTML,/a las 11:15/);
  click(h,'u2b-stage',{value:'3'});
  html=h.get('#main').innerHTML;
  assert(html.indexOf('id="u2b-likes-pattern"')<html.indexOf('class="u2b-preferences"'));
  for(const example of ['Me gusta estudiar español','A Lucía le gusta la historia','A mí me gusta la historia'])assert(html.includes(example),example);
  assert(!html.includes('**'));
 }
});

test('the optional card model is unrelated to Lucía’s answers and does not replace the draft',async()=>{
 const h=await harness();h.route('course/1st-year/unit/2/communicate');
 const main=h.get('#main');
 main.listeners.input({target:{id:'aula-draft',value:'Material: una goma.'}});
 const model=main.innerHTML.match(/data-aula-details="card-starters".*?<\/details>/)[0];
 assert.match(model,/Noa va en tren/);
 assert.match(model,/A Noa le gusta la historia/);
 assert.doesNotMatch(model,/en autobús|las ciencias/);
 click(h,'aula-finish-card');
 assert.match(main.innerHTML,/Material: una goma/);
});

test('both units keep separate Communicate drafts through a library visit and warn before closing',async()=>{
 const h=await harness();
 const u1='course/1st-year/unit/1/communicate',u2='course/1st-year/unit/2/communicate';
 const main=h.get('#main');
 const input=(id,value)=>main.listeners.input({target:{id,value}});
 const warns=()=>{let warned=false;h.window.listeners.beforeunload({preventDefault(){warned=true}});return warned;};
 assert(!warns());
 h.route(u1);
 input('comm-work','Notas de Inés');
 assert(warns(),'Unit 1 workshop notes are protected on close');
 h.route(u2);
 input('aula-draft','Tarjeta de Lucía');
 h.document.body.listeners.click({preventDefault(){},target:{closest:()=>({id:'aula-open-card-gustar',dataset:{action:'aula-resource',id:'gustar'}})}});
 h.route('library/gustar');
 input('aula-note','Apuntes de gustos');
 h.mode('es');
 h.route(u2);
 assert.match(main.innerHTML,/Tarjeta de Lucía/);
 assert.doesNotMatch(main.innerHTML,/Notas de Inés/);
 input('aula-draft','');
 h.route(u1);
 assert.match(main.innerHTML,/Notas de Inés/);
 assert.doesNotMatch(main.innerHTML,/Tarjeta de Lucía/);
 input('comm-work','');
 assert(warns(),'Unit 2 library notes are protected even with both drafts cleared');
 h.route('library/gustar');
 assert.match(main.innerHTML,/Apuntes de gustos/);
 input('aula-note','');
 assert(!warns());
});

test('library links open the original Unit 1 view and the filter, focus and originating draft survive the round trip',async()=>{
 const h=await harness(),main=h.get('#main'),origin='course/1st-year/unit/2/communicate';
 h.route(origin);
 main.listeners.input({target:{id:'aula-draft',value:'No perder la tarjeta'}});
 const action=(action,details={})=>h.document.body.listeners.click({preventDefault(){},target:{closest:()=>({dataset:{action,...details},id:details.id})}});
 action('aula-resource',{id:'gustar'});h.route('library/gustar');
 assert.match(main.innerHTML,/Back to my activity/);
 h.route('library');h.get('#aula-results').querySelectorAll=()=>[];
 main.listeners.input({target:{id:'aula-search',value:'deletrear'}});
 main.listeners.change({target:{id:'aula-type',value:'listening'}});
 assert.match(h.get('#aula-results').innerHTML,/library-result-u1-listening-2/);
 assert.doesNotMatch(h.get('#aula-results').innerHTML,/library-result-u1-alphabet/);
 let focused='';
 for(const id of ['audio-l2','library-result-u1-listening-2','gustar'])h.get('#'+id).focus=()=>{focused=id;};
 h.route('library/u1-listening-2');
 assert.equal(h.location.hash,'#course/1st-year/unit/1/listening');
 assert.equal(focused,'audio-l2');assert.match(main.innerHTML,/Back to library/);
 main.listeners.change({target:{id:'l2-name',dataset:{listeningQuestion:'l2-name',recording:'l2'},value:'Alba'}});
 h.mode('es');
 assert.match(main.innerHTML,/Volver a la biblioteca/);
 h.route('library');
 assert.equal(focused,'library-result-u1-listening-2');
 assert.match(main.innerHTML,/value="deletrear"/);
 assert.match(main.innerHTML,/Volver a mi actividad/);
 h.route(origin);
 assert.equal(focused,'gustar');assert.match(main.innerHTML,/No perder la tarjeta/);
});

test('each indexed resource targets the selected original tab without changing the ordinary Unit 1 route',async()=>{
 const h=await harness(),main=h.get('#main');
 for(const [id,section,control] of [
  ['u1-age','grammar','u1-pattern-age'],['u1-names','grammar','u1-pattern-name'],
  ['u1-feelings','grammar','u1-pattern-feeling'],
  ['u1-expressions','vocabulary','u1-vocab-phrases'],['u1-numbers','vocabulary','u1-vocab-numbers'],
  ['u1-alphabet','vocabulary','u1-vocab-alphabet'],
  ['u1-listening-1','listening','audio-l1'],['u1-listening-2','listening','audio-l2']
 ]){
  h.route('library');let didFocus=false;h.get('#'+control).focus=()=>{didFocus=true;};
  h.route('library/'+id);
  assert.equal(h.location.hash,'#course/1st-year/unit/1/'+section);
  assert(didFocus,id);assert.match(main.innerHTML,/Back to library/);
 }
 h.route('course/1st-year/unit/1/grammar');click(h,'lab-kind',{kind:'feeling'});
 main.listeners.change({target:{id:'lab-value',value:'fatal',dataset:{}}});
 h.route('library');h.route('library/u1-names');h.route('library');h.route('grammar');
 assert.match(main.innerHTML,/id="u1-pattern-feeling"[^>]+aria-pressed="true"/);
 assert.match(main.innerHTML,/Estoy<\/mark> fatal/);
 assert.doesNotMatch(main.innerHTML,/Back to library/);
});

test('the library opened from Unit 1 navigation offers a return to the original activity',async()=>{
 const h=await harness();h.route('communicate');
 h.get('#main').listeners.input({target:{id:'comm-work',value:'Notas de Inés'}});
 let focused=false;h.get('#nav-library').focus=()=>{focused=true;};
 h.document.body.listeners.click({target:{closest:()=>({id:'nav-library',dataset:{action:'open-library'}})}});
 h.route('library');
 assert.match(h.get('#main').innerHTML,/href="#course\/1st-year\/unit\/1\/communicate">.*Back to my activity/);
 h.route('communicate');
 assert(focused);assert.match(h.get('#main').innerHTML,/Notas de Inés/);
});

test('Unit 4 preview exposes only implemented sections',async()=>{
 const h=await harness();
 h.route('course/1st-year');
 assert.match(h.get('#main').innerHTML,/Preview · Reading and care mission/);
 for(const mode of ['en','bi','es']){
  h.mode(mode);
  for(const s of ['overview','learn','explore','practise','communicate','play']){
   h.route('course/1st-year/unit/4/'+s);
   const html=h.get('#main').innerHTML;
   assert.match(html,/<h1 lang="es">Mi gente<\/h1>/);
   assert.match(html,new RegExp('unit/4/'+s+'" aria-current="page"'));
   assert.doesNotMatch(html,/undefined/);
  }
  h.route('course/1st-year/unit/4/learn');
  assert.equal(h.get('#main').innerHTML.includes("Mara&#39;s cousin"),mode!=='es');
 }
 for(const s of ['grammar','listening']){
  h.route('course/1st-year/unit/4/'+s);
  assert.equal(h.location.hash,'#course/1st-year');
 }
});

test('Unit 4 Learn accepts a retry and Explore keeps separate scenes through library and language changes',async()=>{
 const h=await harness({initialHash:'#course/1st-year/unit/4/learn'});
 click(h,'u4-person',{value:'Teo'});
 assert.match(h.get('#announcement').textContent,/Look for/);
 click(h,'u4-person',{value:'Inés'});
 assert.match(h.get('#announcement').textContent,/Inés says/);
 const route='course/1st-year/unit/4/explore';
 h.route(route);
 click(h,'u4-article',{value:'0:el'});
 assert.match(h.get('#main').innerHTML,/has not been introduced/);
 click(h,'u4-article',{value:'0:una'});
 assert.match(h.get('#main').innerHTML,/masculine or feminine/);
 click(h,'u4-article',{value:'0:un'});
 click(h,'u4-article',{value:'1:el'});
 assert.match(h.get('#main').innerHTML,/El perro se llama Coco/);
 click(h,'u4-scene',{value:'nube'});
 click(h,'u4-article',{value:'0:una'});
 click(h,'u4-article',{value:'1:la'});
 assert.match(h.get('#main').innerHTML,/La gata se llama Nube/);
 h.document.body.listeners.click({target:{closest:()=>({id:'u4-agreement',dataset:{action:'open-library'}})}});
 h.route('library/agreement');
 assert.match(h.get('#main').innerHTML,/Back to my activity/);
 let focused=false;h.get('#u4-agreement').focus=()=>{focused=true;};
 h.mode('es');
 h.route(route);
 assert.equal(focused,true);
 assert.match(h.get('#main').innerHTML,/La gata se llama Nube/);
 assert.match(h.get('#main').innerHTML,/Nube es la gata de la que ya estamos hablando/);
 click(h,'u4-scene',{value:'coco'});
 assert.match(h.get('#main').innerHTML,/Hay un perro en el refugio/);
 h.route('course/1st-year/unit/4/learn');
 assert.match(h.get('#main').innerHTML,/Sí. Inés dice/);
 assert.equal(h.storage.size,0);
});

test('Unit 4 Learn B through D teach different patterns and keep feedback between blocks',async()=>{
 const h=await harness({initialHash:'#course/1st-year/unit/4/learn'});
 for(const [block, wrong, right, expected] of [['pets','1','0','Nube matches'],['possession','0','1','Use sus'],['care','1','2','Paseo has']]){
  click(h,'u4-block',{value:block});
  click(h,'u4-learn-answer',{value:wrong});
  assert.doesNotMatch(h.get('#announcement').textContent,new RegExp(expected));
  click(h,'u4-learn-answer',{value:right});
  assert.match(h.get('#announcement').textContent,new RegExp(expected));
 }
 click(h,'u4-block',{value:'pets'});
 assert.match(h.get('#main').innerHTML,/Nube matches/);
 h.mode('es');
 assert.match(h.get('#main').innerHTML,/Nube encaja/);
 assert.doesNotMatch(h.get('#main').innerHTML,/Nube matches/);
});

test('Unit 4 possessives change with number and speaker, not the owner name',async()=>{
 const h=await harness({initialHash:'#course/1st-year/unit/4/explore'});
 click(h,'u4-lab',{value:'possessives'});
 assert.match(h.get('#main').innerHTML,/Es el perro de Mara.*Es su perro/);
 click(h,'u4-number',{value:'two'});
 assert.match(h.get('#announcement').textContent,/Son sus perros/);
 click(h,'u4-owner',{value:'Inés'});
 assert.match(h.get('#announcement').textContent,/Son los perros de Inés\. Son sus perros/);
 click(h,'u4-speaker',{value:'owner'});
 assert.match(h.get('#announcement').textContent,/Son mis perros/);
 click(h,'u4-number',{value:'one'});
 assert.match(h.get('#announcement').textContent,/Es mi perro/);
 click(h,'u4-lab',{value:'articles'}); click(h,'u4-lab',{value:'possessives'});
 assert.match(h.get('#main').innerHTML,/Es el perro de Inés.*Es mi perro/);
});

test('Unit 4 reading leaves source cards in Spanish, with hints, retries and optional comparison',async()=>{
 const route='course/1st-year/unit/4/practise';
 const h=await harness({initialHash:'#'+route});
 for(const mode of ['en','bi','es']){
  h.mode(mode);
  const html=h.get('#main').innerHTML;
  assert.match(html,/<article lang="es">.*Hay perros y gatos/);
  assert.match(html,/<article lang="es">.*Vive con una familia de acogida/);
  assert.doesNotMatch(html,/There are dogs and cats/);
 }
 h.mode('en');
 click(h,'u4-reading-hint',{value:'0'});
 assert.match(h.get('#announcement').textContent,/sentence with hay/);
 click(h,'u4-reading-answer',{value:'0:0'});
 assert.match(h.get('#announcement').textContent,/Reread/);
 click(h,'u4-reading-answer',{value:'0:1'});
 assert.match(h.get('#announcement').textContent,/links both animals/);
 click(h,'u4-reading-answer',{value:'1:2'});
 assert.match(h.get('#announcement').textContent,/foster family/);
 assert.doesNotMatch(h.get('#main').innerHTML,/its main purpose is/);
 click(h,'u4-reading-model',{value:'toggle'});
 assert.match(h.get('#announcement').textContent,/its main purpose is/);
 h.document.body.listeners.click({target:{closest:()=>({id:'u4-reading-agreement',dataset:{action:'open-library'}})}});
 h.route('library/agreement');
 let focused=false;h.get('#u4-reading-agreement').focus=()=>{focused=true;};
 h.mode('es');
 h.route(route);
 assert.equal(focused,true);
 assert.match(h.get('#main').innerHTML,/La palabra «y» une/);
 assert.match(h.get('#main').innerHTML,/A también menciona a Coco/);
 assert.equal(h.storage.size,0);
});

test('Unit 4 care mission and changed shift have distinct choices and feedback',async()=>{
 const h=await harness({initialHash:'#course/1st-year/unit/4/communicate'});
 assert.doesNotMatch(h.get('#main').innerHTML,/Dani es el primo/);
 click(h,'u4-care-choice',{value:'0:teo'});
 assert.match(h.get('#announcement').textContent,/time of day/);
 click(h,'u4-care-choice',{value:'0:luz'});
 assert.match(h.get('#announcement').textContent,/both jobs/);
 click(h,'u4-care-choice',{value:'0:ines'});
 assert.match(h.get('#announcement').textContent,/both jobs match/);
 h.get('#main').listeners.input({target:{id:'u4-care-draft',value:'Hola <prueba>'}});
 click(h,'u4-care-example',{value:'toggle'});
 assert.match(h.get('#main').innerHTML,/Dani es el primo/);
 assert.match(h.get('#main').innerHTML,/Hola &lt;prueba&gt;/);
 h.route('course/1st-year/unit/4/play');
 click(h,'u4-care-choice',{value:'1:luz'});
 assert.match(h.get('#announcement').textContent,/different day/);
 click(h,'u4-care-choice',{value:'1:teo'});
 assert.match(h.get('#announcement').textContent,/both jobs match/);
 h.route('course/1st-year/unit/4/communicate');
 assert.match(h.get('#main').innerHTML,/Hola &lt;prueba&gt;/);
 assert.equal(h.storage.size,0);
});

test('Unit 4 Nube practice has two passes, optional transcript, and explanatory retries',async()=>{
 const route='course/1st-year/unit/4/practise';
 const h=await harness({initialHash:'#'+route});
 click(h,'u4-practice',{value:'nube'});
 assert.match(h.get('#main').innerHTML,/First listen.*identify the animal/);
 assert.doesNotMatch(h.get('#main').innerHTML,/id="u4-nube-script"/);
 const {nubeRecording}=await import('../data/unit4-listening.mjs');
 assert.equal(h.get('#main').innerHTML.includes('id="u4-nube-audio"'),Boolean(nubeRecording));
 click(h,'u4-nube-answer',{value:'animal:0'});
 assert.match(h.get('#announcement').textContent,/first sentence/);
 click(h,'u4-nube-answer',{value:'animal:1'});
 assert.match(h.get('#announcement').textContent,/cat is called Nube/);
 click(h,'u4-nube-answer',{value:'ines:2'});
 assert.match(h.get('#announcement').textContent,/yo cuido a Nube/);
 click(h,'u4-nube-answer',{value:'teo:0'});
 assert.match(h.get('#announcement').textContent,/por la mañana/);
 click(h,'u4-nube-transcript',{value:'toggle'});
 assert.match(h.get('#main').innerHTML,/id="u4-nube-script".*Se llama Nube/);
 h.mode('es');
 assert.match(h.get('#main').innerHTML,/Segunda escucha/);
 assert.match(h.get('#main').innerHTML,/id="u4-nube-teo-0"[^>]*aria-pressed="true"/);
 click(h,'u4-nube-transcript',{value:'toggle'});
 assert.doesNotMatch(h.get('#main').innerHTML,/id="u4-nube-script"/);
 click(h,'u4-practice',{value:'reading'});
 assert.match(h.get('#main').innerHTML,/Jornada de adopción en Quito/);
});

test('1st Year opens the new unit and all its sections in all three modes',async()=>{
 const h=await harness();
 for(const mode of ['en','bi','es']){
  h.mode(mode);h.route('course/1st-year');
  assert.match(h.get('#main').innerHTML,/unit\/3\/overview/);
  const sections={overview:/Start with Learn|Empieza por Aprende/,learn:/id="u3-learn-A"/,explore:/Calendario espejo|Mirror calendar/,practise:/E02\.mp3/,communicate:/Nico/,play:/Birthday memory|Memoria de cumpleaños/};
  for(const [section,expect] of Object.entries(sections)){
   h.route('course/1st-year/unit/3/'+section);
   assert.match(h.get('#main').innerHTML,expect);
  }
 }
});
test('Unit 3 drafts and the chosen rate survive resource help and switching language',async()=>{
 const h=await harness(),r='course/1st-year/unit/3/communicate';
 h.route(r);
 h.get('#main').listeners.input({target:{id:'u3-draft',dataset:{u3Input:''},value:'Se llama Mara.'}});
 h.get('#main').querySelectorAll=()=>[];
 h.get('#main').listeners.change({target:{id:'audio-speed',value:'.65'}});
 h.document.body.listeners.click({target:{closest:()=>({id:'u3-help-communicate-0',dataset:{action:'aula-resource',id:'fechas-y-cumpleanos'}})},preventDefault(){}});
 h.route('library/fechas-y-cumpleanos');
 assert(h.get('#main').innerHTML.includes('#'+r));
 assert.match(h.get('#main').innerHTML,/value="0.65" selected/);
 h.mode('es');h.route(r);
 assert.match(h.get('#main').innerHTML,/Se llama Mara\./);
 assert.match(h.get('#main').innerHTML,/value="0.65" selected/);
});

test('Unit 3 Learn has five usable blocks with compact audio and exact vocabulary clip links',async()=>{
 const h=await harness(),read=()=>h.get('#main').innerHTML;
 h.route('course/1st-year/unit/3/learn');
 const expected={A:/Mi cumpleaños es el treinta y uno de octubre\./,B:/blanco \/ blanca/,C:/los ojos marrones/,D:/de estatura media/,E:/E01\.mp3/};
 for(const mode of ['en','bi','es']){
  h.mode(mode);
  for(const [block,pattern] of Object.entries(expected)){
   click(h,'u3-block',{value:block});
   assert.match(read(),new RegExp('id="u3-learn-'+block+'" aria-pressed="true"'));
   assert.match(read(),pattern);
   assert.equal(read().includes('F03.mp3'),block==='A');
   for(const id of ({A:['weekday6','weekday7','F03'],B:['B07','B08'],C:['H11'],D:['V05'],E:['T05','T06','T07']}[block]))assert.match(read(),new RegExp('data-value="'+id+'" aria-label='));
   assert.equal([...read().matchAll(/<audio[^>]+controls/g)].length,block==='E'?1:0);
  }
 }
 click(h,'u3-block',{value:'A'});
 let played=0;const a=h.get('#u3-audio-M01');
 a.play=()=>{played++;return Promise.resolve();};
 click(h,'u3-audio',{value:'M01'});
 assert.equal(played,1);assert.equal(a.playbackRate,.8);
});
test('Unit 3 Explore only links the indefinite plural audio with an unspecified quantity',async()=>{
 const h=await harness(),read=()=>h.get('#main').innerHTML;
 h.route('course/1st-year/unit/3/explore');
 const change=h.get('#main').listeners.change;
 for(const [value,phrase] of [['two','dos mochilas azules'],['three','tres mochilas azules'],['unknown','unas mochilas azules']]){
  change({target:{dataset:{u3Select:'plural'},value}});
  assert(read().includes(phrase));assert.equal(read().includes('C09.mp3'),value==='unknown');
 }
 change({target:{dataset:{u3Select:'plural'},value:'one'}});
});

test('Unit 3 warns before closing with open writing but not for short practice answers',async()=>{
 const h=await harness({initialHash:'#course/1st-year/unit/3/communicate'}),main=h.get('#main');
 const write=(id,value)=>main.listeners.input({target:{id,value,dataset:{u3Input:''}}});
 const warns=()=>{let warned=false;h.window.listeners.beforeunload({preventDefault(){warned=true}});return warned;};
 const fields=['u3-draft','u3-evidence','u3-oral','u3-mini','u3-date-note','u3-profile-note'];
 // The VM harness imports the same module state across test cases.
 for(const id of fields)write(id,'');
 assert.equal(warns(),false);
 for(const id of fields){
  write(id,'Una ficha ficticia.');
  h.route('home');
  assert.equal(warns(),true,id);
  write(id,' ');
  assert.equal(warns(),false,id);
 }
 write('u3-p1','veintidós');
 assert.equal(warns(),false);
 assert.equal(h.storage.size,0);
});

test('Unit 4 exposes the transcript fallback if the Nube recording fails',async()=>{
 const h=await harness({initialHash:'#course/1st-year/unit/4/practise'});
 click(h,'u4-practice',{value:'nube'});
 const player={id:'u4-nube-audio',hidden:false};
 const note=h.get('#u4-nube-audio-error');
 note.hidden=true;
 h.get('#main').listeners.error({target:player});
 assert.equal(player.hidden,true);
 assert.equal(note.hidden,false);
 click(h,'u4-nube-transcript',{value:'toggle'});
 assert.match(h.get('#main').innerHTML,/id="u4-nube-script".*Se llama Nube/);
});
