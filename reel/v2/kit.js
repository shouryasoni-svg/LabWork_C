// Reusable pieces: type, handwriting, puppet, eyes, stickers, thread, heart.
'use strict';
const BT=60/118,B0=-.438,beat=t=>(t-B0)/BT,bph=t=>{const b=beat(t);return b-Math.floor(b)},pulse=(t,d=6)=>Math.exp(-d*bph(t)*BT);
const fq=t=>TF+Math.floor((t-TF)*FPS+1e-4)/FPS,q12=t=>Math.floor(fq(t)*12+1e-4)/12,wob=(i,t,a=1,f=12)=>(rnd(i*13.7+Math.floor(fq(t)*f+1e-4)*7.31)-.5)*2*a,on=(t,a,b)=>t>=a&&t<b;
const INK='#141014',CREAM='#FFF6E6',PINK='#FF2E88',RED='#E3132F',MARI='#FFB01F';
const FN={an:'Anton',sc:'Mr Dafoe',dv:'Khand',mo:'Space Mono'};
const env=(n,t)=>{const a=ENV[n],x=cl(t*60,0,a.length-1.01),i=Math.floor(x);return lp(a[i],a[i+1],x-i)};
/* ---- block type ---- */
const mc=cvs(4,4).getContext('2d'),CAPH={},LC={},GP=320;
const cap=f=>CAPH[f]??=(mc.font=`500px "${FN[f]}"`,mc.measureText('H').actualBoundingBoxAscent/500);
function lay(s,f='an'){const id=f+s;if(LC[id])return LC[id];mc.font=`500px "${FN[f]}"`;const o=[];let p='';for(const c of s){const a=mc.measureText(p).width;p+=c;const b=mc.measureText(p).width;o.push({c,x:(b-mc.measureText(c).width/2)/500,w:(b-a)/500})}if(f=='an')for(let i=1;i<o.length;i++)if(o[i-1].c=='J'&&o[i].c=='A')for(let j=0;j<i;j++)o[j].x-=.012;return LC[id]={o,w:mc.measureText(s).width/500}}
function gly(c,f='an',st=0){const id=`g${f}${c}${st}`;if(TX[id])return TX[id];const ft=`${GP}px "${FN[f]}"`,cp=cap(f)*GP;mc.font=ft;const p=GP*(.08+st),w=mc.measureText(c).width+2*p,h=cp+2*p;
 return stat(id,w,h,x=>{x.font=ft;x.fillStyle=x.strokeStyle='#fff';x.lineJoin='round';if(st){x.lineWidth=2*st*GP;x.strokeText(c,p,p+cp)}x.fillText(c,p,p+cp)})}
/* word: x,y = anchor on the middle of the capitals; sz = font px; al 0 left .5 centre 1 right; an(i,n) = per-letter motion; ex = block shadow; st = outline */
function word(s,o){const f=o.f||'an',L=lay(s,f),sz=o.sz,ls=o.ls||0,n=L.o.length,Wd=(L.w+ls*(n-1))*sz,x0=(o.x||0)-(o.al??.5)*Wd,it=[],K=sz/GP;
 for(let i=0;i<n;i++){const q=L.o[i];if(q.c==' ')continue;const a=o.an?o.an(i,n):{};if(!a||(a.a??1)<=.003)continue;let X=x0+(q.x+ls*i)*sz+(a.x||0),Y=(o.y||0)+(a.y||0),A_=a;if(o.arc){const R=Math.abs(o.arc),up=o.arc>0,th=X/R+(o.th||0)+(a.th||0),RR=(R-(up?1:-1)*(a.y||0))*(a.R??1);X=RR*Math.sin(th)+(o.cx||0);Y=(up?-1:1)*RR*Math.cos(th)+(o.cy||0);A_={...a,r:(a.r||0)+(up?1:-1)*th/D2R}}it.push({c:a.ch||q.c,i,X,Y,a:A_})}
 const d=(q,tx,ex)=>{const a=q.a;S(tx,{x:q.X+(ex.dx||0),y:q.Y+(ex.dy||0),z:a.z||0,w:tx.w*K,sx:(a.s??1)*(a.sx??1)*(o.sx??1),sy:(a.s??1)*(a.sy??1)*(o.sy??1),r:a.r,rx:a.rx,ry:a.ry,a:(a.a??1)*(o.a??1),lod:a.lod,f:ex.c,sh:ex.sh,so:ex.so})};
 if(o.ss)for(const q of it)d(q,gly(q.c,f),{c:'#000',sh:{x:o.ss.x??10,y:o.ss.y??26,b:o.ss.b??4.6,a:o.ss.a??.45},so:1});
 if(o.ex){const e=o.ex,m=e.n||5;for(let j=m;j>0;j--)for(const q of it)d(q,gly(q.c,f,o.st?o.st.w:0),{dx:e.x*j/m,dy:e.y*j/m,c:e.c})}
 if(o.st)for(const q of it)d(q,gly(q.c,f,o.st.w),{c:o.st.c});
 for(const q of it)d(q,gly(q.c,f),{c:q.a.c||(typeof o.c=='function'?o.c(q.i):o.c)||CREAM});return Wd}
