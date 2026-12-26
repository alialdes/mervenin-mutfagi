// Merve ve misafirler. Baş merkezi (0,0,0), baş yarıçapı ~1.
const KISI=`
float lips(vec2 q,out float ln){ // 0: kapalı gülüş, 1: açık gülüş, 2: üzgün
 float x=q.x/.33;float cv=MOOD==2?-.10*x*x+.04:.105*x*x;float y=q.y+.50-cv;ln=abs(y+.004+.012*cos(x*6.))+step(1.,abs(x));
 float u=(y>0.?.052+.016*cos(x*5.5)*step(abs(x),.6):.088)*max(0.,1.-x*x);return abs(y)-u+.2*step(.97,abs(x));}
float agz(vec2 q){float x=q.x/.40,y=q.y+.40-.10*x*x;float a=max(0.,1.-x*x);return max(y,-(y+.34*pow(a,.6)))+step(1.,abs(x));}
float bas(vec3 p){float d=el(p-vec3(0,.08,-.06),vec3(.93,1.,.93));d=sm(d,el(p-vec3(0,-.33,.14),vec3(.76,.58,.72)),.35);
 vec3 q=vec3(abs(p.x),p.yz);d=sm(d,length(q-vec3(.43,-.28,.48))-.36,.28);d=sm(d,length(q-vec3(0,-.80,.50))-.17,.28);
 d=sx(d,-(el(q-vec3(.36,.10,1.04),vec3(.27,.20,.16))),.14);
 d=sm(d,el(p-vec3(0,-.16,.90),vec3(.125,.115,.17)),.13);d=sm(d,length(q-vec3(.10,-.20,.88))-.058,.07);d=sm(d,cp(p,vec3(0,.12,.86),vec3(0,-.10,.94),.045),.12);
 d=sm(d,el((q-vec3(.95,-.06,-.08))*1.,vec3(.12,.25,.16)),.06);d=max(d,-(el(q-vec3(1.02,-.04,.02),vec3(.05,.14,.10))));
 return d;}
float gz(vec3 p,float k){vec3 q=vec3(abs(p.x),p.yz)-vec3(.36,.06,.70);return length(q)-k;}
float yuzd(vec3 p){float d=bas(p);float ln;if(p.z>.3){if(MOOD==1){float m=agz(p.xy);d+=.10*(1.-S(-.03,.015,m));d-=.02*S(.05,.0,abs(m));}else{float l=lips(p.xy,ln);d-=.030*(1.-S(-.05,.02,l))-.022*(1.-S(.0,.02,ln));}}return d;}
float kasd(vec3 p){vec2 q=vec2(abs(p.x),p.y);float t=(q.x-.17)/.47;float yy=MOOD==2?.46-.06*t-.05*t*t:.415+.20*t-.235*t*t;float w=mix(.046,.016,S(.35,1.,t));float dx=max(max(.17-q.x,q.x-.64),0.);return length(vec2(dx,(q.y-yy)*.95))-w;}
vec2 yuzmap(vec3 p){vec2 r=vec2(yuzd(p),1.);
 if(p.z>.2){float g=gz(p,.290);r=U(r,vec2(g,2.));vec3 q=vec3(abs(p.x),p.yz)-vec3(.36,.06,.70);
  float ox=q.x/.24;float ust=KAP>0?-.06:.165-.115*ox*ox+.025*ox,alt=KAP>0?-.075:-.135+.085*ox*ox;float lid=max(abs(length(q)-.300)-.008,KAP>0?-max(q.y-ust,alt-q.y):ust-q.y);
  lid-=.005;float dd=sm(r.x,lid,.06);if(r.y<1.5||lid<r.x)r=vec2(dd,lid<r.x+.004?3.:1.);
  float k=max(kasd(p),abs(bas(p))-.030);r=U(r,vec2(sm(k,k+.02,.02),4.));}
 return r;}
void yuzmat(float id,vec3 p,vec3 n,inout vec3 c,inout float r,inout float f,inout float s,inout vec3 e){float ln;vec2 q=vec2(abs(p.x),p.y);
 if(id<1.5){c=TEN;s=.75;r=.42;f=.028;c=mix(c,c*vec3(1.04,.70,.64),.62*exp(-6.*dot(q-vec2(.50,-.26),q-vec2(.50,-.26)))*step(.0,p.z));c=mix(c,c*vec3(1.02,.80,.74),.5*exp(-40.*dot(p.xy-vec2(0,-.17),p.xy-vec2(0,-.17)))*step(.5,p.z));
  c=mix(c,c*vec3(.86,.70,.64),.45*(1.-S(.0,.14,abs(length((q-vec2(.37,.09))*vec2(.8,1.))-.22)))*step(.4,p.z));
  if(p.z>.3){if(MOOD==1){float m=agz(p.xy);float ic=1.-S(-.02,.0,m);float x=p.x/.40,y=p.y+.40-.10*x*x;vec3 i=mix(vec3(.30,.03,.04),vec3(.86,.30,.30),1.-S(.0,.05,length((p.xy-vec2(0,-.70))*vec2(.7,1.))-.11));if(y>-.115){i=vec3(.96,.94,.90);}c=mix(c,i,ic);c=mix(c,vec3(.70,.22,.24),(1.-ic)*(1.-S(.025,.05,abs(m))));if(ic>.5){s=.2;r=.25;}}
   else{float l=lips(p.xy,ln);float a=1.-S(-.012,.012,l);c=mix(c,vec3(.74,.27,.30),a*.85);c=mix(c,vec3(.34,.07,.08),(1.-S(.004,.016,ln))*.9);if(a>.5){r=.28;f=.05;}}}}
 else if(id<2.5){vec3 g=vec3(abs(p.x),p.yz)-vec3(.36,.06,.70);float sx_=sign(p.x);float a=length(g.xy-vec2(.0,.005));c=vec3(.95,.94,.93);c=mix(c,vec3(.85,.62,.58),S(.20,.27,abs(g.x)));c=mix(c,GOZ,1.-S(.166,.178,a));c=mix(c,GOZ*1.7+vec3(.03,.012,.0),(1.-S(.08,.165,a))*S(-.02,-.13,g.y));c=mix(c,vec3(.006),1.-S(.085,.095,a));c=mix(c,vec3(.02,.01,.01),(1.-S(.0,.016,abs(a-.170)))*.8);r=.08;f=.05;s=.1;
  vec2 hh=p.xy-vec2(sx_*.36-.06,.135);e=vec3(1.6)*(1.-S(.040,.052,length(hh)));e+=vec3(.45)*(1.-S(.014,.024,length(p.xy-vec2(sx_*.36+.07,-.005))));}
 else if(id<3.5){vec3 g=vec3(abs(p.x),p.yz)-vec3(.36,.06,.70);c=TEN*vec3(.93,.80,.76);s=.6;float ox=g.x/.24,ust=KAP>0?-.06:.165-.115*ox*ox+.025*ox;if(abs(g.x)<.27&&g.y>ust-.03&&g.y<ust+.030+.022*max(0.,ox)){c=vec3(.035,.02,.018);s=0.;}}
 else{c=KAS*(.75+.5*ns(p*vec3(60,18,30)));r=.7;f=.02;}}
`;
const kisi=(o,yuz=KISI)=>`#define MOOD ${o.m||0}\n#define KAP ${o.kap||0}\n#define TEN vec3(${o.ten})\n#define KAS vec3(${o.kas})\n#define GOZ vec3(${o.goz||'.045,.018,.009'})\n`+yuz;
/* ---- Merve: oval yüz, badem göz, kalın kaş, yuvarlak burun ucu, dolgun dudak, açık kulak ---- */
const MYUZ=`
const vec3 GC=vec3(.385,.0,.50);const float GR=.255;
float lips(vec2 q,out float ln){float x=q.x/.35;float cv=MOOD==2?-.085*x*x+.03:.085*x*x;float y=q.y+.625-cv;ln=abs(y+.010*cos(x*6.))+step(1.,abs(x));
 float w=max(0.,1.-x*x);float u=y>0.?(.062+.016*cos(x*7.)*step(abs(x),.9))*w:.112*pow(w,.8);return abs(y)-u+.2*step(.97,abs(x));}
float agz(vec2 q){float x=q.x/.40,y=q.y+.52-.10*x*x;float a=max(0.,1.-x*x);return max(y,-(y+.34*pow(a,.6)))+step(1.,abs(x));}
float acik(vec3 q){float ox=q.x/.205;float w=1.-ox*ox;float eg=.022*ox;if(KAP>0)return max(abs(q.y+.020+.045*w-eg)-.009,abs(q.x)-.195);float ust=.128*w-.012*ox*ox+eg,alt=-.088*w-.012*ox*ox+eg;return max(q.y-ust,alt-q.y);}
float bas(vec3 p){vec3 q=vec3(abs(p.x),p.yz);float d=el(p-vec3(0,.22,-.10),vec3(.90,.98,.95));
 d=sm(d,el(p-vec3(0,-.40,.10),vec3(.715,.70,.74)),.30);d=sm(d,length(q-vec3(.425,-.41,.46))-.355,.26);d=sm(d,length(q-vec3(0,-.93,.52))-.185,.26);
 d=sx(d,-(el(q-vec3(.37,.04,1.02),vec3(.24,.15,.20))),.16);
 d=sm(d,cp2(p,vec3(0,.10,.80),vec3(0,-.20,.91),.045,.075),.14);d=sm(d,el(p-vec3(0,-.285,.93),vec3(.118,.100,.135)),.09);d=sm(d,el(q-vec3(.112,-.315,.865),vec3(.068,.062,.085)),.06);
 d+=.030*exp(-260.*dot(q-vec3(.060,-.385,.955),q-vec3(.060,-.385,.955)));
 d=sm(d,el(q-vec3(.90,-.10,-.10),vec3(.10,.25,.17)),.07);d=sx(d,-(el(q-vec3(.985,-.07,-.02),vec3(.055,.15,.09))),.04);
 return d;}
float yuzd(vec3 p){float d=bas(p);float ln;if(p.z>.3&&p.y<-.3){if(MOOD==1){float m=agz(p.xy);d+=.10*(1.-S(-.03,.015,m));d-=.022*S(.06,.0,abs(m));}else{float l=lips(p.xy,ln);d-=.036*(1.-S(-.06,.02,l))-.024*(1.-S(.0,.022,ln));vec2 k=vec2(abs(p.x)-.385,p.y+(MOOD==2?.68:.535));d+=.022*exp(-dot(k,k)*260.);}}return d;}
float kasd(vec3 p){vec2 q=vec2(abs(p.x),p.y);float t=(q.x-.15)/.53;float yy=MOOD==2?.33-.07*t-.03*t*t:.250+.170*t-.205*t*t;float w=mix(.052,.020,S(.40,1.,t))*S(-.14,.14,t);float dx=max(max(.15-q.x,q.x-.68),0.);return length(vec2(dx,(q.y-yy)*.95))-w+.0016*sin(q.x*150.+q.y*110.);}
vec2 yuzmap(vec3 p){vec2 r=vec2(yuzd(p),1.);
 if(p.z>.2){vec3 q=vec3(abs(p.x),p.yz)-GC;float a=acik(q);float kp=length(q)-GR-.016;float d=sm(r.x,kp,.10);d=max(d,-max(a,.15-q.z));r.x=d;
  r=U(r,vec2(length(q)-GR,2.));
  float kir=max(abs(a-.004)-.011,abs(length(q)-GR-.018)-.013);if(KAP>0||q.y>-.02+.05*q.x/.2)r=U(r,vec2(kir,3.));
  float k=max(kasd(p),abs(bas(p))-.022);r=U(r,vec2(k,4.));}
 return r;}
void yuzmat(float id,vec3 p,vec3 n,inout vec3 c,inout float r,inout float f,inout float s,inout vec3 e){float ln;vec2 q=vec2(abs(p.x),p.y);
 if(id<1.5){c=TEN;s=.75;r=.45;f=.026;if(p.y<-1.15)return;
  c=mix(c,c*vec3(1.03,.74,.68),.55*exp(-7.*dot(q-vec2(.47,-.34),q-vec2(.47,-.34)))*step(.0,p.z));c=mix(c,c*vec3(1.02,.82,.77),.5*exp(-40.*dot(p.xy-vec2(0,-.29),p.xy-vec2(0,-.29)))*step(.5,p.z));
  if(p.z>.3){vec3 g=vec3(abs(p.x),p.yz)-GC;float a=acik(g);c=mix(c,c*vec3(.80,.62,.56),.50*(1.-S(.0,.10,a)));if(KAP<1&&g.y>0.&&abs(g.x)<.23)c=mix(c,c*vec3(.62,.44,.38),.75*(1.-S(.004,.016,abs(a-.062))));
   c=mix(c,vec3(.20,.06,.045),.85*exp(-900.*dot((q-vec2(.060,-.375))*vec2(.75,1.1),(q-vec2(.060,-.375))*vec2(.75,1.1))));
   if(MOOD==1){float m=agz(p.xy);float ic=1.-S(-.02,.0,m);float x=p.x/.40,y=p.y+.52-.10*x*x;vec3 i=mix(vec3(.30,.03,.04),vec3(.86,.30,.30),1.-S(.0,.05,length((p.xy-vec2(0,-.82))*vec2(.7,1.))-.11));if(y>-.115)i=vec3(.96,.94,.90);c=mix(c,i,ic);c=mix(c,vec3(.72,.25,.28),(1.-ic)*(1.-S(.032,.056,abs(m))));if(ic>.5){s=.2;r=.25;}}
   else{float l=lips(p.xy,ln);float b=1.-S(-.014,.012,l);c=mix(c,vec3(.74,.27,.315),b*.88);c=mix(c,vec3(.33,.07,.085),(1.-S(.003,.015,ln))*.9);if(b>.5){r=.27;f=.05;}}}}
 else if(id<2.5){vec3 g=vec3(abs(p.x),p.yz)-GC;float sy=sign(p.x);vec2 m=g.xy-vec2(.0,.018);float a=length(m);c=vec3(.93,.91,.90);c=mix(c,vec3(.86,.60,.56),S(.14,.21,abs(g.x)));c*=mix(.55,1.,S(.0,.075,.128*(1.-g.x*g.x/.042)-g.y));c=mix(c,GOZ,1.-S(.118,.128,a));c=mix(c,GOZ*1.5+vec3(.02,.008,.0),(1.-S(.06,.115,a))*S(-.0,-.09,m.y));c=mix(c,vec3(.005),1.-S(.060,.070,a));r=.08;f=.05;s=.1;
  vec2 hh=p.xy-vec2(sy*GC.x-.040,.072);e=vec3(1.7)*(1.-S(.027,.036,length(hh)));e+=vec3(.5)*(1.-S(.010,.018,length(p.xy-vec2(sy*GC.x+.045,-.028))));}
 else if(id<3.5){c=vec3(.028,.016,.014);r=.6;f=.02;}
 else{c=KAS*(.7+.6*ns(p*vec3(70,16,30)));r=.75;f=.015;}}
`;
const merveK=(m,kap,bant)=>kisi({m,kap,ten:'.82,.485,.325',kas:'.105,.058,.040',goz:'.026,.012,.007'},MYUZ)+`
const vec3 BANT=vec3(${bant});
float saclif(vec3 p){float a=atan(p.z+.15,max(p.y+.25,.30+.1*p.y));float u=mix(a*1.15,a*.55+p.x*.75,S(.5,-.6,p.y))+.035*sin(p.y*2.6+p.x*2.);float w=3.*ns(p*vec3(2.5,1.,2.5));return sin(u*60.+w*2.)*.35+.35*sin(u*131.+w*3.)+.3*sin(u*23.+w);}
float sac(vec3 p){vec3 q=vec3(abs(p.x),p.yz);float t;
 float k=el(p-vec3(0,.24,-.15),vec3(.985,1.06,1.02));
 float ac=length((vec2(q.x,p.y)-vec2(.0,-.22))/vec2(.83,.93-.05*q.x))-1.;ac*=.75;
 k=sx(k,-max(ac,-(p.z-.10)*1.2),.04);
 k+=.028*exp(-pow(p.x/.020,2.))*S(.3,.6,p.y);
 k=sx(k,-el(q-vec3(.95,-.12,-.02),vec3(.20,.31,.24)),.05); // kulak açık
 float b=el(p-vec3(0,-.75,-.56),vec3(.86,1.45,.40));k=sm(k,b,.2);
 float l=bz(q,vec3(.84,.10,-.42),vec3(1.00,-.75,-.30),vec3(.98,-1.45,.02),.20,.21,t);
 l=sm(l,bz(q,vec3(.97,-1.30,-.02),vec3(1.02,-1.75,.22),vec3(.80,-2.45,.58),.21,.085,t),.16);
 l=sm(l,bz(q,vec3(.92,-.7,-.25),vec3(1.22,-1.4,-.05),vec3(1.20,-2.22,.46),.18,.07,t),.20);
 k=sm(k,l,.14);
 float tel=bz(p,vec3(.30,.78,.66),vec3(.90,.52,.72),vec3(.80,-.52,.50),.050,.010,t);
 tel=min(tel,bz(p,vec3(.46,.74,.58),vec3(.98,.40,.52),vec3(.86,-.30,.36),.045,.010,t));
 tel=min(tel,bz(p,vec3(-.40,.76,.62),vec3(-.95,.45,.60),vec3(-.80,-.10,.46),.045,.008,t));k=sm(k,tel,.05);
 k+=.020*sin(p.x*9.+2.2*sin(p.y*2.4)+3.*ns(p*vec3(1.5,.6,1.5)));return k-.0048*saclif(p);}
float sapka(vec3 p,out float b){vec3 q=(p-vec3(0,1.00,-.24))/.94;q.yz=ro(.30)*q.yz;float a=atan(q.x,q.z);
 b=cy(q-vec3(0,.10,0),1.035,.135,.05)*.94;float u=el(q-vec3(0,.66,0),vec3(1.16,.50,1.12));
 for(int i=0;i<7;i++){float g=float(i)*.8976+.3;u=sm(u,length(q-vec3(sin(g)*.68,.74+.06*sin(g*3.),cos(g)*.65))-.44,.22);}
 u=sm(u,cy(q-vec3(0,.38,0),.95,.14,.08),.16);u+=.020*cos(a*15.+sin(q.y*5.)*.6)*S(.95,.35,q.y);u+=.02*(fb(q*2.3)-.5);return u*.94;}
float gov(vec3 p){float d=el(p-vec3(0,-2.75,-.12),vec3(1.22,1.28,.66));vec3 q=vec3(abs(p.x),p.yz);d=sm(d,cp(q,vec3(.40,-1.62,-.16),vec3(.98,-1.86,-.16),.30),.30);d=sm(d,cp(q,vec3(1.06,-1.95,-.14),vec3(1.36,-3.4,.10),.32),.14);return d;}
float boy(vec3 p){return cp(p,vec3(0,-.75,-.12),vec3(0,-1.7,-.14),.325);}
float yaka(vec2 q,out float ke){vec2 A=vec2(.30,-1.16),B=vec2(.13,-1.74),C=vec2(.46,-1.94),E=vec2(.74,-1.44);ke=min(sg(q,B,C)+.0,sg(q,C,E));
 float d=min(min(sg(q,A,B),ke),sg(q,E,A));vec2 v[4]=vec2[4](A,B,C,E);float s=1.;for(int i=0;i<4;i++){vec2 a=v[i],b=v[(i+1)%4],e=b-a,w=q-a;if(e.x*w.y-e.y*w.x<0.)s=-1.;}return -s*d;}
vec2 map(vec3 p);`;
const merveMap=`float b;vec2 r=p.y>-1.35?yuzmap(p):vec2(bas(p),1.);r=U(r,vec2(sac(p),5.));
 float s=sapka(p,b);r=U(r,vec2(s,6.));r=U(r,vec2(b,7.));
 p.y-=.04;vec3 q=vec3(abs(p.x),p.yz);float by=boy(p);float g=gov(p);float gg=sm(g,by,.30);r=U(r,vec2(sm(by,g+.005,.22),1.));
 float on=S(-.1,.1,p.z);float v=abs(p.x)-max(0.,.56-max(0.,-1.62-p.y)*.40);
 float or=.022*sin(abs(p.x)*34.+1.6*sin(p.y*9.))*on+.012*sin(p.y*52.);
 float ap=on>.5?max(max(abs(p.x)-.60,p.y+2.26),-1.):1.;float ask=max(abs(abs(p.x)-.55)-.07,p.y+1.50);
 float hk=g-.035+.4*or;hk=mix(hk,g+.06,(1.-S(-.02,.02,v))*on);r=U(r,vec2(hk,8.));
 float tr=length(vec2(v,g-.03))-.056+.012*sin(p.y*46.);tr=max(tr,.05-p.z);tr=max(tr,p.y+1.45);r=U(r,vec2(tr*.8,9.));
 float vv=(.30*(p.y+2.12)-q.x)*.9;float go=max(max(gg-.022,-on+.5),p.y+1.42);go=max(go,vv);r=U(r,vec2(go,10.)); // gömlek, açık yaka
 r=U(r,vec2(max(max(min(ap,ask),abs(g-.10)-.022),.1-p.z)-.012,11.));
 float ke;float ya=max(yaka(q.xy,ke),abs(gg-.075)-.020);ya=max(ya,-.02-p.z);r=U(r,vec2((ya-.008)*.7,12.));
 r=U(r,vec2(length(p-vec3(.035,-2.17,.625))-.034,13.));
 return r;`;
