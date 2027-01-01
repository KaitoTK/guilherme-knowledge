#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const options = { target: path.join(os.homedir(), '.agents', 'skills'), manifest: path.join(root, 'skills-manifest.json'), packs: [], dry: false, inventory: false, customTarget: false };
for (let i=0; i<argv.length; i++) {
  const a = argv[i];
  if (a === '--help') {
    console.log('node scripts/sync-skills.mjs [--dry-run] [--inventory] [--target DIR] [--manifest FILE] [--pack OWNER/REPO ...]\nSem --pack, inclui todos os pacotes e as skills próprias do repositório.');
    process.exit(0);
  } else if (a === '--dry-run') options.dry = true;
  else if (a === '--inventory') options.inventory = true;
  else if (['--target','--manifest','--pack'].includes(a)) {
    if (!argv[i+1] || argv[i+1].startsWith('--')) throw Error('Falta valor para '+a);
    const value=argv[++i];
    if (a==='--target') { options.target=path.resolve(value); options.customTarget=true; }
    else if (a==='--manifest') options.manifest=path.resolve(value);
    else options.packs.push(value);
  } else throw Error('Opção desconhecida: '+a);
}
const legacy = options.customTarget ? null : path.join(os.homedir(), '.codex', 'skills');
const validName = /^[a-z0-9][a-z0-9-]{0,63}$/;
const exists = p => { try { fs.lstatSync(p); return true; } catch(e) { if(e.code==='ENOENT') return false; throw e; } };
function skillName(dir) {
  const file = path.join(dir,'SKILL.md');
  const content=fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'');
  const front=content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  const name=front?.[1].match(/^name:[ \t]*(["']?)([a-z0-9-]+)\1[ \t]*\r?$/m)?.[2];
  if (!name || !validName.test(name)) throw Error('SKILL.md sem nome válido: '+file);
  return name;
}
function discover(base, followLinks=false) {
  const found=[], visited=new Set();
  function visit(dir) {
    const st=fs.lstatSync(dir);
    if (st.isSymbolicLink() && !followLinks) return;
    if (!fs.statSync(dir).isDirectory()) return;
    const real=fs.realpathSync(dir);
    if (visited.has(real)) return;
    visited.add(real);
    if(exists(path.join(dir,'SKILL.md'))) {
      try { found.push({name:skillName(dir), dir}); }
      catch(e) { console.warn('Ignorado:',e.message); }
      return;
    }
    for(const ent of fs.readdirSync(dir,{withFileTypes:true})) {
      if(ent.name.startsWith('.') || ent.name==='node_modules') continue;
      if(ent.isDirectory() || (followLinks && ent.isSymbolicLink())) {
        const child=path.join(dir,ent.name);
        try {visit(child);} catch(e){console.warn('Ignorado:',child,e.message);}
      }
    }
  }
  if(exists(base)) visit(base);
  return found;
}
function inventory() {
  const byLocation=[...discover(options.target,true).map(x=>({...x,scope:'agents'})),...(legacy?discover(legacy,true).map(x=>({...x,scope:'codex-legado'})):[])];
  return byLocation.sort((a,b)=>a.name.localeCompare(b.name)||a.scope.localeCompare(b.scope));
}
if(options.inventory) {
  console.log(JSON.stringify(inventory(),null,2));
  process.exit(0);
}
const statePath=path.join(options.target,'.guilherme-skills-state.json');
function readState() {
  if(!exists(statePath)) return {};
  if(!fs.lstatSync(statePath).isFile()) throw Error('Arquivo de controle inválido: '+statePath);
  const parsed=JSON.parse(fs.readFileSync(statePath,'utf8'));
  if(parsed.schemaVersion!==1 || !parsed.skills || typeof parsed.skills!=='object') throw Error('Formato inválido de estado; nenhuma substituição será feita.');
  return parsed.skills;
}
function hashDirectory(dir) {
  const h=createHash('sha256');
  function walk(base,rel='') {
    for(const name of fs.readdirSync(base).sort()) {
      if(name==='.git') throw Error('Skill contém repositório aninhado: '+base);
      const p=path.join(base,name), sub=rel?rel+'/'+name:name, st=fs.lstatSync(p);
      if(st.isSymbolicLink()) throw Error('Link simbólico em skill: '+p);
      if(st.isDirectory()) { h.update('D\0'+sub+'\0'); walk(p,sub); }
      else if(st.isFile()) { const b=fs.readFileSync(p);h.update('F\0'+sub+'\0'+b.length+'\0');h.update(b); }
      else throw Error('Arquivo não regular: '+p);
    }
  }
  if(!fs.lstatSync(dir).isDirectory()) throw Error('Não é uma pasta comum: '+dir);
  walk(dir);
  return h.digest('hex');
}
function git(args,cwd) {
  const r=spawnSync('git',['-c','core.autocrlf=false','-c','core.hooksPath='+path.join(tmp,'no-hooks'),...args],{cwd,encoding:'utf8',stdio:['ignore','pipe','pipe'],env:{...process.env,GIT_TERMINAL_PROMPT:'0'},timeout:180000});
  if(r.error||r.status!==0) throw Error('Git falhou: '+(r.error?.message||r.stderr.trim()||String(r.status)));
  return r.stdout.trim();
}
const manifest=JSON.parse(fs.readFileSync(options.manifest,'utf8'));
if(manifest.schemaVersion!==1 || !Array.isArray(manifest.sources)) throw Error('Manifesto inválido.');
const sources=manifest.sources.filter(s=>!options.packs.length||options.packs.includes(s.repo));
if(options.packs.some(x=>!sources.some(s=>s.repo===x))) throw Error('Pacote desconhecido em --pack.');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'guilherme-skills-'));
let conflictCount=0;
try {
  const candidates=new Map();
  const add=c=>{if(!candidates.has(c.name))candidates.set(c.name,[]);candidates.get(c.name).push(c);};
  for(const s of discover(path.join(root,'skills'))) add({...s,source:'pessoal'});
  for(const [i,s] of sources.entries()) {
    if(!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(s.repo)||!/^[a-f0-9]{40}$/.test(s.commit)||!Array.isArray(s.skills)) throw Error('Fonte inválida no manifesto.');
    const dir=path.join(tmp,'repo-'+i);fs.mkdirSync(dir);
    git(['init','-q'],dir);
    git(['fetch','-q','--depth=1','https://github.com/'+s.repo+'.git',s.commit],dir);
    git(['checkout','-q','--detach','FETCH_HEAD'],dir);
    if(git(['rev-parse','HEAD'],dir)!==s.commit) throw Error('Commit divergente: '+s.repo);
    for(const skill of s.skills) {
      if(!validName.test(skill.name)||typeof skill.path!=='string'||!/^skills\/[a-zA-Z0-9_.-]+(?:\/[a-zA-Z0-9_.-]+)*$/.test(skill.path)||skill.path.split('/').some(x=>x==='.'||x==='..'))
        throw Error('Caminho inválido: '+s.repo);
      const src=path.join(dir,...skill.path.split('/'));
      if(skillName(src)!==skill.name) throw Error('Nome divergente do manifesto: '+skill.name);
      add({name:skill.name,dir:src,source:s.repo,commit:s.commit});
    }
    console.log('Verificado:',s.repo,s.skills.length);
  }
  // Resolve every source before altering the destination.
  const state=readState(), existing=inventory();
  const plan=[];
  for(const [name,group] of [...candidates.entries()].sort(([a],[b])=>a.localeCompare(b))) {
    let picked;
    const personal=group.filter(x=>x.source==='pessoal');
    const preferred=manifest.preferences?.[name];
    if(personal.length>1) {console.warn('CONFLITO entre skills pessoais:',name);conflictCount++;continue;}
    if(personal.length===1) picked=personal[0];
    else if(preferred) {
      picked=group.find(x=>x.source===preferred);
      if(!picked) {console.log('Preferência preservada:',name,'→',preferred,'(fonte não selecionada)');continue;}
    } else if(group.length===1) picked=group[0];
    if(!picked) {console.warn('CONFLITO de origem:',name,group.map(x=>x.source).join(', '));conflictCount++;continue;}
    if(group.length>1) console.log('Duplicada:',name,'→',picked.source,'(outras fontes ignoradas)');
    const dest=path.join(options.target,name), sourceHash=hashDirectory(picked.dir);
    const elsewhere=existing.filter(x=>x.name===name&&path.resolve(x.dir)!==path.resolve(dest));
    if(elsewhere.length) {console.warn('PRESERVADO: já existe em outro local:',name,elsewhere.map(x=>x.dir).join(', '));conflictCount++;continue;}
    if(!exists(dest)) {plan.push({action:'install',picked,dest,sourceHash});continue;}
    const st=fs.lstatSync(dest);
    if(st.isSymbolicLink()||!st.isDirectory()) {console.warn('PRESERVADO: caminho existente não é pasta comum:',name);conflictCount++;continue;}
    let current;
    try{current=hashDirectory(dest);}catch(e){console.warn('PRESERVADO:',name,e.message);conflictCount++;continue;}
    if(current===sourceHash) {plan.push({action:'unchanged',picked,dest,sourceHash});continue;}
    if(state[name]?.hash!==current) {console.warn('PRESERVADO: conteúdo local diferente ou não gerenciado:',name);conflictCount++;continue;}
    plan.push({action:'update',picked,dest,sourceHash,current});
  }
  for(const p of plan) console.log(p.action.toUpperCase(),p.picked.name,p.picked.source);
  const counts={install:0,update:0,unchanged:0};for(const p of plan)counts[p.action]++;
  console.log('Resumo:',JSON.stringify({...counts,preservados:conflictCount,dryRun:options.dry}));
  if(!options.dry) {
    fs.mkdirSync(options.target,{recursive:true});
    const backupRoot=path.join(path.dirname(options.target),'.guilherme-skills-backups');
    function saveState() {
      const temp=path.join(options.target,'.state-'+process.pid+'.tmp');
      fs.writeFileSync(temp,JSON.stringify({schemaVersion:1,skills:state},null,2)+'\n',{flag:'wx'});
      try{fs.renameSync(temp,statePath);}finally{if(exists(temp))fs.unlinkSync(temp);}
    }
    for(const p of plan) {
      if(p.action==='unchanged') continue; // no new ownership of unknown pre-existing folders
      const name=p.picked.name, work=fs.mkdtempSync(path.join(options.target,'.guilherme-stage-'));
      const staged=path.join(work,name);
      let backup=null;
      try {
        fs.cpSync(p.picked.dir,staged,{recursive:true,errorOnExist:true,force:false});
        if(hashDirectory(staged)!==p.sourceHash) throw Error('Falha de verificação de cópia: '+name);
        if(p.action==='update') {
          if(hashDirectory(p.dest)!==p.current) throw Error('Skill local mudou durante a instalação: '+name);
          fs.mkdirSync(backupRoot,{recursive:true});
          const backupSet=fs.mkdtempSync(path.join(backupRoot,name+'-'));
          backup=path.join(backupSet,name);
          fs.renameSync(p.dest,backup);
        } else if(exists(p.dest)) throw Error('Destino apareceu durante a instalação: '+name);
        try {fs.renameSync(staged,p.dest);}catch(e){if(backup&&!exists(p.dest))fs.renameSync(backup,p.dest);throw e;}
        state[name]={source:p.picked.source,commit:p.picked.commit??null,hash:p.sourceHash};
        saveState();
      } finally { fs.rmSync(work,{recursive:true,force:true}); }
    }
  }
  if(conflictCount){console.warn('Revise os itens preservados; nada foi sobrescrito sem comprovação de propriedade.');process.exitCode=2;}
} finally { fs.rmSync(tmp,{recursive:true,force:true}); }
