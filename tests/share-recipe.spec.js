import {test,expect} from '@playwright/test';
test('share button uses native share with a recipe deep link',async({page})=>{
 await page.addInitScript(()=>{window.__shared=null;navigator.share=async d=>{window.__shared=d;};});
 await page.goto('./');await page.getByRole('searchbox').fill('Banana Bread');await page.getByRole('button',{name:/Banana Bread/}).click();
 await page.getByRole('button',{name:'Share recipe',exact:true}).click();
 const shared=await page.evaluate(()=>window.__shared);expect(shared.title).toContain('Banana Bread');expect(shared.url).toContain('#recipe=archive-banana-bread');
 await page.emulateMedia({media:'print'});await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));await expect(page.locator('#print-recipe .share-recipe')).not.toBeVisible();
});
test('without native share the link is copied, and a shared link opens that recipe',async({page,context})=>{
 await context.grantPermissions(['clipboard-read','clipboard-write']);
 await page.addInitScript(()=>{Object.defineProperty(navigator,'share',{value:undefined});});
 await page.goto('./');await page.getByRole('searchbox').fill('Zucchini Bread');await page.getByRole('button',{name:/Zucchini Bread/}).click();
 await page.getByRole('button',{name:'Share recipe',exact:true}).click();await expect(page.getByText('Link copied.')).toBeVisible();
 const url=await page.evaluate(()=>navigator.clipboard.readText());expect(url).toContain('#recipe=archive-zucchini-bread');
 const second=await context.newPage();await second.goto(url);await expect(second.getByRole('dialog').getByRole('heading',{name:'Zucchini Bread',exact:true})).toBeVisible();
});
