import assert from "node:assert/strict";
import { readFile, readdir, rename } from "node:fs/promises";
import { resolve } from "node:path";
const root=resolve(import.meta.dirname,"..");
const dist=resolve(root,"dist-pages");
await rename(resolve(dist,"browser.html"),resolve(dist,"index.html"));
const html=await readFile(resolve(dist,"index.html"),"utf8");
assert.match(html,/id="experiment-runner"/);
assert.doesNotMatch(html,/src\/entry\.js/);
const files=await readdir(dist,{recursive:true});
for(const file of files.filter(name=>name.endsWith(".js"))){
 const source=await readFile(resolve(dist,file),"utf8");
 assert.doesNotMatch(source,/@tauri-apps\/api|__TAURI_INTERNALS__/,"Browser bundle must not include native IPC entrypoints");
}
console.log(`Runner browser artifact verified (${files.length} entries; no native IPC entrypoint).`);
