import { unstable_noStore as noStore } from "next/cache";
import { get, put, BlobPreconditionFailedError } from "@vercel/blob";
import { createHash, randomUUID } from "node:crypto";
import drawing from "@/tour-viewer/src/data/illustration.json";
import { emptySpecs, validSpecs, type Specs, blank, validStatus, type ListItem, type Entry } from "./plots";

export const ids = drawing.filter(p=>p.kind==="plot").map(p=>p.id);
const indexKey = "register/v1/index.json";
type Pointer = ListItem & { record:string; recordRevision?:number; specs?:Specs };
type Catalog = Record<string,Specs & {revision?:number;status:ListItem["status"]}>;
type Index = Record<string,Pointer>;
const options = {access:"private",addRandomSuffix:false,contentType:"application/json"} as const;
export class Conflict extends Error {}

function checkStore() {
  if (!process.env.BLOB_READ_WRITE_TOKEN || (process.env.VERCEL && process.env.VERCEL_ENV!=="production"))
    throw new Error("Register unavailable");
}

async function read(key:string) {
  noStore();
  checkStore();
  const file = await get(key,{access:"private",useCache:false});
  if (!file) return null;
  if (file.statusCode!==200 || !file.blob.etag) throw new Error("Missing revision");
  return {etag:file.blob.etag, data:await new Response(file.stream).json()};
}

// Only called during deployment by authenticated staff. Never reset an existing index.
export async function initialize() {
  checkStore();
  if (!await read(indexKey)) {
    const created = await put(indexKey,JSON.stringify({schema:1,plots:{},initializing:true}),{...options,allowOverwrite:false});
    // Exercise the same conditional-write path as sales, without creating a test plot.
    await put(indexKey,JSON.stringify({schema:1,plots:{}}),{...options,ifMatch:created.etag});
  }
  await snapshot();
}

export async function snapshot() {
  const file = await read(indexKey);
  if (!file || file.data?.schema!==1 || !file.data.plots || Array.isArray(file.data.plots) ||
      typeof file.data.plots!=="object") throw new Error("Invalid register");
  const index:Index = file.data.plots;
  for (const [id,p] of Object.entries(index)) {
    if (!ids.includes(id) || p.id!==id || !validStatus(p.status) ||
        !Number.isSafeInteger(p.revision) || p.revision<1 ||
        !/^[a-f0-9-]{36}$/.test(p.record)) throw new Error("Invalid plot");
  }
  const catalog:Catalog | undefined = file.data.catalog;
  const list:ListItem[] = ids.map(id=>{
    const row = catalog?.[id];
    if (catalog && (!row || !validStatus(row.status) || !validSpecs(row))) throw new Error("Invalid inventory");
    if (index[id]?.specs && !validSpecs(index[id].specs!)) throw new Error("Invalid specifications");
    return {id,status:index[id]?.status??row?.status??"Pending",revision:index[id]?.revision??row?.revision??(row?1:0)};
  });
  const specifications = (id:string):Specs=>{
    const {area,bill,facing,rate,confirmedFacing,features} = index[id]?.specs ?? catalog?.[id] ?? emptySpecs;
    return {area,bill,facing,rate,confirmedFacing,features};
  };
  return {index,catalog,list,specifications,etag:file.etag};
}

// One approved staff inventory only. Neither customer information nor sale amounts are accepted.
// Import the reference beneath the live register, so even an explicit change to Pending wins.
export async function importReference(body:string) {
  const digest=createHash("sha256").update(body).digest("hex");
  if(digest!=="5a2aa227972c4f1361cdc97bf2362e24161672ba8165367d1839b407799bc67a") throw new Error("Unapproved inventory");
  const {index,etag,catalog:existing}=await snapshot();
  if(existing) return {alreadyImported:true};
  const rows=JSON.parse(body);
  const catalog:Catalog={};
  for(const {id,status,area,bill,facing,rate} of rows){
    const confirmedFacing=!!drawing.find(p=>p.id===id)?.dim;
    if(!ids.includes(id)||catalog[id]||!validStatus(status)) throw new Error("Invalid reference");
    catalog[id]={status,area,bill,facing,rate,confirmedFacing};
    if(!validSpecs(catalog[id])) throw new Error("Invalid specifications");
  }
  if(Object.keys(catalog).length!==ids.length) throw new Error("Incomplete reference");
  await put(indexKey,JSON.stringify({schema:1,plots:index,catalog}),{...options,ifMatch:etag});
  return {imported:ids.length-Object.keys(index).length,preserved:Object.keys(index).length};
}

