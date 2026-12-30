// Run from a trusted Windows staff profile only. No plaintext inventory files.
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const profile=path.join(process.env.LOCALAPPDATA,"AuroraHills");
const password=fs.readFileSync(path.join(profile,"Production-admin.txt"),"utf8").trim().split(/\r?\n/).at(-1);
const folder=path.join(profile,"RegisterBackups");
const origin=process.argv.includes("--local")?"http://127.0.0.1:3205":"https://www.theaurorahills.com";
let cookie="";
async function request(route,method="GET",data) {
  const res=await fetch(origin+"/api/admin/"+route,{method,headers:{origin,cookie,"Content-Type":"application/json"},
    redirect:"error",body:data?JSON.stringify(data):undefined,signal:AbortSignal.timeout(30000)});
  if(!res.ok)throw Error("Request failed with HTTP "+res.status);
  if(method==="POST")cookie=res.headers.get("set-cookie").split(";")[0];
  return res.json();
}
function key(salt){return crypto.scryptSync(password,salt,32,{N:65536,r:8,p:1,maxmem:128*1024*1024});}
function verify(filename) {
  const {salt,iv,tag,body}=JSON.parse(fs.readFileSync(filename,"utf8"));
  const bytes=s=>Buffer.from(s,"base64");
  const dec=crypto.createDecipheriv("aes-256-gcm",key(bytes(salt)),bytes(iv));
  dec.setAuthTag(bytes(tag));
  const snapshot=JSON.parse(Buffer.concat([dec.update(bytes(body)),dec.final()]).toString());
  if(snapshot.rows.length!==389||new Set(snapshot.rows.map(r=>r.id)).size!==389||snapshot.edits.some(e=>!e.details))throw Error("Incomplete archive");
  console.log("Verified encrypted snapshot",snapshot.date,snapshot.rows.length,"plots,",snapshot.edits.length,"private revisions");
}
async function backup(){
  if(process.argv[2]==="--verify")return verify(process.argv[3]);
  if(password.length!==43)throw Error("Check the staff password file");
  await request("auth","POST",{password});
  try{
    const {rows}=await request("plots?view=inventory");
    if(rows.length!==389)throw Error("Unexpected inventory count");
    const edits=[];
    // Include every current transaction as well as single-plot edits, even before the first catalogue import.
    for(const row of rows.filter(r=>r.edited??(r.revision>1||["Sold","Booked"].includes(r.status)))) {
      const entry=await request("plots?id="+row.id);
      if(entry.revision!==row.revision)throw Error("Register changed during backup");
      edits.push(entry);
    }
    const after=(await request("plots?view=inventory")).rows;
    if(JSON.stringify(rows)!==JSON.stringify(after))throw Error("Register changed during backup");
    const date=new Date().toISOString(),salt=crypto.randomBytes(16),iv=crypto.randomBytes(12);
    const enc=crypto.createCipheriv("aes-256-gcm",key(salt),iv);
    const body=Buffer.concat([enc.update(JSON.stringify({date,origin,rows,edits})),enc.final()]);
    const data={version:1,salt:salt.toString("base64"),iv:iv.toString("base64"),tag:enc.getAuthTag().toString("base64"),body:body.toString("base64")};
    fs.mkdirSync(folder,{recursive:true,mode:0o700});
    const file=path.join(folder,(origin.startsWith("https")?"live-":"test-")+date.replaceAll(":","-")+".enc");
    fs.writeFileSync(file,JSON.stringify(data),{flag:"wx",mode:0o600});
    verify(file);
  }finally{await request("auth","DELETE");}
}
backup().catch(e=>{console.error("Backup failed.",e.message);process.exitCode=1;});