const merveMat=`if(id<4.5)yuzmat(id,p,n,c,r,f,s,e);if(id>7.5)p.y-=.04;if(id<4.5){}else if(id<5.5){float l=saclif(p);c=mix(vec3(.020,.010,.007),vec3(.085,.042,.026),S(-.5,1.,l)*.8*ns(p*vec3(5,1.,5)));r=.52;f=.04;}
 else if(id<6.5){c=vec3(.93,.92,.90);r=.8;f=.02;s=.35;}else if(id<7.5){c=BANT;r=.55;f=.03;s=.2;}
 else if(id<8.5){c=vec3(.90,.84,.71)*(.93+.14*ns(p*30.));r=.9;f=.0;s=.3;}else if(id<9.5){c=vec3(.016,.024,.062);r=.8;f=.02;}
 else if(id<10.5){c=vec3(.93,.93,.94);r=.8;f=.015;s=.2;}
 else if(id<11.5){c=BANT;r=.65;f=.025;s=.15;vec2 z=p.xy-vec2(0,-2.68);float a=abs(mod(atan(z.x,z.y)+.6283,1.2566)-.6283),l=length(z);vec2 w=l*vec2(cos(a),sin(a)),A=vec2(.25,0),Bb=vec2(.125*cos(.6283),.125*sin(.6283));vec2 ee=Bb-A,ww=w-A;if(ee.x*ww.y-ee.y*ww.x>0.)c=vec3(.98,.62,.10);float sd=abs(abs(p.x)-.55);if(p.y<-2.29&&sd<.010&&fract(p.y*16.)>.35)c=vec3(.95);}
 else if(id<12.5){c=vec3(.94);r=.75;f=.02;s=.2;float ke;yaka(vec2(abs(p.x),p.y),ke);if(ke<.042)c=vec3(.015,.022,.06);else if(ke>.062&&ke<.086)c=vec3(.72,.03,.04);}
 else{c=vec3(.95);r=.2;}`;
