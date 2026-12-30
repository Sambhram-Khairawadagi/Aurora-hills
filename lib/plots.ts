export const statuses = ["Pending","Available","Booked","Sold"] as const;
export type Status = (typeof statuses)[number];
export type ListItem = {id:string; status:Status; revision:number};
export const bookingChannels = ["Developer contact","Builder","Direct buyer","Other"] as const;
export const directions = ["North","South","East","West","North & East","North & West","South & East","South & West"];
export const plotFeatures=["Corner","Main road","Near park","Near clubhouse"] as const;
export type Specs = {features?:string[];area:number; bill:number; facing:string; rate:number; confirmedFacing:boolean};
export const emptySpecs:Specs = {area:0,bill:0,rate:0,facing:"",confirmedFacing:false};
export function validSpecs(s:Specs) {
  return s && (s.features===undefined||(Array.isArray(s.features)&&s.features.length<=plotFeatures.length&&
    s.features.every(v=>plotFeatures.some(f=>f===v))&&new Set(s.features).size===s.features.length)) &&
    [s.area,s.bill,s.rate].every(n=>Number.isFinite(n) && n>=0 && n<=100000 && Number(n.toFixed(2))===n)
    && (s.facing==="" || directions.includes(s.facing)) && typeof s.confirmedFacing==="boolean";
}
export const fields = {
  channel:"Booking through",
  customer:"Customer name", phone:"Customer mobile", source:"Lead source",
  receivedOn:"Sales number contacted", executive:"Sales executive",
  bookedOn:"Booking date", soldOn:"Sale date", price:"Agreed price (₹)", notes:"Private notes"
};
export type Details = Record<keyof typeof fields,string>;
export const blank:Details = {channel:"",customer:"",phone:"",source:"",receivedOn:"",executive:"",bookedOn:"",soldOn:"",price:"",notes:""};
export const shares=["Developer","Landowner"] as const;
export type Allocation={share:typeof shares[number]|""; withheld:boolean; sqm?:number; plc?:number};
export type Entry = ListItem & {allocation?:Allocation; specs:Specs; details:Details; updated:string};
export function validStatus(value:unknown): value is Status {
  return statuses.some(s=>s===value);
}
export function label(status:Status) { return status==="Pending" ? "Unconfirmed" : status; }

export function parseDetails(raw:unknown, status:Status):Details | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const values = raw as Record<string,unknown>;
  const result = {...blank};
  for (const key of Object.keys(fields) as (keyof Details)[]) {
    const value = values[key];
    if (typeof value !== "string" || value.length > (key==="notes"?1200:120)) return null;
    result[key] = value.trim();
  }
  if (status==="Pending" || status==="Available") return {...blank};
  if (result.channel && !bookingChannels.some(v=>v===result.channel)) return null;
  for (const phone of [result.phone,result.receivedOn]) {
    if (phone && !/^\+?\d{7,15}$/.test(phone.replace(/[ ()-]/g,""))) return null;
  }
  for (const date of [result.bookedOn,result.soldOn]) {
    if (date && (!/^\d{4}-\d\d-\d\d$/.test(date) || !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0,10)!==date)) return null;
  }
  if (status==="Booked") result.soldOn="";
  if (result.bookedOn && result.soldOn && result.soldOn<result.bookedOn) return null;
  if (result.price && !/^\d{1,12}(\.\d{1,2})?$/.test(result.price)) return null;
  return result;
}
