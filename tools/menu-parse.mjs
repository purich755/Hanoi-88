import fs from 'node:fs';
const dir=process.argv[2];
const st=f=>{const h=fs.readFileSync(f,'utf8');const m=h.match(/class="state-view">([\s\S]*?)<\/script>/);return JSON.parse(m[1]);};
const out=[];
function walk(o,path=''){ if(!o||typeof o!=='object')return; if(Array.isArray(o))return o.forEach((x,i)=>walk(x,path+'['+i+']'));
 if(Array.isArray(o.categories)&&o.categories[0]?.categoryItems){ out.push({path, keys:Object.keys(o).filter(k=>k!=='categories'), meta:Object.fromEntries(Object.entries(o).filter(([k,v])=>typeof v!=='object')), cats:o.categories.map(c=>({name:c.categoryName,items:c.categoryItems.map(i=>({t:i.title,d:i.description,p:i.price,v:i.volume,ph:i.photoLink||null}))}))}); return;}
 for(const k of Object.keys(o))walk(o[k],path+'.'+k);}
walk(st(dir+'/ya-menu.html'));
for(const m of out){console.log(m.path,JSON.stringify(m.meta),m.cats.map(c=>c.name+':'+c.items.length).join(', '));}
fs.writeFileSync(dir+'/menus.json',JSON.stringify(out,null,1));
