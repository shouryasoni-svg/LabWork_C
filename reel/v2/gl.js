// Small 2.5D compositor: flat layers in 3D space, moving camera, soft shadows, real motion blur.
'use strict';
const W=1080,H=1920,FOC=2300; let SC=1,cv,gl,PR={},dry=0,rec=[],VP,ST=[],TF=0,FPS=30,SUB=0;
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x, lp=(a,b,t)=>a+(b-a)*t, k=(t,a,b)=>cl((t-a)/(b-a)), D2R=Math.PI/180, TAU=Math.PI*2;
const E={o:t=>1-(1-cl(t))**3,i:t=>cl(t)**3,io:t=>(t=cl(t))<.5?4*t*t*t:1-(2-2*t)**3/2,ox:t=>t>=1?1:1-2**(-10*cl(t)),ix:t=>t<=0?0:2**(10*cl(t)-10),
 back:(t,s=1.9)=>{t=cl(t)-1;return 1+t*t*((s+1)*t+s)},sp:(t,w=24,d=8)=>t<=0?0:1-Math.exp(-d*t)*Math.cos(w*t),s:t=>(t=cl(t))*t*(3-2*t)};
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const hex=c=>{if(Array.isArray(c))return c;c=c.slice(1);if(c.length==3)c=[...c].map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(c.substr(i,2),16)/255)};
/* ---- matrices (column major) ---- */
const I4=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
const mul=(a,b)=>{const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const mT=(x,y,z=0)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],mS=(x,y=x)=>[x,0,0,0,0,y,0,0,0,0,1,0,0,0,0,1];
const mZ=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]},mX=a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]},mY=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]};
const top=()=>ST[ST.length-1];
const grp=(o,f)=>{let m=mul(top(),mT(o.x||0,o.y||0,o.z||0));if(o.rx)m=mul(m,mX(o.rx*D2R));if(o.ry)m=mul(m,mY(o.ry*D2R));if(o.r)m=mul(m,mZ(o.r*D2R));if(o.s!=null||o.sx!=null||o.sy!=null)m=mul(m,mS((o.s??1)*(o.sx??1),(o.s??1)*(o.sy??1)));ST.push(m);f();ST.pop()};
/* camera: x,y = point looked at; zoom; r roll; rx,ry orbit; jitter gives free anti-aliasing */
let JX=0,JY=0,VW=W,VH=H,FLIP=0;
function cam(c={}){const d=FOC/(c.zoom||1);let v=mul(mX((c.rx||0)*D2R),mul(mY((c.ry||0)*D2R),mul(mZ(-(c.r||0)*D2R),mT(-(c.x??VW/2),-(c.y??VH/2),-(c.z||0)))));v=mul(mT(0,0,-d),v);
 const n=20,f=20000,sx=2*FOC/VW,sy=-2*FOC/VH;VP=mul([sx,0,0,0,0,sy,0,0,JX/VW,JY/VH,-(f+n)/(f-n),-1,0,0,-2*f*n/(f-n),0],v)}
