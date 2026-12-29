'use strict';
// ジェスターの体と動き（庭に来る少し前に、一度だけ読み込む）
(()=>{
// 数学と骨組み（キャラクターずかんと同じもの）
const V3={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(a[0],a[1],a[2]),nrm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]}};
const M4={id:()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],
 mul(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
 persp(f,a,n,r){const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0]},
 ortho(l,r,b,t,n,f){return[2/(r-l),0,0,0,0,2/(t-b),0,0,0,0,-2/(f-n),0,-(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1]},
 look(e,c,u){const z=V3.nrm(V3.sub(e,c)),x=V3.nrm(V3.cross(u,z)),y=V3.cross(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V3.dot(x,e),-V3.dot(y,e),-V3.dot(z,e),1]},
 trs(p,q,s){const[x,y,z,w]=q,a=s||[1,1,1];return[(1-2*(y*y+z*z))*a[0],2*(x*y+z*w)*a[0],2*(x*z-y*w)*a[0],0,2*(x*y-z*w)*a[1],(1-2*(x*x+z*z))*a[1],2*(y*z+x*w)*a[1],0,2*(x*z+y*w)*a[2],2*(y*z-x*w)*a[2],(1-2*(x*x+y*y))*a[2],0,p[0],p[1],p[2],1]},
 pt:(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]],
 dir:(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2],m[1]*p[0]+m[5]*p[1]+m[9]*p[2],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]],
 inv(m){const o=new Array(16),a=m;const b=[a[0]*a[5]-a[1]*a[4],a[0]*a[6]-a[2]*a[4],a[0]*a[7]-a[3]*a[4],a[1]*a[6]-a[2]*a[5],a[1]*a[7]-a[3]*a[5],a[2]*a[7]-a[3]*a[6],a[8]*a[13]-a[9]*a[12],a[8]*a[14]-a[10]*a[12],a[8]*a[15]-a[11]*a[12],a[9]*a[14]-a[10]*a[13],a[9]*a[15]-a[11]*a[13],a[10]*a[15]-a[11]*a[14]];const d=1/(b[0]*b[11]-b[1]*b[10]+b[2]*b[9]+b[3]*b[8]-b[4]*b[7]+b[5]*b[6]);
  o[0]=(a[5]*b[11]-a[6]*b[10]+a[7]*b[9])*d;o[1]=(a[2]*b[10]-a[1]*b[11]-a[3]*b[9])*d;o[2]=(a[13]*b[5]-a[14]*b[4]+a[15]*b[3])*d;o[3]=(a[10]*b[4]-a[9]*b[5]-a[11]*b[3])*d;o[4]=(a[6]*b[8]-a[4]*b[11]-a[7]*b[7])*d;o[5]=(a[0]*b[11]-a[2]*b[8]+a[3]*b[7])*d;o[6]=(a[14]*b[2]-a[12]*b[5]-a[15]*b[1])*d;o[7]=(a[8]*b[5]-a[10]*b[2]+a[11]*b[1])*d;o[8]=(a[4]*b[10]-a[5]*b[8]+a[7]*b[6])*d;o[9]=(a[1]*b[8]-a[0]*b[10]-a[3]*b[6])*d;o[10]=(a[12]*b[4]-a[13]*b[2]+a[15]*b[0])*d;o[11]=(a[9]*b[2]-a[8]*b[4]-a[11]*b[0])*d;o[12]=(a[5]*b[7]-a[4]*b[9]-a[6]*b[6])*d;o[13]=(a[0]*b[9]-a[1]*b[7]+a[2]*b[6])*d;o[14]=(a[13]*b[1]-a[12]*b[3]-a[14]*b[0])*d;o[15]=(a[8]*b[3]-a[9]*b[1]+a[10]*b[0])*d;return o}};
const Qt={id:()=>[0,0,0,1],ax(a,t){const s=Math.sin(t/2);return[a[0]*s,a[1]*s,a[2]*s,Math.cos(t/2)]},mul:(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]],
 eu(x,y,z){return Qt.mul(Qt.ax([0,1,0],y),Qt.mul(Qt.ax([1,0,0],x),Qt.ax([0,0,1],z)))},
 rot(q,v){const u=[q[0],q[1],q[2]],t=V3.mul(V3.cross(u,v),2);return V3.add(V3.add(v,V3.mul(t,q[3])),V3.cross(u,t))},conj:q=>[-q[0],-q[1],-q[2],q[3]],
 fromTo(a,b){const d=V3.dot(a,b);if(d<-.99999)return[1,0,0,0];const c=V3.cross(a,b),q=[c[0],c[1],c[2],1+d],l=Math.hypot(...q);return q.map(x=>x/l)},
 slerp(a,b,t){let d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3],s=1;if(d<0){s=-1;d=-d}const o=a.map((x,i)=>x*(1-t)+b[i]*s*t),l=Math.hypot(...o);return o.map(x=>x/l)},
 basis(x,y,z){const t=x[0]+y[1]+z[2];let q;if(t>0){const s=Math.sqrt(t+1)*2;q=[(y[2]-z[1])/s,(z[0]-x[2])/s,(x[1]-y[0])/s,s/4]}else if(x[0]>y[1]&&x[0]>z[2]){const s=Math.sqrt(1+x[0]-y[1]-z[2])*2;q=[s/4,(y[0]+x[1])/s,(z[0]+x[2])/s,(y[2]-z[1])/s]}else if(y[1]>z[2]){const s=Math.sqrt(1+y[1]-x[0]-z[2])*2;q=[(y[0]+x[1])/s,s/4,(z[1]+y[2])/s,(z[0]-x[2])/s]}else{const s=Math.sqrt(1+z[2]-x[0]-y[1])*2;q=[(z[0]+x[2])/s,(z[1]+y[2])/s,s/4,(x[1]-y[0])/s]}return q}};
const{add,sub,mul,dot,cross,len,nrm}=V3,S=Math.sin,C=Math.cos,PI=Math.PI,TAU=PI*2,lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,sm=t=>{t=cl(t);return t*t*(3-2*t)},ss=(a,b,x)=>sm((x-a)/(b-a)),lerp3=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)],lerpN=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),E=Qt.eu,QM=Qt.mul,QR=Qt.rot,QC=Qt.conj,I0=[0,0,0,1];
class Rig{
 constructor(mesh){this.mesh=mesh;const B=mesh.meta.bones;this.n=B.length;this.ix={};B.forEach((b,i)=>this.ix[b[0]]=i);this.par=B.map(b=>b[1]);this.bind=B.map(b=>b[2]);this.wp=B.map(b=>b[2].slice());this.wq=B.map(()=>[0,0,0,1]);this.bones=new Float32Array(56*12)}
 fk(i,q,ex){const p=this.par[i];if(p<0){this.wp[i]=ex||[0,0,0];this.wq[i]=q||[0,0,0,1];return}const o=sub(this.bind[i],this.bind[p]);this.wp[i]=add(this.wp[p],QR(this.wq[p],ex?add(o,ex):o));this.wq[i]=q?QM(this.wq[p],q):this.wq[p].slice()}
 // 骨の行列を、置き場所（at, yaw, 伸び縮み）と合わせて書き出す
 out(at,yaw,sq=1){const c=Math.cos(yaw),s=S(yaw),xz=1/Math.sqrt(sq),o=this.bones;for(let i=0;i<this.n;i++){const m=M4.trs([0,0,0],this.wq[i]),b=this.bind[i],w=this.wp[i];const t=[w[0]-(m[0]*b[0]+m[4]*b[1]+m[8]*b[2]),w[1]-(m[1]*b[0]+m[5]*b[1]+m[9]*b[2]),w[2]-(m[2]*b[0]+m[6]*b[1]+m[10]*b[2])];
   const r=[[m[0]*xz,m[4]*xz,m[8]*xz,t[0]*xz],[m[1]*sq,m[5]*sq,m[9]*sq,t[1]*sq],[m[2]*xz,m[6]*xz,m[10]*xz,t[2]*xz]];for(let k=0;k<4;k++){o[i*12+k]=c*r[0][k]+s*r[2][k]+(k===3?at[0]:0);o[i*12+4+k]=r[1][k]+(k===3?at[1]:0);o[i*12+8+k]=-s*r[0][k]+c*r[2][k]+(k===3?at[2]:0)}}}
}
function row(o,i,p,q,s){const m=M4.trs(p,q,[s,s,s]);o.set([m[0],m[4],m[8],m[12],m[1],m[5],m[9],m[13],m[2],m[6],m[10],m[14]],i*12)}
// ---------- 描画の土台：ゲームの街の中に、演出のための登場人物と効果を重ねる ----------
const ZS=.072,O=[0,0,0],NB=56,NOCUT=[0,0,0,99],INK=[.0706,.0471,.1020]; // ずかんの1単位の大きさ、噴水の真ん中
const z2w=p=>[O[0]+p[0]*ZS,O[1]+p[1]*ZS,O[2]+p[2]*ZS],w2z=p=>[(p[0]-O[0])/ZS,(p[1]-O[1])/ZS,(p[2]-O[2])/ZS],g2z=(x,y,z)=>[x/ZS,y/ZS,z/ZS];
const H3='#version 300 es\nprecision highp float;precision highp int;\n';
const TVS=l=>H3+(l?'#define LINE\n':'')+`layout(location=0) in vec4 aP;layout(location=1) in vec4 aN;layout(location=2) in vec4 aC;layout(location=3) in vec2 aT;layout(location=4) in uvec4 aB;layout(location=5) in vec4 aW;layout(location=6) in uvec4 aM;
uniform vec4 uB[${NB*3}];uniform vec3 uOff,uSc;uniform mat4 uVP;uniform vec3 uEye;
#ifdef LINE
uniform float uLine;
#endif
out vec3 vP,vN,vR;out vec4 vC;out vec2 vT;flat out int vM;flat out float vS;
void main(){vec3 p=aP.xyz*uSc+uOff,n=aN.xyz;vR=p;mat3x4 m=mat3x4(0.);for(int i=0;i<4;i++){int b=int(aB[i])*3;m+=aW[i]*mat3x4(uB[b],uB[b+1],uB[b+2]);}
 vec3 w=vec4(p,1.)*m;n=normalize(vec4(n,0.)*m);w=w*${ZS}+vec3(${O.map(x=>x.toFixed(1))});vC=aC;vT=aT;vM=int(aM.x);vS=aP.w;vP=w;vN=n;
#ifdef LINE
 float d=distance(uEye,w);float t=aN.w*uLine*clamp(d*.31+.42,.40,2.4)*${ZS};w+=n*t;vec3 v=normalize(w-uEye);gl_Position=uVP*vec4(w+v*t*(vM==2?1.6:1.),1.);if(aN.w<=0.)gl_Position=vec4(2.,2.,2.,1.);
#else
 gl_Position=uVP*vec4(w,1.);
#endif
}`;
const TD=H3+`layout(location=0) in vec4 aP;layout(location=4) in uvec4 aB;layout(location=5) in vec4 aW;uniform vec4 uB[${NB*3}];uniform vec3 uOff,uSc;uniform mat4 uVP;
void main(){vec3 p=aP.xyz*uSc+uOff;mat3x4 m=mat3x4(0.);for(int i=0;i<4;i++){int b=int(aB[i])*3;m+=aW[i]*mat3x4(uB[b],uB[b+1],uB[b+2]);}vec3 w=vec4(p,1.)*m;gl_Position=uVP*vec4(w*${ZS}+vec3(${O.map(x=>x.toFixed(1))}),1.);}`;
const HAZE=`vec3 haze(vec3 c){float d=length(vP-uEye),f=1.-exp(-pow(d*uFog.w,1.5));return mix(c,tone(mix(uSkyH,uFog.rgb,.5)),f);}
`;
const TFS=()=>GLSL_COMMON+LIGHT+`uniform mat4 uSMs;`+W_LAMP+`in vec3 vP,vN,vR;in vec4 vC;in vec2 vT;flat in int vM;flat in float vS;out vec4 o;
`+HAZE+`uniform sampler2D uAt;uniform vec3 uInk,uGl,uWL,uKey,uRimD,uPC,uTn;uniform float uFd;uniform vec4 uMk,uCut,uRK,uPL,uSil,uSpl,uCrk;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);if(!gl_FrontFacing)N=-N;
if(uFd<.999&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>=uFd)discard; if(uCut.w<90.){float cd=dot(vR,uCut.xyz)-uCut.w;if(cd>0.)discard;if(cd>-.13){o=vec4(mix(vec3(1.,.72,.30),vec3(1.,.98,.90),smoothstep(-.10,-.03,cd)),1.);return;}}
 vec4 tx=texture(uAt,vT);vec3 b=vC.rgb*tx.rgb;float ao=vC.a;int M=vM;float glo=0.,spl=0.;
 if(M==7){b=max(b.r,max(b.g,b.b))<.16?uInk:b*uGl;o=vec4(mix(b,uSil.rgb,uSil.a*.0),1.);return;}
 if(M==12)b=mix(b,b*uMk.rgb,smoothstep(.70,.80,min(vC.r,min(vC.g,vC.b))));
 vec3 em=vec3(0.);
 vec4 sq=uSMs*vec4(vP+N*.010,1.);float nl=dot(N,uKey),sh=smoothstep(.12,.88,shad(sq)),nv=max(dot(N,V),0.);sh=mix(1.,sh,uRK.a>9.?0.:1.);
 float k=nl*.5+.5,aoK=mix(.62,1.,smoothstep(.15,.85,ao));vec3 t1=vec3(.875,.785,.815),t2=vec3(.95,.92,.95);float soft=.045,edge=.50,rim=.30;
 if(M==4){t1=vec3(.895,.785,.760);t2=vec3(1.04,1.03,1.02);soft=.06;edge=.44;}
 if(M==5){t1=vec3(.70,.66,.76);soft=.05;}
 if(M==6)t1=vec3(.80,.70,.71);
 if(M==8){t1=vec3(.86,.86,.95);t2=vec3(.94,.94,1.);soft=.14;edge=.42;rim=.5;aoK=mix(.8,1.,ao);}
 if(M==11){t1=vec3(.60,.54,.78);t2=vec3(.92,.88,1.05);soft=.06;edge=.52;rim=.34;}
 if(M==12){t1=vec3(.74,.70,.86);t2=vec3(.94,.90,1.02);soft=.05;edge=.50;rim=.30;aoK=mix(.55,1.,smoothstep(.1,.8,ao));}
 k*=aoK;float lit=smoothstep(edge-soft,edge+soft,k)*sh,deep=smoothstep(.30,.10,k);vec3 sc=b*t1;sc=mix(sc,sc*t2*.86,deep);sc*=mix(.86,1.,smoothstep(.1,.6,ao));float band=lit*(1.-lit)*4.;vec3 lc=b*vec3(1.02,1.008,1.008);
 lc*=1.+.022*sin(vR.x*2.1+vR.y*1.3+vS*9.)*sin(vR.y*1.7-vR.z*2.3);lc=mix(lc,lc*vec3(1.02,1.003,.985),smoothstep(.6,1.,k));vec3 c=mix(sc,lc,lit);c*=1.-band*vec3(.0,.035,.03);
 if(M==5){vec3 R=reflect(-V,N);float s=smoothstep(.02,.10,R.y+.25*R.x)*(1.-smoothstep(.32,.40,R.y+.25*R.x)),s2=smoothstep(.55,.62,R.y-.2*R.x);c=mix(c,c*1.18+.05,s*.75);c=mix(c,vec3(1.),s2*.35);c*=mix(.86,1.,smoothstep(-.6,-.1,R.y));}
 if(M==6){vec3 H=normalize(uKey+V);float s=pow(max(dot(N,H),0.),38.);c+=vec3(.16,.13,.10)*smoothstep(.35,.6,s)*lit;}
 if(M==11){vec3 H=normalize(uKey+V);float s=pow(max(dot(N,H),0.),26.);c+=vec3(.20,.17,.32)*smoothstep(.30,.62,s)*mix(.35,1.,lit);vec3 R=reflect(-V,N);c+=vec3(.12,.09,.24)*smoothstep(.30,.75,1.-nv)*smoothstep(-.2,.6,R.y+.3*R.x)*smoothstep(.3,.8,ao);}
 if(M==12&&uMk.a>0.){vec3 H=normalize(uKey+V);float s=pow(max(dot(N,H),0.),30.);vec3 R=reflect(-V,N);c+=(vec3(.34,.31,.34)*smoothstep(.30,.60,s)*mix(.4,1.,lit)+vec3(.16,.13,.22)*smoothstep(.50,.62,R.y-.3*R.x)*smoothstep(.95,.70,R.y))*uMk.a;}
 float fr=pow(1.-nv,3.2),up=smoothstep(-.35,.55,nl);c+=(vec3(1.,.96,.93)-c)*fr*rim*up*smoothstep(.25,.8,ao)*mix(.45,1.,sh);c=mix(c,vec3(1.),glo*.9);
 c=c*mix(uWL,max(uWL,vec3(.98))*1.06,spl)+b*lamps(vP,N)*.30;
 // 逆光のふちの光と、魔法の光
 float rr=smoothstep(.36,.70,pow(1.-nv,1.9)*(.30+1.05*clamp(dot(N,uRimD)*.55+.55,0.,1.)));c+=uRK.rgb*rr*min(uRK.a,4.)*smoothstep(.10,.55,ao)*mix(.16,1.,smoothstep(-.60,.10,N.y));
 if(uPL.w>0.){vec3 d=uPL.xyz-vP;float r=length(d),q=max(dot(N,d/r)*.62+.38,0.);c+=(b*.75+.10)*uPC*smoothstep(.12,.46,q)*(.35+.65*smoothstep(.40,.62,q))/(1.+r*r/(uPL.w*uPL.w))*mix(.4,1.,ao);}
 c=mix(c,uSil.rgb,uSil.a);o=vec4(haze(c+em)*uTn,1.);}`;
const TFL=()=>GLSL_COMMON+LIGHT+`uniform mat4 uSMs;`+W_LAMP+`in vec4 vC;in vec2 vT;flat in int vM;in vec3 vP,vN,vR;flat in float vS;out vec4 o;`+HAZE+`uniform sampler2D uAt;uniform float uFd;uniform vec4 uCut,uSil;uniform vec3 uWL,uTn;
void main(){if(uFd<.999&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>=uFd)discard;if(dot(vR,uCut.xyz)>uCut.w)discard;vec3 b=vC.rgb*texture(uAt,vT).rgb;vec3 c=mix(b*b*vec3(.50,.34,.36),vec3(.25,.155,.150),.50);if(vM==8)c=vec3(.34,.29,.36);c=mix(c,b*vec3(.72,.62,.64),.55*smoothstep(4.5,12.,distance(uEye,vP)));c=mix(c*mix(vec3(1.),uWL,.8),uSil.rgb*.8,uSil.a);o=vec4(haze(c)*uTn,1.);}`;
const FNO=H3+`void main(){}`,VQ='';
// シェーダーは、まとめて頼んでおいて、できたものから使う（待っている間も画面が止まらない）
class Progs{
 constructor(g){this.g=g;this.L=[];this.ext=g.getExtension('KHR_parallel_shader_compile')}
 add(n,v,f){const g=this.g,p=g.createProgram(),s=[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]].map(([t,x])=>{const h=g.createShader(t);g.shaderSource(h,x);g.compileShader(h);g.attachShader(p,h);return h});g.linkProgram(p);this.L.push({n,p,s});return this}
 busy(){return this.ext?this.L.some(q=>!q.u&&!this.g.getProgramParameter(q.p,this.ext.COMPLETION_STATUS_KHR)):false}
 done(q){const g=this.g;if(q.u)return;if(!g.getProgramParameter(q.p,g.LINK_STATUS))throw new Error(q.n+': '+(q.s.map(h=>g.getShaderInfoLog(h)).join('\n')||g.getProgramInfoLog(q.p)));const u={},n=g.getProgramParameter(q.p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(q.p,i).name;u[a.replace('[0]','')]=g.getUniformLocation(q.p,a)}q.u=u;for(const h of q.s)g.deleteShader(h);this[q.n]={p:q.p,u}}
 // ひとつずつ仕上げる。全部できたら true
 next(){const q=this.L.find(q=>!q.u);if(!q)return true;this.done(q);return!this.L.some(q=>!q.u)}
 free(){for(const q of this.L)this.g.deleteProgram(q.p);this.L=[]}
}
const loadMesh=async(gl,src)=>{const m=src.meta,z=Uint8Array.from(atob(src.data),c=>c.charCodeAt(0)),raw=new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
 const ST=32,n=m.nv,V=new Uint8Array(n*ST),D=new DataView(V.buffer);for(let k=0;k<ST;k++){const wide=k<8||(k>=16&&k<20);if(wide){if(k%2)continue;let pr=0;for(let i=0;i<n;i++){const q=raw[k*n+i]|raw[(k+1)*n+i]<<8,d=(q>>>1)^-(q&1);pr=(pr+d)&65535;D.setUint16(i*ST+k,pr,true)}}else{let pr=0;for(let i=0;i<n;i++){pr=(pr+raw[k*n+i])&255;V[i*ST+k]=pr}}if(k%8===7)await new Promise(r=>setTimeout(r))}
 const ni=m.ni,I=new Uint32Array(ni),b=n*ST;let pr=0;for(let i=0;i<ni;i++){const q=(raw[b+i]|raw[b+ni+i]<<8|raw[b+2*ni+i]<<16|raw[b+3*ni+i]<<24)>>>0;pr+=(q>>>1)^-(q&1);I[i]=pr}
 const va=gl.createVertexArray();gl.bindVertexArray(va);const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,V,gl.STATIC_DRAW);const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);
 const A=(l,s,t,nm,o)=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,t,nm,ST,o)};A(0,4,gl.SHORT,true,0);A(1,4,gl.BYTE,true,8);A(2,4,gl.UNSIGNED_BYTE,true,12);A(3,2,gl.UNSIGNED_SHORT,true,16);gl.enableVertexAttribArray(4);gl.vertexAttribIPointer(4,4,gl.UNSIGNED_BYTE,ST,20);A(5,4,gl.UNSIGNED_BYTE,true,24);gl.enableVertexAttribArray(6);gl.vertexAttribIPointer(6,4,gl.UNSIGNED_BYTE,ST,28);gl.bindVertexArray(null);return{meta:m,va,bufs:[vb,ib]}};
const canvasTex=(gl,cv,o={})=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE10);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!o.pre);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,cv);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t};
// 衣装の柄（ひし形など）
const suit=(px=1024)=>{const c=document.createElement('canvas');c.width=c.height=px;const g=c.getContext('2d');g.scale(px/2048,px/2048);g.fillStyle='#fff';g.fillRect(0,0,2048,2048);const dia=(x,y,w,h)=>{g.beginPath();g.moveTo(x,y-h);g.lineTo(x+w,y);g.lineTo(x,y+h);g.lineTo(x-w,y);g.closePath()};
 g.save();g.beginPath();g.rect(0,0,508,2048);g.clip();g.fillStyle='#8f1833';g.fillRect(0,0,512,2048);const W=102.4,H=128;for(let j=0;j<=8;j++)for(let i=0;i<=5;i++){dia(i*W,j*H*2,W/2,H);g.fillStyle='#2b2439';g.fill()}g.strokeStyle='rgba(226,184,94,.80)';g.lineWidth=3.5;g.beginPath();for(let k=-22;k<30;k++){g.moveTo(k*W,0);g.lineTo(k*W+2048/(H*2)*W,2048);g.moveTo(k*W,0);g.lineTo(k*W-2048/(H*2)*W,2048)}g.stroke();g.restore();
 g.save();g.beginPath();g.rect(516,0,504,2048);g.clip();const q=g.createLinearGradient(0,0,0,2048);q.addColorStop(0,'#5c0f25');q.addColorStop(1,'#8c1a34');g.fillStyle=q;g.fillRect(512,0,512,2048);for(let j=0;j<17;j++)for(let i=0;i<5;i++){const x=512+i*128+(j%2?64:0),y=j*128+40;g.save();g.translate(x,y);g.fillStyle='rgba(38,8,24,.34)';for(let k=0;k<6;k++){g.rotate(PI/3);g.beginPath();g.moveTo(0,-6);g.quadraticCurveTo(17,-26,0,-46);g.quadraticCurveTo(-17,-26,0,-6);g.fill()}g.restore()}g.restore();
 g.save();g.beginPath();g.rect(1028,0,504,1020);g.clip();g.fillStyle='#8a1a34';g.fillRect(1024,0,512,1024);for(let j=0;j<14;j++)for(let i=0;i<9;i++){dia(1024+i*64+(j%2?32:0),j*80,26,68);g.fillStyle='rgba(44,8,26,.42)';g.fill();dia(1024+i*64+(j%2?32:0),j*80,5,9);g.fillStyle='#d9ae52';g.fill()}g.restore();return c};