const AN={slam:(t,t0,d=.02,du=.17)=>i=>{const D=typeof d=='function'?d(i):i*d,u=k(t,t0+D,t0+D+du);if(u<=0)return null;const e=E.ox(u);return{s:lp(2.2,1,e),a:cl(u*5),lod:(1-e)*4,r:(1-e)*(i%2?10:-10)}},
 flip:(t,t0,d=.03,du=.3)=>i=>{const u=k(t,t0+i*d,t0+i*d+du);if(u<=0)return null;return{rx:lp(-100,0,E.back(u,1.6)),y:(1-E.o(u))*50,a:cl(u*6)}},
 pop:(t,t0,d=.03,du=.26)=>i=>{const u=k(t,t0+i*d,t0+i*d+du);return u<=0?null:{s:E.back(u,2.6),r:(1-E.o(u))*(i%2?25:-25)}},
 rise:(t,t0,d=.02,du=.24,h=220)=>i=>{const u=k(t,t0+i*d,t0+i*d+du);if(u<=0)return null;const e=E.ox(u);return{y:(1-e)*h,r:(1-e)*14,a:cl(u*5),lod:(1-e)*3}},
 blur:(t,t0,d=.03,du=.22)=>i=>{const u=k(t,t0+i*d,t0+i*d+du);if(u<=0)return null;const e=E.o(u);return{a:cl(u*1.6),lod:(1-e)*6,s:lp(1.4,1,e),ry:lp(70,0,e)}}};
