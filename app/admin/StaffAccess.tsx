"use client";
import {useEffect,useState} from "react";

const url="/api/admin/auth";
export function credentials(form:HTMLFormElement){
 const data=new FormData(form);
 const value=data.has("pin")?{pin:data.get("pin")}:{password:data.get("password"),trust:data.has("trust")};
 form.reset();
 return value;
}

export function StaffAccess({dark=false}:{dark?:boolean}){
 const [trusted,setTrusted]=useState(false);
 const [pin,setPin]=useState(false);
 const [message,setMessage]=useState("");
 useEffect(()=>{
   let alive=true;
   fetch(url,{cache:"no-store"}).then(r=>r.json()).then(data=>{
     if(alive&&data.trusted){setTrusted(true);setPin(true)}
   }).catch(()=>{});
   return ()=>{alive=false};
 },[]);
 async function revoke(){
   try {
     const response=await fetch(url+"?forget=1",{method:"DELETE"});
     if(!response.ok)throw Error();
     setPin(false);setTrusted(false);setMessage("Browser forgotten.");
   } catch {setMessage("Unable to forget this browser. Please try again.")}
 }
 return <div className={dark?"text-white":"text-forest-900"}>
   <label className="block text-sm font-semibold">{pin?"Staff PIN":"Staff password"}
    <input key={pin?"pin":"password"} name={pin?"pin":"password"} type="password" required
      inputMode={pin?"numeric":undefined} autoComplete={pin?"off":"current-password"}
      pattern={pin?"[0-9]{5}":undefined} maxLength={pin?5:undefined}
      className="block w-full mt-2 rounded-xl p-3 text-base bg-white text-forest-950"/>
   </label>
   {!pin&&<label style={{display:"flex",alignItems:"center",gap:10,marginTop:12}}>
     <input name="trust" type="checkbox" style={{width:19,height:19,minHeight:19,flexShrink:0}}/>
     <span>Trust this browser for 30 days</span>
   </label>}
   <p style={{fontSize:13,margin:"10px 0"}}>{pin?"Five incorrect attempts require the staff password.":"Choose trust only on a private device to use the staff PIN next time."}</p>
   {trusted&&<div className="flex gap-2 flex-wrap text-sm my-3">
     <button type="button" className="underline p-2" onClick={()=>setPin(!pin)}>{pin?"Use staff password":"Use PIN"}</button>
     <button type="button" className="underline p-2" onClick={revoke}>Forget this browser</button>
   </div>}
   <span role="status">{message}</span>
 </div>;
}
