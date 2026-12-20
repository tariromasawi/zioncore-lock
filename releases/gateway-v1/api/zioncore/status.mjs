// ZionCore authorised status gateway. Node.js / Vercel serverless.
// No provider keys or user data are returned. This endpoint is read-only.
import {timingSafeEqual,createHash} from "node:crypto";
const hash=s=>createHash("sha256").update(s).digest();
const auth=(req)=>{const key=process.env.ZIONCORE_GATEWAY_TOKEN;if(!key||key.length<32)return false;const presented=String(req.headers.authorization||"");return timingSafeEqual(hash(presented),hash("Bearer "+key))};
const specs=Object.freeze({
  "command":{env:"ZIONCORE_COMMAND_HEALTH_URL",optionalToken:"ZIONCORE_COMMAND_READ_TOKEN"},
  "second":{url:"https://zioncore-2nd-production.web.app/"},
  "frequency":{url:"https://zioncore.replit.app/api/healthz"},
  "divinemoney":{url:"https://divinemoney.org/"},
  "masawi":{url:"https://masawi.org/"},
  "firebase-main":{url:"https://firebase.googleapis.com/v1beta1/projects/ethereal-throne-b20e6",token:"GOOGLE_ACCESS_TOKEN"},
  "firebase-second":{url:"https://firebase.googleapis.com/v1beta1/projects/zioncore-2nd-production",token:"GOOGLE_ACCESS_TOKEN"},
  "vercel":{url:"https://api.vercel.com/v9/projects/zioncore-unity-genesis?teamId=team_TlRJdoVTIg6p0pHXIi8c9J6K",token:"VERCEL_READ_TOKEN"},
  "stripe":{url:"https://api.stripe.com/v1/account",token:"STRIPE_READ_KEY"},
  "openai":{url:"https://api.openai.com/v1/models",token:"OPENAI_API_KEY"},
  "gemini":{url:"https://generativelanguage.googleapis.com/v1beta/models",header:"x-goog-api-key",token:"GEMINI_API_KEY"},
  "grok":{url:"https://api.x.ai/v1/models",token:"XAI_API_KEY"},
  "repo-twin-engine-":{url:"https://api.github.com/repos/tariromasawi/Twin-Engine-",token:"GITHUB_READ_TOKEN"},
  "repo-zioncore-command-interface":{url:"https://api.github.com/repos/tariromasawi/zioncore-command-interface",token:"GITHUB_READ_TOKEN"}
});
export default async function handler(req,res){
  res.setHeader("Cache-Control","no-store");
  res.setHeader("X-Content-Type-Options","nosniff");
  if(req.method!=="GET"){res.setHeader("Allow","GET");return res.status(405).json({ok:false,status:"METHOD_NOT_ALLOWED"})}
  if(!process.env.ZIONCORE_GATEWAY_TOKEN||process.env.ZIONCORE_GATEWAY_TOKEN.length<32)return res.status(503).json({ok:false,status:"GATEWAY_NOT_CONFIGURED"});
  if(!auth(req))return res.status(401).json({ok:false,status:"AUTH_REQUIRED"});
  const system=typeof req.query?.system==="string"?req.query.system:"";
  if(!Object.hasOwn(specs,system))return res.status(404).json({system,ok:false,status:"UNKNOWN_SYSTEM"});
  const s=specs[system],key=s.token&&process.env[s.token],url=s.url||process.env[s.env];
  if(!url||(s.token&&!key))return res.status(503).json({system,ok:false,status:"PROVIDER_NOT_CONFIGURED"});
  let u;try{u=new URL(url);if(u.protocol!=="https:"||u.username||u.password)throw Error();if(s.env&&!u.hostname.endsWith(".replit.app"))throw Error()}catch{return res.status(503).json({system,ok:false,status:"INVALID_PROVIDER_CONFIGURATION"})}
  const headers={Accept:"application/json","User-Agent":"ZionCore-ReadOnly-Gateway/1.0"};
  if(key)headers[s.header||"Authorization"]=s.header?key:"Bearer "+key;
  if(s.optionalToken&&process.env[s.optionalToken])headers.Authorization="Bearer "+process.env[s.optionalToken];
  const started=Date.now();
  try{const response=await fetch(u,{method:"GET",headers,redirect:"error",signal:AbortSignal.timeout(8000),cache:"no-store"});const status=response.status;await response.body?.cancel();return res.status(200).json({system,ok:response.ok,status:response.ok?"REACHABLE":status===401||status===403?"PROVIDER_AUTH_REQUIRED":status===429?"RATE_LIMITED":"UPSTREAM_ERROR",httpStatus:status,latencyMs:Date.now()-started,checkedAt:new Date().toISOString()})}catch{return res.status(200).json({system,ok:false,status:"NETWORK_UNVERIFIED",checkedAt:new Date().toISOString()})}
}