const mix2=(f,g)=>i=>{const a=f(i);if(!a)return null;const b=g(i,a)||{};return{...a,...b,x:(a.x||0)+(b.x||0),y:(a.y||0)+(b.y||0),r:(a.r||0)+(b.r||0),s:(a.s??1)*(b.s??1)}};
/* ---- handwriting: every pixel knows when the brush gets there ---- */
const IP=300;function inkT(s,f='sc'){const id='ink'+f+s;if(TX[id])return TX[id];const ft=`${IP}px "${FN[f]}"`;mc.font=ft;const m=mc.measureText(s),pd=46,w=Math.ceil((m.actualBoundingBoxRight+m.actualBoundingBoxLeft+2*pd)/2)*2,h=Math.ceil((m.actualBoundingBoxAscent+m.actualBoundingBoxDescent+2*pd)/2)*2;
 const c=cvs(w,h),x=c.getContext('2d',{willReadFrequently:true});x.font=ft;x.fillStyle='#fff';x.fillText(s,pd+m.actualBoundingBoxLeft,pd+m.actualBoundingBoxAscent);const im=x.getImageData(0,0,w,h),d=im.data,W2=w/2,H2=h/2,A=new Uint8Array(W2*H2),T=new Float32Array(W2*H2).fill(-1);
 for(let j=0;j<H2;j++)for(let i=0;i<W2;i++)A[j*W2+i]=d[(j*2*w+i*2)*4+3];let base=0,guard=0;
 for(;guard++<40;){let st=-1,b=1e9;for(let j=0;j<H2;j++)for(let i=0;i<W2;i++){const p=j*W2+i;if(A[p]>110&&T[p]<0){const v=i+j*.35;if(v<b){b=v;st=p}}}if(st<0)break;let q=[st],D=base;T[st]=base;while(q.length){const n=[];D++;for(const p of q)for(const o of(D&1?[1,-1,W2,-W2]:[1,-1,W2,-W2,W2+1,W2-1,-W2+1,-W2-1])){const z=p+o;if(z>=0&&z<A.length&&A[z]>25&&T[z]<0){T[z]=D;n.push(z)}}q=n}base=D+1}
 let q=[];for(let p=0;p<T.length;p++)if(T[p]>=0)q.push(p);for(let r=0;r<7;r++){const n=[];for(const p of q)for(const o of[1,-1,W2,-W2]){const z=p+o;if(z>=0&&z<T.length&&T[z]<0){T[z]=T[p];n.push(z)}}q=n}
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const p=(j>>1)*W2+(i>>1),e=(j*w+i)*4;d[e]=d[e+1]=d[e+2]=T[p]<0?255:Math.min(255,T[p]/base*255)}return TX[id]={t:mkTex(im,w,h,{raw:1}),w,h}}
/* script: x,y = centre; sz = font px; p = 0..1 written; c colour; gw glow colour; ex block shadow */
function script(s,o){const f=o.f||'sc',tx=inkT(s,f),w=tx.w*o.sz/IP,b={x:o.x,y:o.y,z:o.z,r:o.r,rx:o.rx,ry:o.ry,s:o.s,sx:o.sx,sy:o.sy,w,p:'ink',A:[o.p??1,.05,0,0]},a=o.a??1;if((o.p??1)<=0)return w;
 if(o.ex){const e=o.ex,m=e.n||5;for(let j=m;j>0;j--)S(tx,{...b,x:o.x+e.x*j/m,y:o.y+e.y*j/m,c:e.c,a})}if(o.gw&&!dry){const e=.22,pv=Math.round((o.p??1)*60)/60,B={...b,p:null,A:null,w:w*(1+2*e),h:w*tx.h/tx.w*(1+2*e),f:o.gw,bl:o.gb||'n'};S(baked(tx,5.2,pv,'inkb',{e,A:[pv,.05,0,0]}),{...B,a:a*.85});S(baked(tx,3.4,pv,'inkb',{e,A:[pv,.05,0,0]}),{...B,a:a*.7})}S(tx,{...b,c:o.c||RED,a});return w}
/* ---- small printed labels / stickers ---- */
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)};
function tag(s,o={}){const f=o.f||'mo',sz=o.sz||34,id='tag'+s+JSON.stringify(o),q=2;if(TX[id])return TX[id];mc.font=`${sz*q}px "${FN[f]}"`;const ln=s.split('\n'),ws=ln.map(l=>mc.measureText(l).width),px=(o.px??18)*q,py=(o.py??10)*q,lh=sz*q*(o.lh||1.16),w=Math.max(...ws)+2*px,h=lh*ln.length+2*py,m=8*q;
 return stat(id,w+2*m,h+2*m,x=>{x.font=`${sz*q}px "${FN[f]}"`;x.textBaseline='middle';if(o.bg){x.fillStyle=o.bg;rr(x,m,m,w,h,(o.rd??6)*q);x.fill()}if(o.bd){x.lineWidth=(o.bw||3)*q;x.strokeStyle=o.bd;rr(x,m+x.lineWidth/2,m+x.lineWidth/2,w-x.lineWidth,h-x.lineWidth,(o.rd??6)*q);x.stroke()}ln.forEach((l,i)=>{const X=o.al=='l'?m+px:m+w/2-ws[i]/2,Y=m+py+lh*(i+.5)+(o.dy||0)*q;if(o.ol){x.lineJoin='round';x.lineWidth=o.ow*q*2;x.strokeStyle=o.ol;x.strokeText(l,X,Y)}x.fillStyle=o.c||INK;x.fillText(l,X,Y)})})}