// ---------- ジェスター：姿の作り方と、体の動き（キャラクターずかんから） ----------
// 行きすぎてから止まる／ためてから出る
const back=(t,o=1.9)=>{t=cl(t);const u=t-1;return 1+(o+1)*u*u*u+o*u*u},zz=(t,f=2.2,d=4.5)=>{t=cl(t);return 1-Math.exp(-d*t)*C(TAU*f*t)*(1-t)};
const kf=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const a=K[i-1],b=K[i],u=(t-a[0])/(b[0]-a[0]),e=b[2]==='b'?back(u):b[2]==='l'?u:b[2]==='i'?u*u*u:b[2]==='o'?1-Math.pow(1-u,3):b[2]==='q'?1-(1-u)*(1-u):sm(u);return Array.isArray(a[1])?a[1].map((v,k)=>lerp(v,b[1][k],e)):lerp(a[1],b[1],e)}return K[K.length-1][1]};
// 指 [人差し指 根もと, 先, ほかの指 根もと, 先, 親指]
const FIST=[1.35,1.55,1.40,1.60,.85],GRIP=[1.18,1.40,1.22,1.45,.75],REST=[.32,.42,.42,.52,.10],OPEN=[-.08,.10,.02,.12,-.35],SPREAD=[-.12,.02,.12,.08,-.55],CLAW=[.10,.42,.22,.50,-.30];
// 杖をにぎる：h の高さをにぎる。杖は p に立ち、q だけかたむく
const staff=(p,h,s,o={})=>{const q=o.q||I0,up=QR(q,[0,1,0]),x=s==='L'?1:-1,N=nrm(o.n||[-x,0,.35]),D=nrm(cross(up,N).map(v=>v*x*(o.flip?-1:1)));const g=add(p,mul(up,h));return{t:sub(sub(g,mul(D,.82)),mul(N,.42)),d:D,n:N,k:GRIP,p:o.p||[x*.9,-.25,-.9],hd:[h,s,o]}};
const onStaff=(c,h)=>staff(c.p,h[0],h[1],{...h[2],q:c.q});
// 手の位置 g を先に決めて、そこに杖を通す（u: 杖の向き、h: にぎる所）
const held=(g,u,h,o={})=>{const q=Qt.fromTo([0,1,0],nrm(u)),p=sub(g,mul(nrm(u),h));return{R:staff(p,h,'R',{...o,q}),cane:{p,q}}};
const ARM=(s)=>{const x=s==='L'?1:-1;return{t:[5.7*x,17.2,1.0],d:[-.1*x,-1,.28],n:[-x,.04,-.1],k:REST,p:[x*.9,-.1,-.9]}};
const ST=(o={})=>({root:[0,-.16,0],hips:[0,0,0],spine:[0,0,0],chest:[0,0,0],neck:[0,0,0],head:[.10,0,0],fL:[2.15,1.30,.35,0,.26,0],fR:[-2.35,1.30,-.35,0,-.34,0],kL:[.42,0,1],kR:[-.42,0,1],off:[0,0,0],tilt:[0,0],yw:0,ay:0,hs:1,L:ARM('L'),R:ARM('R'),cane:null,mask:'calm',bud:0,look:1,sq:1,wind:1,...o});
// ふたつの姿をまぜる。w は行きすぎてもよい。足は wf で、地面をまたいで動く
const VK=['root','hips','spine','chest','neck','head','kL','kR','off','tilt'],SK=['yw','hs','sq','ay','look','wind'];
const hand=(a,b,w)=>{const u=cl(w),d=len(sub(b.t,a.t)),p=lerp3(a.p,b.p,u),t=add(lerp3(a.t,b.t,w),mul(nrm(p),S(PI*u)*Math.min(2.4,d*.17)));return{t,d:lerp3(a.d,b.d,u),n:add(lerp3(a.n,b.n,u),[0,0,.02]),k:[0,1,2,3,4,5].map(i=>lerp(a.k[i]||0,b.k[i]||0,u)),p,s:lerp(a.s||1,b.s||1,w)}};
const mixP=(F,P,w,wf=w)=>{if(w>=1&&wf>=1&&w===1)return P;const o={...P},v=cl(wf);for(const k of VK)o[k]=lerpN(F[k],P[k],w);for(const k of SK)o[k]=lerp(F[k],P[k],w);
 for(const s of'LR'){const a=F['f'+s],b=P['f'+s],f=lerpN(a,b,v),d=Math.hypot(a[0]-b[0],a[2]-b[2]);f[1]+=S(PI*v)*Math.min(2.6,d*.42);o['f'+s]=f}
 const c=F.cane&&P.cane?{p:lerp3(F.cane.p,P.cane.p,w),q:Qt.slerp(F.cane.q||I0,P.cane.q||I0,w)}:P.cane;o.cane=c;for(const s of'LR'){const a=F[s],b=P[s],A=a.hd&&c&&F.cane?onStaff(c,a.hd):a,B=b.hd&&c?onStaff(c,b.hd):b;o[s]=hand(A,B,w);if(b.hd&&w>=1)o[s].hd=b.hd}return o};
// 姿をつないでいく [始まり, 長さ, 姿, 動きかた]
const run=(e,P,K)=>{for(const[t,d,Q,z]of K){const u=(e-t)/d;if(u<=0)break;P=u>=1&&!z?Q:mixP(P,Q,z?z(cl(u)):sm(u),sm(cl(u)*1.15))}return P};
// ゆれる骨 [名前, 先までの向き, もどる強さ, 下へたれる強さ, 空気抵抗, 風の受けかた]
const EYE=[.648,1.568,1.05],MC=[0,28.2,.65],ORD=['calm','joy','sad','wow','wink','blue','rage'],VAR={calm:{mk:[1,1,1,0],c:[1,.93,.78],d:[.75,.08,.20]},joy:{mk:[1,.74,.27,1],c:[1,.80,.30],d:[.80,.07,.18]},sad:{x:'calm',mk:[.25,.34,.84,.9],glw:[.55,.95,1.7],c:[.60,.85,1],d:[.20,.28,.75]},wow:{x:'calm',mk:[1,1,1,.25],c:[1,.86,.35],d:[.30,.22,.62]},wink:{mk:[.76,.08,.17,1],c:[1,.80,.32],d:[.85,.08,.20]},blue:{x:'calm',mk:[.15,.13,.21,1.2],ink:[1,.80,.36],c:[.50,.68,1],d:[.12,.16,.55]},rage:{mk:[.21,.10,.16,.9],glw:[1,.50,.22],c:[1,.50,.18],d:[.80,.04,.12]}};
const tip=(B,ix,n,to)=>sub(typeof to==='string'?B[ix[to]]:to,B[ix[n]]);
class Jester{
 constructor(who,mesh,id){this.who=who;this.mesh=mesh;this.id=id;const R=this.rig=new Rig(mesh),ix=R.ix,B=R.bind;this.bones=R.bones;this.kind='tall';this.gk=1;this.see=null;this.dim=0;this.hatOn=true;this.at=[0,0,0];this.yaw=0;this.t=Math.random()*20;this.pose='idle';this.w=1;this.e=9;this.props=new Map();this.em=null;this.emS=0;this.info={};this.lx=0;this.ly=0;this.mask='calm';this.bud=0;this.fl=null;this.top=33.4;this.fy=28.0;this.fbw=13;this.fbh=12.5;this.wide=19;this.fov=.62;this.pit=-.085;this.wd=1;
  this.face={geo:[1,1,1,1],eyeR:[0,0,1,1],eyeL:[0,0,1,1],brow:[0,0,0,0],mouth:[8,1,0,1],gaze:[0,0],blush:0};this.hc=mesh.meta.hc;this.hk=mesh.meta.hk;this.headM=M4.id();
  this.arms=['L','R'].map(s=>{const a=B[ix['arm'+s]],b=B[ix['fore'+s]],h=B[ix['hand'+s]],d=nrm(sub(b,a)),e=nrm(sub(h,b)),x=s==='L'?1:-1;const z=nrm(sub([0,0,1],mul(e,e[2]))),c=cross(e,z),I=mul(c,c[0]*x<0?1:-1);return{s,x,u:len(sub(b,a)),v:len(sub(h,b)),d,e,z,I,za:nrm(sub([0,0,1],mul(d,d[2])))}});
  this.legs=['L','R'].map(s=>{const a=B[ix['leg'+s]],b=B[ix['shin'+s]],f=B[ix['foot'+s]];return{s,u:len(sub(b,a)),v:len(sub(f,b)),d:nrm(sub(b,a)),e:nrm(sub(f,b)),f}});
  const sp=[['hnL2',[4.2,-2.7,.94],.20,.10,.16,.35],['hnR2',[-4.2,-2.7,.94],.20,.10,.16,.35],['jab',[0,-3,.6],.16,.45,.18,.3]];for(const k of'ABCD'){const n=i=>'tl'+k+i,end=add(B[ix[n(3)]],mul(sub(B[ix[n(3)]],B[ix[n(2)]]),1.06));sp.push([n(1),tip(B,ix,n(1),n(2)),.17,.78,.20,.5],[n(2),tip(B,ix,n(2),n(3)),.105,.85,.16,.9],[n(3),sub(end,B[ix[n(3)]]),.075,.88,.14,1.2])}
  for(const k of'AB'){const n=i=>'cp'+k+i;sp.push([n(1),tip(B,ix,n(1),n(2)),.12,.80,.17,1.1],[n(2),tip(B,ix,n(2),n(3)),.075,.86,.14,1.6],[n(3),k==='A'?[1.2,-7,-1]:[.5,-7.2,-1.7],.055,.88,.12,2.1])}
  this.film=()=>ST({});this.sw=sp.map(([n,d,k,g,r,w])=>({n,i:ix[n],d,L:len(d),k,g,r,w,leg:n[0]==='t'||n[0]==='c',x:null,o:null}));this.spI=new Set(this.sw.map(q=>q.i));this.loc=null;this.str=new Map();this.sqx=0;this.sqv=0;this.hx=0;this.hv=0;this.ln=[0,0,0];this.lv=[0,0,0];this.vy=0;this.om=0;this.hs=0;this.lp={};this.ms={on:0,worn:'calm',wp:null,M:{},a:.2,w:.42,R:1,c:[.3,24.6,-3.2],lost:null};this.cz=1;this.cy=0;this.ck=0;this.grp=[];const pa=R.par;for(let i=0;i<R.n;i++){for(let j=i;j>=0;j=pa[j]){if(j===ix.handL){this.grp[i]=['L',j];break}if(j===ix.handR){this.grp[i]=['R',j];break}if(j===ix.head){this.grp[i]=['H',j];break}}}this.step(0,null)}

