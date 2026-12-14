import sharp from 'sharp'; import fs from 'node:fs';
const [,,dir,out,filter='',cols=6]=process.argv;
const files=fs.readdirSync(dir).filter(f=>/\.(jpe?g|webp|png)$/i.test(f)&&f.startsWith(filter)).sort();
const W=260,H=200;const rows=Math.ceil(files.length/cols);
const comps=[];
for(let k=0;k<files.length;k++){const f=files[k];
 const img=await sharp(dir+'/'+f).rotate().resize(W,H-22,{fit:'cover'}).toBuffer();
 const x=(k%cols)*W,y=Math.floor(k/cols)*H;
 comps.push({input:img,left:x,top:y});
 comps.push({input:Buffer.from(`<svg width="${W}" height="22"><rect width="${W}" height="22" fill="#000"/><text x="4" y="16" font-size="15" fill="#fff" font-family="Arial">${f}</text></svg>`),left:x,top:y+H-22});}
await sharp({create:{width:cols*W,height:rows*H,channels:3,background:'#222'}}).composite(comps).jpeg({quality:72}).toFile(out);
console.log(files.length);
