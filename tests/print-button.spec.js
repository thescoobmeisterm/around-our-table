import {test,expect} from '@playwright/test';
test('actual Print recipe click reaches the browser print API without errors',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{
  window.__printCalls=0;window.__beforePrint=0;
  const original=window.print.bind(window);
  window.print=()=>{window.__printCalls++;return original();};
  window.addEventListener('beforeprint',()=>window.__beforePrint++);
 });
 await page.goto('./');
 await page.getByRole('searchbox').fill('Horseradish-Dill');
 await page.getByRole('button',{name:/Horseradish-Dill Devilled Eggs/}).click();
 await page.getByRole('button',{name:'Print recipe',exact:true}).click();
 expect(await page.evaluate(()=>window.__printCalls)).toBe(1);
 expect(await page.evaluate(()=>window.__beforePrint)).toBeGreaterThan(0);
 expect(errors).toEqual([]);
});
