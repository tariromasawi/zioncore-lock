
'use strict';
(() => {
const $=id=>document.getElementById(id);
const registry=Object.freeze([
  {
    "id": "frequency",
    "name": "ZionCore live API",
    "url": "https://zioncore.replit.app",
    "probe": "https://zioncore.replit.app/api/healthz"
  },
  {
    "id": "divinemoney",
    "name": "DivineMoney website",
    "url": "https://divinemoney.org/",
    "probe": "https://divinemoney.org/"
  },
  {
    "id": "repo-zioncore",
    "name": "ZionCore",
    "url": "https://github.com/tariromasawi/ZionCore",
    "repo": "ZionCore"
  },
  {
    "id": "repo-hrh-saint-tariro-masawi-the-anointed-commaner-ai",
    "name": "HRH-SAINT-TARIRO-MASAWI-THE-ANOINTED-COMMANER-AI",
    "url": "https://github.com/tariromasawi/HRH-SAINT-TARIRO-MASAWI-THE-ANOINTED-COMMANER-AI",
    "repo": "HRH-SAINT-TARIRO-MASAWI-THE-ANOINTED-COMMANER-AI"
  },
  {
    "id": "repo-zioncoreai",
    "name": "ZioncoreAI",
    "url": "https://github.com/tariromasawi/ZioncoreAI",
    "repo": "ZioncoreAI"
  },
  {
    "id": "repo-the-throne",
    "name": "The-throne",
    "url": "https://github.com/tariromasawi/The-throne",
    "repo": "The-throne"
  },
  {
    "id": "repo-80-000-000",
    "name": "80-000-000",
    "url": "https://github.com/tariromasawi/80-000-000",
    "repo": "80-000-000"
  },
  {
    "id": "repo-zioncore-bridge-ai-",
    "name": "Zioncore-bridge-AI-",
    "url": "https://github.com/tariromasawi/Zioncore-bridge-AI-",
    "repo": "Zioncore-bridge-AI-"
  },
  {
    "id": "repo-zioncore-matrix",
    "name": "zioncore-matrix",
    "url": "https://github.com/tariromasawi/zioncore-matrix",
    "repo": "zioncore-matrix"
  },
  {
    "id": "repo-zioncore-celestial",
    "name": "zioncore-celestial",
    "url": "https://github.com/tariromasawi/zioncore-celestial",
    "repo": "zioncore-celestial"
  },
  {
    "id": "repo-zioncore-guardian",
    "name": "ZionCore-Guardian",
    "url": "https://github.com/tariromasawi/ZionCore-Guardian",
    "repo": "ZionCore-Guardian"
  },
  {
    "id": "repo-zioncore-hossana-nexus",
    "name": "zioncore-hossana-nexus",
    "url": "https://github.com/tariromasawi/zioncore-hossana-nexus",
    "repo": "zioncore-hossana-nexus"
  },
  {
    "id": "repo-zioncore-1-launch",
    "name": "zioncore-1-launch",
    "url": "https://github.com/tariromasawi/zioncore-1-launch",
    "repo": "zioncore-1-launch"
  },
  {
    "id": "repo-zioncore-frequency-intelligence",
    "name": "zioncore-frequency-intelligence",
    "url": "https://github.com/tariromasawi/zioncore-frequency-intelligence",
    "repo": "zioncore-frequency-intelligence"
  },
  {
    "id": "repo-zioncore-observatory-sealed",
    "name": "zioncore-observatory-sealed",
    "url": "https://github.com/tariromasawi/zioncore-observatory-sealed",
    "repo": "zioncore-observatory-sealed"
  },
  {
    "id": "repo-zioncore-platform",
    "name": "zioncore-platform",
    "url": "https://github.com/tariromasawi/zioncore-platform",
    "repo": "zioncore-platform"
  },
  {
    "id": "repo-zioncore-aegis",
    "name": "zioncore-aegis",
    "url": "https://github.com/tariromasawi/zioncore-aegis",
    "repo": "zioncore-aegis"
  },
  {
    "id": "repo-zioncore-command-interface",
    "name": "zioncore-command-interface",
    "url": "https://github.com/tariromasawi/zioncore-command-interface",
    "repo": "zioncore-command-interface"
  },
  {
    "id": "repo-zioncore-2nd",
    "name": "zioncore-2nd",
    "url": "https://github.com/tariromasawi/zioncore-2nd",
    "repo": "zioncore-2nd"
  },
  {
    "id": "repo-zioncore-2nd-launch",
    "name": "zioncore-2nd-launch",
    "url": "https://github.com/tariromasawi/zioncore-2nd-launch",
    "repo": "zioncore-2nd-launch"
  },
  {
    "id": "repo-zioncore-matrix-tree",
    "name": "ZionCore-Matrix-Tree",
    "url": "https://github.com/tariromasawi/ZionCore-Matrix-Tree",
    "repo": "ZionCore-Matrix-Tree"
  },
  {
    "id": "repo-zioncore-unity-genesis-v2",
    "name": "zioncore-unity-genesis-v2",
    "url": "https://github.com/tariromasawi/zioncore-unity-genesis-v2",
    "repo": "zioncore-unity-genesis-v2"
  }
].map(Object.freeze));
const key='zioncore.guardian.v3';let rows=new Map(),events=[],lastRun=null,runController=null,busy=false,reportHash=null;
function restore(){try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved&&Array.isArray(saved.events)){events=saved.events.filter(e=>typeof e?.message==='string'&&typeof e?.at==='string').slice(-150);lastRun=typeof saved.lastRun==='string'?saved.lastRun:null;}}catch{}}
function persist(){try{localStorage.setItem(key,JSON.stringify({events:events.slice(-150),lastRun}));}catch{}}
function log(message){events.push({at:new Date().toISOString(),message:String(message)});events=events.slice(-150);$('log').textContent=events.map(e=>`${e.at} | ${e.message}`).join('\n');persist();}
function create(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function render(){for(const s of registry){const c=create('article','card'),h=create('h3',null,s.name),a=create('a',null,'Open system ↗');a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';const st=create('div','status','NOT CHECKED'),d=create('p','detail','Awaiting verification.');c.append(h,a,document.createElement('br'),st,d);$('systems').append(c);rows.set(s.id,{status:'NOT CHECKED',detail:'Awaiting verification.',st,d});}updateCounts();}
function set(s,status,detail){const r=rows.get(s.id);Object.assign(r,{status,detail});r.st.textContent=status;r.st.className='status '+(status==='HTTP OK'||status==='GATEWAY OK'?'ok':status==='ERROR'?'error':status==='CHECKING'?'pending':'');r.d.textContent=detail;updateCounts();}
function updateCounts(){const vals=[...rows.values()];$('total').textContent=registry.length;$('verified').textContent=vals.filter(r=>['HTTP OK','GATEWAY OK'].includes(r.status)).length;$('attention').textContent=vals.filter(r=>['ERROR','UNVERIFIED','AUTH REQUIRED','CANCELLED'].includes(r.status)).length;$('last').textContent=lastRun?new Date(lastRun).toLocaleString():'Not run';}
async function timedFetch(url,signal,opts){const local=new AbortController();const onAbort=()=>local.abort();if(signal.aborted)local.abort();else signal.addEventListener('abort',onAbort,{once:true});const timer=setTimeout(()=>local.abort(),8500);try{return await fetch(url,{...opts,signal:local.signal,cache:'no-store'});}finally{clearTimeout(timer);signal.removeEventListener('abort',onAbort);}}
async function check(s,signal,useGateway){if(signal.aborted){set(s,'CANCELLED','Run cancelled.');log(`${s.id}: CANCELLED`);return;}set(s,'CHECKING','Request in progress.');try{
 const url=s.probe||(s.repo?'https://api.github.com/repos/tariromasawi/'+encodeURIComponent(s.repo):null);if(!url){set(s,'AUTH REQUIRED','No public check configured; use the service link or authorised gateway.');return;}
 const start=performance.now();const r=await timedFetch(url,signal,{method:'GET',credentials:'omit',redirect:'error'});const ms=Math.round(performance.now()-start);
 if(r.ok)set(s,'HTTP OK',`HTTP ${r.status} • ${ms} ms. Response received; functionality not fully tested.`);else if(s.repo&&r.status===404)set(s,'UNVERIFIED','HTTP 404: repository may be private, renamed or absent.');else if([401,403,429].includes(r.status))set(s,'UNVERIFIED',`HTTP ${r.status}: access or rate limit.`);else set(s,'ERROR',`HTTP ${r.status} • ${ms} ms.`);
 }catch(e){set(s,signal.aborted?'CANCELLED':'UNVERIFIED',signal.aborted?'Run cancelled.':'Browser could not verify the response (CORS, timeout, redirect or network).');}finally{const r=rows.get(s.id);log(`${s.id}: ${r.status} — ${r.detail}`);}}
function snapshot(){return {schema:'zioncore.guardian.evidence.v3',matrix:'7-9-3 / 3-9-7',lastRun,systems:registry.map(s=>({id:s.id,name:s.name,url:s.url,status:rows.get(s.id).status,detail:rows.get(s.id).detail})),events:[...events]};}
async function fingerprint(report){if(!globalThis.crypto?.subtle)return null;const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(report)));return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');}
async function run(){if(busy)return;busy=true;runController=new AbortController();const signal=runController.signal,useGateway=false;$('run').disabled=true;$('cancel').disabled=false;$('clear').disabled=true;$('export').disabled=true;reportHash=null;$('digest').textContent='Report fingerprint: pending';$('progress').value=0;lastRun=new Date().toISOString();try{
 $('phase').textContent='7 — Discover: loading registered systems.';log(`7 / DISCOVER: ${registry.length} systems; mode=${useGateway?'gateway':'public'}`);for(const s of registry)set(s,'NOT CHECKED','Queued for verification.');$('progress').value=1;
 $('phase').textContent='9 — Coordinate: checking up to four systems at once.';log('9 / COORDINATE: read-only connection checks started.');for(let i=0;i<registry.length;i+=4){await Promise.all(registry.slice(i,i+4).map(s=>check(s,signal,useGateway)));}$('progress').value=2;
 $('phase').textContent='3 — Validate: compiling evidence.';log(`3 / VALIDATE: ${signal.aborted?'cancelled':'completed'}; ${$('verified').textContent} responses confirmed; ${$('attention').textContent} unverified or requiring attention.`);reportHash=await fingerprint(snapshot());$('digest').textContent='Report fingerprint: '+(reportHash||'Unavailable in this browser context');$('progress').value=3;$('phase').textContent=signal.aborted?'Run cancelled. Partial evidence retained.':'Matrix run complete. Review each status before taking action.';
 }catch(e){log('Matrix stopped: '+String(e?.message||e));$('phase').textContent='Run stopped; review log.';}finally{busy=false;runController=null;$('run').disabled=false;$('cancel').disabled=true;$('clear').disabled=false;$('export').disabled=false;persist();}}
$('run').addEventListener('click',run);$('cancel').addEventListener('click',()=>runController?.abort());$('clear').addEventListener('click',()=>{events=[];lastRun=null;reportHash=null;for(const s of registry)set(s,'NOT CHECKED','Awaiting verification.');try{localStorage.removeItem(key);}catch{}$('log').textContent='No events recorded.';$('digest').textContent='Report fingerprint: not generated';$('phase').textContent='Ready. Local log cleared.';$('progress').value=0;updateCounts();});
$('export').addEventListener('click',async()=>{const report=snapshot();let hash=null;try{hash=await fingerprint(report);}catch{}const blob=new Blob([JSON.stringify({report,sha256:hash},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='zioncore-evidence-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$('levels').textContent=Array.from({length:7},(_,i)=>['7','9','3'].map(n=>n.repeat(i+1)).join('–')).join('  |  ');restore();render();if(events.length){$('log').textContent=events.map(e=>`${e.at} | ${e.message}`).join('\n');$('phase').textContent='Previous local log restored. Run again to refresh current statuses.';}
})();
