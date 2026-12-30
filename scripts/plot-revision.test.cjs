// In-memory storage fixture. No network, private records, or live credentials.
const ts=require("typescript"),fs=require("node:fs"),assert=require("node:assert/strict");
const {BlobPreconditionFailedError}=require("@vercel/blob");
const src=fs.readFileSync("lib/plot-register.ts","utf8")+"\nexport {publish};";
const js=ts.transpileModule(src,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText;
let saved,version,writes,race;
const mock={
 BlobPreconditionFailedError,
 head:async()=>({etag:version}),
 get:async()=>({statusCode:200,blob:{etag:"http"},stream:saved}),
 put:async(key,body,{ifMatch})=>{
   ++writes;
   if(race&&writes===2)version="concurrent";
   if(!ifMatch||ifMatch!==version)throw new BlobPreconditionFailedError();
   saved=body;
 }
};
const api={};
new Function("exports","require","process",js)(api,id=>({
 "next/cache":{unstable_noStore(){}},
 "@vercel/blob":mock,"node:crypto":require("node:crypto"),
 "@/tour-viewer/src/data/illustration.json":[], "@/lib/plots":{}
})[id],{env:{BLOB_READ_WRITE_TOKEN:"isolated"}});
(async()=>{
 const state={index:{},catalog:{},etag:"http",original:'{"schema":1}'};
 saved=state.original;version="storage";writes=0;
 await api.publish(state);
 assert.equal(writes,2);
 assert.equal(JSON.parse(saved).schema,1);
 saved='{"schema":1,"staffEdit":true}';writes=0;
 await assert.rejects(api.publish(state),api.Conflict);
 assert.equal(writes,1);
 assert(JSON.parse(saved).staffEdit);
 saved=state.original;writes=0;race=true;
 await assert.rejects(api.publish(state),api.RegisterWriteFailure);
 assert.equal(saved,state.original);
 console.log("Storage validator, intervening edit and second-write race passed");
})().catch(e=>{console.error(e);process.exitCode=1});
