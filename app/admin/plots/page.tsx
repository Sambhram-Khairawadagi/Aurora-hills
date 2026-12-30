"use client";
import { useEffect, useState, type FormEvent } from "react";
import { shares, plotFeatures, directions, bookingChannels, fields, label, statuses, type Details, type Entry } from "@/lib/plots";
import {Desk} from "./Desk";
import {type Summary,estimate,money} from "./inventory";
import styles from "./register.module.css";

const api="/api/admin/plots";
const auth="/api/admin/auth";
const keys = Object.keys(fields) as (keyof Details)[];
const inputTypes:Partial<Record<keyof Details,string>>={bookedOn:"date",soldOn:"date",phone:"tel",receivedOn:"tel",price:"number"};

export default function Register() {
  const [data,setData]=useState<Summary>({rows:[],records:[]});
  const items=data.rows;
  const [filter,setFilter]=useState("");
  const [share,setShare]=useState("");
  const [query,setQuery]=useState("");
  const [entry,setEntry]=useState<Entry|null>(null);
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(true);
  const [signed,setSigned]=useState(false);
  const [dirty,setDirty]=useState(false);

  function clear() {
    setEntry(null);setData({rows:[],records:[]});setSigned(false);setDirty(false);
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
    setData(await request(api+"?view=inventory"));
  }
  useEffect(()=>{
    void task(async()=>{
      if ((await request(auth)).authenticated) { setSigned(true);await refresh(); }
    });
    const lock=()=>{
      clear();
      void request(auth,"DELETE").catch(()=>null);
      setMessage("Session locked after 15 minutes of inactivity. Sign in again.");
    };
    const reset=()=>{if(document.visibilityState==="visible" && Date.now()-last>15*60000) lock();
      if(document.visibilityState==="hidden") last=Date.now();};
    let last=Date.now();
    const restore=(e:PageTransitionEvent)=>{if(e.persisted) lock();};
    let idle:ReturnType<typeof setTimeout>;
    const resetIdle=()=>{
      clearTimeout(idle);
      idle=setTimeout(lock,900000);
    };
    const activity=["pointerdown","keydown","touchstart","wheel"];
    activity.forEach(key=>window.addEventListener(key,resetIdle));
    resetIdle();
    const timer=setTimeout(()=>location.reload(),4*3600*1000);
    document.addEventListener("visibilitychange",reset);
    window.addEventListener("pageshow",restore);
    return ()=>{activity.forEach(key=>window.removeEventListener(key,resetIdle));clearTimeout(idle);clearTimeout(timer);document.removeEventListener("visibilitychange",reset);window.removeEventListener("pageshow",restore);};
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
  function editSpecs(change:Partial<Entry["specs"]>) {
    if(!entry) return;
    setDirty(true);
    setEntry({...entry,specs:{...entry.specs,...change}});
  }
  const sale=entry?.status==="Sold" || entry?.status==="Booked"&&!entry.allocation?.withheld;
  function submit(e:FormEvent) {
    e.preventDefault();
    if (!entry) return;
    const warning=!sale && Object.values(entry.details).some(Boolean) ? " Current customer details will move to private history." : "";
    if (!confirm("Publish plot "+entry.id+" as "+label(entry.status)+" on the 3D tour?"+warning)) return;
    void task(async()=>{
      const data:Entry=await request(api,"POST",{...entry,confirm:entry.id+"/"+entry.status});
      setEntry(data);setDirty(false);

      window.scrollTo(0,0);
      setMessage("Plot "+data.id+" saved. The tour normally updates within 30 seconds.");
    });
  }
  const visible=items.filter(p=>(!share||(p.allocation?.share||"Unassigned")===share)&&(!filter || filter===p.status)&&p.id.startsWith(query.trim()));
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
          <label>Public status<select value={entry.status} onChange={e=>{setDirty(true);setEntry({...entry,status:e.target.value as Entry["status"],allocation:entry.allocation?{...entry.allocation,withheld:false}:undefined});}}>
            {statuses.map(s=><option key={s} value={s}>{label(s)}</option>)}
          </select></label>
          <p>Unconfirmed shows as “Check availability”. Buyer details and booking source stay private.</p>
          <div className={styles.privateBox}>
            <label>Share allocation · private
              <select value={entry.allocation?.share||""} onChange={e=>{
                const selected=e.target.value as typeof shares[number]|"";
                setDirty(true);
                setEntry({...entry,allocation:{...entry.allocation,share:selected,withheld:!!selected&&!!entry.allocation?.withheld}});
              }}>
                <option value="">Unassigned</option>{shares.map(v=><option key={v}>{v}</option>)}
              </select>
            </label>
            {entry.allocation?.sqm&&<p>Source area · {entry.allocation.sqm} m². {entry.allocation.plc?"Reference pricing factor × "+entry.allocation.plc:""}</p>}
            {entry.status==="Booked"&&entry.allocation?.share&&<label className={styles.tick}>
              <input type="checkbox" checked={entry.allocation.withheld}
                disabled={Object.values(entry.details).some(Boolean)}
                onChange={e=>{setDirty(true);setEntry({...entry,allocation:{...entry.allocation!,withheld:e.target.checked}})}}/>
              Share allocation only · exclude from buyer bookings
            </label>}
            <p>Only the status and public plot facts appear in the tour. Changing the share alone does not reserve a plot.</p>
          </div>
          <h3>Public plot details</h3>
          <div className={styles.grid}>
            {(["area","bill","rate"] as const).map(key=><label key={key}>
              {{area:"Plot area (sq ft)",bill:"Pricing area (sq ft)",rate:"Indicative rate (₹ per sq ft)"}[key]}
              <input type="number" inputMode="decimal" step="0.01" min="0" max="100000" placeholder="Not supplied"
                value={entry.specs[key]||""} onChange={e=>editSpecs({[key]:Number(e.target.value)})}/>
            </label>)}
            <label>Facing<select value={entry.specs.facing} onChange={e=>editSpecs({facing:e.target.value,confirmedFacing:false})}>
              <option value="">Not supplied</option>{directions.map(d=><option key={d}>{d}</option>)}
            </select></label>
            {entry.specs.facing && <label>Facing source<select value={entry.specs.confirmedFacing?"confirmed":"model"}
              onChange={e=>editSpecs({confirmedFacing:e.target.value==="confirmed"})}>
              <option value="model">Illustrative model</option><option value="confirmed">Confirmed from plan</option>
            </select></label>}
          </div>
          <h3>Plan-confirmed location features</h3>
          <p>Tick only features confirmed for this plot by the builder. Leave unknown features unchecked.</p>
          <div className={styles.row}>{plotFeatures.map(f=><label key={f} className={styles.tick}>
            <input type="checkbox" checked={!!entry.specs.features?.includes(f)} onChange={e=>{
              const features=entry.specs.features||[];
              editSpecs({features:e.target.checked?[...features,f]:features.filter(x=>x!==f)});
            }}/>{f}</label>)}</div>
          <p>Leave unknown values blank. Only available plots show a rate. Use the list rate here, never the buyer’s agreed price.</p>
          {estimate(entry)>0&&<p>Indicative land estimate · {money(estimate(entry))}{estimate(entry)<4200000?" · Below the advertised starting price. Verify charges before quoting.":""}</p>}
          {entry.id==="313"&&<p>The schedule lists 1,453.13 sq ft measured and 1,500 sq ft for pricing.</p>}
          {sale && <><h3>Private sales details</h3><div className={styles.grid}>
            {keys.map(k=>{
              if (k==="soldOn" && entry.status!=="Sold") return null;
              const props={value:entry.details[k],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{
                setDirty(true);setEntry({...entry,details:{...entry.details,[k]:e.target.value}});
              }};
              if (k==="channel") return <label key={k}>Booking through (private)
                <select value={entry.details.channel} onChange={e=>{setDirty(true);setEntry({...entry,details:{...entry.details,channel:e.target.value}});}}>
                  <option value="">Unspecified</option>{bookingChannels.map(c=><option key={c}>{c}</option>)}
                </select></label>;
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
        <Desk data={data} open={open} busy={busy} apply={changes=>task(async()=>{
          const rows=changes.map(({id,revision,specs})=>({id,revision,...specs}));
          await request(api,"PATCH",{rows,confirm:"inventory/"+rows.length});
          setData({rows:[],records:[]});await refresh();setMessage(rows.length+" plot updates published.");
        })}/>
        <div className={styles.grid}><label>Find plot number<input type="search" placeholder="e.g. 128" inputMode="numeric" value={query} onChange={e=>setQuery(e.target.value)}/></label>
        <label>Public status<select value={filter} onChange={e=>setFilter(e.target.value)}>
          <option value="">All plots ({items.length})</option>
          {statuses.map(s=><option key={s} value={s}>{label(s)} ({items.filter(p=>p.status===s).length})</option>)}
        </select></label>
        <label>Share · private<select value={share} onChange={e=>setShare(e.target.value)}>
          <option value="">All shares</option>
          {[...shares,"Unassigned"].map(v=><option key={v} value={v}>{v} ({items.filter(p=>(p.allocation?.share||"Unassigned")===v).length})</option>)}
        </select></label></div>
        <p>{visible.length} plots · Select a number to update its status.</p>
        <div className={styles.plots}>{visible.map(p=><button type="button" disabled={busy} key={p.id} onClick={()=>open(p.id)} data-state={p.status}>
          <strong>#{p.id}</strong>{label(p.status)}{p.allocation?.share&&<span className={styles.share}>{p.allocation.share}</span>}</button>)}</div>
      </>}
    </section>
  </main>;
}