 show(g){return this.hid||g==='mask'||g.startsWith('mk_')||g.startsWith('pt_')?false:g==='void'?this.ms.worn===null&&(!this.ms.wp||this.ms.wp.from===null):g==='budO'?this.bud>.5:g==='budC'?this.bud<=.5:g==='bloom'?this.fl==='w':g==='bloomB'?this.fl==='b':true}
 set(n){if(this.loc){const l={...this.loc};l.yw=Math.atan2(S(l.yw),C(l.yw));this.from=l}this.pose=n;this.w=n==='enter'?1:0;this.e=0;this.stx=0;delete this['st1'];delete this['st-1'];if(n!=='enter')this.sqv-=1.6}
 // ---- 変面：かぶっている仮面と、輪になって浮かぶ仮面
 look(n){const V=VAR[n]||VAR.calm;if(this.eyeC)return{mk:V.mk,ink:V.ink,glw:this.eyeC.map(x=>x*this.gk)};return{mk:V.mk,ink:V.ink,glw:V.glw&&this.gk!==1?V.glw.map(x=>x*this.gk):V.glw||(this.gk!==1?[this.gk,this.gk,this.gk]:undefined)}}
 act(face){const o={id:0,mesh:this.mesh,bones:face?this.bones:new Float32Array(NB*12),noShadow:!face,hc:this.hc,hk:this.hk,headM:this.headM,face:this.face,v:'calm',x:'calm',show:g=>g==='mask'||g==='pt_'+o.v||g==='mk_'+o.x};return o}
 masks(){const m=this.ms,L=[],go=(o,v,x)=>{o.v=v;o.x=x||VAR[v].x||v;Object.assign(o,this.look(v));o.atlas=this.atlas;o.fx=this.fx;o.headM=this.headM;L.push(o)};if(!m.F){m.F=this.act(1);m.F2=this.act(1);m.F2.noShadow=true}
  if(!this.hid){const w=m.wp;if(w){const n=nrm([w.n[0],w.n[1],0]),h=1.62*Math.abs(n[0])+2.10*Math.abs(n[1]),c=n[1]*28.25,k=c-h+2*h*w.k;m.F.cut=[n[0],n[1],0,k];go(m.F,w.to);if(w.from!==null){m.F2.cut=[-n[0],-n[1],0,-k];go(m.F2,w.from)}}else if(m.worn!==null){m.F.cut=null;go(m.F,m.worn,null)}}
  if(!m.solo)for(const n of ORD){const q=m.M[n];if(q&&q.s>.02&&(n!==m.worn||m.all)){q.o||(q.o=this.act(0));row(q.o.bones,this.rig.ix.head,sub(q.p,QR(q.q,mul(MC,q.s))),q.q,q.s);go(q.o,n)}}return L}
 fan(on){const m=this.ms;m.on=on;if(on){m.R=1;m.w=.42;m.a=.2;ORD.forEach((n,i)=>{const q=m.M[n]||(m.M[n]={});if(n!==m.lost||m.all){Object.assign(q,{p:this.slot(i).p,q:this.slot(i).q,s:0,v:[0,0,0],sp:-3,sv:0,st:'slot',d:.05+i*.055,pop:0})}})}}
 slot(i){const m=this.ms;if(m.fn)return m.fn(i,m);const a=m.a+i/ORD.length*TAU,x=C(a),y=S(a),R=m.R,c=m.c;let ro=Math.atan2(x,y);const p=this.W([c[0]+8.0*x*R,c[1]+8.4*y*R+.25*S(this.t*1.7+i),c[2]]);return{p,q:QM(Qt.ax([0,1,0],this.yaw),E(-.10,x*.28,-ro*.42))}}
 fpos(){const h=this.rig.ix.head;return{p:this.bn('head',sub(MC,this.rig.bind[h])),q:QM(QM(Qt.ax([0,1,0],this.yaw),this.mv.q),this.rig.wq[h])}}
 // はぎ取る：いまの仮面を、手の先へほうり投げる
 rip(q0){const m=this.ms,n=m.worn;if(n===null)return;const F=this.fpos(),q=m.M[n]||(m.M[n]={});Object.assign(q,{p:F.p,q:F.q,s:1,v:q0?[0,14,-6]:this.D([26,15,8]),sp:0,sv:q0?16:24,st:'slot',d:0,pop:1});m.lost=n;m.worn=null;m.wp=null}
 take(n,dur){const q=this.ms.M[n];if(!q)return this.put(n);q.st='fly';q.t=0;q.dur=dur;q.p0=q.p;q.q0=q.q;this.vf.twinkle(q.p,5,1.4)}
 put(n,quick){const m=this.ms,o=m.worn;if(o!==null&&o!==n){const F=this.fpos(),q=m.M[o]||(m.M[o]={});Object.assign(q,{p:F.p,q:F.q,s:quick?.6:1,v:quick?[0,0,0]:this.D([Fx.R(-16,16),18,-10]),sp:0,sv:14,st:'slot',d:0,pop:1});if(quick&&m.on){const s=this.slot(ORD.indexOf(o));q.p=s.p;q.q=s.q;q.s=.2}}m.worn=n;m.wp=null;this.land(n,quick)}
 wipe(n,dur,d){this.ms.wp={from:this.ms.worn,to:n,t:0,dur,n:d,k:0}}
 sink(){this.ms.on=2;this.ms.w=9}
 // はまった瞬間
 land(n,quick){const f=this.vf,p=this.eye(0),V=VAR[n];if(quick){this.hpop(1.9);f.ring(p,{face:1,s0:1,s1:4.6,life:.22,th:.24,c:V.c,d:V.d});f.sparks(p,7,{sp:26,s:.7,c:V.c});f.shake(.16);return}
  this.hs=n==='rage'?.13:.06;this.pop(n==='rage'?-5:2.4);this.hpop(3);f.ring(p,{face:1,s0:1.4,s1:n==='rage'?17:9,life:.5,th:.28,c:V.c,d:V.d});f.burst(add(p,[0,0,-1.4]),{s:n==='rage'?13:7,c:V.d,d:V.c,n:n==='rage'?17:12,push:-2.4,life:.36});f.shake(n==='rage'?1.3:.45);f.punch(n==='rage'?.15:.06);f.glow(p,{s:6,c:V.c,life:.3,a:.7});
  if(n==='joy'){f.loz(p,34,{sp:28});f.petals(p,26,{sp:24,cols:[Fx.GOLD,Fx.RED,Fx.PALE]});f.twinkle(p,10,6)}
  if(n==='wow'){f.bolts(add(p,[0,0,-1.5]),11,{fan:1,s:6.5,r:2.0});f.bolts(add(p,[0,-1,-1.5]),6,{s:5,c:[.72,.62,1],wait:.12});f.lines({life:.45,a:.6,pr:.56});f.ring(this.W([.3,.15,.2]),{s1:12,life:.6})}
  if(n==='wink'){f.star(this.eye(-1),{s:2.5,life:.45,at:()=>this.eye(-1)});f.sparks(p,20,{sp:40,c:Fx.GOLD});f.petals(p,20,{sp:22,cols:[Fx.RED,Fx.ROSE,Fx.GOLD]})}
  if(n==='sad'){f.ring(this.W([.3,.15,0]),{s1:9,life:.8,th:.12,c:[.6,.85,1],d:[.25,.35,.8]})}
  if(n==='blue'){f.petals(p,36,{sp:22,flat:1,g:-2,cols:[[.22,.40,.95],[.45,.62,1],[.13,.17,.55],Fx.GOLD]})}
  if(n==='calm'){f.petals(p,30,{sp:22,g:-4});f.twinkle(p,8,3)}
  if(n==='rage'){const g=this.W([0,.15,.6]);f.lines({life:.7,a:.75,pr:.46,c:[1,.86,.70]});f.ring(g,{s1:19,life:.8,th:.30,c:[1,.5,.2]});f.ring(g,{s1:11,life:.6,c:Fx.ROSE,d:Fx.WINE,wait:.08});f.smoke(g,18,{ringy:1,sp:24,s:2.1,r:2,c:[.55,.42,.66],d:[.24,.14,.36]});f.sparks(p,30,{sp:56,c:[1,.55,.22]});f.bolts(add(p,[0,0,-1.5]),13,{fan:1,s:8,r:2.4,c:[1,.36,.24],d:Fx.WINE});f.petals(this.W([0,15,0]),46,{sp:36,cols:[Fx.RED,[.95,.35,.12],Fx.WINE]});f.text(this.W([5.6,31.6,2]),5,{s:3.0,r:.14,life:1})}}
 maskStep(dt){const m=this.ms,f=this.vf;m.a+=m.w*dt;if(!m.film)m.c=[.3,24.6,-3.2];if(m.on===2){m.w=Math.min(22,m.w+dt*26);m.R=Math.max(.02,m.R-dt*1.75);const h=this.eye(0),z=QR(QC(Qt.ax([0,1,0],this.yaw)),sub(h,this.at)),k=1-m.R;m.c=lerp3(m.c,[z[0],z[1],z[2]-1.5],sm(k))}
  if(m.wp){const w=m.wp;w.t+=dt;w.k=sm(w.t/w.dur);const n=nrm([w.n[0],w.n[1],0]),o=(w.k-.5)*3.6;if(f&&w.k<1){for(const s of[-1,1]){const l=Fx.R(.2,1.3)*s;f.put('star',this.bn('head',[n[0]*o-n[1]*l,1.35+n[1]*o+n[0]*l,1.3]),{v:[Fx.R(-4,4),Fx.R(-2,5),3],g:-9,s0:Fx.R(.3,.8),s1:.1,life:Fx.R(.2,.5),c:Fx.GOLD,push:.8})}f.now('streak',this.bn('head',[n[0]*o,1.35+n[1]*o,1.75]),{s:2.5,ax:.11,r:Math.atan2(n[1],n[0]),c:Fx.PALE,push:1.6})}if(w.k>=1){const o=w.from;m.worn=w.to;m.wp=null;const q=o&&m.M[o];if(q){const s=this.slot(ORD.indexOf(o));Object.assign(q,{p:s.p,q:s.q,s:.05,v:[0,0,0],sp:0,sv:8,st:'slot',d:.1,pop:0})}if(f)this.land(w.to)}}
  ORD.forEach((n,i)=>{const q=m.M[n];if(!q||!q.p)return;if(n===m.worn&&!m.all){q.s=0;return}const T=this.slot(i);if(q.st==='fly'){q.t+=dt;const k=cl(q.t/q.dur),e=k*k*(1.6-.6*k),F=this.fpos(),z=QR(F.q,[0,0,1]),c1=add(add(q.p0,mul(sub(q.p0,F.p),.25)),mul(z,9)),c2=add(F.p,mul(z,9));const a=lerp3(q.p0,c1,e),b=lerp3(c1,c2,e),c=lerp3(c2,F.p,e);q.p=lerp3(lerp3(a,b,e),lerp3(b,c,e),e);q.q=QM(Qt.slerp(q.q0,F.q,sm(e*1.3)),Qt.ax([0,1,0],TAU*(1-e)));q.s=1+.42*S(PI*Math.min(1,e*1.05));if(f)f.rate('ft',90,dt,()=>f.put('star',q.p,{v:[Fx.R(-3,3),Fx.R(-3,3),0],s0:Fx.R(.4,.9),s1:.1,life:.32,c:VAR[n].c}));if(k>=1){q.st='slot';this.put(n)}return}
   if(q.d>0&&m.on){q.d-=dt;if(q.d<=0&&!q.pop){q.pop=1;if(f)f.star(T.p,{s:2.2,life:.35,c:VAR[n].c})}}const h=Math.min(dt,.05)/3;for(let k=0;k<3;k++){for(let j=0;j<3;j++){q.v[j]+=(90*(T.p[j]-q.p[j])-11*q.v[j])*h;q.p[j]+=q.v[j]*h}q.sv+=(-60*q.sp*0-3.2*q.sv)*h;q.sp+=q.sv*h}q.sp=lerp(q.sp,Math.round(q.sp/TAU)*TAU,1-Math.exp(-dt*(Math.abs(q.sv)<3?7:0)));if(m.on===2)q.p=lerp3(q.p,T.p,.5);const w=m.on===2?.25+.75*m.R:m.on===1&&q.d<=0?1:0;q.s=lerp(q.s,w,1-Math.exp(-dt*(w?13:10)));q.q=QM(Qt.slerp(q.q0b||T.q,T.q,1),Qt.ax([0,1,0],q.sp));if(m.on===2&&m.R<=.05)q.s=0})}
 // はね：体の伸び縮みと、頭のふくらみ
 pop(v){this.sqv+=v}
 hpop(v){this.hv+=v}
 step(dt,cam){const R=this.rig,ix=R.ix,B=R.bind,f=this.vf,rdt=dt;if(this.hs>0){this.hs-=dt;dt*=.05}const e0=this.e;this.t+=dt;this.e+=dt;let P=this.film(this.t,this.e);
  // 前の姿から：少し逆へためて、行きすぎて、止まる
  if(this.w<1&&this.from){const w0=this.w;this.w=Math.min(1,w0+dt/.56);const x=this.w;if(w0<.22&&x>=.22)this.sqv+=3.6;if(x<1)P=mixP(this.from,P,x<.22?-.085*sm(x/.22):-.085+1.085*back((x-.22)/.78,1.75),sm((x-.14)/.62))}
  this.info=P;const n4=3,h=Math.min(dt,.05)/n4;for(let i=0;i<n4;i++){this.sqv+=(-560*this.sqx-13*this.sqv)*h;this.sqx+=this.sqv*h;this.hv+=(-620*this.hx-13*this.hv)*h;this.hx+=this.hv*h}
  // 動いた分だけ、上半身がおくれてついてくる
  {const q=add(P.root,P.off),v=this.rp&&dt>0?mul(sub(q,this.rp),1/Math.max(dt,.008)):[0,0,0];this.rp=q;const c=v.map(a=>cl(a*.007,-.22,.22));for(let i=0;i<n4;i++)for(const k of[0,2]){this.lv[k]+=(170*(c[k]-this.ln[k])-9*this.lv[k])*h;this.ln[k]+=this.lv[k]*h}this.vy=lerp(this.vy,Math.abs(v[1]),1-Math.exp(-dt*22))}
  const cm=this.see||cam;let gx=0,gy=0;if(cm){const hp=add(this.at,[0,28,0]),d=sub(cm,hp),a=Math.atan2(d[0],d[2])-this.yaw,y=Math.atan2(S(a),C(a)),q=cl(1.9-Math.abs(y));gx=cl(y,-.8,.8)*sm(q);gy=cl(Math.atan2(d[1],Math.hypot(d[0],d[2])),-.5,.4)*sm(q)}
  const kk=1-Math.exp(-dt*3.2);this.lx+=(gx-this.lx)*kk;this.ly+=(gy-this.ly)*kk;const lk=P.look,ln=this.ln;this.str.clear();
  const q=a=>E(...a),lag=k=>E(-ln[2]*k,0,ln[0]*k);R.fk(ix.root,null,[0,0,0]);R.fk(ix.hips,q(P.hips),P.root);R.fk(ix.spine,QM(lag(.6),q(P.spine)));R.fk(ix.chest,QM(QM(lag(.6),E(0,this.lx*.10*lk,0)),q(P.chest)));R.fk(ix.neck,QM(E(0,this.lx*.20*lk,0),q(P.neck)));const rq=this.rubq;R.fk(ix.head,QM(QM(rq?QM(E(...rq),lag(.9)):lag(.9),E(-this.ly*.42*lk,this.lx*.40*lk,0)),q(P.head)));{const h=this.hdn||0;R.fk(ix.hnL1,h?E(0,0,-1.75*h):null);R.fk(ix.hnR1,h?E(0,0,1.75*h):null)}
  // 腕：手の行き先から、ひじを決める。届かない時は、ゴムのようにのびる
  for(const L of this.arms){const s=L.s,p=P[s],a=ix['arm'+s],b=ix['fore'+s],h=ix['hand'+s];R.fk(a,null);const o=R.wp[a];let d=sub(p.t,o),D=len(d);const mx=(L.u+L.v)*.996,st=cl(D/mx,1,1.55);D=Math.min(D,mx*1.55);const U=L.u*st,V=L.v*st,n=nrm(d);D=Math.max(D,Math.abs(U-V)+.15);let pp=nrm(p.p);pp=nrm(sub(pp,mul(n,dot(pp,n))));const ca=cl((U*U+D*D-V*V)/(2*U*D),-1,1),sa=Math.sqrt(1-ca*ca),el=add(o,add(mul(n,U*ca),mul(pp,U*sa))),w=add(o,mul(n,D)),u=nrm(sub(el,o)),f=nrm(sub(w,el));
   let hg=cross(u,f);hg=len(hg)>.03?nrm(hg):nrm(cross(n,mul(pp,-1)));const X0=nrm(cross(L.d,L.za)),mk=x=>Qt.basis(x,nrm(cross(hg,x)),hg),Q0=Qt.basis(L.d,L.za,nrm(cross(L.d,L.za)));R.wq[a]=QM(mk(u),QC(Q0));R.wp[b]=el;R.wq[b]=QM(mk(f),QC(Qt.basis(L.e,L.z,nrm(cross(L.e,L.z)))));R.wp[h]=w;if(st>1.001){this.str.set(a,[L.d,st]);this.str.set(b,[L.e,st])}
   const N=nrm(p.n),dd=nrm(sub(p.d,mul(N,dot(N,p.d))));const tq=QM(Qt.basis(dd,N,cross(dd,N)),QC(Qt.basis(L.e,L.I,cross(L.e,L.I))));R.wq[h]=tq;
   // 前腕のねじれを、手の向きに半分だけ合わせる
   {const r=QM(tq,QC(R.wq[b])),ax=f,tw=2*Math.atan2(r[0]*ax[0]+r[1]*ax[1]+r[2]*ax[2],r[3]);const z=Math.atan2(S(tw),C(tw));R.wq[b]=QM(Qt.ax(ax,cl(z,-2.4,2.4)*.62),R.wq[b])}
   const K=p.k,cx=nrm(cross(L.e,L.I)),bend=(n,a)=>R.fk(ix[n],Qt.ax(cx,a));const sp=-(K[5]||0)*L.x;R.fk(ix['ix'+s+'1'],QM(Qt.ax(L.I,-sp),Qt.ax(cx,K[0])));bend('ix'+s+'2',K[1]);R.fk(ix['fg'+s+'1'],QM(Qt.ax(L.I,sp*.35),Qt.ax(cx,K[2])));bend('fg'+s+'2',K[3]);R.fk(ix['th'+s],Qt.ax(nrm(cross(add(L.z,mul(L.e,.6)),L.I)),K[4]));
   // 肩の板は、上げた腕に少しついていく
   const up=QR(QC(R.wq[ix.chest]),u),lift=cl((Math.asin(cl(up[1],-1,1))+1.05)/2.2,0,1);R.fk(ix['pad'+s],E(-.10*cl(up[2],-1,1),0,L.x*lift*.95))}
  for(const L of this.legs){const s=L.s,F=P['f'+s],a=ix['leg'+s],b=ix['shin'+s],h=ix['foot'+s];R.fk(a,null);const o=R.wp[a],T=[F[0],F[1],F[2]];let d=sub(T,o),D=len(d);const mx=(L.u+L.v)*.9985,st=cl(D/mx,1,1.45);D=Math.min(D,mx*1.45);const U=L.u*st,V=L.v*st,n=nrm(d);D=Math.max(D,Math.abs(U-V)+.2);let pp=nrm(P['k'+s]);pp=nrm(sub(pp,mul(n,dot(pp,n))));const ca=cl((U*U+D*D-V*V)/(2*U*D),-1,1),sa=Math.sqrt(1-ca*ca),kn=add(o,add(mul(n,U*ca),mul(pp,U*sa))),f=add(o,mul(n,D));
   // ひざの板が、いつも前を向くように
   const fr=(x,p)=>{const z=nrm(sub(p,mul(x,dot(p,x))));return Qt.basis(cross(x,z),x,z)},z0=[0,0,1];const uu=nrm(sub(o,kn)),vv=nrm(sub(kn,f));R.wq[a]=QM(fr(uu,pp),QC(fr(mul(L.d,-1),z0)));R.wp[b]=kn;R.wq[b]=QM(fr(vv,pp),QC(fr(mul(L.e,-1),z0)));R.wp[h]=f;R.wq[h]=E(F[3],F[4],F[5]);if(st>1.001){this.str.set(a,[L.d,st]);this.str.set(b,[L.e,st])}}
  // 杖
  const cI=ix.cane,K=P.cane;if(K){R.wp[cI]=K.p.slice();R.wq[cI]=K.q||[0,0,0,1]}else{const l=this.cl||[[-5.6,0,3.7],[0,0,0,1]];R.wp[cI]=l[0].slice();R.wq[cI]=l[1].slice()}this.cl=[R.wp[cI].slice(),R.wq[cI].slice()];this.cs=dt===0?(K?1:0):cl((this.cs||0)+(K?dt/.16:-dt/.14));this.loc=P;
  // 風とゆれ。体が回ったり飛んだりすると、布はおくれてついてくる
  const RQ=E(P.tilt[0],P.yw,P.tilt[1]),PV=[0,16,0],OF=P.off;const pr=this.mv||{q:RQ,o:OF};this.mv={q:RQ,o:OF};const iq=QC(RQ),jump=Math.hypot(...sub(OF,pr.o))>9,shift=x=>{if(jump)return x;const w=add(add(QR(pr.q,sub(x,PV)),PV),pr.o),y=add(QR(iq,sub(sub(w,OF),PV)),PV);return lerp3(x,y,.62)};let dy=P.yw-(this.py??P.yw);this.py=P.yw;dy=Math.atan2(S(dy),C(dy));this.om=lerp(this.om,dt>0?dy/Math.max(dt,.008):0,1-Math.exp(-dt*14));const cf=cl(this.om*this.om/3600*.42,0,.10);
  this.wd+=((P.wind||0)-this.wd)*(1-Math.exp(-dt*2.5));const steps=Math.min(4,Math.max(1,Math.round(dt*60))),t=this.t,W=this.wd,gy0=.5-OF[1];const caps=this.legs.map(L=>[R.wp[ix['leg'+L.s]],R.wp[ix['shin'+L.s]],R.wp[ix['foot'+L.s]]]);
  const push=(x,r)=>{for(const c of caps)for(let k=0;k<2;k++){const a=c[k],b=c[k+1],ab=sub(b,a),u=cl(dot(sub(x,a),ab)/dot(ab,ab)),p=add(a,mul(ab,u)),v=sub(x,p),l=len(v);if(l<r&&l>.001)x=add(x,mul(v,(r-l)/l))}return x};
  for(const s of this.sw){const i=s.i;R.fk(i,null);const pq=R.wq[i],r=QR(pq,s.d),dn=s.leg&&len(P.tilt)>.01?QR(iq,s.d):s.d,tp=add(R.wp[i],mul(nrm(this.droop&&s.n[0]==='h'?add(nrm(lerp3(r,dn,s.g)),[0,-.95*this.droop,0]):lerp3(r,dn,s.g)),s.L));if(!s.x||rdt===0){s.x=tp;s.o=tp}s.x=shift(s.x);s.o=shift(s.o);for(let k=0;k<steps&&dt>.002;k++){const gu=.55+.45*S(t*1.15+i*.35)+.30*S(t*2.7+i*.8),wx=[.020*gu,.004*S(t*2.1+i)+.004*gu*Math.max(0,W-1.4),-.013*gu+.006*S(t*1.7+i)];let v=mul(sub(s.x,s.o),1-s.r);const l=len(v);if(l>1.3)v=mul(v,1.3/l);let x=add(add(add(s.x,v),mul(sub(tp,s.x),s.k)),mul(wx,s.w*W*s.L*.16));if(cf>.001)x=add(x,[s.x[0]*cf,s.leg?.10*cf*s.L:0,s.x[2]*cf]);if(s.leg)x=push(x,1.35);{const g=x[0]*x[0]+x[2]*x[2]<96?gy0:gy0-1.5;if(x[1]<g)x[1]=g}const d=sub(x,R.wp[i]);x=add(R.wp[i],mul(d,s.L/len(d)));s.o=s.x;s.x=x}
   R.wq[i]=QM(Qt.fromTo(nrm(r),nrm(sub(s.x,R.wp[i]))),pq)}
  this.mask=P.mask;this.bud=P.bud;this.fl=P.fl||null;this.hid=!!P.hide;this.out(P,RQ,PV);
  this.headM=M4.trs([0,0,0],QM(QM(Qt.ax([0,1,0],this.yaw),RQ),R.wq[ix.head]));
  if(f&&dt>0){this.maskStep(dt);this.tails(f,rdt,cam)}else this.maskStep(0)}
 // 全身の行列：つぶれ、回り、位置をまとめてかける
 out(P,RQ,PV){const R=this.rig,o=R.bones,th=P.thin||0,sq=Math.max(.2,P.sq*(1+this.sqx)*(1+cl(this.vy*.0022,0,.14))),xz=Math.max(.02,(1/Math.sqrt(sq))*(1-.96*th)),Q=QM(Qt.ax([0,1,0],this.yaw),RQ),m0=M4.trs([0,0,0],Q),M=[[m0[0]*xz,m0[4]*sq,m0[8]*xz],[m0[1]*xz,m0[5]*sq,m0[9]*xz],[m0[2]*xz,m0[6]*sq,m0[10]*xz]],yq=Qt.ax([0,1,0],this.yaw),T=sub(add(add(this.at,QR(yq,add(P.off,PV))),QR(Q,[0,P.ay*(1-sq),0])),QR(Q,PV));this.M=M;this.T=T;
  const g=this.grp,hs=P.hs*(1+cl(this.hx,-.2,.3));this.gs={L:P.L.s||1,R:P.R.s||1,H:hs};for(let i=0;i<R.n;i++){const m=M4.trs([0,0,0],R.wq[i]),b=R.bind[i];let w=R.wp[i],A=[[m[0],m[4],m[8]],[m[1],m[5],m[9]],[m[2],m[6],m[10]]];const st=this.str.get(i);if(st){const d=st[0],k=st[1]-1,rd=A.map(r=>r[0]*d[0]+r[1]*d[1]+r[2]*d[2]);A=A.map((r,j)=>r.map((v,x)=>v+k*rd[j]*d[x]))}if(i===R.ix.cane){const k=Math.max(.0001,back(this.cs,1.5)),h=17.5;A=A.map(r=>r.map(v=>v*k));w=add(w,QR(R.wq[i],[0,h*(1-k),0]))}
   const G=g[i];if(G){const k=this.gs[G[0]],c=R.wp[G[1]];if(k!==1){A=A.map(r=>r.map(v=>v*k));w=add(c,mul(sub(w,c),k))}}
   const t=[0,1,2].map(j=>w[j]-(A[j][0]*b[0]+A[j][1]*b[1]+A[j][2]*b[2]));for(let j=0;j<3;j++){const r=M[j];for(let k=0;k<3;k++)o[i*12+j*4+k]=r[0]*A[0][k]+r[1]*A[1][k]+r[2]*A[2][k];o[i*12+j*4+3]=r[0]*t[0]+r[1]*t[1]+r[2]*t[2]+T[j]}}}
 // 全身を、足もとを中心に z 倍に
 grow(z){const o=this.bones,a=this.at;for(let i=0;i<this.rig.n;i++)for(let j=0;j<3;j++){for(let q=0;q<3;q++)o[i*12+j*4+q]*=z;o[i*12+j*4+3]=a[j]+(o[i*12+j*4+3]-a[j])*z}this.M=this.M.map(r=>r.map(v=>v*z));this.T=[0,1,2].map(j=>a[j]+(this.T[j]-a[j])*z)}
 // 体の中の点・向きを、庭の中の点・向きに
 pt(p){const M=this.M,T=this.T;return[0,1,2].map(j=>M[j][0]*p[0]+M[j][1]*p[1]+M[j][2]*p[2]+T[j])}
 bn(n,o){const R=this.rig,i=R.ix[n],G=this.grp[i],k=G?this.gs[G[0]]:1,c=G?R.wp[G[1]]:R.wp[i];return this.pt(add(add(c,mul(sub(R.wp[i],c),k)),QR(R.wq[i],mul(o,k))))}
 W(p){return add(this.at,QR(Qt.ax([0,1,0],this.yaw),p))}
 D(v){return QR(Qt.ax([0,1,0],this.yaw),v)}
 hand(s,r=1){const L=this.arms[s==='L'?0:1];return this.bn('hand'+s,mul(L.e,r))}
 tip(){return this.bn('cane',[0,21.6,0])}
 bud0(){return this.bn('cane',[0,20.4,0])}
 eye(s){return this.bn('head',s?[s*EYE[0],EYE[1],EYE[2]]:[0,EYE[1],EYE[2]])}
 gleam(s=2.4){const f=this.vf;f.star(this.eye(1),{s,life:.55,at:()=>this.eye(1),r:.1,w:.8});f.star(this.eye(-1),{s:s*.6,life:.45,wait:.07,at:()=>this.eye(-1),r:-.1,w:-.8});f.glow(this.eye(0),{s:s*1.4,life:.5,a:.5})}
 // まわりをゆっくり舞う花びら
 drift(f,dt,r){f.rate('dr',r,dt,()=>{const a=Fx.R(TAU),d=Fx.R(4,9),p=this.W([C(a)*d,Fx.R(1,28),S(a)*d-1]);f.petals(p,1,{sp:4,g:-1.6,s:.85,life:1.5})})}
 // 速く動いた所に、光の尾を引く
 tails(f,dt,cam){const q=(k,p)=>{const o=this.lp[k];this.lp[k]=p;return o&&dt>0?len(sub(p,o))/dt:0};const A=this.tip(),B=this.bn('cane',[0,15.8,0]),v=q('c',A);const on=this.cs>.8&&!this.hid;f.track('cane',A,B,on&&v>46&&v<1400,{life:.17,c:Fx.GOLD,d:Fx.RED,a:.85});
  for(const s of['L','R']){const p=this.hand(s,1.9),u=q(s,p);f.track('h'+s,p,null,!this.hid&&u>52&&u<1400&&!this.info[s].hd,{life:.15,w:.62,c:Fx.ROSE,d:Fx.VIO,a:.75})}
  const h=this.rig.wq[this.rig.ix.head],fw=nrm(QR(QM(Qt.ax([0,1,0],this.yaw),QM(this.mv.q,h)),[0,0,1]));const see=cam?dot(fw,nrm(sub(cam,this.eye(0)))):0;for(const s of[1,-1]){const p=this.eye(s),o=this.lp['e'+s],u=q('e'+s,p),k=!this.hid&&see>.15,hz=o&&Math.hypot(p[0]-o[0],p[2]-o[2])>1.1*Math.abs(p[1]-o[1])||this.pose==='enter'&&this.e<.33;f.track('e'+s,p,null,k&&hz&&u>17&&u<1400,{life:this.ms.worn==='rage'?.4:.26,w:this.ms.worn==='rage'?.30:.20,c:this.ms.worn==='rage'?[1,.42,.16]:Fx.GOLD,d:[1,.25,.12],a:.95,add:.6});const m=this.ms,vn=m.worn,x=vn===null?'void':VAR[vn].x||vn;if(k&&!m.wp&&!this.dim&&(x==='calm'||x==='void'||x==='rage'||x==='sad'||x==='wink'&&s<0)){const z=sm((see-.15)/.3)*(1+.12*S(this.t*2.3)),g=x==='void'?1.35:x==='rage'?1.25:.95;f.now('glow',p,{s:g*z,c:x==='rage'?[1,.26,.10]:x==='sad'||vn==='sad'?[.35,.65,1]:[1,.66,.18],add:1,a:x==='void'?.5:x==='rage'?.42:.55,push:.4})}}
  if(on&&this.bud<.5)f.now('glow',this.bud0(),{s:2.1+.2*S(this.t*3),c:[1,.35,.22],add:1,a:.22,push:.4})}
 propM(o){return{p:[0,-60,0],q:[0,0,0,1],s:.0001}}
 headPos(o){return this.bn('head',o)}
}
// ---------- 花びら、けむり、光の尾など（キャラクターずかんから） ----------
const Fx=(()=>{const R=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=L=>L[Math.floor(Math.random()*L.length)];
const RED=[.88,.09,.20],ROSE=[1,.34,.42],WINE=[.46,.03,.15],GOLD=[1,.77,.28],PALE=[1,.95,.80],VIO=[.42,.30,.74],NAVY=[.17,.13,.34],INK=[.13,.05,.15];
const FT={petal:0,star:1,smoke:2,ring:3,streak:4,glow:5,burst:6,loz:7,circle:8,flame:9,text:10,lines:11,bolt:12,shard:13,feather:14,drop:15,card:16,arc:17,bubble:18,zap:19};
const FXV=`#version 300 es
precision highp float;layout(location=0) in vec2 aQ;layout(location=1) in vec3 iP;layout(location=2) in vec3 iX;layout(location=3) in vec3 iY;layout(location=4) in vec4 iC;layout(location=5) in vec4 iD;layout(location=6) in vec4 iT;
uniform mat4 uVP;out vec2 q;flat out vec4 vC,vD,vT;flat out vec3 vP;
void main(){q=aQ;vC=iC;vD=iD;vT=iT;vP=iP;gl_Position=abs(iT.x-11.)<.5?vec4(aQ,-.9999,1.):uVP*vec4(iP+iX*aQ.x+iY*aQ.y,1.);}`;
const FXF=`#version 300 es
precision highp float;in vec2 q;flat in vec4 vC,vD,vT;flat in vec3 vP;out vec4 o;uniform float uAsp,uDim;uniform sampler2D uTx;
float aa(float d){return clamp(.5-d/max(fwidth(d),1e-5),0.,1.);}
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
void main(){int k=int(vT.x+.5);float age=vT.y,sd=vT.z,pr=vT.w,r=length(q),an=atan(q.x,q.y),A=vC.a,add=vD.a;vec3 c=vC.rgb,d2=vD.rgb,g=vec3(0.);float a=0.;
 if(k==0){float y=q.y,hw=.70*pow(max(0.,1.-y*y),.60)*(1.+.20*y);float d=max(abs(q.x)-hw,y-(.94-.30*exp(-abs(q.x)*6.)));a=aa(d);float in_=aa(d+.11);if(!gl_FrontFacing)c=c*.62;c*=q.x>.06?.80:1.;c=mix(c,c*.72,aa(abs(q.x)-.035*(1.-y))*step(y,.45));c=mix(d2,c,in_);}
 else if(k==1){float f=sqrt(abs(q.x))+sqrt(abs(q.y));a=aa((f-.97)*.5);c=mix(c,vec3(1.),aa((f-.70)*.5));g=vC.rgb*(exp(-r*r*7.)-.001)*.75;}
 else if(k==2){float l=1.+.055*sin(an*5.+sd*6.)+.035*sin(an*8.-sd*11.),e=clamp((age-.22)/.66,0.,1.);vec2 of=vec2(cos(sd*6.3),sin(sd*6.3)*.5-.55);of=normalize(of)*mix(1.75,.22,e);float d=max(r-.84*l,mix(.72,1.16,e)*l-length(q-of));a=aa(d);float z=sqrt(max(0.,1.-min(r*r,1.)));float li=dot(vec3(q,z),normalize(vec3(-.45,.70,.55)));c=mix(d2,c,smoothstep(.26,.34,li));c=mix(d2*.42,c,aa(d+.075*(1.-e*.75)));a*=1.-smoothstep(.75,1.,e);}
 else if(k==3){float n=.5+.5*sin(an*7.+sd*9.)*sin(an*13.-sd*5.),in2=.95-pr*(.45+.55*n);float d=max(r-.95,in2-r);a=aa(d);float m=(.95-r)/max(pr,.01);c=m<.30?mix(vec3(1.),c,.25):m<.62?c:d2;}
 else if(k==4){float y=q.y*.5+.5,hw=.85*sin(3.14159*pow(y,1.7));float d=(abs(q.x)-hw)*.5;a=aa(d);c=mix(c,vec3(1.,.98,.92),aa((abs(q.x)-hw*.45)*.5));}
 else if(k==5){float f=exp(-r*r*4.2)-.015;g=c*max(f,0.)*1.0;a=0.;}
 else if(k==6){float N=max(pr,6.),u=(an/6.28318+.5)*N+sd,id=floor(u),t=1.-abs(fract(u)-.5)*2.,h=h1(mod(id,N)+floor(sd*7.));float R0=mix(.44,.68+.30*h,pow(t,1.35)),ho=smoothstep(.30,1.,age)*(.98-.25*(1.-t));float d=max(r-R0,ho-r);a=aa(d);float in_=aa(max(r-(R0-.055),ho+.03-r));c=mix(INKC,mix(c,d2,aa(r-R0*.72)),in_);}
 else if(k==7){float d=abs(q.x)/.62+abs(q.y)-.93;a=aa(d);c=gl_FrontFacing?c:d2;c=q.x*q.y>0.?c:c*.82;c=mix(INKC,c,aa(d+.14));}
 else if(k==8){float w=fwidth(r)*1.1,L=0.;
   #define RG(R,W) smoothstep(W+w,W,abs(r-(R)))
   float rv=pr;float sw=step(fract(an/6.28318+.5),rv*1.02);L+=(RG(.965,.012)+RG(.915,.004)+RG(.66,.007))*sw;
   float a1=an+sd*.35,s1=6.28318/12.,x=(fract(a1/s1)-.5)*s1*.79,y=(r-.79);float lz=abs(x)/.115+abs(y)/.085-1.;L+=smoothstep(.12,.0,abs(lz)-.02)*.9*step(.2,rv)+smoothstep(.05,-.05,lz+.52)*step(.3,rv);
   float a2=an-sd*.55,rs=.60*pow(abs(cos(a2*4.)),.55);L+=smoothstep(.022+w,.004,abs(r-rs)*1.)*step(r,.60*rv+.02);float rs2=.36*pow(abs(cos(a2*4.+.785)),.6);L+=smoothstep(.018+w,.003,abs(r-rs2))*.8*step(r,.60*rv);
   float disc=smoothstep(1.,.1,r)*.16*rv+exp(-pow((r-.94)*9.,2.))*.35*sw;g=mix(d2,c,clamp(L,0.,1.))*(L*.95+disc)*step(r,.995);a=clamp(L,0.,1.)*.35;c=c*.2;}
 else if(k==9){float t=q.y*.5+.5,e=age,s=(sin(t*4.2-sd)*.34+sin(t*8.5-sd*1.6)*.12)*t,x=q.x-s;float hw=.60*sqrt(clamp(t*5.,0.,1.))*pow(max(0.,1.-t),.62)*(1.+.16*sin(t*13.-sd*2.));float bite=.95*e-1.15*t+.10*sin(q.x*7.+sd);float d=max(abs(x)-hw,bite);a=aa(d);float d3=max(abs(x)-hw*.66+t*.16,bite+.10);c=mix(d2,c,aa(d3));c=mix(c,mix(c,vec3(1.,.80,.42),.85),aa(max(abs(x)-hw*.36+t*.20,bite+.20)));}
 else if(k==12){float t=q.y*.5+.5,N=7.,u=t*N,i=floor(u),f=fract(u),b=floor(sd*9.);float x0=(h1(i+b*3.1)-.5)*1.25*sin(3.14159*i/N),x1=(h1(i+1.+b*3.1)-.5)*1.25*sin(3.14159*(i+1.)/N),x=q.x-mix(x0,x1,f);float w=.16*(1.-t*.75)*(1.-age*.8);float d=abs(x)-w;a=aa(d-.11);c=mix(d2,mix(c,vec3(1.,1.,.96),aa(d+w*.45)),aa(d));}
 else if(k==10){vec2 u=q*.5+.5;float id=pr;vec4 t=texture(uTx,vec2((mod(id,2.)+u.x)*.5,(floor(id/2.)+1.-u.y)*.25));o=t*A;return;}
 else if(k==13){float d=-9.;for(int i=0;i<5;i++){float t=float(i)*1.2566+h1(float(i)+sd)*.8;d=max(d,dot(q,vec2(cos(t),sin(t)))-(.42+.42*h1(float(i)*3.1+sd)));}a=aa(d);c=gl_FrontFacing?c:c*.62;c*=.86+.22*step(0.,q.x*.6+q.y);c=mix(d2,c,aa(d+.10));}
 else if(k==14){float y=q.y,w=.40*pow(max(0.,1.-y*y),.7)*(1.+.25*y);float x=q.x-.18*(1.-y*y)*sin(sd);float d=abs(x)-w;d=max(d,-(abs(fract(y*3.+x*sign(x)*1.8+sd)-.5)-.06)*step(w*.55,abs(x)));a=aa(d)*step(-.95,y);c=mix(c*.84,c,smoothstep(-.4,.5,x/max(w,.01)));c=mix(c*.78,c,aa(.018-abs(x)));}
 else if(k==15){float y=q.y*.5+.5,hw=.62*sqrt(max(0.,1.-pow(1.-y*1.05,2.)))*(y<.62?1.:pow(max(0.,(1.-y)/.38),.9));vec2 z=vec2(q.x,q.y+.25);float d=y>.45?abs(q.x)-hw:length(z)-.62;a=aa(d*.7);c=mix(d2,c,smoothstep(-.7,.5,q.y+q.x*.4));c=mix(c,vec3(1.),aa(length(z-vec2(-.20,.12))-.15));g=vec3(0.);}
 else if(k==16){// トランプ：表はマーク、裏はひし形もよう
   vec2 p=q*vec2(.70,1.);float d=length(max(abs(p)-vec2(.70,1.)+.12,0.))-.12;a=aa(d);bool f=gl_FrontFacing;float su=floor(mod(sd*3.7,4.));vec3 ic=su<2.?vec3(.86,.05,.14):vec3(.13,.09,.20);c=f?vec3(.995,.985,.965):vec3(.62,.03,.13);
   if(f){float m=9.;for(int i=0;i<3;i++){vec2 z=i==0?p*1.75:i==1?(p-vec2(-.50,.74))*5.6:-(p-vec2(.50,-.74))*5.6;float e;if(su<1.){z.y=-z.y+.15;vec2 h=vec2(abs(z.x),-z.y);e=h.x+h.y>.62?length(h-vec2(.30,.32))-.42:max(length(h-vec2(0.,.62)),0.)*.0+max((h.x-h.y-.62)*.7071,(h.x+h.y-.62)*.7071);e=max(e,-9.);e=min(e,length(h-vec2(.30,.30))-.40);}else if(su<2.)e=(abs(z.x)*1.35+abs(z.y)-.86)*.6;else if(su<3.){vec2 h=vec2(abs(z.x),z.y-.05);e=min(length(h-vec2(.30,-.12))-.33,max((h.x+h.y-.62)*.7071,-h.y-.02));e=min(e,max(abs(z.x)-.05-max(0.,-.35-z.y)*.55,max(-z.y-.80,z.y+.1)));}else{vec2 h=vec2(abs(z.x),z.y);e=min(length(h-vec2(0.,.36))-.31,length(h-vec2(.34,-.12))-.31);e=min(e,max(abs(z.x)-.05-max(0.,-.35-z.y)*.55,max(-z.y-.80,z.y-.1)));}m=min(m,e);}c=mix(c,ic,aa(m));}
   else{vec2 g2=vec2(p.x+p.y,p.x-p.y)*3.6;vec2 f2=abs(fract(g2)-.5);float w2=min(.5-f2.x,.5-f2.y);c=mix(c,vec3(.96,.74,.36),aa(w2-.055)*step(abs(p.x),.54)*step(abs(p.y),.84));float b2=max(abs(p.x)-.60,abs(p.y)-.90);c=mix(c,vec3(.99,.97,.93),aa(-b2));}
   c=mix(INKC,c,aa(d+.045));c*=q.x+q.y>.4?1.:.94;}
 else if(k==17){// 斬撃：三日月
   vec2 z=q;float d=max(length(z)-.97,.90+.0*pr-length(z-vec2(0.,-.30-.10*age)));d=max(d,-z.y-.30);float e=smoothstep(1.05,.2,abs(z.x));a=aa(d)*e;float in_=clamp((length(z)-.62)/.35,0.,1.);c=mix(d2,mix(c,vec3(1.,.97,.90),smoothstep(.55,.95,in_)),smoothstep(.05,.55,in_));g=c*a*.55;}
 else if(k==18){// しゃぼんの泡
   float e=smoothstep(.70,.97,r);float d=r-.96;a=aa(d);float rb=an*1.3+r*5.+sd*6.+age*3.;vec3 ir=.5+.5*cos(rb+vec3(0.,2.1,4.2));vec3 z=mix(vec3(1.),mix(c,ir,.55),.55);float al=mix(.10,.80,e*e);float hl=aa(length((q-vec2(-.42,.46))*vec2(1.,1.35))-.16)+.7*aa(length(q-vec2(.44,-.46))-.07);c=mix(z,vec3(1.),clamp(hl,0.,1.));a*=clamp(al+hl*.9,0.,1.);c=mix(c,vec3(.55,.48,.72),aa(-(d+.045))*.55*aa(d));}
 else if(k==19){// 空から落ちる稲妻
   float t=q.y*.5+.5,N=13.,b=floor(sd*9.),fk=floor(age*3.);float u=t*N,i=floor(u),f=fract(u);float env=sin(3.14159*clamp(t,.0,1.));float x0=(h1(i+b*3.1+fk)-.5)*1.1*env,x1=(h1(i+1.+b*3.1+fk)-.5)*1.1*(i+1.>N-.5?0.:env);float u2=t*N*4.,i2=floor(u2),f2=fract(u2);float y0=(h1(i2+b*7.+50.)-.5)*.24*env,y1=(h1(i2+1.+b*7.+50.)-.5)*.24*env;float x=q.x-mix(x0,x1,f)-mix(y0,y1,f2);float w=mix(.075,.028,abs(t-.2))*(1.-age*.6);float br=9.;{float t0=.62+.2*h1(b),tb=t0-t;if(tb>0.&&tb<.34){float xb=mix(x0,x1,f)*.0+(h1(b+2.)>.5?1.:-1.)*tb*1.9+(h1(floor(tb*26.)+b)-.5)*.14;br=abs(q.x-xb)-w*.45*(1.-tb*2.6);}}float d=min(abs(x)-w,br);a=aa(d);c=mix(c,vec3(1.,.98,.95),aa(d+w*.45));g=vC.rgb*exp(-max(d,0.)*9.)*.85*smoothstep(1.,.8,abs(q.x))*smoothstep(1.,.96,abs(q.y));}
 else{vec2 p=(q-vP.xy)*vec2(uAsp,1.);float rr=length(p),ang=atan(p.y,p.x)/6.28318+.5,N=76.,id=floor(ang*N),h=h1(id+floor(sd*31.)),h2=h1(id*3.7+floor(sd*31.)+5.),f=abs(fract(ang*N)-.5);float ed=pr*mix(.80,1.35,h),w=(.06+.40*h2)*smoothstep(ed,ed+1.2,rr);a=aa((f-w*.62)*.5)*step(ed,rr)*step(.18,h2);}
 a*=A;g*=A;c*=uDim;o=vec4(c*a+g,a*(1.-add));if(o.a+o.r+o.g+o.b<.004)discard;}`.replace(/INKC/g,'vec3(.13,.05,.15)');
const RBV=`#version 300 es
precision highp float;layout(location=0) in vec3 aP;layout(location=1) in vec2 aU;layout(location=2) in vec4 aC;layout(location=3) in vec4 aD;uniform mat4 uVP;out vec2 u;out vec4 c,d;void main(){u=aU;c=aC;d=aD;gl_Position=uVP*vec4(aP,1.);}`;
const RBF=`#version 300 es
precision highp float;in vec2 u;in vec4 c,d;out vec4 o;float h1(float n){return fract(sin(n*91.7)*43758.5453);}
void main(){float s=h1(floor((u.y*.5+.5)*6.99)+3.),cut=.45+.55*s;float a=smoothstep(cut+.03,cut,u.x)*smoothstep(1.,.90,abs(u.y));vec3 k=mix(c.rgb,d.rgb,smoothstep(.10,.75,u.x+.18*s));k=mix(k,vec3(1.,.97,.90),smoothstep(.30,.10,abs(u.y-.25))*smoothstep(.55,.0,u.x)*.9);a*=c.a*(1.-u.x*.55);o=vec4(k*a,a*(1.-d.a));}`;
const NF=21,MAX=1500;
class Fx{
 constructor(gl,PG){this.gl=gl;this.pr=PG.fx;this.rp=PG.rib;this.P=[];this.rib={};this.sh=0;this.pz=0;this.acc={};this.N=[];this.calm=false;this.t=0;this.asp=1;this.dim=1;
  this.va=gl.createVertexArray();gl.bindVertexArray(this.va);const qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  this.ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.ib);gl.bufferData(gl.ARRAY_BUFFER,MAX*NF*4,gl.DYNAMIC_DRAW);let o=0;[3,3,3,4,4,4].forEach((n,i)=>{gl.enableVertexAttribArray(i+1);gl.vertexAttribPointer(i+1,n,gl.FLOAT,false,NF*4,o);gl.vertexAttribDivisor(i+1,1);o+=n*4});this.D=new Float32Array(MAX*NF);
  this.vr=gl.createVertexArray();gl.bindVertexArray(this.vr);this.rb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.rb);o=0;[3,2,4,4].forEach((n,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,52,o);o+=n*4});gl.bindVertexArray(null)}
 clear(){this.P.length=0;this.N.length=0;this.rib={};this.sh=this.pz=0;this.acc={}}
 put(k,p,o={}){if(this.P.length>=MAX-1)this.P.shift();const q={k:FT[k],p:p.slice(),v:o.v||[0,0,0],g:o.g||0,dr:o.dr||0,s0:o.s0??o.s??1,s1:o.s1??o.s0??o.s??1,ax:o.ax||1,r:o.r??0,w:o.w||0,life:o.life||.6,t:-(o.wait||0),c:o.c||RED,d:o.d||INK,a:o.a??1,add:o.add||0,pr:o.pr??0,pr1:o.pr1??o.pr??0,sd:o.sd??R(10),mode:o.mode||0,q:o.q,wq:o.wq,ein:o.ein??.06,eout:o.eout??.7,nf:o.nf||0,ease:o.ease??1,push:o.push||0,fl:o.fl||0,at:o.at};this.P.push(q);return q}
 // ---- よく使う形 ----
 petals(p,n,o={}){for(let i=0;i<n;i++){const a=R(PI*2),e=o.flat?R(-.1,.35):Math.asin(R(-.25,1)),sp=(o.sp||16)*R(.35,1),d=o.dir?nrm(add(nrm(o.dir),mul([C(a)*C(e),S(e),S(a)*C(e)],o.spread??.6))):[C(a)*C(e),S(e),S(a)*C(e)];const c=pick(o.cols||[RED,RED,ROSE,WINE,[.55,.36,.86],GOLD]);this.put('petal',add(p,mul(d,o.r||.4)),{v:mul(d,sp),g:o.g??-7,dr:o.dr??2.1,s:R(.34,.72)*(o.s||1),life:R(.8,1.9)*(o.life||1),c,d:mul(c,.30),mode:3,q:Qt.eu(R(6),R(6),R(6)),wq:[R(-7,7),R(-7,7),R(-7,7)],fl:1.6,wait:R(o.wait||0),eout:.75})}}
 loz(p,n,o={}){for(let i=0;i<n;i++){const a=R(PI*2),e=Math.asin(R(.1,1)),d=[C(a)*C(e),S(e),S(a)*C(e)],sp=(o.sp||20)*R(.4,1),c=pick([[RED,NAVY],[GOLD,RED],[NAVY,GOLD],[PALE,RED]]);this.put('loz',p,{v:mul(d,sp),g:-13,dr:1.6,s:R(.26,.46)*(o.s||1),life:R(1.1,2.1),c:c[0],d:c[1],mode:3,q:Qt.eu(R(6),R(6),R(6)),wq:[R(-13,13),R(-13,13),R(-6,6)],fl:1,eout:.85})}}
 smoke(p,n,o={}){for(let i=0;i<n;i++){const a=o.ringy?i/n*PI*2+R(.3):R(PI*2),u=o.ringy?0:R(-.4,1),d=nrm([C(a),u,S(a)]),sp=(o.sp||9)*R(.6,1.15),s=R(.75,1.35)*(o.s||1.5);this.put('smoke',add(p,mul(d,o.r||.6)),{v:add(mul(d,sp),[0,o.up||0,0]),g:o.g||1.2,dr:3.6,s0:s*(o.k0??.45),s1:s*1.25,life:R(.55,.95)*(o.life||1),c:o.c||[.97,.90,.98],d:o.d||[.60,.46,.78],r:R(-.5,.5),w:R(-.6,.6),ein:.01,eout:.96,ease:3,wait:R(o.wait||0)})}}
 shards(p,n,o={}){for(let i=0;i<n;i++){const a=R(PI*2),e=Math.asin(R(-.5,1)),d=nrm([C(a)*C(e),S(e),S(a)*C(e)*.7+(o.z||.5)]),sp=(o.sp||26)*R(.3,1);this.put('shard',add(p,[d[0]*R(.2,1.3),d[1]*R(.2,1.6),d[2]*.6]),{v:mul(d,sp),g:o.g??-26,dr:1.2,s:R(.22,.72)*(o.s||1),life:R(.8,1.7),c:o.c||[.985,.97,1],d:o.d||[.86,.62,.22],mode:3,q:Qt.eu(R(6),R(6),R(6)),wq:[R(-14,14),R(-14,14),R(-8,8)],eout:.8})}}
 feathers(p,n,o={}){for(let i=0;i<n;i++)this.put('feather',add(p,[R(-1,1),R(-1,1),R(-1,1)]),{v:[R(-5,5),R(0,5),R(-5,5)],g:-2.2,dr:1.8,s:R(.34,.60)*(o.s||1),life:R(1.6,2.8),c:[1,1,1],d:[.7,.7,.8],mode:3,q:Qt.eu(R(6),R(6),R(6)),wq:[R(-3,3),R(-3,3),R(-3,3)],fl:1.4,eout:.8})}
 ring(p,o={}){this.put('ring',p,{s0:o.s0??1,s1:o.s1??12,life:o.life||.55,c:o.c||GOLD,d:o.d||RED,pr:o.th??.34,pr1:.02,mode:o.face?0:o.q?2:1,q:o.q,ein:.01,eout:.75,ease:3,wait:o.wait||0,a:o.a??1})}
 star(p,o={}){this.put('star',p,{s0:(o.s||2.4)*.1,s1:o.s||2.4,life:o.life||.42,c:o.c||GOLD,add:.0,r:o.r??R(-.3,.3),w:o.w??1.4,ease:4,ein:.02,eout:.9,push:o.push??1.2,wait:o.wait||0,at:o.at,mode:5})}
 twinkle(p,n,rad=3,o={}){for(let i=0;i<n;i++)this.star(add(p,[R(-rad,rad),R(-rad,rad),R(-rad,rad)]),{s:R(.45,1.1)*(o.s||1),life:R(.3,.7),wait:R(o.wait??.5),c:o.c||pick([GOLD,PALE,ROSE])})}
 glow(p,o={}){this.put('glow',p,{s0:o.s0??(o.s||4)*.6,s1:o.s||4,life:o.life||.4,c:o.c||GOLD,add:1,a:o.a??.8,ein:.05,eout:.2,push:o.push??.6,at:o.at})}
 burst(p,o={}){this.put('burst',p,{s0:(o.s||4)*.4,s1:o.s||4,life:o.life||.34,c:o.c||RED,d:o.d||[1,.93,.72],pr:o.n||13,ease:4,ein:.01,eout:.97,push:o.push??1.5,r:R(6),sd:R(10)})}
 sparks(p,n,o={}){for(let i=0;i<n;i++){const a=R(PI*2),e=o.flat?R(0,.5):Math.asin(R(-.3,1)),d=[C(a)*C(e),S(e),S(a)*C(e)];this.put('streak',add(p,mul(d,o.r||.8)),{v:mul(d,(o.sp||34)*R(.45,1)),g:-20,dr:3.4,s:R(.7,1.5)*(o.s||1),ax:.10,life:R(.22,.5),c:o.c||pick([GOLD,ROSE]),mode:4,eout:.6})}}
 lines(o={}){if(this.calm)return;this.put('lines',o.p||[0,.1,0],{life:o.life||.38,c:o.c||PALE,a:o.a??.62,pr:o.pr??.52,pr1:o.pr1??.95,ein:.01,eout:.45,ease:2})}
 circle(p,o={}){return this.put('circle',p,{s0:(o.s||8)*.7,s1:o.s||8,life:o.life||3,c:o.c||GOLD,d:o.d||[.95,.16,.30],a:o.a??.85,pr:0,pr1:1,ein:.03,eout:o.eout??.82,ease:7,mode:1,sd:0,at:o.at})}
 flame(p,o={}){const s=R(.8,1.4)*(o.s||2);this.put('flame',p,{v:o.v||[0,R(2,5),0],s0:s*.55,s1:s,ax:R(.40,.56),life:R(.5,.9),c:o.c||[.86,.12,.24],d:o.d||[.30,.10,.36],a:o.a??.95,mode:6,ein:.10,eout:.80,sd:R(9)})}
 text(p,id,o={}){if(this.calm&&!o.force)return;this.put('text',p,{s0:0,s1:o.s||4,ax:2,life:o.life||.85,pr:id,r:o.r??.10,push:o.push??3,ein:.01,eout:.82,mode:7,v:[0,1.2,0]})}
 // ---- 派手なもの
 cards(p,n,o={}){for(let i=0;i<n;i++){const a=R(PI*2),e=Math.asin(R(-.25,1)),d=o.dir?nrm(add(nrm(o.dir),mul([C(a)*C(e),S(e),S(a)*C(e)],o.spread??.7))):[C(a)*C(e),S(e),S(a)*C(e)],sp=(o.sp||30)*R(.35,1);this.put('card',add(p,mul(d,o.r||.6)),{v:add(mul(d,sp),[0,o.up||0,0]),g:o.g??-9,dr:o.dr??1.5,s:R(.62,1.0)*(o.s||1),ax:.72,life:R(1.2,2.2)*(o.life||1),mode:3,q:Qt.eu(R(6),R(6),R(6)),wq:[R(-9,9),R(-9,9),R(-5,5)],fl:1.8,wait:R(o.wait||0),eout:.86,nf:o.nf||0})}}
 arc(p,o={}){this.put('arc',p,{s0:(o.s||8)*.45,s1:o.s||8,life:o.life||.34,c:o.c||[1,.55,.25],d:o.d||[.75,.03,.12],r:o.r??0,w:o.w||0,ease:4,ein:.01,eout:.35,a:o.a??1,push:o.push??0,mode:o.q?2:0,q:o.q,add:0})}
 bubbles(p,n,o={}){for(let i=0;i<n;i++){const a=R(PI*2),k=R(.2,1)*(o.r||2);this.put('bubble',add(p,[C(a)*k,R(-1,1)*(o.h||1),S(a)*k]),{v:[C(a)*R(1,5),R(2,7)*(o.up||1),S(a)*R(1,5)],g:1.1,dr:1.4,s0:.05,s1:R(.22,.85)*(o.s||1),ease:5,life:R(.9,2.3)*(o.life||1),fl:.9,sd:R(9),c:[.80,.93,1],eout:.93,nf:1})}}
 // 天から p へ落ちる稲妻
 zap(p,h,o={}){this.put('zap',add(p,[0,h*.5,0]),{s:h*.5,ax:(o.w||9)/(h*.5),life:o.life||.30,c:o.c||[1,.30,.34],mode:8,q:[o.lean||0,1,0],ein:.01,eout:.45,sd:R(50),nf:1,push:o.push||0});this.glow(p,{s:o.gs||9,c:o.c||[1,.30,.34],life:.26,a:.8});this.ring(p,{s0:1,s1:o.rs||10,life:.42,th:.3,c:[1,.75,.6],d:o.c||[1,.2,.24]});this.sparks(p,o.n??12,{sp:44,c:o.c||[1,.45,.35]})}
 // その一瞬だけ描くもの
 now(k,p,o){this.N.push({k:FT[k],p,s0:o.s,s1:o.s,ax:o.ax||1,r:o.r||0,t:0,life:1,c:o.c||GOLD,d:o.d||RED,a:o.a??1,add:o.add||0,pr:o.pr||0,pr1:o.pr||0,sd:o.sd||0,mode:0,ein:0,eout:2,ease:1,push:o.push??.5})}
 // a: つよさ
 bolts(p,n,o={}){for(let i=0;i<n;i++){const a=o.fan?PI*(.08+.84*(i+R(.6))/n):R(PI*2),L=R(.7,1.2)*(o.s||6),d=[C(a),S(a),0];this.put('bolt',add(p,add(mul(d,L+(o.r||1.6)),[0,0,o.z||0])),{s:L,ax:R(.20,.34),life:R(.16,.34),c:o.c||GOLD,d:o.d||NAVY,mode:8,q:d,ein:.01,eout:.6,wait:R(o.wait??.10),sd:R(50)})}}
 shake(a){this.sh=Math.max(this.sh,a)}
 punch(z){if(!this.calm)this.pz=z}
 rate(k,r,dt,f){let n=(this.acc[k]||0)+r*dt;while(n>=1){f();n--}this.acc[k]=n}
 // 光の尾：いまの両はし a,b を足していく。on=false なら消えていく
 track(k,a,b,on,o={}){const q=this.rib[k]||(this.rib[k]={L:[],o});q.o=o;q.L.unshift({a,b,on,t:0});if(q.L.length>40)q.L.pop()}
 step(dt){this.t+=dt;this.sh*=Math.exp(-dt*9);this.pz*=Math.exp(-dt*8);for(const q of this.P){q.t+=dt;if(q.t<0)continue;const k=Math.exp(-q.dr*dt);q.v=[q.v[0]*k,(q.v[1]+q.g*dt)*k,q.v[2]*k];if(q.fl){q.v[0]+=S(this.t*3.1+q.sd*7)*q.fl*dt*4;q.v[2]+=C(this.t*2.7+q.sd*5)*q.fl*dt*4}q.p=add(q.p,mul(q.v,dt));q.r+=q.w*dt;if(q.at)q.p=q.at();if((q.k===0||q.k===7||q.k===13||q.k===14)&&q.p[1]<.35&&!q.nf){q.p[1]=.35;q.v=mul(q.v,.2);q.wq=mul(q.wq,.2)}if(q.wq){const w=q.wq;q.q=Qt.mul(Qt.eu(w[0]*dt,w[1]*dt,w[2]*dt),q.q)}if(q.k===8||q.k===9)q.sd+=dt*(q.k===9?9:1)}
  this.P=this.P.filter(q=>q.t<q.life);for(const k in this.rib){const q=this.rib[k];for(const s of q.L)s.t+=dt;while(q.L.length&&q.L[q.L.length-1].t>(q.o.life||.22))q.L.pop();if(!q.L.length)delete this.rib[k]}}
 draw(cam,vp){const gl=this.gl,V=cam.view,rt=[V[0],V[4],V[8]],up=[V[1],V[5],V[9]],fw=[-V[2],-V[6],-V[10]];
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
    {const D=[];for(const k in this.rib){const q=this.rib[k],L=q.L,lf=q.o.life||.22,c=q.o.c||GOLD,d=q.o.d||RED,al=q.o.a??.9,ad=q.o.add||0;for(let i=0;i+1<L.length;i++){const s=L[i],e=L[i+1];if(!s.on||!e.on)continue;const u=s.t/lf,v=e.t/lf;const pt=(s,u)=>{if(s.b){const m=mul(add(s.a,s.b),.5),h=mul(sub(s.a,s.b),.5*(1-u*.75));return[add(m,h),sub(m,h)]}const o=L[Math.min(i+1,L.length-1)].a,t=sub(L[i].a,o),n=cross(len(t)>.01?nrm(t):up,fw),w=(q.o.w||.3)*(1-u);const m=len(n)>.05?nrm(n):rt;return[add(s.a,mul(m,w)),sub(s.a,mul(m,w))]};const A=pt(s,u),B=pt(e,v),f=(p,u,y)=>D.push(p[0],p[1],p[2],u,y,c[0],c[1],c[2],al,d[0],d[1],d[2],ad);f(A[0],u,1);f(A[1],u,-1);f(B[0],v,1);f(B[0],v,1);f(A[1],u,-1);f(B[1],v,-1)}}
   if(D.length){gl.useProgram(this.rp.p);gl.uniformMatrix4fv(this.rp.u.uVP,false,vp);gl.bindVertexArray(this.vr);gl.bindBuffer(gl.ARRAY_BUFFER,this.rb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(D),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,D.length/13)}}
  const L=[];for(const q of this.N){q.z=dot(sub(q.p,cam.eye),fw)-1.2-(q.push||0)*2;L.push(q)}for(const q of this.P)if(q.t>=0){q.z=q.k===11?-1e3:q.k===8?1e4:dot(sub(q.p,cam.eye),fw)-(q.k===10?30:0);L.push(q)}L.sort((a,b)=>b.z-a.z);
  if(L.length){const D=this.D;let n=0;for(const q of L){const u=q.t/q.life,e=1-Math.pow(1-u,q.ease);let s=q.s0+(q.s1-q.s0)*e;if(q.mode===7){const w=cl(q.t/.16);s=q.s1*(w<1?1+2.4*Math.pow(w-1,3)+1.4*Math.pow(w-1,2):1)}if(q.mode===5)s=q.s1*(u<.25?sm(u/.25):Math.pow(1-(u-.25)/.75,.7));
    let X,Y;if(q.mode===3||q.mode===2){X=mul(Qt.rot(q.q,[1,0,0]),s*q.ax);Y=mul(Qt.rot(q.q,[0,1,0]),s)}else if(q.mode===1){X=[s*C(q.r),0,s*S(q.r)];Y=[s*S(q.r),0,-s*C(q.r)]}else if(q.mode===4){const v=nrm(q.v),x=cross(v,fw);Y=mul(v,s*(.4+len(q.v)*.045));X=mul(len(x)>.05?nrm(x):rt,s*q.ax)}else if(q.mode===8){const v=add(mul(rt,q.q[0]),mul(up,q.q[1]));Y=mul(v,s);X=mul(nrm(cross(v,fw)),s*q.ax)}else if(q.mode===6){Y=[0,s,0];X=mul(rt,s*q.ax)}else{const c=C(q.r)*s,z=S(q.r)*s;X=mul(add(mul(rt,c),mul(up,z)),q.ax);Y=add(mul(up,c),mul(rt,-z))}
    let P=q.push?sub(q.p,mul(fw,q.push)):q.p;if(q.mode===7){const w=vp[3]*P[0]+vp[7]*P[1]+vp[11]*P[2]+vp[15],x=(vp[0]*P[0]+vp[4]*P[1]+vp[8]*P[2]+vp[12])/w,k=Math.hypot(vp[0],vp[4],vp[8])/w,h=q.s1*q.ax*.93*k,m=Math.max(0,.97-h),c=cl(x,-m,m);P=add(P,mul(rt,(c-x)/k))}const al=q.a*(q.ein?cl(u/q.ein):1)*(u>q.eout?1-(u-q.eout)/(1-q.eout):1),pr=q.pr+(q.pr1-q.pr)*e;D.set([P[0],P[1],P[2],X[0],X[1],X[2],Y[0],Y[1],Y[2],q.c[0],q.c[1],q.c[2],al,q.d[0],q.d[1],q.d[2],q.add,q.k,u,q.sd,pr],n*NF);n++}
   const p=this.pr;gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.uVP,false,vp);gl.uniform1f(p.u.uAsp,this.asp);gl.uniform1f(p.u.uDim,this.dim);if(this.tx){gl.activeTexture(gl.TEXTURE10);gl.bindTexture(gl.TEXTURE_2D,this.tx);gl.uniform1i(p.u.uTx,10)}gl.bindVertexArray(this.va);gl.bindBuffer(gl.ARRAY_BUFFER,this.ib);gl.bufferSubData(gl.ARRAY_BUFFER,0,D.subarray(0,n*NF));gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)}
  gl.bindVertexArray(null);gl.disable(gl.BLEND);gl.depthMask(true)}
}
Object.assign(Fx,{RED,ROSE,WINE,GOLD,PALE,VIO,NAVY,INK,R,pick,FXV,FXF,RBV,RBF});return Fx})();
// ---------- 姿と動き（キャラクターずかんと同じもの） ----------
const MT=13.8,BRK=9.5; // たたずむ：ときどき杖を回す

