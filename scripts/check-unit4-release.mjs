import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {lstat,readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

// Read the packaged site, not a local configuration that might never be deployed.
const dist = new URL('../dist/',import.meta.url);
const audioDir='assets/audio/unit4/';
const course='1st-year';
const expected = new Map([
 ['Nube','nube.mp3'],['people','model-people.mp3'],['pets','model-pets.mp3'],
 ['possession','model-possession.mp3'],['care','model-care.mp3']
]);
const sections=['overview','learn','explore','practise','communicate','play'];
const mode=process.argv.slice(2);
if(mode.some(a=>a!=='--public')||mode.length>1)throw Error('Use npm run check:unit4-release [-- --public]');

function run(program,args,label){
 const result=spawnSync(program,args,{encoding:'utf8',timeout:30000});
 if(result.error?.code==='ENOENT')throw Error('Install '+program+' to run the Unit 4 audio checks.');
 if(result.error)throw Error(label+': '+result.error.message);
 if(result.status!==0)throw Error(label+': '+(result.stderr?.trim()||program+' failed'));
 return result.stdout;
}

async function preflight(){
 const {findUnit,parseRoute,unitHash}=await import(new URL('catalogue.mjs',dist));
 const {nubeRecording,unit4Models}=await import(new URL('data/unit4-listening.mjs',dist));
 for(const section of sections){
  const u4=parseRoute(unitHash(section,course,'4')),u5=parseRoute(unitHash(section,course,'5'));
  if(u4.unit!=='4'||u4.section!==section)throw Error('Unit 4 route unavailable: '+section);
  if(u5.kind!=='course'||u5.course!==course)throw Error('Unit 5 must stay out of the Unit 4 release: '+section);
 }
 const configured = new Map([['Nube',nubeRecording],...Object.entries(unit4Models).map(([key,v])=>[key,v.recording])]);
 const missing=[...expected.keys()].filter(key=>!configured.get(key));
 if(missing.length)throw Error('Unit 4 recordings not configured: '+missing.join(', '));
 const fingerprints=new Set();
 for(const [key,name] of expected){
  if(configured.get(key)!==audioDir+name)throw Error('Wrong recording for '+key+'; expected '+audioDir+name);
  const local=fileURLToPath(new URL(audioDir+name,dist));
  const file=await lstat(local);
  if(!file.isFile()||file.size===0)throw Error('Missing or empty packaged file: '+name);
  const fp=createHash('sha256').update(await readFile(local)).digest('hex');
  if(fingerprints.has(fp))throw Error('Duplicate packaged recording: '+name);
  fingerprints.add(fp);
  const probe=JSON.parse(run('ffprobe',['-v','error','-select_streams','a:0','-show_entries','stream=codec_name:format=duration','-of','json',local],name));
  const duration=Number(probe.format?.duration);
  if(probe.streams?.[0]?.codec_name!=='mp3'||!Number.isFinite(duration)||duration<=0)throw Error('Not a playable MP3: '+name);
  run('ffmpeg',['-nostdin','-v','error','-xerror','-i',local,'-map','0:a:0','-f','null','-'],name);
 }
 if(mode.includes('--public')&&findUnit(course,'4')?.status!=='available')throw Error('Unit 4 is still marked as a draft. Change it only after review and approval.');
 console.log('Unit 4 technical preflight passed. Still verify pronunciation, Safari/iPad and release approval separately.');
}

try{await preflight();}
catch(error){console.error(error.message);process.exitCode=1;}
