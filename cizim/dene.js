const bek=ms=>new Promise(r=>setTimeout(r,ms));
const ol=(t,x,y)=>{const s=document.getElementById('svg'),p=new DOMPoint(x,y).matrixTransform(s.getScreenCTM());const el=t=='pointerdown'?document.elementFromPoint(p.x,p.y):document.getElementById('sahne');(el||document.getElementById('sahne')).dispatchEvent(new PointerEvent(t,{bubbles:true,clientX:p.x,clientY:p.y,pointerId:1,isPrimary:true}))};
const yol=async(n,w=0)=>{ol('pointerdown',...n[0]);for(const q of n.slice(1)){ol('pointermove',...q);if(w)await bek(w)}ol('pointerup',...n[n.length-1])};
const COZ={
async topla(t){for(const[k,v]of Object.entries(t.al))for(let i=0;i<v;i++){const r=document.querySelector(`.u[data-k=${k}]`).getBoundingClientRect(),c=document.getElementById('svg').getScreenCTM().inverse(),p=new DOMPoint(r.x+r.width/2,r.y+r.height/2).matrixTransform(c);ol('pointerdown',p.x,p.y);ol('pointerup',p.x,p.y);await bek(20)}},
async hesap(){document.querySelector(`#tray [data-v="${getO().cvp}"]`).click()},
async yika(t,ne){const q=[];for(let k=0;k<3;k++)for(let y=150;y<=350;y+=14)for(let x=50;x<=350;x+=14)q.push([(y/14%2|0)?x:400-x,y]);await yol(q);if(ne!='sebze'){await bek(60);ol('pointerdown',200,92);ol('pointerup',200,92)}},
async dogra(t,k,n){const g=DG[k];for(let i=0;i<n;i++){const x=200-g+2*g*(i+1)/(n+1);await yol([[x,110],[x,160],[x,220],[x,300]]);await bek(30)}},
async kir(t,n){for(let i=0;i<n;i++){for(let j=0;j<3;j++){ol('pointerdown',200,150);ol('pointerup',200,150);await bek(30)}await bek(620)}},
async sik(t,n){for(let i=0;i<n;i++){for(let j=0;j<4;j++){ol('pointerdown',200,180);ol('pointerup',200,180);await bek(30)}await bek(480)}},
async olc(t,k,c,h){ol('pointerdown',200,300);for(let i=0;i<900;i++){await bek(8);const v=(372-document.getElementById('sv').getAttribute('y'))/190;if(v>=h-.01)break}ol('pointerup',200,300)},
async karistir(){const q=[];for(let a=0;a<6.6*6.283;a+=.3)q.push([200+80*Math.cos(a),224+68*Math.sin(a)]);await yol(q)},
async ac(){const q=[];for(let i=0;i<60;i++)q.push([200,i%2?240:200]);await yol(q)},
async sur(){const q=[];for(let y=80;y<=360;y+=16)for(let x=80;x<=320;x+=16)q.push([(y/16%2|0)?x:400-x,y]);await yol(q)},
async serp(t,k){const q=[];for(let r=k?4:70;r<110;r+=12)for(let a=0;a<6.4;a+=.15)q.push([200+1.36*r*Math.cos(a),224+1.36*(r*.848*Math.sin(a)-6)]);await yol(q)},
async kalip(){ol('pointerdown',284,176);ol('pointerup',284,176)},
async pisir(){await this.sa(1)},async cevir(){await this.sa(2)},
async sa(n){for(let j=0;j<n;j++){for(let i=0;i<2000;i++){await bek(10);const e=document.getElementById('ibre');if(!e)return;const v=(+e.getAttribute('transform').match(/\((\d+\.?\d*)/)[1]-44)/312;if(v>.67&&v<.77)break}document.getElementById('bP').click();await bek(700)}},
async susle(t,ls){const o=getO().iste;const b=document.querySelector(`.mal[data-k="${o.n}"]`);b.click();for(let i=0;i<o.k;i++){const a=i*6.28/o.k;ol('pointerdown',200+70*Math.cos(a),262+55*Math.sin(a));ol('pointerup',200+70*Math.cos(a),262+55*Math.sin(a));await bek(20)}window.SUS=document.getElementById('bHz').disabled;document.getElementById('bHz').click()},
async tanele(){const q=[];for(let r=0;r<8;r++)for(let i=0;i<=34;i++)q.push([(r%2?380-i*10:40+i*10),150+r*13]);await yol(q)},
async patlat(){const si=getO().si;for(let i=0;i<3000&&getO().si==si&&document.querySelector('#uc');i++){await bek(30);const g=[...document.querySelectorAll('.ptl')].map(e=>(e.getAttribute('transform')||'').match(/\(([\d.-]+) ([\d.-]+)\)/)).filter(m=>m&&+m[2]<270)[0];if(g){ol('pointerdown',+g[1],+g[2]);ol('pointerup',+g[1],+g[2])}}},
async servis(){}};
// tarifi baştan oyna; takılan adımı bildir
const oyna=async i=>{basla(i);const t=TAR[i],say=getO().adim.length;for(let s=0;s<say-1;s++){const[a,...p]=getO().adim[s];await bek(60);await COZ[a](t,...p);let k=0;while(getO().si==s&&k++<30)await bek(100);if(getO().si==s)return t.id+' TAKILDI '+a+' '+p}const u=document.documentElement.scrollWidth>innerWidth;return t.id+' tamam hata='+getO().hata+(u?' TASMA':'')};
