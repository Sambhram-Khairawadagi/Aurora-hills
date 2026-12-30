import {validSpecs, type Allocation,type Specs, type ListItem, type Details} from "@/lib/plots";

export type Row=ListItem & {specs:Specs;allocation?:Allocation};
export type Summary={rows:Row[];records:(Pick<Row,"id"|"status">&Pick<Details,"bookedOn"|"soldOn"|"price"|"executive"|"source"|"channel">)[]};
export type Change={id:string;revision:number;diff:string;specs:Specs};
export const estimate=(r:Row)=>r.status==="Available"?r.specs.rate*r.specs.bill:0;
export const money=(n:number)=>n?"₹"+n.toLocaleString("en-IN",{maximumFractionDigits:2}):"Unknown";
export const checks={
  "Area missing":(r:Row)=>!r.specs.area,
  "Pricing area missing":(r:Row)=>!r.specs.bill,
  "Open without rate":(r:Row)=>r.status==="Available"&&!r.specs.rate,
  "Below ₹42 lakh":(r:Row)=>estimate(r)>0&&estimate(r)<4200000,
  "Pricing area differs":(r:Row)=>!!r.specs.bill&&r.specs.area!==r.specs.bill,
  "Verify facing":(r:Row)=>!r.specs.confirmedFacing,
  "Check original schedule":(r:Row)=>(r.id==="313"&&r.specs.area!==1453.13)||(r.id==="1"&&!r.specs.area),
};
const headers=["Plot","Revision","Status","Area sq ft","Pricing sq ft","List rate INR","Facing","Plan confirmed","Review"];
const numeric=(v:unknown)=>v===null||v===""?0:typeof v==="number"?v:NaN;
export async function download(rows:Row[]) {
  const {Workbook}=await import("exceljs");
  const book=new Workbook();
  const sheet=book.addWorksheet("Inventory",{views:[{state:"frozen",ySplit:1,xSplit:1}]});
  sheet.columns=headers.map((header,i)=>({header,width:[10,12,15,15,16,18,21,20,78][i]}));
  for(const row of rows) {
    const {area,bill,rate,facing,confirmedFacing}=row.specs;
    const alerts=Object.entries(checks).filter(([,check])=>check(row)).map(([name])=>name);
    sheet.addRow([Number(row.id),row.revision,row.status,area||null,bill||null,rate||null,facing||null,confirmedFacing?"Yes":"No",alerts.join(", ")]);
  }
  sheet.getRow(1).eachCell(c=>{
    c.font={bold:true,color:{argb:"FFFFFFFF"}};
    c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF12362A"}};
  });
  sheet.autoFilter="A1:I1";
  const link=document.createElement("a");
  link.download="Aurora-inventory-"+new Date().toISOString().slice(0,10)+".xlsx";
  link.href=URL.createObjectURL(new Blob([await book.xlsx.writeBuffer()],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));
  link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000);
}
export async function preview(file:File,rows:Row[]) {
  if(file.size>512000||!file.name.toLowerCase().endsWith(".xlsx")) throw Error("Choose a register workbook under 500 KB.");
  const {Workbook}=await import("exceljs");
  const book=new Workbook();
  try {await book.xlsx.load(await file.arrayBuffer());} catch {throw Error("Cannot read this Excel file.");}
  const sheet=book.getWorksheet("Inventory");
  if(!sheet||book.worksheets.length!==1||sheet.columnCount!==headers.length||sheet.rowCount>rows.length+1||
     headers.some((v,i)=>sheet.getCell(1,i+1).value!==v)) throw Error("Use the original Inventory worksheet and headers.");
  const seen=new Set<string>();
  const changes:Change[]=[];
  sheet.eachRow((row,n)=>{
    if(n===1)return;
    const cell=(i:number)=>row.getCell(i).value;
    const id=String(cell(1));
    const r=rows.find(p=>p.id===id);
    if(!r||seen.has(id)||cell(2)!==r.revision||cell(3)!==r.status) throw Error("Row "+n+" has a duplicate, stale or unknown plot or changed status. Export again.");
    seen.add(id);
    const specs={area:numeric(cell(4)),bill:numeric(cell(5)),rate:numeric(cell(6)),facing:String(cell(7)??""),confirmedFacing:cell(8)==="Yes"};
    if(!validSpecs(specs)||!["Yes","No"].includes(String(cell(8)))||(!specs.facing&&specs.confirmedFacing)||
        (["area","bill","rate","facing"] as const).some(k=>r.specs[k]&&!specs[k])||
        headers.some((_,i)=>typeof cell(i+1)==="object"&&cell(i+1)!==null))
      throw Error("Check row "+n+". Use plain numbers and directions, no formulas or clearing existing data.");
    const diff=(Object.keys(specs) as (keyof typeof specs)[]).filter(k=>r.specs[k]!==specs[k])
      .map(k=>k+" "+String(r.specs[k]??"")+" → "+String(specs[k])).join(", ");
    if(diff)changes.push({id,revision:r.revision,diff,specs});
  });
  return changes;
}