function proj(m,x,y){const X=m[0]*x+m[4]*y+m[12],Y=m[1]*x+m[5]*y+m[13],w=m[3]*x+m[7]*y+m[15];return[(X/w+1)*VW/2,(1-Y/w)*VH/2,w]}
/* ---- programs ---- */
const VS=`#version 300 es
in vec2 p;uniform mat4 M;uniform vec4 uvr;out vec2 uv;out vec2 q;void main(){q=p;uv=uvr.xy+p*uvr.zw;gl_Position=M*vec4(p,0.,1.);}`;
const HD=`#version 300 es
precision highp float;in vec2 uv;in vec2 q;out vec4 o;uniform sampler2D T;uniform vec4 C;uniform vec4 F;uniform float L;uniform float t;uniform vec4 A;uniform vec4 B;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+17.;a*=.5;}return s;}
`;
const FS={
sprite:`void main(){vec2 u=uv;if(B.x!=0.){float d=u.y-B.y;u.x+=B.x*sign(d)*pow(abs(d),B.z)*(B.w>0.?sin(d*B.w+t):1.);}vec4 c=texture(T,u,L);if(u.x<0.||u.x>1.)c=vec4(0.);c.rgb=mix(c.rgb,F.rgb*c.a,F.a);c.rgb*=C.rgb;o=c*C.a;}`,
shadow:`void main(){vec2 s=vec2(textureSize(T,0));vec2 e=exp2(L)/s;float a=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)a+=textureLod(T,clamp(uv+vec2(i,j)*e*.9,0.,1.),L).a;a/=9.;vec2 g=e*1.6+1e-4;a*=smoothstep(-g.x,g.x,uv.x)*smoothstep(-g.x,g.x,1.-uv.x)*smoothstep(-g.y,g.y,uv.y)*smoothstep(-g.y,g.y,1.-uv.y);o=vec4(F.rgb,1.)*a*C.a;}`,
ink:`void main(){vec4 c=texture(T,uv,L);float s=A.y;float a=c.a*clamp((A.x*(1.+s)-c.r)/s,0.,1.);o=vec4(C.rgb,1.)*a*C.a;}`,
blur:`void main(){vec2 s=vec2(textureSize(T,0));vec2 dx=dFdx(uv*s),dy=dFdy(uv*s);float b=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));float R=exp2(L+b);vec2 e=R/s;vec4 c=vec4(0.);for(int i=0;i<12;i++){float f=(float(i)+.5)/12.,a=float(i)*2.39996;vec2 u=uv+vec2(cos(a),sin(a))*sqrt(f)*e*1.25;vec2 m=step(vec2(0.),u)*step(u,vec2(1.));c+=textureLod(T,clamp(u,0.,1.),max(L+b-1.7,b))*m.x*m.y;}c/=12.;c.rgb=mix(c.rgb,F.rgb*c.a,F.a);c.rgb*=C.rgb;o=c*C.a;}`,
inkb:`void main(){vec2 s=vec2(textureSize(T,0));vec2 e=exp2(L)/s;float a=0.;for(int i=0;i<18;i++){float f=(float(i)+.5)/18.,g=float(i)*2.39996;vec2 u=uv+vec2(cos(g),sin(g))*sqrt(f)*e*1.5;vec2 m=step(vec2(0.),u)*step(u,vec2(1.));vec4 c=textureLod(T,clamp(u,0.,1.),max(L-1.5,0.));a+=c.a*clamp((A.x*(1.+A.y)-c.r)/A.y,0.,1.)*m.x*m.y;}o=vec4(C.rgb,1.)*(a/18.)*C.a;}`,
eyew:`void main(){vec4 c=texture(T,uv);vec2 p=(q-.5)*vec2(1.,A.z);float d=abs(p.y)-A.y*(1.-p.x*p.x/(A.x*A.x));float w=fwidth(d);o=c*(1.-smoothstep(-w,w,d));}`,
solid:`void main(){o=vec4(C.rgb,1.)*C.a;}`,
rays:`void main(){vec2 d=(q-A.xy)*vec2(1.,A.z);float r=length(d),a=atan(d.y,d.x)+t+B.x*r;float w=fwidth(a*A.w);float s=sin(a*A.w);float m=smoothstep(-w,w,s);vec2 h=mat2(.707,.707,-.707,.707)*q*vec2(1.,A.z)*B.y;float dt=(cos(h.x*6.2832)+cos(h.y*6.2832))*.25+.5;float th=smoothstep(.0,.85,r)*.9;m*=mix(1.,smoothstep(th-.12,th+.12,dt),B.z);o=vec4(mix(C.rgb,F.rgb,m),1.)*C.a;}`,
grid:`void main(){vec2 g=q*A.xy+vec2(0.,t);vec2 f=abs(fract(g)-.5),w=fwidth(g);vec2 l=smoothstep(vec2(.5-A.z)-w*1.2,vec2(.5-A.z),f);float m=max(l.x,l.y);vec3 b=mix(C.rgb,B.rgb,q.y);o=vec4(mix(b,F.rgb,m*F.a),1.)*C.a;}`,
whirl:`void main(){vec2 d=q*2.-1.;float r=length(d);if(r>1.)discard;float a=atan(d.y,d.x);float sw=A.x/(r+.18);float n=fb(vec2(cos(a+sw),sin(a+sw))*2.2+vec2(r*5.-t*.7,r*2.));float b=sin((a+sw)*4.+n*3.2+r*8.-t*3.);float b2=sin((a+sw*1.15)*9.+n*6.);vec3 c=mix(vec3(.02,.13,.30),vec3(.02,.46,.68),smoothstep(-.5,.7,b));c=mix(c,vec3(.12,.80,.84),smoothstep(.55,.95,b)*.85);c=mix(c,vec3(.97,.99,.96),smoothstep(.72,.95,b*.72+b2*.36+n*.25)*smoothstep(.2,.42,r));c*=mix(.25,1.,smoothstep(A.y,A.y+.42,r));c=mix(vec3(.02,.02,.03),c,smoothstep(A.y-.02,A.y+.03,r));c*=1.-.75*smoothstep(.86,1.,r);float al=1.-smoothstep(.975,1.,r);o=vec4(c,1.)*al*C.a;}`,
wine:`void main(){float x=q.x*A.z,y=q.y;float s=A.x+(sin(x*9.+t*4.)*.012+sin(x*17.-t*5.3)*.006)*A.y;float a=smoothstep(s-.002,s+.002,y);float e=smoothstep(s+.03,s,y);vec3 c=mix(C.rgb,F.rgb,smoothstep(s,1.,y));c+=e*.22;float n=fb(vec2(x*3.,y*4.-t*.35));c*=.88+.26*n;if(B.x>0.)a*=texture(T,uv).a;o=vec4(c,1.)*a*C.a;}`,
crt:`void main(){vec2 d=q*2.-1.;d*=1.+dot(d.yx,d.yx)*vec2(.035,.02);vec2 u=d*.5+.5;float in_=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);vec2 s=vec2(u.x,1.-u.y);vec3 c=vec3(texture(T,s+vec2(.0022,0)).r,texture(T,s).g,texture(T,s-vec2(.0022,0)).b);vec3 g=textureLod(T,s,4.).rgb;c+=g*.75;float ln=.84+.16*sin(u.y*A.x*6.2832);float m=.90+.10*sin(u.x*A.y*6.2832);c*=ln*m*1.62;c*=1.-.45*pow(length(d*.72),3.);float ed=smoothstep(0.,.012,u.x)*smoothstep(0.,.012,1.-u.x)*smoothstep(0.,.008,u.y)*smoothstep(0.,.008,1.-u.y);o=vec4(c*in_*ed,1.)*C.a;}`,
smoke:`void main(){vec2 p=q*vec2(1.,A.z);vec2 w=vec2(fb(p*2.6+vec2(0.,t*.55)),fb(p*2.6+vec2(5.2,t*.5+1.3)));float n=fb(p*3.1+w*2.3+vec2(0.,t*.9));float m=smoothstep(A.x-A.y,A.x+A.y,q.y+(n-.5)*.75);float dn=smoothstep(.22,.78,n)*.75+.25;o=vec4(mix(F.rgb,C.rgb,dn),1.)*m*C.a*mix(1.,dn,F.a);}`,
smface:`void main(){vec2 p=uv;vec2 w=vec2(fb(p*2.6+vec2(0.,t*.5)),fb(p*2.6+vec2(5.2,t*.42+1.7)))-.5;vec2 w2=vec2(fb(p*7.+w*2.+vec2(3.,t*.8)),fb(p*7.+w*2.+vec2(1.2,t*.7)))-.5;vec2 d=(w*.9+w2*.5)*A.x;float L_=0.,G_=0.;for(int i=0;i<4;i++){float f=float(i)/3.;vec4 c=textureLod(T,p+d*(.4+1.1*f)+vec2(0.,.05*f),5.2);L_+=c.b*c.g;G_+=c.g;}L_/=max(G_,.001);G_/=4.;float n=fb(p*4.+w*3.+vec2(0.,t*.6));vec4 s=texture(T,p+w2*.010);float m=smoothstep(A.y-.10,A.y+.10,n);float sm=G_*clamp(.15+1.5*n,0.,1.)*A.z;float l=mix(clamp(L_*.8+n*.45,0.,1.),pow(s.b,.85),m),al=mix(sm,s.g,m);al*=mix(1.,smoothstep(1.,.70,p.y)*smoothstep(0.,.07,p.x)*smoothstep(1.,.93,p.x),A.w);o=vec4(mix(F.rgb,C.rgb,l),1.)*al*C.a;}`,
circ:`void main(){vec4 c=texture(T,clamp(uv,0.,1.));float d=length(q*2.-1.);o=c*(1.-smoothstep(1.-A.x,1.,d))*C.a;}`,
post:`uniform vec4 P;uniform vec4 Z;void main(){vec2 d=q-.5;vec2 ca=d*P.x;vec3 c=P.x>0.?vec3(texture(T,q+ca).r,texture(T,q).g,texture(T,q-ca).b):texture(T,q).rgb;float v=dot(d*vec2(1.,1.15),d*vec2(1.,1.15));c*=1.-v*P.z;float g=h1(gl_FragCoord.xy*.731+t*61.7)-.5;c+=g*P.y;c=mix(c,Z.rgb,Z.a);o=vec4(c,1.);}`,
blit:`void main(){o=texture(T,q)*C.a;}`};
let vb;function prog(n){if(PR[n])return PR[n];const mk=(ty,s)=>{const x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(n+': '+gl.getShaderInfoLog(x));return x};
 const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,VS));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,HD+FS[n]));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 const u={};for(const x of['M','uvr','T','C','F','L','t','A','B','P','Z'])u[x]=gl.getUniformLocation(p,x);return PR[n]={p,u}}
