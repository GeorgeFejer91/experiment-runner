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
const app=spawn(exe,vlc?[file]:[],{stdio:'ignore'});
try{
  execFileSync('pwsh',['-NoProfile','-File','qa/window.ps1','-Target',String(app.pid)],{stdio:'inherit'});
  assert.equal(await hash(file),digest);
}finally{
  if(app.exitCode===null)execFileSync('pwsh',['-NoProfile','-Command',"$p=Get-Process -Id "+app.pid+"; if(!$p.CloseMainWindow() -or !$p.WaitForExit(30000)){throw 'no clean exit'}"],{stdio:'inherit'});
}
