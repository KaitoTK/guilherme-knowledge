import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const script=fileURLToPath(new URL('../scripts/sync-skills.mjs',import.meta.url));
const content=(body)=>'---\nname: sample\ndescription: Fictitious test skill.\n---\n'+body+'\n';
function fixture(t) {
  const base=fs.mkdtempSync(path.join(os.tmpdir(),'skill-sync-test-'));
  t.after(()=>fs.rmSync(base,{recursive:true,force:true}));
  const repo=path.join(base,'repo'), dest=path.join(base,'home','skills');
  fs.mkdirSync(path.join(repo,'scripts'),{recursive:true});
  fs.copyFileSync(script,path.join(repo,'scripts','sync-skills.mjs'));
  fs.writeFileSync(path.join(repo,'skills-manifest.json'),JSON.stringify({schemaVersion:1,sources:[],preferences:{}}));
  const src=path.join(repo,'skills','sample','SKILL.md');
  fs.mkdirSync(path.dirname(src),{recursive:true});
  fs.writeFileSync(src,content('v1'));
  fs.mkdirSync(path.join(path.dirname(src),'references'));
  fs.writeFileSync(path.join(path.dirname(src),'references','example.md'),'test data\n');
  const installed=path.join(dest,'sample','SKILL.md');
  const run=(...args)=>spawnSync(process.execPath,[path.join(repo,'scripts','sync-skills.mjs'),'--target',dest,...args],{encoding:'utf8'});
  return {base,repo,dest,src,installed,run};
}
test('dry run is read-only, first install copies full skill, repeated install is unchanged',t=>{
  const f=fixture(t);
  const dry=f.run('--dry-run');assert.equal(dry.status,0,dry.stderr);assert.equal(fs.existsSync(f.dest),false);
  const first=f.run();assert.equal(first.status,0,first.stderr);assert.equal(fs.readFileSync(f.installed,'utf8'),content('v1'));
  assert.equal(fs.readFileSync(path.join(f.dest,'sample','references','example.md'),'utf8'),'test data\n');
  const repeat=f.run();assert.equal(repeat.status,0,repeat.stderr);assert.match(repeat.stdout,/"unchanged":1/);
  const inv=f.run('--inventory');assert.equal(inv.status,0,inv.stderr);assert.equal(JSON.parse(inv.stdout)[0].name,'sample');
});
test('unmanaged or locally edited skills are never overwritten',t=>{
  const f=fixture(t);fs.mkdirSync(path.dirname(f.installed),{recursive:true});fs.writeFileSync(f.installed,content('local'));
  const unmanaged=f.run();assert.equal(unmanaged.status,2,unmanaged.stderr);assert.equal(fs.readFileSync(f.installed,'utf8'),content('local'));
  fs.rmSync(path.dirname(f.installed),{recursive:true});assert.equal(f.run().status,0);
  fs.writeFileSync(f.installed,content('edited'));fs.writeFileSync(f.src,content('v2'));
  const modified=f.run();assert.equal(modified.status,2,modified.stderr);assert.equal(fs.readFileSync(f.installed,'utf8'),content('edited'));
});
test('managed, unchanged installation can update with backup; removing source does not delete local skill',t=>{
  const f=fixture(t);assert.equal(f.run().status,0);fs.writeFileSync(f.src,content('v2'));
  const updated=f.run();assert.equal(updated.status,0,updated.stderr);assert.match(updated.stdout,/"update":1/);
  assert.equal(fs.readFileSync(f.installed,'utf8'),content('v2'));
  const backups=path.join(path.dirname(f.dest),'.guilherme-skills-backups');
  const b=fs.readdirSync(backups);assert.equal(b.length,1);assert.equal(fs.readFileSync(path.join(backups,b[0],'sample','SKILL.md'),'utf8'),content('v1'));
  fs.rmSync(path.dirname(f.src),{recursive:true});assert.equal(f.run().status,0);
  assert.equal(fs.readFileSync(f.installed,'utf8'),content('v2'));
});