/* ---- textures ---- */
const TX={};function mkTex(src,w,h,{raw=0,mip=1,t:old}={}){const t=old||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!raw);
 if(src&&src.data)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(src.data.buffer));else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
 if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);for(const x of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,x,gl.CLAMP_TO_EDGE);return t}
async function loadTex(n,url){const b=await createImageBitmap(await(await fetch(url)).blob(),{premultiplyAlpha:'premultiply',colorSpaceConversion:'none'});TX[n]={t:mkTex(b,b.width,b.height),w:b.width,h:b.height};b.close()}
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
function stat(id,w,h,f){if(TX[id])return TX[id];const c=cvs(w,h),x=c.getContext('2d');f(x,w,h);return TX[id]={t:mkTex(c,c.width,c.height),w:c.width,h:c.height}}
const DY={};function dyn(id,w,h,ver,f){let d=DY[id];if(!d){const c=cvs(w,h);d=DY[id]={c,x:c.getContext('2d',{willReadFrequently:true}),v:null,s:{t:null,w:c.width,h:c.height}}}if(d.v!==ver&&!dry){d.x.setTransform(1,0,0,1,0,0);d.x.globalAlpha=1;d.x.clearRect(0,0,w,h);f(d.x,w,h);d.s.t=mkTex(d.c,w,h,{t:d.s.t});d.v=d.s.ver=ver}return d.s}
const FBS={};function fbo(id,w,h,{fl=0,mip=0}={}){let f=FBS[id];if(f&&f.w==w&&f.h==h)return f;const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);const lv=mip?Math.floor(Math.log2(Math.max(w,h)))+1:1;gl.texStorage2D(gl.TEXTURE_2D,lv,fl?gl.RGBA16F:gl.RGBA8,w,h);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);for(const x of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,x,gl.CLAMP_TO_EDGE);
 const b=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return FBS[id]={b,t,w,h,mip}}