const T_=(s,st,o)=>{const tx=tag(s,st);S(tx,{w:tx.w/2,...o})};
/* ---- him: a paper puppet. x,y = feet; s=1 -> 1350px tall ---- */
const PJ=[['pr_legs',540,1112,'lg'],['pr_arm',652,640,'ar'],['pr_head',548,386,'hd'],['pr_body',540,640,'_']];
function prince(o){const m=(o.fl?-1:1);const go=(sf,ex)=>grp({x:(o.x||0)+(ex.dx||0),y:(o.y||0)+(ex.dy||0),z:o.z,r:o.r,rx:o.rx,ry:o.ry,s:o.s,sx:m*(o.sx??1),sy:o.sy??1},()=>grp({x:-560,y:-1466},()=>{for(const[n,px,py,key]of PJ){if(o.cut&&o.cut.includes(n))continue;const b=PARTS[n+sf];grp({x:px,y:py,r:o[key]||0},()=>grp({x:-px,y:-py},()=>{S(n+sf,{x:b[0]+b[2]/2,y:b[1]+b[3]/2,w:b[2],a:o.a,...ex.o});if(!sf&&o.on&&o.on[n])o.on[n]()}))}}));
 if(o.sh!==0)go('_w',{dx:o.shx??12,dy:o.shy??20,o:{sh:{x:0,y:0,b:4.4,a:.34},so:1}});go('_w',{o:{f:o.wc,fa:o.wc?1:0}});go('',{o:{f:o.f,fa:o.fa}})}
/* ---- her eyes: p = closed amount 0..1, or [left,right]; side -1 | 0 | 1 ---- */
const EF=['eyes_open','eyes_p1','eyes_p2','eyes_p3','eyes_p4','eyes_shut'],efr=p=>EF[Math.round(cl(p)*5)],blink=(t,t0,d=.2)=>{const u=(t-t0)/d;return u<0||u>1?0:u<.35?u/.35:1-(u-.35)/.65};
function eyes(o){const p=Array.isArray(o.p)?o.p:[o.p||0,o.p||0],w=o.w,h=w*761/1900,sd=o.side||0,b={y:o.y||0,z:o.z,h,c:o.c,a:o.a,lod:o.lod};grp({x:o.x||0,y:0,r:0},()=>{const g={r:o.r,rx:o.rx,ry:o.ry,s:o.s,y:o.y||0,z:o.z};grp(g,()=>{b.y=0;b.z=0;if(o.sh)S('eyes_open',{...b,w,so:1,sh:o.sh});
 for(const[j,q]of[[0,p[0]],[1,p[1]]]){const sideOK=sd&&q<.1,n=sideOK?'eyes_side':efr(q);if(sideOK&&sd>0)S(n,{...b,x:0,w:w/2,ax:j?0:1,uv:j?[.5,0,-.5,1]:[1,0,-.5,1]});else S(n,{...b,x:0,w:w/2,ax:j?0:1,uv:j?[.5,0,.5,1]:[0,0,.5,1]})}})})}
