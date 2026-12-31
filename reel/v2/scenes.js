// HASEENA reel: 12 scenes. All times are clip seconds (0 = 0:15 of the song), measured from the singing.
'use strict';
const kf=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const[a,p]=K[i-1],[b,q,e]=K[i],u=(e||E.io)(k(t,a,b));return p.map((v,j)=>lp(v,q[j],u))}return K[K.length-1][1]};
const rays=(c1,c2,o={})=>full('rays',{c:c1,f:c2,A:[o.x??.5,o.y??.45,H/W,o.n||13],B:[o.tw||0,o.d||24,o.h??1,0],t:o.t||0});
const ex=(c=INK,n=6,x=9,y=12)=>({c,n,x,y}), ss={x:12,y:34,b:4.8,a:.38};
const TINT=['#FF5FA2','#5B8CFF','#3DDC97','#FF7A3D','#FFE14D','#B983FF','#FFF6E6','#4FD8EB'];

/* 1 ---- JANA TERI AANKHEIN, AANKHEIN: he knocks on her eyes; they open; now eyes are everywhere */
function s1(t){
 const op=1.56,two=3.04,z2=E.io(k(t,two-.08,two+.46)),zo=E.ix(k(t,3.80,4.15)),pu=t>op?Math.exp(-(t-op)*7)*.20:0,[qx,qy]=shake(t,op,26,.4);const tf=fq(t);let kn=0;for(const b of[.07,.579,1.087])if(t>=b)kn+=Math.exp(-(t-b)*15);
 rays(t<op||t>op+.1?MARI:'#FFF6E6',t<op?'#FF9408':'#FF6B1A',{y:.38,t:t*.22,n:13});pap(.8);
 cam({x:540+qx+lp(0,-60,zo),y:lp(960,820,z2)+qy-kn*7,zoom:lp(lp(1,1.045,k(t,0,op))+pu,.34,z2)*lp(1,3.1,zo),r:lp(kn*-.5,-7,z2)+zo*14,rx:lp(0,5,z2)});
 const EY=704;
 if(t>two-.12)for(let r=-5;r<=5;r++)for(let c=-2;c<=2;c++){if(!r&&!c)continue;const X=540+c*1250+(r&1?625:0),Y=EY+r*545;if(Math.abs(X-540)>2300)continue;const d=Math.hypot((X-540)/1250,(Y-EY)/545),u=k(t,two-.06+d*.03,two+.16+d*.03);if(u<=0)continue;const i=(r+5)*5+c+2,lk=tf>3.74+d*.01;
  eyes({x:X,y:Y,w:1180,s:E.back(u,1.5),r:lp(rnd(i)*40-20,rnd(i+9)*5-2.5,E.o(u)),c:TINT[(i*3+r*2+40)%8],sh:{x:16,y:30,b:4.5,a:.4},side:lk?(X<540?1:-1):0,p:Math.max(1-E.o(k(tf,two+.06+d*.03,two+.2+d*.03)),blink(tf,3.50+d*.02,.2))})}
 const look=tf>2.06&&tf<2.96||tf>3.9?-1:0;
 eyes({x:540,y:EY,w:1180,r:-1.5+wob(1,t,.25),s:1+pu*.3+kn*.012,sh:{x:14,y:34,b:4.6,a:.42},side:look,p:tf<op?1:Math.max(1-E.o(k(tf,op,op+.075)),blink(tf,2.58,.2),blink(tf,3.5,.2))});
 // burst lines when the eyes open
 if(on(t,op,op+.34))for(let i=0;i<22;i++){const a=i/22*TAU+.1,u=E.o(k(t,op,op+.34)),R=lp(430,1250,u);rect(540+Math.cos(a)*R,EY+Math.sin(a)*R*1.2,lp(190,20,u),16*(1-u)+3,i&1?INK:'#fff',{r:Math.atan2(Math.sin(a)*1.2,Math.cos(a))/D2R})}
 // him: bounces from eye to eye, hits a lid on every beat, then lands on the word
 const G=1478,TOPW=1288,hx=[-140,190,770,190,400],bt=beat(t),bi=cl(Math.floor(bt),0,3);let u=(bph(t)+.5)%1,h=4*u*(1-u),fx=lp(hx[bi],hx[bi+1],cl(bt-bi)),fy=G-372*h,fl=hx[bi+1]<hx[bi],rr_=(bph(t)-.5)*10*(fl?-1:1),ar=lp(24,-46,h),sq=u<.09?1-u/.09:u>.93?(u-.93)/.07:0;
 if(t>=op){const v=t-op,l=.34;fl=false;fx=lp(400,268,E.o(v/.5));fy=v<l?lp(1110,TOPW,E.i(v/l))-Math.sin(v/l*Math.PI)*60:TOPW;rr_=v<l?-24*Math.sin(v/l*Math.PI*.9):-14*Math.exp(-(v-l)*9)*Math.cos((v-l)*30);ar=v<.6?-42+wob(3,t,10):lp(-42,-16,E.back(k(v,.6,.9)))+Math.sin(q12(t)*9)*4;sq=v>l?Math.exp(-(v-l)*14):0}
 if(t<=two+.1)prince({x:fx,y:fy,s:.30,r:rr_,fl,ar,hd:t<op?-16*h:lp(-22,-10,k(t,op,op+.5))+wob(5,t,1.2),lg:t<op?(h>.5?10:-4):0,sx:1+sq*.10,sy:1-sq*.14});
 else prince({x:540,y:EY+330,s:lp(.42,.62,z2),ar:-20+wob(4,t,3),hd:wob(8,t,3),fl:Math.floor((t-two)*5.4)%2==1,r:wob(2,t,1.4)});
 if(t<op+.02)[.07,.579,1.087].forEach((b,i)=>{const u=k(t,b,b+.38);if(u>0&&u<1)T_('खट!',{f:'dv',sz:104,c:RED,ol:'#fff',ow:8,px:30,py:20},{x:[430,890,410][i],y:[912,932,902][i],s:E.back(u*3,3)*(1-E.i(k(u,.7,1))),r:[-12,14,10][i]})});
 // type
 const out=k(t,two-.10,two+.12),ty={a:1-out,ss};
 if(out<1){word('JANA',{...ty,x:312,y:352,sz:236,ex:ex(),an:mix2(AN.slam(t,.46-.09,.028),i=>({y:-out*500,r:wob(i,t,.7)}))});word('TERI',{...ty,x:766,y:352,sz:236,ex:ex(),an:mix2(AN.slam(t,1.04-.09,.03),i=>({y:-out*500,r:wob(i+7,t,.7)}))});
  word('AANKHEIN',{...ty,x:540,y:1428,sz:262,sy:1.22,c:PINK,ex:ex(INK,7,10,13),an:mix2(AN.slam(t,1.61-.07,.045,.15),i=>({y:out*700,s:1+.05*pulse(t-.02*i,9),r:wob(i+20,t,.8)}))})}
 if(t>two){const e=E.ox(k(t,two-.02,two+.2)),bx=E.ix(k(t,3.92,4.12));hud(()=>{grp({x:540+bx*1400,y:1240,r:-7,s:1},()=>{rect(0,10,1500*e,300,'#000',{a:.28});rect(0,-8,1500*e,292,INK);rect(0,-150,1500*e,10,PINK);rect(0,134,1500*e,10,PINK);script('aankhein',{x:6,y:-6,sz:318,p:k(t,3.05,3.86),c:'#FF4C97',gw:'#FF1E78',ex:{c:'#5A0A2E',x:5,y:8,n:3}})})})}
 flash(t,op,.15,[1,.98,.9]);FX.ca=pu*.05+zo*.02;if(t>.3&&t<two)credit(t)}

