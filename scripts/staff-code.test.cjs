const assert=require("node:assert/strict");
const ts=require("typescript");
const crypto=require("node:crypto");
const source=require("node:fs").readFileSync("lib/staff-code.ts","utf8");
const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
let value,version=0;
const storage={
  get:async()=>value?{stream:value,statusCode:200,blob:{etag:String(version)}}:null,
  put:async(_,data,opts)=>{
    assert.equal(opts.access,"private");
    if(value && opts.ifMatch!==String(version))throw Error("Conflict");
    version++;
    value=data;
  }
};
const api={};
new Function("exports","require","process",js)(api,id=>({
  "@vercel/blob":storage,"node:crypto":crypto,"./staff-verifier":{verifier:"fixture"}
})[id],{env:{BLOB_READ_WRITE_TOKEN:"fixture"}});
(async()=>{
  const good=String(crypto.randomInt(10000,100000)),bad="00000";
  await assert.rejects(api.unlock(good));
  assert(await api.configure(good));
  assert.equal(await api.configure(bad),false);
  assert.equal(await api.unlock(good,1),"allow");
  const race=await Promise.allSettled([api.unlock(bad,2),api.unlock(bad,2)]);
  assert.equal(race.filter(r=>r.status==="fulfilled").length,1);
  for(let i=2;i<=5;i++)assert.equal(await api.unlock(bad,10+i),i===5?"locked":"incorrect");
  assert.equal(await api.unlock(good,86400014),"locked");
  assert.equal(await api.unlock(good,86400016),"allow");
  assert.equal(JSON.parse(value).failures,0);
  console.log("Staff code, concurrency, lockout and expiry passed.");
})().catch(e=>{console.error(e);process.exitCode=1});
