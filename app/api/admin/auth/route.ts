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
  if (typeof password !== "string" || password.length !== 43 ||
      !timingSafeEqual(createHash("sha256").update(password).digest(), Buffer.from(verifier,"hex"))) {
    return NextResponse.json({error:"Incorrect staff password."},{status:401});
  }
  try { return session(await signAdminToken()); }
  catch { return NextResponse.json({error:"Staff access is unavailable."},{status:503}); }
}

export async function GET() {
  return NextResponse.json({authenticated:await authenticated()});
}

export async function DELETE() {
  return trustedOrigin() ? session("") : new NextResponse(null,{status:403});
}
