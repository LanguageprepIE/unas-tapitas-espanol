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
