export const statuses = ["Pending","Available","Booked","Sold"] as const;
export type Status = (typeof statuses)[number];
export type ListItem = {id:string; status:Status; revision:number};
export const fields = {
  customer:"Customer name", phone:"Customer mobile", source:"Lead source",
  receivedOn:"Sales number contacted", executive:"Sales executive",
  bookedOn:"Booking date", soldOn:"Sale date", price:"Agreed price (₹)", notes:"Private notes"
};
export type Details = Record<keyof typeof fields,string>;
export const blank:Details = {customer:"",phone:"",source:"",receivedOn:"",executive:"",bookedOn:"",soldOn:"",price:"",notes:""};
export type Entry = ListItem & {details:Details; updated:string};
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