const POSE={
 // 杖を遠くに突き、体をひねって腰に手をあてる。ときどき杖をくるりと回す
 idle(t,e=0){const b=S(t*1.25),s=S(t*.55),u=(e%BRK),on=u>4.6&&u<6.7;const q0=E(0,0,.10),P0=[-5.6,0,3.7];
  const o=ST({root:[.55+.06*s,-.46+.04*b,-.2],hips:[.02,.40,-.075],spine:[-.05,-.06,.07],chest:[-.085+.022*b,-.12,.085],neck:[.07,-.06,-.03],head:[.20-.014*b,-.14+.03*s,-.075],fL:[2.75,1.30,-1.5,0,.80,0],fR:[-3.0,1.30,2.3,0,-.28,0],kL:[.75,0,1],kR:[-.35,0,1],
   R:staff(P0,18.3+.05*b,'R',{q:q0}),L:{t:[4.55,19.0+.05*b,-.35],d:[-.62,-.50,.60],n:[-.75,.10,-.65],k:[.85,1.1,.95,1.2,.30],p:[1,.12,-.42]},cane:{p:P0,q:q0},wind:1.55});if(!on)return o;
  const g=kf(u,[[4.6,add(P0,QR(q0,[0,18.3,0]))],[4.95,[-6.2,21.6,4.6]],[5.95,[-6.4,21.0,4.4]],[6.30,add(P0,QR(q0,[0,18.3,0])),'b']]),h=kf(u,[[4.6,18.3],[4.95,11.2],[5.95,11.2],[6.30,18.3]]),a=kf(u,[[4.6,.10],[4.85,.55],[5.95,-TAU*2-.25,'q'],[6.18,-TAU*2+.10]]),k=kf(u,[[4.6,0],[4.95,1],[5.9,1],[6.35,0]]);
  const q=E(0,0,a),up=QR(q,[0,1,0]),H=staff(sub(g,mul(QR(q0,[0,1,0]),h)),h,'R',{q:q0});o.R={...H,hd:null,p:[-1,-.2,-.6]};o.cane={p:sub(g,mul(up,h)),q};o.chest=add(o.chest,[-.05*k,.10*k,-.05*k]);o.head=add(o.head,[-.06*k,-.10*k,.10*k]);o.root=add(o.root,[0,.2*k,0]);return o},
 // 仁王立ち：杖をふり上げ、地面を打つ。足もとに花の陣が開く
 guard(t,e=9){const b=S(t*1.15),y=kf(e,[[.16,0],[.36,4.6,'o'],[.46,4.9],[.53,0,'i']]),up=y/4.9,hit=kf(e,[[.47,0],[.53,1],[.62,1.05],[1.0,0]]),P=[0,y,5.2],A=e<.5;
  return ST({root:[0,-.95+1.7*up-1.5*hit+.03*b,.1],hips:[-.03-.06*up+.10*hit,0,0],spine:[-.02-.04*up+.06*hit,0,0],chest:[-.075+.022*b-.06*up+.08*hit,0,0],neck:[.09,0,0],head:[.25-.015*b-.22*up,.02*S(t*.5),0],fL:[3.75,1.30,.5,0,.52,0],fR:[-3.75,1.30,.5,0,-.52,0],kL:[.85,0,1],kR:[-.85,0,1],R:staff(P,18.3+.04*b,'R',{n:[1,0,.55],p:[-1.6,.32,-.25]}),L:staff(P,16.9+.04*b,'L',{n:[-1,0,.55],p:[1.6,.32,-.25]}),cane:{p:P},wind:A?.6:2.0,mask:'calm',look:.8})},
 // 肩で風を切って歩く。一歩ごとに沈んで、はねる
 walk(t){const T=t*.80,TA=TAU,fr=x=>x-Math.floor(x),F=.58,A=3.5;const foot=u=>{if(u<F){const k=u/F,h=cl((k-.66)/.34);return[lerp(A,-A,k),.95*h*h,.70*h*h-.34*(1-sm(k/.16))]}const k=(u-F)/(1-F);return[lerp(-A,A,back(k,.8)),.95*(1-k)*(1-k)+2.7*S(PI*Math.pow(k,.85)),lerp(.70,-.50,sm(k*1.1))]};
   const uL=fr(T),uR=fr(T+.5),l=foot(uL),r=foot(uR),c=C(TA*(uL-.02)),s=S(TA*(uL-.04)),b=C(2*TA*(uL-.09)),b2=C(2*TA*(uL-.18));const cu=fr(T+.5),cz=cu<F?lerp(3.9,-2.0,cu/F):lerp(-2.0,3.9,sm((cu-F)/(1-F))),cy=cu<F?0:2.6*S(PI*(cu-F)/(1-F)),tilt=cu<F?lerp(-.14,.16,cu/F):lerp(.16,-.14,sm((cu-F)/(1-F))),q=E(-tilt,0,.05),P=[-5.9,cy,cz-1.0];
   return ST({yw:.52,root:[.50*s,-.85-.58*b,0],sq:1-.030*b2,hips:[.02,-.26*c,.075*s],spine:[-.04,.16*c,-.05*s],chest:[-.09+.03*b2,.26*c,-.075*s],neck:[.05,-.05*c,.01*s],head:[.15-.05*b2,-.16*c,.05*s],fL:[.75,1.30+l[1],l[0],l[2],.20,0],fR:[-.75,1.30+r[1],r[0],r[2],-.20,0],kL:[.35,0,1],kR:[-.35,0,1],R:staff(P,17.8-cy*.3,'R',{q}),L:{t:[5.6-.5*c,17.6+1.1*c*c,.7-3.7*c],d:[-.16,-1,.30-.75*c],n:[-1,0,-.1],k:[.6,.7,.7,.8,.3],p:[.95,.05,-.9]},cane:{p:P,q},wind:2.1})},
 // 決めポーズ：ひと回りして、杖にもたれ、広げた指ごしににらむ
 pose(t,e=9){const b=S(t*1.2),k=kf(e,[[.10,0],[.52,1]]),q=E(0,0,.19),P=[-3.7,0,1.9],yw=kf(e,[[0,0],[.14,-.55],[.60,TAU+.16,'q'],[.86,TAU]]),up=S(PI*k);
  return ST({yw,root:[1.35,-1.55+.05*b+1.6*up,-.1],sq:1+.10*up,hips:[-.02,.16,-.15],spine:[-.06,-.02,-.08],chest:[-.10+.018*b,-.16,-.06],neck:[.09,.02,.08],head:[.23,.06,.24],fL:[4.3,1.30,1.5,-.10,.70,0],fR:[-1.7,1.30,.2,0,-.45,0],kL:[.7,0,1],kR:[-.7,0,1],R:staff(P,19.2,'R',{q}),L:{t:[4.2,22.7+.05*b,4.1],d:[-.42,.90,-.10],n:[-.30,-.10,-1],k:CLAW,p:[1.2,-.75,-.25],s:1.12},cane:{p:P,q},mask:'calm',wind:2.7,look:.5})},
 // 腕をしならせ、指をならし、二本の指であいさつ
 wave(t,e=9){const T=3.4,u=e%T,o=POSE.idle(t,0),k=kf(u,[[0,0],[.18,-.28],[.46,1,'b'],[2.4,1],[2.9,0]]),f=kf(u,[[.62,0],[.74,-.22],[.90,1,'b'],[2.4,1],[2.8,0]]),fl=kf(u,[[1.5,0],[1.62,1],[1.80,0],[1.92,1],[2.10,0]]);
  o.L={t:lerp3([5.2,17.8,1.0],lerp3([3.4,28.4,2.9],[8.3,27.2,4.6],f),k),d:lerp3([-.2,-1,.3],lerp3([-.72,.68,-.1],[-.02+.30*fl,1,.32],f),cl(k)),n:lerp3([-1,0,0],[-.35,-.25,-1],cl(k)),k:k>.4?(f>.4?[-.06,.05,.02,.08,.75]:[.55,.75,.35,.55,.55]):FIST,p:[1.5,.1,-.4],s:1+.42*cl(f)*cl(k)};
  o.chest=add(o.chest,[-.05*k,.16*k,-.10*k]);o.head=add(o.head,[-.04*f,.05,-.20*cl(f)]);o.root=add(o.root,[-.35*k,-.25*(1-cl(k))*S(cl(u/.3)*PI)+.25*f,0]);o.mask=f>.4&&u<2.6?'wink':'calm';o.hs=1+.05*cl(f);return o},
 // 大きく腕を回し、マントをひるがえして礼をする
 bow(t,e=9){const T=4.8,u=e%T,b=S(t*1.1);const A=ST({root:[0,.15,.3],hips:[-.10,0,0],spine:[-.08,0,0],chest:[-.14,-.10,0],head:[-.08,0,.05],fL:[1.7,1.3,.6,0,.25,0],fR:[-2.2,1.3,-.8,0,-.5,0],L:{t:[7.4,29.0,1.8],d:[.45,.85,.1],n:[-.3,0,1],k:OPEN,p:[1.4,.2,-.3],s:1.1},R:{t:[-8.4,25.0,.6],d:[-.9,.4,.2],n:[0,.4,1],k:OPEN,p:[-1,-.2,-.6]},wind:2.4,mask:'calm'});
  const B=ST({root:[0,-1.35+.04*b,-2.0],hips:[.62,0,0],spine:[.28,0,0],chest:[.18,-.06,0],neck:[.05,0,0],head:[.10,.0,.10],fL:[1.35,1.30,2.7,-.12,.10,0],fR:[-1.95,1.30,-1.9,0,-.60,0],L:{t:[.9,18.6,4.4],d:[-1,.18,.05],n:[.05,.35,-1],k:[.12,.20,.16,.24,.05],p:[1.6,-.4,.2]},R:{t:[-9.3,21.4,-4.2],d:[-1,.42,-.40],n:[.2,1,.35],k:OPEN,p:[-.6,-.4,-1],s:1.08},look:0,mask:'blue',wind:1.4});
  return run(u,POSE.idle0(t),[[0,.42,A,x=>back(x,1.4)],[.55,.42,B,x=>back(x,1.6)],[3.1,.45,A],[3.6,.7,POSE.idle0(t)]])},
 idle0(t){const o=POSE.idle(t,0);return o},
 // ちぢんで、ひねって、飛び上がる
 wow(t,e=9){const T=1.9,n=Math.floor(e/T),u=e%T,a=kf(u,[[0,0],[.30,-4.2],[.40,-4.4],[.52,1.0,'l'],[.88,3.7,'o'],[1.20,1.0,'i'],[1.32,-3.6,'o'],[1.62,.3],[1.9,0]]),air=cl((a-.3)/3.4),cr=cl(-a/4.4),up=kf(u,[[0,.15],[.36,-.25],[.60,1,'o'],[1.12,1],[1.34,.25],[T,.15]]),w=S(e*11)*.12,yw=n%2?kf(u,[[.30,-.35],[.46,-.35],[1.22,TAU,'q'],[T,TAU]]):0;
   return ST({off:[0,Math.max(0,a-.3)*1.05,0],yw:n%2?yw:0,root:[0,Math.min(a,.3)-.2,0],sq:1+.20*S(cl((u-.40)/.42)*PI)-.17*cr-.10*S(cl((u-1.20)/.22)*PI),hs:1+.10*air,hips:[.26*cr-.10*air,0,.06*w],spine:[.14*cr-.12*air,0,0],chest:[.14*cr-.16*air,0,w],neck:[0,0,0],head:[-.12*air+.10*cr,0,-w*1.4],fL:[2.4+air*4.0,1.30+air*3.4,.3-air*1.0,.5*air,.30+.4*air,0],fR:[-2.4-air*4.0,1.30+air*3.4,.3-air*1.0,.5*air,-.30-.4*air,0],kL:[1,0,1],kR:[-1,0,1],
   L:{t:lerp3([4.6,17.0,4.2],[7.9,30.2,1.7],up),d:lerp3([.1,-.3,1],[.45+w,1,.1],cl(up)),n:lerp3([-1,0,0],[0,-.1,1],cl(up)),k:up>.5?SPREAD:FIST,p:[1.4,-.2,-.3],s:1+.35*air},R:{t:lerp3([-4.6,17.0,4.2],[-7.9,30.2,1.7],up),d:lerp3([-.1,-.3,1],[-.45+w,1,.1],cl(up)),n:lerp3([1,0,0],[0,-.1,1],cl(up)),k:up>.5?SPREAD:FIST,p:[-1.4,-.2,-.3],s:1+.35*air},mask:'joy',fl:'w',wind:.6,look:.6})},
 // その場で、つま先立ちのふた回り。両手を広げて「どうだ」
 spin(t,e=9){const T=4.6,u=e%T,b=S(t*1.3);const yw=kf(u,[[0,0],[.34,-1.25],[.42,-1.3],[1.40,TAU*2+.45,'q'],[1.75,TAU*2]]);
  const W=ST({root:[.2,-3.2,0],sq:.93,hips:[.10,-.25,0],spine:[.08,-.25,0],chest:[.06,-.35,.05],head:[.10,.75,0],fL:[1.9,1.3,1.0,0,.2,0],fR:[-1.9,1.3,-1.2,.2,-.3,0],L:{t:[-1.4,20.6,5.0],d:[-1,-.1,.1],n:[0,0,-1],k:FIST,p:[1.3,-.3,.3]},...held([-4.6,18.6,4.4],[.35,1,-.10],10.5),wind:.4,look:0});
  const N=ST({root:[0,.75,0],sq:1.07,hips:[-.02,0,0],chest:[-.10,0,0],head:[-.02,0,0],fL:[.25,2.35,.1,.75,0,0],fR:[-1.7,9.4,1.6,1.0,-.5,0],kL:[.2,0,1],kR:[-1,.15,.7],L:{t:[8.9,27.0,.4],d:[.95,.35,.05],n:[0,.2,1],k:OPEN,p:[.6,-1,-.4]},...held([-8.6,24.4,.8],[-.42,1,.05],10.8),wind:0,look:0,mask:'joy'});
  const D=ST({root:[0,-.85+.05*b,0],hips:[-.04,.0,0],spine:[-.06,0,0],chest:[-.13+.02*b,0,0],neck:[.04,0,0],head:[.03,0,-.10],fL:[3.1,1.3,1.8,-.10,.5,0],fR:[-2.5,1.3,-1.4,0,-.7,0],L:{t:[8.9,26.7+.08*b,2.6],d:[.85,.50,.25],n:[-.25,.35,1],k:OPEN,p:[1,-.5,-.6],s:1.18},...held([-8.3,23.4+.08*b,2.4],[-.34,1,.10],10.8),wind:1.7,mask:u<3.6?'joy':'calm'});
  const o=run(u,D,[[0,.30,W],[.40,.22,N],[1.22,.34,D,x=>back(x,1.8)]]);o.yw=yw;return o},
 // 指をならすと、けむりになって消える。目だけが少し残って、別の所から出てくる
 vanish(t,e=9){const T=5.0,u=e%T,o0=POSE.idle0(t),b=S(t*1.3);const A={...o0,L:{t:[4.0,28.6,3.6],d:[-.35,1,.1],n:[-.35,-.25,-1],k:u>.52?[.2,.3,1.2,1.3,.6]:[.45,.70,.45,.75,.45],p:[1.5,.1,-.4],s:1.35},head:[.12,-.05,-.16],mask:u>.52?'wink':'calm'};
  const D=ST({root:[0,-1.0+.05*b,0],hips:[-.05,-.12,0],spine:[-.05,0,0],chest:[-.12+.02*b,.05,-.05],neck:[.04,0,0],head:[.10,.05,.17],fL:[3.4,1.3,1.6,-.08,.6,0],fR:[-2.6,1.3,-1.2,0,-.7,0],L:{t:[8.5,24.6+.1*b,3.0],d:[.80,.35,.45],n:[-.2,1,.3],k:OPEN,p:[1,-.6,-.6],s:1.2},...held([-7.2,19.6,3.6],[-.30,1,.06],14),wind:2.0,mask:u>2.6&&u<4?'joy':'calm'});
  if(u<1.75){const o=run(u,o0,[[.05,.34,A,x=>back(x,1.8)]]);const k=kf(u,[[.66,0],[.80,-.40],[1.03,1]]);o.sq=k<0?1+k*.62:1+k*1.5;o.yw=kf(u,[[.74,0],[1.02,7,'i']]);o.thin=cl(k);o.hide=u>=1.02;o.look=0;return o}
  const o=u<4.3?D:run(u,D,[[4.3,.6,o0]]);o.sq=kf(u,[[1.75,.35],[1.92,1.24,'o'],[2.10,.92],[2.28,1.04],[2.45,1]]);o.off=[0,kf(u,[[1.75,2],[1.90,3.0,'o'],[2.08,0,'i']]),0];return o},
 // 変面：仮面をはぎ取ると、闇に目だけが光る。輪になって浮かぶ仮面が、つぎつぎに飛んできてはまる
 mask(t,e=9){const u=e%MT,b=S(t*1.3),B=POSE.idle0(t),pl=o=>({R:B.R,cane:B.cane,...o});
  const A0=ST(pl({root:[.4,-.7,-.1],hips:[.03,.36,-.06],spine:[.02,-.04,.05],chest:[.02,-.10,.02],neck:[.10,0,0],head:[.26,.10,-.10],fL:B.fL,fR:B.fR,kL:B.kL,kR:B.kR,L:{t:[3.3,25.0,3.7],d:[-.42,.90,.05],n:[-.62,-.05,-1],k:CLAW,p:[1.4,-.35,-.1],s:1.12},wind:1.2,look:.3}));
  const A1=ST(pl({root:[.1,.25,-.2],hips:[-.05,.20,-.02],spine:[-.08,.12,-.02],chest:[-.14,.22,-.04],neck:[-.02,0,0],head:[-.12,-.20,.18],fL:B.fL,fR:B.fR,kL:B.kL,kR:B.kR,L:{t:[9.4,28.4,1.6],d:[.80,.62,.1],n:[0,-.1,1],k:SPREAD,p:[1,-.2,-.5],s:1.35},wind:3.0,look:.2}));
  const V=ST(pl({root:[.35,-1.15+.05*b,-.1],hips:[.02,.30,-.05],spine:[.02,-.04,.04],chest:[-.04+.03*b,-.10,.03],neck:[.12,0,0],head:[.30-.02*b,-.10+.05*S(t*.7),-.05],fL:[3.4,1.3,-1.2,0,.75,0],fR:[-3.2,1.3,2.0,0,-.3,0],kL:[.75,0,1],kR:[-.4,0,1],L:{t:[8.0,21.6+.16*b,4.0],d:[.45,.10,.8],n:[-.25,1,.1],k:CLAW,p:[1,-.7,-.5],s:1.15},wind:2.4,look:.6}));
  const J=ST({root:[0,-.7+.05*b,0],hips:[-.04,-.08,0],spine:[-.06,0,0],chest:[-.14+.03*b,.06,0],neck:[.02,0,0],head:[-.05,.02,.16+.05*S(t*9)],fL:[3.0,1.3,1.8,-.25,.6,0],fR:[-2.4,1.3,-1.2,0,-.6,0],L:{t:[8.8,27.6+.1*b,2.6],d:[.70,.75,.25],n:[-.2,.2,1],k:SPREAD,p:[1,-.5,-.6],s:1.25},...held([-7.8,25.2,2.6],[-.30,1,.10],11),wind:1.6,look:.6});
  const D=ST(pl({root:[.5,-1.7+.06*b,-.9],hips:[.24,.26,-.04],spine:[.18,-.04,.03],chest:[.16+.03*b,-.10,.03],neck:[.10,0,.05],head:[.34+.02*b,.06,.24],fL:[2.4,1.3,-1.4,0,.6,0],fR:[-2.6,1.3,2.2,0,-.2,0],kL:B.kL,kR:B.kR,L:{t:[1.6,21.6,4.0],d:[-.92,.34,.05],n:[.05,.25,-1],k:[.14,.22,.20,.28,.05],p:[1.6,-.3,.1],s:1.05},wind:.7,look:.1}));
  const W0=ST(pl({root:[.3,-2.4,0],sq:.95,hips:[.08,.0,0],spine:[.06,-.20,0],chest:[.05,-.30,0],head:[.15,.5,0],fL:[2.0,1.3,.4,0,.3,0],fR:[-1.8,1.3,.6,0,-.3,0],L:{t:[1.0,21.0,5.0],d:[-1,.1,.1],n:[0,0,-1],k:FIST,p:[1.3,-.3,.3]},wind:.6,look:0}));
  const W1=ST(pl({root:[.8,.1+.10*S(e*21),-.7],sq:1.05,hips:[-.12,.05,-.04],spine:[-.10,0,-.02],chest:[-.14,-.05,-.02],neck:[-.04,0,0],head:[-.10,.02,.10+.03*S(e*25)],fL:[2.0,1.75,.9,.45,.3,0],fR:[-1.9,1.75,.2,.45,-.3,0],L:{t:[6.6,28.3,4.4],d:[.22+.06*S(e*24),1,.1],n:[-.2,-.05,1],k:SPREAD,p:[1.3,-.6,-.2],s:1.42},wind:2.2,look:.7}));
  const K=ST(pl({root:[-.55,-.75+.04*b,.1],hips:[.02,.10,.13],spine:[-.03,.06,-.08],chest:[-.05,.20,-.09],neck:[.04,.02,.02],head:[.14,-.10,.26],fL:[3.3,1.3,1.0,-.12,.7,0],fR:[-1.9,1.3,-.2,0,-.3,0],L:{t:[3.6,24.4+.05*b,8.0],d:[-.16,.10,1],n:[-.95,.0,-.15],k:[-.06,.04,1.42,1.62,-.45],p:[1,-.5,-.2],s:1.5},wind:1.9,look:1}));
  const Q=ST(pl({root:[.5,-.4+.05*b,-.2],hips:[0,.52,-.08],spine:[-.04,.06,.06],chest:[-.08+.02*b,.08,.06],neck:[0,-.10,0],head:[-.10,-.62,-.10],fL:[2.6,1.3,-1.6,0,.9,0],fR:[-2.7,1.3,2.0,0,-.1,0],kL:[.9,0,1],kR:[-.2,0,1],L:{t:[7.6,22.6+.10*b,4.8],d:[.35,.18,1],n:[-.2,1,-.15],k:[.10,.16,.18,.26,.05],p:[1,-.7,-.4],s:1.1},wind:2.8,look:.25,fl:'b'}));
  const fl=Math.floor(cl((u-8.95)/.16,0,5)),sg=fl%2?1:-1;
  const X=ST(pl({root:[.4+.25*sg,-1.0,0],hips:[0,.25,-.04],chest:[-.04,-.05+.10*sg,.04*sg],neck:[.05,0,0],head:[.10,-.05+.42*sg,-.12*sg],hs:1.06,fL:B.fL,fR:B.fR,kL:B.kL,kR:B.kR,L:{t:[2.6+1.9*sg,22.4,6.0],d:[-.8,.6,.1],n:[-.05,.2,-1],k:OPEN,p:[1.5,-.5,.0],s:1.3},wind:1.5,look:0}));
  const G=ST({root:[0,-5.2,-.4],sq:.92,hips:[.42,0,0],spine:[.28,0,0],chest:[.26,0,0],neck:[.12,0,0],head:[.40,0,0],fL:[3.4,1.3,1.2,0,.5,0],fR:[-3.4,1.3,.6,0,-.5,0],kL:[.8,0,1],kR:[-.8,0,1],L:{t:[-.6,18.4,6.6],d:[-.9,.5,.1],n:[0,.2,-1],k:CLAW,p:[1.4,-.1,-.2],s:1.1},...held([-3.0,14.0,5.6],[-.95,.22,.12],10.5),wind:.4,look:0});
  const r=S(e*34)*.05,H=ST({root:[0,-3.5+.10*b+r,.5],hips:[.10,.10,0],spine:[.06,0,0],chest:[-.02+.04*b,-.02,0],neck:[.02,0,0],head:[.10,-.06,-.06+r],hs:1.05,fL:[5.0,1.3,1.6,0,.75,0],fR:[-4.6,1.3,.2,0,-.75,0],kL:[.95,.05,1],kR:[-.95,.05,1],L:{t:[8.5,16.4+r,5.2],d:[-.15,-.45,.95],n:[-.55,-.65,.10],k:[.35,.75,.45,.85,-.25],p:[1,.35,-.6],s:1.42},...held([-8.0,17.6,2.4],[-.62,.80,-.10],12),wind:3.4,look:.8});
  const Z=ST(pl({root:[.4,-.3,-.1],hips:[0,.34,-.05],spine:[-.04,-.04,.05],chest:[-.08,-.05,.05],neck:[.05,0,0],head:[-.08,-.10,-.02],fL:B.fL,fR:B.fR,kL:B.kL,kR:B.kR,L:{t:[3.0,29.8,4.4],d:[-.85,.50,0],n:[-.05,-.1,-1],k:[.02,.10,.04,.12,-.1],p:[1.5,-.2,0],s:1.2},wind:1.8,look:.4}));
  const Z0=mixP(Z,Z,1);const Zl={...Z0,L:{...Z0.L,t:[3.4,21.4,5.2]}};
  const o=run(u,B,[[0,.34,A0],[.42,.15,A1,x=>back(x,2)],[.92,.42,V],[1.88,.20,J,x=>back(x,2)],[3.00,.14,{...D,L:Z.L,head:[-.05,0,.05]}],[3.16,.42,D],[4.34,.18,W0],[4.66,.24,W1,x=>back(x,1.8)],[5.92,.22,K,x=>back(x,2)],[7.14,.14,{...Q,L:{...Z.L,t:[-3.0,27.6,4.4]},head:[.10,.2,0]}],[7.30,.34,Q,x=>back(x,1.2)],[8.62,.24,X],[8.95,.09,X],[9.86,.42,G],[10.60,.13,H,x=>back(x,2.4)],[12.55,.22,Zl],[12.80,.26,Z,x=>back(x,1.2)],[13.10,.46,B]]);
  o.yw=kf(u,[[4.34,0],[4.52,-.55],[5.02,TAU+.2,'q'],[5.20,TAU]]);o.show=1;o.cam=[kf(u,[[0,1],[.36,1.45],[.50,1.2,'o'],[.74,1.3],[1.0,2.25],[1.46,2.35],[1.66,1.06],[1.90,1.10],[2.05,1.30,'o'],[2.9,1.36],[3.14,1.95,'o'],[4.25,1.70],[4.45,1.12],[4.74,1.36,'o'],[5.55,1.45],[5.75,1.2],[5.98,1.75,'o'],[7.05,1.85],[7.22,1.6],[7.5,1.8,'o'],[8.7,1.62],[8.94,2.15],[9.86,2.3],[10.1,1.34],[10.6,1.5],[10.68,1.0,'o'],[11.1,1.06],[12.45,2.0],[12.7,2.25],[13.2,2.0],[13.75,1]]),kf(u,[[0,23.5],[.36,25],[1.0,25.4],[1.5,25.4],[1.68,22],[2.05,22.9],[2.9,23.1],[3.14,24.1],[4.3,23.5],[4.45,18.5],[4.74,22.7],[5.7,23.1],[5.98,23.9],[7.1,24.1],[8.8,24.1],[8.95,25.1],[9.86,25.1],[10.1,19.5],[10.6,18.5],[10.68,17.5],[11.1,18],[12.45,21.9],[12.7,25.1],[13.2,25.7],[13.75,22.5]])];if(u>8.95&&u<9.9)o.hs=1.06;if(!o.fl)o.fl=null;return o},
 // つぼみの杖をひらいて、花粉をこぼす
 work(t,e=9){const k=sm(e/.9),o=e>1.05,b=S(t*1.3),hit=kf(e,[[.90,0],[1.05,1],[1.45,0]]),G=[-3.7,16.3+.12*b+.9*hit,.3+.6*hit],u=nrm([.56+.18*S(t*.8),.30+.05*b+.10*hit,.76]),q=Qt.fromTo([0,1,0],u),P=sub(G,mul(u,8.2));return ST({root:[0,-1.0*k-.2,-.7*k],sq:1-.05*S(cl((e-.70)/.35)*PI)+.05*hit,hips:[.16*k-.06*hit,.10*k,0],spine:[.10*k,.05,0],chest:[.08*k-.08*hit,-.30*k,0],neck:[.06,.16*k,0],head:[.16*k,.18*k+.10*S(t*.8),-.10],fL:[1.9,1.30,2.6,0,.18,0],fR:[-2.6,1.30,-2.0,0,-.55,0],R:staff(P,8.2,'R',{q,n:[.55,.70,-.70],p:[-1.2,-.1,-.8]}),L:staff(P,13.6,'L',{q,n:[-.7,-.75,.80],p:[1.5,-.2,-.4]}),cane:{p:P,q},bud:o?1:0,mask:'calm',look:.2,wind:1.7})},
 // 脚をたたんで、目の高さを合わせる
 squat(t,e=9){const k=kf(e,[[0,0],[.12,-.05],[.46,1,'b'],[.8,1]]),b=S(t*1.2);return ST({root:[0,-14.6*k-.2+.05*b,-1.6*k],hips:[.26*k,0,0],spine:[.12*k,0,0],chest:[.06*k,.06,0],neck:[-.06*k,0,0],head:[-.10*k,.10*S(t*.7),.14+.05*S(t*.9)],fL:[3.1,1.30,1.5,0,.50,0],fR:[-3.1,1.30,1.5,0,-.50,0],kL:[.62,.25,1],kR:[-.62,.25,1],L:{t:lerp3([5.3,17.4,1.4],[3.3,8.7,8.0+.1*b],k),d:lerp3([0,-1,.3],[-.35,.30,1],cl(k)),n:lerp3([-1,0,0],[-.15,1,-.2],cl(k)),k:[.25,.35,.30,.40,.0],p:[1.4,-.2,-.5],s:1+.15*cl(k)},R:{t:lerp3([-5.3,17.4,1.4],[-5.9,9.9,5.9],k),d:lerp3([0,-1,.3],[.10,-.75,.65],cl(k)),n:lerp3([1,0,0],[.3,-.6,-.6],cl(k)),k:REST,p:[-1.5,.2,-.5]},mask:e>.55?'joy':'calm',sq:1-.12*S(cl((e-.36)/.26)*PI),hold:'w',look:1,wind:.6})},
 // つま先で、こっそりついていく。ときどき止まる
 sneak(t,e=9){const T=4.2,u=e%T,go=u<2.8,p=go?Math.floor(u/.7)+sm(((u%.7)/.7-.16)/.50):4,w=p*PI,c=C(w),fz=S(e*31)*(go?0:.02);const a=Math.floor(p)%2===0,sw=go?S(PI*(p%1)):0,zL=(a?lerp(-2.9,3.1,p%1):lerp(3.1,-2.9,p%1)),zR=(a?lerp(3.1,-2.9,p%1):lerp(-2.9,3.1,p%1)),ld=go?S(cl(((u%.7)/.7-.62)/.38)*PI):0,st=go?0:kf(u,[[2.8,0],[2.9,1,'o'],[3.3,0]]);
   return ST({root:[0,-2.9+1.2*sw-.6*ld,0],sq:1+.06*sw-.07*ld+.10*st,hs:1+.12*st,hips:[.26,0,.07*c],spine:[.22,.08*c,0],chest:[.22,.14*c,0],neck:[-.16,0,0],head:[-.24-.10*st,go?0:.45*S((u-2.8)*2.4),.12*c],fL:[1.15,1.30+(a?4.6*sw:.85),zL,a?.55-.9*sw:.45,.10,0],fR:[-1.15,1.30+(a?.85:4.6*sw),zR,a?.45:.55-.9*sw,-.10,0],L:{t:[2.7,22.0+.9*sw+fz+1.2*st,5.4],d:[-.05,-.95,.55],n:[0,-.6,-1],k:[.35,.55,.42,.62,.2],p:[1.5,-.4,-.4],s:1.1},R:{t:[-2.7,22.0+.9*sw-fz+1.2*st,5.4],d:[.05,-.95,.55],n:[0,-.6,-1],k:[.35,.55,.42,.62,.2],p:[-1.5,-.4,-.4],s:1.1},mask:go?'calm':'wow',look:go?1:.2,wind:.3})},
 // 登場：空から落ちてきて、片ひざで着地。顔を上げ、マントをはらって立つ
 enter(t,e=9){const b=S(t*1.2);const F=ST({root:[0,0,0],hips:[-.05,0,0],chest:[-.10,0,0],head:[.20,0,0],fL:[1.3,3.2,-1.6,.8,.1,0],fR:[-1.0,5.6,1.2,.6,-.1,0],kL:[.4,0,1],kR:[-.5,0,1],L:{t:[7.6,30.0,.5],d:[.4,1,.1],n:[0,0,1],k:SPREAD,p:[1,-.3,-.4]},...held([-7.4,25.5,-.5],[-.55,1,-.30],10.5),wind:0,look:0});
  const K=(h)=>ST({root:[.2,-10.7+.05*b,-1.6],hips:[.72,.10,0],spine:[.26,-.05,0],chest:[.20-.18*h,-.16,.05],neck:[-.12-.26*h,0,0],head:[-.10-.62*h,.04,.10*h],fR:[-3.5,1.30,3.4,0,-.38,0],fL:[3.2,2.45,-9.3,1.25,.12,0],kR:[-.7,.6,1],kL:[.55,-.5,1],L:{t:[2.6,2.0,6.2],d:[-.15,-1,.10],n:[-.6,0,-1],k:FIST,p:[1.4,.3,-.3],s:1.12},...held([-8.6,14.4,-3.4],[-.62,.62,-.42],10.5),wind:1.6,look:0});
  const L=ST({root:[.2,.1,0],hips:[-.05,.25,0],spine:[-.08,.10,.03],chest:[-.14,.25,.05],head:[.16,-.35,-.05],fL:[2.9,1.30,-1.2,0,.70,0],fR:[-3.1,1.30,2.2,0,-.28,0],L:{t:[9.4,24.6,2.2],d:[.95,.10,.2],n:[0,.2,1],k:OPEN,p:[1,-.2,-.7],s:1.2},R:staff([-5.6,0,3.7],18.3,'R',{q:E(0,0,.10)}),cane:{p:[-5.6,0,3.7],q:E(0,0,.10)},wind:3.4});
  const up=sm((e-.85)/.30);const o=e<.235?F:run(e,F,[[.235,.085,K(up)],[1.42,.40,L,x=>back(x,1.5)],[1.95,.45,POSE.idle0(t),x=>back(x,1.2)]]);
  o.off=[0,kf(e,[[0,48],[.32,0,'l']]),0];o.sq=(o.sq||1)*kf(e,[[0,1.26],[.27,1.32],[.33,.68,'l'],[.50,1.10],[.62,.96],[.74,1]]);if(e>2.6)o.next='idle';return o}
};
// 動きの中の、ここぞという瞬間に出すエフェクト