/* 2 ---- HAAN KARTI HAIN KUCH BAATEIN: her two eyes gossip, he listens */
const bub=(id,w,h,tx,ty,c)=>stat('bub'+id,w,h,x=>{const m=16;x.lineJoin='round';x.lineWidth=14;x.strokeStyle=INK;x.fillStyle=c;const B=ty>h/2?[m,m,w-2*m,h*.76-m]:[m,h*.24,w-2*m,h*.76-m],cx=B[0]+B[2]/2,bx=cl(tx,B[0]+90,B[0]+B[2]-90);const sh=()=>{x.beginPath();x.roundRect(...B,70)};sh();x.stroke();x.beginPath();const ey=ty>h/2?B[1]+B[3]-6:B[1]+6;x.moveTo(bx-46,ey);x.lineTo(tx,ty);x.lineTo(bx+46,ey);x.stroke();sh();x.fill();x.beginPath();x.moveTo(bx-46,ey);x.lineTo(tx,ty);x.lineTo(bx+46,ey);x.fill()});
function s2(t){
 full('grid',{c:'#2257FF',B:[...hex('#0A2DB8'),0],f:'#FFFFFF',fa:.20,A:[8,8*H/W,.014,0],t:t*.5});pap(.6);
 const C=kf(t,[[4.14,[-560,1090,1.9,-16]],[4.36,[120,790,1.0,-3],E.ox],[4.54,[150,795,1.03,-2],E.s],[4.72,[925,790,1.0,3]],[5.26,[905,800,1.05,2],E.s],[5.46,[130,1200,1.0,-4]],[5.58,[150,1200,1.02,-4],E.s],[5.80,[540,1262,.545,0]],[7.9,[540,1246,.565,0],E.s],[8.2,[540,1900,1.6,0],E.ix]]);
 const[qx,qy]=shake(t,5.66,18,.3);cam({x:C[0]+qx,y:C[1]+qy,zoom:C[2],r:C[3],ry:t<5.8?(C[0]-540)*.018:Math.sin(t*1.3)*4});
 const tf=fq(t),v=env('voice',tf),talk=cl(.85-v*1.15),L=on(tf,4.28,4.56)||on(tf,5.33,5.64),R=on(tf,4.58,5.32),both=tf>=5.64&&tf<6.6||tf>7.0&&tf<7.95;
 const pl=L||both&&(Math.floor(tf*7)&1)==0?talk:blink(tf,6.72,.2),pr=R||both&&(Math.floor(tf*7)&1)==1?talk:blink(tf,6.72,.2),sd=tf>6.55&&tf<6.98?(tf<6.8?-1:1):0;
 eyes({x:540,y:900,w:2000,p:[pl,pr],side:sd,sh:{x:20,y:46,b:5,a:.45},r:Math.sin(t*2.2)*.6});
 const B=(id,w,h,tx,ty,c,x,y,t0,wd,o)=>{const u=k(t,t0-.10,t0+.14);if(u<=0)return;const s=E.back(u,2.1);grp({x:x+(tx-w/2),y:y+(ty-h/2),s,r:lp(o.r0||20,o.r||0,E.o(u))+wob(w,t,.5)},()=>grp({x:-(tx-w/2),y:-(ty-h/2)},()=>{S(bub(id,w,h,tx,ty,c),{sh:{x:12,y:26,b:5,a:.35}});wd(o.ty)}))};
 B('a',720,470,250,460,CREAM,40,470,4.31,()=>word('HAAN',{x:0,y:-56,sz:300,c:INK,an:i=>({r:wob(i,t,1.4)})}),{r:-4,r0:-30});
 B('b',800,560,560,548,'#FF7DB4',985,430,4.60,()=>{word('KARTI',{x:0,y:-150,sz:190,c:INK,an:i=>({r:wob(i+9,t,1.4)})});word('HAIN',{x:0,y:32,sz:190,c:INK,an:AN.slam(t,5.08-.08,.03)})},{r:3,r0:30});
 B('c',690,460,230,12,'#FFE14D',70,1420,5.36,()=>word('KUCH',{x:0,y:58,sz:286,c:INK,an:i=>({r:wob(i+19,t,1.4)})}),{r:-5,r0:-30});
 const T1=5.66;hud(()=>{const o=E.ix(k(t,8.0,8.2));
  // him, listening left and right like a tennis match
  const turn=[[4.1,1],[4.6,0],[5.36,1],[5.66,0],[6.1,1],[6.6,0],[7.0,1],[7.45,0]].filter(a=>a[0]<=t).pop()||[4.1,1],j=Math.exp(-(t-turn[0])*10),pk=E.ox(k(t,4.2,4.5));
  prince({x:800,y:2560+(1-pk)*700+o*300-j*26,s:.80,fl:!!turn[1],hd:j*8+wob(3,t,.8),ar:-30+wob(4,t,2),sy:1+j*.03});
  if(t>T1-.1){word('BAATEIN',{x:540,y:1356+o*500,sz:304,ls:.012,c:t>7.02?'#7FA6FF':CREAM,ex:ex(INK,7,10,13),ss,an:mix2(AN.slam(t,T1-.07,i_=>0,.15),i=>{const w=env('voice',t-.035*i);return{y:-w*46*(t<6.7||t>7?1:0),r:wob(i,t,.8)+(i&1?1:-1)*w*4}})})}
  // the echo comes in as a voice note
  const n=E.back(k(t,6.62,6.86),1.6);if(n>0)grp({x:390,y:1590+o*400,s:n},()=>{S(stat('vn',1360,300,x=>{x.fillStyle='#fff';rr(x,10,10,1340,280,140);x.fill();x.fillStyle=PINK;x.beginPath();x.arc(150,150,104,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(118,92);x.lineTo(212,150);x.lineTo(118,208);x.fill()}),{w:680,sh:{x:8,y:20,b:5,a:.4}});const N=30;for(let i=0;i<N;i++){const f=i/N,tt=lp(7.0,7.95,f),hh=10+86*env('voice',tt),done=t>tt;rect(-228+i*17.6,0,10,hh,done?PINK:'#B9BFD0')}})
  if(t>7.0)script('baatein',{x:548,y:1348+o*500,sz:350,r:-8,p:k(t,7.02,7.72),c:'#FF3D8E',gw:'#FF0F6E',ex:{c:'#3A0420',x:6,y:9,n:3}})});
 FX.ca=.004;flash(t,T1-.03,.1)}

/* 3 ---- AA PADH LOON INKO, MAIN BHI, MAIN BHI: an eye test he badly wants to pass */
const ROWS=[['AA',640,520,.02,[8.38]],['PADH LOON',232,962,0,[8.65,8.97]],['INKO',176,1196,.42,[9.36]],['MAIN BHI',106,1378,.2,[9.69,10.13]],['MAIN BHI',62,1506,.2,[11.21,11.72]]];
const chart=()=>stat('chart',1560,2850,x=>{x.scale(1.5,1.5);x.fillStyle='#FFFBF0';rr(x,0,0,1040,1900,18);x.fill();x.strokeStyle=INK;x.lineWidth=5;rr(x,16,16,1008,1868,10);x.stroke();x.fillStyle='#19A974';x.fillRect(70,984,900,14);x.fillStyle=RED;x.fillRect(70,1346,900,10);x.fillStyle=INK;x.font='700 22px "Space Mono"';[[400,'20/200'],[962,'20/100'],[1096,'20/50'],[1278,'20/30'],[1406,'20/20']].forEach(([y,s],i)=>{x.fillText(s,40,y+(i?64:140));x.fillText(String(i+1),978,y+(i?64:140))});x.font='34px "Khand"';x.textAlign='center';x.fillText('आँखों की जाँच',520,66);x.font='26px Anton';x.fillText('H A S E E N A   H A S E E N A   H A S E E N A',520,1530);x.font='15px Anton';x.fillText('T U  H I  T U  T U  H I  T U  T U  H I  T U  T U  H I  T U',520,1590);x.font='9px Anton';x.fillText('ITNA PAAS AAKE PADH RAHE HO? REPOST KARO',520,1630)});
const s4in=t=>k(t,11.88,12.08);
function s3(t){
 const C=kf(t,[[8.2,[540,240,.72]],[8.42,[540,760,.97],E.ox],[8.62,[540,770,.99],E.s],[8.86,[540,1090,1.0]],[9.26,[540,1100,1.03],E.s],[9.46,[540,1318,1.42]],[9.60,[540,1320,1.44],E.s],[9.82,[540,1444,1.84]],[10.62,[540,1440,1.92],E.s],[11.12,[540,1560,2.52]],[11.86,[540,1558,2.62],E.s],[12.1,[540,1558,5.0],E.i]]);
 full('solid',{c:'#8FE3C6'});cam({x:C[0],y:C[1],zoom:C[2],r:Math.sin(t*2)*.7,ry:Math.sin(t*1.6)*4,rx:lp(-10,0,E.ox(k(t,8.2,8.6)))});
 Q('grid',{x:540,y:1000,z:-260,w:4200,h:6000,c:'#BDF5E1',B:[...hex('#6ED3B2'),0],f:'#FFFFFF',fa:.75,A:[30,43,.02,0]});
 S(chart(),{x:540,y:1082,w:1040,sh:{x:26,y:60,b:5.4,a:.42}});
 ROWS.forEach((R,ri)=>{const ls=[];R[0].split(' ').forEach((w,j)=>{[...w].forEach((c,q)=>ls.push([R[4][j]+q*.022,j]));ls.push(null)});
  word(R[0],{x:540,y:R[2]+(ri?0:0),sz:R[1],ls:R[3],an:i=>{const[o_,j]=ls[i],o=o_-.07,u=k(t,o,o+.13),v=k(fq(t),o-.30,o);if(u<=0)return{ch:'E',r:90*Math.floor(rnd(i*3+ri*7)*4+v*v*9),a:.36,lod:Math.log2(Math.max(1.3,R[1]*C[2]*.042)),c:INK};const nx=R[4][j+1]??(ROWS[ri+1]?ROWS[ri+1][4][0]:99);return{r:(1-E.back(u,1.8))*-90,s:lp(.75,1,E.back(u,2.2))*(1+.03*pulse(t)),lod:(1-u)*3,c:t<nx-.05?RED:INK}}})});
 pap(.45);
 // trial lens slides in for the last row
 const li=E.back(k(t,10.62,10.98),1.1),q=E.i(s4in(t)),LX=lp(1900,540,li),LY=lp(1100,800,li),RR=lp(486,1330,q);
 hud(()=>{if(li>0)S(stat('lmask',1200,1200,x=>{x.fillStyle='rgba(6,40,32,.55)';x.fillRect(0,0,1200,1200);x.globalCompositeOperation='destination-out';x.beginPath();x.arc(600,600,150,0,TAU);x.fill()}),{x:LX,y:LY,w:1200*RR/150,a:cl(li*1.5)*(1-q)});
  const hop=[9.69,10.13,11.21,11.72].reduce((a,b)=>{const u=(t-b+.10)/.36;return u>0&&u<1?4*u*(1-u):a},0),inn=E.ox(k(t,8.3,8.6)),
  spoon=()=>{S(stat('spoon',200,420,x=>{x.fillStyle=x.strokeStyle='#fff';x.lineCap='round';x.lineWidth=58;x.beginPath();x.moveTo(92,100);x.lineTo(80,330);x.stroke();x.beginPath();x.arc(96,84,76,0,TAU);x.fill();x.strokeStyle=INK;x.lineWidth=34;x.beginPath();x.moveTo(92,100);x.lineTo(80,330);x.stroke();x.fillStyle=INK;x.beginPath();x.arc(96,84,64,0,TAU);x.fill();x.strokeStyle='#6b6570';x.lineWidth=8;x.beginPath();x.arc(96,84,44,3.6,4.8);x.stroke()}),{x:618,y:352,w:150})};
  prince({x:lp(1500,790,inn),y:1862-hop*92,s:.52,fl:true,ar:-46-hop*30+Math.sin(q12(t)*8)*4,hd:-6+hop*10+wob(2,t,1.2),lg:hop*12,r:hop*-5,sy:1+hop*.03,a:1-q,on:{pr_head:spoon}});
  if(li>0){const hx=LX+Math.cos(.86)*RR,hy=LY+Math.sin(.86)*RR;if(q<.6){line([hx,hy],[hx+230,hy+268],86,'#fff');line([hx,hy],[hx+230,hy+268],62,INK);line([hx+70,hy+82],[hx+230,hy+268],40,RED)}
   if(t>=11.88){const im=rt('s4',W,H,()=>s4(t),[0,0,0,1]);S(im,{x:LX,y:lp(LY,960,q),w:2*RR,h:2*RR,uv:[(540-RR)/W,(960-RR)/H,2*RR/W,2*RR/H],p:'circ',A:[.004,0,0,0],a:cl(k(t,11.86,11.94))})}
   else S(stat('glass',512,512,x=>{const g=x.createRadialGradient(256,256,120,256,256,256);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.85,'rgba(120,230,255,.10)');g.addColorStop(1,'rgba(0,80,110,.35)');x.fillStyle=g;x.beginPath();x.arc(256,256,254,0,TAU);x.fill();x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=13;x.lineCap='round';x.beginPath();x.arc(256,256,212,3.5,4.3);x.stroke();x.beginPath();x.arc(256,256,212,4.42,4.5);x.stroke()}),{x:LX,y:LY,w:RR*2});
   S(ring(),{x:LX,y:lp(LY,960,q),w:RR*2.2,f:'#fff'});S(ring(),{x:LX,y:lp(LY,960,q),w:RR*2.15,f:INK})}});
 FX.ca=.003+q*.02}

