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
