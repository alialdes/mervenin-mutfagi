// Yerel çizim sunucusu: node cizim/sunucu.js → http://127.0.0.1:8791/cizim/cizim.html
const h=require('http'),f=require('fs'),p=require('path'),K=p.join(__dirname,'..');
h.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);
 if(q.method=='POST'){const n=p.basename(u);if(!/^[a-z0-9_]+\.webp$/.test(n)){r.statusCode=400;return r.end()}const c=[];q.on('data',d=>c.push(d)).on('end',()=>{f.writeFileSync(p.join(__dirname,u.startsWith('/son/')?'son':'cikti',n),Buffer.concat(c));r.end('ok')});return}
 const y=p.join(K,u=='/'?'index.html':u);if(!y.startsWith(K)||!f.existsSync(y)||f.statSync(y).isDirectory()){r.statusCode=404;return r.end('yok')}
 r.setHeader('content-type',{'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.webp':'image/webp'}[p.extname(y)]||'application/octet-stream');r.setHeader('cache-control','no-store');r.end(f.readFileSync(y))}).listen(8791,'127.0.0.1')
