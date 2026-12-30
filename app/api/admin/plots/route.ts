import { NextRequest, NextResponse } from "next/server";
import { guard } from "@/lib/auth";
import { RegisterWriteFailure, reconcileShares, bulk, inventory, snapshot, detail, save, importReference, initialize, ids, Conflict } from "@/lib/plot-register";
import { shares, parseDetails, validStatus, validSpecs } from "@/lib/plots";
export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
export const revalidate = 0;

const reply = (body:unknown,status=200)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store"}});
const offline = ()=>reply({error:"Register unavailable. Reload and verify the plot before retrying."},503);

export async function GET(req:NextRequest) {
  const denied = await guard();
  if (denied) return denied;
  const id = req.nextUrl.searchParams.get("id");
  try {
    if (req.nextUrl.searchParams.get("view")==="inventory") return reply(await inventory());
    if (id===null) return reply({plots:(await snapshot()).list});
    return ids.includes(id) ? reply(await detail(id)) : reply({error:"Unknown plot."},404);
  } catch { return offline(); }
}

export async function PUT(req:NextRequest) {
  const denied = await guard(true);
  if (denied) return denied;
  const action=req.headers.get("x-aurora-setup");
  if(action==="preview-shares"||action==="apply-shares"){
    if(Number(req.headers.get("content-length"))>36000)return reply({error:"File size exceeded."},400);
    try{return reply(await reconcileShares(await req.text(),action==="apply-shares"));}
    catch(e){
      if(e instanceof RegisterWriteFailure)return reply({error:e.message},503);
      return e instanceof Conflict ? reply({error:"Schedule or register differs. No reimport. Review inventory."},409) : offline();
    }
  }
  if(req.headers.get("x-aurora-setup")==="staff-catalog"){
    if(Number(req.headers.get("content-length"))>40000) return reply({error:"Invalid import."},400);
    try {return reply(await importReference(await req.text()));} catch {return reply({error:"Import rejected. Verify the register."},409);}
  }
  if (req.headers.get("x-aurora-setup")!=="initialize-empty") return reply({error:"Invalid request."},400);
  try { await initialize(); return reply({ready:true}); } catch { return offline(); }
}

export async function POST(req:NextRequest) {
  const denied = await guard(true);
  if (denied) return denied;
  if (!req.headers.get("content-type")?.startsWith("application/json") || Number(req.headers.get("content-length"))>12000)
    return reply({error:"Invalid request."},400);
  const body=await req.json().catch(()=>null);
  if (!body || !ids.includes(body.id) || !validStatus(body.status) ||
      !Number.isSafeInteger(body.revision) || body.confirm !== body.id+"/"+body.status)
    return reply({error:"Confirm the plot number and status."},400);
  if (!validSpecs(body.specs)) return reply({error:"Reload this plot and check the public details."},400);
  const {area,bill,rate,facing,confirmedFacing,features}=body.specs;
  const specs={area,bill,rate,facing,confirmedFacing,features};
  if(body.allocation && ((!shares.includes(body.allocation.share)&&body.allocation.share!=="")||
    typeof body.allocation.withheld!=="boolean"))return reply({error:"Invalid allocation."},400);
  const allocation=body.allocation?{share:body.allocation.share,withheld:body.allocation.withheld}:undefined;
  const details=parseDetails(body.details,body.status);
  if (!details) return reply({error:"Check the phone numbers, price and dates. Sale must follow booking."},400);
  try {
    return reply(await save({id:body.id,status:body.status,revision:body.revision,allocation,specs,details,updated:new Date().toISOString()}));
  } catch (e) {
    return e instanceof Conflict ? reply({error:"The register changed. Reload this plot and check it before saving."},409) : offline();
  }
}

export async function PATCH(req:NextRequest) {
  const denied=await guard(true);
  if(denied) return denied;
  const bad=()=>reply({error:"Invalid inventory update. Check the workbook and preview again."},400);
  if(!req.headers.get("content-type")?.startsWith("application/json")||Number(req.headers.get("content-length"))>120000) return bad();
  const body=await req.json().catch(()=>null);
  if(!Array.isArray(body?.rows)||!body.rows.length||body.rows.length>ids.length||
      body.confirm!=="inventory/"+body.rows.length) return bad();
  try {
    const count=await bulk(body.rows);
    return count?reply({count}):bad();
  } catch(e) {
    return e instanceof Conflict?reply({error:"Inventory changed. Export a fresh workbook before retrying."},409):offline();
  }
}