/* 4 ---- LE DOOBENGI YEH MUJHKO: the iris is a whirlpool */
function s4(t){
 const z=lp(.93,1.0,E.o(k(t,11.88,12.45)))*(1+.13*k(t,12.3,13.5))*Math.exp(3.4*E.i(k(t,13.50,13.80))),K0=1.38,su=E.i(k(t,13.48,13.77));full('solid',{c:INK});
 cam({x:Math.sin(t*2.1)*10*(1-su),y:lp(60,0,su),zoom:z,r:Math.sin(t*1.7)*2.5+su*40});
 Q('whirl',{x:0,y:0,w:880,h:880,A:[lp(.9,2.4,k(t,11.7,13.6)),.17+.02*pulse(t)+su*.2,0,0],t:t*1.5});
 S('eye_hole',{x:-4*K0,y:58*K0,w:1552*K0});
 // light in the eye
 S(stat('hw',300,300,x=>{x.translate(150,152);heartP(x,128);x.fillStyle='#fff';x.fill()}),{x:-92,y:-168,w:150,r:-14,s:1+.08*pulse(t,7),a:.96});dot(118,150,19,'#fff',{a:.8});
 // him, spinning down the drain
 const fu=k(t,11.95,13.70);if(fu>0&&fu<1){const R=lp(690,0,fu**.85),a=-1.1+fu*fu*13+fu*2.2,s=lp(.52,.03,fu**.8);S('fall',{x:Math.cos(a)*R,y:Math.sin(a)*R*.94,w:1231*s,r:a/D2R*.8+t*120,sh:{x:10,y:22,b:4.6,a:.35}});for(let i=0;i<9;i++){const b=a-.16*i-.2,q=R+26*Math.sin(i*2.2+t*5);dot(Math.cos(b)*q,Math.sin(b)*q*.94,(13-i)*(.5+s),'#EFFFFF',{a:.85-.08*i})}}
 const suck=i=>({R:lp(1,.02,E.i(k(t,13.50+i*.006,13.74+i*.003))),th:E.i(k(t,13.48,13.77))*2.6,s:lp(1,.1,su)});
 const A=(s,arc,on_,sz,i0,c,th)=>{const ls=[];let q=0;s.split(' ').forEach((w,j)=>{[...w].forEach((_,m)=>ls.push(on_[j]+m*(j&&on_[j]>13?.016:.03)));ls.push(0)});word(s,{arc,sz,th,c,ex:ex(INK,6,7,11),ss,an:i=>{const u=k(t,ls[i]-.09,ls[i]+.10);if(u<=0)return null;const e=E.ox(u),z=suck(i+i0);return{...z,y:-(1-e)*260+Math.sin(t*6+i*.9)*7,s:z.s*lp(1.8,1,e),lod:(1-e)*3.5,a:cl(u*5),r:wob(i+i0,t,1)}}})};
 A('LE DOOBENGI',556,[12.03,12.27],196,0,CREAM,0);A('YEH MUJHKO',-556,[12.91,13.25],196,11,'#FFE14D',0);
 if(t>13.66)FX.fl=[.03,.02,.03,E.s(k(t,13.66,13.79))];FX.ca=.004+su*.03;FX.vig=.55}

/* 5 ---- AISI MRIGA NAYNI: deer-eyed */
const ANT=[[[0,0],[40,-60],[104,-112],[168,-178],[190,-262],[168,-338],[120,-392]],[[40,-60],[62,-120],[54,-186],[36,-226]],[[104,-112],[186,-124],[250,-176],[270,-236]],[[190,-262],[250,-300],[276,-356],[268,-404]],[[168,-178],[128,-236],[118,-286]]],ANS=[0,.18,.32,.52,.46];
const cr=(P,u)=>{const n=P.length-1,x=cl(u)*n,i=Math.min(n-1,Math.floor(x)),f=x-i,g=j=>P[cl(j,0,n)],a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);return[0,1].map(q=>.5*((2*b[q])+(-a[q]+c[q])*f+(2*a[q]-5*b[q]+4*c[q]-d[q])*f*f+(-a[q]+3*b[q]-3*c[q]+d[q])*f*f*f))};
function antlers(g){return dyn('ant',900,520,Math.round(g*200),x=>{for(const[ex_,c]of[[24,'#FFFFFF'],[9,'#3A2200'],[0,'#F5C043'],[-1,'#FFE9A8']])for(const m of[-1,1])ANT.forEach((P,b)=>{const u=cl((g-ANS[b])/(b?.42:.8));if(u<=0)return;const w0=b?17:26,N=40;x.fillStyle=c;for(let i=0;i<=N*u;i++){const f=i/N,[X,Y]=cr(P,f);let w=(lp(w0,5,f)+ex_)/2*(b?1:1);if(ex_<0){w=lp(w0,5,f)*.16}x.beginPath();x.arc(450+m*(70+X)-(ex_<0?4:0),500+Y-(ex_<0?2:0),Math.max(.5,w),0,TAU);x.fill()}})})}
function s5(t){
 const ent=E.ox(k(t,13.78,14.35)),out=E.ix(k(t,16.36,16.62)),op=15.27,pn=t>op?Math.exp(-(t-op)*6)*.09:0,PT=452,PS=.74,AS=.91,tb=TF;
 full('rays',{c:'#0E7A55',f:'#0A5F43',A:[.5,.42,H/W,16],B:[0,24,.8,0],t:t*.18});pap(.6);
 // starts inside her bindi, pulls back to the whole portrait
 const bx=540+(694.7-690)*PS,by=PT+654.1*PS,zz=Math.exp(Math.log(300)*(1-k(t,13.80,14.34))**2.5),z0=Math.min(zz,70);cam({x:lp(540,bx,cl((z0-1)/1.6)),y:lp(960,by,cl((z0-1)/1.6))-out*1900,zoom:z0*(1+.05*k(t,14.4,16.4)+pn),r:lp(-25,0,ent)+Math.sin(t*1.5)*.5,ry:Math.sin(t*1.9)*3});
 S(mandala(),{x:540,y:830,z:-120,w:1330,r:t*14,a:.95});S(mandala(),{x:540,y:830,z:-60,w:880,r:-t*20,a:.8});
 const g=E.o(k(t,14.90,15.36));if(g>0)S(antlers(g),{x:540,y:PT+58,ay:500/520,w:900*AS,r:wob(3,t,.3),sh:{x:10,y:22,b:4.4,a:.35}});
 const cl_=tb<op-.001?1:tb<op+.03?.75:tb<op+.063?.5:Math.max(blink(tb,15.84,.20),blink(tb,16.10,.20));S(cl_>.86?'port_shut':cl_>.6?'port_p3':cl_>.3?'port_p2':'port_open',{x:540,y:PT,ay:0,w:1380*PS,sh:{x:16,y:36,b:5,a:.42}});
 if(zz>6)hud(()=>dot(540,960,zz*5.8,'#0A0608',{a:k(zz,5,14)}));
 // flowers bloom on the antlers
 [[-338,-404,0],[338,-404,1],[-120,-226,2],[120,-226,0],[-204,-396,1],[204,-396,2],[-342,-236,1],[342,-236,0],[0,-30,2],[-90,-44,0],[90,-44,1]].forEach(([X,Y,c],i)=>{const u=k(t,15.10+i*.028,15.34+i*.028);if(u>0)S(flower(['#FF2E88','#FF8A00','#FFF6E6'][c],['#B0005A','#D94E00','#FF9FC6'][c],c==1?12:8),{x:540+X*AS,y:PT+58+Y*AS,w:c==1?92:104,s:E.back(u,2.6)*(1+.05*pulse(t-.02*i)),r:t*20*(i&1?1:-1)+i*40,sh:{x:6,y:12,b:4,a:.35}})});
 if(t>op)for(const[X,i]of[[562,0],[827,1]]){const u=k(t,op+i*.05,op+.42+i*.05);if(u>0&&u<1)S(glint(),{x:540+(X-690)*PS+8,y:PT+712*PS,w:470,s:Math.sin(u*Math.PI),r:u*70,bl:'s'})}
 // the stone sill with the words
 const sil=()=>stat('sill',2200,1400,x=>{x.fillStyle='#07392A';x.fillRect(0,0,2200,1400);x.fillStyle='#F5C043';x.fillRect(0,0,2200,16);x.fillRect(0,30,2200,6);x.fillRect(0,500,2200,6);x.strokeStyle='#F5C043';x.lineWidth=5;for(let i=0;i<34;i++){x.save();x.translate(i*66+20,590);x.beginPath();x.moveTo(0,-50);x.bezierCurveTo(30,-20,30,20,0,50);x.bezierCurveTo(-30,20,-30,-20,0,-50);x.stroke();x.beginPath();x.arc(0,0,8,0,TAU);x.fill();x.beginPath();x.arc(33,0,4,0,TAU);x.fill();x.restore()}});S(sil(),{x:540,y:1284,ay:0,w:1500,sh:{x:0,y:-26,b:5.4,a:.5}});
 // deer with a passenger, jumping past
 const du=k(t,14.16,15.22);if(du>0&&du<1){const X=lp(1500,-460,du),hp=Math.abs(Math.sin(du*Math.PI*2.05)),Y=1150-hp*230,tl=Math.cos(du*Math.PI*2.05)*Math.sign(Math.sin(du*Math.PI*2.05))*10;grp({x:X,y:Y,r:tl},()=>{prince({x:120,y:268,s:.40,fl:true,cut:['pr_legs'],ar:-42+hp*30,hd:-hp*14+wob(2,t,2),r:lp(-4,6,hp)});S('deer',{x:30,y:30,w:700,sh:{x:12,y:30,b:4.8,a:.4}})})}
 const ai=k(t,14.74,14.88),a2=E.back(k(t,14.90,15.06),1.8);if(ai<1)hud(()=>script('aisi',{x:540,y:330,sz:470,r:-7,p:k(t,13.84,14.22)*(1-ai),c:'#FFE14D',gw:'#FF8A00',ex:{c:'#06301F',x:6,y:9,n:4}}));if(a2>0)script('aisi',{x:190,y:1262,sz:190,r:-7,s:a2,c:'#FFE14D',ex:{c:'#06301F',x:6,y:9,n:4}});
 const Y1=1408;word('MRIGA',{x:52,al:0,y:Y1,sz:206,c:'#FFD34D',ex:ex('#031F16',6,7,10),an:mix2(AN.slam(t,14.96-.09,.03),i=>({r:wob(i,t,.7)}))});word('NAYNI',{x:1028,al:1,y:Y1,sz:206,c:CREAM,ex:ex('#031F16',6,7,10),an:mix2(AN.slam(t,15.33-.09,.03),i=>({r:wob(i+9,t,.7)}))});
 const dc=E.ox(k(t,15.62,15.9));if(dc>0){T_('मृगनयनी',{f:'dv',sz:70,c:'#07392A',bg:'#F5C043',rd:10,px:20,py:8,dy:9},{x:230,y:1572+(1-dc)*60,a:dc});T_('(n.) she whose eyes are\nlike a deer\'s',{f:'mo',sz:32,c:CREAM,al:'l',px:4},{x:706,y:1572+(1-dc)*60,a:dc})}
 flash(t,op,.10,[1,.95,.75]);FX.ca=pn*.05+out*.01}

