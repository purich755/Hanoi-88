import fs from 'node:fs';
const dir=process.argv[2];
const lines=fs.readFileSync(dir+'/gal-ids.txt','utf8').trim().split('\n');
const res={};let i=0;const index=[];
await Promise.all(Array.from({length:6},async()=>{while(i<lines.length){const k=i++;let [id,t]=lines[k].trim().split(' ');id=id.replace('~','/2a0000019');
 const name=`${t}${String(k+1).padStart(3,'0')}.jpg`;index[k]={name,id,t};const out=`${dir}/gal/${name}`;if(fs.existsSync(out))continue;
 const r=await fetch(`https://avatars.mds.yandex.net/get-altay/${id}/XXXL`);res[r.status]=(res[r.status]||0)+1;if(r.ok)fs.writeFileSync(out,Buffer.from(await r.arrayBuffer()));}}));
fs.writeFileSync(dir+'/gal-index.json',JSON.stringify(index,null,1));console.log(res,lines.length);
