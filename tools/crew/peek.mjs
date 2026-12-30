// node tools/crew/peek.mjs: opens the real review page and prints what it shows; run after every change to review.html or review.json
import { createRequire } from 'node:module'; const pw = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const b=await pw.chromium.launch(),e=[]; const p=await b.newPage(); p.on('pageerror',x=>e.push(x.message)); await p.goto('http://127.0.0.1:4390/review'); await p.waitForSelector('section',{state:'attached'});
console.log(await p.evaluate(()=>({top:document.getElementById('left').textContent,open:[...document.querySelectorAll('#list>section h2')].map(x=>x.textContent),heard:[...document.querySelectorAll('.said.state')].map(x=>x.textContent).filter(Boolean).slice(0,3)})),e); await b.close();