/* 6 ---- LE JA DIL MERA: her hand takes the heart straight out of him */
function s6(t){
 const inn=E.ox(k(t,16.60,16.94)),out=E.ix(k(t,18.64,18.90)),pk=17.36,pl=E.back(k(t,17.44,17.82),1.15),bt=1+.13*pulse(t,7);
 full('rays',{c:'#FF2E88',f:'#D90F6C',A:[.42,.47,H/W,13],B:[0,24,1,0],t:-t*.25});pap(.65);const[qx,qy]=shake(t,17.44,16,.3);
 cam({x:540+qx+out*1900,y:lp(2500,960,inn)+qy,zoom:1+.05*k(t,17,18.7),r:Math.sin(t*1.6)*.8});
 const drag=E.io(k(t,17.8,18.7)),PX=232+drag*34,PY=1560-Math.abs(Math.sin(drag*9))*12*drag,ps=.66,rot=lp(0,7,pl)+drag*5+Math.sin(t*9)*1.2*drag,a=rot*D2R,hx=-38*ps,hy=-1010*ps,cx=PX+hx*Math.cos(a)-hy*Math.sin(a),cy=PY+hx*Math.sin(a)+hy*Math.cos(a);
 const hin=E.io(k(t,16.66,17.34)),HX=lp(lp(1560,cx+16,hin),742,pl)+drag*34+Math.sin(t*2.6)*10*drag,HY=lp(lp(560,cy-6,hin),742,pl)+Math.sin(t*3.2)*14*drag;
 if(t>17.40)thread([cx+10,cy+4],[HX-20,HY+110*pl],lp(0,120,pl)*(1-drag*.75),t,{am:lp(26,9,k(t,17.5,18.2)),w:10});
 prince({x:PX,y:PY,s:ps,r:rot,ar:lp(-2,-36,pl)+Math.sin(q12(t)*13)*9*pl,hd:lp(wob(1,t,1.5)+8*hin,-16,pl)+wob(2,t,2)*pl,lg:-rot*.8,on:{pr_body:()=>{if(t>=pk)hole();else S(heart(),{x:522,y:456,w:150,s:bt})}}});
 for(let i=0;i<12;i++){const u=k(t,17.45+i*.02,18.3+i*.05);if(u>0&&u<1){const a=-.6+(rnd(i)-.5)*3.4,R=E.o(u)*(260+rnd(i+5)*330);S(heart(),{x:cx+Math.cos(a)*R,y:cy+Math.sin(a)*R+u*u*420,w:40+rnd(i+2)*36,r:u*220*(rnd(i+3)-.5),s:1-E.i(k(u,.7,1))})}}
 const w=(s,x,y,t0,c,sz)=>word(s,{x,al:1,y,sz,c,ex:ex(INK,7,9,13),ss,an:mix2(AN.slam(t,t0-.09,.035),i=>({r:wob(i+x,t,.8)}))});
 w('LE',545,400,16.77,CREAM,372);w('JA',985,400,17.09,CREAM,372);w('DIL',1002,1218,17.35,'#FFE14D',330);
 if(t>=pk)S(heart(),{x:HX-14,y:HY-10,ay:.10,w:lp(100,350,pl),s:bt,r:Math.sin(t*3)*6*drag+lp(-20,0,pl),sh:{x:16,y:34,b:5,a:.42}});
 S('hand',{x:HX,y:HY+6,ax:.469,ay:.794,w:lp(1010,1080,pl),r:lp(66,74,hin)+Math.sin(t*2.6)*1.6*drag,sh:{x:26,y:30,b:5.2,a:.38}});
 script('mera',{x:630,y:1492,sz:420,r:-8,p:k(t,17.55,18.06),c:'#FFFFFF',gw:'#8E0040',ex:{c:'#5A0028',x:9,y:14,n:6},s:1+.03*pulse(t)});
 flash(t,pk+.06,.10,[1,.9,.95]);FX.ca=.003+out*.01}

/* 7 ---- YA DOORI RAKH: the word itself pushes them apart */
function s7(t){
 const inn=E.ox(k(t,18.88,19.14)),st=E.back(k(t,19.30,19.74),1.35),out=E.ix(k(t,20.16,20.44)),[qx,qy]=shake(t,19.86,24,.32);
 full('rays',{c:'#7340FF',f:'#5B27E0',A:[.5,.5,H/W,14],B:[0,24,1,0],t:t*.2});pap(.6);
 cam({x:lp(-1000,540,inn)+qx,y:960+qy,zoom:(1+.04*k(t,19.1,20.2)+(t>19.86?.05*Math.exp(-(t-19.86)*8):0))*(1+out*1.1),r:Math.sin(t*2)*.6+out*9});
 const EY=lp(640,470,st),HH=960*761/1900,bot=EY+HH/2-6,PY=lp(1560,1760,st),ps=lp(.36,.29,st),headY=PY-ps*1400,g0=bot+18,g1=headY-8,gh=Math.max(20,g1-g0),mid=(g0+g1)/2;
 // measuring tape
 const TL=1500;S(stat('tape',150,TL*2,x=>{x.fillStyle='#FFD21F';x.fillRect(0,0,150,TL*2);x.fillStyle=INK;x.fillRect(0,0,6,TL*2);x.fillRect(144,0,6,TL*2);x.font='40px Anton';x.textAlign='right';for(let i=1;i<TL/14;i++){const y=i*28;x.fillRect(6,y-2,i%5?30:i%10?52:74,4);if(i%10==0)x.fillText(i/10,132,y+15)}}),{x:1006,y:g0-10,ay:0,w:75,h:gh+30,uv:[0,0,1,(gh+30)/TL],sh:{x:8,y:16,b:4,a:.35}});rect(1006,g1+22,88,16,'#C9CFD8');rect(1006,g1+22,88,4,'#fff');
 // DOORI stretches from nothing to full height
 const du=k(t,19.27,19.40);if(du>0){const sz=418,ch=cap()*sz,sy=(gh-10)/ch;word('DOORI',{x:490,y:mid,sz,sy,c:CREAM,ex:ex('#1D0A5E',7,9,0),an:i=>{const u=k(t,19.27+i*.03,19.42+i*.03);return u<=0?null:{sx:E.back(u,1.6),r:0,x:wob(i,t,1.5)}}});
  // eyes inside the two Os
  }
 // thread at its limit, from her to him
 const tw=Math.exp(-Math.max(0,t-19.72)*5)*22;eyes({x:540,y:EY,w:960,r:1.2+wob(1,t,.2),sh:{x:14,y:32,b:4.8,a:.42},side:0,p:Math.max(t>19.5?.36:0,blink(TF,19.2,.18))});
 thread([540,EY+120],[540-.0+(-38*ps),PY-1010*ps],0,t,{am:tw,fr:60,w:7});S(heart(),{x:540,y:EY+96,w:150,s:1+.14*pulse(t,7),sh:{x:6,y:12,b:4,a:.4}});
 prince({x:540,y:PY,s:ps,hd:-20+wob(2,t,2),ar:-38+Math.sin(q12(t)*16)*9,r:wob(4,t,1.2),on:{pr_body:hole}});
 const y0=E.io(k(t,19.22,19.42));word('YA',{x:lp(540,150,y0),y:lp(1000,232,y0),sz:lp(330,150,y0),c:'#FFD21F',ex:ex(INK,6,7,10),ss,an:AN.slam(t,19.09-.09,.03)});
 // caution tape
 const ru=E.ox(k(t,19.80,19.95));if(ru>0){const band=(txt,h,f)=>stat('band'+txt,2600,h,(x,w)=>{x.fillStyle='#FFD21F';x.fillRect(0,0,w,h);x.fillStyle=INK;if(f){x.save();x.beginPath();x.rect(0,0,w,h);x.clip();for(let i=-4;i<60;i++){if(i>14&&i<37)continue;x.beginPath();x.moveTo(i*52,h);x.lineTo(i*52+26,h);x.lineTo(i*52+26+h*.6,0);x.lineTo(i*52+h*.6,0);x.fill()}x.restore();x.fillRect(0,0,w,10);x.fillRect(0,h-10,w,10)}else{x.font=`${h*.56}px Anton`;x.textBaseline='middle';x.fillText('2 GAZ KI DOORI   •   '.repeat(9),10,h*.53);x.fillRect(0,0,w,5);x.fillRect(0,h-5,w,5)}});
  S(band('b',88,0),{x:lp(2400,440,ru),y:mid+176,w:2000,r:5,sh:{x:6,y:18,b:5,a:.4}});S(band('a',260,1),{x:lp(-1500,540,ru),y:mid+20,w:1720,r:-7,sh:{x:8,y:26,b:5,a:.45}});
  grp({x:540,y:mid+20,r:-7},()=>word('RAKH',{x:0,y:0,sz:186,ls:.02,c:INK,an:mix2(AN.slam(t,19.87-.05,.03),i=>({r:wob(i,t,.8)}))}))}
 flash(t,19.86,.08,[1,1,.8]);FX.ca=.003+out*.02}

