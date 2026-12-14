import fs from 'node:fs';
const [,,list,outdir,prefix='y']=process.argv;
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36';
let urls=fs.readFileSync(list,'utf8').trim().split(/\s+/);
const res={};let i=0;
await Promise.all(Array.from({length:6},async()=>{while(i<urls.length){const k=i++;const u=urls[k];const id=u.split('/').filter(Boolean).slice(-2,-1)[0]||u;const out=`${outdir}/${prefix}${String(k+1).padStart(3,'0')}-${id.slice(-8)}.jpg`;if(fs.existsSync(out)){res.skip=(res.skip||0)+1;continue;}
 try{const r=await fetch(u,{headers:{'User-Agent':UA}});res[r.status]=(res[r.status]||0)+1;if(r.ok)fs.writeFileSync(out,Buffer.from(await r.arrayBuffer()));}catch(e){res.err=(res.err||0)+1;}}}));
console.log(res,urls.length);