const EV={
 idle:{T:BRK,l:[[4.86,(a,f)=>{f.star(a.tip(),{s:1.6})}],[6.16,(a,f)=>{const p=a.W([-5.6,.2,3.7]);f.ring(p,{s1:5,life:.45});f.smoke(p,5,{s:.7,sp:5,ringy:1});f.sparks(p,8,{sp:18,s:.7});f.petals(p,8,{sp:12,s:.8});a.pop(-1.6);f.shake(.12)}],[7.4,(a,f)=>a.gleam(1.7)]]},
 guard:{l:[[.12,(a,f)=>f.twinkle(a.tip(),4,1.5)],[.53,(a,f)=>{const p=a.W([0,.15,5.2]);a.hs=.09;a.pop(-5);f.shake(.95);f.punch(.10);f.lines({life:.42});f.ring(p,{s1:15,life:.6,th:.30});f.ring(p,{s1:9,life:.5,c:Fx.ROSE,d:Fx.WINE,wait:.07});f.burst(add(p,[0,1.2,.5]),{s:5});f.smoke(p,16,{ringy:1,sp:19,s:1.9,r:1.4});f.sparks(p,22,{sp:46});f.petals(p,42,{sp:30,g:-9});f.loz(p,14,{sp:26});f.text(a.W([6.2,8.6,4]),0,{s:2.5,r:.14})}],[1.0,(a,f)=>a.gleam(2.0)]],run(a,f,dt,e){if(e<.56)return;f.cir.want=1;f.cir.p=a.W([0,.10,1.2]);f.cir.s=9.6;f.now('glow',a.W([0,13,-4.5]),{s:17,c:[.85,.10,.24],add:1,a:.34*sm((e-.56)/.4)*(1+.12*S(a.t*3)),push:0});f.rate('fla',42,dt,()=>{const r=Fx.R(PI*.86,PI*2.14),d=Fx.R(4.6,6.6);{const s=Fx.R(2.8,8.2)*(e<1?1.25:1);f.flame(a.W([C(r)*d,s*.80,S(r)*d-.4]),{s,c:Fx.pick([Fx.RED,[.78,.10,.30],Fx.VIO]),d:Fx.pick([Fx.WINE,Fx.NAVY])})}});f.rate('emb',9,dt,()=>{const r=Fx.R(TAU),d=Fx.R(3,7);f.put('loz',a.W([C(r)*d,.5,S(r)*d]),{v:[0,Fx.R(4,9),0],s0:.24,s1:.05,life:Fx.R(1,1.9),c:Fx.GOLD,d:Fx.RED,mode:3,q:E(Fx.R(6),Fx.R(6),0),wq:[4,6,0],fl:1.4})})}},
 walk:{run(a,f,dt){const T=a.t*.80,h=(o,x)=>{const n=Math.floor(T+o);if(a['st'+x]!==undefined&&n>a['st'+x]){const p=a.W([x*.8,.2,3.7]);f.smoke(p,4,{s:.75,sp:5,ringy:1});f.ring(p,{s1:3.6,life:.4,th:.25});f.petals(p,7,{sp:11,s:.85,g:-5,cols:[Fx.RED,Fx.ROSE,Fx.GOLD]})}a['st'+x]=n};h(0,1);h(.5,-1)}},
 pose:{l:[[.16,(a,f)=>f.petals(a.W([0,14,0]),26,{sp:26,flat:1,g:-3})],[.60,(a,f)=>{a.hs=.07;a.pop(-3.4);f.shake(.4);f.punch(.08);f.lines({life:.60,pr:.60,a:.55});f.ring(a.W([.5,.15,.5]),{s1:12,life:.6});f.smoke(a.W([.5,.3,.5]),10,{ringy:1,sp:13,s:1.3,r:2});f.petals(a.W([0,16,0]),34,{sp:28,flat:1,g:-5});f.loz(a.W([0,18,0]),10)}],[.80,(a,f)=>{a.gleam(2.1);f.text(a.W([5.4,33.6,1]),3,{s:2.3,r:.12})}]],run(a,f,dt,e){if(e>.14&&e<.62)f.rate('gh',13,dt,()=>f.ghost(a,{c:Fx.RED,d:Fx.VIO,life:.24,a:.42}));if(e>.8)a.drift(f,dt,8)}},
 wave:{T:3.4,l:[[.62,(a,f)=>{const p=a.hand('L',1.6);f.burst(p,{s:2.4,c:Fx.GOLD,d:[1,1,.95],n:9});f.ring(p,{face:1,s0:.4,s1:4.2,life:.34,th:.24});f.sparks(p,12,{sp:24,s:.7});f.text(add(p,[1.0,2.6,1]),1,{s:2.0,r:.16});a.hpop(1.8)}],[.92,(a,f)=>{f.star(a.eye(-1),{s:2.2});f.petals(a.hand('L',1.6),16,{sp:15,g:-5})}],[1.62,(a,f)=>f.twinkle(a.hand('L',2),5,1.8)]]},
 bow:{T:4.8,l:[[.30,(a,f)=>f.twinkle(a.hand('L',2),6,1.6)],[.90,(a,f)=>{f.petals(a.W([0,13,4]),44,{sp:22,flat:1,g:-4});f.ring(a.W([0,.15,.5]),{s1:10,life:.6,th:.22});f.text(a.W([-6.0,29.5,0]),4,{s:2.3,r:-.10})}]],run(a,f,dt,e){if(e%4.8>.8&&e%4.8<3)a.drift(f,dt,16)}},
 wow:{T:1.9,l:[[.46,(a,f)=>{const p=a.W([0,.2,.3]);f.smoke(p,12,{ringy:1,sp:14,s:1.5,r:1.2});f.ring(p,{s1:9});f.sparks(p,12,{sp:30});a.pop(3)}],[.84,(a,f)=>{const p=a.W([0,26,1]);f.loz(p,24,{sp:26});f.petals(p,30,{sp:24});f.twinkle(p,8,8);f.star(a.eye(1),{s:2})}],[1.22,(a,f)=>{const p=a.W([0,.15,.3]);a.hs=.05;a.pop(-4);f.shake(.6);f.ring(p,{s1:12,life:.55});f.smoke(p,14,{ringy:1,sp:17,s:1.7,r:1.4});f.petals(p,18,{sp:20})}]]},
 spin:{T:4.6,l:[[.44,(a,f)=>{f.smoke(a.W([0,.2,0]),9,{ringy:1,sp:12,s:1.2})}],[1.30,(a,f)=>{a.pop(-3.2);f.shake(.35);f.punch(.07);f.lines({life:.5,a:.5,pr:.62});f.ring(a.W([0,.15,.3]),{s1:14,life:.7});f.loz(a.W([0,20,1]),34,{sp:30});f.petals(a.W([0,16,0]),40,{sp:30});f.twinkle(a.W([0,22,2]),12,9)}],[1.55,(a,f)=>{f.star(a.hand('L',2),{s:2.4});f.star(a.tip(),{s:2.6,wait:.12})}]],run(a,f,dt,e){const u=e%4.6;if(u>.42&&u<1.34){f.rate('vor',90,dt,()=>{const r=Fx.R(TAU),h=Fx.R(.5,26),d=3.5+h*.16+Fx.R(1.6);f.put('petal',a.W([C(r)*d,h,S(r)*d]),{v:a.D([-S(r)*24,Fx.R(3,9),C(r)*24].map((v,i)=>i===1?v:-v)),dr:1.6,g:-3,s:Fx.R(.34,.70),life:Fx.R(.6,1.2),c:Fx.pick([Fx.RED,Fx.ROSE,Fx.WINE,Fx.GOLD]),d:Fx.WINE,mode:3,q:E(Fx.R(6),Fx.R(6),0),wq:[6,5,3],eout:.7})});f.rate('gh',12,dt,()=>f.ghost(a,{c:Fx.ROSE,d:Fx.VIO,life:.20,a:.32}))}if(u>1.4&&u<4)a.drift(f,dt,10)}},
 vanish:{T:5,l:[[.52,(a,f)=>{const p=a.hand('L',1.6);f.burst(p,{s:2.6,c:Fx.GOLD,d:[1,1,.95],n:9});f.ring(p,{face:1,s0:.4,s1:4.6,life:.34,th:.24});f.text(add(p,[1.6,2.4,1]),1,{s:2.0,r:.16,life:.46});a.hpop(2)}],[1.0,(a,f)=>{const p=a.W([0,13,0]);for(const h of[2.5,8,13.5,19,24.5,29])f.smoke(a.W([0,h,.5]),7,{sp:15,s:3.3,r:2.2,k0:.75,life:1.1});f.petals(p,52,{sp:30,r:3});f.loz(p,14,{sp:26});f.ring(a.W([0,.15,0]),{s1:11});f.shake(.4);f.text(a.W([5.2,31.5,4]),2,{s:2.9,r:.10})}],[1.74,(a,f)=>{for(const h of[2,8,15,22])f.smoke(a.W([0,h,.5]),7,{sp:25,s:2.7,r:2,k0:.8,life:.9});f.petals(a.W([0,14,0]),46,{sp:34});f.lines({life:.45,a:.5,pr:.60});f.shake(.6);f.punch(.08);f.ring(a.W([0,.15,0]),{s1:14,life:.6})}],[2.08,(a,f)=>{a.pop(-4);f.smoke(a.W([0,.2,0]),12,{ringy:1,sp:15,s:1.4,r:1.6});f.twinkle(a.W([0,22,3]),10,8)}],[2.5,(a,f)=>a.gleam(2.0)]],run(a,f,dt,e){const u=e%5;if(u>1.0&&u<1.74){const k=sm((u-1.12)/.18)*sm((1.72-u)/.12),y=28.4+1.2*S(u*5)*.4;for(const s of[-1,1]){const p=a.W([s*.62+.6*S(u*7),y,2]);f.now('glow',p,{s:2.0*k,c:Fx.GOLD,add:1,a:.8,push:5});f.now('star',p,{s:1.15*k,c:Fx.GOLD,ax:1.35,r:-s*.30,push:5.2})}}else if(u>2.3&&u<4.4)a.drift(f,dt,10)}},
 mask:{T:MT,l:[[.02,(a,f)=>a.fan(0)],[.50,(a,f)=>{const p=a.eye(0);a.rip();a.hs=.06;a.pop(2.6);f.shake(.5);f.ring(p,{face:1,s0:1,s1:7,life:.45,th:.26,c:Fx.PALE,d:Fx.VIO});f.smoke(p,9,{sp:11,s:1.3,r:.9,c:[.40,.30,.56],d:[.16,.10,.28],life:.72});f.lines({life:.4,a:.5,pr:.60});f.text(a.W([5.2,33.6,1]),4,{s:2.3,r:.10})}],[.62,(a,f)=>a.fan(1)],
  [.98,(a,f)=>a.gleam(1.5)],[1.60,(a,f)=>a.take('joy',.30)],[2.76,(a,f)=>f.twinkle(a.hand('L',2),4,1.4)],[3.02,(a,f)=>a.wipe('sad',.26,[0,-1])],[4.62,(a,f)=>a.put('wow')],[5.64,(a,f)=>a.take('wink',.30)],[7.16,(a,f)=>a.wipe('blue',.20,[.92,-.39])],
  [8.97,(a,f)=>a.put('calm',1)],[9.11,(a,f)=>a.put('joy',1)],[9.27,(a,f)=>a.put('sad',1)],[9.43,(a,f)=>a.put('wow',1)],[9.59,(a,f)=>a.put('wink',1)],[9.75,(a,f)=>a.put('blue',1)],[9.92,(a,f)=>{a.rip(1);a.sink()}],[10.66,(a,f)=>a.put('rage')],
  [12.60,(a,f)=>a.wipe('calm',.34,[0,1])],[13.12,(a,f)=>{a.gleam(2.6);a.hpop(1.6);f.text(a.W([5.4,33.6,1]),3,{s:2.3,r:.12})}]],
  run(a,f,dt,e){const u=e%MT,n=a.ms.worn,fc=()=>a.eye(0),W=(x,y,z)=>a.W([x,y,z]);
   if(u>.70&&u<10.5){const k=sm((u-.70)/.5)*sm((10.5-u)/.5);f.now('circle',W(...a.ms.c).map((v,i)=>v),{s:a.ms.R*11.4,c:Fx.GOLD,d:[.95,.16,.30],a:.62*k,add:.9,pr:k,sd:a.t*1.2,push:-3})}
   if(n===null&&!a.ms.wp){f.rate('mw',26,dt,()=>{const r=Fx.R(TAU);f.put('smoke',add(fc(),[C(r)*1.5,S(r)*1.9-.2,-.6]),{v:[C(r)*1.4,Fx.R(2.5,5.5),-1],g:2,dr:1,s0:.45,s1:Fx.R(.8,1.5),life:Fx.R(.4,.8),c:[.34,.24,.50],d:[.13,.08,.24],r:Fx.R(3),ein:.05,eout:.9,a:.9})})}
   if(n==='joy'&&u<4)f.rate('cf',16,dt,()=>f.put('loz',W(Fx.R(-9,9),Fx.R(33,37),Fx.R(-3,5)),{v:[0,-4,0],g:-5,dr:.8,s:Fx.R(.28,.46),life:2,c:Fx.pick([Fx.GOLD,Fx.RED,Fx.PALE]),d:Fx.pick([Fx.NAVY,Fx.WINE]),mode:3,q:E(Fx.R(6),Fx.R(6),0),wq:[7,9,3],fl:1.5}));
   if(n==='sad'&&u<5){f.rate('rn',30,dt,()=>f.put('streak',W(Fx.R(-9.5,9.5),Fx.R(33,38),Fx.R(-5,6)),{v:[-2.5,-34,0],g:-20,s:Fx.R(.35,.6),ax:.07,life:.85,c:Fx.pick([[.55,.80,1],[.80,.92,1]]),mode:4,a:.75,eout:.8}));f.rate('tr',5,dt,()=>{const s=Fx.pick([-1,1]);f.put('petal',a.bn('head',[s*.60,.55,1.35]),{v:[0,-1,.6],g:-16,s:.26,life:.9,c:[.50,.82,1],d:[.16,.24,.60],mode:0,r:PI,ein:.1})})}
   if(n==='wow'&&u>4.6&&u<5.9)f.rate('bt',15,dt,()=>f.bolts(add(fc(),[0,.2,-1.5]),1,{s:Fx.R(2.6,4.6),r:2.2,c:Fx.pick([Fx.GOLD,[.70,.62,1]])}));
   if(n==='wink'&&u>5.9&&u<7.3)f.rate('sk',16,dt,()=>f.star(add(fc(),[Fx.R(-7,7),Fx.R(-9,5),Fx.R(-2,3)]),{s:Fx.R(.6,1.5),life:.5,c:Fx.pick([Fx.GOLD,Fx.ROSE,Fx.PALE])}));
   if(n==='blue'&&u>7.2&&u<9)f.rate('bp',26,dt,()=>{const r=a.t*2.6+Fx.R(1.6),d=Fx.R(5,8.5),h=Fx.R(2,30);f.put('petal',W(C(r)*d,h,S(r)*d-1),{v:a.D([-S(r)*9,1.5,C(r)*9]),dr:.5,g:-.6,s:Fx.R(.32,.62),life:Fx.R(.9,1.6),c:Fx.pick([[.22,.40,.95],[.45,.62,1],[.13,.17,.55],Fx.GOLD]),d:[.07,.08,.30],mode:3,q:E(Fx.R(6),Fx.R(6),0),wq:[4,5,2]})});
   if(u>9.96&&u<10.62){const k=(u-9.96)/.66;f.now('glow',fc(),{s:3+5*k,c:[1,.30,.16],add:1,a:.5*k});f.rate('in',60,dt,()=>{const r=Fx.R(TAU),d=Fx.R(7,11),p=add(fc(),[C(r)*d,S(r)*d,Fx.R(-1,3)]);f.put('streak',p,{v:mul(sub(fc(),p),3.6),dr:.2,s:Fx.R(.6,1),ax:.10,life:.26,c:Fx.pick([Fx.GOLD,Fx.ROSE]),mode:4})})}
   if(n==='rage'){f.cir.want=1;f.cir.p=W(0,.10,.8);f.cir.s=9.6;f.cir.c=[1,.45,.18];f.cir.d=[.9,.05,.12];f.now('glow',W(0,14,-4.5),{s:18,c:[1,.14,.10],add:1,a:.42*(1+.15*S(a.t*17)),push:0});f.rate('fla',64,dt,()=>{const r=Fx.R(PI*.84,PI*2.16),d=Fx.R(4.8,7.6),s=Fx.R(3.2,10);f.flame(W(C(r)*d,s*.80,S(r)*d-.6),{s,c:Fx.pick([Fx.RED,[.95,.22,.14],[.70,.06,.24]]),d:Fx.pick([Fx.WINE,Fx.NAVY])})});f.rate('hf',22,dt,()=>{const s=Fx.R(1.2,2.8);f.flame(add(a.bn('head',[Fx.R(-1.5,1.5),1.9,-1.2]),[0,s*.7,0]),{s,c:[.95,.22,.14],d:Fx.WINE})});f.rate('rb',5,dt,()=>f.bolts(W(0,16,-2),1,{s:Fx.R(4,7),r:4,c:[1,.35,.25],d:Fx.WINE}));if(!f.calm)f.sh=Math.max(f.sh,.06)}}},
 work:{l:[[1.05,(a,f)=>{const p=a.bud0();a.pop(2.4);f.burst(p,{s:4.4,c:Fx.ROSE,d:[1,.95,.75],n:12});f.ring(p,{face:1,s0:.6,s1:8,life:.6,th:.2});f.petals(p,40,{sp:20,g:-4});f.twinkle(p,14,4);f.glow(p,{s:9,life:.7});f.shake(.25);f.lines({life:.4,a:.4,pr:.66})}]],run(a,f,dt,e){if(e<1.05)return;const p=a.bud0();f.now('glow',p,{s:4.2+.4*S(a.t*4),c:[1,.62,.30],add:1,a:.42});f.cir.want=1;f.cir.p=a.W([3.4,.10,5.0]);f.cir.s=6;f.rate('pol',26,dt,()=>f.put('star',add(p,[Fx.R(-1.6,1.6),Fx.R(-.4,1.2),Fx.R(-1.6,1.6)]),{v:[Fx.R(-1.6,1.6),Fx.R(-1,2.5),Fx.R(-1.6,1.6)],g:-3.4,dr:.5,s0:Fx.R(.35,.70),s1:.2,life:Fx.R(1.2,2.4),c:Fx.GOLD,fl:1.6,w:Fx.R(-3,3),ein:.1}));f.rate('pet',5,dt,()=>f.petals(p,1,{sp:6,g:-3,s:.8}))}},
 squat:{l:[[.44,(a,f)=>{const p=a.W([0,.2,1]);a.pop(-3);f.smoke(p,11,{ringy:1,sp:12,s:1.2,r:2});f.ring(p,{s1:9})}],[.60,(a,f)=>{f.twinkle(a.eye(0),6,2.6)}]],run(a,f,dt,e){if(e>.8)a.drift(f,dt,6)}},
 sneak:{T:4.2,l:[[.62,(a,f)=>f.smoke(a.W([1.1,.2,3.2]),3,{s:.55,sp:4})],[1.32,(a,f)=>f.smoke(a.W([-1.1,.2,3.2]),3,{s:.55,sp:4})],[2.02,(a,f)=>f.smoke(a.W([1.1,.2,3.2]),3,{s:.55,sp:4})],[2.72,(a,f)=>f.smoke(a.W([-1.1,.2,3.2]),3,{s:.55,sp:4})],[2.86,(a,f)=>{const p=a.eye(0);f.burst(add(p,[0,.6,-1.6]),{s:9.5,c:Fx.VIO,d:[1,.88,.55],n:14,push:-2.5,life:.5});f.sparks(add(p,[0,3,0]),10,{sp:20,s:.8});a.hpop(2.2)}]]},
 enter:{l:[[.32,(a,f)=>{const p=a.W([.4,.15,1.6]);a.hs=.11;f.shake(1.25);f.punch(.14);f.lines({life:.60,a:.70,pr:.50});f.burst(add(p,[0,1.4,2]),{s:7,n:15});f.ring(p,{s1:19,life:.75,th:.30});f.ring(p,{s1:11,life:.55,c:Fx.ROSE,d:Fx.WINE,wait:.08});f.smoke(p,20,{ringy:1,sp:25,s:2.3,r:2});f.smoke(p,8,{sp:12,s:1.8,up:6});f.sparks(p,30,{sp:54});f.petals(p,60,{sp:38,g:-9});f.loz(p,22,{sp:34});f.text(a.W([4.6,25.6,0]),0,{s:3.2,r:.14,life:.95})}],[1.0,(a,f)=>a.gleam(2.6)],[1.56,(a,f)=>{f.petals(a.W([4,18,0]),40,{sp:26,flat:1,g:-4});f.text(a.W([5.6,33.6,1]),4,{s:2.3,r:.10});a.pop(2)}],[2.2,(a,f)=>{f.ring(a.W([-5.6,.2,3.7]),{s1:5,life:.45});f.smoke(a.W([-5.6,.2,3.7]),4,{s:.7,sp:5,ringy:1})}]],run(a,f,dt,e){if(e<.34)f.rate('gh',26,dt,()=>f.ghost(a,{c:Fx.ROSE,d:Fx.VIO,life:.22,a:.40}));if(e>.5)a.drift(f,dt,10)}}
};
// ---------- 庭の中だけの姿：歩く、しのび足、しゃがんで話す、花をのぞく、かたまる ----------
const wrapA=a=>Math.atan2(S(a),C(a)),fr1=x=>x-Math.floor(x);
// しゃがんだ姿。g: 左手（と右手）のしぐさ
const LH=(t,d,n,k,p,s)=>({t,d,n,k,p:p||[1.4,-.2,-.5],s:s||1.12}),RH=(t,d,n,k,p,s)=>({t,d,n,k,p:p||[-1.4,-.2,-.5],s:s||1.12});
const SQ=(t,g='open',m=0)=>{const b=S(t*1.2),w=S(t*.7),R0=RH([-5.9,9.9+.05*b,5.9],[.10,-.75,.65],[.3,-.6,-.6],REST,[-1.5,.2,-.5],1);
 const o=ST({root:[0,-14.8+.06*b,-1.6],hips:[.26,.02*w,0],spine:[.12,0,0],chest:[.06+.02*b,.05,0],neck:[-.06,0,0],head:[-.10,.07*w,.08+.03*S(t*.9)],fL:[3.1,1.30,1.5,0,.50,0],fR:[-3.1,1.30,1.5,0,-.50,0],kL:[.62,.25,1],kR:[-.62,.25,1],R:R0,wind:.6,look:1});
 const G={
  // 手のひらを上に、どうぞ
  open:()=>{o.L=LH([5.6,10.9+.12*b,7.0],[.30,.18,.92],[-.10,.98,-.16],OPEN)},
  // 指を1本
  point:()=>{const z=.10*S(t*5.2);o.L=LH([5.3,14.6+.1*b,5.6],[-.05+z,1,.12],[-.35,-.05,-1],[-.06,.04,1.42,1.62,.62],[1.5,-.5,-.3],1.16);o.head=[-.06,-.08,-.12]},
  // 胸に手をあてる
  heart:()=>{o.L=LH([.7,9.3+.06*b,4.7],[-.94,.32,.05],[0,.10,-1],[.18,.28,.24,.34,.05],[1.6,-.35,-.1],1.05);o.head=[.16,.02,.10];o.chest=[.12+.02*b,-.05,0]},
  // 口（はないけれど）に手をそえて、ないしょ話
  whisper:()=>{o.L=LH([3.5,13.0+.05*b,5.2],[-.36,.92,.06],[-.86,-.22,-.42],[.05,.10,.10,.16,.0],[1.5,-.6,-.2],1.1);o.root=[.5,-15.0+.05*b,-.7];o.hips=[.34,.12,.05];o.head=[.02,.16,-.20]},
  // あごに手をあてて考える
  think:()=>{o.L=LH([1.5,10.9+.05*b,5.8],[-.42,.88,-.06],[-.05,-.28,-1],[.10,.55,1.25,1.45,.10],[1.5,-.7,.1],1.05);o.head=[.05,-.14+.05*S(t*.8),.20];o.R=RH([-.6,8.2,5.4],[.95,.20,.05],[0,-.2,-1],REST,[-1.4,-.4,.1],1.02)},
  // 両手を広げて、さあ
  shrug:()=>{const u=.25*Math.max(0,S(t*2.1));o.L=LH([8.0,12.0+u,4.2],[.80,.40,.42],[-.40,.90,.18],OPEN,[1,-.6,-.6],1.16);o.R=RH([-8.0,12.0+u,4.2],[-.80,.40,.42],[.40,.90,.18],OPEN,[-1,-.6,-.6],1.16);o.head=[-.14,.02,.17];o.chest=[-.06,0,0]},
  // 肩をゆらして笑う
  laugh:()=>{const h=Math.abs(S(t*9.5)),s=S(t*4.7);o.root=[0,-14.7+.32*h,-1.8];o.spine=[.02,.02,.03*s];o.chest=[-.08-.06*h,.03,.05*s];o.neck=[-.10,0,0];o.head=[-.26-.08*h,.10*s,.10*s];o.L=LH([1.8,8.0+.4*h,4.6],[-.92,.22,-.05],[-.05,.10,-1],REST,[1.4,-.2,.2],1.05)},
  // 拍手
  clap:()=>{const c=.5+.5*C(t*13),x=.55+1.9*c;o.L=LH([x,12.2,7.0],[-.12,.72,.62],[-1,.05,-.05],[.04,.08,.08,.12,-.05],[1.4,-.6,-.2],1.12);o.R=RH([-x,12.0,7.0],[.12,.72,.62],[1,.05,-.05],[.04,.08,.08,.12,-.05],[-1.4,-.6,-.2],1.12);o.head=[-.10-.03*c,0,.05*S(t*3)]},
  // しょんぼり
  sad:()=>{o.L=LH([3.6,6.0,6.4],[-.05,-1,.18],[-.6,-.1,-.8],[.2,.3,.25,.35,0],[1,0,-.7],1);o.R=RH([-3.6,6.0,6.4],[.05,-1,.18],[.6,-.1,-.8],[.2,.3,.25,.35,0],[-1,0,-.7],1);o.head=[.46,0,.04*S(t*.8)];o.neck=[.14,0,0];o.chest=[.20,0,0];o.look=.2},
  // 花を受けとる：両手をそろえて差し出す
  take:()=>{o.L=LH([1.7,9.9+.06*b,9.0],[-.18,.10,.98],[-.35,.93,-.05],[.16,.24,.22,.30,.10],[1.4,-.5,-.4],1.1);o.R=RH([-1.7,9.9+.06*b,9.0],[.18,.10,.98],[.35,.93,-.05],[.16,.24,.22,.30,.10],[-1.4,-.5,-.4],1.1);o.head=[.10,0,.10];o.chest=[.12,0,0]},
  // 受けとった花を、胸の前で大事に見つめる
  adore:()=>{const h=.10*Math.abs(S(t*6));o.L=LH([1.3,10.6+h,6.0],[-.25,.75,.5],[-.80,.25,-.40],[.35,.55,.45,.65,.15],[1.4,-.6,-.2],1.05);o.R=RH([-1.3,10.4+h,6.0],[.25,.75,.5],[.80,.25,-.40],[.35,.55,.45,.65,.15],[-1.4,-.6,-.2],1.05);o.head=[.34,.05*S(t*2.4),.16];o.neck=[.05,0,0]},
  // 帽子のつばに手をそえて、あいさつ
  hat:()=>{o.L=LH([4.3,16.6+.05*b,3.6],[-.70,.62,.05],[-.35,-.35,-.85],[.08,.16,.14,.22,.05],[1.6,.1,-.3],1.14);o.head=[.18,-.06,-.12];o.hips=[.34,0,0]},
  // こぶしを上げて、がんばろう
  cheer:()=>{const h=Math.abs(S(t*5));o.L=LH([5.6,16.0+1.0*h,4.4],[-.05,1,.05],[-.5,0,-.85],FIST,[1.4,-.5,-.4],1.18);o.root=[0,-14.4+.4*h,-1.6];o.head=[-.20,0,-.05]}
 };(G[g]||G.open)();
 // 声に合わせて、頭が小さくはねる
 if(m>0){o.head=add(o.head,[.05*S(t*12.7)*m,.03*S(t*5.1)*m,.035*S(t*7.9)*m]);o.root=add(o.root,[0,.10*Math.abs(S(t*9.1))*m,0])}return o};
