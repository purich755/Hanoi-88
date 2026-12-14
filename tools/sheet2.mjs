// Сводный лист скриншотов: node tools/sheet2.mjs <dir> <out> <prefix> <cols> <w> <h>
import sharp from 'sharp'; import fs from 'node:fs';
const [,,dir,out,pre,cols,W,H]=process.argv; const c=+cols,w=+W,h=+H,g=12;
const files=fs.readdirSync(dir).filter(f=>f.startsWith(pre+'-')).sort();
const rows=Math.ceil(files.length/c), comps=[];
for(let k=0;k<files.length;k++){const img=await sharp(dir+'/'+files[k]).resize(w,h,{fit:'cover',position:'top'}).toBuffer();
 comps.push({input:img,left:g+(k%c)*(w+g),top:g+Math.floor(k/c)*(h+g)});}
await sharp({create:{width:g+c*(w+g),height:g+rows*(h+g),channels:3,background:'#2a1a14'}}).composite(comps).jpeg({quality:80}).toFile(out);
console.log(out,files.length);
