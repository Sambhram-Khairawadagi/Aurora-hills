const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const origin=process.env.TEST_ORIGIN||"http://127.0.0.1:3185";
async function check(browser,mobile) {
 const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1280,height:800},isMobile:mobile,hasTouch:mobile,reducedMotion:mobile?"reduce":"no-preference",serviceWorkers:"block"});
 const leads=[],assets=[],errors=[];
 page.setDefaultTimeout(30000);
 page.on("pageerror",e=>errors.push(e.message));
 page.on("response",r=>{if(r.status()>=400&&r.url().startsWith(origin))errors.push(r.status()+" "+r.url())});
 await page.route("**/*",route=>{
   const req=route.request(),u=new URL(req.url());
   if(u.origin!==origin)return route.abort();
   if(u.pathname.startsWith("/township/"))assets.push(u.pathname);
   if(u.pathname==="/api/plot-status"){
     assert.equal(req.method(),"GET");
     return route.fulfill({json:{plots:[{id:"22",status:"Available",area:2325,bill:2400,facing:"North",confirmedFacing:false,rate:3200}]}});
   }
   if(u.pathname==="/api/leads"&&req.method()==="POST"){
     leads.push(req.postDataJSON());
     return route.fulfill({json:{success:true,lead_id:"isolated-preview"}});
   }
   if(u.pathname.startsWith("/api/")||req.method()!=="GET"){
     if(u.pathname.startsWith("/api/admin")||u.pathname==="/api/enquiries")errors.push(u.pathname);
     return route.fulfill({json:{success:true}});
   }
   return route.continue();
 });
 const shot=async label=>{if(process.env.PREVIEW)await page.screenshot({path:"scratch/"+label+(mobile?"-phone":"-desktop")+".jpg",quality:80})};
 try{
   await page.goto(origin+"/?utm_source=google&utm_campaign=preview&gclid=preview-only");
   await page.waitForTimeout(1100);
   assert.equal(await page.locator('a[href^="/explore-3d"]').count(),3);
   assert.equal(assets.length,0);
   await shot("landing");
   await page.locator(mobile?"#amenities a[href^='/explore-3d']":"#hero a[href='/explore-3d']").click();
   await page.waitForURL("**/explore-3d*");
   const tour=page.frameLocator("iframe[title*='Aurora Hills']");
   const btn=name=>tour.getByRole("button",{name,exact:true});
   await btn("Overview").waitFor();
   await page.locator(".tour-wait").waitFor({state:"hidden"});
   await page.waitForTimeout(1800);
   await shot("entry");
   await btn("Search plots").click();
   await tour.getByRole("textbox").fill("22");
   await tour.getByRole("textbox").press("Enter");
   await tour.locator("aside[aria-label='Plot 22 details']").getByText(/Available/).first().waitFor();
   const facts=tour.locator("aside[aria-label='Plot 22 details']");
   for(const text of ["2,325 sq ft","2,400 sq ft","North · indicative","₹3,200"])
     await facts.getByText(text,{exact:true}).waitFor();
   if(mobile)await btn("Details & photos").click();
   await btn("Villa").click();
   await page.waitForTimeout(1500);
   await shot("villa-tour");
   await btn(mobile?"Request site visit":"Written Quote").click();
   const dialog=page.locator("dialog[open]");
   await dialog.waitFor();
   assert.equal(await dialog.locator("input").count(),2);
   await dialog.locator('[name="name"]').fill("Demo Buyer");
   await dialog.locator('[name="phone"]').fill("9876543210");
   await dialog.locator('button[type="submit"]').click();
   await dialog.getByText("Request received",{exact:true}).waitFor();
   assert.equal(leads.length,1);
   assert.match(leads[0].requirement,/Plot #22/);
   assert.equal(leads[0].utm_campaign,"preview");
   assert.equal(leads[0].gclid,"preview-only");
   assert.ok(assets.some(v=>v.endsWith(".hdr")));
   assert.deepEqual(errors,[]);
   console.log(mobile?"mobile visit":"desktop quote","PASS",assets.length,"assets");
 }catch(e){console.log(errors);await shot("failed");throw e}finally{await page.close()}
}
(async()=>{const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH,args:["--enable-unsafe-swiftshader"]});try{await check(browser,false);await check(browser,true)}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