/* ---- simple solid shapes ---- */
const line=(a,b,w,c,o={})=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(L<.01)return;Q('solid',{x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,w:L+w*.5,h:w,r:Math.atan2(dy,dx)/D2R,c,...o})};
const path=(p,w,c,o)=>{for(let i=1;i<p.length;i++)line(p[i-1],p[i],w,c,o)};
const rect=(x,y,w,h,c,o={})=>Q('solid',{x,y,w,h,c,...o});
const disc=()=>stat('disc',256,256,x=>{x.fillStyle='#fff';x.beginPath();x.arc(128,128,124,0,TAU);x.fill()});
const dot=(x,y,r,c,o={})=>S(disc(),{x,y,w:r*2*256/248,f:c,...o});
const ring=()=>stat('ring',512,512,x=>{x.strokeStyle='#fff';x.lineWidth=26;x.beginPath();x.arc(256,256,238,0,TAU);x.stroke()});
const heartP=(x,s)=>{x.beginPath();x.moveTo(0,.92*s);x.bezierCurveTo(-.35*s,.55*s,-1.02*s,.18*s,-1.02*s,-.36*s);x.bezierCurveTo(-1.02*s,-.78*s,-.72*s,-.98*s,-.46*s,-.98*s);x.bezierCurveTo(-.22*s,-.98*s,-.06*s,-.84*s,0,-.64*s);x.bezierCurveTo(.06*s,-.84*s,.22*s,-.98*s,.46*s,-.98*s);x.bezierCurveTo(.72*s,-.98*s,1.02*s,-.78*s,1.02*s,-.36*s);x.bezierCurveTo(1.02*s,.18*s,.35*s,.55*s,0,.92*s);x.closePath()};
const heart=()=>stat('heart',620,620,x=>{x.translate(310,316);x.lineJoin='round';heartP(x,235);x.fillStyle=x.strokeStyle='#fff';x.lineWidth=36;x.stroke();x.fill();heartP(x,235);const g=x.createRadialGradient(-80,-120,20,0,0,300);g.addColorStop(0,'#FF4B5E');g.addColorStop(.55,'#DE1230');g.addColorStop(1,'#8E0820');x.fillStyle=g;x.fill();x.save();x.clip();x.fillStyle='rgba(70,0,16,.6)';for(let a=-320;a<320;a+=15)for(let b=-320;b<320;b+=15){const X=(a+b)*.707,Y=(a-b)*.707,v=cl((X*.55+Y*.8+20)/300);if(v>0){x.beginPath();x.arc(X,Y,v*8.2,0,TAU);x.fill()}}
 x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=20;x.lineCap='round';x.beginPath();x.arc(-112,-108,72,Math.PI*1.02,Math.PI*1.45);x.stroke();x.beginPath();x.arc(-112,-108,72,Math.PI*1.58,Math.PI*1.62);x.stroke();x.restore()});
const star=(n=12,r=.62,c='#fff')=>stat(`star${n}${r}${c}`,512,512,x=>{x.translate(256,256);x.fillStyle=c;x.lineJoin='round';x.beginPath();for(let i=0;i<n*2;i++){const R=i&1?250*r:250,a=i*Math.PI/n;x.lineTo(Math.cos(a)*R,Math.sin(a)*R)}x.closePath();x.fill()});
const paper=(a=.55)=>full('sprite',{});
const pap=(a=.5,o={})=>{const s=VP,st=ST;ST=[I4()];cam();S('paper',{x:VW/2,y:VH/2,w:VW+4,h:VH+4,bl:'m',a,...o});VP=s;ST=st};
const credit=(t,c=CREAM,bg=INK)=>hud(()=>{T_('HASEENA • SHASHXNK',{f:'mo',sz:22,c,bg,rd:4,px:12,py:6},{x:206,y:166});for(let i=0;i<9;i++)rect(360+i*9,166,5,5+22*env('voice',t-.02*i)*(.5+.5*rnd(i)),bg)});
const flash=(t,t0,d=.16,c=[1,1,1])=>{if(t>=t0&&t<t0+d)FX.fl=[...c,(1-(t-t0)/d)**1.6*.85]};
const shake=(t,t0,a=16,d=.3)=>{const u=(t-t0)/d;return u<0||u>1?[0,0]:[Math.sin(u*38)*a*(1-u)**2,Math.cos(u*31)*a*(1-u)**2]};