let CUR=null;const bind=(f,w,h)=>{CUR=[f,w,h];gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,w,h)};
/* render a whole scene into a texture (a scene inside a photo, a screen, ...) */
const RV={};function rt(id,w,h,f,bg=[0,0,0,0],q=1,once=0){const s={t:null,w,h,flip:1};if(dry){return s}const sv=[CUR,VP,ST,VW,VH,JX,JY],fb=fbo('rt'+id,Math.round(w*SC*q),Math.round(h*SC*q),{mip:1});if(once&&RV[id]===TF&&SUB>0){s.t=fb.t;return s}RV[id]=TF;bind(fb.b,fb.w,fb.h);VW=w;VH=h;ST=[I4()];gl.clearColor(...bg);gl.clear(gl.COLOR_BUFFER_BIT);cam();f();gl.bindTexture(gl.TEXTURE_2D,fb.t);gl.generateMipmap(gl.TEXTURE_2D);[,VP,ST,VW,VH,JX,JY]=sv;bind(...sv[0]);s.t=fb.t;return s}
/* ---- drawing ---- */
const BK=new Map();let bkid=0;
function baked(tx,L,ver,pn,opt){L=+L.toFixed(1);const key=(tx.id??=++bkid)+pn+L.toFixed(1),v=(tx.ver??'')+'|'+(ver??'');let b=BK.get(key);if(b&&b.v===v)return b;const e=opt.e,d=2**Math.max(0,L-1.3);b=b||{...fbo('bk'+key,Math.max(6,Math.ceil(tx.w*(1+2*e)/d)),Math.max(6,Math.ceil(tx.h*(1+2*e)/d)))};const sv=CUR;bind(b.b,b.w,b.h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);raw(pn,tx,FSQ,{uv:[-e,-e,1+2*e,1+2*e],f:'#FFFFFF',c:'#FFFFFF',lod:L,A:opt.A});bind(...sv);b.v=v;BK.set(key,b);return b}
const BL={n:['ONE','ONE_MINUS_SRC_ALPHA'],m:['DST_COLOR','ONE_MINUS_SRC_ALPHA'],s:['ONE','ONE_MINUS_SRC_COLOR'],a:['ONE','ONE']};
function raw(pn,tx,M,o){const P=prog(pn),u=P.u;gl.useProgram(P.p);const b=BL[o.bl||'n'];gl.blendFuncSeparate(gl[b[0]],gl[b[1]],gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniformMatrix4fv(u.M,false,M);
 const c=o.uv||[0,0,1,1];gl.uniform4f(u.uvr,c[0],tx&&tx.flip?1-c[1]:c[1],c[2],tx&&tx.flip?-c[3]:c[3]);if(tx){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx.t);gl.uniform1i(u.T,0)}
 const col=o.c?hex(o.c):[1,1,1];gl.uniform4f(u.C,...col,o.a??1);const f=o.f?hex(o.f):[0,0,0];gl.uniform4f(u.F,...f,o.f?(o.fa??1):0);gl.uniform1f(u.L,o.lod||0);gl.uniform1f(u.t,o.t||0);gl.uniform4f(u.A,...(o.A||[0,0,0,0]));gl.uniform4f(u.B,...(o.B||[0,0,0,0]));gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
/* sprite: x,y,z centre (or anchor ax,ay), w (h follows), s,sx,sy scale, r,rx,ry rotation, sh shadow {x,y,b,a} */
function S(tx,o){if(typeof tx=='string'){if(!TX[tx])throw Error('no texture '+tx);tx=TX[tx]}if((o.a??1)<=.003)return;const w=o.w||tx.w,h=o.h||w*(tx?tx.h/tx.w:1),ax=o.ax??.5,ay=o.ay??.5;
 let m=mul(top(),mT(o.x||0,o.y||0,o.z||0));if(o.rx)m=mul(m,mX(o.rx*D2R));if(o.ry)m=mul(m,mY(o.ry*D2R));if(o.r)m=mul(m,mZ(o.r*D2R));const kx=(o.s??1)*(o.sx??1),ky=(o.s??1)*(o.sy??1);if(!kx||!ky)return;m=mul(m,mS(kx,ky));
 const M=mul(VP,mul(m,mul(mT(-ax*w,-ay*h),mS(w,h))));if(dry){const e=[tx?(tx.id??=++bkid):o.p];for(const c of[[0,0],[1,0],[0,1],[1,1]]){const p=proj(M,...c);e.push(p[0],p[1])}rec.push(e);return}
 if(o.sh){const s=o.sh,e=.12,L=(s.b??4)+Math.log2(Math.max(1,tx.w/w)),ms=mul(mT(s.x??14,s.y??22),m);raw('sprite',baked(tx,L,null,'shadow',{e}),mul(VP,mul(ms,mul(mT(-(ax+e)*w,-(ay+e)*h),mS(w*(1+2*e),h*(1+2*e))))),{a:(s.a??.4)*(o.a??1),f:s.c||'#000000'})}
 if(o.so)return;if(!o.p&&!o.uv&&(o.lod||0)>.35){const e=.3;raw('blur',tx,mul(VP,mul(m,mul(mT(-(ax+e)*w,-(ay+e)*h),mS(w*(1+2*e),h*(1+2*e))))),{...o,uv:[-e,-e,1+2*e,1+2*e]});return}raw(o.p||'sprite',tx,M,o)}
const Q=(p,o)=>S(null,{...o,p});           // procedural quad (needs w and h)
const full=(p,o={})=>{const s=VP,st=ST;ST=[I4()];cam();Q(p,{x:VW/2,y:VH/2,w:VW+4,h:VH+4,...o});VP=s;ST=st};
const hud=f=>{const s=VP,st=ST;ST=[I4()];cam();f();VP=s;ST=st};
/* ---- frame loop ---- */
let SHUT=.62,MINS=4,MAXS=14,FX={};const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r-.5};
function setup(sc=1){SC=sc;cv=document.createElement('canvas');cv.width=2*Math.round(W*SC/2);cv.height=2*Math.round(H*SC/2);gl=cv.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!gl)throw Error('no webgl2');gl.getExtension('EXT_color_buffer_float');gl.getExtension('OES_texture_float_linear');
 vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.enable(gl.BLEND)}
