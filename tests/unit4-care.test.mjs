import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {careResult,careRounds} from '../data/unit4-care.mjs';

test('Unit 4 source rounds and implementation agree; only one person fits each shift',async()=>{
 const source=JSON.parse(await readFile(new URL('../docs/unit4/turnos-coco.json', import.meta.url),'utf8'));
 assert.deepEqual(careRounds,source);
 for(const round of careRounds){
   const choices=round.people.filter(person=>careResult(round,person.id)==='match');
   assert.deepEqual(choices.map(person=>person.id),[round.answer]);
 }
 assert.deepEqual(careRounds.map(round=>round.answer),['ines','teo']);
});

test('Nube offers the shared audio controls only when the verified recording is configured',async()=>{
 const {renderUnit4,newUnit4State}=await import('../unit4.mjs');
 const {nubeRecording}=await import('../data/unit4-listening.mjs');
 const state=newUnit4State();state.practiceView='nube';
 const L=(en)=>en,T=L,E=String;
 const draft=renderUnit4('practise',{state,mode:'en',L,T,E,recording:null});
 assert.doesNotMatch(draft,/<audio|id="u4-nube-script"/);
 assert.match(draft,/ask your teacher or a partner/);
 const enabled=renderUnit4('practise',{state,mode:'en',L,T,E,recording:nubeRecording??'assets/audio/unit4/nube.mp3'});
 assert.match(enabled,/<audio id="u4-nube-audio" data-listening="u4-nube" controls/);
 assert.match(enabled,/u4-nube-audio-error" role="status" hidden/);
 assert.doesNotMatch(enabled,/id="u4-nube-script"|For this preview/);
});

test('each Learn model matches a teaching example and adds only its own optional player',async()=>{
 const {renderUnit4,newUnit4State}=await import('../unit4.mjs');
 const {unit4Models}=await import('../data/unit4-listening.mjs');
 const models=Object.fromEntries(Object.entries(unit4Models).map(([id,m])=>[id,{...m,recording:'assets/audio/unit4/model-'+id+'.mp3'}]));
 const state=newUnit4State(),L=(en)=>en,T=L,E=String;
 for(const id of Object.keys(models)){
  state.learnBlock=id;
  const html=renderUnit4('learn',{state,mode:'en',L,T,E,models});
  assert.equal((html.match(/<audio /g)??[]).length,1,id);
  assert(html.includes('Pronunciation model: '+models[id].text));
  assert(html.includes('model-'+id+'.mp3'));
  assert.doesNotMatch(renderUnit4('learn',{state,mode:'en',L,T,E,models:{}}),/<audio /);
 }
});
