// Build real, per-recipe PDFs for browsers whose standalone print API is a no-op.
import {chromium} from '@playwright/test';
import {createServer} from 'node:http';
import {readFile,mkdir,stat} from 'node:fs/promises';
import path from 'node:path';
const dist=path.resolve('dist');
const catalog=JSON.parse(await readFile(path.join(dist,'recipes.json'),'utf8'));
const server=createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const file=path.resolve(dist,'.'+(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(dist+path.sep)){res.writeHead(403).end();return;}
  const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml'}[path.extname(file)]||'application/octet-stream';
  res.setHeader('Content-Type',type);res.end(await readFile(file));
 }catch{res.writeHead(404).end();}
});
let browser;
try{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url=`http://127.0.0.1:${server.address().port}/`;
 await mkdir(path.join(dist,'assets/print'),{recursive:true});
 browser=await chromium.launch();
 let next=0,completed=0;
 await Promise.all(Array.from({length:3},async()=>{
  const page=await browser.newPage();
  await page.goto(url);await page.locator('.recipe-card').first().waitFor();
  while(next<catalog.length){
   const index=next++,recipe=catalog[index];
   await page.emulateMedia({media:'screen'});
   await page.locator('.recipe-card').nth(index).evaluate(button=>button.click());
   await page.emulateMedia({media:'print'});
   await page.evaluate(title=>{document.title=title+' — Around Our Table';window.dispatchEvent(new Event('beforeprint'));},recipe.title);
   await page.locator('#print-recipe img').evaluateAll(images=>Promise.all(images.map(image=>image.decode())));
   const file=path.join(dist,'assets/print',recipe.id+'.pdf');
   await page.pdf({path:file,format:'Letter',printBackground:true});
   if((await stat(file)).size<1000)throw Error('Empty PDF: '+recipe.id);
   await page.evaluate(()=>{window.dispatchEvent(new Event('afterprint'));document.querySelector('dialog').close();});
   completed++;
  }
  await page.close();
 }));
 if(completed!==catalog.length)throw Error('Incomplete printable recipe set');
 console.log(`Built ${completed} printable recipe PDFs.`);
}finally{
 await browser?.close();await new Promise(resolve=>server.close(resolve));
}
