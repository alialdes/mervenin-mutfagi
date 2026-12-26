// son/*.webp -> ../g0.js … g7.js ([veri, en, boy])
const f=require('fs'),p=require('path'),N=8,k=__dirname+'/son/';
const boy=b=>{const t=b.toString('latin1',12,16);if(t=='VP8X')return[1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];if(t=='VP8L'){const v=b.readUInt32LE(21);return[1+(v&0x3fff),1+((v>>14)&0x3fff)]}return[b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff]};
const l=f.readdirSync(k).filter(n=>n.endsWith('.webp')&&n!='ikon.webp').map(n=>{const b=f.readFileSync(k+n);return[n.slice(0,-5),b,...boy(b)]}).sort((a,b)=>b[1].length-a[1].length);
const g=Array.from({length:N},()=>({t:0,o:{}}));for(const[n,b,w,h]of l){const q=g.reduce((a,c)=>c.t<a.t?c:a);q.t+=b.length;q.o[n]=[b.toString('base64'),w,h]}
g.forEach((q,i)=>f.writeFileSync(__dirname+`/../g${i}.js`,'Object.assign(window.GR,'+JSON.stringify(q.o)+');\n'));console.log(l.length,'gorsel',g.map(q=>Math.round(q.t/1024)+'K').join(' '));