/* ---- thread, flowers, sparkles, ornament ---- */
const curve=(a,b,sag,t,n=26,am=0,fr=9)=>{const p=[],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;for(let i=0;i<=n;i++){const f=i/n,e=Math.sin(f*Math.PI),w=Math.sin(f*Math.PI*3-t*fr)*am*e;p.push([a[0]+dx*f+nx*w,a[1]+dy*f+ny*w+sag*4*f*(1-f)])}return p};
const thread=(a,b,sag,t,o={})=>{const p=curve(a,b,sag,t,o.n||26,o.am||0,o.fr);path(p.map(q=>[q[0]+8,q[1]+16]),o.w||9,'#000',{a:.22});path(p,(o.w||9)+5,o.e||'#5A0014');path(p,o.w||9,o.c||RED)};
const glint=()=>stat('glint',400,400,x=>{x.translate(200,200);const g=x.createRadialGradient(0,0,0,0,0,200);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.12,'rgba(255,255,255,.45)');g.addColorStop(.5,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-200,-200,400,400);x.fillStyle='#fff';x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,R=i&1?11:190;x.lineTo(Math.cos(a)*R,Math.sin(a)*R)}x.fill()});
const flower=(c1,c2,n=8)=>stat('fl'+c1+n,320,320,x=>{x.translate(160,160);x.lineJoin='round';const pet=(R,w)=>{for(let i=0;i<n;i++){x.save();x.rotate(i*TAU/n);x.beginPath();x.ellipse(R*.56,0,R*.44,w,0,0,TAU);x.restore();x.closePath()}};const P=(R,w,f,s,lw)=>{for(let i=0;i<n;i++){x.save();x.rotate(i*TAU/n);x.beginPath();x.ellipse(R*.56,0,R*.46,w,0,0,TAU);if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}if(f){x.fillStyle=f;x.fill()}x.restore()}};P(126,40,'#fff','#fff',26);P(126,40,c1,INK,5);P(126,40,c1);x.strokeStyle=c2;x.lineWidth=5;for(let i=0;i<n;i++){x.save();x.rotate(i*TAU/n);x.beginPath();x.moveTo(34,0);x.lineTo(96,0);x.stroke();x.restore()}x.rotate(.35);P(72,24,c2);x.fillStyle='#FFD84A';x.beginPath();x.arc(0,0,26,0,TAU);x.fill();x.fillStyle=INK;for(let i=0;i<7;i++){x.beginPath();x.arc(Math.cos(i*.9)*14,Math.sin(i*.9)*14,3,0,TAU);x.fill()}});
const mandala=(c='#F5C043')=>stat('mand'+c,1500,1500,x=>{x.translate(750,750);x.fillStyle=x.strokeStyle=c;const petals=(n,r0,r1,w,fill,ph=0)=>{for(let i=0;i<n;i++){x.save();x.rotate((i+ph)*TAU/n);x.beginPath();x.moveTo(r0,0);x.bezierCurveTo(lp(r0,r1,.3),-w,lp(r0,r1,.75),-w*.9,r1,0);x.bezierCurveTo(lp(r0,r1,.75),w*.9,lp(r0,r1,.3),w,r0,0);fill?x.fill():x.stroke();x.restore()}},dots=(n,r,s,ph=0)=>{for(let i=0;i<n;i++){const a=(i+ph)*TAU/n;x.beginPath();x.arc(Math.cos(a)*r,Math.sin(a)*r,s,0,TAU);x.fill()}},circ=(r,w)=>{x.lineWidth=w;x.beginPath();x.arc(0,0,r,0,TAU);x.stroke()};
 circ(470,10);circ(446,4);x.lineWidth=6;petals(24,480,620,44,0);petals(24,500,590,20,1);dots(24,640,9,.5);x.lineWidth=5;petals(48,560,690,17,1,.5);circ(700,4);dots(72,716,5);dots(48,458,3.5);petals(24,360,440,18,1,.5);circ(350,5)});

const puff=i=>stat('puff'+i,360,360,x=>{x.filter='blur(14px)';for(let j=0;j<16;j++){const a=rnd(i*31+j)*TAU,r=rnd(i*17+j*3)*95,s=40+rnd(i*7+j*5)*48;x.fillStyle=`rgba(255,255,255,${.25+.25*rnd(j+i)})`;x.beginPath();x.arc(180+Math.cos(a)*r,180+Math.sin(a)*r,s,0,TAU);x.fill()}});
const hole=()=>S(stat('hhole',300,300,x=>{x.translate(150,152);heartP(x,118);x.fillStyle='#3A0018';x.fill();x.save();x.clip();x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=44;x.translate(-8,-14);heartP(x,118);x.stroke();x.restore();x.lineWidth=7;x.strokeStyle='#FFE9C9';heartP(x,118);x.stroke()}),{x:522,y:456,w:150,r:-6});
const cumL=P=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return L};
const cutP=(P,f)=>{const L=cumL(P),T=L[L.length-1]*cl(f),o=[P[0]];for(let i=1;i<P.length;i++){if(L[i]<=T)o.push(P[i]);else{const u=(T-L[i-1])/(L[i]-L[i-1]||1);o.push([lp(P[i-1][0],P[i][0],u),lp(P[i-1][1],P[i][1],u)]);break}}return o};
