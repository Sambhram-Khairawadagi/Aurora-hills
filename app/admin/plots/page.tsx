"use client";
import { useEffect, useState, type FormEvent } from "react";
import { fields, label, statuses, type ListItem, type Details, type Entry } from "@/lib/plots";
import styles from "./register.module.css";

const api="/api/admin/plots";
const auth="/api/admin/auth";
const keys = Object.keys(fields) as (keyof Details)[];
const inputTypes:Partial<Record<keyof Details,string>>={bookedOn:"date",soldOn:"date",phone:"tel",receivedOn:"tel",price:"number"};

export default function Register() {
  const [items,setItems]=useState<ListItem[]>([]);
  const [filter,setFilter]=useState("");
  const [query,setQuery]=useState("");
  const [entry,setEntry]=useState<Entry|null>(null);
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(true);
  const [signed,setSigned]=useState(false);
  const [dirty,setDirty]=useState(false);

  function clear() {
    setEntry(null);setItems([]);setSigned(false);setDirty(false);
  }

  async function request(path:string,method="GET",body?:unknown) {
    const response=await fetch(path,{method,cache:"no-store",headers:{"Content-Type":"application/json"},
      body:body ? JSON.stringify(body) : undefined});
    const data=await response.json().catch(()=>null);
    if (response.status===401) clear();
    if (!response.ok || !data) throw new Error(data?.error || "Please reload the register.");
    return data;
  }
  async function task(fn:()=>Promise<void>) {
    setBusy(true);setMessage("");
    try { await fn(); }
    catch (e) { setMessage(e instanceof Error ? e.message : "Connection lost. Reload to check the latest status."); }
    finally {setBusy(false);}
  }
  async function refresh() {
    const data=await request(api);
    setItems(data.plots);
  }
  useEffect(()=>{
    void task(async()=>{
      if ((await request(auth)).authenticated) { setSigned(true);await refresh(); }
    });
    const reset=()=>{if(document.visibilityState==="visible" && Date.now()-last>15*60000) location.reload();
      if(document.visibilityState==="hidden") last=Date.now();};
    let last=Date.now();
    const restore=(e:PageTransitionEvent)=>{if(e.persisted) location.reload();};
    const timer=setTimeout(()=>location.reload(),4*3600*1000);
    document.addEventListener("visibilitychange",reset);
    window.addEventListener("pageshow",restore);
    return ()=>{clearTimeout(timer);document.removeEventListener("visibilitychange",reset);window.removeEventListener("pageshow",restore);};
  },[]);
  useEffect(()=>{
    if(!dirty)return;
    const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=true;};
    window.addEventListener("beforeunload",warn);
    return ()=>window.removeEventListener("beforeunload",warn);
  },[dirty]);
  function login(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password=new FormData(e.currentTarget).get("password"); e.currentTarget.reset();
    void task(async()=>{await request(auth,"POST",{password});setSigned(true);await refresh();});
  }
  const canLeave=()=>!dirty || confirm("Discard unsaved edits?");
  function open(id:string) {
    if (!canLeave()) return;
    void task(async()=>{const data=await request(api+"?id="+id);setEntry(data);setDirty(false);window.scrollTo(0,0);});
  }
  const sale=entry?.status==="Sold" || entry?.status==="Booked";
  function submit(e:FormEvent) {
    e.preventDefault();
    if (!entry) return;
    const warning=!sale && Object.values(entry.details).some(Boolean) ? " Current customer details will move to private history." : "";
    if (!confirm("Publish plot "+entry.id+" as "+label(entry.status)+" on the 3D tour?"+warning)) return;
    void task(async()=>{
      const data:Entry=await request(api,"POST",{...entry,confirm:entry.id+"/"+entry.status});
      setEntry(data);setDirty(false);
      setItems(rows=>rows.map(r=>r.id===data.id?{id:r.id,status:data.status,revision:data.revision}:r));
      window.scrollTo(0,0);
      setMessage("Plot "+data.id+" saved. The tour normally updates within 30 seconds.");
    });
  }
  const visible=items.filter(p=>(!filter || filter===p.status)&&p.id.startsWith(query.trim()));
  return <main className={styles.root}>
    <header><div><small>THE AURORA HILLS · STAFF</small><h1>Plot register</h1></div>
    {signed&&<button disabled={busy} onClick={()=>{if(canLeave())void task(async()=>{await request(auth,"DELETE");clear();});}}>Sign out</button>}</header>
    <section>
      <p role="status" aria-live="polite">{busy?"Please wait…":message}</p>
      {!signed ? <form className={styles.login} onSubmit={login}>
        <h2>Staff sign-in</h2>
        <label>Staff password<input type="password" name="password" autoComplete="current-password" required /></label>
        <button className={styles.primary} disabled={busy}>Open register</button>
      </form> : entry ? <form onSubmit={submit} autoComplete="off">
        <div className={styles.row}>
          <button type="button" disabled={busy} onClick={()=>{if(canLeave()){setEntry(null);setDirty(false);void task(refresh);}}}>← All plots</button>
          <button type="button" disabled={busy} onClick={()=>open(entry.id)}>Reload plot</button>
        </div>
        <h2>Plot #{entry.id}</h2>
        <p>{entry.updated ? "Last saved "+new Date(entry.updated).toLocaleString("en-IN",{timeZone:"Asia/Kolkata"})+" IST" : "No updates yet"}</p>
        <fieldset disabled={busy}>
          <label>Public status<select value={entry.status} onChange={e=>{setDirty(true);setEntry({...entry,status:e.target.value as Entry["status"]});}}>
            {statuses.map(s=><option key={s} value={s}>{label(s)}</option>)}
          </select></label>
          <p>Only the plot number and status appear on the tour. Unconfirmed shows as “Check availability”.</p>
          {sale && <><h3>Private sales details</h3><div className={styles.grid}>
            {keys.map(k=>{
              if (k==="soldOn" && entry.status!=="Sold") return null;
              const props={value:entry.details[k],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{
                setDirty(true);setEntry({...entry,details:{...entry.details,[k]:e.target.value}});
              }};
              return <label key={k}>{fields[k]}{k==="notes"?<textarea rows={3} maxLength={1200} {...props}/>:
                <input type={inputTypes[k]||"text"} list={k==="source"?"sources":undefined} maxLength={120} min={k==="price"?0:undefined} step={k==="price"?0.01:undefined} {...props}/>}</label>;
            })}
            <datalist id="sources">{["Google Ads","Meta","Housing","CommonFloor","Organic","Walk-in","Referral","Channel partner"].map(v=><option key={v}>{v}</option>)}</datalist>
          </div></>}
          <button className={styles.primary} disabled={!dirty}>Save plot #{entry.id}</button>
        </fieldset>
      </form> : <>
        <div className={styles.row}><button disabled={busy} onClick={()=>void task(refresh)}>Refresh</button>
        <a href="/explore-3d" target="_blank" rel="noopener noreferrer">Open 3D tour ↗</a></div>
        <div className={styles.grid}><label>Find plot number<input type="search" placeholder="e.g. 128" inputMode="numeric" value={query} onChange={e=>setQuery(e.target.value)}/></label>
        <label>Public status<select value={filter} onChange={e=>setFilter(e.target.value)}>
          <option value="">All plots ({items.length})</option>
          {statuses.map(s=><option key={s} value={s}>{label(s)} ({items.filter(p=>p.status===s).length})</option>)}
        </select></label></div>
        <p>{visible.length} plots · Select a number to update its status.</p>
        <div className={styles.plots}>{visible.map(p=><button type="button" disabled={busy} key={p.id} onClick={()=>open(p.id)} data-state={p.status}>
          <strong>#{p.id}</strong>{label(p.status)}</button>)}</div>
      </>}
    </section>
  </main>;
}
