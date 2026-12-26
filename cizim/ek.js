// Doğrama için üstten görünen bütün sebzeler, önlük maskesi, çorba tenceresi
const B_=(k,H,o={})=>tanim(k+'_b',{...D[k],w:520,el:58,cx:0,H,...o});
B_('domates',1.45,{cy:.7});B_('biber',1.5,{cy:.85,el:38});B_('havuc',1.5,{cy:.34,cx:.08,az:14});B_('sogan',1.45,{cy:.8,el:48});B_('patates',1.4,{cy:.55});
B_('salatalik',1.5,{cy:.3,map:'vec3 q=p-vec3(0,.34,0);float d=cp(q,vec3(-.88,0,0),vec3(.88,0,0),.33);d=sm(d,el(q-vec3(1.20,0,0),vec3(.10,.09,.09)),.08);d-=.014*S(.55,.9,ns(q*9.));return vec2(d*.8,1.);',mat:'c=mix(vec3(.030,.17,.025),vec3(.13,.38,.06),S(.3,.8,.5+.4*sin(atan(p.y-.34,p.z)*9.)*ns(p*2.)));r=.28;f=.05;s=.2;'});
B_('mantar',1.26,{cy:.7,el:34,map:'vec3 q=p;'+MAN+'return z;'});
tanim('merve_maske',{...D.merve,ex:1,mat:'c=vec3(0);f=0.;s=0.;r=1.;if((id>6.5&&id<7.5)||(id>10.5&&id<11.5))e=vec3(8.);'});
tanim('tencere_corba',{...D.tencere,map:D.tencere.map.split('float m=1e9;')[0]+'return z;',mat:'if(id<1.5){c=vec3(.80,.82,.85);r=.16;f=.5;}else{'+`float l=length(p.xz);c=mix(vec3(.88,.36,.03),vec3(.95,.48,.07),fb(p*4.));if(ns(p*9.)>.80)c=vec3(.95,.62,.20);if(ns(p*15.+4.)>.84)c=vec3(.14,.36,.05);r=.13;f=.045;s=.6;`+'}'});
