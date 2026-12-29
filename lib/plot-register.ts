import { unstable_noStore as noStore } from "next/cache";
import { get, put, BlobPreconditionFailedError } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import drawing from "@/tour-viewer/src/data/illustration.json";
import { blank, validStatus, type ListItem, type Entry } from "./plots";

export const ids = drawing.filter(p=>p.kind==="plot").map(p=>p.id);
const indexKey = "register/v1/index.json";
type Pointer = ListItem & { record:string };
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
  const list:ListItem[] = ids.map(id=>({id,status:index[id]?.status??"Pending",revision:index[id]?.revision??0}));
  return {index,list,etag:file.etag};
}

const recordKey = (id:string, key:string) => "register/v1/records/"+id+"/"+key+".json";

export async function detail(id:string):Promise<Entry> {
  const {index} = await snapshot();
  const pointer = index[id];
  if (!pointer) return {id,status:"Pending",revision:0,details:blank,updated:""};
  const file = await read(recordKey(id,pointer.record));
  if (!file || file.data.id!==id || file.data.revision!==pointer.revision || file.data.status!==pointer.status)
    throw new Error("Invalid record");
  return {id,status:pointer.status,revision:pointer.revision,details:file.data.details,updated:file.data.updated};
}

// A record is immutable. Only a successful conditional index update makes it current.
// The public reader never opens a record, even for booked or sold plots.
export async function save(entry:Entry) {
  const {index,etag} = await snapshot();
  const prior = index[entry.id];
  if (entry.revision !== (prior?.revision??0)) throw new Conflict();
  const revision = entry.revision+1;
  const record = randomUUID();
  const next = {...entry,revision};
  await put(recordKey(entry.id,record),JSON.stringify({...next,previous:prior?.record??null}),
    {...options,allowOverwrite:false});
  index[entry.id]={id:entry.id,status:entry.status,revision,record};
  try {
    await put(indexKey,JSON.stringify({schema:1,plots:index}),{...options,ifMatch:etag});
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError) throw new Conflict();
    throw error;
  }
  return next;
}
