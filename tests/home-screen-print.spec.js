import {test,expect} from '@playwright/test';
test('Home Screen app offers a real printable recipe PDF instead of silently calling print',async({page})=>{
 await page.addInitScript(()=>{Object.defineProperty(navigator,'standalone',{value:true});window.print=()=>{throw Error('Standalone must not rely on window.print');};});
 await page.goto('./');await page.getByRole('searchbox').fill('Horseradish-Dill');await page.getByRole('button',{name:/Horseradish-Dill Devilled Eggs/}).click();await page.getByRole('button',{name:'Print recipe',exact:true}).click();
 const pdf=page.getByRole('link',{name:'Open printable PDF',exact:true});await expect(pdf).toBeVisible();await expect(page.getByRole('dialog')).toContainText('Share → Print');
 const response=await page.request.get(await pdf.getAttribute('href'));expect(response.ok()).toBe(true);expect((await response.body()).subarray(0,5).toString()).toBe('%PDF-');
 await page.getByRole('button',{name:'Close recipe'}).click();await page.getByRole('searchbox').fill('Banana Bread');await page.getByRole('button',{name:/Banana Bread/}).click();await expect(page.getByRole('link',{name:'Open printable PDF',exact:true})).toHaveCount(0);await page.getByRole('button',{name:'Print recipe',exact:true}).click();await expect(page.getByRole('link',{name:'Open printable PDF',exact:true})).toHaveAttribute('href',/archive-banana-bread\.pdf$/);
});