const FSQ=[2,0,0,0,0,2,0,0,0,0,1,0,-1,-1,0,1];
function draw(t,scene,n=0){TF=Math.round(t*FPS)/FPS;const sh=SHUT/FPS,go=u=>{ST=[I4()];VW=W;VH=H;cam();scene(u)};let N=n;FX={};
 if(!N){dry=1;JX=JY=0;rec=[];go(t);const a=rec;rec=[];go(t+sh);const b=rec;dry=0;let D=0,i=0,j=0;while(i<a.length&&j<b.length){const p=a[i],q=b[j];if(p[0]!==q[0]){const l=a.length-i-(b.length-j);if(l>=0)i++;if(l<=0)j++;continue}for(let m=1;m<9;m+=2){const x=p[m],y=p[m+1],d=Math.hypot(q[m]-x,q[m+1]-y);if(d<500&&x>-W&&x<2*W&&y>-H&&y<2*H)D=Math.max(D,d)}i++;j++}N=Math.round(cl(D/4.5,MINS,MAXS))}
 const w=cv.width,h=cv.height,A=fbo('A',w,h),B=fbo('B',w,h,{fl:1});gl.bindFramebuffer(gl.FRAMEBUFFER,B.b);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 for(let s=0;s<N;s++){SUB=s;JX=hal(s+1,2)*2/SC;JY=hal(s+1,3)*2/SC;bind(A.b,w,h);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);FX={};go(t+sh*s/N);gl.bindFramebuffer(gl.FRAMEBUFFER,B.b);gl.viewport(0,0,w,h);raw('blit',{t:A.t},FSQ,{bl:'a',a:1/N})}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);const P=prog('post');gl.useProgram(P.p);gl.uniform4f(P.u.P,FX.ca||0,FX.grain??.055,FX.vig??.42,0);const z=FX.fl||[1,1,1,0];gl.uniform4f(P.u.Z,...z);raw('post',{t:B.t},FSQ,{t:Math.round(t*FPS)%97*.37,bl:'n'});return N}