const MER={ex:.60,st:1.14,w:560,h:874,H:2.78,cy:-.42,el:3,az:-6,g:0,persp:13,ad:.7,map:merveMap,mat:merveMat};
for(const[n,m,k]of[['merve',0,0],['merve_cok',1,0],['merve_uz',2,0],['merve_kirp',0,1]])tanim(n,{...MER,k:merveK(m,k,'.78,.045,.030').replace('vec2 map(vec3 p);','')});

/* ---- misafirler ---- */
const govde=(renk,ek='')=>({map:`vec2 r=yuzmap(p);r=U(r,vec2(sac(p),5.));p.y-=.17;r=U(r,vec2(sm(cp(p,vec3(0,-.75,-.10),vec3(0,-1.6,-.14),.34),el(p-vec3(0,-1.62,-.08),vec3(.6,.26,.40)),.2),1.));
 float g=el(p-vec3(0,-2.75,-.12),vec3(1.22,1.28,.66));vec3 q=vec3(abs(p.x),p.yz);g=sm(g,cp(q,vec3(.40,-1.62,-.16),vec3(.98,-1.86,-.16),.30),.30);g=sm(g,cp(q,vec3(1.06,-1.95,-.14),vec3(1.36,-3.4,.10),.32),.14);
 g=max(g,-el(p-vec3(0,-1.28,.30),vec3(.46,.34,.6)));r=U(r,vec2(g-.02-.004*sin(p.y*50.),8.));r=U(r,vec2(length(vec2(length(p.xz-vec2(0,.04))-.50,p.y+1.50+p.z*.42))-.062,9.));${ek}return r;`,
 mat:`if(id<4.5)yuzmat(id,p,n,c,r,f,s,e);else if(id<5.5){c=SACR*(.75+.5*sacd(p));r=.45;f=.045;}else if(id<8.5){c=vec3(${renk});r=.85;f=.01;s=.25;}else if(id<9.5){c=vec3(${renk})*.72;r=.85;f=.01;}else if(id<10.5){c=vec3(.02);r=.15;f=.06;}else{c=vec3(.95,.80,.30);r=.2;f=.5;}`});
