import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {availableUnit,findUnit,parseRoute,unitHash} from '../catalogue.mjs';
import {plans,oppositeEntrance,items,listening,homes} from '../data/unit5.mjs';
import {unit5UI,newUnit5State} from '../unit5.mjs';

const render=(section,state=newUnit5State())=>unit5UI(section,{L:(en,es)=>en+' / '+es,T:(en)=>en,E:s=>String(s).replaceAll('<','&lt;'),mode:'bi'},state);
test('U5 branch draft exposes the five sections without being marked complete',()=>{
 const unit=findUnit('1st-year','5');
 assert.equal(unit.status,'preview');
 assert.ok(availableUnit(unit));
 for(const section of ['overview','learn','explore','practise','communicate','play']){
  assert.equal(parseRoute(unitHash(section,'1st-year','5')).section,section);
  assert.match(render(section==='overview'?'unit':section),/Development preview/);
 }
 assert.equal(parseRoute(unitHash('learn','2nd-year','5')).kind,'course');
});
test('both floor plan models match the agreed worksheets and transfer keys',()=>{
 const pkg=readFileSync(new URL('../docs/unit5/paquete-donde-vivo.md',import.meta.url),'utf8');
 assert.deepEqual(plans,JSON.parse(pkg.match(/```json\n([\s\S]+?)\n```/)[1]));
 const s=plans.S,d=plans.D;
 assert.equal(homes[oppositeEntrance(s)][1],items.bath[3]);
 assert.equal(homes[oppositeEntrance(d)][1],items.transfer[3]);
 assert.equal(d.mochila.habitación,s.mochila.habitación);
 assert.match(items.retain[3],new RegExp(d.mochila.habitación));
 assert.match(items.rewrite[3],new RegExp(d.mochila.posición));
 assert.notEqual(d.mochila.posición,s.mochila.posición);
 assert.equal(s.grid[0].indexOf('cocina'),s.grid[1].indexOf('salón'));
});
test('listening has two passes, closes support by default and implies no media',()=>{
 const html=render('practise');
 assert.match(html,/First listen[\s\S]+Second listen/);
 assert.equal((html.split('Una visita a casa de Sofía')[1].match(/<details>/g)||[]).length,2);
 assert.doesNotMatch(html,/<details open|<audio/);
 assert.equal(new Set(listening.map(([who])=>who)).size,2);
 assert.ok(listening.some(([,line])=>line.includes('vivo en Santiago')));
});
test('visitor role does not see host plan or notes, and notes are escaped',()=>{
 const state=newUnit5State();state.drafts.host='<host-only>';state.drafts.visitor='Borrador B';
 state.role='host';
 assert.match(render('communicate',state),/<table[\s\S]+&lt;host-only>/);
 state.role='visitor';const html=render('communicate',state);
 assert.match(html,/Borrador B/);
 assert.doesNotMatch(html,/<table|host-only/);
});
test('reading evidence and optional writing help stay separate from the listening',()=>{
 const reading=render('practise');
 assert.match(reading,/From text D, write or say the shortest phrase/);
 assert.match(reading,/From text S, find a different clue/);
 assert.match(reading,/<details><summary>[^<]*(?:<span[^>]*>)?Compare after giving your evidence[\s\S]+D: enfrente de la entrada/);
 assert.doesNotMatch(reading,/<details open/);
 const task=render('communicate');
 assert.match(task,/href="#library\/agreement"/);
 assert.match(task,/<details>[\s\S]+introduces something[\s\S]+says where it is[\s\S]+describes it/);
});

test('change of speaker moves from recognition to a fictional reply and question',()=>{
 const html=render('explore');
 const ids=['speakHome','askHome','reportHome','reportMeal'];
 assert.deepEqual(ids.map(id=>items[id][3]),['vivo','vives','vive','come']);
 for(const id of ids)assert.ok(html.includes('data-u5-check="'+id+'"'));
 assert.match(html,/Now change roles[\s\S]+ask Álex one question/);
 assert.match(html,/<details><summary>[\s\S]+Compare after you try[\s\S]+Vivo en Santiago y como en el salón/);
 assert.doesNotMatch(html,/<details open/);
});

test('Play ends with two usable directions for pair or solo work, not only recognition',()=>{
 const html=render('play'), section=html.split('Leave two directions for the visitor')[1];
 assert.ok(section);
 assert.match(section,/where the backpack is now and which room is opposite the entrance/);
 assert.match(section,/With a partner:[\s\S]+On your own:/);
 assert.match(section,/<details><summary>[\s\S]+Compare after giving your directions[\s\S]+La mochila sigue en el salón, pero ahora está encima de la mesa. La cocina está enfrente de la entrada./);
 assert.doesNotMatch(section,/<details open/);
});

test('Learn contrasts origin and residence and lets learners correct the preposition',()=>{
 const html=render('learn');
 for(const [id,prompt,answer,cue] of [
  ['origin','¿De dónde es Sofía?','Valparaíso','soy de'],
  ['residence','¿Dónde vive Sofía?','Santiago','vivo en']
 ]){
  assert.equal(items[id][1],prompt);
  assert.equal(items[id][3],answer);
  assert.ok(items[id][5].includes(cue));
  assert.ok(html.includes('data-u5-check="'+id+'"'));
 }
 assert.match(html,/Where is Sofía from\?/);
 assert.match(html,/Where does Sofía live\?/);
 assert.match(html,/Soy de Dublín y vivo en Dublín/);
 assert.equal(items.fixResidence[3],'en');
 assert.equal(items.city[3],'Santiago');
});
test('Communicate asks the visitor to repeat both locations before checking the plan',()=>{
 const state=newUnit5State();
 state.role='visitor';
 const visitor=render('communicate',state);
 assert.match(visitor,/The visitor repeats where the bathroom is and where the backpack is before checking the plan/);
 assert.doesNotMatch(visitor,/<table/);
 state.role='solo';
 assert.match(render('communicate',state),/add one question a visitor might ask/);
});
