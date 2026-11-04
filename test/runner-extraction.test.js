import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
const root=new URL("../",import.meta.url);
test("standalone manifest delivers only Runner and retains its application identity",async()=>{
 const cargo=await readFile(new URL("native/Cargo.toml",root),"utf8");
 assert.match(cargo,/autobins = false/);assert.match(cargo,/default-run = "affect-runner"/);
 assert.doesNotMatch(cargo,/name = "affect-planner-cli"/);
 const config=JSON.parse(await readFile(new URL("native/tauri.conf.json",root),"utf8"));
 assert.equal(config.mainBinaryName,"affect-runner");assert.equal(config.bundle.active,false);
 assert.equal(config.identifier,"io.github.georgefejer91.affecttracker.runner");
});
