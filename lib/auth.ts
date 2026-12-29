import { jwtVerify, SignJWT } from "jose";
import { cookies, headers } from "next/headers";
import { NextResponse } from "next/server";
import { createHmac } from "node:crypto";
import { verifier } from "./staff-verifier";

export const sessionCookie = "aurora_staff";
export const lifetime = 4 * 3600;

function signingKey() {
  const key = process.env.BLOB_READ_WRITE_TOKEN;
  if (!key || (process.env.VERCEL && process.env.VERCEL_ENV !== "production")) throw new Error("Staff access disabled");
  return createHmac("sha256",key).update("aurora/session/v1/" + verifier).digest();
}

export function trustedOrigin() {
  const origin = headers().get("origin");
  if (process.env.VERCEL) return origin === "https://www.theaurorahills.com";
  return !!origin && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin) && new URL(origin).host === headers().get("host");
}

export function signAdminToken() {
  return new SignJWT({role:"admin"}).setProtectedHeader({alg:"HS256"})
    .setAudience("aurora-staff").setIssuedAt().setExpirationTime("4h").sign(signingKey());
}

export async function authenticated() {
  const token = cookies().get(sessionCookie)?.value;
  if (!token) return false;
  try {
    const {payload} = await jwtVerify(token, signingKey(), {audience:"aurora-staff", algorithms:["HS256"]});
    return payload.role === "admin";
  } catch { return false; }
}

export async function guard(write = false) {
  if (!(await authenticated())) return NextResponse.json({error:"Please sign in."},{status:401});
  if (write && !trustedOrigin()) return NextResponse.json({error:"Invalid origin."},{status:403});
}