const recordKey = (id:string, key:string) => "register/v1/records/"+id+"/"+key+".json";

export async function detail(id:string):Promise<Entry> {
  return readEntry(id,await snapshot());
}

async function readEntry(id:string,{index,specifications,list}:Awaited<ReturnType<typeof snapshot>>):Promise<Entry> {
  const specs=specifications(id);
  const pointer = index[id];
  if (!pointer) return {...list.find(p=>p.id===id)!,specs,details:blank,updated:""};
  const file = await read(recordKey(id,pointer.record));
  if (!file || file.data.id!==id || file.data.revision!==(pointer.recordRevision??pointer.revision) || file.data.status!==pointer.status)
    throw new Error("Invalid record");
  return {id,specs,status:pointer.status,revision:pointer.revision,details:{...blank,...file.data.details},updated:file.data.updated};
}

// A record is immutable. Only a successful conditional index update makes it current.
// The public reader never opens a record, even for booked or sold plots.
export async function save(entry:Entry) {
  const state=await snapshot();
  const {index,etag,catalog,list}=state;
  const prior = index[entry.id];
  if (entry.revision !== list.find(p=>p.id===entry.id)?.revision) throw new Conflict();
  await checkpoint(state);
  const revision = entry.revision+1;
  const record = randomUUID();
  const next = {...entry,revision};
  await put(recordKey(entry.id,record),JSON.stringify({...next,previous:prior?.record??null}),
    {...options,allowOverwrite:false});
  index[entry.id]={id:entry.id,status:entry.status,revision,record,specs:entry.specs};
  await publish(index,catalog,etag);
  return next;
}

async function publish(index:Index,catalog:Catalog|undefined,etag:string) {
  try {
    await put(indexKey,JSON.stringify({schema:1,plots:index,catalog}),{...options,ifMatch:etag});
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError) throw new Conflict();
    throw error;
  }
}

type State=Awaited<ReturnType<typeof snapshot>>;

async function checkpoint({index,catalog}:State) {
  // Keep the exact pre-edit pointers, including the previous catalogue and bulk revisions.
  await put("register/v1/checkpoints/"+Date.now()+"-"+randomUUID()+".json",
    JSON.stringify({schema:1,plots:index,catalog}),{...options,allowOverwrite:false});
}

export async function inventory() {
  const state=await snapshot();
  const rows=state.list.map(row=>({...row,specs:state.specifications(row.id)}));
  const sales=rows.filter(p=>p.status==="Sold"||p.status==="Booked");
  const records=[];
  for(let i=0;i<sales.length;i+=8) {
    const group=await Promise.all(sales.slice(i,i+8).map(async p=>{
      const {price,channel,source,executive,bookedOn,soldOn}=(await readEntry(p.id,state)).details;
      return {id:p.id,status:p.status,price,channel,source,executive,bookedOn,soldOn};
    }));
    records.push(...group);
  }
  return {rows,records};
}

// Change only the list specifications. Keep the exact private record pointer even on a sold plot.
export async function bulk(rows:unknown[]) {
  const state=await snapshot();
  const {catalog,index,list,etag}=state;
  if(!catalog) throw new Conflict();
  const changes=new Map<string,Specs>();
  for(const item of rows) {
    if(!item || typeof item!=="object") return false;
    const {id,revision,area,bill,rate,facing,confirmedFacing}=item as Specs & ListItem;
    if(!ids.includes(id)||changes.has(id)||Object.keys(item).some(k=>!["id","revision","area","bill","rate","facing","confirmedFacing"].includes(k))) return false;
    if(list.find(r=>r.id===id)?.revision!==revision) throw new Conflict();
    const specs={area,bill,rate,facing,confirmedFacing};
    const prior=state.specifications(id);
    if(!validSpecs(specs)||(!facing&&confirmedFacing)||
       (["area","bill","rate","facing"] as const).some(k=>prior[k]&&!specs[k])) return false;
    changes.set(id,{...specs,features:prior.features});
  }
  await checkpoint(state);
  for(const [id,specs] of Array.from(changes)) {
    const ptr=index[id];
    if(ptr) index[id]={...ptr,recordRevision:ptr.recordRevision??ptr.revision,revision:ptr.revision+1,specs};
    else catalog[id]={...specs,status:catalog[id].status,revision:(catalog[id].revision??1)+1};
  }
  await publish(index,catalog,etag);
  return changes.size;
}
