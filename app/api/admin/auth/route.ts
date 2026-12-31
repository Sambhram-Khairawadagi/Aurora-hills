import {configure,unlock} from "@/lib/staff-code";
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
  const password = body?.password;
  const fail=(error:string,status=401)=>NextResponse.json({error},{status});
  if(typeof password==="string" && /^\d{5}$/.test(password)){
    try {
      const outcome=await unlock(password);
      if(outcome==="allow")return session(await signAdminToken());
      if(outcome==="incorrect")return fail("Incorrect staff password.");
      return fail("Five attempts failed. Use the recovery password or wait 24 hours.",423);
    } catch {return fail("Sign-in unavailable. Retry or use the recovery password.",503);}
  }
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
    return session(await signAdminToken());
  } catch { return fail("Sign-in unavailable.",503); }
}

export async function GET() {
  return NextResponse.json({authenticated:await authenticated()});
}

export async function DELETE() {
  if(!trustedOrigin())return new NextResponse(null,{status:403});
  return session("");
}
