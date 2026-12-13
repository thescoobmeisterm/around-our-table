import {chromium} from '@playwright/test';
import {readFile,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';

// Render the editable SVG directly, without image-generation credits.
const root='site/assets/icons';
const artwork=await readFile(`${root}/cookbook.svg`,'utf8');
const browser=await chromium.launch();
try {
  for(const [name,size,scale] of [
    ['apple-touch-icon.png',180,1],['icon-192.png',192,1],['icon-512.png',512,1],
    ['icon-maskable-512.png',512,.78],['favicon-16.png',16,1.1],
    ['favicon-32.png',32,1.1],['favicon-48.png',48,1.1]
  ]) {
    const page=await browser.newPage({viewport:{width:size,height:size},deviceScaleFactor:1});
    const svg=artwork.replace('<g id="cookbook">',`<g id="cookbook" transform="translate(256 256) scale(${scale}) translate(-256 -256)">`);
    await page.setContent(`<style>html,body{margin:0;width:100%;height:100%;overflow:hidden}svg{display:block;width:100%;height:100%}</style>${svg}`);
    await page.screenshot({path:`${root}/${name}`,omitBackground:false});
    await page.close();
    console.log(`Rendered ${name}: ${size}×${size}`);
  }
  const favicon=artwork.replace('<g id="cookbook">','<g id="cookbook" transform="translate(256 256) scale(1.1) translate(-256 -256)">');
  await writeFile(`${root}/favicon.svg`,favicon);
} finally {await browser.close();}
execFileSync('python',['-c',"from PIL import Image; Image.open('site/assets/icons/icon-512.png').convert('RGB').save('site/assets/icons/favicon.ico',format='ICO',sizes=[(16,16),(32,32),(48,48)])"],{stdio:'inherit'});
console.log('Created favicon.ico with 16/32/48-pixel sizes.');
