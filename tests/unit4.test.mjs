import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {unit4UI,fourAction,fourInput,fourCompleted} from '../unit4.mjs';
import {tasks,gaps,pages,units4} from '../data/album.mjs';
import {parseRoute,unitHash} from '../catalogue.mjs';
const ui=(id,mode='en')=>unit4UI({mode,E:String,T:(a,b)=>mode==='es'?b:a,L:(a,b)=>mode==='bi'?a+b:mode==='es'?b:a},id);
test('Album sections and accessible resources render across language modes',()=>{
 const audio=new Set();
 for(const mode of ['en','bi','es'])for(const [id] of [['unit'],...units4]){
  assert.equal(parseRoute('#'+unitHash(id,'1st-year','4')).unit,'4');
  for(let i=0;i<(pages[id]?.length||1);i++){
   if(pages[id])fourAction('page:'+id+':'+i);
   const html=ui(id,mode);
   assert.doesNotMatch(html,/undefined|NaN/);
   for(const [,file] of html.matchAll(/src="([^"]+\.mp3)"/g))audio.add(file);
  }
 }
 assert.equal(audio.size,8);
 for(const file of audio)execFileSync('ffmpeg',['-v','error','-xerror','-i',file,'-f','null','-']);
});
test('Album retry, article sorting, written recall and progress',()=>{
 for(const [section,sets] of Object.entries(pages)){
  for(const [i,[,keys]] of sets.entries()){
   fourAction('page:'+section+':'+i);
   for(const key of keys){
    if(key==='sort'){
     for(const a of [0,3,0,1,2,3,0,3,2,1,0])fourAction('sort:'+a);
     assert.match(ui(section),/10 \/ 10/);continue;
    }
    const answer=tasks[key]?.[2];
    fourAction('try:'+key+':'+((answer+1)%3));
    assert.match(ui(section),/a4-retry/);
    if(gaps[key])fourInput({dataset:{fourInput:key},value:gaps[key][1].toUpperCase()});
    fourAction('try:'+key+':'+answer);
    assert.doesNotMatch(ui(section),/a4-retry/);
   }
  }
  assert(fourCompleted.has(section));
 }
});
test('Album perspectives, possession and verb lab',()=>{
 for(const [p,actions,result] of [[0,['speaker:3'],'mi hija'],[2,['owner:3','animal:3'],'sus gatas'],[3,['subject:3','verb:1'],'pase<mark>amos']]){
  fourAction('page:explore:'+p); actions.forEach(fourAction);assert(ui('explore').includes(result));
 }
});

test('Three levels include all valid card labels',()=>{
 for(let i=0;i<3;i++){
  fourAction('game:level'+i);
  const html=ui('play');assert.doesNotMatch(html,/undefined/);
  assert.equal([...html.matchAll(/data-four="game:p\d"/g)].length,4+i*2);
 }
});
test('Photo booth rejects wrong cast and keeps six prints',()=>{
 fourAction('modeGame:1');fourAction('snap');assert.match(ui('play'),/Oops/);
 for(const selection of [[1,2],[1,2],[0,1],[0,2,3],[4,5,6],[1,7]]){
  selection.forEach(n=>fourAction('cast:'+n));fourAction('snap');
 }
 assert.match(ui('play'),/Álbum completo/);
 assert.equal(ui('play').match(/class="u4-print"/g).length,6);
});
test('Family references, counter and narrator',()=>{
 for(const id of ['familia','mascotas','posesivos','verbos-ar'])for(const m of ['en','es','bi']){
  assert.match(ui(id,m),/href="#library"/);
  assert.doesNotMatch(ui(id,m),/undefined|NaN/);
 }
 fourAction('page:explore:1');fourAction('pets:2');fourAction('people:1');fourAction('view:0');
 assert.match(ui('explore'),/somos tres/);fourAction('view:1');assert.match(ui('explore'),/Vera tiene dos perros/);
});
test('Album preserves editing, reordering and hides text in oral mode',()=>{
 fourAction('modeTalk:1');fourAction('add:9');fourAction('move:4');
 fourInput({dataset:{fourInput:'caption4'},value:'Mi gata es cariñosa.'});
 fourAction('show:1');assert.match(ui('communicate'),/Mi gata es cariñosa/);
 fourAction('show:2');assert.doesNotMatch(ui('communicate'),/Mi gata es cariñosa/);
 fourAction('show:0');fourAction('remove:3');assert.doesNotMatch(ui('communicate'),/Mi gata es cariñosa/);
});
test('Interview supports a pet name and caption review',()=>{
 fourAction('modeTalk:0');fourAction('talk:solo');fourAction('talk:ask-4');fourAction('talk:ask-0');
 assert.match(ui('communicate'),/Se llama/);
 for(let i=0;i<4;i++){fourAction('talk:pick-'+i);if(ui('communicate').includes('data-talk="caption"'))break}
 fourInput({dataset:{talk:'caption'},value:'Somos cuatro.'});fourAction('talk:review');
 for(let i=0;i<3;i++)fourAction('talk:check-'+i);
 assert.match(ui('communicate'),/Album complete/);
 fourAction('modeTalk:1');
 for(let i=0;i<4;i++)fourInput({dataset:{fourInput:'caption'+i},value:'Mi familia.'});
 for(let i=0;i<3;i++)fourAction('review:'+i);
 assert(fourCompleted.has('communicate'));
});
