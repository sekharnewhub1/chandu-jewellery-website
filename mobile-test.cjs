// Run with Node 24 and Chrome installed. Tests locally without sending enquiries.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {spawn} = require('node:child_process');
const root = __dirname;
const server = http.createServer((req,res) => {
  const file = path.join(root, decodeURIComponent(new URL(req.url,'http://localhost').pathname));
  const target = file.endsWith(path.sep) ? file+'index.html' : file;
  const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.avif':'image/avif','.png':'image/png','.svg':'image/svg+xml','.jfif':'image/jpeg'};
  fs.readFile(target,(err,data)=>{res.writeHead(err?404:200,{'Content-Type':types[path.extname(target)]||'application/octet-stream'});res.end(err?'':data)});
});
const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',['--headless=new','--disable-gpu','--remote-debugging-port=0','--user-data-dir='+fs.mkdtempSync(path.join(os.tmpdir(),'chandu-test-')),'about:blank'],{stdio:'ignore',windowsHide:true});
const profileArg = chrome.spawnargs.find(x=>x.startsWith('--user-data-dir=')).split('=').slice(1).join('=');
const sleep = ms=>new Promise(r=>setTimeout(r,ms));
let ws;
async function run(){
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  let port; for(let i=0;i<100;i++){try{port=Number(fs.readFileSync(path.join(profileArg,'DevToolsActivePort'),'utf8').split('\n')[0]);break}catch{} await sleep(100)}
  if(!port)throw Error('Chrome debugging unavailable');
  const tabs=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
  await new Promise(r=>ws.onopen=r); let id=0;const pending=new Map();
  let lastWhatsApp='';
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.method==='Network.requestWillBeSent'&&m.params.request.url.startsWith('https://wa.me/'))lastWhatsApp=m.params.request.url;if(m.id&&pending.has(m.id)){const [ok,no]=pending.get(m.id);pending.delete(m.id);m.error?no(Error(m.error.message)):ok(m.result)}};
  const cmd=(method,params={})=>new Promise((ok,no)=>{const n=++id;pending.set(n,[ok,no]);ws.send(JSON.stringify({id:n,method,params}))});
  const evalJS=async expression=>(await cmd('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
  await cmd('Page.enable'); await cmd('Runtime.enable'); await cmd('Network.enable'); await cmd('Network.setBlockedURLs',{urls:['*://wa.me/*']});
  for(const width of [360,390,768]){
    await cmd('Emulation.setDeviceMetricsOverride',{width,height:800,deviceScaleFactor:2,mobile:true});
    for(const page of ['index.html','catalogue.html?category=women','product.html?category=women&product=daily-wear-silver-chain','contact.html','admin.html','wishlist.html']){
      await cmd('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/'+page});
      for(let i=0;i<60;i++){if(await evalJS('document.readyState === "complete" && location.href.includes('+JSON.stringify(page.split('?')[0])+')'))break;await sleep(100)}
      const result=await evalJS(`(()=>{const panel=document.querySelector('.chatbot-panel'), launch=document.querySelector('.chatbot-launcher'); if(launch)launch.click();const rect=panel?.getBoundingClientRect();const checks=[...document.querySelectorAll('.product input[type=checkbox]')];if(checks[0])checks[0].click();return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,bot:!!panel,botFits:!!rect&&rect.left>=0&&rect.right<=innerWidth&&rect.top>=0&&rect.bottom<=innerHeight,products:document.querySelectorAll('.product').length,selected:checks.filter(x=>x.checked).length,whatsappLinks:[...document.querySelectorAll('a[href*="wa.me"]')].length}})()`);
      const overflow=await evalJS(`[...document.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right> ${width}+1).slice(0,8).map(e=>[e.tagName,e.className,Math.round(e.getBoundingClientRect().right)])`);
      if(page.startsWith('catalogue')) {
        const wish=await evalJS(`(()=>{const b=document.querySelector('#grid .wish-button');if(!b)return false;if(b.getAttribute('aria-pressed')==='true')b.click();b.click();return b.getAttribute('aria-pressed')==='true'&&JSON.parse(localStorage.getItem('chandu-wishlist-v1')).length>0})()`); console.log('Wishlist save',width,wish);
        lastWhatsApp=''; const flow=await evalJS(`(()=>{const b=document.getElementById('send');if(b&&!b.disabled)b.click();return {enabled:!!b&&!b.disabled}})()`); await sleep(250); flow.whatsapp=!!lastWhatsApp; flow.exactLink=decodeURIComponent(lastWhatsApp).includes('product.html?');
        console.log('Catalogue enquiry',width,JSON.stringify(flow));
      }
      if(page==='admin.html') console.log('Admin controls',width,await evalJS(`!!document.querySelector('#inventory-product option') && !!document.querySelector('#csv-file')`));
      console.log(width,page,JSON.stringify(result),'overflow',JSON.stringify(overflow));
    }
  }
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>{ws?.close();chrome.kill();server.close()});
