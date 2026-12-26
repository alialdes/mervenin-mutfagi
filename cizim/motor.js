// Mesafe alanı (SDF) + küçük ışın izleyici: her görsel map() ve mat() ile tanımlanır.
const D={};const tanim=(n,o)=>D[n]=o;
const LIB=`#version 300 es
precision highp float;precision highp int;
uniform vec2 res;uniform int N;uniform vec4 cam;uniform vec2 ct;uniform float G;uniform float persp;out vec4 O;
uint sd;float rn(){sd=sd*747796405u+2891336453u;uint w=((sd>>((sd>>28)+4u))^sd)*277803737u;return float((w>>22)^w)/4294967295.;}
const float PI=3.14159265;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.55+ns(p*2.1+3.)*.28+ns(p*4.3+7.)*.17;}
mat2 ro(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float el(vec3 p,vec3 r){float k=length(p/r);return k<.0001?-min(r.x,min(r.y,r.z)):k*(k-1.)/length(p/(r*r));}
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cy(vec3 p,float R,float h,float r){vec2 d=vec2(length(p.xz)-R+r,abs(p.y)-h+r);return min(max(d.x,d.y),0.)+length(max(d,0.))-r;}
float cp(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,c=b-a;return length(q-c*clamp(dot(q,c)/dot(c,c),0.,1.))-r;}
float cp2(vec3 p,vec3 a,vec3 b,float r,float s){vec3 q=p-a,c=b-a;float h=clamp(dot(q,c)/dot(c,c),0.,1.);return length(q-c*h)-mix(r,s,h);}
float to(vec3 p,float R,float r){return length(vec2(length(p.xz)-R,p.y))-r;}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float sx(float a,float b,float k){return -sm(-a,-b,k);}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec3 pm(vec3 p,float n){float a=atan(p.x,p.z),s=2.*PI/n;a=mod(a+s*.5,s)-s*.5;float r=length(p.xz);return vec3(sin(a)*r,p.y,cos(a)*r);}
float pid(vec3 p,float n){return mod(floor(atan(p.x,p.z)/(2.*PI/n)+.5),n);}
float sg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,c=b-a;return length(q-c*clamp(dot(q,c)/dot(c,c),0.,1.));}
float S(float a,float b,float x){return smoothstep(a,b,x);}
float bz(vec3 p,vec3 a,vec3 b,vec3 c,float r0,float r1,out float tt){float d=1e9;tt=0.;vec3 q=a;for(int i=1;i<=6;i++){float t=float(i)/6.;vec3 n=mix(mix(a,b,t),mix(b,c,t),t);vec3 u=p-q,v=n-q;float h=clamp(dot(u,v)/dot(v,v),0.,1.),T=(float(i)-1.+h)/6.,e=length(u-v*h)-mix(r0,r1,T);if(e<d){d=e;tt=T;}q=n;}return d;}
struct Mt{vec3 c;float r;float f;float s;vec3 e;};
`;
const SON=`
vec3 nr(vec3 p){vec3 n=vec3(0);for(int i=min(N,0);i<4;i++){vec3 e=.5773*(2.*vec3((((i+3)>>1)&1),((i>>1)&1),(i&1))-1.);n+=e*map(p+e*.0025).x;}return normalize(n);}
float trc(vec3 o,vec3 d,int n,float mx,out float id){float t=.0;id=-1.;for(int i=min(N,0);i<n;i++){vec2 h=map(o+d*t);if(h.x<.0012){id=h.y;return t;}t+=h.x*ADIM;if(t>mx)break;}return -1.;}
vec3 env(vec3 d,float sp){vec3 c=mix(vec3(.62,.50,.42),vec3(.92,.95,1.),S(-.3,.7,d.y))*.78;
 if(sp>.5){vec3 q=normalize(vec3(-.62,.72,.55));float a=dot(d,q);c+=vec3(1.,.97,.9)*6.*S(.90,.95,a);c+=vec3(.8,.92,1.)*2.2*S(.86,.95,dot(d,normalize(vec3(.9,.35,-.35))));}
 else c+=vec3(.75,.85,1.)*.9*S(.5,1.,dot(d,normalize(vec3(.9,.35,-.5))));return c;}
vec3 hemi(vec3 n){float a=rn()*2.*PI,z=rn()*2.-1.,r=sqrt(max(0.,1.-z*z));return normalize(n*1.001+vec3(r*cos(a),r*sin(a),z));}
vec3 sph(){float a=rn()*2.*PI,z=rn()*2.-1.,r=sqrt(max(0.,1.-z*z));return vec3(r*cos(a),r*sin(a),z)*pow(rn(),.333);}
void main(){sd=uint(gl_FragCoord.x)*1973u+uint(gl_FragCoord.y)*9277u+uint(N)*26699u;sd=sd^(sd>>13);rn();rn();
 vec2 uv=((gl_FragCoord.xy+vec2(rn(),rn())-.5)/res*2.-1.)*vec2(res.x/res.y,1.)*cam.z;
 float e=cam.x,a=cam.y;vec3 fw=-vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e)),ri=vec3(cos(a),0,-sin(a)),up=cross(ri,fw);
 vec3 T0=vec3(ct.x,cam.w,ct.y),o,d;if(persp>0.){o=T0-fw*persp;d=normalize(fw*persp+ri*uv.x+up*uv.y);}else{o=T0+ri*uv.x+up*uv.y-fw*9.;d=fw;}
 vec3 LC=vec3(1.,.95,.86)*2.15,L0=normalize(vec3(-.55,.95,.62)),T=vec3(1),C=vec3(0);float A=0.,sp=1.;bool cat=false;
 for(int b=min(N,0);b<4;b++){float id;float t=trc(o,d,b==0?170:70,b==0?30.:7.,id);
  vec3 p,n,nd=vec3(0);Mt m;float w=0.,nl;vec3 L=normalize(L0+sph()*.16);
  if(t<0.){if(b==0){if(G<.5||d.y>=0.)break;t=-o.y/d.y;p=o+d*t;n=vec3(0,1,0);cat=true;if(rn()<.5)L=hemi(n);}
   else{float tg=-o.y/d.y;if(G>.5&&d.y<0.&&tg>0.&&tg<4.){C+=T*vec3(.95,.72,.45)*.8;break;}C+=T*min(env(d,sp),vec3(7.));break;}}
  else{p=o+d*t;n=nr(p);if(dot(n,d)>0.)n=normalize(n-d*dot(n,d)*1.02);if(b==0)A=1.;m=mat(id,p,n);w=m.s;C+=T*m.e;}
  nl=(dot(n,L)+w*.5)/(1.+w*.5);float sh=1.;if(nl>0.||cat){float x;sh=trc(p+n*.012+L*(.01+w*.03),L,60,6.,x)>=0.?0.:1.;}
  if(cat){A=(1.-sh)*.62*exp(-max(0.,length(p.xz-ct)-1.2)*.8);C=vec3(.20,.09,.07)*A;break;}
  vec3 R=reflect(d,n);float F=m.f+(1.-m.f)*pow(1.-max(0.,dot(-d,n)),5.)*(1.-m.r)*.9;F*=step(.001,m.f);
  vec3 tint=mix(vec3(1),normalize(m.c+.05)*1.6,w*.45*(1.-S(0.,.6,nl)));
  C+=T*(1.-F)*m.c*LC*max(nl,0.)*tint*mix(sh,1.,w*.12);
  if(rn()<clamp(F,0.,.9)){d=normalize(R+sph()*m.r*m.r);if(dot(d,n)<0.)d=R;sp=1.;if(b>0)sp=0.;T*=F/clamp(F,.0001,.9);}
  else{d=hemi(n);T*=m.c*(1.-F)/(1.-clamp(F,0.,.9));T*=mix(vec3(1),vec3(1.12,1.,.95),w);sp=0.;}
  o=p+n*.008;}
 O=vec4(min(C,vec3(9.)),A);}`;
