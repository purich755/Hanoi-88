import fs from 'node:fs';
const dir=process.argv[2];
const ORG='178500770997';
const st=f=>{const h=fs.readFileSync(f,'utf8');const m=h.match(/<script type="application\/json" class="state-view">([\s\S]*?)<\/script>/);return JSON.parse(m[1]);};
const photos=new Map(), reviews=new Map(), goods=new Map(); let meta=null; const keys=new Set();
function walk(o,path='',inAd=false){ if(!o||typeof o!=='object')return; if(Array.isArray(o))return o.forEach((x,i)=>walk(x,path+'['+i+']',inAd));
 const last=path.split('.').pop()||'';
 const ad=inAd||/relatedAdverts|relatedPlaces|similar|advert/i.test(last);
 if(!ad&&typeof o.urlTemplate==='string'&&/get-altay/.test(o.urlTemplate)){const b=o.urlTemplate;if(!photos.has(b))photos.set(b,{base:b,tags:o.tags||null,alt:o.alt||null,path:path.slice(0,90)});}
 if(!ad&&typeof o.text==='string'&&o.author&&(o.rating!==undefined||o.reviewId)){reviews.set(o.reviewId||o.text.slice(0,40),{name:o.author.name,date:o.updatedTime,text:o.text,photos:(o.photos||[]).map(p=>p.urlTemplate)});}
 if(!ad&&o.name&&typeof o.name==='string'&&(o.price||o.prices)){goods.set(o.name+'|'+JSON.stringify(o.price||o.prices),{name:o.name,price:o.price||o.prices,desc:o.description,cat:o.category||o.categoryName||null,weight:o.weight||o.unit||null,photo:o.photo?.urlTemplate||o.photos?.[0]?.urlTemplate||o.image?.urlTemplate||null,path:path.slice(0,90),raw:Object.keys(o)});}
 if(o.id===ORG&&o.address&&!meta)meta=o;
 for(const k of Object.keys(o))walk(o[k],path+'.'+k,ad);}
for(const f of fs.readdirSync(dir).filter(x=>/^ya-.*\.html$/.test(x)))walk(st(dir+'/'+f));
fs.writeFileSync(dir+'/ya-photos.json',JSON.stringify([...photos.values()],null,1));
fs.writeFileSync(dir+'/ya-reviews.json',JSON.stringify([...reviews.values()],null,1));
fs.writeFileSync(dir+'/ya-goods.json',JSON.stringify([...goods.values()],null,1));
if(meta)fs.writeFileSync(dir+'/ya-meta.json',JSON.stringify(meta,null,1));
console.log('фото',photos.size,'отзывов',reviews.size,'товары',goods.size,'meta',!!meta);