const KS={ex:.60,st:1.14,w:400,h:460,H:1.86,cy:-.52,el:3,az:5,g:0,persp:13,ad:.7};
const SD='float sacd(vec3 p){return .5+.25*sin(p.x*60.+p.z*14.+4.*ns(p*2.5))+.25*sin(p.x*23.+p.y*9.+p.z*31.);}';
const KAPAK='vec3 q=vec3(abs(p.x),p.yz);float k=el(p-vec3(0,.14,-.12),vec3(1.02,1.02,1.0));float ac=(length((vec2(q.x,p.y)-vec2(0,-.24))/vec2(.86,ALN))-1.)*.7;k=sx(k,-max(ac,-(p.z-.02)*1.2),.10);';
const MISAF={
dede:{ten:'.82,.52,.37',kas:'.75,.73,.70',sac:'.80,.79,.77',r:'.10,.22,.42',f:'float sac(vec3 p){vec3 q=vec3(abs(p.x),p.yz);float k=1e9;for(int i=0;i<7;i++){float a=float(i);k=sm(k,length(q-vec3(.92-.04*a*.6,.36-.13*a,-.10-.09*a*(1.-a*.05)))-.17,.10);}k=sm(k,el(p-vec3(0,-.05,-.62),vec3(.90,.55,.46)),.2);float by=max(abs(length(q.xy-vec2(.15,-.345+.10*q.x))-.0)-.0,0.);by=el(q-vec3(.19,-.335-.12*q.x,.90),vec3(.25,.085,.13));k=min(k,by);return k-.012*sin(p.x*40.+p.y*20.);}',
 ek:'p.y+=.17;vec3 z=vec3(abs(p.x),p.yz)-vec3(.36,.05,1.04);float cr=length(vec2(length(z.xy)-.30,z.z))-.026;cr=min(cr,cp(vec3(abs(p.x),p.yz),vec3(.0,.10,1.10),vec3(.08,.08,1.06),.026));cr=min(cr,cp(vec3(abs(p.x),p.yz),vec3(.66,.08,1.02),vec3(1.0,.08,.0),.024));r=U(r,vec2(cr,10.));'},
can:{ten:'.74,.44,.27',kas:'.03,.018,.012',sac:'.030,.017,.011',r:'.92,.34,.04',aln:'.70',f:'float sac(vec3 p){'+KAPAK+'for(int i=0;i<8;i++){float a=float(i);float x=-.70+.2*a;k=sm(k,cp2(p,vec3(x,.86-.35*x*x,.42),vec3(x*1.12+.16,1.20-.38*x*x+.05*sin(a*2.4),.70),.20,.03),.10);k=sm(k,cp2(p,vec3(x,.95-.40*x*x,-.05),vec3(x*1.2+.10,1.32-.5*x*x+.05*sin(a*3.4),.10),.22,.04),.10);}k=max(k,-(p.y+.35+.4*p.z));return k-.006*sin(p.x*50.+p.z*30.);}'},
elif:{ten:'.90,.62,.48',kas:'.30,.10,.035',goz:'.03,.10,.035',sac:'.42,.12,.028',r:'.42,.17,.62',aln:'.60',f:'float sac(vec3 p){'+KAPAK+'float t;k=sm(k,bz(q,vec3(.92,.10,-.15),vec3(1.65,.10,-.05),vec3(1.42,-1.15,.22),.16,.07,t)-.15*sin(t*3.14),.05);k=min(k,1e9);return k-.011*sin(p.x*44.+p.z*22.+p.y*7.);}',
 ek:'p.y+=.17;r=U(r,vec2(length(vec3(abs(p.x),p.yz)-vec3(1.06,.12,-.12))-.15,9.));'},
teyze:{ten:'.80,.50,.35',kas:'.04,.02,.015',sac:'.028,.014,.011',r:'.06,.42,.24',aln:'.84',f:'float sac(vec3 p){'+KAPAK+'k+=.03*exp(-pow((p.x-.25)/.03,2.))*S(.3,.6,p.y);k=sm(k,length(p-vec3(0,1.28,-.22))-.42,.08);k=max(k,-(p.y+.45+.5*p.z));return k-.008*sin(p.x*40.+p.y*26.+p.z*30.);}',
 ek:'p.y+=.17;r=U(r,vec2(to(p-vec3(0,1.02,-.20),.30,.06),9.));r=U(r,vec2(length(vec3(abs(p.x),p.yz)-vec3(1.0,-.36,.02))-.065,11.));'}};
for(const k in MISAF)for(const m of[0,1]){const o=MISAF[k];tanim(k+(m?'_cok':''),{...KS,k:kisi({m,ten:o.ten,kas:o.kas,goz:o.goz})+'\n#define ALN '+(o.aln||'.86')+'\n#define SACR vec3('+o.sac+')\n'+SD+o.f,...govde(o.r,o.ek)})}
