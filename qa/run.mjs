import { spawn, execFileSync } from 'node:child_process';
import { cp, readFile,writeFile,mkdir,readdir } from 'node:fs/promises';
import { dirname,resolve,join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
if(process.env.RUNNER_ENVIRONMENT!=='github-hosted') throw Error('Disposable CI only');
const exe=process.argv[2],vlc=exe.endsWith('vlc-experiment.exe');
const root=dirname(exe), folder=join(root,'workspace'), file=join(folder,'ledger.json');
await mkdir(join(root,'resources'),{recursive:true});
await writeFile(join(root,'resources','affect-research-suite-root.json'),'{"schema":"AffectResearchSuiteRootV1","version":1}\\n'.replace('\\n','\n'),{flag:'wx'});
await cp(resolve('qa/study'),folder,{recursive:true});
const hash=async p=>createHash('sha256').update(await readFile(p)).digest('hex');
const digest=await hash(file);
assert.equal(digest,'c7c351c600097a937fddacf2e121455c15a45cfc53e89a4e0319f807a03becca');
const profile=join(root,'state','runner','app-data');
await mkdir(profile,{recursive:true});
if(!vlc)await writeFile(join(profile,'runner-previous-experiment.json'),JSON.stringify({version:1,path:file}),{flag:'wx'});
await writeFile('study-path.txt',folder); console.log('Study',digest,'installed',await hash(exe));
if (process.env.REJECT_STUDY) {
  const movie=join(folder,'assets/stimuli/session_a/clip.mp4');
  const bytes=await readFile(movie);
  assert.equal(await hash(movie),'a7bae3cd0c0db895d28012aecb221788d6962462a5044b68dad8c50ee67da85d');
  switch(process.env.REJECT_STUDY) {
    case 'future': {
      const recipe=JSON.parse(await readFile(file));
      const definition=()=>{
        const { integrity,...fields }=recipe;
        const sorted=(_,v)=>v && typeof v==='object' && !Array.isArray(v)
          ? Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v;
        return createHash('sha256').update(JSON.stringify(fields,sorted)).digest('hex');
      };
      assert.equal(definition(),recipe.integrity.definitionSha256);
      recipe.policy.unrecognizedRequirement=true;
      recipe.integrity.definitionSha256=definition();
      await writeFile(file,JSON.stringify(recipe));
      break;
    }
    case 'missing': await (await import('node:fs/promises')).rename(movie,movie+'.unavailable'); break;
    case 'altered': bytes[bytes.length-1]^=1; await writeFile(movie,bytes); break;
    default: throw Error('Unknown case');
  }
}
const expected=await hash(file);
const app=spawn(exe,vlc?[file]:[],{stdio:'ignore'});
try{
  execFileSync('pwsh',['-NoProfile','-File','qa/window.ps1','-Target',String(app.pid)],{stdio:'inherit'});
  assert.equal(await hash(file),expected);
  if(process.env.REJECT_STUDY){
    const files=await readdir(folder,{recursive:true});
    assert.deepEqual(files.filter(f=>/\.xdf|master-(attempt|samples|events|inputs|responses|result)/i.test(f)),[]);
    console.log("Rejected without acquiring data",process.env.REJECT_STUDY);
  }
}finally{
  if(app.exitCode===null)execFileSync('pwsh',['-NoProfile','-Command',"$p=Get-Process -Id "+app.pid+"; if(!$p.CloseMainWindow() -or !$p.WaitForExit(30000)){throw 'no clean exit'}"],{stdio:'inherit'});
}