Object.assign(POSE,{
 // 歩く。T: 何周目か（進んだ長さで決まる）、A: 歩はば
 go(t,e,o={}){const T=o.ph||0,A=o.A||3.5,TA=TAU,F=.58,v=(A-3.5)/2;const foot=u=>{if(u<F){const k=u/F,h=cl((k-.66)/.34);return[lerp(A,-A,k),.95*h*h,.70*h*h-.34*(1-sm(k/.16))]}const k=(u-F)/(1-F);return[lerp(-A,A,sm(k)),.95*(1-k)*(1-k)+(2.7+v)*S(PI*Math.pow(k,.85)),lerp(.70,-.50,sm(k*1.1))]};
  const uL=fr1(T),uR=fr1(T+.5),l=foot(uL),r=foot(uR),c=C(TA*(uL-.02)),s=S(TA*(uL-.04)),b=C(2*TA*(uL-.09)),b2=C(2*TA*(uL-.18)),cz=lerp(3.4,-1.6,.5-.5*C(TA*(T+.5))),up=2.2+.5*b,q=E(.30+.12*c,0,.10),P=[-6.6,up,cz-4.4];
  return ST({root:[.45*s,-.95-.55*b-.3*v,0],sq:1-.028*b2,hips:[.05+.05*v,-.24*c,.07*s],spine:[-.02,.15*c,-.05*s],chest:[-.07+.03*b2,.24*c,-.07*s],neck:[.05,-.05*c,.01*s],head:[.13-.05*b2,-.13*c,.05*s],fL:[.85,1.30+l[1],l[0],l[2],.20,0],fR:[-.85,1.30+r[1],r[0],r[2],-.20,0],kL:[.35,0,1],kR:[-.35,0,1],R:staff(P,13.4,'R',{q}),L:{t:[5.7-.5*c,17.6+1.1*c*c,.7-3.7*c],d:[-.16,-1,.30-.75*c],n:[-1,0,-.1],k:[.6,.7,.7,.8,.3],p:[.95,.05,-.9]},cane:{p:P,q},wind:1.9+.6*v,look:.8})},
 // しのび足。p: 何歩目か
 tip(t,e,o={}){const p=o.ph||0,A=o.A||3,w=p*PI,c=C(w),u=fr1(p),a=Math.floor(p)%2===0,sw=S(PI*u),k=sm(cl((u-.10)/.80)),zL=a?lerp(-A,A,k):lerp(A,-A,u),zR=a?lerp(A,-A,u):lerp(-A,A,k);
  return ST({root:[0,-2.9+1.0*sw,0],sq:1+.05*sw,hips:[.26,0,.07*c],spine:[.22,.08*c,0],chest:[.22,.14*c,0],neck:[-.16,0,0],head:[-.24,0,.12*c],fL:[1.15,1.30+(a?4.4*sw:.85),zL,a?.55-.9*sw:.45,.10,0],fR:[-1.15,1.30+(a?.85:4.4*sw),zR,a?.45:.55-.9*sw,-.10,0],L:{t:[2.7,22.0+.9*sw,5.4],d:[-.05,-.95,.55],n:[0,-.6,-1],k:[.35,.55,.42,.62,.2],p:[1.5,-.4,-.4],s:1.1},R:{t:[-2.7,22.0+.9*sw,5.4],d:[.05,-.95,.55],n:[0,-.6,-1],k:[.35,.55,.42,.62,.2],p:[-1.5,-.4,-.4],s:1.1},look:1,wind:.3})},
 // しゃがんで話す
 say(t,e,o={}){return SQ(t,o.g,o.m||0)},
 // 立ったまま話す
 stand(t,e,o={}){const b=S(t*1.25),P0=[-5.6,0,3.7],q0=E(0,0,.10),g=o.g||'open',m=o.m||0;const L={open:LH([8.3,23.4+.1*b,4.2],[.72,.30,.62],[-.30,.92,.10],OPEN,[1,-.6,-.6],1.18),point:LH([5.0,28.2+.1*b,4.4],[-.05,1,.10],[-.35,-.05,-1],[-.06,.04,1.42,1.62,.62],[1.5,-.4,-.4],1.2),heart:LH([.9,22.4+.06*b,4.6],[-.94,.32,.05],[0,.10,-1],[.18,.28,.24,.34,.05],[1.6,-.35,-.1],1.08),hat:LH([4.2,30.4+.05*b,3.0],[-.70,.62,.05],[-.35,-.35,-.85],[.08,.16,.14,.22,.05],[1.6,.1,-.3],1.16)}[g]||LH([8.3,23.4,4.2],[.72,.30,.62],[-.30,.92,.10],OPEN,[1,-.6,-.6],1.18);
  const o2=ST({root:[.55,-.50+.04*b,-.2],hips:[.02,.30,-.075],spine:[-.05,-.06,.07],chest:[-.07+.022*b,-.10,.06],neck:[.10,-.04,-.03],head:[.34-.014*b,-.10,g==='open'?.10:-.10],fL:[2.75,1.30,-1.5,0,.80,0],fR:[-3.0,1.30,2.3,0,-.28,0],kL:[.75,0,1],kR:[-.35,0,1],R:staff(P0,18.3+.05*b,'R',{q:q0}),L,cane:{p:P0,q:q0},wind:1.5,look:1});if(m>0){o2.head=add(o2.head,[.05*S(t*12.7)*m,.03*S(t*5.1)*m,.035*S(t*7.9)*m])}return o2},
 // 体を折って、足もとの花をのぞきこむ。手はうしろ
 peek(t,e=9){const b=S(t*1.1),k=.10*S(t*.9);return ST({root:[.2,-5.2+.06*b,-3.0],hips:[.92,.05,0],spine:[.30,0,.03],chest:[.22+.02*b,0,.03],neck:[-.28,0,0],head:[-.34,k*2,.20+k],fL:[2.4,1.30,1.6,0,.34,0],fR:[-2.4,1.30,-.6,0,-.34,0],kL:[.55,.1,1],kR:[-.55,.1,1],L:{t:[1.4,17.6,-6.6],d:[-.95,-.2,-.05],n:[0,.2,-1],k:REST,p:[1.2,.1,-1],s:1.05},R:{t:[-1.4,17.0,-6.8],d:[.95,-.2,-.05],n:[0,.2,-1],k:REST,p:[-1.2,.1,-1],s:1.05},wind:.9,look:.5})},
 // ふり向かれた時に、なりきるもの：木、街灯、銅像、うらないの置きもの
 tree(t){const s=.12*S(t*1.3);return ST({root:[0,-.1,0],hips:[-.02,0,s*.3],spine:[-.04,0,s*.4],chest:[-.08,0,s*.4],neck:[0,0,0],head:[.02,0,s],fL:[.9,1.30,.2,0,.1,0],fR:[-1.3,10.8,1.0,1.1,-.7,0],kL:[.2,0,1],kR:[-1,.1,.6],L:{t:[7.2,31.2,.6],d:[.55,.85,.0],n:[.1,-.1,1],k:SPREAD,p:[.8,-.7,-.3],s:1.25},R:{t:[-8.4,27.4,.6],d:[-.80,.60,.0],n:[-.1,-.1,1],k:SPREAD,p:[-.8,-.7,-.3],s:1.25},look:0,wind:.4})},
 lampP(t){return ST({root:[0,.5,0],hips:[0,0,0],chest:[-.05,0,0],neck:[.02,0,0],head:[.04,0,0],fL:[.75,1.6,.1,.1,.05,0],fR:[-.75,1.6,.1,.1,-.05,0],kL:[.15,0,1],kR:[-.15,0,1],L:{t:[4.4,17.0,.4],d:[0,-1,.02],n:[-1,0,0],k:[.05,.08,.08,.10,.05],p:[1,0,-.6]},R:{t:[-5.6,32.6,2.2],d:[-.62,-.74,.20],n:[.2,-.5,-.8],k:[.10,.15,.15,.20,.05],p:[-.5,1,-.3],s:1.3},look:0,wind:.15})},
 statue(t){return ST({root:[0,-9.4,-1.2],hips:[.38,.18,0],spine:[.22,0,0],chest:[.20,-.05,0],neck:[.06,0,0],head:[.28,.10,.05],fL:[3.0,1.30,3.2,0,.40,0],fR:[-3.2,1.30,-1.2,0,-.40,0],kL:[.6,.2,1],kR:[-.6,.2,1],L:{t:[3.6,13.0,6.2],d:[-.3,-.6,.7],n:[-.2,-.8,-.4],k:REST,p:[1.2,.1,-.6]},R:{t:[-.9,17.0,6.4],d:[.25,.92,-.10],n:[0,-.2,-1],k:FIST,p:[-1.2,-.7,.1],s:1.08},look:0,wind:.1})},
 dance(t){return ST({root:[-.8,.4,0],hips:[0,.4,.12],spine:[0,.1,-.10],chest:[-.10,.1,-.12],head:[.0,-.3,.22],fL:[4.6,6.6,-2.6,1.2,.6,0],fR:[-.9,2.0,.3,.55,-.1,0],kL:[.9,.2,.6],kR:[-.2,0,1],L:{t:[8.8,29.6,1.0],d:[.55,.80,.1],n:[0,-.1,1],k:OPEN,p:[1,-.5,-.4],s:1.25},R:{t:[-7.0,20.6,4.0],d:[-.62,-.30,.70],n:[.1,.9,.2],k:OPEN,p:[-1,-.5,-.5],s:1.15},look:0,wind:.2})},
 // つぼみの杖を花の上へ。しゃがんで、金の花粉をふりまく
 help(t,e=9){const k=sm(e/.7),o=e>.85,b=S(t*1.3),hit=kf(e,[[.70,0],[.85,1],[1.25,0]]),G=[-3.4,13.6+.12*b+.8*hit,2.0+.6*hit],u=nrm([.42+.12*S(t*.8),-.02+.05*b+.10*hit,.92]),q=Qt.fromTo([0,1,0],u),P=sub(G,mul(u,7.6));return ST({root:[0,-10.2*k-.2,-1.4*k],hips:[.22*k,.10*k,0],spine:[.12*k,.05,0],chest:[.08*k-.08*hit,-.24*k,0],neck:[.04,.12*k,0],head:[.18*k,.14*k+.08*S(t*.8),-.10],fL:[3.0,1.30,2.6,0,.40,0],fR:[-3.2,1.30,-1.0,0,-.55,0],kL:[.7,.2,1],kR:[-.7,.2,1],R:staff(P,7.6,'R',{q,n:[.55,.70,-.70],p:[-1.2,-.1,-.8]}),L:staff(P,12.4,'L',{q,n:[-.7,-.75,.80],p:[1.5,-.2,-.4]}),cane:{p:P,q},bud:o?1:0,look:.2,wind:1.2})},
 // 噴水のふちに腰をかける
 rim(t,e,o={}){const b=S(t*1.25),R=o.h||6.1,m=o.m||0,O=ST({root:[0,-16.9+R+.05*b,-.6],hips:[-.10,.06,0],spine:[.10,.02,.02],chest:[.08+.02*b,0,.02],neck:[.04,0,0],head:[.10-.01*b,.05*S(t*.6),-.03],fL:[2.7,1.55,13.2,-.34,.22,0],fR:[-1.9,1.30,8.2,0,-.10,0],kL:[.30,1,.25],kR:[-.22,1,.35],L:{t:[2.9,7.4+R+.03*b,7.4],d:[-.1,-.55,.9],n:[-.2,-1,-.4],k:[.3,.5,.4,.6,.1],p:[1,.2,-.6]},R:{t:[-4.9,.9+R,-1.6],d:[-.22,-.10,1],n:[.05,-1,-.05],k:[.05,.08,.08,.10,-.1],p:[-1,.1,-.8]},cane:{p:[6.0,-.3,1.8],q:E(-.10,0,.16)},wind:1.1,look:.8});
  if(o.g==='point')O.L=LH([4.6,14.4+R,5.0],[-.05,1,.10],[-.35,-.05,-1],[-.06,.04,1.42,1.62,.62],[1.5,-.5,-.3],1.14);else if(o.g==='open'||o.g==='shrug')O.L=LH([7.2,11.6+R,5.4],[.60,.30,.72],[-.25,.94,.05],OPEN,[1,-.6,-.6],1.14);else if(o.g==='heart')O.L=LH([.9,9.6+R,4.6],[-.94,.32,.05],[0,.10,-1],[.18,.28,.24,.34,.05],[1.6,-.35,-.1],1.05);
  if(m>0)O.head=add(O.head,[.05*S(t*12.7)*m,.03*S(t*5.1)*m,.035*S(t*7.9)*m]);return O}
});
// 低い所をくぐる：ひざと腰を折って、横にかたむく
const duckP=(P,k)=>{if(k<=.001)return P;const o={...P};o.root=add(P.root,[-.6*k,-6.6*k,-1.6*k]);o.hips=add(P.hips,[.62*k,0,.10*k]);o.spine=add(P.spine,[.34*k,0,.14*k]);o.chest=add(P.chest,[.26*k,0,.18*k]);o.neck=add(P.neck,[-.18*k,0,.10*k]);o.head=add(P.head,[-.46*k,0,.18*k]);return o};
Object.assign(EV,{
 help:{l:[[.85,(a,f)=>{const p=a.bud0();a.pop(2.2);f.burst(p,{s:3.6,c:Fx.ROSE,d:[1,.95,.75],n:12});f.ring(p,{face:1,s0:.6,s1:7,life:.6,th:.2});f.petals(p,34,{sp:18,g:-4});f.twinkle(p,14,4);f.glow(p,{s:7,life:.7})}]],run(a,f,dt,e){if(e<.85)return;const p=a.bud0();f.now('glow',p,{s:3.6+.4*S(a.t*4),c:[1,.62,.30],add:1,a:.36});f.rate('pol',34,dt,()=>f.put('star',add(p,[Fx.R(-1.6,1.6),Fx.R(-.4,1.2),Fx.R(-1.6,1.6)]),{v:[Fx.R(-1.6,1.6),Fx.R(-1,2.5),Fx.R(-.6,3.0)],g:-3.4,dr:.5,s0:Fx.R(.35,.70),s1:.2,life:Fx.R(1.2,2.4),c:Fx.GOLD,fl:1.6,w:Fx.R(-3,3),ein:.1}));f.rate('pet',6,dt,()=>f.petals(p,1,{sp:6,g:-3,s:.8}))}},
 // 飛び上がって喜ぶ（1回だけ）
 jump:{l:EV.wow.l},
 tree:{l:[[.02,(a,f)=>{const p=a.eye(0);f.burst(add(p,[0,.6,-1.6]),{s:8,c:Fx.VIO,d:[1,.88,.55],n:14,push:-2.5,life:.45});a.hpop(2.4)}]],run(a,f,dt){f.rate('lf',1.6,dt,()=>f.petals(a.W([Fx.R(-7,7),Fx.R(26,31),1]),1,{sp:3,g:-3,s:.8,cols:[[.45,.68,.26],[.60,.76,.34]]}))}},
 lampP:{l:EV.sneak.l.slice(-1).map(([t,f])=>[.02,f])},statue:{l:EV.sneak.l.slice(-1).map(([t,f])=>[.02,f])},dance:{l:EV.sneak.l.slice(-1).map(([t,f])=>[.02,f])}
});
// 1回だけ、うれしくて飛び上がる
POSE.jump=(t,e=9,o={})=>e<1.86?POSE.wow(t,Math.min(e,1.88)):SQ(t,'adore',o.m||0);
// ---------- 体をゲームの庭に立たせる ----------
const script_=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error(src));document.head.append(s)}),nap=(ms=0)=>new Promise(r=>setTimeout(r,ms));
const w2s=p=>[p[0]/ZS,p[1]/ZS,p[2]/ZS],s2w=p=>[p[0]*ZS,p[1]*ZS,p[2]*ZS];
// 手がきの音の文字（横2つ、縦4つ）
const WORDS=()=>{const c=document.createElement('canvas');c.width=1024;c.height=768;const g=c.getContext('2d'),F='"Zen Maru Gothic","Kiwi Maru","Hiragino Maru Gothic ProN","Noto Sans CJK JP",sans-serif';g.lineJoin='round';g.textAlign='center';g.textBaseline='middle';
 ['ドンッ','パチンッ','ドロンッ','キラーン','バサッ','ぴょーん','ぽんっ','チリン'].forEach((s,id)=>{const X=(id%2)*512,Y=(id>>1)*192,ch=[...s],z=s.length>4?92:112,w=ch.map(c=>/[ゃゅょっァィゥェォャュョッ]/.test(c)?z*.70:z*.92),tot=w.reduce((a,b)=>a+b,0),each=f=>{let x=X+256-tot/2;ch.forEach((c,i)=>{const sm_=/[ゃゅょっァィゥェォャュョッ]/.test(c);g.save();g.translate(x+w[i]/2,Y+96+(sm_?z*.13:0)+S(i*1.9+id*2)*z*.06);g.rotate(S(i*2.7+id)*.10);const k=(sm_?.74:1)*(1+.08*S(i*2.3+id));g.scale(k,k);g.font=`900 ${z}px ${F}`;f(c);g.restore();x+=w[i]})};
  const fill=['#e8203c','#ffc23c','#8a6fd0','#ffc23c','#e8203c','#ff8fa6','#ff8fa6','#ffc23c'][id];g.save();g.beginPath();g.rect(X+2,Y+2,508,188);g.clip();each(c=>{g.lineWidth=z*.26;g.strokeStyle='rgba(40,18,48,.95)';g.strokeText(c,0,0)});each(c=>{g.lineWidth=z*.13;g.strokeStyle='#fff';g.strokeText(c,0,0)});each(c=>{g.fillStyle=fill;g.fillText(c,0,0)});g.restore()});return c};