/* 8 ---- YA DE DE TU DAWA: a strip of pills; the cure is her eye */
const pack=()=>stat('pack',1800,2560,x=>{x.scale(2,2);rr(x,0,0,900,1280,46);x.save();x.clip();const g=x.createLinearGradient(0,0,900,1280);[[0,'#F4F6FA'],[.25,'#CDD4DF'],[.45,'#EEF1F6'],[.7,'#BFC7D4'],[1,'#E6EAF1']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.fillRect(0,0,900,1280);x.font='26px Anton';x.fillStyle='rgba(90,102,125,.22)';x.save();x.rotate(-.18);for(let r=0;r<40;r++)x.fillText('HASEENA 500   '.repeat(9),-300-(r&1)*90,r*46);x.restore();x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;for(let i=0;i<70;i++){x.beginPath();x.moveTo(0,i*20);x.lineTo(16,i*20);x.moveTo(884,i*20);x.lineTo(900,i*20);x.stroke()}
 x.fillStyle=RED;x.fillRect(0,38,900,190);x.fillStyle='#fff';x.fillRect(0,228,900,8);x.fillRect(0,30,900,8);x.font='150px Anton';x.fillText('HASEENA',38,194);x.font='700 38px "Space Mono"';x.fillText('500 mg',610,106);x.font='700 25px "Space Mono"';x.fillText('1 nazar, din mein',610,152);x.fillText('2 baar',610,184);
 x.fillStyle=INK;x.font='700 25px "Space Mono"';x.textAlign='center';x.fillText('SIDE EFFECTS: neend gayab, dil bechain,',450,1196);x.fillText('reel baar baar dekhna',450,1230);x.restore();x.strokeStyle='rgba(60,70,90,.5)';x.lineWidth=3;rr(x,1,1,898,1278,46);x.stroke()});
const pillT=(id,w,h,c,side)=>stat('pill'+id,w*2,h*2,x=>{x.scale(2,2);const m=8,r=(h-2*m)/2,R=side<0?[r,0,0,r]:side>0?[0,r,r,0]:r;x.beginPath();x.roundRect(m,m,w-2*m,h-2*m,R);x.fillStyle=c;x.fill();x.save();x.clip();x.fillStyle='rgba(20,0,20,.42)';for(let a=0;a<w;a+=9)for(let b=0;b<h;b+=9){const X=a+((b/9)&1?4.5:0),v=cl((b/h-.52)*1.6+(X/w-.5)*.25);if(v>0){x.beginPath();x.arc(X,b,v*5.2,0,TAU);x.fill()}}x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=11;x.lineCap='round';x.beginPath();const a0=side>0?14:r*.9,a1=side<0?w-14:w-r*1.3;x.moveTo(a0,h*.20);x.lineTo(a1,h*.20);x.stroke();x.restore();x.beginPath();x.roundRect(m,m,w-2*m,h-2*m,R);x.strokeStyle=INK;x.lineWidth=6;x.stroke()});
function s8(t){
 const inn=E.ox(k(t,20.40,20.62)),W1=[['YA',285,360,20.59,'#FF5FA2'],['DE',715,360,20.86,'#FFD93B'],['DE',285,605,21.15,'#35D0E6'],['TU',715,605,21.37,'#3DDC97']],t5=21.65,op=E.back(k(t,21.93,22.16),1.5),ez=E.i(k(t,22.60,22.95)),hit=[20.59,20.86,21.15,21.37,21.65,21.95].reduce((a,b)=>t>=b-.02?Math.exp(-(t-b+.02)*13):a,0);
 full('rays',{c:'#FF5630',f:'#F03C14',A:[.5,.55,H/W,14],B:[0,24,1,0],t:-t*.2});pap(.6);
 const f5=E.io(k(t,21.5,21.8)),PX=540,PY=900,CY=PY+350;cam({x:lp(540,540,ez),y:lp(lp(930,985,f5),CY,E.o(k(t,22.55,22.85))),zoom:lp(.42,1,inn)*(1+hit*.035)*lp(1,1.10,f5)*Math.exp(4.6*ez),r:lp(-14,-2.2,inn)+Math.sin(t*2.4)*1.1+hit*.7,rx:lp(0,6,1-f5),ry:Math.sin(t*2)*5});
 grp({x:PX,y:PY},()=>{S(pack(),{w:900,sh:{x:30,y:60,b:6,a:.45}});grp({x:-500,y:-640+80},()=>{
  if(t>t5-.08)S(star(18,.74),{x:500,y:910,w:lp(200,1080,E.o(k(t,t5-.08,t5+.2)))+op*130,f:'#FFE14D',r:t*26,sh:{x:10,y:24,b:5,a:.3}});
  // every burst sits on the card, behind all the tablets
  W1.forEach(([,X,Y,t0])=>{if(t>t0-.07&&t<t0+.3)S(star(14,.7),{x:X,y:Y-20,w:560*E.o(k(t,t0-.07,t0+.12)),f:'#FFF3B0',a:1-k(t,t0+.08,t0+.3),r:t*60})});
  W1.forEach(([s,X,Y,t0,c],i)=>{const u=k(t,t0-.07,t0+.15),e=E.back(u,2.8),pw=370,ph=208;S(stat('pocket',800,480,x=>{x.scale(2,2);rr(x,6,6,388,228,114);x.fillStyle='rgba(70,82,105,.55)';x.fill();x.lineWidth=5;x.strokeStyle='rgba(255,255,255,.75)';x.stroke()}),{x:X,y:Y-20,w:400});
   S(pillT('p'+i,pw,ph,c,0),{x:X,y:Y-20-e*8,w:pw,s:lp(.93,1.08,e)+.02*pulse(t),r:u>0?(i&1?4:-5)*e+wob(i,t,.6):0,rx:u>0&&u<1?(1-E.o(u))*180:0,f:u>0?null:'#D5DBE5',fa:.72,sh:u>0?{x:12,y:26,b:4.8,a:.42}:null});
   if(u>.35)word(s,{x:X,y:Y-26-e*8,sz:172,c:INK,an:j=>({s:E.back(k(t,t0-.03,t0+.13),2.2),r:(i&1?4:-5)+wob(j+i*3,t,1)})});
   else if(u<=0)S(stat('dome',800,480,x=>{x.scale(2,2);rr(x,8,8,384,224,112);const g=x.createLinearGradient(0,0,0,240);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(.4,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(255,255,255,.22)');x.fillStyle=g;x.fill();x.strokeStyle='rgba(255,255,255,.95)';x.lineCap='round';x.lineWidth=10;x.beginPath();x.moveTo(110,38);x.lineTo(270,38);x.stroke()}),{x:X,y:Y-20,w:400})});
  // the capsule
  const u=k(t,t5-.08,t5+.16),e=E.back(u,2.2),X=500,Y=910,gap=op*128;S(stat('pocket2',1500,560,x=>{x.scale(2,2);rr(x,6,6,738,268,134);x.fillStyle='rgba(70,82,105,.55)';x.fill();x.lineWidth=5;x.strokeStyle='rgba(255,255,255,.75)';x.stroke()}),{x:X,y:Y,w:750});
 
  if(op>0){S(stat('halo',600,600,x=>{const g=x.createRadialGradient(300,300,60,300,300,300);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,600,600)}),{x:X,y:Y,w:620*op,a:.9});dot(X,Y,152*op,'#fff',{sh:{x:8,y:20,b:4.6,a:.4}});dot(X,Y,143*op,INK);const n=efr(blink(TF,22.30,.2));S(n,{x:X,y:Y,w:272*op,h:272*op,uv:[(482-172)/1900,(462-172)/761,344/1900,344/761],p:'circ',A:[.012,0,0,0]})}
  const hw=330,hh=240;for(const s of[-1,1]){const fx=X+s*(hw/2-3+gap);S(pillT('c'+s,hw,hh,s<0?RED:'#FFFDF6',s),{x:fx,y:Y,w:hw,s:lp(.92,1.06,e),r:s*op*-5,rx:u>0&&u<1?(1-E.o(u))*180:0,f:u>0?null:'#D5DBE5',fa:.72,sh:u>0?{x:12,y:28,b:4.8,a:.42}:null});if(u>.35)word(s<0?'DA':'WA',{x:fx-s*(s<0?6:14),y:Y,sz:192,c:s<0?CREAM:RED,an:j=>({s:E.back(k(t,(s<0?t5:21.91)-.06,(s<0?t5:21.91)+.10),2.4),r:s*op*-5+wob(j+s*5,t,1)})})}
  for(let i=0;i<14;i++){const v=k(t,21.95+i*.012,22.75+i*.03);if(v>0&&v<1){const a=rnd(i)*TAU,R=E.o(v)*(280+rnd(i+4)*340);S(heart(),{x:X+Math.cos(a)*R,y:Y+Math.sin(a)*R*.8-90*v,w:40+rnd(i+8)*44,r:rnd(i)*60-30,s:1-E.i(k(v,.65,1))})}}})});
 const rq=hit*26;prince({x:196,y:2120-rq,s:.52,ar:-24+Math.sin(q12(t)*15)*20,hd:-18+wob(2,t,2),r:-3+hit*3,a:1-k(t,22.55,22.7),on:{pr_body:hole}});
 FX.ca=.003+ez*.02;if(t>22.80)FX.fl=[.01,.01,.015,k(t,22.80,22.93)]}

/* 9 ---- MERI DUKHTI NABZ: the pulse line writes the word */
const NB=(()=>{const L={N:[[0,0],[0,1],[.62,0],[.62,1],[.62,0]],A:[[0,0],[.34,1],[.54,.40],[.14,.40],[.54,.40],[.68,0]],B:[[0,0],[0,1],[.42,1],[.60,.86],[.60,.66],[.42,.53],[0,.53],[.46,.53],[.66,.38],[.66,.16],[.46,0],[0,0]],Z:[[0,0],[.62,1],[0,1],[.62,1],[0,0],[.62,0]]},O=[];let X=86,p=[40,0];const add=(q,w)=>{O.push([p[0],1140-p[1],q[0],1140-q[1],w]);p=q};for(const c of'NABZ'){L[c].forEach(([a,b],i)=>add([X+a*262,b*336],i?1:0));X+=(c=='A'?.70:c=='B'?.72:.66)*262+42}add([1052,0],0);return O})();
// the pulse draws the word: heavy strokes for the letters, a thin trace between them
const nabz=(u,G)=>{const Ls=NB.map(s=>Math.hypot(s[2]-s[0],s[3]-s[1])),T=Ls.reduce((a,b)=>a+b)*cl(u);let e=[NB[0][0],NB[0][1]];for(const[hv,th,c,a]of[[74,34,G,.07],[48,20,G,.18],[30,8,G,1],[11,2,'#F2FFF6',.9]]){let l=0;for(let i=0;i<NB.length&&l<T;i++){const s=NB[i],f=Math.min(1,(T-l)/(Ls[i]||1));e=[lp(s[0],s[2],f),lp(s[1],s[3],f)];line([s[0],s[1]],e,s[4]?hv:th,c,{a:a*(s[4]?1:.75)});l+=Ls[i]}}dot(e[0],e[1],54,G,{a:.25});dot(e[0],e[1],19,'#fff')};
function s9(t){
 full('solid',{c:'#020604'});const G='#6BFF9C',on_=E.ox(k(t,22.96,23.10)),off=E.ix(k(t,24.38,24.47)),bp=pulse(t,8);
 const im=rt('crt',W,H,()=>{cam();rect(540,960,W+10,H+10,'#04130B');for(let i=1;i<12;i++){rect(i*90,960,2,H,'#0E3A22');}for(let i=1;i<22;i++)rect(540,i*90,W,2,'#0E3A22');
  T_('PATIENT: AASHIQ',{f:'mo',sz:36,c:G,al:'l'},{x:262,y:262});T_('BED 02',{f:'mo',sz:36,c:G},{x:930,y:262});
  word('MERI',{x:60,al:0,y:424,sz:258,c:G,an:mix2(AN.blur(t,23.20-.08,.025,.14),i=>({x:wob(i,t,1.4)}))});word('DUKHTI',{x:60,al:0,y:668,sz:258,c:'#FF3358',an:mix2(AN.blur(t,23.42-.08,.025,.14),i=>({s:1+.05*bp,x:wob(i+5,t,2.6),y:wob(i+9,t,2.6)}))});
  const gl_=(P)=>{path(P,58,G,{a:.07});path(P,34,G,{a:.18});path(P,18,G);const e=P[P.length-1];dot(e[0],e[1],54,G,{a:.25});dot(e[0],e[1],19,'#fff')};
  if(t<23.81){const f=k(t,23.04,23.84),X=lp(40,1060,f),P=[];for(let x=40;x<=X;x+=7){const q=(x-40)/1020*.8+23.04-23.46;let y=0;if(q>-.10&&q<-.045)y=26*Math.sin((q+.10)/.055*Math.PI);if(q>-.02&&q<.01)y=lp(-30,300,(q+.02)/.03);else if(q>=.01&&q<.04)y=lp(300,-90,(q-.01)/.03);else if(q>=.04&&q<.06)y=lp(-90,0,(q-.04)/.02);if(q>.10&&q<.19)y=48*Math.sin((q-.10)/.09*Math.PI);P.push([x,1140-y*.8])}if(P.length>1)gl_(P)}
  else nabz(k(t,23.80,24.08),G);
  T_('118',{f:'an',sz:150,c:G},{x:200,y:1262,s:1+.05*bp});T_('BPM\n(gaane ka bhi)',{f:'mo',sz:34,c:G,al:'l'},{x:470,y:1262});S(heart(),{x:900,y:1262,w:150,s:.85+.25*bp,f:G,fa:.85})});
 const[qx,qy]=shake(t,23.88,14,.3);cam({x:540+qx,y:960+qy,zoom:1+.05*k(t,23,24.4)+.02*bp,r:Math.sin(t*2)*.5});S(im,{x:540,y:960,w:W*lp(1,.7,off)*lp(.6,1,on_),h:H*Math.max(.004,on_*(1-off)),p:'crt',A:[230,300,0,0]});if(on_<.4||off>.75)rect(540,960,1000*(1-k(t,24.44,24.48)),7,'#EFFFF4');
 // the patient
 const jmp=bp*46*(t>23?1:0),IN=E.ox(k(t,22.98,23.22));grp({x:lp(-900,0,IN)+off*0,y:off*500},()=>{rect(540,1662,860,26,'#E9EEF2');rect(540,1680,860,12,'#8C98A5');for(const x of[180,900]){rect(x,1790,16,220,'#8C98A5');dot(x,1906,28,INK)}S(stat('pillow',420,150,x=>{x.fillStyle='#fff';rr(x,10,10,400,130,60);x.fill();x.strokeStyle='#B9C4CE';x.lineWidth=6;x.stroke()}),{x:232,y:1612,w:250});
  prince({x:905,y:1540-jmp,s:.52,r:-90+bp*2,ar:-8+bp*16,hd:-4-bp*8,sy:1,f:'#0A3A20',fa:.10,on:{pr_body:hole}})});
 FX.ca=.004;FX.vig=.6}

/* 10 ---- NA AANKHON SE PILA MUJHE TU: her eyes pour the wine */
const GO=1.05,GX=556,GT=1348,gob=(x,y)=>[GX+(x-580.5)*GO,GT+y*GO],BOWL=[[292,250],[284,400],[292,505],[318,600],[362,690],[408,765],[410,870],[430,960],[452,1010],[688,1010],[700,960],[715,870],[712,765],[760,690],[808,600],[834,505],[840,400],[832,250]];
const bez=(P,n)=>{const o=[];for(let i=0;i<=n;i++){const u=i/n,v=1-u;o.push([0,1].map(j=>v*v*v*P[0][j]+3*v*v*u*P[1][j]+3*v*u*u*P[2][j]+u*u*u*P[3][j]))}return o};
function s10(t){
 const inn=E.ox(k(t,24.46,24.76)),dn=E.io(k(t,25.52,25.92)),tip=E.s(k(t,26.6,27.6)),pr=E.o(k(t,24.62,25.78)),lvl=E.s(k(t,25.80,26.62)),sip=0;
 full('rays',{c:'#8C0F33',f:'#6B0722',A:[.5,.4,H/W,13],B:[.0,24,1,0],t:t*.2});pap(.6);const[qx,qy]=shake(t,26.74,18,.3);
 cam({x:540+Math.sin(t*2.6)*38*tip+qx,y:lp(lp(-500,800,inn),1800,dn)+Math.cos(t*2)*14*tip+qy,zoom:lp(1.02,1,dn)*(1+.06*tip+.03*pulse(t)*tip),r:Math.sin(t*2.6+.6)*4.2*tip+Math.sin(t*1.4)*.7,ry:Math.sin(t*2.1)*7*tip});
 const EY=430;eyes({x:540,y:EY,w:1130,r:-1,sh:{x:14,y:34,b:4.8,a:.45},p:Math.max(.10,blink(TF,24.98,.2),blink(TF,25.42,.16))});
 // goblet
 const Gx=GX,Gy=GT+1508*GO/2,gs=E.back(k(t,25.5,25.85),1.3);if(t>25.4)grp({x:0,y:(1-gs)*500},()=>{S('goblet',{x:Gx,y:Gy,w:1161*GO,sh:{x:26,y:40,b:5.4,a:.45}});
  const mk=stat('bowl',581,754,x=>{x.scale(.5,.5);x.beginPath();BOWL.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.fillStyle='#fff';x.fill()}),L=1-lvl*.69-.32+0,su=lp(1015,322,lvl)/1508;
  const fu=k(t,25.98,26.30),bob=Math.sin(t*5.2)*10;const him=()=>{if(fu>0){const[px,py]=gob(566,330);S('fall',{x:px+Math.sin(t*1.9)*46*tip,y:lp(py-1000,py+20,E.i(fu))+bob,w:430,r:lp(-160,-8,E.o(fu))+Math.sin(t*2.6)*13,sh:{x:8,y:16,b:4,a:.3}})}};
  him();S(mk,{x:Gx,y:Gy,w:1161*GO,h:1508*GO,p:'wine',A:[su,1.0,.77,0],B:[1,0,0,0],c:'#E8203F',f:'#A0082A',a:1,bl:'m',t});S(mk,{x:Gx,y:Gy,w:1161*GO,h:1508*GO,p:'wine',A:[su,1.0,.77,0],B:[1,0,0,0],c:'#B8042C',f:'#4A0012',a:.52,t});
  // splash
  for(let i=0;i<16;i++){const v=k(t,26.27,26.75+rnd(i)*.15);if(v>0&&v<1){const[px,py]=gob(566,320),a=-Math.PI/2+(rnd(i)-.5)*2;dot(px+Math.cos(a)*v*(260+rnd(i+2)*260),py+Math.sin(a)*v*620+v*v*760,(7+rnd(i+5)*17)*(1-v*.5),'#E0143C')}}});
 // two streams from her eyes
 const sL=[[266,556],[120,900],[215,1330],gob(500,300)],sR=[[814,556],[960,900],[865,1330],gob(640,300)],end=k(t,26.55,26.95);for(const[P,j]of[[sL,0],[sR,1]]){const n=34,B=bez(P,n),h=lp(.02,1,E.i(k(t,24.66,25.84)));for(const[wd,c,ox]of[[1,'#4E0014',0],[.74,'#D01038',0],[.16,'#FF93A8',-6]])for(let i=1;i<=n;i++){const f=i/n;if(f>h||f<end||end>=1)continue;const w=(30+9*Math.sin(f*17-t*17+j*2))*wd*(f>h-.08?.5+.5*Math.max(0,(h-f)/.08):1);line([B[i-1][0]+ox,B[i-1][1]],[B[i][0]+ox,B[i][1]],w+(wd==1?8:0),c)}if(h<1&&h>.05){const q=B[Math.min(n,Math.floor(h*n))];dot(q[0],q[1]+10,29,'#4E0014');dot(q[0],q[1]+10,23,'#D01038');dot(q[0]-8,q[1]+2,6,'#FFC0CC')}}
 // words
 const o1=k(t,25.60,25.86);word('NA',{x:540,y:812,sz:330,c:CREAM,a:1-o1,ex:ex('#2B0010',7,9,13),ss,an:mix2(AN.slam(t,24.59-.08,.03),i=>({r:wob(i,t,.8)}))});word('AANKHON',{x:62,al:0,y:1074,sz:210,c:CREAM,a:1-o1,ex:ex('#2B0010',6,8,11),ss,an:mix2(AN.slam(t,25.01-.08,.028),i=>({r:wob(i+4,t,.8)}))});word('SE',{x:1022,al:1,y:1074,sz:210,c:'#FF7DA0',a:1-o1,ex:ex('#2B0010',6,8,11),ss,an:mix2(AN.slam(t,25.43-.08,.028),i=>({r:wob(i+14,t,.8)}))});
 // PILA fills up like a glass
 if(t>25.6&&t<26.95){const L=lay('PILA'),sz=520,x0=540-L.w*sz/2,ch=cap()*sz,fl=E.s(k(t,25.78,26.42));L.o.forEach((q,i)=>{const u=k(t,25.78-.09+i*.035,25.78+.09+i*.035);if(u<=0)return;const e=E.ox(u),dr=E.i(k(t,26.56+i*.03,26.86+i*.03)),X=x0+q.x*sz,Y=1272+dr*1500,sc=lp(2,1,e),r=(1-e)*(i&1?10:-10)+dr*(i&1?40:-40)+wob(i,t,.6),tx=gly(q.c),K=sz/GP,h=tx.h*K,pd=GP*.08/tx.h;for(let j=6;j>0;j--)S(tx,{x:X+10*j/6,y:Y+14*j/6,w:tx.w*K,s:sc,r,f:'#2B0010',a:cl(u*5)});S(gly(q.c,'an',.03),{x:X,y:Y,w:gly(q.c,'an',.03).w*K,s:sc,r,f:CREAM,a:cl(u*5)});S(tx,{x:X,y:Y,w:tx.w*K,s:sc,r,f:'#3A0616',a:cl(u*5)});const lv=lp(1-pd+.02,pd-.05,cl(fl*1.25-i*.06));S(tx,{x:X,y:Y,w:tx.w*K,s:sc,r,p:'wine',A:[lv,1.6*(1-k(t,26.3,26.6)*.6),tx.w/tx.h,0],B:[1,0,0,0],c:'#F01A48',f:'#9C0428',t:t*1.6+i})})}
 word('MUJHE',{x:540,y:1296,sz:338,c:CREAM,ex:ex('#2B0010',7,10,14),ss,an:mix2(AN.slam(t,26.74-.08,.03),i=>({r:wob(i,t,.8)+Math.sin(t*4+i)*3*tip,y:Math.sin(t*5+i*.8)*12*tip}))});
 script('tu',{x:640,y:2230,sz:820,r:-8+Math.sin(t*3)*2,p:k(t,27.46,27.76),c:'#FF4C86',gw:'#FF0F5E',ex:{c:'#3A0010',x:10,y:15,n:6},s:1+.04*pulse(t)});
 // the glass overflows and fills the screen
 const fl=k(t,27.70,28.03);if(fl>0)full('wine',{A:[lp(1.08,-.08,E.i(fl)),2.4,W/H,0],c:'#D4123C',f:'#5C0018',t:t*2});
 FX.ca=.003+tip*.011;flash(t,26.74,.08,[1,.8,.85])}

/* 11 ---- SAANSON MEIN MERE: the X-ray finds her, and no heart */
const film=()=>stat('film',1480,1240,(x,w,h)=>{x.fillStyle='#0A1626';rr(x,0,0,w,h,54);x.fill();x.save();rr(x,26,26,w-52,h-52,34);x.clip();const g=x.createRadialGradient(w/2,560,60,w/2,560,880);g.addColorStop(0,'#1D6A9A');g.addColorStop(.5,'#0F3D63');g.addColorStop(1,'#04101F');x.fillStyle=g;x.fillRect(0,0,w,h);x.filter='blur(30px)';x.fillStyle='rgba(150,220,255,.20)';x.beginPath();x.ellipse(w/2,680,560,620,0,0,TAU);x.fill();x.filter='none';x.restore();x.strokeStyle='#DFE8EE';x.lineWidth=12;rr(x,6,6,w-12,h-12,50);x.stroke()});
const ribs=()=>stat('ribs',1480,1240,(x,w)=>{const c=w/2;x.lineCap='round';x.filter='blur(16px)';x.fillStyle='rgba(1,8,20,.72)';for(const s of[-1,1]){x.beginPath();x.moveTo(c+s*70,170);x.bezierCurveTo(c+s*260,90,c+s*430,330,c+s*470,880);x.bezierCurveTo(c+s*330,800,c+s*190,820,c+s*90,900);x.closePath();x.fill()}
 x.filter='blur(2.5px)';for(let i=0;i<9;i++)for(const s of[-1,1]){const y=150+i*92,o=Math.min(1,.62+i*.07),f=()=>{x.beginPath();x.moveTo(c+s*46,y);x.bezierCurveTo(c+s*(210+i*6)*o,y-104,c+s*(470+i*10)*o,y-30,c+s*(486+i*8)*o,y+170)};x.strokeStyle='rgba(196,238,255,.62)';x.lineWidth=34-i;f();x.stroke();x.strokeStyle='rgba(12,56,92,.55)';x.lineWidth=15-i*.4;f();x.stroke();if(i<7){x.strokeStyle='rgba(196,238,255,.17)';x.lineWidth=26;x.beginPath();x.moveTo(c+s*(486+i*8)*o,y+170);x.bezierCurveTo(c+s*(440+i*8)*o,y+290,c+s*230,y+320,c+s*96,y+250);x.stroke()}}
 for(const s of[-1,1]){x.strokeStyle='rgba(214,244,255,.70)';x.lineWidth=36;x.beginPath();x.moveTo(c+s*70,150);x.bezierCurveTo(c+s*240,60,c+s*400,160,c+s*600,84);x.stroke()}
 for(let i=0;i<13;i++){const y=60+i*90;x.fillStyle='rgba(208,242,255,.66)';rr(x,c-46,y,92,64,20);x.fill();x.fillStyle='rgba(12,56,92,.5)';rr(x,c-24,y+18,48,28,12);x.fill();x.fillStyle='rgba(208,242,255,.45)';rr(x,c-84,y+20,168,20,10);x.fill()}x.filter='none'});
const xhead=(t,o)=>{const[X,Y,s]=o;for(let i=0;i<10;i++){const a=t*1.0-o[3]-i*.075;if(a<=0||a>1.5)continue;const u=a/1.5;S(puff(i%4),{x:X+u*300*s+Math.sin(a*5+i)*40*s,y:Y-u*u*420*s-u*60*s,w:lp(50,430,E.o(u))*s,r:a*60+i*70,a:.8*(1-u)*Math.min(1,a*8),f:o[4]||'#FFFFFF'})}};
function s11(t){
 const inn=E.ox(k(t,28.02,28.26)),br=E.s(k(t,28.10,28.95))*(1-E.s(k(t,29.15,29.75))),fk=t<28.34&&(Math.floor(t*30)%3==1)?.35:1,[qx,qy]=shake(t,28.28,14,.3),PS=.9,PX=538,PY=1512;
 full('rays',{c:'#41D3F7',f:'#1FB7E2',A:[.5,.38,H/W,16],B:[0,24,1,0],t:t*.2});pap(.55);
 cam({x:540+qx,y:lp(1500,960,inn)+qy,zoom:lp(1.25,1,inn)*(1+.05*k(t,28.2,29.8)),r:Math.sin(t*2)*.8,ry:Math.sin(t*1.7)*4});
 prince({x:PX,y:PY-br*14,s:PS,hd:lp(4,-9,br)+wob(1,t,1),sy:1+br*.012,shx:18,shy:30});
 grp({x:540,y:922,r:-1.2+wob(3,t,.15)},()=>{S(film(),{w:960,sh:{x:20,y:44,b:5.6,a:.45}});
  S(ribs(),{x:0,y:0,w:960,sx:1+br*.045,sy:1+br*.03,a:.62*fk});
  S(rt('xf',660,825,()=>S('port_open_raw',{x:330,y:412,w:660,h:825,p:'smface',A:[.4,lp(1,-.2,k(t,28.16,28.62)),.6,0],c:'#D8FAFF',f:'#04182C',t:t*1.2}),[0,0,0,0],.6,1),{x:0,y:-6,w:660,bl:'s',a:.92*fk});
  // the empty place where the heart was
  const hu=E.back(k(t,28.60,28.82),2);if(hu>0){S(stat('hdash',420,420,x=>{x.translate(210,214);heartP(x,160);x.fillStyle='rgba(255,30,80,.28)';x.fill();x.setLineDash([30,18]);x.lineWidth=22;x.strokeStyle='#FF4A70';x.stroke();x.setLineDash([])}),{x:170,y:40,w:250,s:hu*(1+.08*pulse(t))});T_('DIL: 404\nNOT FOUND',{f:'mo',sz:42,c:'#fff',bg:'#FF1F52',rd:6,px:16,py:7},{x:300,y:-140,s:hu,r:4});}
  T_('R',{f:'an',sz:54,c:'#DFF8FF'},{x:-420,y:-340});T_('AASHIQ  M/23',{f:'mo',sz:26,c:'#DFF8FF'},{x:330,y:-352});for(const s of[-1,1])S(stat('clip',120,160,x=>{x.fillStyle='#C9D2DA';rr(x,20,10,80,130,12);x.fill();x.fillStyle='#8896A3';rr(x,20,84,80,20,4);x.fill();x.fillStyle='#fff';x.fillRect(28,18,10,60)}),{x:s*300,y:-404,w:64,sh:{x:4,y:8,b:3,a:.35}})});
 xhead(t,[PX+88*PS*1.0+4,PY-1118*PS,1.15,29.0,'#FFFFFF']);
 const w=(s,x,al,y,t0,sz,c)=>word(s,{x,al,y,sz,c,ex:ex('#07243C',7,9,13),ss,an:mix2(AN.slam(t,t0-.09,.03),i=>({r:wob(i+x,t,.8),s:1+br*.035,y:-br*10}))});
 w('SAANSON',540,.5,1300,28.36,276,'#FFFFFF');w('MEIN',62,0,1530,29.07,214,'#FFFFFF');w('MERE',1020,1,1530,29.28,214,'#FFE14D');
 const sm=k(t,29.42,29.76);if(sm>0)full('smoke',{c:'#FFFFFF',f:'#F3A9CF',A:[lp(1.55,-.55,sm),.30,H/W,0],a:1,t:t*1.1});
 flash(t,28.0,.14,[.85,1,1]);FX.ca=.003}

/* 12 ---- DHUAAN AUR TU HI TU: the smoke turns into her */
const DURB=64*60/118;
function s12(t){
 const B=VER=='B',tw=B?[31.01,31.57,31.82]:[30.70,30.72,30.74],fm=1-E.io(k(t,29.74,30.56)),tu=t>tw[0]-.08,sh1=k(t,B?32.02:30.90,B?32.12:30.98),[qx,qy]=shake(t,tw[0],18,.3),pz=t>tw[0]?Math.exp(-(t-tw[0])*7)*.07:0;
 full('rays',{c:'#7A1CC9',f:'#5E0FA6',A:[.5,.38,H/W,14],B:[.6,24,1,0],t:t*.3});pap(.55);
 // rows of TU HI TU running behind her
 const rows=()=>stat('rows',3000,250,x=>{x.font='230px Anton';x.lineWidth=5;x.strokeStyle='#fff';x.textBaseline='middle';x.strokeText('TU HI TU  TU HI TU  TU HI TU  TU HI TU',10,132)});const ra=E.o(k(t,tw[0]-.06,tw[0]+.2));if(ra>0)for(let i=0;i<9;i++)S(rows(),{x:540+((i&1?1:-1)*((t-tw[0])*260)+(i&1?-300:300)),y:90+i*232,w:3000,f:i&1?'#FF7DC0':'#FFC23B',a:.42*ra});
 cam({x:540+qx,y:960+qy,zoom:lp(1.10,1,E.o(k(t,29.7,30.4)))+pz+.03*k(t,30.4,32.4),r:Math.sin(t*1.8)*.9});
 // her face out of smoke
 const cl_=t<tw[0]-.02&&t>30.62?1:sh1,FN_=cl_>.5?'port_shut_raw':'port_open_raw';
 S(rt('smk',W,H,()=>{for(let i=0;i<7;i++){const a=t*.5+i*.9;S(puff(i%4),{x:540+Math.cos(a)*(330+40*i),y:650+Math.sin(a*1.3)*330,w:620+60*i,r:t*20*(i&1?1:-1)+i*50,a:.20,f:i&1?'#FF8CCB':'#FFFFFF'})}
  S(FN_,{x:540,y:640,w:970,h:1212,p:'smface',A:[lp(.35,1.0,fm),lp(-.2,1.0,1-E.s(k(t,29.98,30.56))),lp(1,.0,k(t,30.5,31.2))+0*fm+.35,1],c:'#FFF4FA',f:'#2A0648',a:.97,t:t*1.4});
  for(let i=0;i<6;i++){const a=(t*.42+i/6)%1;S(puff(i%4),{x:120+i*170+Math.sin(t+i)*50,y:1240-a*760,w:360+a*420,r:t*24+i*60,a:.42*Math.sin(a*Math.PI)*lp(1,.5,k(t,30.2,31)),f:i&1?'#FFC4E3':'#FFFFFF'})}},[0,0,0,0],.75,1),{x:540+Math.sin(t*2)*6,y:960,w:W});
 // him, still breathing her out, then gone
 const fa=E.io(k(t,B?31.80:30.88,B?32.2:31.05));if(fa<=0){xhead(t,[176,712,.62,29.72]);prince({x:132,y:1046,s:.30,hd:-14+wob(2,t,2),ar:-30+wob(4,t,4),r:wob(5,t,1),on:{pr_body:hole}})}else S('fall',{x:lp(170,250,fa),y:lp(840,660,fa)+Math.sin(t*4)*14,w:380,r:lp(30,-14,fa)+wob(3,t,1.5),sh:{x:10,y:24,b:4.6,a:.4}});
 const sm=i=>({x:wob(i,t,1.5),r:wob(i+3,t,.8)});
 const gh=.55*k(t,29.95,30.2)*(1-k(t,tw[0]-.1,tw[0]+.1)*.5);if(gh>0)S(rt('ghost',W,480,()=>{for(let g=3;g>0;g--)word('DHUAAN',{x:540+Math.sin(t*2+g)*12*g,y:330-g*30,sz:292,c:'#FFD3EA',a:.36,an:i=>({lod:2.2+g*.9,s:1+g*.03,r:Math.sin(t*2+i+g)*3})})},[0,0,0,0],.4,1),{x:540,y:1078,w:W,a:gh});
 word('DHUAAN',{x:540,y:1166,sz:292,c:CREAM,ex:ex('#2A0648',7,9,13),ss,an:mix2(AN.blur(t,29.82-.09,.034,.2),sm)});
 script('aur',{x:850,y:984,sz:300,r:-10,p:k(t,30.55,B?30.86:30.68),c:'#FF4FA0',gw:'#FF1780',ex:{c:'#2A0648',x:6,y:9,n:4}});
 const W2=[['TU',68,0],['HI',540,.5],['TU',1016,1]];W2.forEach(([s,x,al],j)=>{const t0=tw[j];word(s,{x:x+(j==1?4:0),al,y:1462,sz:334,c:j==1?'#FFFFFF':MARI,ex:ex('#2A0648',7,10,14),ss,an:mix2(AN.slam(t,t0-.08,.03,B?.17:.08),i=>({...sm(i+j*4),s:1+.05*pulse(t,8)}))})});
 T_('चेतावनी: हसीना दिल के लिए हानिकारक है',{f:'dv',sz:44,c:'#fff',bg:'#120218',rd:4,px:18,py:5,dy:4},{x:540,y:222,a:E.o(k(t,30.05,30.25))});
 const sm2=k(t,29.70,30.22);if(sm2<1)full('smoke',{c:'#FFFFFF',f:'#F3A9CF',A:[-.55,.30,H/W,0],a:(1-E.s(sm2)),t:t*1.1});
 if(B)flash(t,tw[0]-.02,.09,[1,.9,1]);FX.ca=.003+pz*.06;
 // version B: an eye opens and we are back at the first frame
 if(B&&t>32.12){const u=k(t,32.12,DURB-.02),im=rt('loop',W,H,()=>s1(t-DURB),[0,0,0,1]);full('solid',{c:INK,a:.0});hud(()=>S(im,{x:540,y:960,w:W+2,h:H+2,p:'eyew',A:[lp(.42,1.25,E.io(u)),lp(.0,2.1,E.i(u)*.55+u*.45),H/W,0]}))}}
const SC_=[[4.14,s1],[8.2,s2],[12.08,s3],[13.8,s4],[16.6,s5],[18.9,s6],[20.42,s7],[22.95,s8],[24.48,s9],[28.04,s10],[29.74,s11],[99,s12]];
function main(t){SC_.find(a=>t<a[0]-1e-6)[1](t)}
