// Local, read-only regression check after the approved allocation import.
const assert=require("node:assert/strict"),{chromium}=require("playwright");
const base="http://127.0.0.1:3205";
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH,args:["--enable-unsafe-swiftshader"]});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const errors=[];
 await page.route("**/*",r=>new URL(r.request().url()).origin===base?r.continue():r.abort());
 page.on("pageerror",e=>errors.push(e.message));
 page.on("console",m=>{if(m.text().includes("Shader Error"))errors.push("shader")});
 await page.goto(base+"/explore-3d");
 const tour=page.frameLocator("iframe");
 const btn=name=>tour.getByRole("button",{name,exact:true});
 await page.locator('.tour-wait').waitFor({state:"hidden"});
 await btn("Replay plot reveal").click();
 await btn("Highlight Booked plots, 24").click();
 await btn("Filter plots").click();
 await tour.getByText("24 matching plots",{exact:true}).waitFor();
 await tour.getByRole("button",{name:/^#\d+$/}).first().click();
 const card=tour.locator("aside");
 await card.getByText(/Booked/).first().waitFor();
 await btn("Details & photos").click();
 assert(!/landowner|developer|rate \/ sq ft|land estimate|agreement|customer/i.test(await card.innerText()));
 await page.screenshot({path:"scratch/held-mobile.jpg"});
 await page.goto(base+"/admin/plots");
 await page.locator("input[type=password]").fill(process.env.TEST_STAFF_PASSWORD);
 await page.getByRole("button",{name:"Open register"}).click();
 await page.getByLabel("Share · private").selectOption("Landowner");
 await page.getByText(/24 plots · Select/).waitFor();
 await page.getByRole("button",{name:"Sales",exact:true}).click();
 await page.getByText(/24 share allocations/).waitFor();
 await page.getByText("0 booked",{exact:true}).waitFor();
 await page.getByRole("button",{name:/^#\d+.*Landowner/}).first().click();
 await page.getByLabel("Share allocation · private").waitFor();
 assert(await page.getByLabel(/Share allocation only/).isChecked());
 assert.equal(await page.getByLabel("Customer name").count(),0);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.equal(errors.length,0);
 console.log("Public allocation privacy, status filter, mobile animation, staff share filter and buyer sales separation passed");
 }finally{await browser.close();}
})().catch(e=>{console.error(e.message.slice(0,320));process.exitCode=1});