// 体の動きの名前 → ずかんの動き。q: 切りかわる時のはね
const SOFT={go:1,tip:1,say:1,stand:1,peek:1,rim:1};
const tone1=(c,x)=>{c=Math.max(c*x,0);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return Math.pow(cl(c),1/2.2)};
const REF1=[0,1,2].map(i=>tone1(.5*([3.0,2.72,2.30][i]*.80+[1.0,1.06,1.16][i]*.75)*.565,.93));
const JBody={ready:0,dead:0,fd:1,ZS,on:false,duck:0,quiet:1,mouth:0,want:'calm',fc:null,cur:{n:'idle',o:{}},
 load(){return this.ld||(this.ld=this.load_().catch(e=>{this.ld=null;throw e}))},
 async load_(){const W=this.W=G_.W,g=this.g=W.g;if(!this.PG)this.PG=new Progs(g).add('toon',TVS(0),TFS()).add('line',TVS(1),TFL()).add('td',TD,FNO).add('fx',Fx.FXV,Fx.FXF).add('rib',Fx.RBV,Fx.RBF);const PG=this.PG;
  if(!this.mesh){await script_('m-jester.js');const M=window.MODELS_C;this.mesh=await loadMesh(g,M.jester);M.jester=null}while(PG.busy())await nap(30);while(!PG.next())await nap(8);
  if(document.fonts&&document.fonts.load)await Promise.race([document.fonts.load('900 100px "Zen Maru Gothic"','ドンパチロキラーバサぴょぽリ').catch(()=>{}),nap(1500)]);
  const f=this.fx=new Fx(g,PG);f.tx=canvasTex(g,WORDS(),{pre:1});f.ghost=f.lines=f.punch=()=>{};f.cir={want:0,k:0,p:[0,0,0],s:9,c:Fx.GOLD,d:[.95,.16,.30]};await nap(8);
  const J=this.J=new Jester('jester',this.mesh,1);J.atlas=canvasTex(g,suit(1024));J.fx=null;J.vf=f;J.film=(t,e)=>this.pose(t,e);const land=J.land;J.land=(n,q)=>land.call(J,n,q||this.quiet);J.bloomC=null;g.bindVertexArray(null);this.ready=1;return this},
 // ---- 動きを変える
 act(n,o={}){const J=this.J,c=this.cur;if(c.n===n&&!o.re){Object.assign(c.o,o);return this}
  if(J.loc&&!o.cut&&n!=='enter'){const l={...J.loc};l.yw=wrapA(l.yw);if(l.hide)l.hide=0;J.from=l;J.w=0}else J.w=1;if(!SOFT[n]&&!o.cut)J.sqv-=1.4;
  J.pose=n;J.e=0;delete J.st1;delete J['st-1'];const m=J.ms;if(c.n==='mask'){m.on=0;m.wp=null;m.lost=null;if(m.worn===null)m.worn='calm';for(const k in m.M)m.M[k].s=0}if(n==='mask'){m.worn='calm';m.wp=null;m.on=0}
  this.cur={n,o,u:-1};if(o.done)this.cur.done=o.done;return this},
 get e(){return this.J?this.J.e:0},
 pose(t,e){const c=this.cur,f=POSE[c.n]||POSE.idle;if(c.n==='say'||c.n==='stand'||c.n==='rim'||c.n==='jump')c.o.m=this.mo||0;let P=f.call(POSE,t,e,c.o);if(this.duck>.002)P=duckP(P,this.duck);P.fl=this.hat||0;return P},
 // 仮面を、ひとなでして変える
 mask(n){this.want=n;return this},
 // ---- 置き場所（ゲームの単位）
 at(x,y,z,ry){const J=this.J;J.at=[x/ZS,y/ZS,z/ZS];if(ry!==undefined)J.yaw=ry;return this},
 // 場所がとんだ時は、布のゆれを止める
 still(){const J=this.J;for(const s of J.sw)s.x=null;J.rp=null;J.mv=null;J.lp={};this.fx.rib={}},
 // ---- 1こま。eye: 目（カメラ）、see: 見つめる所、night: 夜のぐあい
 step(dt,o={}){const J=this.J,f=this.fx,c=this.cur;f.N.length=0;this.eye=o.eye;const ez=o.eye?w2s(o.eye):null;this.mo=lerp(this.mo||0,this.mouth?1:0,1-Math.exp(-dt*(this.mouth?16:9)));
  J.dim=(o.night||0)>.35?1:0;
  if(o.see){const h=J.rig.wp[J.rig.ix.head][1];J.see=[o.see[0]/ZS,o.see[1]/ZS+(28-h),o.see[2]/ZS]}else J.see=ez?[ez[0],ez[1]+(28-J.rig.wp[J.rig.ix.head][1]),ez[2]]:null;
  f.cir.want=0;const m=J.ms;if(c.n!=='mask'&&!m.wp&&m.worn!==this.want&&this.want)J.wipe(this.want,.24,[.92,-.39]);
  const u0=c.u;J.step(dt,ez);const ev=EV[c.n],T=ev&&ev.T,u=T?J.e%T:J.e;if(ev&&!o.calm){for(const[t,fn]of ev.l||[])if(u>=u0?(t>u0&&t<=u):(t>u0||t<=u))fn(J,f);if(ev.run)ev.run(J,f,dt,J.e)}if(this.hear)this.hear(c,u0,u);c.u=u;
  if(c.done&&c.o.len&&J.e>=c.o.len){const d=c.done;c.done=null;d()}
  {const q=f.cir;q.k+=(q.want-q.k)*(1-Math.exp(-dt*5));if(q.k>.02)f.now('circle',q.p,{s:q.s*(.7+.3*q.k),c:q.c,d:q.d,a:.8*q.k,add:.9,pr:q.k,sd:J.t*1.1,push:-2});q.c=Fx.GOLD;q.d=[.95,.16,.30]}
  f.step(dt);if(f.sh>0)this.sh=f.sh},
 // 使った後の、その一瞬だけの光を片づける
 endFrame(){this.fx.N.length=0},
 // ---- 描く
 bind(p,a){const g=this.g;g.uniform4fv(p.u.uB,a.bones);g.uniform3fv(p.u.uOff,a.mesh.meta.off);g.uniform3fv(p.u.uSc,a.mesh.meta.sc);g.bindVertexArray(a.mesh.va)},
 draw(a,u){const g=this.g,R=a.mesh.meta.ranges;for(const n in R){if(!a.show(n))continue;const[s,c]=R[n],tn=u&&u.uTn&&a.bloomC&&n==='bloom';if(tn)g.uniform3fv(u.uTn,a.bloomC);g.drawElements(g.TRIANGLES,c,g.UNSIGNED_INT,s*4);if(tn)g.uniform3fv(u.uTn,[1,1,1])}},
 seen(){const J=this.J;return this.on&&this.ready&&!J.hid&&!this.veil},
 shadow(SV){if(!this.seen())return;const g=this.g,p=this.PG.td;g.useProgram(p.p);g.uniformMatrix4fv(p.u.uVP,false,SV);this.bind(p,this.J);this.draw(this.J);g.bindVertexArray(null)},
 light(){const L=this.W.L,r=[0,1,2].map(i=>cl(tone1(.5*(L.sunC[i]*.80+L.ambT[i]*.75)*.565,L.expo)/REF1[i],.16,1.10));this.wl=r;return r},
 solid(q){this.q=q;if(!this.seen()||this.fd<.02)return;const g=this.g,J=this.J,L=this.W.L,A=[J,...J.masks()],wl=this.light(),nt=L.night;g.enable(g.CULL_FACE);g.cullFace(g.BACK);g.frontFace(g.CCW);
  const one=(p,a,l)=>{const u=p.u;g.activeTexture(g.TEXTURE11);g.bindTexture(g.TEXTURE_2D,a.atlas);g.uniform4fv(u.uCut,a.cut||NOCUT);g.uniform1f(u.uFd,this.fd);if(!l){g.uniform4fv(u.uMk,a.mk||[1,1,1,0]);g.uniform3fv(u.uInk,a.ink||INK);const w=a.glw||[1,1,1],k=J.dim?.80:1;g.uniform3fv(u.uGl,[w[0]*k,w[1]*k,w[2]*k])}this.bind(p,a);this.draw(a,u)};
  let P=this.PG.toon,u=q.set(P,q.VP);g.uniform1i(u.uAt,11);g.uniform3fv(u.uKey,L.sun);g.uniform3fv(u.uRimD,L.rim);g.uniform4fv(u.uRK,[...L.rimC,.22+.30*nt]);g.uniform4fv(u.uPL,[0,0,0,0]);g.uniform3fv(u.uPC,[0,0,0]);g.uniform4fv(u.uSil,[0,0,0,0]);g.uniform3fv(u.uTn,[1,1,1]);g.uniform3fv(u.uWL,wl);for(const a of A)one(P,a,0);
  P=this.PG.line;u=q.set(P,q.VP);g.uniform1i(u.uAt,11);g.uniform1f(u.uLine,.034);g.uniform4fv(u.uSil,[0,0,0,0]);g.uniform3fv(u.uTn,[1,1,1]);g.uniform3fv(u.uWL,wl);g.cullFace(g.FRONT);for(const a of A)one(P,a,1);
  g.cullFace(g.BACK);g.disable(g.CULL_FACE);g.bindVertexArray(null);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.depthMask(true);g.disable(g.BLEND);g.activeTexture(g.TEXTURE1)},
 end(q){if(!this.ready||!this.on)return;const g=this.g,f=this.fx;if(this.fd<.35){this.endFrame();return}if(!f.P.length&&!f.N.length&&!Object.keys(f.rib).length)return;const s=ZS,m=[s,0,0,0,0,s,0,0,0,0,s,0,0,0,0,1];f.asp=q.W/q.H;f.dim=1-.34*this.W.L.night;f.draw({eye:w2s(q.cam.eye),view:q.V},M4.mul(Array.from(q.VP),m));g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.activeTexture(g.TEXTURE1);this.endFrame()},
 // 体の場所をゲームの単位で
 head(o=[0,1.4,0]){return s2w(this.J.bn('head',o))},hand(s){return s2w(this.J.hand(s,1.4))},tip(){return s2w(this.J.bud0())},
 w2s,s2w,EV,POSE,Fx
};
window.JBody=JBody;
})();
