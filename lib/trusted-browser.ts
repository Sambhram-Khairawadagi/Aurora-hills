import {createHmac,randomBytes,timingSafeEqual} from "node:crypto";
import {get,head,put} from "@vercel/blob";
import {verifier} from "./staff-verifier";

export const deviceCookie="aurora_trusted";
export const trustSeconds=30*24*60*60;
const opts={access:"private",contentType:"application/json",addRandomSuffix:false} as const;
const root="staff/v1/";
function mac(scope:string,value:string){
  const secret=process.env.BLOB_READ_WRITE_TOKEN;
  if(!secret||(process.env.VERCEL&&process.env.VERCEL_ENV!=="production"))throw Error("Unavailable");
  return createHmac("sha256",secret).update("staff-pin-v1/"+scope+"/"+verifier+"/"+value).digest("hex");
}
const pinFile=()=>root+mac("path","pin")+".json";
const matches=(a:string,b:string)=>/^[a-f0-9]{64}$/.test(a)&&timingSafeEqual(Buffer.from(a),Buffer.from(b));
async function read(path:string){
  const result=await get(path,{access:"private",useCache:false,headers:{"accept-encoding":"identity"}});
  if(!result||result.statusCode!==200)return null;
  return new Response(result.stream).json();
}

// Called only after full password verification. No overwrite or PIN reset by session.
export async function configure(pin:string){
  const digest=mac("code",pin);
  const prior=await read(pinFile());
  if(prior)return matches(prior.digest,digest);
  await put(pinFile(),JSON.stringify({digest}),{...opts,allowOverwrite:false});
  return true;
}

function pathFor(cookie?:string){
  if(!cookie||!/^([a-f0-9]{64})\.([a-f0-9]{64})$/.test(cookie))return null;
  const [id,sig]=cookie.split(".");
  return matches(sig,mac("device",id))?root+"browsers/"+mac("record",id)+".json":null;
}
export async function enroll(){
  if(!(await read(pinFile()))?.digest)throw Error("PIN unavailable");
  const id=randomBytes(32).toString("hex");
  const token=id+"."+mac("device",id);
  await put(pathFor(token)!,JSON.stringify({expires:Date.now()+trustSeconds*1000,failures:0}),{...opts,allowOverwrite:false});
  return token;
}

export async function forget(token?:string){
  const path=pathFor(token);
  if(path)await put(path,JSON.stringify({expires:0,failures:5}),{...opts,allowOverwrite:true});
}
export async function unlock(token:string|undefined,pin:string){
  const path=pathFor(token);
  if(!path)return "locked";
  // Read the storage version first. Never issue a session until the conditional
  // write wins, even on a correct PIN. Concurrent requests cannot bypass limits.
  const {etag}=await head(path);
  const state=await read(path);
  if(!etag||!state||!Number.isSafeInteger(state.expires)||state.expires<=Date.now()||
     !Number.isInteger(state.failures)||state.failures<0||state.failures>=5)return "locked";
  const secret=await read(pinFile());
  if(!secret)throw Error("Unavailable");
  const ok=matches(secret.digest,mac("code",pin));
  state.failures=ok?0:state.failures+1;
  await put(path,JSON.stringify(state),{...opts,ifMatch:etag});
  return ok?"allow":state.failures>=5?"locked":"incorrect";
}