const cv=document.createElement('canvas'),gl=cv.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});gl.getExtension('EXT_color_buffer_float');gl.getExtension('EXT_float_blend');
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x)+'\n');return x};
const prog=f=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('link '+gl.getProgramInfoLog(p));return p};
async function render(n,pas,olc=1){const d=D[n];if(!d)throw Error('yok '+n);const t0=performance.now(),w=Math.round((d.w||384)*olc),h=Math.round((d.h||d.w||384)*olc);
 const P=prog(LIB+`#define ADIM ${(d.ad||.85).toFixed(2)}\n`+(d.k||'')+`vec2 map0(vec3 p){${d.map}}\nvec2 map(vec3 p){vec2 m_=map0(p);${(d.g??1)>.5?'m_.x=max(m_.x,-p.y-.012);':''}return m_;}\nMt mat(float id,vec3 p,vec3 n){vec3 c=vec3(.8);float r=.45,f=.04,s=0.;vec3 e=vec3(0);${d.mat}\nreturn Mt(c,r,f,s,e);}`+SON);
 cv.width=w;cv.height=h;const tx=gl.createTexture(),fb=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA32F,w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tx,0);
 gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(P);const u=k=>gl.getUniformLocation(P,k);
 gl.uniform2f(u('res'),w,h);gl.uniform4f(u('cam'),(d.el??22)*Math.PI/180,(d.az??0)*Math.PI/180,d.H??1.35,d.cy??.95);gl.uniform2f(u('ct'),d.cx??0,d.cz??0);gl.uniform1f(u('G'),d.g??1);gl.uniform1f(u('persp'),d.persp||0);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.enable(gl.SCISSOR_TEST);const px=new Float32Array(4);
 for(let i=0;i<pas;i++){gl.uniform1i(u('N'),i);const ts=w*h>3e5?4:1;for(let k=0;k<ts;k++){gl.scissor(0,Math.floor(h*k/ts),w,Math.ceil(h/ts));gl.drawArrays(gl.TRIANGLES,0,3)}if(i%3==2||w*h>3e5){gl.readPixels(0,0,1,1,gl.RGBA,gl.FLOAT,px);if(i%12==2)await new Promise(r=>setTimeout(r))}}
 gl.disable(gl.SCISSOR_TEST);const b=new Float32Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.FLOAT,b);gl.disable(gl.BLEND);gl.deleteTexture(tx);gl.deleteFramebuffer(fb);gl.deleteProgram(P);
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h),q=im.data;
 const po=d.ex??((d.g??1)>.5?.40:.42),tm=v=>{v*=po;v=v*(2.35*v+.10)/(v*(2.15*v+.62)+.12);return Math.pow(Math.min(1,Math.max(0,v)),1/2.2)};
 for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=((h-1-y)*w+X)*4,j=(y*w+X)*4,a=b[i+3]/pas;if(a<.004)continue;let r=tm(b[i]/pas/a),g=tm(b[i+1]/pas/a),l=tm(b[i+2]/pas/a);const m=(r+g+l)/3,s=d.st??1.22;q[j]=255*(m+(r-m)*s);q[j+1]=255*(m+(g-m)*s);q[j+2]=255*(m+(l-m)*s);q[j+3]=255*Math.min(1,a)}
 x.putImageData(im,0,0);c.title=n;c.sure=Math.round(performance.now()-t0);return c}
const kaydet=async(n,c,k=.86)=>{const b=await new Promise(r=>c.toBlob(r,'image/webp',k));await fetch('/'+n+'.webp',{method:'POST',body:b});return b.size};
const goster=async(l,pas=16,olc=.5,yaz=0)=>{const o=document.getElementById('o');o.innerHTML='';const s=[];for(const n of l){try{const c=await render(n,pas,olc);c.style.cssText='display:inline-block';o.append(c);s.push(n+' '+c.sure+(yaz?' '+await kaydet(n,c):''))}catch(e){s.push(n+' HATA '+e.message.slice(0,300))}}return s};
