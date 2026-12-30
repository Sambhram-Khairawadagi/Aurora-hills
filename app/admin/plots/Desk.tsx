import {useEffect,useRef,useState} from "react";
import {type Summary,type Change,download,preview,checks,estimate,money} from "./inventory";
import styles from "./register.module.css";

type Props={data:Summary;busy:boolean;open:(id:string)=>void;apply:(rows:Change[])=>Promise<void>};
export function Desk({data,busy,open,apply}:Props) {
  const [tab,setTab]=useState("Register");
  const frame=useRef<HTMLIFrameElement>(null);
  const {rows,records}=data;
  useEffect(()=>{
    function pick(e:MessageEvent){
      if(!busy&&frame.current&&e.origin===location.origin&&e.source===frame.current.contentWindow&&
         e.data?.type==="aurora-selection"&&rows.some(p=>p.id===e.data.id))open(e.data.id);
    }
    window.addEventListener("message",pick);
    return ()=>window.removeEventListener("message",pick);
  },[open,rows,busy]);
  const available=rows.filter(r=>r.status==="Available");
  const priced=available.filter(r=>estimate(r)>0);
  return <>
    <div className={styles.tabs}>{["Register","3D map","Sales","Review","Excel"].map(t=>
      <button key={t} disabled={busy} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</button>)}</div>
    {tab==="3D map"&&<>
      <p>Select a residential plot to open its private record. The diagram is illustrative. Use the list below for number lookup.</p>
      <iframe className={styles.frame} ref={frame} src="/township/viewer/index.html?mode=register" title="Select a plot to edit" />
    </>}
    {tab==="Sales"&&<div className={styles.panel}>
      <h2>Sales overview</h2>
      <div className={styles.grid}>
        <div><strong>{available.length} available</strong><h3>{money(priced.reduce((n,r)=>n+estimate(r),0))}</h3>Indicative land value · {priced.length} priced</div>
        {["Booked","Sold"].map(status=>{
          const group=records.filter(r=>r.status===status),known=group.filter(r=>Number(r.price)>0);
          return <div key={status}><strong>{group.length} {status.toLowerCase()}</strong>
            <h3>{money(known.reduce((n,r)=>n+Number(r.price),0))}</h3>Agreed value · {known.length} recorded</div>;
        })}
      </div>
      <p>{rows.filter(r=>r.allocation?.withheld).length} share allocations show as Booked to visitors and are excluded from customer bookings and sales values.</p>
      <p>{rows.filter(r=>r.status==="Pending").length} unconfirmed. Totals include known amounts only. Monthly figures use the current status and its recorded date.</p>
      {(["month","channel","source","executive"] as const).map((k,i)=>{
        const groups=new Map<string,typeof records>();
        for(const r of records){
          const name=(k==="month"?(r.status==="Sold"?r.soldOn:r.bookedOn).slice(0,7):r[k])||"Unspecified";
          groups.set(name,[...(groups.get(name)||[]),r]);
        }
        return <details key={k} open={i===0}><summary>{["Month","Booking through","Lead source","Sales executive"][i]}</summary>
          {Array.from(groups.keys()).sort().reverse().map(key=>{
            const g=groups.get(key)!;
            return <p key={key}><b>{key}</b> · {g.filter(r=>r.status==="Booked").length} booked · {g.filter(r=>r.status==="Sold").length} sold · {money(g.reduce((v,r)=>v+Number(r.price),0))} ({g.filter(r=>Number(r.price)>0).length} priced)</p>;
          })}
        </details>;
      })}
    </div>}
    {tab==="Review"&&<div className={styles.panel}>
      <h2>Verify with the builder</h2>
      <p>Check missing measurements and estimates below the advertised starting price before quoting. Pricing areas may differ from measured areas.</p>
      {Object.entries(checks).map(([name,check])=>{
        const list=rows.filter(check);
        return <details key={name}><summary>{name} · {list.length}</summary>
          {list.map(r=><button key={r.id} disabled={busy} onClick={()=>open(r.id)}>#{r.id}{name==="Below ₹42 lakh"?" · "+money(estimate(r)):""}</button>)}
        </details>;
      })}
      <details><summary>Missing agreed price or transaction date</summary>
        {records.filter(r=>!Number(r.price)||!(r.status==="Sold"?r.soldOn:r.bookedOn)).map(r=><button key={r.id} disabled={busy} onClick={()=>open(r.id)}>#{r.id}</button>)}
      </details>
    </div>}
    {tab==="Excel"&&<Workbook data={data} busy={busy} apply={apply}/>}
  </>;
}

function Workbook({data,busy,apply}:Omit<Props,"open">){
  const [changes,set]=useState<Change[]>([]),[note,say]=useState(""),[loading,wait]=useState(false);
  return <div className={styles.panel}>
    <h2>Inventory workbook</h2>
    <p>Staff only. Includes list rates for all statuses. Excludes buyers, sources, contacts, notes and agreed prices. Edit columns D–H only using the approved schedule. Use Yes for plan-confirmed directions only.</p>
    <button disabled={busy||loading} onClick={()=>{wait(true);download(data.rows).catch(()=>say("Export failed.")).finally(()=>wait(false));}}>Download Excel</button>
    <label>Preview edited workbook<input type="file" accept=".xlsx" disabled={busy||loading} onChange={async e=>{
      const file=e.target.files?.[0];e.target.value="";if(!file)return;
      wait(true);set([]);say("");
      try{const list=await preview(file,data.rows);set(list);say(list.length+" changed plots");}
      catch(err){say(err instanceof Error?err.message:"Check your workbook.");}finally{wait(false);}
    }}/></label>
    <p role="status">{loading?"Preparing workbook…":note}</p>
    {changes.length>0&&<>
      <div className={styles.diff}>{changes.map(r=><p key={r.id}><b>#{r.id}</b> · {r.diff}</p>)}</div>
      <button disabled={busy} onClick={()=>{set([]);say("");}}>Discard</button>
      <button className={styles.primary} disabled={busy} onClick={async()=>{
        if(!confirm("Confirmed against the builder schedule? Publish "+changes.length+" plot updates?"))return;
        await apply(changes);set([]);say("Check the register message above before continuing.");
      }}>Publish {changes.length} changes</button>
    </>}
  </div>;
}
