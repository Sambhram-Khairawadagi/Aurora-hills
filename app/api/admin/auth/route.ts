import {configure,deviceCookie,enroll,forget,trustSeconds,unlock} from "@/lib/trusted-browser";
import { NextRequest, NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { authenticated, signAdminToken, trustedOrigin, sessionCookie, lifetime } from "@/lib/auth";
import { verifier } from "@/lib/staff-verifier";

export const dynamic = "force-dynamic";

function session(value: string) {
  const res = NextResponse.json({success:true});
  res.cookies.set(sessionCookie, value, {
    httpOnly:true, secure:!!process.env.VERCEL || process.env.NODE_ENV === "production",
    sameSite:"strict", maxAge:value ? lifetime : 0, path:"/api/admin"
  });
  res.cookies.delete("aurora_admin_token");
  return res;
}

export async function POST(req: NextRequest) {
  if (!trustedOrigin() || !req.headers.get("content-type")?.startsWith("application/json") ||
      Number(req.headers.get("content-length")) > 512) return new NextResponse(null,{status:403});
  const body = await req.json().catch(()=>null);
  const device=req.cookies.get(deviceCookie)?.value;
  const fail=(error:string,status=401)=>NextResponse.json({error},{status});
  if(body?.pin!==undefined){
    if(typeof body.pin!=="string"||!/^\d{5}$/.test(body.pin))return fail("Enter five digits.");
    try {
      const outcome=await unlock(device,body.pin);
      if(outcome==="allow")return session(await signAdminToken());
      if(outcome==="incorrect")return fail("Incorrect PIN. Five failed attempts require a full sign-in.");
      return trust(fail("Browser trust ended. Use the full staff password.",423),"");
    } catch {return fail("Could not check browser trust. Use the staff password.",503);}
  }
  const password = body?.password;
  if (typeof password !== "string" || password.length !== 43 ||
      !timingSafeEqual(createHash("sha256").update(password).digest(), Buffer.from(verifier,"hex"))) {
    return fail("Incorrect staff password.");
  }
  try {
    if(body.setupPin!==undefined){
      if(typeof body.setupPin!=="string"||!/^\d{5}$/.test(body.setupPin))return fail("Invalid format.",400);
      if(!await configure(body.setupPin))return fail("Already configured.",409);
      return NextResponse.json({configured:true});
    }
    const response=session(await signAdminToken());
    if(body.trust!==true)return response;
    await forget(device);
    return trust(response,await enroll());
  } catch { return fail("Sign-in unavailable. Try again without trusting this browser.",503); }
}

function trust(response:NextResponse,value:string){
  response.cookies.set(deviceCookie,value,{httpOnly:true,secure:!!process.env.VERCEL||process.env.NODE_ENV==="production",
    sameSite:"strict",path:"/api/admin/auth",maxAge:value?trustSeconds:0});
  return response;
}

export async function GET(req:NextRequest) {
  return NextResponse.json({authenticated:await authenticated(),trusted:req.cookies.has(deviceCookie)});
}

export async function DELETE(req:NextRequest) {
  if(!trustedOrigin())return new NextResponse(null,{status:403});
  if(req.nextUrl.searchParams.get("forget")!=="1")return session("");
  try{
    await forget(req.cookies.get(deviceCookie)?.value);
    return trust(session(""),"");
  }catch{return NextResponse.json({error:"Unable to forget browser."},{status:503});}
}
