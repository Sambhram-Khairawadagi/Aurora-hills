import {createHmac,randomBytes,timingSafeEqual} from "node:crypto";
import {get,put} from "@vercel/blob";
import {verifier} from "./staff-verifier";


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

// One shared limit across all browsers. A stale or competing write must fail
// before a session can be issued. Existing records contain just the digest.
export async function unlock(pin:string,now=Date.now()){
  const path=pinFile();
  const result=await get(path,{access:"private",useCache:false,headers:{"accept-encoding":"identity"}});
  if(!result || result.statusCode!==200 || !result.blob.etag)throw Error("Unavailable");
  const {digest,failures=0,until=0}=await new Response(result.stream).json();
  if(!Number.isSafeInteger(until)||!Number.isSafeInteger(failures)||failures<0||failures>5||
     !/^[a-f0-9]{64}$/.test(digest))throw Error("Invalid record");
  if(until>now && failures>=5)return "locked";
  const ok=matches(digest,mac("code",pin));
  const count=ok?0:(until>now?failures:0)+1;
  const expires=ok?0:now+86400000;
  await put(path,JSON.stringify({digest,failures:count,until:expires,nonce:randomBytes(16).toString("hex")}),
    {...opts,ifMatch:result.blob.etag});
  return ok?"allow":count>=5?"locked":"incorrect";
}
