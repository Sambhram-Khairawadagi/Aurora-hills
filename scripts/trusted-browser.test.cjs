// Local isolated storage fixture only. Requires a valid staff password via environment.
const assert=require('node:assert/strict');
const {randomInt}=require('node:crypto');
const {chromium}=require('playwright');
const base="http://127.0.0.1:3205",auth=base+"/api/admin/auth";
const password=process.env.TEST_STAFF_PASSWORD;
async function run(){
 const pin=String(randomInt(10000,100000)),bad=pin==="00000"?"11111":"00000";
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
 const c=await browser.newContext({viewport:{width:360,height:740}});
 const request=(data,method="POST",suffix="")=>c.request.fetch(auth+suffix,{method,headers:{origin:base},data});
 const status=async(data)=> (await request(data)).status();
 const logout=()=>request(undefined,"DELETE");
 const signed=async()=> (await (await c.request.get(auth)).json()).authenticated;
 assert.equal(await status({pin}),423);
 assert.equal(await status({password:pin}),401);
 assert.equal(await status({password,setupPin:pin}),200);
 assert.equal(await status({password,setupPin:bad}),409);
 assert.equal(await status({password}),200);
 await logout();
 assert.equal(await status({pin}),423);
 const page=await c.newPage();
 await page.route("**/*",r=>new URL(r.request().url()).origin===base?r.continue():r.abort());
 await page.goto(base+"/admin/plots");
 await page.getByLabel("Staff password").fill(password);
 await page.getByRole("checkbox",{name:/Trust this browser/}).check();
 await page.getByRole('button',{name:'Open register'}).click();
 await page.getByRole('button',{name:'Sign out'}).click();
 await page.getByLabel('Staff PIN').fill(pin);
 await page.getByRole('button',{name:'Open register'}).click();
 await page.getByRole('button',{name:'Sign out'}).waitFor();
 assert(await signed());
 await logout();
 assert.equal(await signed(),false);
 for(let i=0;i<5;i++)assert.equal(await status({pin:bad}),i===4?423:401);
 assert.equal(await status({pin}),423);
 assert.equal(await status({password,trust:true}),200);
 await logout();
 const old=await c.cookies(auth);
 assert(old.some(c=>c.name==='aurora_trusted'&&c.httpOnly&&c.secure&&c.sameSite==="Strict"));
 assert.equal((await request(undefined,"DELETE","?forget=1")).status(),200);
 await c.addCookies(old);
 assert.equal(await status({pin}),423);
 assert.equal(await signed(),false);
 console.log("PIN isolation, explicit trust, mobile sign-in, sign-out, five failures, re-enrolment and revocation passed.");
 }finally{await browser.close();}
}
run().catch(e=>{console.error(e.name,e.message.split("\n")[0].slice(0,115));process.exitCode=1});
