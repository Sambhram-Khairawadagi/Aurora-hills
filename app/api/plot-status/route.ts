import { snapshot } from "@/lib/plot-register";
import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
export const revalidate = 0;

export async function GET() {
  try {
    const {list,specifications} = await snapshot();
    return NextResponse.json({plots:list.map(({id,status})=>{
      const {area,bill,facing,confirmedFacing,rate,features}=specifications(id);
      return {id,status,area,bill,facing,confirmedFacing,...(features?.length?{features}:{}),...(status==="Available" && rate>0 ? {rate} : {})};
    })},{
      headers:{"Cache-Control":"public, max-age=0, must-revalidate","Vercel-CDN-Cache-Control":"public, s-maxage=8"}
    });
  } catch {
    return NextResponse.json({error:"Check availability with sales."},{status:503,headers:{"Cache-Control":"no-store"}});
  }
}
