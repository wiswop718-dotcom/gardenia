'use strict';
// タイトルが出て1分たつと始まる、短いアニメーション（読み込みは、始まる少し前）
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
const ZS=.0965,O=[0,0,21],NB=56,NOCUT=[0,0,0,99],INK=[.0706,.0471,.1020]; // ずかんの1単位の大きさ、噴水の真ん中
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
// 白いもの（鳥のおとしもの）：ペンキのように、ぽってりと
const SPLAT=`float cap(vec2 p,vec2 a,vec2 b,float r,float q){vec2 u=p-a,v=b-a;float h=clamp(dot(u,v)/dot(v,v),0.,1.);return length(u-v*h)-mix(r,q,h);}
float smi(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float splat(vec2 p,float L){float d=length((p-vec2(0.,.02))*vec2(.86,1.22))-.44;
 for(int i=0;i<11;i++){float f=float(i),a=f*.5712+.22+.16*sin(f*4.3),r=.60+.15*sin(f*2.9+.6),w=.085+.040*sin(f*5.7+1.2);vec2 e=vec2(cos(a)*1.10,sin(a)*.80);d=smi(d,cap(p,e*.30,e*r,.13,w*.62),.085);d=smi(d,length(p-e*r)-w,.045);}
 for(int i=0;i<6;i++){float f=float(i),a=f*1.09+.55;d=min(d,length(p-vec2(cos(a)*1.12,sin(a)*.86)*(.90+.09*sin(f*9.)))-(.040+.026*sin(f*4.)));}
 d=smi(d,cap(p,vec2(.13,-.16),vec2(.16,-.30-L),.16,.085),.10);d=smi(d,length((p-vec2(.16,-.34-L))*vec2(1.,.80))-.140,.06);d=smi(d,cap(p,vec2(-.20,-.16),vec2(-.21,-.26-L*.62),.12,.060),.09);d=smi(d,length((p-vec2(-.21,-.29-L*.62))*vec2(1.,.82))-.100,.05);d=smi(d,cap(p,vec2(-.46,-.08),vec2(-.47,-.16-L*.26),.09,.050),.08);d=smi(d,length(p-vec2(-.47,-.18-L*.26))-.075,.04);d=smi(d,cap(p,vec2(.44,-.06),vec2(.45,-.16-L*.40),.09,.045),.08);d=smi(d,length(p-vec2(.45,-.18-L*.40))-.070,.04);return d;}
`;
const VOR=`vec2 vr(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),q=fract(sin(vec2(dot(i+g,vec2(127.1,311.7)),dot(i+g,vec2(269.5,183.3))))*43758.5453);float d=length(g+q*.86+.07-f);if(d<a){b=a;a=d;}else b=min(b,d);}return vec2(a,b);}
`;
const HAZE=`vec3 haze(vec3 c){float d=length(vP-uEye),f=1.-exp(-pow(d*uFog.w,1.5));return mix(c,tone(mix(uSkyH,uFog.rgb,.5)),f);}
`;
const TFS=()=>GLSL_COMMON+LIGHT+`uniform mat4 uSMs;`+W_LAMP+`in vec3 vP,vN,vR;in vec4 vC;in vec2 vT;flat in int vM;flat in float vS;out vec4 o;
`+HAZE+SPLAT+VOR+`uniform sampler2D uAt;uniform vec3 uInk,uGl,uWL,uKey,uRimD,uPC,uTn;uniform vec4 uMk,uCut,uRK,uPL,uSil,uSpl,uCrk;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);if(!gl_FrontFacing)N=-N;
 if(uCut.w<90.){float cd=dot(vR,uCut.xyz)-uCut.w;if(cd>0.)discard;if(cd>-.13){o=vec4(mix(vec3(1.,.72,.30),vec3(1.,.98,.90),smoothstep(-.10,-.03,cd)),1.);return;}}
 vec4 tx=texture(uAt,vT);vec3 b=vC.rgb*tx.rgb;float ao=vC.a;int M=vM;float glo=0.,spl=0.;
 if(uSpl.z>0.&&vR.z>.15&&(M==12||M==7||M==5)){vec2 p=(vR.xy-uSpl.xy)/uSpl.z;float d=splat(p,uSpl.w);if(d<.044){vec2 e=vec2(.012,0.);vec2 g=vec2(splat(p+e.xy,uSpl.w)-d,splat(p+e.yx,uSpl.w)-d)/e.x;float h=smoothstep(.0,-.17,d);N=normalize(N+vec3(g*(1.-h)*1.5,0.));b=mix(vec3(.985,.98,.965),vec3(.66,.71,.60),(smoothstep(.10,.0,length(p-vec2(-.08,.12))-.10)+smoothstep(.06,.0,length(p-vec2(.16,.02))-.045))*.60);b=d>-.004?vec3(.24,.20,.30):b;M=0;ao=1.;spl=1.;glo=smoothstep(.84,.93,dot(N,normalize(vec3(-.35,.75,.62))))*h;}}
 if(M==7){b=max(b.r,max(b.g,b.b))<.16?uInk:b*uGl;o=vec4(mix(b,uSil.rgb,uSil.a*.0),1.);return;}
 if(M==12)b=mix(b,b*uMk.rgb,smoothstep(.70,.80,min(vC.r,min(vC.g,vC.b))));
 vec3 em=vec3(0.);if(uCrk.x>0.&&M==12){vec2 q=vR.xy*vec2(1.25,1.05)+vec2(3.1,1.7);vec2 v=vr(q+.16*vec2(sin(vR.y*5.),cos(vR.x*6.)));float w=v.y-v.x,on=smoothstep(uCrk.x*4.2,uCrk.x*4.2-.7,length(vR.xy-vec2(.5,29.2)));float l=smoothstep(.115,.045,w)*on;b=mix(b,vec3(.10,.03,.06),l);em=vec3(1.,.42,.10)*smoothstep(.055,.0,w)*on*uCrk.y;}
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
const TFL=()=>GLSL_COMMON+LIGHT+`uniform mat4 uSMs;`+W_LAMP+`in vec4 vC;in vec2 vT;flat in int vM;in vec3 vP,vN,vR;flat in float vS;out vec4 o;`+HAZE+`uniform sampler2D uAt;uniform vec4 uCut,uSil;uniform vec3 uWL,uTn;
void main(){if(dot(vR,uCut.xyz)>uCut.w)discard;vec3 b=vC.rgb*texture(uAt,vT).rgb;vec3 c=mix(b*b*vec3(.50,.34,.36),vec3(.25,.155,.150),.50);if(vM==8)c=vec3(.34,.29,.36);c=mix(c,b*vec3(.72,.62,.64),.55*smoothstep(4.5,12.,distance(uEye,vP)));c=mix(c*mix(vec3(1.),uWL,.8),uSil.rgb*.8,uSil.a);o=vec4(haze(c)*uTn,1.);}`;
const FNO=H3+`void main(){}`,VQ=H3+`out vec2 u;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);u=p*.5+.5;gl_Position=vec4(p,.99999,1.);}`;
// ---- 仕上げ：にじむ光、ピント、光の筋、色、帯
const PDN=H3+`in vec2 u;out vec4 o;uniform sampler2D uT;uniform vec2 uD;uniform float uK;void main(){vec3 c=vec3(0);for(int i=0;i<4;i++){vec3 s=texture(uT,u+uD*(vec2(i&1,i>>1)-.5)*2.).rgb;float m=max(s.r,max(s.g,s.b));c+=s*smoothstep(uK,1.02,m)*mix(.55,1.25,smoothstep(.75,1.,m));}o=vec4(c*.25,1.);}`;
const PBL=H3+`in vec2 u;out vec4 o;uniform sampler2D uT;uniform vec2 uD;void main(){vec4 c=texture(uT,u)*.2042;c+=(texture(uT,u+uD*1.4117)+texture(uT,u-uD*1.4117))*.3033;c+=(texture(uT,u+uD*3.2941)+texture(uT,u-uD*3.2941))*.0946;o=c;}`;
const LINZ=`uniform sampler2D uZ;uniform vec2 uNF;float lz(vec2 p){float d=texture(uZ,p).r*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-d*(uNF.y-uNF.x));}
`;
const PDF=H3+LINZ+`in vec2 u;out vec4 o;uniform sampler2D uT;uniform vec2 uPx;uniform vec3 uF;float bs(float z){return clamp(abs(1./uF.x-1./z)*uF.y,0.,1.)*uF.z;}
void main(){float zc=lz(u),cs=bs(zc);vec3 c=texture(uT,u).rgb;float n=1.,r=1.1;for(float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)*6.283;r<uF.z;a+=2.39996){vec2 p=u+vec2(cos(a),sin(a))*uPx*r;vec3 s=texture(uT,p).rgb;float z=lz(p),q=bs(z);if(z>zc)q=clamp(q,0.,cs*2.);float m=smoothstep(r-.7,r+.7,q);vec3 h=s*(1.+1.4*smoothstep(.80,1.,max(s.r,max(s.g,s.b))));c+=mix(c/n,h,m);n+=1.;r+=1.45/r;}o=vec4(min(c/n,1.),clamp(max(cs,0.)/1.6,0.,1.));}`;
// ぼけのざらつきを、ひとなでして消す
const PD2=H3+`in vec2 u;out vec4 o;uniform sampler2D uT;uniform vec2 uPx;void main(){vec4 a=texture(uT,u);vec4 s=a*2.;float w=2.;for(int i=0;i<8;i++){float t=float(i)*.7854;vec2 d=vec2(cos(t),sin(t))*(i%2==0?1.35:2.3);vec4 b=texture(uT,u+d*uPx);float k=smoothstep(.0,.5,b.a)*smoothstep(.0,.4,a.a);s+=b*k;w+=k;}o=vec4(s.rgb/w,a.a);}`;
const PRY=H3+`in vec2 u;out vec4 o;uniform sampler2D uT;uniform vec3 uS;uniform float uAs;void main(){vec2 d=(uS.xy-u)*(uS.z/26.);vec2 p=u;vec3 c=vec3(0);float w=1.,n=0.;float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5);p+=d*j;for(int i=0;i<26;i++){c+=texture(uT,p).rgb*w;n+=w;w*=.945;p+=d;}o=vec4(c/n,1.);}`;
// 光の筋のもと：空の明るい所だけ
const PRM=H3+LINZ+`in vec2 u;out vec4 o;uniform sampler2D uT;uniform vec3 uS;uniform float uAs;void main(){vec3 c=texture(uT,u).rgb;float z=texture(uZ,u).r,d=length((u-uS.xy)*vec2(uAs,1.));o=vec4(c*step(.9999,z)*smoothstep(.75,.0,d)*smoothstep(.45,.95,max(c.r,c.g)),1.);}`;
const PFN=H3+LINZ+`in vec2 u;out vec4 o;uniform sampler2D uT,uDT,uB1,uB2,uR;uniform vec4 uBl,uRay,uFade,uGA,uGB,uRd,uV;uniform vec3 uLift,uGain;uniform float uDof,uInkA,uAs,uTm,uCA,uCrt;uniform vec2 uPx;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return ns(p)*.5+ns(p*2.03+3.)*.27+ns(p*4.1+7.)*.15+ns(p*8.3)*.08;}
vec3 src(vec2 p){vec3 a=texture(uT,p).rgb;if(uDof>0.){vec4 d=texture(uDT,p);a=mix(a,d.rgb,smoothstep(.10,.85,d.a));}return a;}
float lum(vec3 c){return dot(c,vec3(.30,.59,.11));}
void main(){vec2 p=u;vec3 c;
 if(uRd.z>0.){c=vec3(0);float w=0.;vec2 d=(uRd.xy-u);float r=smoothstep(uRd.w,uRd.w+.55,length(d*vec2(uAs,1.)));for(int i=0;i<12;i++){float k=(float(i)+h2(gl_FragCoord.xy+uTm))/12.;c+=src(u+d*k*uRd.z*r);w+=1.;}c/=w;}else if(uCA>0.){vec2 d=(u-.5)*uCA;c=vec3(src(u+d).r,src(u).g,src(u-d).b);}else c=src(u);
 vec3 b=texture(uB1,u).rgb*uBl.x+texture(uB2,u).rgb*uBl.y;c=1.-(1.-c)*(1.-clamp(b,0.,1.));if(uRay.a>0.)c=1.-(1.-c)*(1.-clamp(texture(uR,u).rgb*uRay.rgb*uRay.a,0.,1.));
 // 色：影と明るい所に、べつの色を足す
 float l=lum(c);c=mix(vec3(l),c,uGA.x);c=(c-.5)*uGA.y+.5+uGA.z;c=max(c,0.);c*=mix(uLift,uGain,smoothstep(.0,.85,l));
 if(uInkA>0.){vec2 q=vec2(u.x*uAs,u.y);vec2 w=(vec2(fb(q*34.),fb(q*34.+9.))-.47)*.009;vec2 e=uPx*1.25;float a0=lum(src(u+w)),ax=lum(src(u+w+vec2(e.x,0)))-lum(src(u+w-vec2(e.x,0))),ay=lum(src(u+w+vec2(0,e.y)))-lum(src(u+w-vec2(0,e.y))),z0=lz(u+w),zx=abs(lz(u+w+vec2(e.x*1.5,0))-z0)+abs(lz(u+w+vec2(0,e.y*1.5))-z0);float ed=smoothstep(.07,.30,length(vec2(ax,ay))*(.7+.6*fb(q*60.)))+smoothstep(.10,.5,zx/z0*2.2);
  float n=fb(q*7.),n2=fb(q*70.);float t=smoothstep(.10,.75,a0+(n-.5)*.26);float dry=smoothstep(.40,.62,fb(q*vec2(16.,150.)+n*3.));vec3 pap=vec3(.945,.925,.880)*(.95+.08*n2);float tone=mix(.05,1.,smoothstep(.12,.24,t)*.40+smoothstep(.32,.46,t)*.32+smoothstep(.55,.70,t)*.28);tone=mix(tone,1.,smoothstep(.25,.6,t)*dry*.45);tone*=1.-clamp(ed,0.,1.)*.88;
  float v=length((u-.5)*vec2(min(uAs,1.2),1.)*vec2(1.25,1.08));tone*=1.-smoothstep(.46,.60,v+(fb(q*5.+2.)-.5)*.30)*.93;vec3 ik=mix(vec3(.045,.040,.060),pap,tone);vec3 rw=texture(uT,u+w).rgb;float rd=smoothstep(.20,.42,rw.r-max(rw.g,rw.b)*.95)*smoothstep(.55,.85,rw.r);ik=mix(ik,vec3(.86,.05,.07),rd);c=mix(c,ik,uInkA);}
 vec2 q=u-.5;c*=1.-uV.x*smoothstep(.18,.78,length(q*vec2(mix(1.,uAs,.45),1.)));c=mix(c,uV.yzw,uV.x*.25*smoothstep(.30,.85,length(q)));
 if(uGB.x>0.)c=mix(c,vec3(1.),uGB.x);c=mix(c,uFade.rgb,uFade.a);
 float br=step(u.y,uGB.y)+step(1.-uGB.y,u.y);c*=1.-min(br,1.);c+=(h2(gl_FragCoord.xy+uTm*61.)-.5)*.012;o=vec4(c,1.);}`;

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
// ---------- 空：金色の夕方、うずまく雲、かげる太陽、大きな夕日、星 ----------
const SKF=()=>GLSL_COMMON+LIGHT+`in vec2 u;out vec4 o;uniform mat4 uIV;uniform vec2 uPr;uniform vec3 uSunD,uSkM,uSnC,uCa,uCb,uVx,uVc,uVd;uniform vec4 uSk,uMg;uniform float uCT,uSeaY,uSeam;uniform vec4 uFog;
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}
float puff(vec2 p){float a=.55,s=0.;for(int i=0;i<5;i++){s+=a*(1.-abs(ns(p)*2.-1.));p=p*2.07+vec2(3.1,8.7);a*=.48;}return s;}
void main(){vec2 n=u*2.-1.;vec3 d=normalize(mat3(uIV)*vec3(n*uPr,-1.));float y=max(d.y,0.);vec3 H=uSkyH,c=mix(H,uSkM,smoothstep(0.,.34,y));c=mix(c,uSkyZ,smoothstep(.18,.85,y));
 float a=acos(clamp(dot(d,uSunD),-1.,1.)),r0=uSk.x;vec3 sx=normalize(cross(vec3(0,1,0),uSunD)),sy=cross(uSunD,sx);vec2 sq=vec2(dot(d,sx),dot(d,sy))/max(sin(r0),.001);
 float az=mod(atan(d.x,d.z)-uSeam,6.2831853)+uSeam,el=asin(clamp(d.y,-1.,1.));vec2 ds=vec2(az-atan(uSunD.x,uSunD.z),el-asin(uSunD.y));if(ds.x>3.1416)ds.x-=6.2832;if(ds.x>3.1416)ds.x-=6.2832;if(ds.x<-3.1416)ds.x+=6.2832;
 c+=(uSnC*vec3(1.,.82,.62)*exp(-max(a-r0,0.)*6.5)*.80+uSnC*vec3(1.,.60,.34)*exp(-max(a-r0,0.)*2.2)*.24)*uSk.y;
 float disc=smoothstep(r0,r0*.965,a);vec3 dc=mix(uSnC*vec3(1.25,.42,.62),uSnC*vec3(1.75,1.55,1.60),smoothstep(-1.,.85,sq.y));dc+=smoothstep(.12,.04,r0)*.6;c=mix(c,dc,disc);
 if(uSk.w>0.){vec2 g=vec2(az*34.,el*42.),i=floor(g),f=fract(g)-.5;float r=h21(i);vec2 of=vec2(h21(i+3.),h21(i+9.))*.6-.3;float tw=.65+.35*sin(uT*(1.+3.*r)+r*40.);c+=vec3(.95,.95,1.)*step(.78,r)*smoothstep(.10*(r-.7)*3.2,0.,length(f-of))*tw*uSk.w*smoothstep(.02,.35,d.y)*1.2;float mw=fb(vec2(d.x*2.+d.y,d.z*2.)*2.);c+=vec3(.20,.16,.34)*smoothstep(.45,.8,mw)*uSk.w*.35*smoothstep(0.,.4,d.y);}
 // 雲：地平線の上にもくもくと重なる雲と、高い所のうすい雲
 if(uSk.z>0.&&d.y>-.02){vec2 p=vec2(az*2.6+uCT*.035,el*6.4);vec2 L=normalize(vec2(ds.x,ds.y)*vec2(1.,2.4)+1e-4);float th=.47+el*.80-.11*sin(az*3.+1.)-.10*uSk.z;float n1=puff(p*vec2(1.,1.25)),n0=puff((p-L*vec2(.10,.16))*vec2(1.,1.25));float dn=smoothstep(th,th+.075,n1*.92);float li=clamp(.55+(n0-n1)*-3.4,0.,1.);float rim=smoothstep(th+.09,th+.005,n1*.92)*exp(-a*1.6);vec3 cc=mix(uCb,uCa,smoothstep(.18,.80,li));cc=mix(cc,H,smoothstep(.30,.02,el)*.45);cc+=uSnC*vec3(1.,.8,.6)*rim*1.1;c=mix(c,cc,dn*.93*smoothstep(-.01,.05,d.y));
  if(d.y>.05){vec2 q=d.xz/(d.y+.22);float s=fb(q*vec2(1.5,.55)*1.2+vec2(uCT*.05,0.)+fb(q*1.6+uCT*.02)*1.3);float w=smoothstep(.50,.86,s)*smoothstep(.05,.30,d.y)*uSk.z;c=mix(c,mix(uCa,uCb,.18)+uSnC*exp(-a*3.)*.8,w*.55);}}
 if(r0>.12)c=mix(c,dc,disc*.86*smoothstep(-.02,.05,abs(fract(sq.y*3.1+.12*sin(sq.x*2.))-.5)-.06-.10*smoothstep(.1,-.9,sq.y)));
 // うずまく雲
 if(uMg.x>0.){vec3 vx=normalize(cross(vec3(0.,0.,1.),uVx)),vy=cross(uVx,vx);float r=acos(clamp(dot(d,uVx),-1.,1.));vec2 q=vec2(dot(d,vx),dot(d,vy));q=normalize(q+1e-5)*r;float an=2.7*log(r+.10)+uMg.z*(.55+.16/(r+.18)),ca=cos(an),sa=sin(an);q=vec2(q.x*ca-q.y*sa,q.x*sa+q.y*ca);float s=puff(q*2.0+vec2(4.,1.)),s2=puff((q+normalize(q)*.07)*2.0+vec2(4.,1.)),arm=.5+.5*sin(atan(q.y,q.x)*3.+r*2.);float dn=smoothstep(.34,.62,s*.75+arm*.30)*smoothstep(.10,.26,r);float li=clamp(.5+(s2-s)*4.,0.,1.);vec3 cc=mix(uVd,uVd*2.6+uVc*.16,li);cc+=uVc*(exp(-r*2.7)*.62+.16*smoothstep(.60,.42,s*.75+arm*.30)*exp(-r*.9));vec3 bk=mix(uVd*1.5,uVd*.5,smoothstep(0.,1.4,r))+uVc*exp(-r*3.4)*.45;vec3 vv=mix(bk,cc,dn);vv+=uVc*uMg.w*exp(-r*r*46.)*.9;c=mix(c,vv,uMg.x*smoothstep(-.10,.16,d.y+.04));}
 // かげる太陽
 if(uMg.y>0.){float e=uMg.y;vec2 mo=vec2(-2.3,1.1)*(1.-e);float ml=length(sq-mo);float an=atan(sq.y,sq.x),l=length(sq);float st=.55+.45*ns(vec2(an*3.2,uT*.25))+.35*ns(vec2(an*9.,uT*.3+4.));float co=exp(-max(l-1.,0.)*1.75)*st*smoothstep(.55,1.,e);c+=(uVc*.55+vec3(1.,.62,.50))*co*.95;c=mix(c,dc*1.2,disc*step(1.,ml)*uMg.x);c=mix(c,vec3(.018,.008,.028),smoothstep(1.015,.985,ml)*max(disc,smoothstep(.90,1.,e)*smoothstep(1.03,1.,l)));c+=vec3(1.,.80,.72)*smoothstep(.07,.0,abs(l-1.02))*smoothstep(.8,1.,e)*1.2;}
 if(d.y<.02)c=mix(c,mix(H,uGnd*1.6,.65),smoothstep(.02,-.16,d.y));c=mix(c,H,smoothstep(.09,-.02,d.y)*.75*(1.-uMg.x*.6));o=vec4(tone(c),1.);}`;

// ---------- 巨大な幻：ふちが燃えるように光り、足もとは闇にとける ----------
const PHF=()=>GLSL_COMMON+LIGHT+`in vec3 vP,vN,vR;in vec4 vC;in vec2 vT;flat in int vM;flat in float vS;out vec4 o;uniform sampler2D uAt;uniform vec4 uPh,uPg;uniform vec3 uC1,uC2,uC3;uniform float uPt;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);float nv=clamp(dot(N,V),0.,1.),f=pow(1.-nv,1.6);vec3 b=vC.rgb*texture(uAt,vT).rgb;float l=dot(b,vec3(.3,.59,.11));
 float h=(vP.y-uPh.y)/uPh.z,n=ns(vec2(vP.x*.42+vP.z*.3,vP.y*.55-uPt*1.5))*.6+ns(vec2(vP.x*1.1-vP.z,vP.y*1.3-uPt*3.1))*.4;float a=smoothstep(.02,.42,h+(n-.5)*.34);
 float rm=smoothstep(.30,.92,f*.92+l*.30+(n-.5)*.22);vec3 c=mix(uC1,uC2,rm);c+=uC3*pow(f,2.2)*1.5+uC2*l*.35*smoothstep(-.1,.9,N.y);float al=mix(.90,.98,f);
 if(vM==7){float m=max(b.r,max(b.g,b.b));c=m<.16?uC1*.35:uPg.rgb*vec3(1.6,1.15,.7);al=1.;}
 else if(vM==12){c=mix(c,uC2*1.35+uC3*.35,.60)*(.45+.95*smoothstep(-.3,.8,N.y*.5+dot(N,V)*.6));al=.98;}
 c*=.92+.10*sin(vP.y*5.+uPt*3.);a*=uPh.x;o=vec4(tone(c)*a,al*a);if(a<.004)discard;}`;
// ---------- 光と色の見本。場面ごとに選び、なめらかに移す ----------
const LOOK={
 // 朝の庭（タイトルと同じ光）
 morning:{sunC:[2.92,2.62,2.18],ambT:[1.0,1.05,1.14],ambB:[.68,.69,.56],skyZ:[.075,.27,.74],skyM:[.26,.52,.90],skyH:[.52,.74,.97],rimC:[1,.95,.88],bnc:[.30,.30,.17],gnd:[.20,.24,.12],fog:[.52,.74,.97],fogD:.0066,envW:1,expo:.95,sr:.035,sc:[1.5,1.35,1.1],sg:.35,cl:.75,ca:[1.25,1.24,1.24],cb:[.62,.70,.86],star:0,wl:[1,1,1],rk:[1,.95,.85,.25],bloom:[.18,.12],ray:.0,sat:1.04,con:1.02,br:0,lift:[1,1,1],gain:[1,1,1],vig:.12,vc:[.2,.1,.2]},
 // 低い太陽の、金色の夕方
 gold:{sunC:[3.55,2.10,1.02],ambT:[.62,.56,.84],ambB:[.60,.42,.36],skyZ:[.070,.145,.40],skyM:[.46,.30,.42],skyH:[1.02,.47,.17],rimC:[1,.80,.50],bnc:[.40,.26,.14],gnd:[.22,.17,.10],fog:[.95,.48,.22],fogD:.0120,envW:1.1,expo:.80,sr:.062,sc:[1.95,1.10,.42],sg:.80,cl:.9,ca:[1.35,.80,.48],cb:[.44,.28,.42],star:0,wl:[1.0,.92,.86],rk:[1.0,.66,.30,1.0],bloom:[.34,.24],ray:.55,sat:1.10,con:1.06,br:-.005,lift:[.94,.90,1.10],gain:[1.05,1.0,.93],vig:.30,vc:[.18,.06,.14]},
 // 落ちる前：時が止まる
 hush:{sunC:[2.1,1.42,.86],ambT:[.58,.58,.86],ambB:[.42,.34,.36],skyZ:[.09,.22,.52],skyM:[.42,.40,.56],skyH:[.98,.60,.36],rimC:[1,.84,.6],bnc:[.36,.26,.17],gnd:[.22,.18,.11],fog:[1.0,.68,.45],fogD:.010,envW:1,expo:.82,sr:.06,sc:[1.9,1.25,.65],sg:.7,cl:.8,ca:[1.4,1.05,.82],cb:[.5,.42,.56],star:0,wl:[.94,.86,.86],rk:[1,.72,.42,.7],bloom:[.28,.2],ray:.2,sat:1.02,con:1.06,br:0,lift:[.95,.94,1.08],gain:[1.02,1,.96],vig:.36,vc:[.14,.06,.14]},
 // 怒り：赤と黒
 rage:{sunC:[2.2,.78,.34],ambT:[.50,.34,.52],ambB:[.86,.20,.16],skyZ:[.040,.022,.070],skyM:[.25,.045,.09],skyH:[.80,.16,.06],rimC:[1,.35,.18],bnc:[.70,.16,.08],gnd:[.20,.07,.06],fog:[.55,.11,.07],fogD:.020,envW:.7,expo:.88,sr:.075,sc:[1.9,.44,.14],sg:.42,cl:1,ca:[.85,.22,.16],cb:[.12,.05,.13],star:0,wl:[.98,.74,.72],rk:[1.0,.30,.14,1.35],bloom:[.30,.22],ray:.30,sat:1.12,con:1.14,br:-.02,lift:[.90,.76,1.02],gain:[1.07,.97,.93],vig:.55,vc:[.16,.0,.05]},
 // 大魔法：むらさきの闇と、花の色の光
 doom:{sunC:[1.35,.62,1.05],ambT:[.40,.30,.72],ambB:[.72,.19,.42],skyZ:[.020,.012,.060],skyM:[.10,.035,.17],skyH:[.36,.075,.24],rimC:[1,.36,.62],bnc:[.70,.16,.40],gnd:[.12,.05,.12],fog:[.27,.06,.21],fogD:.016,envW:.6,expo:.90,sr:.075,sc:[1.2,.45,.58],sg:.45,cl:.7,ca:[.50,.20,.50],cb:[.07,.04,.13],star:0,wl:[.86,.72,.92],rk:[1.0,.34,.66,1.45],bloom:[.30,.24],ray:.25,sat:1.14,con:1.12,br:-.015,lift:[.86,.78,1.10],gain:[1.05,.97,1.04],vig:.55,vc:[.08,.0,.12]},
 // 何ごともなかったような、明るい午後
 after:{sunC:[3.1,2.55,1.92],ambT:[.98,.99,1.10],ambB:[.66,.62,.54],skyZ:[.075,.27,.72],skyM:[.30,.54,.86],skyH:[.74,.80,.88],rimC:[1,.92,.8],bnc:[.32,.29,.18],gnd:[.21,.22,.12],fog:[.74,.78,.86],fogD:.0070,envW:1,expo:.95,sr:.04,sc:[1.7,1.45,1.1],sg:.45,cl:.95,ca:[1.32,1.24,1.18],cb:[.66,.68,.84],star:0,wl:[1.01,.99,.96],rk:[1,.9,.72,.35],bloom:[.18,.12],ray:.0,sat:1.05,con:1.02,br:.0,lift:[1,.99,1.02],gain:[1.01,1,.99],vig:.14,vc:[.2,.1,.2]},
 // 夕焼け
 sunset:{sunC:[3.1,1.30,.62],ambT:[.64,.48,.78],ambB:[.54,.32,.36],skyZ:[.070,.055,.25],skyM:[.50,.105,.235],skyH:[1.05,.255,.070],rimC:[1,.62,.34],bnc:[.36,.18,.13],gnd:[.17,.11,.10],fog:[1.0,.33,.14],fogD:.0160,envW:1.1,expo:.82,sr:.235,sc:[1.70,.66,.17],sg:.40,cl:.85,ca:[1.30,.46,.27],cb:[.30,.12,.28],star:.12,wl:[1.0,.76,.70],rk:[1.0,.52,.22,1.5],bloom:[.32,.24],ray:.26,sat:1.14,con:1.08,br:-.005,lift:[.90,.80,1.14],gain:[1.05,.97,.94],vig:.26,vc:[.18,.02,.16]},
 // 花火の夜
 night:{sunC:[.46,.46,.86],ambT:[.36,.38,.74],ambB:[.24,.20,.36],skyZ:[.006,.008,.044],skyM:[.018,.020,.100],skyH:[.125,.080,.225],rimC:[.6,.6,1],bnc:[.12,.10,.18],gnd:[.045,.05,.08],fog:[.12,.09,.24],fogD:.0085,envW:.5,expo:1.18,sr:.03,sc:[.35,.30,.55],sg:.10,cl:.26,ca:[.125,.085,.215],cb:[.035,.030,.10],star:1.35,wl:[.66,.64,.90],rk:[.62,.60,1.0,.9],bloom:[.42,.36],ray:.0,sat:1.12,con:1.05,br:.0,lift:[.86,.88,1.18],gain:[1.03,1.0,1.02],vig:.30,vc:[.03,.02,.12]},
 // 日が落ちた、藍色の空
 dusk:{sunC:[.72,.58,.98],ambT:[.44,.42,.78],ambB:[.30,.22,.40],skyZ:[.018,.026,.115],skyM:[.10,.075,.28],skyH:[.62,.24,.32],rimC:[.6,.6,1],bnc:[.14,.11,.20],gnd:[.06,.06,.09],fog:[.34,.18,.32],fogD:.0110,envW:.6,expo:1.12,sr:.05,sc:[.9,.4,.35],sg:.22,cl:.6,ca:[.52,.26,.42],cb:[.10,.08,.22],star:.9,wl:[.70,.66,.92],rk:[.62,.55,1.0,.9],bloom:[.36,.30],ray:.0,sat:1.10,con:1.04,br:.0,lift:[.86,.88,1.16],gain:[1.03,1.0,1.02],vig:.30,vc:[.05,.03,.14]}
};
const mixLook=(a,b,t)=>{if(t<=0)return a;if(t>=1)return b;const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((v,i)=>v+(b[k][i]-v)*t):a[k]+(b[k]-a[k])*t;return o};

// ---------- 舞台：ゲームの1枚の絵の中に、出入りする ----------
class Stage{
 constructor(W,PG){this.W=W;this.g=W.g;this.LOOK=LOOK;this.pr=PG;this.em=this.g.createVertexArray();this.w=0;this.acts=[];this.extra=[];this.look=LOOK.gold;this.S={mx:0,ecl:0,ph:0,hole:0};this.vx=[0,1,0];this.vc=[1,.30,.72];this.vd=[.030,.016,.060];this.ct=0;this.P={dof:0,fz:3,fk:0,rad:[.5,.5,0,0],ca:0,ink:0,white:0,fade:[0,0,0,0],bar:0,crt:0};this.sunD=nrm([-.6,.3,.7]);this.sun=nrm([-.6,.5,.7]);this.key=null;this.sil=[0,0,0,0];this.pl=[0,0,0,0];this.pc=[0,0,0];this.splat=[0,0,0,0];this.crack=[0,0,0,0];this.tn=[1,1,1];this.mirror=0;this.wt=0;this.T=0;this.fxs=[];this.over=[];
  const g=this.g;this.ref=[1,1,1];}
 // ---- 絵を入れておく所。画面の大きさが変わったら作りなおす
 size(w,h){if(w===this.w&&h===this.h)return;const g=this.g;this.unsize();this.w=w;this.h=h;const tx=(w,h,f,t,d,l)=>{const q=g.createTexture();g.activeTexture(g.TEXTURE10);g.bindTexture(g.TEXTURE_2D,q);g.texStorage2D(g.TEXTURE_2D,1,f,w,h);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,l],[g.TEXTURE_MAG_FILTER,l],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);return q};
  const fb=(w,h,z)=>{const t=tx(w,h,g.RGBA8,0,0,g.LINEAR),f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);let d=null;if(z){d=tx(w,h,g.DEPTH_COMPONENT24,0,0,g.NEAREST);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,d,0)}return{f,t,d,w,h}};
  const n=Math.min(4,g.getParameter(g.MAX_SAMPLES)),rb=f=>{const r=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,r);g.renderbufferStorageMultisample(g.RENDERBUFFER,n,f,w,h);return r},c=rb(g.RGBA8),d=rb(g.DEPTH_COMPONENT24),f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.RENDERBUFFER,c);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,d);
  const q=k=>[Math.max(2,Math.ceil(w/k)),Math.max(2,Math.ceil(h/k))];this.F={ms:{f,r:[c,d],w,h},a:fb(w,h,1),m:fb(w,h,1),d1:fb(...q(2)),d2:fb(...q(2)),b1:fb(...q(4)),b2:fb(...q(4)),c1:fb(...q(12)),c2:fb(...q(12)),r1:fb(...q(4)),r2:fb(...q(4))};g.bindFramebuffer(g.FRAMEBUFFER,null)}
 unsize(){const g=this.g;for(const k in this.F||{}){const q=this.F[k];g.deleteFramebuffer(q.f);if(q.t)g.deleteTexture(q.t);if(q.d)g.deleteTexture(q.d);for(const r of q.r||[])g.deleteRenderbuffer(r)}this.F=null;this.w=this.h=0}
 // いまの光を、街にもかける
 light(){const L=this.W.L,k=this.look;L.sun=this.sun;L.sunD=this.sunD;for(const n of['sunC','ambT','ambB','skyZ','skyH','bnc','gnd','fog'])L[n]=k[n];L.bgF=k.skyH;L.rimC=k.rimC;L.rim=nrm([-this.sun[0]*.8,.55,-this.sun[2]*.8]);L.envW=k.envW;L.expo=k.expo;L.fogD=k.fogD;L.night=this.night||0;L.cloud=.3;L.dark=0;L.bow=0;L.met=0}
 full(p){const g=this.g;g.useProgram(p.p);g.bindVertexArray(this.em)}
 tri(){this.g.drawArrays(this.g.TRIANGLES,0,3)}
 use(u,n,t,i){const g=this.g;g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(u,i)}
 // ---- 影
 shadow(SV){if(this.jMir)return;const g=this.g,p=this.pr.td;g.useProgram(p.p);g.uniformMatrix4fv(p.u.uVP,false,SV);for(const a of this.acts){if(a.noShadow||a.off)continue;this.bind(p,a);this.draw(a,a.shadowG)}for(const f of this.extra)if(f.shadow)f.shadow(this,SV);g.bindVertexArray(null)}
 bind(p,a){const g=this.g;g.uniform4fv(p.u.uB,a.bones);g.uniform3fv(p.u.uOff,a.mesh.meta.off);g.uniform3fv(p.u.uSc,a.mesh.meta.sc);g.bindVertexArray(a.mesh.va)}
 draw(a,want){const g=this.g,R=a.mesh.meta.ranges;for(const n in R){if(!a.show(n)||(want&&!want(n)))continue;const[s,c]=R[n];g.drawElements(g.TRIANGLES,c,g.UNSIGNED_INT,s*4)}}
 // ---- 登場人物の塗りと、輪郭線
 toon(q,VP,eye,flip){const g=this.g,k=this.look,A=this.jMir&&!flip?[]:this.acts.filter(a=>!a.off);if(!A.length)return;g.enable(g.CULL_FACE);g.cullFace(g.BACK);g.frontFace(flip?g.CW:g.CCW);let P=q.set(this.pr.toon,VP),u=P;if(eye)g.uniform3fv(u.uEye,eye);g.uniform1i(u.uAt,11);const key=this.key||this.sun,wl=this.wl||k.wl;g.uniform3fv(u.uKey,key);g.uniform3fv(u.uRimD,this.rd||this.sunD);g.uniform4fv(u.uRK,this.rk||k.rk);g.uniform4fv(u.uPL,this.pl);g.uniform3fv(u.uPC,this.pc);g.uniform4fv(u.uSil,this.sil);g.uniform3fv(u.uTn,this.tn);
  const one=(p,a,l)=>{const u=p.u;g.activeTexture(g.TEXTURE11);g.bindTexture(g.TEXTURE_2D,a.atlas);g.uniform4fv(u.uCut,a.cut||NOCUT);g.uniform3fv(u.uWL,a.wl||wl);if(!l){g.uniform4fv(u.uMk,a.mk||[1,1,1,0]);g.uniform3fv(u.uInk,a.ink||INK);g.uniform3fv(u.uGl,a.glw||[1,1,1]);g.uniform4fv(u.uSpl,a.splat||[0,0,0,0]);g.uniform4fv(u.uCrk,a.crack||[0,0,0,0])}this.bind(p,a);this.draw(a)};
  for(const a of A)one(this.pr.toon,a,0);
  if(!flip){u=q.set(this.pr.line,VP);g.uniform1i(u.uAt,11);g.uniform1f(u.uLine,this.ln||.030);g.uniform4fv(u.uSil,this.sil);g.uniform3fv(u.uTn,this.tn);g.cullFace(g.FRONT);for(const a of A)if(!a.noLine)one(this.pr.line,a,1)}
  g.cullFace(g.BACK);g.frontFace(g.CCW);g.disable(g.CULL_FACE);g.bindVertexArray(null)}
 // ---- 空を描く
 skyDraw(q,V,PJ,VP,eye){const g=this.g,k=this.look,s=this.S,u=q.set(this.pr.sky,VP);if(eye)g.uniform3fv(u.uEye,eye);g.uniformMatrix4fv(u.uIV,false,new Float32Array([V[0],V[4],V[8],0,V[1],V[5],V[9],0,V[2],V[6],V[10],0,0,0,0,1]));g.uniform2f(u.uPr,1/PJ[0],1/PJ[5]);g.uniform3fv(u.uSunD,this.sunD);g.uniform3fv(u.uSkM,k.skyM);g.uniform3fv(u.uSnC,k.sc);g.uniform3fv(u.uCa,k.ca);g.uniform3fv(u.uCb,k.cb);g.uniform4f(u.uSk,k.sr,k.sg,k.cl,k.star);g.uniform4f(u.uMg,s.mx,s.ecl,s.ph,s.hole);g.uniform3fv(u.uVx,this.vx);g.uniform3fv(u.uVc,this.vc);g.uniform3fv(u.uVd,this.vd);g.uniform1f(u.uCT,this.ct);g.uniform1f(u.uSeam,this.seam??-PI);g.depthFunc(g.LEQUAL);g.bindVertexArray(this.em);g.drawArrays(g.TRIANGLES,0,3)}
 // ---- 水に映る、さかさまの景色
 reflect(q){const g=this.g,W=this.W,F=this.F,h=this.mirY??.36,e=q.cam.eye,E2=[e[0],2*h-e[1],e[2]],R=[1,0,0,0,0,-1,0,0,0,0,1,0,0,2*h,0,1],Vm=M4.mul(Array.from(q.V),R);
  // 水面より下のものが映りこまないように、手前の切り口を水面に合わせる
  const P=Array.from(q.PJ);{const n=M4.dir(Vm,[0,1,0]),pt=M4.pt(Vm,[0,h+.004,0]),c=[n[0],n[1],n[2],-dot(n,pt)],qx=[(Math.sign(c[0])+P[8])/P[0],(Math.sign(c[1])+P[9])/P[5],-1,(1+P[10])/P[14]],d=c[0]*qx[0]+c[1]*qx[1]+c[2]*qx[2]+c[3]*qx[3],s=2/d;P[2]=c[0]*s;P[6]=c[1]*s;P[10]=c[2]*s+1;P[14]=c[3]*s}
  const VP=new Float32Array(M4.mul(P,Vm)),S0=W.R;g.bindFramebuffer(g.FRAMEBUFFER,F.m.f);g.viewport(0,0,this.w,this.h);g.clearColor(0,0,0,1);g.enable(g.DEPTH_TEST);g.depthMask(true);g.disable(g.BLEND);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,S0.st);g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,W.mt);g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,W.sgT);g.activeTexture(g.TEXTURE5);g.bindTexture(g.TEXTURE_2D,W.gt);
  const f=[-Vm[2],-Vm[6],-Vm[10]],tn=1/q.PJ[5],asp=this.w/this.h,mx=Math.sqrt(1+tn*tn*(1+asp*asp)),k=Math.sqrt(mx*mx-1),see=[];for(const t of W.things){if(t.hide)continue;const d=sub(t.c,E2),z=dot(d,f);if(z<-t.r||z>46)continue;const l=z*k+t.r*mx;if(dot(d,d)-z*z<l*l)see.push([z,t])}see.sort((a,b)=>a[0]-b[0]);
  const al=this.refA??1,eye=u=>g.uniform3fv(u.uEye,E2);g.frontFace(g.CW);if(al>=.999)this.toon(q,VP,E2,1);g.frontFace(g.CW);let u=q.set(W.P.s,VP);eye(u);g.uniform4f(u.uTintM,1,1,1,1);g.uniform1f(u.uSoilW,.2);for(const[,t]of see){if(t.tint)g.uniform4f(u.uTintM,...t.tint,1);q.solid(t,u);if(t.tint)g.uniform4f(u.uTintM,1,1,1,1)}
  u=q.set(W.P.t,VP);eye(u);g.uniform4fv(u.uSel,[0,0,0,0]);g.uniform4f(u.uGrid,0,0,0,0);g.uniform4f(u.uOwn,W.own[0],W.own[1],0,0);g.bindVertexArray(W.ta);g.drawElements(g.TRIANGLES,W.tn,g.UNSIGNED_SHORT,0);
  u=q.set(W.P.c,VP);eye(u);for(const[,t]of see)q.cards(t,u);g.frontFace(g.CCW);
  this.skyDraw(q,Vm,q.PJ,VP,E2);
  // 水に映る姿は、うっすらと、だんだんはっきり
  if(al>.003&&al<.999){g.colorMask(false,false,false,false);this.toon(q,VP,E2,1);g.colorMask(true,true,true,true);g.enable(g.BLEND);g.blendColor(0,0,0,al);g.blendFunc(g.CONSTANT_ALPHA,g.ONE_MINUS_CONSTANT_ALPHA);g.depthFunc(g.LEQUAL);this.toon(q,VP,E2,1);g.disable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA)}}
 // 空にうかぶ、すきとおった巨大な姿
 ghost(q,L,o){const g=this.g,p=this.pr.ph,u=q.set(p,q.VP);g.uniform4fv(u.uPh,o.ph);g.uniform3fv(u.uC1,o.c1);g.uniform3fv(u.uC2,o.c2);g.uniform3fv(u.uC3,o.c3);g.uniform1f(u.uPt,this.T);g.enable(g.CULL_FACE);g.cullFace(g.BACK);g.frontFace(g.CCW);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);const all=()=>{for(const a of L){g.activeTexture(g.TEXTURE11);g.bindTexture(g.TEXTURE_2D,a.atlas);g.uniform1i(u.uAt,11);g.uniform4fv(u.uPg,a.glw?[...a.glw,1]:[1,1,1,0]);this.bind(p,a);this.draw(a)}};g.depthMask(true);g.disable(g.BLEND);g.colorMask(false,false,false,false);all();g.colorMask(true,true,true,true);g.depthMask(false);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);all();g.disable(g.CULL_FACE);g.bindVertexArray(null)}
 target(q){const g=this.g;this.size(q.W,q.H);if(this.mirror)this.reflect(q);g.bindFramebuffer(g.FRAMEBUFFER,this.F.ms.f);g.enable(g.DEPTH_TEST);g.depthMask(true);g.disable(g.BLEND);g.clearColor(0,0,0,1)}
 sky(q){this.skyDraw(q,q.V,q.PJ,q.VP)}
 solid(q){this.q=q;this.toon(q,q.VP);for(const f of this.extra)if(f.solid)f.solid(this,q);const g=this.g;g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.depthMask(true);g.disable(g.BLEND);g.disable(g.CULL_FACE)}
 // ずかんの単位で考えた時のカメラ
 zcam(q){const s=ZS,m=[s,0,0,0,0,s,0,0,0,0,s,0,O[0],O[1],O[2],1];return{vp:M4.mul(Array.from(q.VP),m),cam:{eye:w2z(q.cam.eye),view:q.V}}}
 end(q){const g=this.g,F=this.F,k=this.look,p=this.P;const z=this.zcam(q);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);for(const f of this.extra)if(f.glow){g.enable(g.BLEND);g.depthMask(false);f.glow(this,q)}
  if(this.fx){this.fx.asp=this.w/this.h;this.fx.draw(z.cam,z.vp)}for(const f of this.extra)if(f.last){g.enable(g.BLEND);g.depthMask(false);f.last(this,q)}
  g.disable(g.BLEND);g.depthMask(true);
  g.bindFramebuffer(g.READ_FRAMEBUFFER,F.ms.f);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,F.a.f);g.blitFramebuffer(0,0,this.w,this.h,0,0,this.w,this.h,g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT,g.NEAREST);g.invalidateFramebuffer(g.READ_FRAMEBUFFER,[g.COLOR_ATTACHMENT0,g.DEPTH_ATTACHMENT]);
  g.disable(g.DEPTH_TEST);g.depthMask(false);const go=(d)=>{g.bindFramebuffer(g.FRAMEBUFFER,d?d.f:null);g.viewport(0,0,d?d.w:this.w,d?d.h:this.h)},pr=this.pr;const near=q.cam.near||.06,far=130;let u;
  // にじむ光（こまかい方と、大きい方）
  u=pr.pdn.u;this.full(pr.pdn);go(F.b1);this.use(u.uT,0,F.a.t,10);g.uniform2f(u.uD,1/this.w,1/this.h);g.uniform1f(u.uK,p.bk??.66);this.tri();
  u=pr.pbl.u;this.full(pr.pbl);const bl=(s,d,x,y)=>{go(d);this.use(u.uT,0,s.t,10);g.uniform2f(u.uD,x/s.w,y/s.h);this.tri()};bl(F.b1,F.b2,1,0);bl(F.b2,F.b1,0,1);bl(F.b1,F.c1,2,0);bl(F.c1,F.c2,0,1.3);bl(F.c2,F.c1,1.8,0);bl(F.c1,F.c2,0,1.8);
  // 太陽から差す光の筋
  const sw=add(q.cam.eye,mul(this.rayD||this.sunD,60)),m=q.VP,w_=m[3]*sw[0]+m[7]*sw[1]+m[11]*sw[2]+m[15],sx=(m[0]*sw[0]+m[4]*sw[1]+m[8]*sw[2]+m[12])/w_*.5+.5,sy=(m[1]*sw[0]+m[5]*sw[1]+m[9]*sw[2]+m[13])/w_*.5+.5;let ra=k.ray*(p.ray??1);if(w_<=0||ra<.01)ra=0;else ra*=sm(1-(Math.max(Math.abs(sx-.5),Math.abs(sy-.5))-.5)/.7);
  if(ra>0){u=pr.prm.u;this.full(pr.prm);go(F.r1);this.use(u.uT,0,F.a.t,10);this.use(u.uZ,0,F.a.d,12);g.uniform2f(u.uNF,near,far);g.uniform3f(u.uS,sx,sy,1);g.uniform1f(u.uAs,this.w/this.h);this.tri();u=pr.pry.u;this.full(pr.pry);go(F.r2);this.use(u.uT,0,F.r1.t,10);g.uniform3f(u.uS,sx,sy,.85);this.tri();u=pr.pbl.u;this.full(pr.pbl);bl(F.r2,F.r1,1,0);bl(F.r1,F.r2,0,1)}
  // ピント
  if(p.fk>0){u=pr.pdf.u;this.full(pr.pdf);go(F.d1);this.use(u.uT,0,F.a.t,10);this.use(u.uZ,0,F.a.d,12);g.uniform2f(u.uNF,near,far);const R=Math.max(3,F.d1.h*.0165);g.uniform3f(u.uF,p.fz,p.fk,R);g.uniform2f(u.uPx,1/F.d1.w,1/F.d1.h);this.tri();u=pr.pd2.u;this.full(pr.pd2);go(F.d2);this.use(u.uT,0,F.d1.t,10);g.uniform2f(u.uPx,1/F.d1.w,1/F.d1.h);this.tri()}
  // 仕上げ
  u=pr.pfn.u;this.full(pr.pfn);go(null);this.use(u.uT,0,F.a.t,10);this.use(u.uDT,0,F.d2.t,11);this.use(u.uB1,0,F.b1.t,12);this.use(u.uB2,0,F.c2.t,13);this.use(u.uR,0,F.r2.t,14);this.use(u.uZ,0,F.a.d,15);g.uniform2f(u.uNF,near,far);g.uniform1f(u.uDof,p.fk>0?1:0);g.uniform4f(u.uBl,k.bloom[0]*(p.bl??1),k.bloom[1]*(p.bl??1),0,0);const rc=mix3n(k.sc,[1,1,1],.25),rm=Math.max(...rc);g.uniform4f(u.uRay,rc[0]/rm,rc[1]/rm,rc[2]/rm,ra);g.uniform4f(u.uGA,k.sat*(p.sat??1),k.con,k.br,0);g.uniform4f(u.uGB,p.white,p.bar,0,0);g.uniform3fv(u.uLift,k.lift);g.uniform3fv(u.uGain,k.gain);g.uniform4f(u.uV,k.vig,...k.vc);g.uniform4fv(u.uRd,p.rad);g.uniform4fv(u.uFade,p.fade);g.uniform1f(u.uInkA,p.ink);g.uniform1f(u.uAs,this.w/this.h);g.uniform1f(u.uTm,(this.T*7)%13);g.uniform1f(u.uCA,p.ca);g.uniform1f(u.uCrt,p.crt);g.uniform2f(u.uPx,1/this.w,1/this.h);this.tri();
  if(this.over.length){g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);for(const f of this.over)f(this,q);g.disable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA)}
  g.enable(g.DEPTH_TEST);g.depthMask(true);g.activeTexture(g.TEXTURE1);g.bindVertexArray(null)}
 free(){this.unsize();this.g.deleteVertexArray(this.em)}
}
const mix3n=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
// ---------- 小道具：水、魔法の輪、光の玉、燃えるバラ、布、花火 ----------
const HS=`float h1(float n){return fract(sin(n*127.1)*43758.5453);}
`;
// ---- 噴水の水面。さかさまの景色が映り、波紋がひろがる
const WAV=GLSL_COMMON+`layout(location=0) in vec3 aP;layout(location=1) in vec2 aU;uniform mat4 uVP;out vec3 vP;out vec2 vU;void main(){vP=aP;vU=aU;gl_Position=uVP*vec4(aP,1.);}`;
const WAF=()=>GLSL_COMMON+LIGHT+`uniform mat4 uSMs;`+W_LAMP+`in vec3 vP;in vec2 vU;out vec4 o;uniform sampler2D uRf;uniform vec4 uRs,uRp[6];uniform float uWt,uMi,uRw,uBr;uniform vec3 uGw;uniform vec4 uPo;
void main(){vec2 p=vP.xz-vec2(0.,21.);vec3 rd=normalize(vP-uEye);float ds=length(vP-uEye),ca=uRs.w;vec2 g=(vec2(ns(p*7.+uWt*.8),ns(p*7.+31.-uWt*.7))-.5)*.16*ca+(vec2(ns(p*19.-uWt*1.3),ns(p*19.+11.+uWt*1.2))-.5)*.10*ca*smoothstep(5.,1.,ds);float cr=0.;
 for(int i=0;i<6;i++){if(uRp[i].w<=0.)continue;vec2 d=p-uRp[i].xy;float r=length(d),t=uRp[i].z,w=r-t*.62;float e=exp(-w*w*38.)*exp(-t*.95)*uRp[i].w*smoothstep(0.,.10,r);g+=d/(r+.001)*cos(w*30.)*e*.55;cr+=max(0.,sin(w*30.))*e;}
 float R=vU.y;float fr=smoothstep(.05,.0,abs(R-.99))*uRs.z*mix(.12,1.,smoothstep(.45,1.,ca));g+=normalize(p+1e-4)*sin(R*70.-uWt*16.)*.10*uRs.z*exp(-abs(R-.99)*7.);
 vec3 N=normalize(vec3(-g.x,1.,-g.y));float F=.04+.96*pow(1.-max(-dot(rd,N),0.),4.);vec2 uv=gl_FragCoord.xy/uRs.xy;uv+=(N.xz-vec2(0.))*vec2(.075,.15)*mix(1.,.35,smoothstep(2.,9.,ds));vec3 rr=reflect(rd,N);rr.y=abs(rr.y);vec3 ev=tone(env(rr)*.9),rf=uMi>.001?mix(ev,texture(uRf,clamp(uv,.002,.998)).rgb,uMi):ev;
 if(uMi>.99&&uBr>.0005){vec3 s=rf;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));for(int i=0;i<14;i++){float a=float(i)*2.4+j*6.2832,q=sqrt((float(i)+.5+j*.5)/14.);s+=texture(uRf,clamp(uv+vec2(cos(a),sin(a)*.8)*q*uBr*vec2(uRs.y/uRs.x,1.),.002,.998)).rgb;}rf=s/15.;}
 float a=fbm(p*2.6+uWt*.10);vec3 bd=mix(vec3(.030,.115,.15),vec3(.10,.30,.34),smoothstep(.3,.9,a))*(uSunC*.26+uAmbT*.62)+uGw*.35;vec3 c=mix(tone(bd),rf,clamp(F*1.02+uRw,0.,1.));
 vec3 h=normalize(uSun-rd);float sp=pow(max(dot(N,h),0.),190.);c+=tone(uSunC*.8)*sp*.9;c+=vec3(1.,.97,.92)*(cr*.16+fr*(.20+.40*ns(vec2(atan(p.x,p.y)*22.,uWt*9.)))+smoothstep(.93,.995,vU.x)*.20*ns(p*30.+uWt));c+=tone(uGw)*(.12+.5*pow(F,1.5));if(uPo.w>.001){float d=length((p-uPo.xy)*vec2(1.,.8));float h=exp(-d*d/(uPo.z*uPo.z));c+=vec3(1.,.78,.52)*h*uPo.w*(.75+.5*ns(p*9.+uWt*.6));}o=vec4(c,1.);}`;
// ---- 流れ落ちる水。時計 uWt を止めれば止まり、もどせば逆に流れる
const CUV=GLSL_COMMON+`layout(location=0) in vec3 aP;uniform mat4 uVP;uniform float uWt,uUp;uniform vec4 uTr[2];out vec2 vU;out float vK;out vec3 vP;
void main(){int k=int(aP.z+.5);vec4 T=uTr[k*0];vec2 A=k==0?vec2(.452,1.352):vec2(.822,.872),B=k==0?vec2(.560,.868):vec2(.985,.362);float a=aP.x,v=aP.y;float r=mix(A.x,B.x,pow(v,.62)),y=A.y+.020*sin(3.14159*min(v*4.,1.))-(A.y-B.y)*v*v;r+=.012*sin(a*7.+uWt*2.+v*5.)*v+uUp*.10*v;vec3 p=vec3(sin(a)*r,y,cos(a)*r);vU=vec2(a,v);vK=float(k);vP=p+vec3(0.,0.,21.);gl_Position=uVP*vec4(vP,1.);}`;
const CUF=()=>GLSL_COMMON+LIGHT+`in vec2 vU;in float vK;in vec3 vP;out vec4 o;uniform float uWt,uAm;uniform vec3 uGw;void main(){float a=vU.x,v=vU.y;float n=ns(vec2(a*11.+vK*7.,v*1.5-uWt*1.7)),n2=ns(vec2(a*31.+3.,v*3.-uWt*3.1)),n3=ns(vec2(a*70.,v*9.-uWt*6.));float th=mix(.52,.30,uAm)+.10*v;float s=smoothstep(th,th+.22,n*.62+n2*.38);float br=smoothstep(.62,.95,n2*.55+n3*.5);vec3 rd=normalize(vP-uEye);float bk=pow(max(dot(rd,uSun),0.),3.);vec3 c=mix(vec3(.62,.80,.90),vec3(1.),br)*(uAmbT*.62+uSunC*(.24+.55*bk));c=tone(c)+tone(uGw)*(.35+.6*br);float al=s*(.30+.55*br)*smoothstep(0.,.06,v)*mix(1.,.55,v)*uAm;al=min(al*1.15,.95);o=vec4(c*al,al*.92);if(al<.01)discard;}`;
const DRV=GLSL_COMMON+HS+`uniform mat4 uVP;uniform vec3 uEye,uX,uY;uniform float uWt,uAm,uDz,uUp;out vec2 vQ;out float vA,vR;
void main(){float id=float(gl_InstanceID);vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;float r=h1(id),r2=h1(id+.37),r3=h1(id+.71),k=floor(r3*3.);float T=k<1.?.82:k<2.?.52:.50;float u=fract(uWt*.9/T*.62+r2+id*.013);float t=u*T;vec3 p,v;float an=r*6.2832+floor(uWt*.9/T*.62+r2)*2.4;vec2 d=vec2(sin(an),cos(an));
 if(k<1.){float s=.16+.30*r2,up=1.55+.9*h1(id+5.);p=vec3(d.x*s*t,1.56+up*t-3.6*t*t,d.y*s*t);v=vec3(d.x*s,up-7.2*t,d.y*s);if(p.y<.40)p.y=-9.;}
 else{float R=k<2.?.56:.985,y0=k<2.?.87:.365,s=.10+.30*r2,up=.7+.6*h1(id+5.);p=vec3(d.x*(R+s*t),y0+up*t-3.4*t*t,d.y*(R+s*t));v=vec3(d.x*s,up-6.8*t,d.y*s);if(p.y<y0-.04)p.y=-9.;}
 p.y+=uUp*(.35+r)*(.6+.4*sin(id));p+=vec3(0.,0.,21.);float z=uDz*(.5+.8*h1(id+9.))*clamp(distance(p,uEye)*.8+.15,.35,1.6);vec3 vv=normalize(v+1e-4),sd=normalize(cross(vv,p-uEye));vec3 w=p+sd*q.x*z+vv*q.y*z*(1.+min(length(v)*.55,1.6)*(1.-uUp));vQ=q;vR=r;vA=step(id/300.,uAm)*smoothstep(0.,.06,u)*smoothstep(1.,.86,u);gl_Position=uVP*vec4(w,1.);if(p.y<-1.)gl_Position=vec4(2.,2.,2.,1.);}`;
const DRF=GLSL_COMMON+`in vec2 vQ;in float vA,vR;out vec4 o;uniform vec3 uCl,uGw;void main(){float d=length(vQ*vec2(1.,1.));float a=smoothstep(1.,.55,d)*vA;vec3 c=mix(uCl*.72,uCl,smoothstep(-.6,.5,vQ.y+vQ.x*.4));c=mix(c,vec3(1.),smoothstep(.36,.20,length(vQ-vec2(-.22,.30))));c+=uGw;a*=.88;if(a<.01)discard;o=vec4(c*a,a);}`;
// ---- 花の魔法陣。7つの仮面にちなんで、7つの角をもつ
const MCV=H3+`layout(location=0) in vec3 iP;layout(location=1) in vec3 iX;layout(location=2) in vec3 iY;layout(location=3) in vec4 iC;layout(location=4) in vec4 iD;layout(location=5) in vec4 iT;uniform mat4 uVP;out vec2 q;flat out vec4 vC,vD,vT;void main(){q=(vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.)*1.12;vC=iC;vD=iD;vT=iT;gl_Position=uVP*vec4(iP+iX*q.x+iY*q.y,1.);}`;
const MCF=H3+HS+`in vec2 q;flat in vec4 vC,vD,vT;out vec4 o;
float seg(vec2 p,vec2 a,vec2 b){vec2 u=p-a,v=b-a;return length(u-v*clamp(dot(u,v)/dot(v,v),0.,1.));}
void main(){float r=length(q),an=atan(q.x,q.y),pr=vT.y,sd=vT.z,ty=vD.a;float w=max(fwidth(r)*1.1,.0016);if(r>1.1)discard;
 #define L(D,W) smoothstep((W)+w,(W)-w*.3,abs(D))
 #define G(D,W) exp(-abs(D)*W)
 float sw=smoothstep(0.,.02,pr*1.04-fract(an/6.28318+.5+sd*.1));float a1=an+vT.x*.30,a2=an-vT.x*.46;float I=0.,g=0.;
 I+=(L(r-.985,.007)+L(r-.935,.003))*sw;g+=(G(r-.985,26.)*.8+G(r-.935,60.)*.3)*sw;
 {float n=ty<.5?84.:56.,u=fract(a1/6.28318*n);float tk=step(.940,r)*step(r,.978)*smoothstep(.30,.22,abs(u-.5))*.7;I+=tk*sw;}
 {// 文字の帯
  float n=ty<.5?42.:28.;float u=a1/6.28318*n,id=floor(u),f=fract(u);vec2 c=vec2(f,(r-.835)/.085);if(c.y>0.&&c.y<1.){vec2 z=c*vec2(3.,4.);vec2 iz=floor(z),fz=fract(z);float h=h1(id*7.+iz.x*3.1+iz.y*11.7+sd);float s=0.;if(iz.x<2.5&&f>.10&&f<.90){s=h>.62?smoothstep(.20,.08,abs(fz.x-.5)):h>.34?smoothstep(.20,.08,abs(fz.y-.5)):0.;}I+=s*.62*smoothstep(.15,.5,pr);}I+=(L(r-.925,.002)+L(r-.830,.004))*smoothstep(.1,.45,pr);g+=G(r-.83,40.)*.35*pr;}
 float k3=smoothstep(.25,.75,pr);if(ty>2.5){// ねらいの輪：まん中は空けておく
  float cx=min(abs(q.x),abs(q.y));I+=L(cx,.004)*step(.34,r)*step(r,.80)*k3;I+=L(r-.62,.005)*step(.5,fract(a2/6.28318*8.))*k3+L(r-.34,.004)*k3;g+=G(r-.62,40.)*.25*k3;float f=vT.w;vec3 z=mix(vD.rgb,vC.rgb,clamp(I+r*.3,0.,1.))*(I+g*.45+f*.2)+vec3(1.,.9,.85)*I*.25;z*=vC.a*smoothstep(1.09,1.,r);o=vec4(z,clamp(I*.3,0.,1.)*vC.a);if(z.r+z.g<.004)discard;return;}
 if(ty>3.5){// 地面のひび割れ：赤く光る
  vec2 v=q*5.2+vec2(sd*3.1,sd*1.7);vec2 i0=floor(v),f0=fract(v);float a0=9.,b0=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g0=vec2(x,y),qq=fract(sin(vec2(dot(i0+g0,vec2(127.1,311.7)),dot(i0+g0,vec2(269.5,183.3))))*43758.5453);float d0=length(g0+qq*.86+.07-f0);if(d0<a0){b0=a0;a0=d0;}else b0=min(b0,d0);}float e0=b0-a0,ed=pr*(.62+.38*h1(floor(an*7.)+sd))-r;float on=smoothstep(0.,.12,ed);float ln=smoothstep(.085,.015,e0*(1.+r*.9))*on,gl2=exp(-e0*9.)*on;float hot=smoothstep(1.,.1,r)*(.7+.3*sin(vT.x*5.+r*9.));vec3 z=mix(vD.rgb,vC.rgb,ln)*(ln*1.5+gl2*.55)*hot+vec3(1.,.9,.7)*ln*hot*hot*.8;z*=vC.a;o=vec4(z,clamp(ln*.7+gl2*.15,0.,1.)*vC.a);if(z.r<.006)discard;return;}
 {// 七芒星と、7つの小さな輪
  float R=.80*k3,m=9.,m2=9.;for(int i=0;i<7;i++){float t=float(i)*.8975979+vT.x*.22;vec2 A=vec2(sin(t),cos(t))*R,B=vec2(sin(t+2.6927937),cos(t+2.6927937))*R;m=min(m,seg(q,A,B));m2=min(m2,length(q-A));}
  if(ty<1.5){I+=L(m,.0035)*k3*step(.075,m2);g+=G(m,55.)*.30*k3;I=mix(I,0.,smoothstep(.082,.074,m2)*k3);I+=(L(m2-.076,.005)+L(m2-.052,.002)+smoothstep(.030,.022,m2))*k3;g+=G(m2-.076,34.)*.5*k3;}
  else{float t=an+vT.x*.22,s=6.28318/7.;float x=abs(fract(t/s+.5)-.5)*s;float pt=.80*pow(max(cos(x*3.5),0.),.42);I+=L(r-pt*k3,.006)*.9+L(r-pt*k3*.86,.002)*.6;g+=G(r-pt*k3,22.)*.5*k3;}}
 {// 花びらの輪
  float p1=.60*pow(abs(cos(a2*3.5)),.50)*k3,p2=.60*pow(abs(cos(a2*3.5+1.5708)),.50)*k3;I+=(L(r-p1,.0045)+L(r-p1*.80,.002)*.7)*step(.05,r);I+=L(r-p2*.80,.003)*.7*step(.05,r);g+=(G(r-p1,24.)*.5+G(r-p2*.8,30.)*.25)*k3;float fl=smoothstep(p1,p1*.2,r)*k3;g+=fl*.16;}
 I+=(L(r-.225,.004)+L(r-.205,.0015))*k3;{float t=a1,pt=.17*(.62+.38*abs(cos(t*3.5)));I+=(L(r-pt*k3,.004)+smoothstep(.05,.035,r))*k3;g+=G(r,9.)*.9*k3;}
 float fl=vT.w;vec3 c=mix(vD.rgb,vC.rgb,clamp(I*.9+r*.35,0.,1.));vec3 e=c*(I*.92+g*.34+fl*(.22+.5*smoothstep(1.,.0,r)))+vec3(1.,.97,.92)*I*(.26+fl*.5);e*=vC.a*smoothstep(1.09,1.0,r);o=vec4(e,clamp(I*.28,0.,1.)*vC.a);if(e.r+e.g+e.b<.004)discard;}`;
// ---- 光の帯
const BMV=H3+`layout(location=0) in vec3 iA;layout(location=1) in vec3 iB;layout(location=2) in vec4 iC;layout(location=3) in vec4 iT;uniform mat4 uVP;uniform vec3 uEye;out vec2 q;out float vL;flat out vec4 vC,vT;void main(){q=vec2(float(gl_VertexID&1)*2.-1.,float(gl_VertexID>>1));vec3 d=iB-iA,s=normalize(cross(d,iA-uEye));float w=mix(iT.x,iT.y,q.y);vec3 p=mix(iA,iB,q.y)+s*q.x*w;vC=iC;vT=iT;vL=length(d);gl_Position=uVP*vec4(p,1.);}`;
const BMF=GLSL_COMMON+HS+`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}in vec2 q;in float vL;flat in vec4 vC,vT;out vec4 o;
void main(){float x=abs(q.x),y=q.y*vL,t=vT.z;float n=ns(vec2(q.x*2.4+vT.w,y*1.3-t*7.)),n2=ns(vec2(q.x*5.+3.,y*3.1-t*15.));float ed=1.-smoothstep(.34+.40*n,.62+.38*n,x);float core=smoothstep(.34,.06,x+.10*(n2-.5));float a=smoothstep(0.,.03,q.y)*smoothstep(1.,.96,q.y);vec3 c=vC.rgb*(ed*.62+exp(-x*3.2)*.45)+vec3(1.,.96,.93)*core*.95;o=vec4(c*a*vC.a,core*.55*a*vC.a);}`;
// ---- 光の玉（花の太陽）
const OBV=H3+`uniform mat4 uVP;uniform vec3 uC,uX,uY;uniform float uR;out vec2 q;void main(){q=(vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.)*2.6;gl_Position=uVP*vec4(uC+(uX*q.x+uY*q.y)*uR,1.);}`;
const OBF=GLSL_COMMON+HS+`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}
in vec2 q;out vec4 o;uniform vec3 uC1,uC2,uC3;uniform float uT,uA;uniform vec3 uL;
void main(){float r=length(q),an=atan(q.x,q.y);vec3 c=vec3(0.);float a=0.;
 if(r<1.){float z=sqrt(1.-r*r);vec3 n=vec3(q,z);float c1=cos(uT*.7),s1=sin(uT*.7);n.xz=mat2(c1,-s1,s1,c1)*n.xz;float s=fb(n.xy*2.6+vec2(uT*.35,fb(n.zy*3.+uT*.5)*2.2)),s2=fb(n.zx*4.2-uT*.6+s*2.);
  // 花びらのうずが、表面をめぐる
  float sw=an+3.2*log(r+.12)-uT*1.6;float pt=pow(abs(cos(sw*3.5)),.7);float f=smoothstep(.36,.80,s*.75+s2*.40+pt*.16);c=mix(uC2,uC1,f);c=mix(c,vec3(1.,.985,.95),smoothstep(.72,1.02,s*.6+s2*.62+(1.-r)*.55));c=mix(c,uC3,smoothstep(.62,.20,s2+.35*(1.-r))*.75);c+=uC1*pow(1.-z,2.4)*1.1;c+=vec3(1.)*pow(r,14.)*.7;a=1.;}
 float g=exp(-max(r-1.,0.)*3.1);float ray=.55+.6*ns(vec2(an*4.,uT*.7))*ns(vec2(an*11.+4.,-uT*1.1));vec3 gl=(uC1*.95*g*ray+uC2*.65*exp(-max(r-1.,0.)*1.5)*.8)*smoothstep(2.58,1.7,r);gl+=vec3(1.)*exp(-abs(r-1.)*26.)*.75;
 // 輪
 for(int i=0;i<2;i++){float tl=i==0?.36:-.55;vec2 p=mat2(cos(tl),-sin(tl),sin(tl),cos(tl))*q;p.y*=i==0?4.6:3.7;float l=length(p),R=i==0?1.55:1.95;float fr=step(1.,r)+step(0.,-p.y);float k=smoothstep(.055,.0,abs(l-R))*(.55+.45*sin(atan(p.x,p.y)*(i==0?24.:36.)+uT*(i==0?5.:-4.)))*min(fr,1.);gl+=mix(uC1,vec3(1.),.55)*k*1.1;}
 vec3 e=c*a+gl*(1.-a);o=vec4(e*uA,a*uA);if(e.r+e.g+e.b<.005)discard;}`;
// ---- 燃えるバラ（噴水の水が変わったもの）
const RSV=H3+`layout(location=0) in vec3 aP;uniform mat4 uVP;uniform vec3 uC;uniform float uT,uOp,uR;out vec3 vU;out vec3 vP,vN;
vec3 sh(float i,float u,float v){float N=38.,t=i/N,a=i*2.39996+.25*uT*(1.-t);float op=uOp*smoothstep(t*.55,t*.55+.45,uOp*1.02);float L=(.42+.84*t),W=(.44+.70*t);float bend=mix(.04,.10+.74*t*t+.10*t,op);float r0=.05+.17*t;float s=v*L;float th=bend*(.55*v+.80*v*v*v);float y=s*cos(th*.80)*1.02,r=r0+s*sin(th*.92+.10*t)*.95+.10*t*op*sin(3.14159*v);float hw=W*(.38+.62*sin(3.14159*pow(v*.92+.04,.72)))*.80;float cu=u*hw/(r+.24);float rf=.055*t*v*v*sin(u*7.+i*2.+uT*2.6)+.030*v*sin(u*13.-uT*3.7+i);r+=-.10*(1.-u*u)*v*(1.-op*.5)+.16*u*u*v*v*op+rf;y+=-.16*u*u*v+rf*.8+.09*(1.-t);return vec3(sin(a+cu)*r,y,cos(a+cu)*r);}
void main(){float i=aP.z;vec3 p=sh(i,aP.x,aP.y),px=sh(i,aP.x+.04,aP.y),py=sh(i,aP.x,aP.y+.04);vN=normalize(cross(px-p,py-p));vU=vec3(aP.xy,i);vP=uC+p*uR;gl_Position=uVP*vec4(vP,1.);}`;
const RSF=GLSL_COMMON+HS+`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
in vec3 vU,vP,vN;out vec4 o;uniform vec3 uEye;uniform float uT,uA,uFi;void main(){float u=vU.x,v=vU.y,i=vU.z;vec3 V=normalize(uEye-vP),N=normalize(vN);float nv=abs(dot(N,V));float n=ns(vec2(u*3.+i*7.,v*3.2-uT*2.6))*.6+ns(vec2(u*8.+i*3.,v*7.-uT*5.2))*.4;float edge=max(abs(u),v);float bn=smoothstep(1.02,.80,edge+(n-.5)*.42)*uA;if(bn<.30)discard;
 vec3 wa=mix(vec3(.10,.34,.48),vec3(.72,.92,1.),pow(v,1.4));vec3 hot=vec3(1.,.93,.66),mid=vec3(1.,.36,.16),dk=vec3(.62,.03,.18);float q=n*.55+v*.55;vec3 fi=mix(dk*.55,dk,smoothstep(.18,.34,q));fi=mix(fi,mid*vec3(.92,.62,.80),smoothstep(.46,.52,q));fi=mix(fi,mid,smoothstep(.62,.66,q));fi=mix(fi,hot,smoothstep(.60,.34,bn)*.95+smoothstep(.86,.92,q)*.6);fi+=vec3(.60,.10,.16)*pow(1.-nv,2.6)*.6;fi*=mix(.45,1.,smoothstep(.0,.55,v+.25*(1.-i/38.)));vec3 c=mix(wa+vec3(.5)*pow(1.-nv,3.),fi,uFi);o=vec4(c,1.);}`;
// ---- 小さなもの（花びら、しずく、花、タオル）。影と輪郭のある塗り
const OJV=l=>H3+(l?'#define LINE\n':'')+`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aC;layout(location=3) in vec2 aU;uniform mat4 uVP,uM;uniform vec3 uEye;uniform float uLine;out vec3 vP,vN;out vec4 vC;out vec2 vU;void main(){vec4 p=uM*vec4(aP,1.);vec3 n=normalize(mat3(uM)*aN);vC=aC;vU=aU;
#ifdef LINE
 float d=distance(uEye,p.xyz);p.xyz+=n*uLine*clamp(d*.5+.5,.5,3.);
#endif
 vP=p.xyz;vN=n;gl_Position=uVP*p;}`;
const OJF=()=>GLSL_COMMON+LIGHT+`uniform mat4 uSMs;in vec3 vP,vN;in vec4 vC;in vec2 vU;out vec4 o;uniform vec3 uWL,uKey;uniform vec4 uKd,uSil;uniform vec3 uTn;
float fl(vec2 p){float r=length(p),a=atan(p.x,p.y);return r-.30*(.62+.38*abs(cos(a*2.5)));}
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);bool bf=!gl_FrontFacing;if(bf)N=-N;vec3 b=vC.rgb;float e=0.;
 if(uKd.x>.5){// タオル：織りもののでこぼこ、桃色の帯、小さな花
  vec2 u=vU;b=vec3(.992,.985,.965);float bd=min(min(u.x,1.-u.x)*.62,min(u.y,1.-u.y));float st=step(.045,abs(u.y-.5)-.36)*step(abs(u.y-.5)-.36,.085);b=mix(b,vec3(.98,.66,.72),st);st=step(.100,abs(u.y-.5)-.36)*step(abs(u.y-.5)-.36,.112);b=mix(b,vec3(.60,.80,.62),st);
  vec2 g=vec2(u.x*5.,u.y*8.);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g)-.5;float d=fl(f*1.25);float m=step(abs(u.y-.5),.34);b=mix(b,vec3(.99,.74,.78),smoothstep(.02,-.02,d)*m*.9);b=mix(b,vec3(1.,.86,.46),smoothstep(.075,.055,length(f))*m);
  float px=length(fwidth(vU));float te=ns(vU*vec2(260.,400.))*.5+ns(vU*vec2(120.,190.))*.5;b*=mix(1.,.86+.24*te,smoothstep(.010,.002,px));N=normalize(N+(vec3(ns(vU*vec2(150.,220.)),ns(vU*vec2(150.,220.)+9.),0.)-.5)*.35*smoothstep(.008,.002,px));e=smoothstep(.014,.006,bd);b=mix(b,vec3(.90,.84,.82),e);}
 vec4 q=uSMs*vec4(vP+N*.01,1.);float sh=mix(1.,smoothstep(.12,.88,shad(q)),uKd.z);float k=dot(N,uKey)*.5+.5,lit=smoothstep(.44,.56,k)*sh;vec3 c=b*mix(mix(vec3(.80,.74,.86),vec3(1.),vC.a*0.),vec3(1.03,1.01,1.),lit);float tr=smoothstep(-.2,.9,dot(V,-uKey))*uKd.y;c+=b*vec3(1.,.62,.44)*tr*.55;float nv=max(dot(N,V),0.);c=mix(c,vec3(1.),pow(1.-nv,3.)*.30);vec3 H=normalize(uKey+V);c+=vec3(1.)*smoothstep(.62,.72,pow(max(dot(N,H),0.),24.))*uKd.w;if(uKd.x>.5)c=mix(c,c*vec3(.56,.44,.46),smoothstep(.20,.07,nv));c*=uWL;c=mix(c,uSil.rgb,uSil.a);o=vec4(c*uTn,1.);}`;
const OJL=H3+`in vec4 vC;in vec3 vP,vN;in vec2 vU;out vec4 o;uniform vec3 uWL;uniform vec4 uSil;void main(){o=vec4(mix(vC.rgb*vC.rgb*.42*uWL+vec3(.06,.03,.05),uSil.rgb*.8,uSil.a),1.);}`;
// ---- 花火：玉、花、輪、ハート、しだれ、星、いろどり。1つの火の粉に、尾が12個ずつ
const FWV=H3+HS+`uniform mat4 uVP;uniform vec3 uX,uY;uniform vec4 uP,uK;uniform vec3 uCa,uCb;uniform float uPx;out vec2 vQ;out vec3 vC;out float vA;
vec3 hue(float h){return clamp(abs(fract(h+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);}
void main(){int k=gl_InstanceID/12,j=gl_InstanceID%12;float id=float(k),kd=uK.y,sd=uK.z,fj=float(j);bool wl=kd>3.5&&kd<4.5;float t=uK.x-fj*(wl?.075:.030);vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;vQ=q;float a=h1(id+sd)*6.28318,z=h1(id*1.7+sd+.3),y=h1(id*2.3+sd+.9),R=1.;vec3 d,Z=cross(uX,uY),ca=uCa,cb=uCb;
 if(kd<.5||wl||kd>5.5){float u=z*2.-1.;d=(uX*sin(a)+uY*cos(a))*sqrt(1.-u*u)+Z*u;R=kd>5.5?.55+.45*y:y>.34?.94+.06*y:.52+.06*y;if(kd<.5&&y<=.34)ca=cb;if(kd>5.5){ca=mix(hue(h1(id+3.1)),vec3(1.),.18);}if(wl)R=.80+.20*y;}
 else if(kd<1.5){// 花：6枚の花びらと、黄色いしべ
  if(y<.13){d=(uX*sin(a)+uY*cos(a));R=.20*sqrt(z);ca=vec3(1.,.72,.10);}else{float pt=pow(abs(cos(a*3.)),.62);R=(.30+.70*pt)*mix(y>.60?.97:.35,1.,sqrt(z));d=uX*sin(a)+uY*cos(a);ca=mix(uCb,uCa,smoothstep(.35,.95,R));}d+=Z*(h1(id+7.)-.5)*.16;}
 else if(kd<2.5){if(y<.36){float u=z*2.-1.;d=(uX*sin(a)+uY*cos(a))*sqrt(1.-u*u)+Z*u;R=.44;ca=cb;}else{d=uX*sin(a)+(uY*.42+Z*.90)*cos(a);R=.98+.03*z;}}
 else if(kd<3.5){float s3=sin(a),x=s3*s3*s3,v=(13.*cos(a)-5.*cos(2.*a)-2.*cos(3.*a)-cos(4.*a))/16.;float m=y<.62?1.:sqrt(z);d=uX*x*m+uY*(v+.08)*m+Z*(h1(id+7.)-.5)*.12;R=1.;}
 else{float s5=6.28318/10.,b=a/s5,i0=floor(b),f0=fract(b);float r0=mod(i0,2.)<.5?1.:.42,r1=mod(i0,2.)<.5?.42:1.;vec2 A=vec2(sin(i0*s5),cos(i0*s5))*r0,B=vec2(sin((i0+1.)*s5),cos((i0+1.)*s5))*r1;vec2 p=mix(A,B,f0)*(y<.66?1.:sqrt(z));d=uX*p.x+uY*p.y+Z*(h1(id+7.)-.5)*.10;}
 float tt=max(t,0.),e=1.-exp(-tt*(wl?1.7:2.9));vec3 p=uP.xyz+d*uP.w*R*e-vec3(0.,1.,0.)*uP.w*(wl?.20:.075)*tt*tt;float life=(wl?2.5:1.45)+.7*h1(id+11.);float f=t<0.?0.:smoothstep(life,life*.42,t);f*=mix(1.,.55+.75*step(.5,fract(tt*9.+id*.37)),smoothstep(.75,1.3,tt)*(wl?.35:1.));vC=mix(vec3(1.,.96,.88),wl?mix(ca,cb,smoothstep(.4,2.,tt)):ca,smoothstep(.02,.26,tt));float tl=1.-fj/12.;vA=f*tl*tl*(j==0?1.25:.80);vec4 c=uVP*vec4(p,1.);float s=uP.w*.0265*(j==0?1.25:.42+.74*tl)*(wl?.72:1.)*mix(1.,.55,smoothstep(.9,2.2,tt));c.xy+=q*s*vec2(uPx,1.)*1.75;gl_Position=t<0.?vec4(2.,2.,2.,1.):c;}`;
const FWF=H3+`in vec2 vQ;in vec3 vC;in float vA;out vec4 o;uniform float uA;void main(){float r=length(vQ);if(r>1.)discard;float a=exp(-r*r*5.5)-.0041;float c=smoothstep(.40,.08,r);o=vec4((vC*a*1.15+mix(vC,vec3(1.),.40)*c*.70)*vA*uA,0.);}`;
// ---- 絵（ふきだし、手がきの文字）を画面に置く
const SPV=H3+`uniform vec4 uB,uR;out vec2 u;void main(){vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));u=vec2(mix(uR.x,uR.z,q.x),mix(uR.w,uR.y,q.y));vec2 p=(q*2.-1.)*uB.zw;gl_Position=vec4(uB.xy+p,0.,1.);}`;
const SPF=H3+`in vec2 u;out vec4 o;uniform sampler2D uT;uniform vec4 uC;void main(){o=texture(uT,u)*uC.a*vec4(uC.rgb,1.);}`;
// ---- 花びらが集まって、題字になる
const LGV=H3+HS+`layout(location=0) in vec4 iT;layout(location=1) in vec4 iC;uniform vec4 uK;uniform vec2 uAs;uniform vec4 uO;uniform float uMd;out vec2 q;out vec3 vC;out float vA;void main(){float id=float(gl_InstanceID);q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;float r=h1(id),r2=h1(id+.37),r3=h1(id+.71);
 if(uMd>.5){// 風にさそわれて、左から順にほどけて舞う
  float T=uK.y-iT.z*.95-r*.35-.10,k=max(T,0.),e=1.-exp(-k*1.15);float a0=r2*6.28318;vec2 w=vec2(.30+.85*r3,.10+.34*(r2-.35))*(k*.28+k*k*.34);w+=vec2(sin(k*(1.4+r)+a0),cos(k*(1.1+.8*r2)+a0*1.7))*(.05+.16*r3)*e*vec2(1.,uAs.x);w.y-=.055*k*k*(1.-r3*1.3);w.x/=max(uAs.x,.75)*.9;vec2 m=iT.xy+w;float z=uK.z*(1.+e*(1.2+3.6*r3*r3));float a=r*6.28+k*(1.4+2.6*r2)*(r3>.5?1.:-1.);float fp=mix(1.,cos(k*(2.2+2.4*r2)+id),e);vec2 p=vec2(q.x*fp,q.y)*z;p=vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));vC=iC.rgb*mix(.80,1.,step(0.,fp));vA=smoothstep(0.,.10,uK.y)*smoothstep(3.1+r,2.1+r,k)*uK.w;gl_Position=vec4(m+p*vec2(1./uAs.x,1.),0.,1.);return;}
 float t=clamp((uK.x-r*.42-iT.z*.30)/.62,0.,1.);float e=t*t*t*(t*(t*6.-15.)+10.);float an=r2*6.28318,R=.12+.95*sqrt(r3);vec2 s=uO.xy+vec2(sin(an),cos(an))*R*uO.zw;s.y-=.05*uK.y;vec2 m=mix(s,iT.xy,e);float sw=sin(e*3.14159);m+=vec2(cos(an+e*5.),sin(an+e*4.))*sw*.17*vec2(1.,uAs.x);float a=uK.y*(1.6+2.*r)+an+e*6.;a=mix(a,r*6.28,smoothstep(.8,1.,e));float z=uK.z*mix(1.5+1.2*r2,.95,e);float fp=mix(cos(uK.y*(2.+3.*r2)+id),1.,smoothstep(.7,1.,e));vec2 p=vec2(q.x*fp,q.y)*z;p=vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));vC=iC.rgb*mix(.78,1.,step(0.,fp));vA=smoothstep(0.,.14,uK.x*1.7-r*.35)*uK.w;gl_Position=vec4(m+p*vec2(1./uAs.x,1.)*1.,0.,1.);}`;
const LGF=H3+`in vec2 q;in vec3 vC;in float vA;out vec4 o;void main(){float y=q.y,hw=.72*pow(max(0.,1.-y*y),.60)*(1.+.20*y);float d=max(abs(q.x)-hw,y-(.94-.30*exp(-abs(q.x)*6.)));float w=fwidth(d);float a=clamp(.5-d/w,0.,1.)*vA;vec3 c=vC*(q.x>.05?.90:1.05);c=mix(c,vec3(1.),.35*smoothstep(-.2,-.8,y));o=vec4(c*a,a);if(a<.01)discard;}`;

// ---- 部品の形を作る
class Props{
 constructor(g,P){this.g=g;this.P=P;this.V={};
  // 水面3枚
  {const v=[],n=56;for(const[y,r]of[[.360,1.32],[.865,.74],[1.345,.38]])for(let i=0;i<n;i++){const a=i*TAU/n,b=(i+1)*TAU/n;v.push(0,y,21,0,0,S(a)*r,y,21+C(a)*r,.999,r,S(b)*r,y,21+C(b)*r,.999,r)}this.V.wa=this.va([[0,3],[1,2]],v)}
  // 水の幕
  {const v=[],n=84,m=10;for(const k of[0,1])for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*TAU/n,b=(i+1)*TAU/n,c=j/m,d=(j+1)/m;for(const[x,y]of[[a,c],[b,c],[b,d],[a,c],[b,d],[a,d]])v.push(x,y,k)}this.V.cu=this.va([[0,3]],v)}
  // バラの花びら
  {const v=[],n=9,m=10;for(let k=0;k<38;k++)for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i/n*2-1,b=(i+1)/n*2-1,c=j/m,d=(j+1)/m;for(const[x,y]of[[a,c],[b,c],[b,d],[a,c],[b,d],[a,d]])v.push(x,y,k)}this.V.ro=this.va([[0,3]],v)}
  this.em=g.createVertexArray();this.I={mc:this.inst([3,3,3,4,4,4],44),bm:this.inst([3,3,4,4],110)};this.obj={};this.make()}
 va(L,v){const g=this.g,a=g.createVertexArray();g.bindVertexArray(a);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(v),g.STATIC_DRAW);const st=L.reduce((s,x)=>s+x[1],0);let o=0;for(const[l,n]of L){g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,st*4,o*4);o+=n}g.bindVertexArray(null);return{a,b,n:v.length/st}}
 inst(L,max){const g=this.g,a=g.createVertexArray();g.bindVertexArray(a);const b=g.createBuffer(),st=L.reduce((s,x)=>s+x,0);g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,max*st*4,g.DYNAMIC_DRAW);let o=0;L.forEach((n,l)=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,st*4,o*4);g.vertexAttribDivisor(l,1);o+=n});g.bindVertexArray(null);return{a,b,st,max,f:new Float32Array(max*st)}}
 // 小さなものの形：[場所, 向き, 色, 模様の場所]
 mesh(name,V,dyn){const g=this.g,a=g.createVertexArray();g.bindVertexArray(a);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,V,dyn?g.DYNAMIC_DRAW:g.STATIC_DRAW);let o=0;[3,3,4,2].forEach((n,l)=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,48,o);o+=n*4});g.bindVertexArray(null);return this.obj[name]={a,b,n:V.length/12,V}}
 grid(f,nu,nv,wrap){const P=[],Nn=[],T=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=i/nu,v=j/nv,q=f(u,v),e=.004,a=f(Math.min(1,u+e),v),b=f(Math.max(0,u-e),v),c=f(u,Math.min(1,v+e)),d=f(u,Math.max(0,v-e));P.push(q);let n=cross(sub(a.p,b.p),sub(c.p,d.p));Nn.push(len(n)>1e-9?nrm(n):q.n||[0,1,0])}const o=[],w=nv+1,push=k=>{const q=P[k];o.push(...q.p,...Nn[k],...(q.c||[1,1,1]),1,...(q.u||[0,0]))};for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const k=i*w+j;for(const x of[k,k+w,k+w+1,k,k+w+1,k+1])push(x)}return o}
 make(){// 主役の花びら：先が少しわれて、ゆるく反っている
  const pk=(u,v)=>{const y=v,hw=.62*Math.pow(Math.max(0,S(PI*Math.pow(y*.96+.03,.72))),.62)*(1+.18*y);const x=(u*2-1)*hw,no=.10*Math.exp(-Math.pow((u*2-1)*4,2))*ss(.75,1,y),cu=.55*x*x+.34*y*y-.10*S(y*PI),c=lerp3(lerp3([1,.985,.98],[1,.70,.78],Math.pow(1-y,1.3)),[.98,.80,.86],Math.pow(Math.abs(u*2-1),2)*.5);return{p:[x*.92,(y-.45)*(1-no)*1.25,cu*.62],c}};this.mesh('petal',new Float32Array(this.grid(pk,14,18)));
  // しずく：白くて、ぽってり
  const dr=(u,v)=>{const a=u*TAU,t=v*PI,y=-C(t),k=y>0?Math.pow(1-y,.62)*1.06:Math.sqrt(1-y*y),r=.56*k;return{p:[S(a)*r,y>0?y*1.25:y*.56,C(a)*r],c:lerp3([.95,.95,.93],[.56,.66,.52],.92*ss(.46,.16,Math.hypot(S(a)*r-.17,(y>0?y*1.25:y*.56)-.30,C(a)*r-.22)+.05*S(a*5+y*9)))}};this.mesh('drop',new Float32Array(this.grid(dr,22,18)));
  // 一輪のクチナシ（ガーデニア）：重なりあう白い花びら、つやのある葉、緑のくき。花の中心が原点、上が +y
  const F=[],rot=(q,a)=>[q[0]*C(a)+q[2]*S(a),q[1],-q[0]*S(a)+q[2]*C(a)];
  const layer=(n,a0,L,W,lift,curl,y0,r0,c0,c1,tw=0)=>{for(let k=0;k<n;k++){const a=a0+k*TAU/n;F.push(...this.grid((u,v)=>{const x0=u*2-1,sh=Math.pow(S(PI*Math.pow(v*.90+.055,1.18)),.56),hw=W*sh,x=x0*hw,tip=.05*Math.exp(-Math.pow(x0*2.6,2))*ss(.75,1,v),s=v*(L+tip),th=lift-curl*v*v,yy=y0+s*S(th)+.20*x*x/W-.03*S(v*PI)*(1-x0*x0),rr=r0+s*C(th)+.0;const wv=.018*S(x0*5+k*1.7)*v;return{p:rot([x+tw*v*.22,yy+wv,rr],a),c:lerp3(lerp3(c0,c1,Math.pow(v,.75)),[1,1,1],.10*x0*x0)}},10,12))}};
  layer(6,.0,.96,.40,.16,.42,-.06,.06,[.86,.90,.70],[1,.995,.965]);layer(6,PI/6,.80,.36,.46,.55,.0,.05,[.90,.91,.72],[1,.99,.955]);layer(5,.3,.60,.30,.86,.55,.02,.05,[.93,.90,.70],[1,.985,.93],.5);layer(4,.9,.42,.22,1.18,.40,.04,.03,[.94,.89,.66],[1,.975,.90],.8);layer(3,.2,.30,.15,1.42,.20,.06,.01,[.93,.86,.58],[1,.96,.84],1.0);
  // がくと、くき（すこし曲がる）
  F.push(...this.grid((u,v)=>{const a=u*TAU,r=lerp(.05,.17,Math.pow(v,.6));return{p:[S(a)*r,-.34+v*.30,C(a)*r],c:lerp3([.30,.50,.20],[.52,.70,.34],v)}},10,5));
  F.push(...this.grid((u,v)=>{const a=u*TAU,r=lerp(.050,.040,v),y=-.30-v*2.5,bx=.16*S(v*2.2);return{p:[S(a)*r+bx,y,C(a)*r],c:lerp3([.42,.62,.28],[.30,.47,.22],v)}},8,10));
  for(const[a,y,L,dr]of[[.6,-.42,1.02,.10],[2.75,-.50,.92,.02],[4.7,-.46,.98,.16],[1.4,-1.25,.74,-.05]])F.push(...this.grid((u,v)=>{const x0=u*2-1,hw=.27*L*Math.pow(S(PI*Math.pow(v*.95+.03,.82)),.85),x=x0*hw,rr=.05+v*L,yy=y+.34*v*L-(.42+dr)*v*v*L+.55*x*x/L-.030*Math.exp(-Math.pow(x0*5,2))+.012*S(v*22)*Math.abs(x0);const rib=Math.exp(-Math.pow(x0*9,2));return{p:add(rot([x,0,rr],a),[.02,yy,0]),c:lerp3(lerp3([.13,.33,.15],[.25,.50,.22],.35+.4*v),[.52,.72,.40],rib*.8)}},8,12));
  this.mesh('flower',new Float32Array(F))}
 // ---- 描く
 obj3(st,q,name,M,o={}){const g=this.g,m=this.obj[name],k=st.look;const pass=(p,l)=>{const u=q.set(p,o.VP||q.VP);if(o.eye)g.uniform3fv(u.uEye,o.eye);g.uniformMatrix4fv(u.uM,false,new Float32Array(M));g.uniform3fv(u.uWL,o.wl||st.wl||k.wl);if(u.uKey)g.uniform3fv(u.uKey,o.key||st.key||st.sun);if(u.uKd)g.uniform4f(u.uKd,o.kind||0,o.tr||0,o.sh??1,o.gl||0);if(u.uSil)g.uniform4fv(u.uSil,st.sil);if(u.uTn)g.uniform3fv(u.uTn,st.tn);if(l)g.uniform1f(u.uLine,o.line);g.bindVertexArray(m.a);g.drawArrays(g.TRIANGLES,0,o.n||m.n)};g.disable(g.CULL_FACE);pass(this.P.oj,0);if(o.line){g.enable(g.CULL_FACE);g.cullFace(g.FRONT);pass(this.P.ol,1);g.cullFace(g.BACK);g.disable(g.CULL_FACE)}g.bindVertexArray(null)}
 quads(I,L,f){const g=this.g,F=I.f;let n=0;for(const q of L){if(n>=I.max)break;F.set(f(q),n*I.st);n++}g.bindVertexArray(I.a);g.bindBuffer(g.ARRAY_BUFFER,I.b);g.bufferSubData(g.ARRAY_BUFFER,0,F,0,n*I.st);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,n);g.bindVertexArray(null)}
 free(){const g=this.g;for(const k in this.V){g.deleteVertexArray(this.V[k].a);g.deleteBuffer(this.V[k].b)}for(const k in this.I){g.deleteVertexArray(this.I[k].a);g.deleteBuffer(this.I[k].b)}for(const k in this.obj){g.deleteVertexArray(this.obj[k].a);g.deleteBuffer(this.obj[k].b)}g.deleteVertexArray(this.em)}
}
// ---------- 小鳥、タオル、ふきだしの絵 ----------
class Bird{
 constructor(mesh,atlas){this.mesh=mesh;this.atlas=atlas;const R=this.rig=new Rig(mesh);this.bones=R.bones;this.at=[0,16.6,0];this.yaw=PI;this.pit=0;this.rol=0;this.t=0;this.fly=0;this.fw=0;this.hd=[0,0,0];this.h=[0,0,0];this.sq=1;this.s=1;this.sqv=0;this.sqx=0;this.pre=0;this.pp=[.02,-.42,-.56,.07];this.tl=0;this.off=0;this.ph=0;this.look=null;this.cut=null}
 show(){return true}
 pop(v){this.sqv+=v}
 step(dt){this.t+=dt;const R=this.rig,ix=R.ix,t=this.t;for(let i=0;i<3;i++){const h=dt/3;this.sqv+=(-420*this.sqx-15*this.sqv)*h;this.sqx+=this.sqv*h}this.fw+=(this.fly-this.fw)*(1-Math.exp(-dt*14));const f=this.fw;this.ph+=dt*(this.fr||26);const k=1-Math.exp(-dt*13);this.h=lerp3(this.h,this.hd,k);const w=S(this.ph),b=S(t*3.1)*.02*(1-f);
  R.fk(ix.root,E(this.pit,0,this.rol),[0,0,0]);R.fk(ix.body,E(-.10*f+b,0,0),[0,b*.8,0]);const p=this.pre;R.fk(ix.head,E(this.h[0]+this.pp[0]*p+this.pp[3]*p*S(t*21),this.h[1]+this.pp[1]*p,this.h[2]+this.pp[2]*p));
  for(const s of[1,-1]){const n=s>0?'wingL':'wingR';R.fk(ix[n],QM(E(0,-s*(1.40*f+(s<0?.75*p:0)),0),E(0,0,s*(f*(.35+1.05*w)+(s<0?.55*p:0)+.03*S(t*2.3)))))}
  R.fk(ix.tail,E(.10*S(t*2.2)+.30*f*S(this.ph+1)-.22*(1-f)+this.tl,.05*S(t*1.3),0));for(const n of['footL','footR'])R.fk(ix[n],E(1.1*f,0,0),[0,.2*f,-.2*f]);R.out(this.at,this.yaw,Math.max(.4,this.sq*(1+this.sqx)));const z=this.s;if(z!==1){const o=this.bones,a=this.at;for(let i=0;i<R.n;i++)for(let j=0;j<3;j++){for(let q=0;q<3;q++)o[i*12+j*4+q]*=z;o[i*12+j*4+3]=a[j]+(o[i*12+j*4+3]-a[j])*z}}}
}
// ---- タオル：まん中から布の縁までの「曲がりぐあい」で形を決め、あとはばねでふわっとゆらす
class Drape{
 constructor(W=10.8,H=13.6){this.W=W;this.H=H;const nr=this.nr=15,A=15,B=17,P=[];for(let i=0;i<A;i++)P.push([(i/A-.5)*W,H/2]);for(let i=0;i<B;i++)P.push([W/2,(.5-i/B)*H]);for(let i=0;i<A;i++)P.push([(.5-i/A)*W,-H/2]);for(let i=0;i<B;i++)P.push([-W/2,(i/B-.5)*H]);const ns=this.ns=P.length;this.P=P;this.n=nr*ns+1;this.x=new Float32Array(this.n*3);this.v=new Float32Array(this.n*3);this.T=new Float32Array(this.n*3);this.N=new Float32Array(this.n*3);this.U=new Float32Array(this.n*2);this.U.set([.5,.5]);for(let i=1;i<=nr;i++)for(let k=0;k<ns;k++){const m=1+(i-1)*ns+k;this.U[m*2]=P[k][0]/W*(i/nr)+.5;this.U[m*2+1]=P[k][1]/H*(i/nr)+.5}
  const I=[],id=(i,k)=>i===0?0:1+(i-1)*ns+(k%ns);for(let k=0;k<ns;k++){I.push(0,id(1,k),id(1,k+1));for(let i=1;i<nr;i++)I.push(id(i,k),id(i+1,k),id(i+1,k+1),id(i,k),id(i+1,k+1),id(i,k+1))}this.I=I;this.V=new Float32Array(I.length*12);this.first=1;this.k0=1}
 // o：まん中 c、向き yaw、丸みの半径 R、横のふくらみ ex、曲がり方 b(縁までの長さ, 縁の番号), ひだ fo
 aim(o){const{nr,ns,P,T}=this,cy=C(o.yaw||0),sy=S(o.yaw||0),tl=o.tl||[0,0];T[0]=o.c[0];T[1]=o.c[1];T[2]=o.c[2];for(let k=0;k<ns;k++){const p=P[k],rm=Math.hypot(p[0],p[1]),th=Math.atan2(p[0],p[1]),ds=rm/nr,cn=Math.pow(Math.abs(S(th*2)),6);let r=0,y=0;for(let i=1;i<=nr;i++){const s=(i-.5)*ds,f=o.b(s,k,th);r+=C(f)*ds;y-=S(f)*ds;const h=Math.max(0,-y-o.R*.55),w=(o.fo??1)*Math.min(1,h/3.2),q=r+w*(.42*S(th*7+(o.ph||0))+.26*S(th*11+1.7+(o.ph||0)*1.6)+.55*cn);const a=th+w*.10*S(th*6+2),lx=S(a)*q*(1+(o.ex||0)*Math.exp(-y*y*.03)),lz=C(a)*q,yy=y+lx*tl[0]+lz*tl[1];const m=(1+(i-1)*ns+k)*3;T[m]=o.c[0]+lx*cy+lz*sy;T[m+1]=o.c[1]+yy;T[m+2]=o.c[2]-lx*sy+lz*cy}}if(o.fix)o.fix(T,this)}
 // マントのように、うしろへ長くなびく（結び目が b の所）
 cape(b,dir,side,up,t,L=1,sp=1){const{nr,ns,T,U,W,H}=this;for(let m=0;m<this.n;m++){const a=U[m*2+1],x=(U[m*2]-.5)*W,k=.16+.84*Math.pow(a,.55),l=a*H*L,wv=(.15+.85*a)*(S(a*7-t*17*sp+x*.35)*.95+S(a*13-t*27*sp-x*.6)*.38)*a*1.25,sd=S(a*4-t*9*sp)*.55*a;for(let j=0;j<3;j++)T[m*3+j]=b[j]+dir[j]*l+side[j]*(x*k+sd)+up[j]*(wv+.10*x*x*(1-a)*-.5)}}
 snap(){this.x.set(this.T);this.v.fill(0);this.first=0}
 // かたさは、まん中ほど強く、縁ほどやわらかい
 step(dt,k0=520,k1=95,c0=26,c1=8.5){if(this.first)return this.snap();const{x,v,T,nr,ns}=this,n=Math.max(1,Math.ceil(dt/.009)),h=dt/n;for(let z=0;z<n;z++)for(let m=0;m<this.n;m++){const e=m?(1+Math.floor((m-1)/ns))/nr:0,k=lerp(k0,k1,Math.sqrt(e)),c=lerp(c0,c1,Math.sqrt(e));for(let j=0;j<3;j++){const i=m*3+j;v[i]+=((T[i]-x[i])*k-v[i]*c)*h;x[i]+=v[i]*h}}}
 pack(){const{x,N,I,V,U}=this;N.fill(0);for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,ux=x[b]-x[a],uy=x[b+1]-x[a+1],uz=x[b+2]-x[a+2],vx=x[c]-x[a],vy=x[c+1]-x[a+1],vz=x[c+2]-x[a+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;for(const m of[a,b,c]){N[m]+=nx;N[m+1]+=ny;N[m+2]+=nz}}let o=0;for(const m of I){const k=m*3,l=Math.hypot(N[k],N[k+1],N[k+2])||1;V[o++]=x[k]*ZS+O[0];V[o++]=x[k+1]*ZS+O[1];V[o++]=x[k+2]*ZS+O[2];V[o++]=N[k]/l;V[o++]=N[k+1]/l;V[o++]=N[k+2]/l;V[o++]=1;V[o++]=1;V[o++]=1;V[o++]=1;V[o++]=U[m*2];V[o++]=U[m*2+1]}return V}
}
// ---- 手がきの文字とふきだしの絵。上3段と下2段が文字、あいだがふきだし
const PH=1364,PWY=id=>id<6?(id>>1)*170:1024+((id-6)>>1)*170;
const PICS=()=>{const c=document.createElement('canvas');c.width=1024;c.height=PH;const g=c.getContext('2d'),F='"Zen Maru Gothic","Kiwi Maru","Hiragino Maru Gothic ProN","Noto Sans CJK JP",sans-serif';g.lineJoin=g.lineCap='round';g.textAlign='center';g.textBaseline='middle';
 const word=(id,s,o={})=>{const X=(id%2)*512,Y=PWY(id),ch=[...s],z=o.z||118;g.save();g.beginPath();g.rect(X+2,Y+2,508,166);g.clip();let w=ch.map(c=>/[ゃゅょっぁぃぇァィェ]/.test(c)?z*.66:z*.90),tot=w.reduce((a,b)=>a+b,0);const each=f=>{let x=X+256-tot/2;ch.forEach((c,i)=>{const sm=/[ゃゅょっぁぃぇァィェ]/.test(c),k=(sm?.72:1)*(1+.10*Math.sin(i*2.3+id));g.save();g.translate(x+w[i]/2,Y+86+(sm?z*.13:0)+Math.sin(i*1.9+id*2)*z*.07);g.rotate(Math.sin(i*2.7+id)*.10+(o.r||0));g.scale(k,k);g.font=`900 ${z}px ${F}`;f(c);g.restore();x+=w[i]})};
  each(c=>{g.lineWidth=z*.24;g.strokeStyle=o.out||'rgba(60,34,52,.95)';g.strokeText(c,0,0)});each(c=>{g.lineWidth=z*.12;g.strokeStyle=o.mid||'#fff';g.strokeText(c,0,0)});each(c=>{g.fillStyle=o.fill||'#fff';g.fillText(c,0,0);g.lineWidth=z*.02;g.strokeStyle=o.fill||'#fff';g.strokeText(c,0,0)});g.restore()};
 word(0,'ちゅん',{fill:'#ff8fa6',mid:'#fff'});word(1,'べちゃっ',{fill:'#fdfdfb',mid:'#2a2230',out:'rgba(0,0,0,0)',z:128});word(2,'ぷしゅ〜',{fill:'#8a7fb6',mid:'#fff',z:104});word(3,'ごしごし',{fill:'#ff9f5e',mid:'#fff',z:104});word(4,'ふぁさっ',{fill:'#6fb4c9',mid:'#fff',z:104});word(5,'ぽふっ',{fill:'#ff8fa6',mid:'#fff'});word(6,'ばさっ',{fill:'#ff8fa6',mid:'#fff'});word(7,'キラッ',{fill:'#ffc23c',mid:'#fff'});word(8,'ゴゴゴゴ',{fill:'#2a0c1c',mid:'#ff4a34',out:'rgba(30,4,12,.9)',z:112,r:-.06});word(9,'どーん',{fill:'#ff5a6e',mid:'#fff'});
 // ふきだしの絵（下の段、横4つ・縦2つ）
 const cell=(i,f)=>{const X=(i%4)*256,Y=512+(i>>2)*256;g.save();g.beginPath();g.rect(X+2,Y+2,252,252);g.clip();g.translate(X+128,Y+118);f();g.restore()};
 const bub=(s,cl='#fffdf8')=>{const p=new Path2D();p.ellipse(0,0,108,92,0,0,7);const t=new Path2D(`M${s*20} 78 Q${s*44} 108 ${s*66} 122 Q${s*62} 96 ${s*66} 66Z`);g.lineWidth=16;g.strokeStyle='#5a3a4c';g.stroke(p);g.stroke(t);g.fillStyle=cl;g.fill(t);g.fill(p);g.fillStyle='rgba(255,196,170,.22)';const q=new Path2D();q.ellipse(0,26,96,60,0,0,7);g.save();g.clip(p);g.fill(q);g.restore()};
 const cir=(x,y,r,c,s)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill();if(s){g.lineWidth=6;g.strokeStyle=s;g.stroke()}},IK='#5a3a4c';
 const birdy=(x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);g.lineWidth=7;g.strokeStyle=IK;g.fillStyle='#3d333f';g.beginPath();g.moveTo(26,6);g.lineTo(78,-26);g.lineTo(82,-10);g.lineTo(34,24);g.closePath();g.fill();cir(0,0,40,'#fff',IK);cir(-16,-8,5.5,'#2c2430');cir(10,-8,5.5,'#2c2430');g.fillStyle='#2c2430';g.beginPath();g.moveTo(-8,0);g.lineTo(2,0);g.lineTo(-3,9);g.fill();cir(-25,4,7,'#ffc6c6');cir(20,4,7,'#ffc6c6');g.restore()};
 const drop=(x,y,k)=>{g.beginPath();g.moveTo(x,y-26*k);g.bezierCurveTo(x+6*k,y-8*k,x+17*k,y,x+15*k,y+12*k);g.bezierCurveTo(x+12*k,y+28*k,x-12*k,y+28*k,x-15*k,y+12*k);g.bezierCurveTo(x-17*k,y,x-6*k,y-8*k,x,y-26*k);g.fillStyle='#fff';g.fill();g.lineWidth=6;g.strokeStyle=IK;g.stroke();cir(x-4*k,y+8*k,4*k,'#bcd0b4')};
 const burst=(x,y,R,r,n,c,s)=>{g.beginPath();for(let i=0;i<n*2;i++){const a=i*PI/n,q=i%2?r:R;g.lineTo(x+S(a)*q,y-C(a)*q)}g.closePath();g.fillStyle=c;g.fill();if(s){g.lineWidth=6;g.strokeStyle=s;g.stroke()}};
 const flower=(x,y,k,c)=>{for(let i=0;i<5;i++){const a=i*TAU/5;g.beginPath();g.ellipse(x+S(a)*17*k,y-C(a)*17*k,15*k,19*k,a,0,7);g.fillStyle=c;g.fill();g.lineWidth=5;g.strokeStyle=IK;g.stroke()}for(let i=0;i<5;i++){const a=i*TAU/5;g.beginPath();g.ellipse(x+S(a)*17*k,y-C(a)*17*k,13*k,17*k,a,0,7);g.fillStyle=c;g.fill()}cir(x,y,11*k,'#ffd262',IK)};
 const mask=(x,y,k,m)=>{g.save();g.translate(x,y);g.scale(k,k);const h=(s,c)=>{g.beginPath();g.moveTo(s*10,-34);g.bezierCurveTo(s*18,-84,s*66,-84,s*70,-44);g.bezierCurveTo(s*52,-62,s*36,-50,s*30,-24);g.closePath();g.fillStyle=c;g.fill();g.lineWidth=6;g.strokeStyle=IK;g.stroke();cir(s*71,-38,7,'#ffd262',IK)};h(-1,'#3a3158');h(1,'#d02a48');g.beginPath();g.moveTo(-34,-34);g.quadraticCurveTo(0,-48,34,-34);g.bezierCurveTo(40,6,22,38,0,50);g.bezierCurveTo(-22,38,-40,6,-34,-34);g.fillStyle=m===2?'#3b2438':'#fff';g.fill();g.lineWidth=7;g.strokeStyle=IK;g.stroke();g.lineWidth=6;g.strokeStyle=m===2?'#ff5a3a':'#3a2a3c';if(m===1){for(const s of[-1,1]){g.beginPath();g.moveTo(s*6,-6);g.quadraticCurveTo(s*14,-18,s*24,-8);g.stroke()}g.beginPath();g.moveTo(-14,14);g.quadraticCurveTo(0,34,14,14);g.closePath();g.fillStyle='#e8536e';g.fill();g.stroke()}else{for(const s of[-1,1]){g.beginPath();g.moveTo(s*6,-4);g.lineTo(s*24,-15);g.stroke();cir(s*14,-2,5,g.strokeStyle)}g.beginPath();g.moveTo(-12,22);g.quadraticCurveTo(0,12,12,22);g.stroke()}g.restore()};
 cell(0,()=>{bub(1);birdy(14,-34,.92);drop(-20,42,1.05);g.lineWidth=5;g.strokeStyle='rgba(90,58,76,.5)';for(const x of[-46,8]){g.beginPath();g.moveTo(x,18);g.lineTo(x,38);g.stroke()}});
 cell(1,()=>{bub(1,'#fff6ee');burst(0,-2,86,56,11,'#ffb13c',IK);burst(0,-2,62,40,11,'#ff5a4a');mask(0,6,.72,2)});
 cell(2,()=>{bub(-1);// タオルをかぶった仮面
  mask(0,14,.86,0);g.beginPath();g.moveTo(-46,-12);g.bezierCurveTo(-50,-52,50,-52,46,-12);g.quadraticCurveTo(36,-2,26,-12);g.quadraticCurveTo(14,2,0,-10);g.quadraticCurveTo(-14,2,-26,-12);g.quadraticCurveTo(-36,-2,-46,-12);g.fillStyle='#fffdf6';g.fill();g.lineWidth=7;g.strokeStyle=IK;g.stroke();g.strokeStyle='#ff9fb0';g.lineWidth=6;g.beginPath();g.moveTo(-42,-20);g.quadraticCurveTo(0,-30,42,-20);g.stroke()});
 cell(3,()=>{bub(1);mask(0,12,.92,1);g.strokeStyle='#e8536e';g.lineWidth=6;for(const s of[-1,1]){g.beginPath();g.moveTo(s*70,20);g.lineTo(s*82,14);g.moveTo(s*68,36);g.lineTo(s*82,38);g.stroke()}});
 cell(4,()=>{bub(-1);burst(-8,-6,62,27,5,'#ffd24e',IK);g.strokeStyle=IK;g.fillStyle='#ff7d92';g.beginPath();g.moveTo(58,-52);g.lineTo(74,-48);g.lineTo(62,8);g.lineTo(54,6);g.closePath();g.fill();g.lineWidth=5;g.stroke();cir(56,26,7.5,'#ff7d92',IK)});
 cell(5,()=>{bub(1);flower(0,-14,1.5,'#ff9fb8');g.strokeStyle='#6fa35a';g.lineWidth=9;g.beginPath();g.moveTo(2,34);g.quadraticCurveTo(8,54,0,72);g.stroke()});
 cell(6,()=>{bub(-1);const p=new Path2D('M0 44 C-70 -4 -46 -56 0 -22 C46 -56 70 -4 0 44Z');g.fillStyle='#ff7d92';g.fill(p);g.lineWidth=7;g.strokeStyle=IK;g.stroke(p);cir(-22,-16,7,'rgba(255,255,255,.8)')});
 cell(7,()=>{bub(-1);for(const x of[-42,0,42])cir(x,0,12,IK)});return c};
// ---------- 演技：姿の見本（ずかんの単位。体の前が +z、体の左が +x） ----------
const RM=4.56,FL=17.6; // 噴水のふちの高さ、噴水のてっぺん（小鳥のいる所）
const bre=(t,k=1)=>S(t*1.25)*k;
// 杖を地面に突いて持つ
const plant=(x,z,h,o={})=>{const p=[x,0,z],q=E(o.a||0,0,o.b||0);return{R:staff(p,h,'R',{q,...(o.o||{})}),cane:{p,q}}};
const POSES={
 // 噴水のふちに片足をかけ、うつむいて水を見ている
 wait(t){const b=bre(t);return ST({root:[-.2,-1.75+.05*b,.9],hips:[.16,.26,-.07],spine:[.14,-.05,.05],chest:[.10+.018*b,-.10,.05],neck:[.16,.03,0],head:[.42-.014*b,.10+.03*S(t*.5),-.05],fL:[2.0,1.30+RM,5.9,-.02,.14,0],fR:[-2.9,1.30,-2.7,0,-.34,0],kL:[.42,.25,1],kR:[-.35,0,1],L:{t:[2.35,15.6+.04*b,8.9],d:[-.18,-.55,.85],n:[-.25,-1,-.45],k:[.30,.50,.42,.60,.15],p:[1,.35,-.5]},...plant(-6.1,1.2,17.6+.05*b,{a:-.05,b:.09}),wind:2.6,look:0})},
 // 小鳥に気づく：目だけ、それから顔が上がる
 notice(t){const o=POSES.wait(t);return{...o,head:[.20,.06,.08],neck:[.10,0,0],chest:[.06,-.10,.05],wind:2.2}},
 // 飛んでいく鳥を、目で追って見上げる
 up(t){const o=POSES.wait(t),b=bre(t);return{...o,root:[-.1,-1.2+.05*b,.3],hips:[.04,.20,-.05],spine:[-.06,-.04,.04],chest:[-.20,-.08,.04],neck:[-.14,0,0],head:[-.62,-.02,.05],L:{t:[2.6,16.6,8.6],d:[-.1,-.35,.95],n:[-.2,-1,-.35],k:[.2,.3,.3,.4,0],p:[1,.35,-.5]},wind:1.2,look:0}},
 // 何が起きたのか、わからない。気をつけの姿勢で固まる
 stiff(t){return ST({root:[0,-.10,0],hips:[-.01,0,0],spine:[0,0,0],chest:[-.04,0,0],neck:[.04,0,0],head:[.05,0,0],fL:[1.45,1.30,.2,0,.16,0],fR:[-1.45,1.30,.2,0,-.16,0],kL:[.2,0,1],kR:[-.2,0,1],L:{t:[4.55,16.7,.7],d:[-.02,-1,.10],n:[-1,0,-.05],k:[.10,.16,.12,.20,.05],p:[.9,-.05,-.9]},...plant(-5.0,1.9,17.4),wind:.35,look:0})},
 // ふるえながら、うつむく。こぶしを握る
 seethe(t,e=0){const r=S(t*47)*.06*e+S(t*31)*.05*e;return ST({root:[r,-.9-.7*e,0],hips:[.03,0,0],spine:[.06+.04*e,0,r*.4],chest:[.05+.07*e,0,r],neck:[.06,0,0],head:[.10+.09*e,r*.5,r*1.2],hs:1,fL:[2.3,1.30,.4,0,.30,0],fR:[-2.3,1.30,.4,0,-.30,0],kL:[.6,0,1],kR:[-.6,0,1],L:{t:[5.4+r*3,17.6+1.1*e,2.2],d:[-.05,-1,.30],n:[-1,0,-.1],k:FIST,p:[1.2,.2,-.8]},...plant(-5.2,2.2,17.6+.5*e,{b:r*.12}),wind:.6+1.6*e,look:0})},
 // 仮面が割れる：体をのけぞらせ、両腕を広げて吠える
 roar(t){const r=S(t*41)*.05,b=bre(t,.05);return ST({root:[0,-2.7+b+r,-.6],hips:[-.10,0,0],spine:[-.14,0,0],chest:[-.26,0,0],neck:[.10,0,0],head:[.34,0,r],hs:1.05,fL:[4.7,1.30,1.7,0,.70,0],fR:[-4.7,1.30,1.7,0,-.70,0],kL:[.95,.05,1],kR:[-.95,.05,1],L:{t:[10.6,20.6+r,2.6],d:[.72,-.18,.66],n:[.10,.55,.9],k:CLAW,p:[.6,-.9,-.4],s:1.30},...held([-10.4,20.2+r,2.4],[-.55,.83,.10],11.5),wind:3.6,look:0})},
 // 杖をふり上げる
 lift(t){return ST({root:[0,.9,-.3],hips:[-.10,0,0],spine:[-.10,0,0],chest:[-.18,0,0],neck:[.02,0,0],head:[.02,0,0],hs:1.03,fL:[4.0,1.30,1.0,0,.55,0],fR:[-4.0,1.30,1.0,0,-.55,0],kL:[.85,0,1],kR:[-.85,0,1],L:{t:[2.4,24.4,6.2],d:[-.9,.3,.1],n:[0,.2,-1],k:GRIP,p:[1.5,-.2,-.2],s:1.1},...held([-2.2,25.4,6.0],[-.05,1,.02],12.5),wind:2.2,look:0})},
 // 地面を打つ
 stamp(t){const b=bre(t,.04);return ST({root:[0,-3.6+b,.3],sq:.97,hips:[.18,0,0],spine:[.10,0,0],chest:[.08,0,0],neck:[-.05,0,0],head:[-.05,0,0],hs:1.05,fL:[4.7,1.30,1.3,0,.68,0],fR:[-4.7,1.30,1.3,0,-.68,0],kL:[.95,.05,1],kR:[-.95,.05,1],L:staff([-.6,0,6.6],15.6,'L',{n:[-1,0,.5],p:[1.6,.3,-.25]}),R:staff([-.6,0,6.6],17.3,'R',{n:[1,0,.5],p:[-1.6,.3,-.25]}),cane:{p:[-.6,0,6.6]},wind:3.0,look:0})},
 // 天に手をかざして、魔法をためる
 cast(t){const b=bre(t,.06),r=S(t*37)*.03;return ST({root:[.2,-2.2+b,.2],hips:[-.06,-.20,.05],spine:[-.10,-.04,.05],chest:[-.20,-.14,.10],neck:[-.04,.10,-.03],head:[-.05,.18,-.05],hs:1.05,fL:[4.3,1.30,1.6,0,.62,0],fR:[-4.1,1.30,-.6,0,-.60,0],kL:[.9,0,1],kR:[-.9,0,1],R:{t:[-4.2+r,33.4+b*2,2.0],d:[-.10,1,.05],n:[.15,.1,1],k:SPREAD,p:[-1.2,-.2,-.6],s:1.30},L:{t:[9.0,18.4+r,4.2],d:[.62,-.30,.72],n:[.0,1,.25],k:CLAW,p:[.8,-.6,-.6],s:1.25},cane:{p:[7.2,6.4+.5*S(t*1.4),-5.2],q:QM(E(0,t*1.6,0),E(-.16,0,-.10))},wind:3.9,look:0})},
 // 指の先を、小鳥に向ける
 aim(t,e=1){const r=S(t*43)*.02*e;return ST({root:[-.7,-3.1,1.4],hips:[.10,.62,.03],spine:[.08,.16,0],chest:[.06,.24,-.05],neck:[.02,-.40,0],head:[.17,-.58,.08],hs:1.05,fL:[3.2,1.30,-4.0,0,.72,0],fR:[-3.4,1.30,5.0,0,-.10,0],kL:[.8,0,1],kR:[-.55,0,1],R:{t:[-1.15+r,21.0+r,13.6],d:[.09,-.30,1],n:[.96,.10,-.05],k:[-.10,-.04,1.42,1.62,-.62],p:[-.8,-.55,-.1],s:1.38},L:{t:[8.6,25.8,-5.2],d:[.45,.55,-.70],n:[.2,.75,.5],k:SPREAD,p:[.7,-.8,-.5],s:1.18},cane:{p:[7.6,5.8,-7.4],q:E(-.42,0,-.36)},wind:1.6,look:0})},
 // 魔法が消えて、しょんぼり。肩が落ち、ひざが内に入る
 slump(t){const b=bre(t,.05);return ST({root:[0,-2.5+b,.1],sq:.97,hips:[.12,0,0],spine:[.18,0,0],chest:[.22+.01*b,0,0],neck:[.16,0,0],head:[.36,0,.03*S(t*.8)],fL:[1.9,1.30,.6,0,-.18,0],fR:[-1.9,1.30,.6,0,.18,0],kL:[-.35,0,1],kR:[.35,0,1],L:{t:[4.1,14.6+b,3.4],d:[-.05,-1,.10],n:[-1,0,-.2],k:[.2,.3,.25,.35,0],p:[1,0,-.8]},R:{t:[-4.1,14.6+b,3.4],d:[.05,-1,.10],n:[1,0,-.2],k:[.2,.3,.25,.35,0],p:[-1,0,-.8]},cane:{p:[-6.4,0,-1.2],q:E(-.05,0,.10)},wind:.35,look:0})},
 // つん、とそっぽを向く（腕ぐみ）
 sulk(t){const b=bre(t);return ST({root:[.3,-1.0+.05*b,-.1],hips:[-.02,-.22,-.05],spine:[-.04,-.06,.03],chest:[-.10+.02*b,-.10,.04],neck:[-.02,-.22,0],head:[-.14,-.52,.07],fL:[2.4,1.30,.6,0,.36,0],fR:[-2.4,1.30,-.2,0,-.36,0],kL:[.4,0,1],kR:[-.4,0,1],L:{t:[-2.3,20.5+.05*b,4.3],d:[-1,.10,-.35],n:[.1,-.1,-1],k:REST,p:[1.4,-.35,.35]},R:{t:[2.0,19.6+.05*b,4.6],d:[1,.20,-.35],n:[-.1,-.1,-1],k:REST,p:[-1.4,-.35,.35]},cane:{p:[-6.4,0,-1.2],q:E(-.05,0,.10)},wind:.7,look:0})},
 // 噴水のふちに腰をかける。長い足を投げ出して
 sit(t,e=0){const b=bre(t);return ST({root:[0,-12.3+.05*b,-.6],hips:[-.10,.06,0],spine:[.10,.02,.02],chest:[.10+.02*b,0,.02],neck:[.04,0,0],head:[.02-.01*b,.04*S(t*.6),-.03],fL:[2.7,1.55,14.2,-.34,.22,0],fR:[-1.9,1.30,8.8,0,-.10,0],kL:[.30,1,.25],kR:[-.22,1,.35],L:{t:[2.9,11.9+.03*b,8.0],d:[-.1,-.55,.9],n:[-.2,-1,-.4],k:[.3,.5,.4,.6,.1],p:[1,.2,-.6]},R:{t:[-4.9,5.5,-1.6],d:[-.22,-.10,1],n:[.05,-1,-.05],k:[.05,.08,.08,.10,-.1],p:[-1,.1,-.8]},cane:{p:[6.0,-.3,1.8],q:E(-.10,0,.16)},wind:1.1,look:0})},
 // 笑う：肩をふるわせ、体をゆらす
 laugh(t){const o=POSES.sit(t),h=Math.abs(S(t*10.5)),s=S(t*5.2);return{...o,root:[0,-12.1+.30*h,-.7],spine:[-.02,.02,.03*s],chest:[-.10-.06*h,.04,.05*s],neck:[-.08,0,0],head:[-.20-.08*h,.10*s,.10*s],hs:1.02,L:{t:[1.6,14.6+.4*h,6.2],d:[-.9,.25,-.1],n:[-.1,.1,-1],k:REST,p:[1.4,-.2,.2]},wind:1.0}},
 // 花を1輪、さし出す（となりは体の右がわ）
 give(t){const o=POSES.sit(t),b=bre(t);return{...o,hips:[-.06,-.40,-.02],spine:[.10,-.20,-.03],chest:[.12,-.28,-.03],neck:[.04,-.22,0],head:[.16,-.42,-.07],R:{t:[-10.4,10.9+.06*b,5.0],d:[-.92,.26,.30],n:[.40,.10,.90],k:[.55,.75,1.05,1.25,.45],p:[-.7,-1.0,-.5],s:1.12},wind:.9}},
 // となりを見る
 aside(t){const o=POSES.sit(t);return{...o,spine:[.10,-.10,-.02],chest:[.10,-.14,-.02],neck:[.04,-.26,0],head:[.12,-.46,-.06]}},
 // 空を見上げる
 gaze(t){const o=POSES.sit(t),b=bre(t);return{...o,root:[0,-12.3+.05*b,-1.0],hips:[-.20,0,0],spine:[-.04,0,0],chest:[-.10+.02*b,0,0],neck:[-.14,0,0],head:[-.30,.03*S(t*.5),.03],L:{t:[4.9,5.6,-2.2],d:[.22,-.10,1],n:[-.05,-1,-.05],k:[.05,.08,.08,.10,-.1],p:[1,.1,-.8]},wind:1.0}}
};
// ---------- 怒りの演技：腕を横に広げきらない。体はひねり、左右でちがう形に ----------
Object.assign(POSES,{
 // 気をつけの姿勢で固まる（杖は左手）
 stiffL(t){const o=POSES.stiff(t);return{...o,cane:{p:[5.4,0,1.7],q:E(0,0,-.02)},L:staff([5.4,0,1.7],17.2,'L',{q:E(0,0,-.02)}),R:{t:[-4.55,16.7,.7],d:[.02,-1,.10],n:[1,0,-.05],k:[.10,.16,.12,.20,.05],p:[-.9,-.05,-.9]}}},
 // 音もなく、うなだれる。帽子のかげで顔が見えない
 bow(t,e=1){const b=bre(t,.05);return ST({root:[-.25*e,-.9*e+b,0],hips:[.03,.16*e,-.05*e],spine:[.10*e,.04,.03],chest:[.16*e+.012*b,.05,.04*e],neck:[.16*e,0,0],head:[.05+.40*e,-.06*e,.07*e],fL:[2.6,1.30,1.7,0,.34,0],fR:[-2.1,1.30,-.7,0,-.30,0],kL:[.45,0,1],kR:[-.40,0,1],...((p,q)=>({cane:{p,q},L:staff(p,17.0,'L',{q})}))([6.2,0,3.2],E(-.02,0,-.05)),R:{t:[-4.7,15.9-.4*e+b,2.0],d:[.05,-1,.16],n:[1,0,-.12],k:lerpN([.2,.3,.22,.34,0],FIST,e),p:[-1,.05,-.8]},wind:.5+.8*e,look:0})},
 // 右手で顔をおおう。指のあいだから、目が光る
 cover(t,e=1){const b=bre(t*1.6,.05);return ST({root:[-.5,-2.0+b,.2],hips:[.02,.30,-.08],spine:[.06,.10,.05],chest:[.03+.03*b,.12,.08],neck:[.08,-.22,-.02],head:[.17,-.30,-.05],hs:1.04,fL:[3.6,1.30,3.2,0,.44,0],fR:[-3.0,1.30,-1.9,0,-.40,0],kL:[.7,0,1],kR:[-.62,0,1],...((p,q)=>({cane:{p,q},L:staff(p,16.6,'L',{q,p:[1.3,.1,-.6]})}))([8.6,0,2.2],E(.02,0,.10)),R:{t:[-.05,24.05+b,4.9],d:[-.04,.99,-.14],n:[.06,-.08,-1],k:[-.22,.06,.04,.14,-.7,.46],p:[-1.05,-.55,.35],s:1.24},wind:2.2+1.2*e,look:0})},
 // 仮面を引きはがした勢いのまま、右手を大きくふり抜く
 tear(t){const b=bre(t*1.4,.06);return ST({root:[-1.2,-5.4+b,1.0],hips:[.20,-.62,-.10],spine:[.16,-.22,-.06],chest:[.10,-.34,-.12],neck:[-.02,.40,.04],head:[.02,.62,.20],hs:1.05,fL:[4.9,1.30,5.8,0,.30,0],fR:[-5.6,1.30,-5.0,0,-.95,0],kL:[.55,.1,1],kR:[-.9,.05,.8],R:{t:[-10.2,14.0+b,-3.6],d:[-.80,-.34,-.46],n:[-.12,-.55,.82],k:CLAW,p:[-.4,-.4,-1],s:1.30},...((p,q)=>({cane:{p,q},L:staff(p,12.6,'L',{q,n:[.1,-.6,1],p:[1.1,-.6,-.2]})}))([10.6,6.2,8.8],E(-.62,0,.62)),wind:4.4,look:0})},
 // 杖をかついで、とび上がるためのため
 coil(t){return ST({root:[-.6,-7.6,-.4],sq:.95,hips:[.42,.30,.03],spine:[.26,.20,.02],chest:[.16,.26,.05],neck:[-.20,-.20,0],head:[-.18,-.42,-.06],hs:1.04,fL:[3.6,1.30,2.6,0,.40,0],fR:[-4.0,1.30,-2.6,0,-.55,0],kL:[.8,.1,1],kR:[-.8,.05,1],...((p,q)=>({cane:{p,q},R:staff(p,14.4,'R',{q,p:[-1,-.3,-.5]}),L:staff(p,9.4,'L',{q,p:[1,-.5,.1]})}))([1.6,15.2,8.2],E(-1.02,.35,.62)),wind:3.4,look:0})},
 // 空中で、杖を頭の上へふりかぶる。体は弓なり
 over(t,h=16){return ST({root:[0,0,0],off:[0,h,0],hips:[-.30,.10,0],spine:[-.20,.02,0],chest:[-.30,.04,0],neck:[.16,0,0],head:[.34,-.05,.05],hs:1.05,fL:[2.7,7.0,3.6,.85,.30,0],fR:[-2.9,1.6,-4.6,1.05,-.25,0],kL:[.6,.35,1],kR:[-.45,.1,1],...((p,q)=>({cane:{p,q},R:staff(p,12.4,'R',{q,n:[.5,-.3,1],p:[-1.3,.4,.3]}),L:staff(p,7.8,'L',{q,n:[-.5,-.3,1],p:[1.3,.4,.3]})}))([1.2,31.6,6.8],E(-1.22,0,.30)),wind:4.6,look:0})},
 // 着地と同時に、杖を地面へたたきこむ。片ひざをつき、顔だけ上げてにらむ
 slam(t){const b=bre(t*1.5,.05);return ST({root:[-.9,-9.7+b,-1.6],sq:.98,hips:[.44,.36,.02],spine:[.26,.12,.04],chest:[.20,.16,.06],neck:[-.30,-.26,0],head:[-.40,-.36,-.08],hs:1.05,fL:[4.3,1.30,5.0,0,.42,0],fR:[-3.8,2.1,-6.6,.80,-.28,0],kL:[.62,.4,1],kR:[-.55,-.4,1],...((p,q)=>({cane:{p,q},R:staff(p,11.6,'R',{q,n:[.6,.0,-.8],p:[-1.2,.2,-.2]})}))([-1.6,0,8.6],E(-.20,0,.16)),L:{t:[8.4,17.6+b,-5.0],d:[.70,.30,-.62],n:[.2,-.95,-.1],k:SPREAD,p:[.4,-.2,-1],s:1.24},wind:3.6,look:0})},
 // まい上がる：体をしならせ、杖を高く。足は片ほうだけ曲げる
 soar(t,h=9){return ST({root:[0,0,0],off:[0,h,0],hips:[-.12,.10,-.06],spine:[-.12,.05,-.05],chest:[-.20,.08,-.10],neck:[.06,.04,.02],head:[.20,.05,.07],hs:1.05,fL:[1.7,5.4,2.4,1.10,.18,0],fR:[-1.3,-1.4,-1.7,1.35,-.12,0],kL:[.35,.2,1],kR:[-.2,0,1],R:staff([-5.0,16.4,3.6],14.0,'R',{q:E(.10,0,.24),n:[.6,.2,.8],p:[-1.2,-.2,-.4]}),cane:{p:[-5.0,16.4,3.6],q:E(.10,0,.24)},L:{t:[6.6,15.4,-3.8],d:[.52,-.74,-.42],n:[.1,-.5,.86],k:SPREAD,p:[.6,.1,-1],s:1.22},wind:4.8,look:0})},
 // 指揮者。拍ごとに、4つの形をふり分ける
 cond(t,i,h=11){const L0=ST({root:[0,0,0],off:[0,h,0],hs:1.05,hips:[.02,.12,-.05],spine:[.02,.05,-.04],fL:[1.9,3.6,2.8,.95,.22,0],fR:[-1.5,-1.0,-1.4,1.30,-.15,0],kL:[.35,.2,1],kR:[-.25,0,1],wind:3.8,look:0});
  const W=(p,q,g,o={})=>({R:staff(p,g,'R',{q,...o}),cane:{p,q}});
  return i===0?{...L0,off:[0,h-1.6,0],spine:[.18,.16,.06],chest:[.16,.26,.12],neck:[-.10,-.12,0],head:[.02,-.20,.10],...W([-3.6,8.8,8.4],E(1.05,.22,.12),8.2,{n:[.5,.2,-.8],p:[-1.2,.1,-.3]}),L:{t:[5.6,30.0,3.6],d:[.18,.95,.20],n:[-.35,.10,.9],k:SPREAD,p:[1.1,-.3,-.4],s:1.26}}
   :i===1?{...L0,spine:[.06,-.26,-.05],chest:[.02,-.42,-.10],neck:[0,.26,0],head:[.10,.40,-.10],...W([4.6,14.2,9.0],E(.30,-.50,-1.20),8.6,{n:[-.2,.3,-1],p:[-.6,-.5,.8]}),L:{t:[7.4,14.6,-3.6],d:[.45,-.66,-.60],n:[.0,-.60,.80],k:CLAW,p:[.7,.1,-1],s:1.22}}
   :i===2?{...L0,off:[0,h+.8,0],spine:[-.04,.26,.10],chest:[-.10,.40,.18],neck:[0,-.24,-.05],head:[.14,-.36,.12],...W([-8.2,17.4,2.8],E(.10,0,.92),8.4,{n:[.5,.1,.9],p:[-.8,-.8,-.4]}),L:{t:[5.4,17.2,7.2],d:[-.42,.30,.86],n:[-.2,.93,-.30],k:CLAW,p:[1,-.7,-.1],s:1.24}}
   :{...L0,off:[0,h+2.2,0],spine:[-.16,.04,-.02],chest:[-.28,.06,-.04],neck:[-.02,0,0],head:[-.02,.10,-.06],...W([-3.8,22.6,3.4],E(-.04,0,.18),8.8,{n:[.6,.2,.8],p:[-1.2,-.1,-.2]}),L:{t:[5.2,31.8,2.6],d:[.10,1,.06],n:[-.4,.1,.9],k:CLAW,p:[1.2,-.2,-.5],s:1.30}}},
 // 天の玉を、片手でつかむようにかかげる
 crown(t,h=12){const b=bre(t*1.3,.1);return ST({root:[0,0,0],off:[0,h+b*3,0],hips:[-.10,-.16,.08],spine:[-.10,-.04,.06],chest:[-.18,-.10,.14],neck:[-.06,.10,-.02],head:[-.10,.16,-.10],hs:1.05,fL:[1.6,.4,.6,1.25,.2,0],fR:[-1.6,4.8,2.6,1.0,-.2,0],kL:[.25,0,1],kR:[-.4,.25,1],L:{t:[3.6,32.8+b*2,1.8],d:[.06,1,.04],n:[-.2,.1,1],k:SPREAD,p:[1.2,-.2,-.6],s:1.32},R:staff([-6.6,9.6,3.0],8.8,'R',{q:E(-.36,0,.46),n:[.5,-.1,.9],p:[-1,-.4,-.5]}),cane:{p:[-6.6,9.6,3.0],q:E(-.36,0,.46)},wind:4.4,look:0})},
 // おどろいて、びくっ
 jolt(t){const o=POSES.slump(t);return{...o,root:[0,-.6,0],hips:[-.04,0,0],spine:[-.06,0,0],chest:[-.10,0,0],neck:[0,0,0],head:[.02,0,0],L:{t:[5.4,17.4,2.2],d:[.55,-.70,.45],n:[-.4,.1,-.9],k:SPREAD,p:[1,.1,-.7],s:1.1},R:{t:[-5.4,17.4,2.2],d:[-.55,-.70,.45],n:[.4,.1,-.9],k:SPREAD,p:[-1,.1,-.7],s:1.1},wind:.6}},
 // ごしごしされて、ひざが内に。両手はペンギンのように
 rub(t,w=0,e=1){const s=S(w)*e,a=Math.abs(S(w))*e;return ST({root:[.55*s,-3.4-.5*a,.2],sq:.98,hips:[.06,.05*s,-.05*s],spine:[.10+.05*a,.05*s,-.07*s],chest:[.10+.05*a,.10*s,-.08*s],neck:[.06,.06*s,-.04*s],head:[.10+.07*a,.20*s,-.14*s],fL:[2.3,1.30,.8,0,-.30,0],fR:[-2.3,1.30,.8,0,.30,0],kL:[-.40,0,1],kR:[.40,0,1],L:{t:[6.0+.4*s,14.9+.5*a,2.6],d:[.80,-.42,.34],n:[.35,.85,.10],k:SPREAD,p:[.9,.3,-.7],s:1.10},R:{t:[-6.0+.4*s,14.9+.5*a,2.6],d:[-.80,-.42,.34],n:[-.35,.85,.10],k:SPREAD,p:[-.9,.3,-.7],s:1.10},cane:{p:[-8.2,0,-1.6],q:E(-.06,0,.12)},wind:.5,look:0})},
 // ぴかぴかになった顔に手をあて、しなを作ってポーズ
 shine(t){const b=bre(t*1.5,.06);return ST({root:[-.7,-1.2+b,.1],hips:[-.05,.36,-.12],spine:[-.06,.12,.08],chest:[-.12,.18,.12],neck:[-.04,-.18,-.04],head:[-.12,-.34,-.17],hs:1.03,fL:[2.9,1.30,2.4,0,.60,0],fR:[-2.0,1.30,-.6,0,-.28,0],kL:[.8,.1,1],kR:[-.4,0,1],L:{t:[3.05,24.2+b,5.1],d:[-.36,.92,-.10],n:[-.40,-.16,-.90],k:[-.06,.02,.95,1.10,-.55],p:[1.1,-.7,.3],s:1.14},R:{t:[-6.9,19.0,-.6],d:[.72,-.45,-.52],n:[.35,.85,-.30],k:REST,p:[-1.2,.15,-.35]},cane:{p:[-8.2,0,-1.6],q:E(-.06,0,.12)},wind:1.0,look:0})},
 // 花を1輪、親指と人差し指でつまんで差し出す
 offer(t){const o=POSES.sit(t),b=bre(t);return{...o,hips:[-.06,-.40,-.02],spine:[.10,-.20,-.03],chest:[.12,-.28,-.03],neck:[.04,-.22,0],head:[.16,-.42,-.07],R:{t:[-9.3,12.6+.06*b,5.2],d:[-.86,.42,.30],n:[.42,.20,.88],k:[.62,.92,1.22,1.40,.52],p:[-.7,-1.0,-.5],s:1.12},wind:.9}},
 // 丘の草の上にすわる（ひざを立てて）
 hill(t){const b=bre(t);return ST({root:[0,-16.4+.05*b,-1.6],hips:[-.24,.10,0],spine:[.06,.02,.02],chest:[.02+.02*b,.02,.02],neck:[-.08,0,0],head:[-.26-.01*b,.04*S(t*.6),-.02],fL:[3.1,1.30,10.4,-.12,.24,0],fR:[-2.7,1.30,13.6,-.26,-.12,0],kL:[.35,1,.2],kR:[-.25,1,.2],L:{t:[2.6,9.8+.03*b,6.6],d:[-.72,-.30,.60],n:[-.2,-.95,-.2],k:REST,p:[1.2,.1,-.5]},R:{t:[-5.6,1.7,-5.2],d:[-.40,-.10,-.90],n:[.0,-1,.0],k:[.02,.05,.05,.08,-.3],p:[-1,.2,-.6]},cane:{p:[7.4,.2,3.4],q:E(1.45,.35,0)},wind:.9,look:0})},
 // 丘の上から、杖を空へかかげる
 hillUp(t){const o=POSES.hill(t),q=E(.10,0,.16),p=[-4.6,8.4,4.0];return{...o,spine:[-.02,-.10,.04],chest:[-.10,-.16,.06],neck:[-.10,.06,0],head:[-.30,.10,.04],R:staff(p,9.4,'R',{q,n:[.6,.1,.8],p:[-1.2,-.4,-.2]}),cane:{p,q},wind:1.3}},
 // 丘で笑う
 hillJoy(t){const o=POSES.hill(t),h=Math.abs(S(t*7.5));return{...o,root:[0,-16.2+.22*h,-1.6],spine:[-.02,.02,.05*S(t*3.7)],chest:[-.06-.05*h,.03,.07*S(t*3.7)],neck:[-.08,0,0],head:[-.18-.06*h,-.22,.10*S(t*3.7)],wind:1.1}},
 // 幻：両手で光の玉をかかえ、街をのぞきこむ
 loom(t){const b=bre(t*.9,.5);return ST({root:[0,0,0],hips:[.10,0,0],spine:[.12,.04,.02],chest:[.14+.02*b,.05,.04],neck:[.10,.02,0],head:[.24,.05+.05*S(t*.7),.09],hs:1.14,fL:[2.4,1.3,.4,0,.3,0],fR:[-2.4,1.3,-.4,0,-.3,0],L:{t:[7.2,21.4+b,9.0],d:[-.10,.72,.70],n:[-.96,.12,.10],k:CLAW,p:[1,-.9,-.3],s:1.62},R:{t:[-7.2,20.6+b,9.0],d:[.10,.72,.70],n:[.96,.12,.10],k:CLAW,p:[-1,-.9,-.3],s:1.62},cane:null,wind:3.2,look:0})},
 // 幻：片手を高くかざし、もう片手でつかみかかる
 grasp(t){const b=bre(t*.9,.5);return ST({root:[0,0,0],hips:[.06,-.20,0],spine:[.10,-.10,.05],chest:[.10,-.18,.08],neck:[.10,.14,0],head:[.26,.20,-.12],hs:1.14,L:{t:[7.6,31.4+b,4.4],d:[-.12,.86,.50],n:[-.45,-.25,.86],k:CLAW,p:[1,-.4,-.4],s:1.70},R:{t:[-7.6,20.0+b,9.6],d:[-.05,.40,.92],n:[.60,.72,-.20],k:CLAW,p:[-1,-.8,-.2],s:1.70},cane:null,wind:3.4,look:0})}
});
// ---------- 台本：時刻、カメラ、演技 ----------
const BT=.38709677,BAR=BT*4,R1=30.266,bt=n=>R1+n*BT; // 怒りの曲の拍（R1 が、合唱の頭）
const CT={A:0,B:9.2,C:16.6,D:19.6,E:22.95,E2:24.5,F:26.0,F2:28.1,G1:R1,G2:31.50,G3:bt(8),G4:bt(12),G5:bt(16),G6:bt(20),G7:bt(24),G7b:bt(26),G8:bt(28),H:41.49,N:43.0,I:44.75,I3:47.0,J:50.2,J2:55.4,K:57.6,K2:60.9,K3:64.7,K4:66.6,K5:68.0,L:70.6,L2:73.4,L2b:75.7,L2c:77.7,L3:79.0,Z1:82.2,Z:84.6},CK=Object.keys(CT);
const AT=[0,0,20.2],A2=[0,0,47.6],SEAT=[-14.6,0,5.2],AX=[0,0,4.6],HILL=[-1.2,28.6]; // 立つ所、怒って着地する所、すわる所、魔法の柱の足もと、丘の上
const D3=(x,y,z)=>nrm([x,y,z]),pulse=(t,a,b,c,d)=>ss(a,b,t)*(1-ss(c,d,t)),eio=t=>{t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},eout=t=>1-Math.pow(1-cl(t),3),eoutq=t=>1-Math.pow(1-cl(t),5),ein=t=>{t=cl(t);return t*t*t};
const wob=(t,a=1,f=1,s=0)=>[a*(S(t*1.13*f+s)*.6+S(t*2.71*f+s*2)*.3+S(t*4.9*f+s*3)*.1),a*(S(t*1.37*f+1+s)*.6+S(t*3.1*f+2+s)*.3+S(t*5.3*f+s)*.1),a*(S(t*.97*f+4+s)*.6+S(t*2.3*f+5+s)*.4)];
// なめらかに動き出し、なめらかに止まる（速さも、速さの変わり方もつながる）
const SQ=t=>{t=cl(t);return t*t*t*(t*(t*6-15)+10)},sq=(a,b,t)=>SQ((t-a)/(b-a));
// 点をひとつの道につなぐ（曲がり方まで切れめがない曲線）。長さで進む
class Path{
 constructor(P){const n=this.n=P.length-1,u=this.u=[0];for(let i=1;i<=n;i++)u.push(u[i-1]+Math.sqrt(len(sub(P[i],P[i-1]))));this.K=[0,1,2].map(a=>{const y=P.map(p=>p[a]),h=[],m=[0],z=[0],c=Array(n+1).fill(0),b=[],d=[];for(let i=0;i<n;i++)h.push(u[i+1]-u[i]);for(let i=1;i<n;i++){const al=3*((y[i+1]-y[i])/h[i]-(y[i]-y[i-1])/h[i-1]),l=2*(u[i+1]-u[i-1])-h[i-1]*m[i-1];m.push(h[i]/l);z.push((al-h[i-1]*z[i-1])/l)}for(let j=n-1;j>=0;j--){c[j]=(z[j]||0)-(m[j]||0)*c[j+1];b[j]=(y[j+1]-y[j])/h[j]-h[j]*(c[j+1]+2*c[j])/3;d[j]=(c[j+1]-c[j])/(3*h[j])}return{y,b,c,d}});
  const N=this.N=600;this.S=[0];let o=this.at(0);for(let k=1;k<=N;k++){const p=this.at(k/N*u[n]);this.S.push(this.S[k-1]+len(sub(p,o)));o=p}this.L=this.S[N]}
 at(t){const u=this.u;let i=0;while(i<this.n-1&&t>u[i+1])i++;const w=t-u[i];return this.K.map(q=>q.y[i]+w*(q.b[i]+w*(q.c[i]+w*q.d[i])))}
 len(l){l=cl(l,0,this.L);const S=this.S;let a=0,b=this.N;while(b-a>1){const m=(a+b)>>1;S[m]<=l?a=m:b=m}return this.at((a+(l-S[a])/((S[b]-S[a])||1))/this.N*this.u[this.n])}
}
const FLY=[.45,8.95],FV=(()=>{const N=300,A=[0];let s=0;for(let i=0;i<N;i++){const u=(i+.5)/N;s+=SQ(u/.36)*(1-SQ((u-.52)/.48));A.push(s)}return u=>{u=cl(u)*N;const i=Math.min(N-1,Math.floor(u));return(A[i]+(A[i+1]-A[i])*(u-i))/s}})(); // 飛行の進みぐあい
// 細かいふるえ：でたらめに飛ばず、つながってゆれる
const quake=(t,s)=>S(t*61+s)*.45+S(t*83.7+s*2.1)*.33+S(t*37.3+s*3.7)*.42;
class Film{
 constructor(o){Object.assign(this,o);this.on=0;this.T=0}
 // ---- 始まり
 start(){const W=this.W,st=this.st,g=W.g;this.on=1;this.T=0;this.cut='';this.wt=20;this.wv=1;this.ev=0;this.rip=[];this.up=0;this.uAm=1;this.fire=0;this.op=0;this.roseA=0;this.gw=[0,0,0];this.ball=0;this.sheet=null;this.bub=[];this.wd=[];this.fw=[];this.lg=null;this.stones=null;this.flash=0;this.eyes=0;this.glint=0;this.pil=[];this.crks=[];this.phA=0;this.phR=1;this.mirK=1;this.refA=1;this.refB=0;this.po=[-.4,.3,.5,0];this.dk=0;this.hideT=[];
  this.keep={hide:[],w:W.w,parts:W.parts.a,extra:G_.extra,rain:W.rain,sel:W.sel,near:W.near_,focus:W.focusA};W.parts.a=[];
  // 池と水盤の水は、演出のほうで描く
  for(const w of W.waters)if(w.M&&Math.abs(w.M[14]-21)<.01&&Math.abs(w.M[12])<.01&&w.M[13]>.3){this.keep.hide.push(w);w.hide=1}
  const J=this.J,B=this.B,N=this.N,Z=this.J2;this.fx.clear();J.film=t=>this.act(t);this.place(AT,PI);J.t=3;J.w=1;J.from=null;J.ms.film=1;J.ms.on=0;J.ms.worn='calm';J.ms.wp=null;J.ms.M={};J.ms.fn=null;J.ms.all=0;J.ms.solo=0;J.sqx=J.sqv=J.hx=J.hv=0;J.hs=0;J.gk=1;J.dim=0;J.see=null;J.splat=null;J.crack=null;J.cut=null;J.wl=null;this.settle();
  Z.film=t=>POSES.loom(t);Z.at=[0,0,150];Z.yaw=PI;Z.t=1;Z.w=1;Z.from=null;Z.ms.film=1;Z.ms.on=0;Z.ms.worn='rage';Z.ms.M={};Z.gk=1.5;Z.hid=0;
  B.at=[0,FL,0];B.yaw=PI*.92;B.fly=B.fw=0;B.pre=0;B.off=0;B.s=1;B.hd=[0,0,0];N.on=false;N.pos=[0,-9,21];N.play('cine');N.bl=1;this.nv={e:0,m:9,w:.7,pit:0,rol:0,yaw:0,sp:3,dy:0,sq:1};
  const c=this.c0=Title.cam(G_.t);this.t0=G_.t;this.e0=sub(c.eye,O);this.f0=c.fov;this.asp=W.cv.width/W.cv.height;this.road();st.S={mx:0,ecl:0,ph:0,hole:0};this.slow=this.bslow=1;this.jOff=0;this.jMir=0;this.refl=.34;this.dz=1;this.mir=0;this.rg=[];this.rings=[];this.beams=[];this.hung=0;this.towelOn=0;this.pull=0;this.pet=this.drop=this.flower=null;this.splat=this.crack=null;this.roseR=1.75;this.fc=this.f1=this.fs=null;J.ms.halo=0;this.nx=[-1.40,.055,-.62];this.rocket=0;this.ck=this.gale=this.towelHide=0;this.ft=[.1,1.95,.35];this.dropT=this.ballP=this.roseY=this.calmW=undefined;this.ballS=1;this.ext=null;this.rain=[3,.3];B.wl=null;J.eyeC=null;J.droop=0;J.hdn=0;J.rubq=null;J.noLine=0;this.noW=0;this.rw=this.rb=0;this.holed=0;this.fall1=0;this.bpp=null;this.ballOn=0;this.ballA=1;this.rA=1;{/* 雲の切れめを、飛行のあいだ見えない方角へ */const y=Math.atan2(c.tg[0]-c.eye[0],c.tg[2]-c.eye[2]);st.seam=y/2-PI}this.tow=null;st.ct=0;st.night=0;st.key=null;st.sil=[0,0,0,0];st.pl=[0,0,0,0];st.pc=[0,0,0];st.rk=st.wl=st.rd=st.rayD=null;st.tn=[1,1,1];st.vx=[0,1,0];Object.assign(st.P,{dof:0,fz:3,fk:0,rad:[.5,.5,0,0],ca:0,ink:0,white:0,fade:[0,0,0,0],bar:0,crt:0,bl:1,ray:1,sat:1});
  this.sd0=D3(...lightAt(9.6,{cloud:.3,dark:0,fog:0,bow:0,met:0}).sunD);st.fx=this.fx;st.extra=[this];st.over=[(s,q)=>this.overlay(s,q)];
  // 直前のタイトルの絵をとっておき、そこからとけるように移る
  W.actors=G_.extra||[];W.frame(c);const v=W.cv;this.shot=canvasTex(g,(()=>{const k=Math.min(1,900/Math.max(v.width,v.height)),x=document.createElement('canvas');x.width=Math.round(v.width*k);x.height=Math.round(v.height*k);x.getContext('2d').drawImage(v,0,0,x.width,x.height);return x})(),{pre:1});W.cx=st}
 stop(){const W=this.W,g=W.g;if(!this.on)return;this.on=0;W.cx=null;for(const w of this.keep.hide)w.hide=0;this.unhide();this.dropStones();W.w=this.keep.w;W.parts.a=[];W.actors=G_.extra||[];W.rain=[3,0];W.focusA=this.keep.focus;W.near_=this.keep.near;if(this.shot){g.deleteTexture(this.shot);this.shot=null}this.logoEnd();this.st.unsize();if(W.S0)W.S0.t=-99}
 // 立つ所を変える。服のゆれは、落ちつくまで進めておく
 place(at,yaw){const J=this.J;J.at=at.slice();J.yaw=yaw}
 settle(n=40){const J=this.J,h=J.hs;J.hs=0;for(const s of J.sw)s.x=null;J.rp=null;for(let i=0;i<n;i++)J.step(.03,null);J.hs=h}
 // 景色の中の、じゃまになる木などを一時的に消す
 hideAt(f){for(const t of this.W.things)if(!t.hide&&!t.dyn&&f(t.c[0],t.c[2]-21,t.r,t)){t.hide=1;this.hideT.push(t)}}
 unhide(){for(const t of this.hideT)t.hide=0;this.hideT=[]}
 // ---- 1こま進める
 step(dt){const T0=this.T,T=this.T=T0+dt;if(T>=CT.Z){return false}let k='A';for(const n of CK)if(T>=CT[n])k=n;if(k!==this.cut){this.cut=k;this.u0=CT[k];const f=this['in'+k];if(f)f.call(this);this.J.step(1e-3,null)}this.u=T-this.u0;this.dt=dt;this.ru=dt*(this.slow??1);
  while(this.ev<EVS.length&&EVS[this.ev][0]<=T){EVS[this.ev][1](this,T);this.ev++}
  this.fx.N.length=0;const f=this['up'+k];if(f)f.call(this,this.u,dt);this.wt+=dt*this.wv;for(const r of this.rip)r[2]+=dt;this.rip=this.rip.filter(r=>r[2]<5);
  const c=this.camAt(k,this.u),J=this.J,ez=w2z(add(c.e,O));this.cam=c;{const l=this['late'+k];if(l)l.call(this,this.u,dt)}const sdt=dt*(this.slow??1);J.step(sdt,ez);this.B.step(sdt*(this.bslow??1));if(this.phA>0)this.ghostStep(sdt);if(this.towelOn&&this.tow)this.tow(dt);this.fx.step(sdt);return true}
 // 姿は、台本の順につないでいく
 act(t){const T=this.T;let P=POSES.wait(t);for(const[a,d,f,z]of SCENE){const u=(T-a)/d;if(u<=0)break;const Q=f(t,T-a,this);P=u>=1?Q:mixP(P,Q,z?z(cl(u)):sm(u),sm(cl(u)*1.15))}return P}
 // ---- 光
 light(){const st=this.st,T=this.T;let L=LOOK.morning;for(const[a,d,k]of LIGHTS){if(T<a)break;L=mixLook(L,LOOK[k],d<.01?1:sm((T-a)/d))}st.look=L;let s=this.sd0;for(const[a,d,v]of SUNS){if(T<a)break;const k=d?sm((T-a)/d):1;s=nrm(lerp3(s,nrm(v),k))}st.sunD=s;
  // 影の向きは、少しずつまとめて動かす（毎こま描きなおさないように）
  const hi=nrm([s[0],Math.max(.40,s[1]),s[2]]),o=st.sun;if(!o||dot(o,hi)<.99985)st.sun=hi;st.night=this.night(T);st.light();const l=this.W.L;if(this.dk>0){const k=1-this.dk;l.ambT=mul(l.ambT,k);l.ambB=mul(l.ambB,k);l.sunC=mul(l.sunC,k)}if(this.flash>.004){const f=this.flash,c=this.fcol||[1,.62,.72];l.ambT=add(l.ambT,mul(c,f));l.ambB=add(l.ambB,mul(c,f*.45));this.flash*=Math.exp(-this.dt*(this.fdec||3.2))}}
 night(T){return T>=CT.L?1:T>=CT.K?.62*ss(CT.K3-.6,CT.K4+.8,T):T>=CT.I3?0:.55*ss(28.6,30.2,T)}
 frame(){const W=this.W,st=this.st,c=this.cam;this.asp=W.cv.width/W.cv.height;const t=this.T,w1=wob(t,1,.8,0),w2=wob(t,1,.9,3),hh=c.hh||0,q=this.fx.sh*.030*(c.sk??1),e=[c.e[0]+w1[0]*hh+quake(t,0)*q,c.e[1]+w1[1]*hh+quake(t,5)*q,c.e[2]+w1[2]*hh],g=[c.t[0]+w2[0]*hh*1.2+quake(t,9)*q,c.t[1]+w2[1]*hh*1.2+quake(t,14)*q,c.t[2]+w2[2]*hh*1.2];
  const J=this.J;W.w={cloud:.3,dark:0,fog:0,bow:0,met:0};W.hour=17;W.step(this.dt);this.light();st.T=this.T;st.wt=this.wt;const A=[];for(const a of this.ext||[])A.push(a);if(this.N.on){this.novaStep(this.dt);A.push(this.N)}W.actors=A;
  st.jMir=this.jMir;st.refA=this.refA;st.acts=J.hid||this.jOff?[]:[Object.assign(J,{splat:null,crack:null}),...J.masks()];for(const a of st.acts){if(a!==J&&a.mesh===this.J.mesh&&(a===J.ms.F||a===J.ms.F2)){a.splat=this.splat;a.crack=this.crack;a.wl=null}}J.splat=this.splat;if(!this.B.off)st.acts.push(this.B);
  const f=nrm(sub(g,e)),ro=c.r||0,rt=nrm(cross(f,Math.abs(f[1])>.985?(c.up||[0,0,-1]):[0,1,0])),up0=cross(rt,f),up=add(mul(up0,C(ro)),mul(rt,S(ro)));W.focusA=c.fa?add(c.fa,O):add(AX,O);if(c.fz!==undefined){st.P.fz=c.fz;st.P.fk=c.fk??0}else st.P.fk=0;st.mirror=this.mir?1:0;W.rain=this.rain||[0,0];
  const cam={eye:add(e,O),tg:add(e,add(O,mul(f,len(sub(g,e))))),up,fov:c.f*(1-this.fx.pz*.6),near:c.near||.05,gc:c.gc?add(c.gc,O):undefined,near_:.55};st.sheetCam=cam;W.frame(cam)}
 camAt(k,u){const P=this.asp<1?1:0,c=CAMS[k](u,P,this);return c}
 // ---- 最初の飛行の道：タイトルのカメラがどこにいても、庭のまわりをゆったり回って、門から街へ
 road(){const e=this.e0,P=[e],R0=Math.hypot(e[0],e[2]+19.5);let b=Math.atan2(e[0],e[2]+19.5)-PI;b=Math.atan2(S(b),C(b));const s=b<0?-1:1;let n=0;// b：庭の奥からの角度
  if(Math.abs(b)>1.75){const d=Math.abs(b)-1.42;n=Math.max(1,Math.round(d/.40));for(let i=1;i<=n;i++){const k=i/n,q=(b-s*d*k)+PI,r=lerp(R0,6.6,SQ(k)*.6+k*.4);P.push([S(q)*r,lerp(e[1],3.0,k),-19.5+C(q)*r])}
   // 内がわへ、ゆるやかに折りかえす
   const x=P[P.length-1][0]<0?-1:1;P.push([x*5.5,2.9,-22.9],[x*3.4,2.8,-24.0],[x*1.35,2.72,-22.8],[x*.30,2.64,-19.4])}
  else{const x=e[0],z=e[2],d=[-x,0,-21.1-z],l=Math.hypot(d[0],d[2]);P.push([x+d[0]/l*2.6,lerp(e[1],2.9,.8),z+d[2]/l*2.6+.9]);P.push(z>-22.6?[x*.26+(x<0?-.2:.2),2.62,-18.4]:[x*.22,2.62,-20.2])}
  P.push([0,2.68,-14.2],[.22,2.02,-11.9],[.12,1.55,-9.6],[-.42,1.62,-6.6],[-1.06,1.36,-3.6],[-1.24,.86,-1.62],B0.e);const w=this.way=new Path(P);this.lA=n?w.S[Math.round(w.u[n]/w.u[w.n]*w.N)]:0;
  // 花びらのほうへ向きを変えはじめる時刻
  let t=FLY[0];if(n){const k=this.lA*.80/w.L;while(t<8&&FV((t-FLY[0])/(FLY[1]-FLY[0]))<k)t+=.02}this.tw=n?t:.35}
 // ---- 巨大な幻
 ghostStep(dt){const Z=this.J2,z=this.phS||5;Z.step(Math.min(dt,.05),null);Z.grow(z);Z.masks()}
 // ---- ノヴァ
 novaStep(dt){const N=this.N,n=this.nv;N.ry=n.yaw;N.step(dt*(this.slow??1),{t:this.T,parts:this.W.parts,night:0,eye:null});N.tx=N.tx||{};N.tx.cine={e:n.e,m:n.m,w:n.w}}
 dropStones(){if(!this.stones)return;const W=this.W,s=new Set(this.stones.map(q=>q.t));W.things=W.things.filter(t=>!s.has(t));this.stones=null}
 // ---- タオル：頭にかぶさる形。ふわっと落ちて、少し行きすぎてから、なじむ
 hcen(){const J=this.J,c=J.bn('head',[0,2.0,-.15]),m=J.headM;return{c,yaw:Math.atan2(m[8],m[10])}}
 // 頭をつつむ曲がり方。q は、まん中がふれてからの時間
 wrap(q,R){return(s,k)=>{const f=Math.min(s/R,1.50),a=-.42*Math.min(1,s/6)+.12*S(s*1.1+k*.7),z=q-s/26;return z<=0?a:a+(f-a)*(1-Math.exp(-6.4*z)*C(11*z))}}
 // ---- 描く：影を受けるもの、光るもの、いちばん上の絵
 solid(st,q){const g=st.g,P=this.P,pr=this.PG;
  // 水面
  if(!this.noW){const u=q.set(pr.wa,q.VP);g.uniform1f(u.uWt,this.wt);g.uniform1f(u.uMi,this.mir?this.mirK:0);g.uniform1f(u.uBr,this.refB);g.uniform4fv(u.uPo,this.po);g.uniform1f(u.uRw,this.refl??.34);const r=new Float32Array(24);this.rip.slice(-6).forEach((x,i)=>r.set(x.slice(0,4),i*4));g.uniform4fv(u.uRp,r);g.activeTexture(g.TEXTURE10);g.bindTexture(g.TEXTURE_2D,st.F.m.t);g.uniform1i(u.uRf,10);g.uniform4f(u.uRs,q.W,q.H,this.uAm*(1-this.op),this.calmW??1);g.uniform3fv(u.uGw,this.gw);g.disable(g.CULL_FACE);g.bindVertexArray(P.V.wa.a);g.drawArrays(g.TRIANGLES,0,P.V.wa.n)}
  if(this.roseA>0.02){const u=pr.rs.u;g.useProgram(pr.rs.p);g.uniformMatrix4fv(u.uVP,false,q.VP);g.uniform3f(u.uC,O[0],O[1]+(this.roseY??1.15),O[2]);g.uniform3fv(u.uEye,q.cam.eye);g.uniform1f(u.uT,this.T);g.uniform1f(u.uOp,this.op);g.uniform1f(u.uR,this.roseR??1.9);g.uniform1f(u.uA,this.roseA);g.uniform1f(u.uFi,this.fire);g.disable(g.CULL_FACE);g.bindVertexArray(P.V.ro.a);g.drawArrays(g.TRIANGLES,0,P.V.ro.n)}
  if(this.pet){const p=this.pet;P.obj3(st,q,'petal',M4.trs(add(p.p,O),p.q,[p.s,p.s,p.s]),{tr:1,sh:.3,line:.0022,gl:.25,key:p.key})}
  if(this.drop){const d=this.drop;P.obj3(st,q,'drop',M4.trs(add(d.p,O),d.q||I0,[d.s*(d.x||1),d.s,d.s*(d.x||1)]),{sh:0,line:.0030,gl:.8,key:d.key})}
  if(this.flower){const f=this.flower;P.obj3(st,q,'flower',M4.trs(add(f.p,O),f.q,[f.s,f.s,f.s]),{tr:.35,sh:f.sh??.6,line:f.l??.0020,key:f.key,wl:f.wl})}
  if(this.towelOn&&!this.towelHide){const V=this.cloth.pack(),m=P.obj.towel;g.bindBuffer(g.ARRAY_BUFFER,m.b);g.bufferSubData(g.ARRAY_BUFFER,0,V);P.obj3(st,q,'towel',M4.id(),{kind:1,tr:.35,sh:.7,line:.0024})}}
 glow(st,q){const g=st.g,P=this.P,pr=this.PG,X=q.V,ux=[X[0],X[4],X[8]],uy=[X[1],X[5],X[9]];if(this.phA>.004){const Z=this.J2;st.ghost(q,[Z,...Z.masks()],{ph:[this.phA,this.phY??0,this.phH??15,0],c1:[.012,.002,.018],c2:[.78,.05,.10],c3:[1.25,.42,.16]})}g.enable(g.BLEND);g.depthMask(false);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
  if(this.uAm>0&&!this.noW){let u=q.set(pr.cu,q.VP);g.uniform1f(u.uWt,this.wt);g.uniform1f(u.uUp,this.up);g.uniform1f(u.uAm,this.uAm*(1-this.op));g.uniform3fv(u.uGw,this.gw);g.bindVertexArray(P.V.cu.a);g.drawArrays(g.TRIANGLES,0,P.V.cu.n);
   u=q.set(pr.dr,q.VP);g.uniform3fv(u.uX,ux);g.uniform3fv(u.uY,uy);g.uniform1f(u.uWt,this.wt);g.uniform1f(u.uUp,this.up);g.uniform1f(u.uAm,this.uAm*(1-this.op));g.uniform1f(u.uDz,.0085*(this.dz||1));const l=st.look,s=[0,1,2].map(i=>Math.min(1.1,l.ambT[i]*.55+l.sunC[i]*.28+.12));g.uniform3f(u.uCl,...s);g.uniform3fv(u.uGw,this.gw);g.bindVertexArray(P.em);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,300)}
  const L=[];for(const c of this.rings||[])L.push(c);if(L.length){const p=pr.mc;g.useProgram(p.p);g.uniformMatrix4fv(p.u.uVP,false,q.VP);P.quads(P.I.mc,L,c=>{const s=c.s,x=c.x||[1,0,0],y=c.y||[0,0,-1];return[c.p[0]+O[0],c.p[1]+O[1],c.p[2]+O[2],x[0]*s,x[1]*s,x[2]*s,y[0]*s,y[1]*s,y[2]*s,...c.c,c.a??1,...(c.d||[.9,.1,.3]),c.k||0,c.t??this.T,c.pr??1,c.sd||0,c.fl||0]})}
  if((this.beams||[]).length){const p=pr.bm;g.useProgram(p.p);g.uniformMatrix4fv(p.u.uVP,false,q.VP);g.uniform3fv(p.u.uEye,q.cam.eye);P.quads(P.I.bm,this.beams,b=>[b.a[0]+O[0],b.a[1]+O[1],b.a[2]+O[2],b.b[0]+O[0],b.b[1]+O[1],b.b[2]+O[2],...b.c,b.o??1,b.w0,b.w1??b.w0,this.T,b.sd||0])}
  if(this.ball>0){const p=pr.ob,u=p.u,b=this.ballP||[0,13.4,1.95];g.useProgram(p.p);g.uniformMatrix4fv(u.uVP,false,q.VP);g.uniform3f(u.uC,b[0]+O[0],b[1]+O[1],b[2]+O[2]);g.uniform3fv(u.uX,ux);g.uniform3fv(u.uY,uy);g.uniform1f(u.uR,this.ball);g.uniform1f(u.uT,this.T);g.uniform1f(u.uA,this.ballA??1);g.uniform3f(u.uC1,1,.52,.74);g.uniform3f(u.uC2,.80,.10,.42);g.uniform3f(u.uC3,.34,.08,.62);g.bindVertexArray(P.em);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
  this.fires(q,ux,uy);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA)}
 fires(q,ux,uy){const g=this.W.g,p=this.PG.fw;if(!this.fw.length)return;g.useProgram(p.p);g.uniformMatrix4fv(p.u.uVP,false,q.VP);g.uniform1f(p.u.uPx,q.H/q.W);for(const f of this.fw){const t=this.T-f.t;if(t<0||t>4.4)continue;g.uniform3fv(p.u.uX,f.x||ux);g.uniform3fv(p.u.uY,f.y||uy);g.uniform4f(p.u.uP,f.p[0]+O[0],f.p[1]+O[1],f.p[2]+O[2],f.r);g.uniform4f(p.u.uK,t,f.k,f.sd,1);g.uniform3fv(p.u.uCa,f.a);g.uniform3fv(p.u.uCb,f.b);g.uniform1f(p.u.uA,f.o??1);g.bindVertexArray(this.P.em);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,(f.n||240)*12)}}
 // 目の前をおおうタオル
 last(st,q){const s=this.sheet;if(!s)return;const g=st.g,V=q.V,c=q.cam.eye,f=[-V[2],-V[6],-V[10]],x=[V[0],V[4],V[8]],y=[V[1],V[5],V[9]],d=.30,h=d/q.PJ[5],w=d/q.PJ[0];const P=add(c,mul(f,d)),M=[...mul(x,w),0,...mul(y,h),0,...mul(f,-1),0,...P,1];g.depthMask(true);g.disable(g.DEPTH_TEST);const m=this.P.obj.sheet,V2=m.V;let o=0;const nu=16,nv=26,k=s.k,t=this.T,uv=.90*Math.min(1,.56/this.asp),pt=(a,b)=>{const u=a*2-1,v=b*2-1;const lag=.16*(u*u)+.05*S(u*5+t*7);let Y=(s.up?lerp(-.02,3.05,k):lerp(3.1,-.02,k))+v*1.62+lag*(s.up?-1:1);const wv=S(v*4.4-t*9+u*1.6)*.022+S(u*6+v*2.4+t*5)*.014;return[u*1.35+.05*S(v*3+t*6),Y,wv*(s.w??1)]},N=(a,b)=>{const e=.01,p=pt(a,b),px=pt(a+e,b),py=pt(a,b+e);return nrm(cross([(px[0]-p[0])*w,(px[1]-p[1])*h,px[2]-p[2]],[(py[0]-p[0])*w,(py[1]-p[1])*h,py[2]-p[2]]))},T=(a,b)=>{const p=pt(a,b),n=N(a,b);V2[o++]=p[0];V2[o++]=p[1];V2[o++]=p[2];V2[o++]=n[0]/w;V2[o++]=n[1]/h;V2[o++]=n[2];V2[o++]=1;V2[o++]=1;V2[o++]=1;V2[o++]=1;V2[o++]=a*.62+.19;V2[o++]=b*uv+.03};
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i/nu,b=(i+1)/nu,e=j/nv,z=(j+1)/nv;T(a,e);T(b,e);T(b,z);T(a,e);T(b,z);T(a,z)}g.bindBuffer(g.ARRAY_BUFFER,m.b);g.bufferSubData(g.ARRAY_BUFFER,0,V2);g.disable(g.BLEND);this.P.obj3(st,q,'sheet',M,{kind:1,sh:0,tr:s.tr??.2,key:s.key||nrm(add(add(mul(f,-.75),mul(y,.55)),mul(x,.35))),wl:s.wl});g.enable(g.BLEND);g.enable(g.DEPTH_TEST);g.depthMask(false)}
 spr(tx,b,r,c){const g=this.W.g,p=this.PG.sp;g.useProgram(p.p);g.uniform4f(p.u.uB,...b);g.uniform4f(p.u.uR,...r);g.uniform4f(p.u.uC,...(c||[1,1,1,1]));g.activeTexture(g.TEXTURE10);g.bindTexture(g.TEXTURE_2D,tx);g.uniform1i(p.u.uT,10);g.bindVertexArray(this.P.em);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
 // 画面のいちばん上：前の絵のとけこみ、文字、ふきだし、題字
 overlay(st,q){const T=this.T,a=this.asp,m=q.VP,at=p=>{const w=[p[0]+O[0],p[1]+O[1],p[2]+O[2]],z=m[3]*w[0]+m[7]*w[1]+m[11]*w[2]+m[15];return[(m[0]*w[0]+m[4]*w[1]+m[8]*w[2]+m[12])/z,(m[1]*w[0]+m[5]*w[1]+m[9]*w[2]+m[13])/z,z]};
  if(this.shot&&T<1.1)this.spr(this.shot,[0,0,1,1],[0,0,1,1],[1,1,1,1-SQ(T/1.1)]);if(this.lb)this.blowDraw(q);
  const pop=(x)=>x<=0?0:x<.16?1+2.2*Math.pow(x/.16-1,3)+1.2*Math.pow(x/.16-1,2):1;
  for(const w of this.wd){const u=T-w.t;if(u<0||u>w.d)continue;let[x,y]=w.xy||at(w.p).slice(0,2);const k=pop(u)*w.s*(a<1?1:.80),al=(w.a??1)*(1-sm((u-w.d+.22)/.22));const hx=k/a*.5*(a<1?a*1.0:1),hy=hx*a*170/512;x=cl(x+(w.dx||0),-1+hx,1-hx);y+=(w.dy||0)+.03*u;const X=(w.id%2)*.5,Y=PWY(w.id)/PH;this.spr(this.pics,[x,y,hx,hy],[X,Y,X+.5,Y+170/PH],[1,1,1,al])}
  for(const b of this.bub){const u=T-b.t;if(u<0||u>b.d)continue;let[x,y]=at(b.p());const k=pop(u)*(1-ein((u-b.d+.18)/.18))*(b.s||1),hx=(a<1?.30:.30/a*.80)*k,hy=hx*a;x=cl(x+(b.dx||0),-1+hx*1.02,1-hx*1.02);y=cl(y+(b.dy||0)+hy+.012*S(T*3+b.id),-1,1-hy);const X=(b.id%4)*.25,Y=(512+(b.id>>2)*256)/PH;this.spr(this.pics,[x,y,hx,hy],[X,Y,X+.25,Y+256/PH])}
  if(this.glint>.01){const[x,y]=at(this.ft),h=(a<1?.34:.40)*this.glint;this.spr(this.glT,[x,y,h/a,h],[0,0,1,1],[1,1,1,Math.min(1,this.glint*1.6)])}
  if(this.lg)this.logoDraw(q);if(this.eyes>0)this.spr(this.eyeT,[0,a<1?.02:.0,a<1?.62:.62/a*.62,(a<1?.62:.62/a*.62)*a*.5],[0,0,1,1],[1,1,1,this.eyes])}
 // 題字：花びらの行き先を、本物のロゴから読みとる
 async logoPrep(){try{const sv=$('.lw .logo2',Title.el);if(!sv)return;const c=sv.cloneNode(true),G=$$('.lt,.lt>*,.lgl *,.wr_ *',sv);c.setAttribute('xmlns','http://www.w3.org/2000/svg');c.setAttribute('width',700);c.setAttribute('height',330);const cs=['fill','stroke','stroke-width','opacity','stroke-linejoin','stroke-linecap','paint-order'],A=$$('*',sv),B=$$('*',c);A.forEach((e,i)=>{const s=getComputedStyle(e);if(B[i]&&B[i].style)for(const k of cs)B[i].style.setProperty(k,s.getPropertyValue(k))});for(const t of $$('text,textPath',c))t.remove();const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(c));await im.decode();const x=document.createElement('canvas');x.width=350;x.height=165;const g=x.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,350,165);const d=g.getImageData(0,0,350,165).data,L=[];for(let j=0;j<165;j+=1)for(let i=0;i<350;i+=1){const k=(j*350+i)*4;if(d[k+3]>150)L.push([i/350,j/165,d[k]/255,d[k+1]/255,d[k+2]/255])}this.lgp=L.length>200?L:null}catch(e){this.lgp=null}}
 // 花びらを、題字の形にならべる
 logoSet(n0){const L=this.lgp;if(!L)return null;const e=$('.lw .logo2',Title.el);if(!e)return null;const r=e.getBoundingClientRect(),b=gEl.getBoundingClientRect(),n=Math.min(n0,L.length),v=new Float32Array(n*8);let s=7;const R=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<n;i++){const p=L[Math.floor(R()*L.length)],x=(r.left-b.left+p[0]*r.width)/b.width*2-1,y=1-(r.top-b.top+p[1]*r.height)/b.height*2;v.set([x,y,p[0],0,Math.min(1,p[2]*1.02+.03),Math.min(1,p[3]*1.02+.02),Math.min(1,p[4]*1.02+.03),1],i*8)}const g=this.W.g,a=g.createVertexArray();g.bindVertexArray(a);const q=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,q);g.bufferData(g.ARRAY_BUFFER,v,g.STATIC_DRAW);for(const l of[0,1]){g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,32,l*16);g.vertexAttribDivisor(l,1)}g.bindVertexArray(null);return{a,b:q,n,t:this.T,z:Math.max(.0078,r.width/b.height*.0165)}}
 logoGo(){if(!this.lg)this.lg=this.logoSet(2600)}
 // はじまり：題字が花びらになって、風に舞う
 blowGo(){if(!this.lb)this.lb=this.logoSet(2200)}
 blowDraw(q){const g=this.W.g,l=this.lb,p=this.PG.lg,u=this.T-l.t;if(u>4.9){g.deleteVertexArray(l.a);g.deleteBuffer(l.b);this.lb=null;return}g.useProgram(p.p);g.uniform1f(p.u.uMd,1);g.uniform4f(p.u.uK,0,u,l.z,1);g.uniform2f(p.u.uAs,q.W/q.H,1);g.uniform4f(p.u.uO,0,0,0,0);g.bindVertexArray(l.a);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,l.n);g.bindVertexArray(null)}
 logoEnd(){const g=this.W.g;for(const k of['lg','lb'])if(this[k]){g.deleteVertexArray(this[k].a);g.deleteBuffer(this[k].b);this[k]=null}}
 logoDraw(q){const g=this.W.g,l=this.lg,p=this.PG.lg,u=this.T-l.t,k=cl(u/(l.dur||2.1))*1.36;g.useProgram(p.p);g.uniform1f(p.u.uMd,0);g.uniform4f(p.u.uK,k,u,l.z,l.al??1);g.uniform2f(p.u.uAs,q.W/q.H,1);g.uniform4f(p.u.uO,...(l.o||[0,.25,.9,.45]));g.bindVertexArray(l.a);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,l.n);g.bindVertexArray(null)}
}
// ---------- 場面ごとの光、演技、カメラ ----------
const LIGHTS=[[1.4,6.4,'gold'],[19.1,.7,'hush'],[26.4,2.5,'rage'],[bt(7),1.7,'doom'],[47.35,1.5,'after'],[CT.K,.001,'sunset'],[64.2,4.2,'dusk'],[CT.L,.001,'night']];
const SUNS=[[.8,6.6,[-.56,.36,.74]],[CT.E,0,[-.40,.25,.87]],[CT.F2,0,[-.30,.34,.88]],[CT.G1,0,[-.55,.42,.72]],[CT.G2,0,[-.34,.60,.72]],[CT.G5,0,[.16,.62,.76]],[CT.G7,0,[-.30,.62,.72]],[CT.I3,1.2,[-.52,.66,-.42]],[CT.K,0,[-.50,.150,.85]],[CT.K2,0,[-.86,.17,.48]],[CT.K3,0,[-.50,.06,.85]],[65.6,2.6,[-.50,-.05,.85]],[CT.L,0,[-.42,-.30,-.86]]];
const bx=(k)=>x=>back(x,k);
// とび上がる高さ、回りながら昇る角度
const leapH=T=>T<CT.G2?Math.max(0,(T-31.30))*150:lerp(52,0,Math.pow(cl((T-CT.G2)/.31),1.35)),riseH=T=>1.5+11.5*eoutq((T-CT.G3)/1.35);
const SCENE=[
 [17.35,.6,t=>POSES.notice(t)],[19.2,.8,t=>POSES.up(t)],[22.4,.05,t=>POSES.stiffL(t)],
 [26.15,1.7,t=>POSES.bow(t)],[28.05,1.0,t=>POSES.cover(t),bx(.9)],
 [R1-.03,.12,t=>POSES.tear(t),bx(1.5)],[30.92,.26,t=>POSES.coil(t)],[31.26,.16,(t,e,F)=>POSES.over(t,leapH(F.T))],
 [CT.G2+.26,.07,t=>POSES.slam(t),bx(1.2)],
 [CT.G3-.01,.01,(t,e,F)=>{const o=POSES.soar(t,riseH(F.T)),u=cl((F.T-CT.G3)/1.40);return{...o,yw:-TAU*2*Math.pow(1-u,2.6)}}],
 ...[0,1,2,3].map(i=>[bt(12+i)-.10,i?.17:.12,(t,e,F)=>POSES.cond(t,i,11+1.4*Math.exp(-Math.max(0,F.T-bt(12+i))*7)),bx(1.6)]),
 [bt(16)-.02,.20,t=>POSES.crown(t),bx(1.3)],
 [CT.G7-.01,.01,t=>POSES.glare(t,0)],[bt(25)-.05,.12,t=>POSES.glare(t,1),bx(1.6)],[CT.G8-.16,.10,t=>POSES.draw(t)],[CT.G8+.02,.13,t=>POSES.aim(t),bx(2.0)],
 [48.0,1.0,t=>POSES.slump(t)],[CT.J-.02,.01,(t,e,F)=>POSES.rub(t,F.rw||0,F.rb||0)],[55.35,.22,t=>POSES.jolt(t),bx(1.6)],[55.98,.36,t=>POSES.shine(t),bx(1.5)],
 [CT.K-.02,.01,t=>POSES.sit(t)],[61.3,.5,t=>POSES.aside(t)],[62.95,.3,t=>POSES.laugh(t),bx(1.4)],[CT.K3,.5,t=>POSES.tower(t)],[CT.K4-.03,.4,t=>POSES.laugh(t)],[CT.K5-.02,.01,t=>POSES.offer(t)],
 [CT.L-.02,.01,t=>POSES.hill(t)],[71.55,.5,(t,e)=>({...POSES.hillUp(t),bud:e>.48?1:0}),bx(1.3)],[74.0,.8,t=>POSES.hill(t)],[CT.L2b-.02,.01,t=>POSES.hillJoy(t)],[CT.L2c-.02,.01,t=>POSES.hill(t)]];
SCENE.sort((a,b)=>a[0]-b[0]);
POSES.tower=t=>{const o=POSES.sit(t);return{...o,hips:[-.08,.18,.02],spine:[.02,.24,.03],chest:[.0,.34,.03],neck:[-.04,.36,0],head:[-.12,.52,.05]}};
// 顔を近づけて、にらみつける → 首をかしげる
POSES.glare=(t,k)=>{const o=POSES.aim(t,.4),b=bre(t*1.6,.06);return{...o,hips:[.10,.40,.02],spine:[.12,.10,.02],chest:[.12+b*.1,.12,-.04],neck:[.04,-.26,.02],head:k?[.10,-.44,-.30]:[.26,-.30,.14],R:{t:[-6.8,20.4,-3.6],d:[.30,.62,.72],n:[.9,-.2,.3],k:CLAW,p:[-.7,-.3,-1],s:1.24}}};
// 指さす前に、うでを引く
POSES.draw=t=>{const o=POSES.aim(t,.4);return{...o,root:[-.2,-3.6,-1.0],hips:[.02,.30,.02],spine:[.02,-.10,.02],chest:[-.02,-.22,.02],head:[.18,-.10,.10],R:{t:[-6.4,22.8,-1.6],d:[.25,.55,.80],n:[.95,-.1,-.1],k:[-.05,.0,1.42,1.62,-.4],p:[-.9,-.2,-.9],s:1.26}}};
const MIXC=(a,b,k)=>({e:lerp3(a.e,b.e,k),t:lerp3(a.t,b.t,k),f:lerp(a.f,b.f,k),r:lerp(a.r||0,b.r||0,k),hh:lerp(a.hh||0,b.hh||0,k),fz:a.fz===undefined?b.fz:b.fz===undefined?a.fz:lerp(a.fz,b.fz,k),fk:lerp(a.fk||0,b.fk||0,k)}),ang=(a,b,k)=>a+Math.atan2(S(b-a),C(b-a))*k,fd=(y,p)=>[S(y)*C(p),S(p),C(y)*C(p)],face=F=>mul(F.J.eye(0),ZS),ypOf=d=>[Math.atan2(d[0],d[2]),Math.atan2(d[1],Math.hypot(d[0],d[2]))];
// 柱（AX）のまわりを回るカメラ。a は正面（-z）から
const orb=(a,R,h)=>[AX[0]-S(a)*R,h,AX[2]-C(a)*R];
const B0={e:[-1.22,.575,-.40],t:[.03,-1.30,1.75]},CAMS={
 // 1 花びらを追って、庭から街へ。ひとつづきの飛行
 A(u,P,F){const k=FV((u-FLY[0])/(FLY[1]-FLY[0])),L=F.way.L,l=L*k,c=Title.cam(F.t0+u),dl=sub(sub(c.eye,O),F.e0),e=add(F.way.len(l),mul(dl,1-sq(0,3.4,u)));
  // 見る向き：はじめは庭のまん中、だんだん先を行く花びらへ、最後は水面へ
  const e1=add(F.way.len(F.lA?F.lA-1.6*Math.log(1+Math.exp((F.lA-l)/1.6)):0),dl),[y0,p0]=ypOf(sub(sub(c.tg,O),e1)),ld=F.way.len(Math.min(L,l+3.0)),[y1,p1]=ypOf(sub(ld,F.way.len(Math.min(l,L-.02)))),[y2,p2]=ypOf(sub(B0.t,B0.e)),w=sq(F.tw,F.tw+3.55,u),z=sq(4.9,8.95,u);
  let y=ang(y0,ang(y1,y2,z),w),p=lerp(p0,lerp(p1*.80-.05,p2,z),w);
  return{e,t:add(e,mul(fd(y,p),3)),f:lerp(lerp(F.f0,P?1.02:.84,sq(.3,4.6,u)),P?1.02:.70,sq(5.2,8.95,u))+.07*S(PI*sq(1.2,8.6,u)),fz:2.2,fk:0,gc:[e[0]*.4,0,e[2]+2.6]}},
 // 2 水面。姿がぽわーっとうかび、見上げると、いる
 B(u,P){const d=sq(0,3.6,u),k=sq(3.5,6.3,u),o=sq(5.4,7.6,u);const a={e:add(B0.e,mul([.03,-.03,.05],d)),t:B0.t,f:P?1.02:.70},b=P?{e:[-1.38,.50,-.46],t:[.04,1.66,1.78],f:1.12}:{e:[-1.40,.50,-.95],t:[.05,1.42,1.75],f:.92},c=P?{e:[-1.54,.62,-.36],t:[.02,1.72,1.80],f:1.05}:{e:[-1.68,.66,-.95],t:[.09,1.58,1.78],f:.92};const q=MIXC(MIXC(a,b,k),c,o);return{...q,r:-.04*S(PI*k),hh:.002,fz:2.6,fk:.0}},
 // 3 目のアップから、手前の小鳥へピントが移る
 C(u,P,F){const k=eio((u-.30)/1.45),rk=sm((u-1.45)/.45),f=F.fc=F.fc||face(F);const a=P?{e:[f[0]-.16,f[1]-.20,f[2]-.98],t:[f[0]+.01,f[1]-.02,f[2]],f:.56}:{e:[f[0]-.18,f[1]-.18,f[2]-1.0],t:[f[0]+.03,f[1]-.02,f[2]],f:.44},b=P?{e:[.13,1.90,-1.22],t:[-.02,2.04,.45],f:.76}:{e:[.24,1.88,-1.30],t:[.06,2.03,.45],f:.56};const q=MIXC(a,b,k);return{...q,hh:.002,fz:lerp(lerp(1.0,2.45,k),1.20,rk),fk:lerp(.85,1.25,rk)}},
 // 4 真上から、白いものといっしょに落ちていく
 D(u,P,F){const f=F.fc||face(F),y=F.camY,k=sm(u/2.4);const a=lerp(.55,-.50,k);return{e:[lerp(.24,f[0],k),y,lerp(1.05,f[2]-.02,k)],t:[f[0]+(1-k)*.04,0,f[2]+.0],up:[S(a),0,-C(a)],f:P?lerp(.92,.74,k):lerp(.74,.62,k),hh:.0015,fz:F.drop?lerp(3.2,Math.max(.42,F.camY-F.drop.p[1]),ss(20.3,20.9,F.T)):3.2,fk:lerp(.22,.62,ss(20.4,21.2,F.T))}},
 // 5 左右対称。だれも動かない
 E(u,P){return P?{e:[0,2.02,-7.0],t:[0,1.72,1.95],f:.60,fz:9,fk:.5}:{e:[0,1.96,-6.8],t:[0,1.72,1.95],f:.42,fz:9,fk:.5}},
 E2(u,P,F){const f=F.f1||(F.f1=face(F));return{e:[f[0]-.02,f[1]+.04,f[2]-1.28],t:[f[0],f[1]-.015,f[2]],f:P?.50:.40,fz:1.24,fk:1.1}},
 // 6 うなだれた横顔。光が消えていく
 F(u,P,F){const k=SQ(u/2.3),f=[0,2.60,2.02];return P?{e:lerp3([f[0]-1.02,f[1]-.62,f[2]-1.62],[f[0]-.62,f[1]-.66,f[2]-1.36],k),t:[f[0]+.03,f[1]+lerp(-.06,.00,k),f[2]],f:.78,fz:1.6,fk:.30}:{e:lerp3([f[0]-1.35,f[1]-.60,f[2]-1.75],[f[0]-.85,f[1]-.64,f[2]-1.5],k),t:[f[0]+.12,f[1]-.02,f[2]],f:.60,fz:1.8,fk:.30}},
 // 指のあいだの目へ、すいこまれる（うしろの時計台が、せまってくる）
 F2(u,P,F){const g0=face(F),g=F.fs=F.fs?lerp3(F.fs,g0,1-Math.exp(-(F.dt||.03)*6)):g0,k=SQ(u/1.95),z=ein((u-1.25)/.92),d=lerp(1.45,5.0,k),h=lerp(.40,.55,k)*(P?1:.74),d2=lerp(d,3.1,z),h2=lerp(h,P?.235:.17,z);return{e:[g[0]+.05,g[1]-.10+.18*k,g[2]-d2],t:[g[0],g[1]+lerp(-.10,.02,k),g[2]],f:2*Math.atan(h2/d2),hh:.002*k,r:.035*z*S(u*9),fz:d2,fk:lerp(.8,.22,k),sk:.35}},
 // 7 仮面を引きはがす。カメラがふきとばされる
 G1(u,P,F){const k=eoutq(u/.62),w=eio((u-.55)/.65),f=[.26,2.09,2.84];const a={e:[f[0]+.26,f[1]+.06,f[2]-1.02],t:[f[0]-.02,f[1]+.02,f[2]],f:P?.80:.66},b=P?{e:[1.28,.46,.92],t:[-.14,1.66,3.5],f:1.10}:{e:[1.45,.50,.95],t:[-.20,1.50,3.5],f:.92};const q=MIXC(a,b,k);return{...q,e:add(q.e,mul([.18,.02,-.06],w)),t:add(q.t,[0,3.3*Math.pow(cl((u-1.02)/.22),1.6),.6*cl((u-1.02)/.22)]),r:lerp(.20,-.13,k)-.05*w,hh:.006,fz:2.0,fk:.10}},
 // 地面すれすれ。着地と、杖の一撃
 G2(u,P){const k=eoutq((u-.31)/.55),w=sm((u-.31)/1.6),a=lerp(-.30,-1.06,w),R=lerp(P?2.35:2.5,P?2.95:3.1,k)+.30*w;return{e:orb(a,R,lerp(.17,.62,w)),t:[AX[0],lerp(1.45,1.18,k)+.30*w,AX[2]],f:P?1.18:.98,r:lerp(-.06,.07,w),hh:.004}},
 // らせんを描いて、いっしょに舞い上がる
 G3(u,P,F){const k=SQ(cl(u/1.9)*.5+.18)*1.08,a=lerp(-.55,-3.55,k),h=riseH(F.T)*ZS;return{e:orb(a,P?3.05:3.35,lerp(.45,2.3,k)+h*.45),t:[AX[0],1.72+h,AX[2]],f:P?1.14:.94,r:lerp(.12,-.10,k),hh:.004}},
 // 指揮者。拍ごとに、少しずつ寄る
 G4(u,P,F){const n=Math.min(3,Math.floor(u/BT)),q=(n+eoutq((u-n*BT)/.30))/4,s=[-.62,.50,-.34,.18][n],a0=n?[-.62,.50,-.34,.18][n-1]:-.95,a=lerp(a0,s,eoutq((u-n*BT)/.34))*.75;const h=1.14;return{e:orb(a,lerp(P?3.55:3.9,P?2.75:3.1,q),lerp(1.15,1.9,q)),t:[AX[0],1.98+h,AX[2]],f:P?1.02:.80,r:lerp(-.08,.08,(n%2)?1-cl((u-n*BT)/BT):cl((u-n*BT)/BT)),hh:.003}},
 // 足もとから、天までつづく魔法の塔を見上げる
 G5(u,P){const k=sm(u/1.6);return P?{e:[AX[0]+.95-.15*k,.20,AX[2]-1.30+.25*k],t:[AX[0]-.02,lerp(4.0,9.2,k),AX[2]+.02],f:1.34,r:lerp(-.10,.10,k),hh:.004}:{e:[AX[0]+1.15,.22,AX[2]-1.5],t:[AX[0]-.02,lerp(4.0,9.4,k),AX[2]],f:1.26,r:lerp(-.12,.10,k),hh:.004}},
 // 街のむこうから。時計台のうしろに、巨大な幻が立ち上がる
 G6(u,P){const k=sm(u/1.6);return P?{e:lerp3([-1.3,2.45,-11.9],[-2.0,2.95,-13.9],k),t:lerp3([.45,7.9,8],[.35,8.9,8],k),f:1.04,hh:.004,r:-.025}:{e:lerp3([-1.6,2.5,-12.6],[-2.5,3.0,-14.8],k),t:lerp3([.45,9.3,8],[.4,10.4,8],k),f:.92,hh:.004,r:-.025}},
 // 目が燃える
 G7(u,P,F){const g0=face(F),g=F.fs=F.fs?lerp3(F.fs,g0,1-Math.exp(-(F.dt||.03)*9)):g0,n=u<BT?0:1,z=eoutq((u-n*BT)/.25),d=(P?1.30:1.45)-(n?.44:.20)*z;return{e:[g[0]+(n?-.22:.30),g[1]-.24,g[2]-d],t:[g[0]+(n?.02:-.02),g[1]+.03,g[2]],f:P?.70:.54,r:(n?.16:-.16)*(.6+.4*z),hh:.003,fz:d,fk:.7}},
 // 小鳥は、毛づくろい
 G7b(u,P){const k=sm(u/.9);return P?{e:[.40,1.97,-1.04+.03*k],t:[-.10,1.97,.38],f:.70,fz:1.10,fk:1.5}:{e:[.50,1.97,-1.10+.05*k],t:[.05,1.94,.4],f:.44,fz:1.18,fk:1.5}},
 // 指先が、つきつけられる
 G8(u,P){const w=eoutq((u-.04)/.22),D=AX[2]-1.95;const a=P?{e:[-1.90,2.02,1.05],t:[.06,2.52,AX[2]],f:1.02}:{e:[-2.1,2.0,.9],t:[.06,2.45,AX[2]],f:.82},b=P?{e:[-1.40,2.34,-.92+D],t:[-.01,2.17,1.08+D],f:1.10}:{e:[-1.42,2.28,-.95+D],t:[.12,2.08,1.0+D],f:.76};const q=MIXC(a,b,w);return{...q,r:lerp(.10,-.05,w),hh:.004,fz:3.0,fk:.30}},
 // 8 指先。色が消え、音も消える
 H(u,P,F){const h=F.ft||[.1,1.95,3.0],k=u/1.7;return P?{e:[h[0]-.13+.02*k,h[1]+.17,h[2]-1.02+.06*k],t:[h[0]-.07,h[1]+.29,h[2]+1.0],f:.80,fz:1.1,fk:.22}:{e:[h[0]-.18+.02*k,h[1]+.15,h[2]-1.06+.06*k],t:[h[0]-.03,h[1]+.24,h[2]+1.0],f:.60,fz:1.1,fk:.22}},
 // 9 天から、ノヴァ。玉をつきぬけ、魔法の輪をぜんぶくぐって
 N(u,P,F){const p=sub(F.N.pos,O),b=ss(.62,.92,u),a={e:add(p,P?[.78,-1.35,-1.75]:[1.0,-1.25,-1.9]),t:add(p,[.0,.62,.05]),f:P?.86:.68},c={e:[.42,Math.max(4.6,p[1]+lerp(2.9,1.9,ss(.9,1.6,u))),AX[2]-.62],t:[.02,p[1]-2.2,AX[2]+.12],f:P?1.02:.92};const q=u<.60?a:c;return{...q,r:u<.60?-.22+.3*u:.16-.22*(u-.6),hh:.004,sk:.5}},
 // 10 ふぁさっ
 I(u,P,F){const k=sm(u/2.2),D=AX[2];return P?{e:lerp3([-1.05,2.52,D-2.75],[-.92,2.56,D-2.62],k),t:[.06,2.42,D-.15],f:.84,hh:.002,fz:2.7,fk:.35}:{e:lerp3([-1.35,2.45,D-2.9],[-1.15,2.5,D-2.75],k),t:[.15,2.35,D-.2],f:.66,hh:.002,fz:2.9,fk:.35}},
 // 玉が、風船のようにしぼんでいく
 I3(u,P){const k=SQ((u-.75)/1.5);return P?{e:[-1.75,lerp(1.15,1.75,k),-4.9],t:lerp3([.06,4.75,2.0],[.02,2.32,2.0],k),f:lerp(1.10,.80,k),hh:.002}:{e:[-3.2,lerp(1.2,1.7,k),-4.6],t:lerp3([.2,3.7,2.2],[.1,2.15,2.2],k),f:lerp(.92,.62,k),hh:.002}},
 // 11 ごしごし、あわあわ
 J(u,P){const D=AX[2],q=u<2.55?(P?{e:[-1.02,2.52,D-2.95],t:[.03,2.52,D],f:.80}:{e:[-1.45,2.5,D-3.2],t:[.12,2.50,D],f:.62}):(P?{e:[1.18,2.86,D-2.62],t:[-.02,2.52,D],f:.80}:{e:[1.45,2.85,D-2.9],t:[-.05,2.50,D],f:.60});return{...q,e:add(q.e,mul([u<2.55?.12:-.14,.04,.24],SQ(u<2.55?u/2.55:(u-2.55)/2.65)*.8+.2*(u<2.55?u/2.55:(u-2.55)/2.65))),hh:.002,fz:3.0,fk:.30}},
 J2(u,P){const k=eoutq((u-.06)/.55),z=sq(.9,1.6,u),D=AX[2];return P?{e:lerp3(lerp3([-.70,2.60,D-2.0],[-1.0,2.15,D-3.25],k),[-.52,2.45,D-2.15],z),t:lerp3([.05,lerp(2.72,2.42,k),D],[.03,2.62,D],z),f:lerp(lerp(.80,.94,k),.80,z),hh:.002,fz:2.6,fk:.22}:{e:lerp3(lerp3([-.9,2.6,D-2.3],[-1.3,2.15,D-3.5],k),[-.7,2.45,D-2.4],z),t:[.05,lerp(2.65,2.45,k),D],f:lerp(lerp(.62,.76,k),.62,z),hh:.002,fz:2.8,fk:.22}},
 // 12 夕日とふたり
 K(u,P){const k=sm(u/3.4);return P?{e:lerp3([.95,.80,-3.55],[.72,.92,-3.30],k),t:lerp3([-1.42,1.20,.02],[-1.42,1.14,.02],k),f:.78,hh:.002,fz:4.2,fk:.2}:{e:lerp3([1.15,.80,-3.9],[.9,.92,-3.6],k),t:[-1.55,1.12,.10],f:.54,hh:.002,fz:4.6,fk:.2}},
 K2(u,P){const k=sm(u/3.8);return P?{e:lerp3([-5.25,1.06,-1.0],[-5.10,1.00,-.15],k),t:[-1.45,1.30,-.08],f:.98,hh:.002,fz:3.0,fk:.45}:{e:lerp3([-4.7,1.10,-.7],[-4.2,1.08,.35],k),t:[-1.45,1.02,-.02],f:.58,hh:.002,fz:3.1,fk:.45}},
 // 一番星
 K3(u,P){const k=eio((u-.25)/1.1);const a=P?{e:[-.35,1.05,-3.1],t:[-1.35,1.45,.1],f:.86}:{e:[-.35,1.05,-3.4],t:[-1.25,1.35,.1],f:.58},b=P?{e:[-.62,1.02,-2.95],t:[-.86,3.60,9.2],f:.66}:{e:[-.55,1.10,-2.9],t:[-.6,3.45,9.2],f:.40};return{...MIXC(a,b,k),hh:.002,fz:lerp(3.4,12,k),fk:.4}},
 K4(u,P){const k=sm(u/1.5);return P?{e:lerp3([-4.45,1.22,-2.10],[-4.10,1.20,-1.75],k),t:[-1.42,1.22,-.10],f:.98,hh:.002,fz:2.7,fk:.5}:{e:lerp3([-4.1,1.30,-1.7],[-3.7,1.28,-1.2],k),t:[-1.40,1.08,-.05],f:.54,hh:.002,fz:2.8,fk:.5}},
 // 花を1輪
 K5(u,P,F){const h=F.fp||[-1.9,1.2,-.4],k=sm(u/1.1),w=eio((u-.75)/1.0);const a=P?{e:add(h,[.36-.05*k,.19,-.92+.06*k]),t:add(h,[-.02,-.03,.02]),f:.62}:{e:add(h,[.40-.05*k,.16,-.98+.06*k]),t:add(h,[-.06,-.02,.0]),f:.46},b=P?{e:add(h,[.44,.17,-1.72]),t:add(h,[.235,-.08,.06]),f:.98}:{e:add(h,[.42,.12,-1.75]),t:add(h,[.16,-.06,.05]),f:.60};const q=MIXC(a,b,w);return{...q,hh:.0015,fz:lerp(.98,1.68,w),fk:lerp(.70,.45,w)}},
 // 13 丘の上から、街の空いっぱいの花火
 L(u,P,F){const y=F.hy||2.2,k=sq(1.3,2.9,u),x=HILL[0]+.45;return P?{e:[x,y+1.70,HILL[1]+4.9],t:lerp3([x-.02,y+1.85,HILL[1]-6],[x-.02,y+4.95,HILL[1]-8],k),f:lerp(.92,1.12,k),hh:.002}:{e:[x,y+1.55,HILL[1]+4.8],t:lerp3([x,y+1.6,HILL[1]-6],[x,y+3.35,HILL[1]-8],k),f:lerp(.72,.94,k),hh:.002}},
 L2(u,P,F){return CAMS.L(3,P,F)},
 // 花火にてらされる、ふたりの顔
 L2b(u,P,F){const y=F.hy||2.2,k=sm(u/2.0);return P?{e:[HILL[0]+.52+.12*k,y+.85,HILL[1]-4.7+.3*k],t:[HILL[0]+.44,y+1.30,HILL[1]],f:.98,hh:.002,fz:4.6,fk:.15}:{e:[HILL[0]+.50+.12*k,y+.80,HILL[1]-3.6],t:[HILL[0]+.46,y+1.02,HILL[1]],f:.58,hh:.002,fz:3.6,fk:.25}},
 L2c(u,P,F){return CAMS.L(3,P,F)},
 L3(u,P,F){return CAMS.L(3,P,F)},
 Z1(u,P,F){return CAMS.L(3,P,F)}
};
// ---- 小さなできごと：[時刻, すること]
const COLS=[Fx.RED,Fx.ROSE,[1,.72,.84],Fx.GOLD,[.72,.42,.95]];
const EVS=[
 [9.02,F=>{F.rip.push([LAND[0],LAND[2],0,1.0])}],[9.75,F=>F.rip.push([LAND[0],LAND[2],0,.35])],[10.9,F=>F.rip.push([-1.0,-.1,0,.30])],
 [18.30,F=>{F.B.hd=[.05,.1,.42];F.B.pop(1.6);F.word(0,()=>add(mul(F.B.at,ZS),[-.02,.36,0]),.95,.95)}],
 [18.72,F=>{F.B.hd=[-.10,-.35,-.30]}],[18.95,F=>{F.B.hd=[-.45,0,0];F.B.pop(-3)}],
 [19.16,F=>{F.B.fly=1;F.B.pop(5);F.fx.feathers(add(F.B.at,[0,2,0]),5)}],
 [20.35,F=>{F.dropT=F.T}],
 // べちゃっ（山びこのように、小さく、うすく）
 [22.0,F=>{F.snd('pecho');F.wd.push({id:1,t:F.T,d:.86,s:1.72,xy:[0,.02]})}],[22.38,F=>F.wd.push({id:1,t:F.T,d:.52,s:.95,a:.62,xy:[.14,.36]})],[22.74,F=>F.wd.push({id:1,t:F.T,d:.25,s:.58,a:.36,xy:[-.16,.60]})],
 [23.75,F=>{F.B.hd=[0,.4,.3];F.B.pop(1.2)}],
 // 怒り
 [CT.F,F=>F.snd('rage')],[27.62,F=>F.wake()],
 [28.75,F=>{F.fx.shake(.2);F.wd.push({id:8,t:F.T,d:1.45,s:F.asp<1?.92:.80,xy:[.42,.80]})}],[29.2,F=>F.wd.push({id:8,t:F.T,d:1.0,s:F.asp<1?.74:.62,xy:[-.55,-.72]})],
 [29.40,F=>F.crk(.26)],[29.68,F=>F.crk(.46)],[29.90,F=>F.crk(.70)],[30.06,F=>F.crk(.92)],[30.17,F=>F.crk(1.15)],
 [R1,F=>F.breakMask()],[bt(2),F=>F.beat(1,.35)],[31.27,F=>F.leap()],
 [CT.G2+.315,F=>F.slamHit()],[bt(5),F=>F.pillars(8,3.0,.7,6.5)],[bt(6),F=>{F.pillars(10,4.4,.35,8);F.strike([-3.2,0,7.2],1)}],[bt(7),F=>{F.pillars(12,5.9,0,9.5);F.strike([3.4,0,6.6],1)}],
 [CT.G3,F=>F.launch()],[bt(9),F=>{F.beat(1,.3);F.openRing(1)}],[bt(10),F=>{F.beat(1,.35);F.openRing(2)}],[bt(11),F=>{F.beat(1,.35);F.fanMasks()}],
 [bt(12),F=>F.conduct(0)],[bt(13),F=>F.conduct(1)],[bt(14),F=>F.conduct(2)],[bt(15),F=>F.conduct(3)],
 [bt(16),F=>{F.openRing(3);F.beat(1,.4)}],[bt(17),F=>{F.openRing(4);F.beat(1,.4)}],[bt(18),F=>{F.openRing(5);F.beat(1,.45);F.ballOn=F.T}],[bt(19),F=>{F.openRing(6);F.beat(1,.5)}],
 [bt(20),F=>{F.beat(2,.7);F.strike([-8.5,0,11],2);F.strike([8.8,0,12.5],2)}],[bt(21),F=>{F.beat(1,.4);F.strike([-4.4,0,3.0],2)}],[bt(22),F=>{F.beat(2,.6);F.strike([5.2,0,4.0],2);F.strike([-11,0,6],2)}],[bt(23),F=>{F.beat(1,.4);F.strike([1.6,0,-3.5],2);F.strike([10.5,0,3],2)}],
 [CT.G7,F=>F.blaze(0)],[bt(25),F=>F.blaze(1)],
 [bt(26)+.30,F=>{F.word(0,()=>add(mul(F.B.at,ZS),[.02,.36,0]),.62,.90)}],
 [CT.G8+.06,F=>{F.fx.punch(.10);F.fx.shake(1.0)}],[CT.H,F=>{F.fx.shake(1.6)}],
 [43.90,F=>F.pierce()],[43.93,F=>F.through(6)],[44.09,F=>F.through(5)],[44.185,F=>F.through(4)],[44.27,F=>F.through(3)],[44.36,F=>F.through(2)],[44.55,F=>F.through(1)],
 [45.17,F=>F.snd('fusa')],[45.20,F=>{F.snd('rageEnd');F.towelT=F.T;F.J.pop(-2.2);F.J.hpop(-1.4)}],[45.26,F=>F.word(4,()=>add(F.J.at?mul(F.J.bn('head',[0,4.4,0]),ZS):[0,3,3],[F.asp<1?-.20:-.35,.42,0]),1.25,.74)],
 [46.25,F=>F.snd('suzu',{v:.8,r:.94})],[47.09,F=>F.snd('pshu')],[48.10,F=>F.snd('water',[.75,.6])],
 [47.10,F=>F.word(2,()=>add(F.ballP||[0,9,4],[0,F.asp<1?-1.6:-1.2,0]),1.7,.80)],
 [49.12,F=>{F.popBall();F.snd('pofu')}],[49.60,F=>F.snd('chun')],[49.62,F=>{F.B.hd=[-.35,0,.25];F.B.pop(2)}],
 [50.22,F=>F.snd('shara',{v:.55,r:1.22})],[54.70,F=>F.snd('kyu0')],[54.95,F=>F.snd('kyu1')],
 [50.75,F=>F.word(3,()=>add(mul(F.J.bn('head',[0,6,0]),ZS),[-.16,.46,0]),1.7,.70)],[53.05,F=>F.word(3,()=>add(mul(F.J.bn('head',[0,6,0]),ZS),[.14,.40,0]),1.5,.62)],
 [54.6,F=>{F.J.ms.worn='calm';F.J.gk=1;F.splat=null}],[55.32,F=>F.snd('basa')],[55.42,F=>F.unveil()],[55.50,F=>F.snd('shara')],[55.58,F=>F.snd('suzu')],[56.25,F=>{F.kira();F.snd('kira')}],[56.78,F=>{F.snd('pin');F.J.ms.worn='wink';F.J.hpop(2);F.J.pop(1.4);F.fx.star(F.J.eye(-1),{s:1.6,life:.6,push:.6,at:()=>F.J.eye(-1)})}],
 [56.86,F=>F.snd('saa')],[57.02,F=>F.snd('water',[0,.14])],
 // 夕方：曲のじゃまをしない、小さな音で
 [57.38,F=>F.snd('mini')],[57.62,F=>F.snd('water',[1,.45])],[64.75,F=>F.snd('water',[.5,.4])],[66.60,F=>F.snd('water',[.85,.3])],[68.0,F=>F.snd('water',[.6,.3])],[70.45,F=>F.snd('water',[0,.10])],[65.12,F=>F.snd('hosi')],[61.45,F=>{F.say(0,'N',1.35);F.snd('ponN')}],[62.80,F=>{F.J.ms.worn='joy';F.J.hpop(1.6)}],[62.95,F=>{F.say(2,'N',1.5);F.snd('ponN',{r:1.122})}],
 [66.62,F=>{F.say(3,'J',1.25);F.snd('ponJ')}],[69.55,F=>{F.nv.hop=1;F.fx.twinkle(w2zs(F.fp||[0,1,0]),9,2.6,{c:Fx.GOLD})}],[69.62,F=>{F.say(6,'N',.95,F.asp<1?.10:.06);F.snd('ponN',{r:1.26})}],
 // 花火
 [72.05,F=>{F.fuse();F.snd('hyu')}],
 ...[[CT.L2,0],[74.25,1],[74.55,2],[74.95,3],[75.35,4],[75.9,5],[76.4,6],[76.85,7],[77.25,8],[77.75,9],[78.05,10],[78.3,11],[78.55,12],[78.85,13],[79.5,14],[80.1,15]].map(([t,i])=>[t,F=>{F.boom(i);F.snd('don',i)}]),
 [79.05,F=>F.logoGo()],[79.12,F=>F.snd('moji')],
 [CT.Z1,F=>F.snd('miniEnd')]
];
EVS.sort((a,b)=>a[0]-b[0]);
// ---------- カットごとの、舞台の動き ----------
const LAND=[-.94,.385,.10]; // 花びらが水におりる所
// 魔法の輪 [高さ, 半径, もよう, 明るい色, 濃い色]
const RGS=[[.05,3.0,0,[1,.62,.46],[.85,.08,.30]],[1.0,1.60,1,[1,.80,.42],[.95,.20,.36]],[5.3,1.95,2,[1,.56,.78],[.62,.12,.66]],[7.0,2.5,1,[1,.78,.48],[.95,.22,.40]],[8.8,3.2,2,[.92,.62,1],[.52,.14,.80]],[10.8,4.0,0,[1,.58,.80],[.80,.10,.52]],[14.6,5.6,1,[1,.80,.52],[.95,.20,.44]]];
const RB=[.2,.95,1.5,2.0,2.4,2.75,3.0,3.15,3.2,3.2],BP=[0,14.6,4.6];
const tipR=F=>mul(F.J.bn('ixR2',mul(F.J.arms[1].e,.95)),ZS),RAGEC=[Fx.RED,[.95,.22,.14],[.70,.06,.24]];
const horizF=(F,dt,n=60,big=1)=>{const f=F.fx,J=F.J,W=p=>J.W(p),h=(J.info.off||[0,0,0])[1],c0=F.cam?w2zs(F.cam.e):[0,0,-90],bd=sub(W([0,0,0]),c0);bd[1]=0;const L0=Math.hypot(bd[0],bd[2])||1;f.rate('fla',n,dt,()=>{const r=Fx.R(TAU),d=Fx.R(4.8,8.2),s=Fx.R(3.2,10)*big,p=W([C(r)*d,s*.80,S(r)*d]);if(((p[0]-c0[0])*bd[0]+(p[2]-c0[2])*bd[2])/L0<L0+1.2)return;/* 顔や体の前には出さない */f.flame(p,{s,c:Fx.pick(RAGEC),d:Fx.pick([Fx.WINE,[.26,.02,.10]])})});f.rate('hf',26*big,dt,()=>{const s=Fx.R(1.2,2.8);f.flame(add(J.bn('head',[Fx.R(-1.5,1.5),1.9,-1.2]),[0,s*.7,0]),{s,c:[.95,.22,.14],d:Fx.WINE})});f.rate('emb',34*big,dt,()=>{const r=Fx.R(TAU),d=Fx.R(3,19);f.put('loz',W([C(r)*d,.6+Fx.R(h+4),S(r)*d]),{v:[Fx.R(-2,2),Fx.R(8,17),Fx.R(-2,2)],s0:Fx.R(.16,.36),s1:.04,life:Fx.R(1,2.2),c:Fx.pick([Fx.GOLD,[1,.45,.2]]),d:Fx.RED,mode:3,q:E(Fx.R(6),Fx.R(6),0),wq:[4,6,0],fl:2.4})})};
// 天へ昇っていく花びらのうず（トランプもまじる）
const vortex=(F,dt,n,cols,cd=.16)=>F.fx.rate('vor',n,dt,()=>{const r=Fx.R(TAU),h=Fx.R(0,60),d=9+h*.22+Fx.R(9),p=add(F.J.at,[C(r)*d,h,S(r)*d]),k=Math.random()<cd;F.fx.put(k?'card':'petal',p,{v:[-S(r)*26,Fx.R(12,26),C(r)*26],dr:.9,g:5,s:k?Fx.R(.55,.95):Fx.R(.36,.92),ax:k?.72:1,life:Fx.R(1.0,2.0),c:Fx.pick(cols),d:Fx.WINE,mode:3,q:E(Fx.R(6),Fx.R(6),0),wq:[6,5,3],eout:.7,nf:1})});
const w2zs=p=>mul(p||[.1,1.9,.3],1/ZS);
Object.assign(Film.prototype,{
 snd(n,i){if(this.au)this.au(n,this.T,i)},
 word(id,p,d,s){this.wd.push({id,t:this.T,d,s,p:p()})},
 say(id,w,d,dy=0){this.bub.push({id,t:this.T,d,dy,p:w==='N'?()=>add(sub(this.N.pos,O),[0,1.02,0]):()=>add(mul(this.J.bn('head',[0,4.4,0]),ZS),[0,.12,0]),dx:0})},
 basis(){const c=this.cam,f=nrm(sub(c.t,c.e)),r=nrm(cross(f,[0,1,0])),u=cross(r,f);return{f,r,u}},
 lit(v,c,d){this.flash=Math.max(this.flash,v);if(c)this.fcol=c;this.fdec=d||4.2},
 // ---- 怒りのエフェクト
 wake(){const J=this.J,f=this.fx;for(const s of[1,-1]){const at=()=>J.eye(s);f.star(J.eye(s),{s:s>0?.9:1.7,life:.7,c:[1,.42,.24],at,wait:s>0?.10:0,push:.6});f.glow(J.eye(s),{s:2.6,c:[1,.22,.10],life:.9,a:.7,at})}this.woke=this.T},
 crk(v){this.crack=[v,.35+v*.75,0,0];this.J.hpop(.8);this.fx.shake(.10+v*.16);const p=this.J.eye(0);this.fx.sparks(p,7,{sp:20,s:.6,c:[1,.5,.2]});this.fx.shards(p,4,{s:.5,sp:14})},
 // 拍に合わせて、地面から輪がひろがり、花びらとトランプがはねる
 beat(k=1,a=.35){const f=this.fx,p=this.J.W([0,.4,0]);this.lit(a*.7,[1,.42,.40]);f.ring(p,{s0:3,s1:34+14*k,life:.75,th:.16,c:[1,.62,.42],d:[.86,.08,.26],a:.9});f.punch(.022+.018*k);f.petals(p,10+8*k,{sp:40,g:-6,cols:COLS,nf:1});if(k>1)f.shake(.6)},
 pillars(n,R,a0,h){const cam=this.cam?this.cam.e:[0,9,0];for(let i=0;i<n;i++){const a=a0+i/n*TAU,x=AX[0]+S(a)*R,z=AX[2]+C(a)*R;if(Math.hypot(x,z)<1.75||Math.hypot(x-cam[0],z-cam[2])<1.35)continue;this.pil.push({x,z,t:this.T+Fx.R(.05),h:h*Fx.R(.8,1.15),w:Fx.R(.20,.30),sd:Fx.R(20)});const p=w2zs([x,.05,z]);this.fx.ring(p,{s0:.5,s1:7,life:.45,th:.3,c:[1,.7,.4]});this.fx.smoke(p,3,{ringy:1,sp:9,s:1.1,r:.8,c:[.66,.30,.30],d:[.26,.07,.13]})}this.lit(.55,[1,.45,.25]);this.fx.shake(.75);this.fx.punch(.03)},
 strike(p,k=1){const c=k>1?[1,.36,.62]:[1,.40,.36];this.fx.zap(w2zs(p),k>1?190:120,{w:k>1?17:10,c,rs:k>1?18:11,gs:k>1?18:11,life:.34,lean:Fx.R(-.12,.12)});this.fx.zap(w2zs(add(p,[Fx.R(-.5,.5),0,Fx.R(-.4,.4)])),k>1?190:120,{w:k>1?8:5,c,rs:6,gs:5,life:.24,n:4,lean:Fx.R(-.2,.2)});this.lit(k>1?.70:.60,[1,.60,.78]);this.fx.shake(.5)},
 // 白い仮面を、はぎ取る
 breakMask(){const J=this.J,f=this.fx;this.place([0,0,35.2],PI);J.rp=null;for(const s of J.sw)s.x=null;J.step(1e-3,null);this.fx.P=this.fx.P.filter(q=>q.k!==9);const p=J.eye(0),D=v=>J.D(v);this.splat=null;this.crack=null;J.ms.worn='rage';J.hs=.07;J.pop(-6);J.hpop(3.4);J.eyeC=null;
  f.shards(p,48,{sp:46,s:2.4,z:.9});f.shards(p,30,{sp:24,s:1.3,z:1.2});f.arc(add(p,D([-3.5,-2.5,3.0])),{s:13,r:2.35,w:-1.6,life:.36,c:[1,.55,.25],d:[.75,.03,.12]});f.arc(add(p,D([-3.0,-2.0,3.6])),{s:9,r:2.6,w:-2.2,life:.44,c:[1,.86,.55],d:[.95,.25,.12]});f.ring(p,{face:1,s0:1.4,s1:22,life:.5,th:.24,c:[1,.5,.18],d:[.8,.04,.12]});f.ring(p,{face:1,s0:1.0,s1:13,life:.42,th:.18,c:Fx.GOLD,d:Fx.RED,wait:.05});f.burst(add(p,D([0,0,-3.4])),{s:15,c:[.80,.05,.12],d:[1,.50,.20],n:23,push:-4,life:.30});f.bolts(add(p,D([0,-2,-2.5])),14,{s:9,r:3.0,c:[1,.36,.24],d:Fx.WINE});f.lines({life:.7,a:.62,pr:.56,c:[1,.80,.62]});
  f.shake(1.7);f.punch(.16);f.glow(p,{s:7,c:[1,.4,.15],life:.3,a:.5});f.petals(J.W([0,15,0]),70,{sp:44,cols:[Fx.RED,[.95,.35,.12],Fx.WINE,Fx.GOLD]});f.cards(J.W([0,17,-1]),34,{sp:46});f.smoke(J.W([0,.3,0]),20,{ringy:1,sp:28,s:2.0,r:2,c:[.52,.20,.24],d:[.20,.05,.12]});f.ring(J.W([0,.2,0]),{s0:2,s1:40,life:.8,th:.22,c:[1,.5,.3]});this.lit(.8,[1,.40,.22],3.0);this.imp=this.T},
 leap(){const f=this.fx,p=this.J.W([0,.3,0]);f.ring(p,{s0:2,s1:24,life:.5,th:.26,c:[1,.6,.4]});f.smoke(p,16,{ringy:1,sp:25,s:1.9,r:1.4,c:[.80,.62,.70],d:[.36,.16,.28]});f.shake(.8);for(let i=0;i<9;i++)f.put('streak',this.J.W([Fx.R(-6,6),Fx.R(2,12),Fx.R(-4,4)]),{v:[0,Fx.R(80,130),0],s:2.6,ax:.05,life:.28,c:Fx.pick([Fx.GOLD,[1,.5,.4]]),mode:4,nf:1})},
 slamHit(){const J=this.J,f=this.fx,p=J.W([-1.6,.2,8.6]),q=J.W([0,.2,1]);J.hs=.06;J.pop(-4.5);f.shake(2.0);f.punch(.12);f.ring(p,{s0:2,s1:46,life:.9,th:.24,c:[1,.55,.35]});f.ring(p,{s0:1,s1:26,life:.65,c:Fx.ROSE,d:Fx.WINE,wait:.07});f.burst(add(p,[0,1.5,0]),{s:9,c:[1,.42,.16],d:[1,.93,.72],n:17,life:.26});f.smoke(p,20,{ringy:1,sp:36,s:1.45,r:1.6,life:.7,c:[.74,.36,.34],d:[.30,.08,.14]});f.sparks(p,40,{sp:62,c:[1,.62,.25]});f.petals(p,50,{sp:40,g:-4,cols:COLS});f.cards(p,16,{sp:34,up:14});f.lines({life:.45,a:.55,pr:.60,c:[1,.80,.60]});this.crks.push({p:mul(p,ZS),s:3.1,t:this.T,sd:3},{p:mul(q,ZS),s:4.8,t:this.T+.10,sd:8});this.lit(.95,[1,.46,.24],2.8);this.pillars(6,1.95,.35,5.2);this.openRing(0);this.raiseStones()},
 launch(){const f=this.fx,p=this.J.W([0,.4,0]);f.ring(p,{s0:2,s1:38,life:.8,th:.2,c:[1,.6,.8],d:[.7,.1,.4]});f.cards(p,44,{sp:38,up:24,g:-3,life:1.2,nf:1});f.petals(p,60,{sp:42,g:3,cols:COLS,nf:1});f.smoke(p,16,{ringy:1,sp:30,s:2.2,r:2,c:[.74,.52,.70],d:[.30,.12,.32]});f.shake(1.0);f.punch(.08);this.lit(.7,[1,.45,.62])},
 openRing(i){this.rg[i]=this.T;const q=RGS[i],p=w2zs([AX[0],q[0]+.02,AX[2]]);if(i)this.fx.ring(p,{s0:q[1]/ZS*.3,s1:q[1]/ZS*1.5,life:.6,th:.12,c:q[3],d:q[4]})},
 // 指揮棒のひとふり
 conduct(i){const J=this.J,f=this.fx,a=J.tip(),b=J.W([0,22,2]);const P=[[-3.6,0,6.6],[3.3,0,7.6],[-2.6,0,8.6],[4.6,0,5.0]][i];this.strike(P,1);if(i>1)this.strike([-P[0]*1.25,0,P[2]+1.2],1);f.arc(add(b,J.D([[-3,1,6],[3,0,7],[-5,2,5],[0,8,4]][i])),{s:[13,14,14,12][i],r:[2.5,-2.2,1.6,.0][i],w:[-3,3,-3,2][i],life:.34,c:[1,.80,.45],d:[.95,.20,.30]});f.star(a,{s:4.6,life:.4,c:Fx.GOLD});f.ring(a,{face:1,s0:.6,s1:9,life:.4,th:.2,c:Fx.GOLD,d:Fx.RED});f.loz(a,14,{sp:26});f.petals(a,16,{sp:26,cols:COLS,nf:1});f.punch(.05);this.beat(1,.4);if(i===3)f.lines({life:.4,a:.4,pr:.64})},
 blaze(i){const J=this.J,f=this.fx;for(const s of[1,-1]){f.star(J.eye(s),{s:i?1.5:1.1,life:.40,c:[1,.55,.25],push:.5,at:()=>J.eye(s)});f.glow(J.eye(s),{s:i?3.2:2.4,c:[1,.24,.08],life:.5,a:.7,at:()=>J.eye(s)})}J.hpop(2.2);f.shake(.5);f.lines({life:.42,a:.5,pr:.60,c:[1,.72,.55]});f.sparks(J.eye(0),14,{sp:34,c:[1,.5,.2]});this.lit(.5,[1,.36,.2])},
 // 石だたみが浮きあがる
 raiseStones(){const W=this.W,L=[];let s=11;this.stT=this.T;const R=()=>(s=s*16807%2147483647)/2147483647;const cs=[0xe6dacb,0xd9c8b6,0xcfae9f,0xe2d6c8];for(let i=0;i<46;i++){const a=R()*TAU,r=1.7+3.0*R(),x=AX[0]+S(a)*r,z=AX[2]+C(a)*r;if(Math.hypot(x,z)<1.75)continue;const st=W.struct('cineslab'+(i%6),g=>{const j=i%6;g.bx(0,-.045,0,.34+.05*(j%3),.09,.22+.04*(j%2),cs[j%4],0,.022)}),t=W.put(st,x+O[0],z+O[2],a,1,{y:-.2,dyn:1,cineS:1});L.push({t,x,z,a,h:.35+3.6*Math.pow(R(),1.3),d:R()*.7+(r-1.7)*.16,w:R()*6,v:.4+R(),q:[R()-.5,R()-.5,R()-.5],s:.75+.7*R()})}this.stones=L},
 stoneStep(k){if(!this.stones)return;const t=this.T;for(const q of this.stones){const e=this.cam?this.cam.e:[0,9,0],u=cl((t-this.stT-q.d)/1.9),h=k*(q.h*(1-Math.pow(1-u,3))+.10*S(t*q.v*1.6+q.w)*u)-.02;const r=QM(E(q.q[0]*t*q.v*.9*u*2,q.a+q.q[1]*t*.7*u,q.q[2]*t*q.v*.8*u*2),I0),M=new Float32Array(M4.trs([q.x+O[0],h,q.z+O[2]],r,(z=>[z,z,z])(q.s*ss(1.0,2.1,Math.hypot(q.x-e[0],h-e[1],q.z-e[2]))+1e-4)));q.t.M=M;q.t.c=[q.x,h,q.z+21];q.t.hide=h<-.05||u<=0}},
 // 7つの仮面が、背中に後光のようにならぶ
 fanMasks(){const m=this.J.ms,J=this.J;m.all=1;m.film=1;m.a=.2;m.w=1.1;m.fn=(i,m)=>{const a=m.a+i/7*TAU,h=(J.info.off||[0,0,0])[1],R=14.2+.7*S(this.T*2+i*1.8),yq=Qt.ax([0,1,0],J.yaw);return{p:add(J.at,QR(yq,[S(a)*R,23.5+h+C(a)*R,-5.2])),q:QM(yq,E(0,0,-a))}};J.fan(1)},
 // 輪が、花びらになってくだける
 through(i){const f=this.fx,q=RGS[i];if(!q||!this.rg[i])return;this.rg[i]=0;const c=w2zs([AX[0],q[0],AX[2]]),R=q[1]/ZS,n=i>4?46:34;f.ring(c,{s0:R*.5,s1:R*1.7,life:.5,th:.14,c:[1,.95,.85],d:q[3]});for(let k=0;k<n;k++){const a=k/n*TAU+Fx.R(.2),r=R*Fx.R(.55,1),p=add(c,[C(a)*r,0,S(a)*r]);f.put(k%6===0?'card':'petal',p,{v:[C(a)*Fx.R(6,24),Fx.R(-4,16),S(a)*Fx.R(6,24)],dr:1.4,g:-7,s:Fx.R(.45,1.05),ax:k%6===0?.72:1,life:Fx.R(1.4,2.6),c:Fx.pick([q[3],q[4],[1,.86,.90],Fx.GOLD]),d:Fx.WINE,mode:3,q:E(Fx.R(6),Fx.R(6),0),wq:[Fx.R(-8,8),Fx.R(-8,8),3],fl:1.6,eout:.8,nf:1})}f.punch(.03);this.lit(.35,q[3])},
 pierce(){const f=this.fx,c=w2zs(BP);f.ring(c,{s0:12,s1:62,life:.55,th:.10,c:[1,.80,.88],d:[1,.36,.58]});f.ring(c,{s0:6,s1:44,life:.45,th:.10,c:Fx.GOLD,d:[1,.36,.58],wait:.05});f.petals(c,80,{sp:90,r:17,s:1.4,cols:COLS,nf:1});f.cards(c,20,{sp:80,r:17,s:1.3,nf:1});f.shake(.6);this.lit(.3,[1,.7,.85]);this.holed=this.T},
 // しぼみきって、小さな花になる
 popBall(){const f=this.fx,p=w2zs(this.ballP);f.smoke(p,12,{s:1.3,sp:9,up:3,c:[1,.92,.97],d:[.82,.60,.80],life:1.1});f.petals(p,30,{sp:20,g:-4,cols:[Fx.ROSE,[1,.75,.85],Fx.GOLD]});f.star(p,{s:3.4,life:.4,c:Fx.GOLD});this.word(5,()=>add(this.ballP,[0,.36,0]),1.0,.62);this.ball=0;this.fall1=this.T},
 // タオルをとると、ぴかぴか
 unveil(){const J=this.J,f=this.fx,p=J.eye(0);this.pull=1;f.bubbles(p,34,{r:3.2,h:2.6,up:1.3,s:1.3});f.petals(add(p,[0,1,0]),44,{sp:26,cols:[[1,.86,.90],Fx.ROSE,Fx.GOLD,[1,1,1]]});f.sparks(p,22,{sp:34,c:Fx.PALE});f.ring(p,{face:1,s0:1.5,s1:15,life:.5,th:.2,c:[1,1,1],d:[.60,.85,1]});f.smoke(p,8,{s:1.2,sp:14,c:[1,1,1],d:[.76,.86,.98]});J.hpop(2.6);J.pop(2.2);f.punch(.06);this.word(6,()=>add(mul(p,ZS),[.30,.62,0]),.8,.70)},
 kira(){const J=this.J,f=this.fx,q=[.55,.75,1.55],at=()=>J.bn('head',q);f.star(at(),{s:3.1,life:.75,c:[1,.98,.86],r:.1,w:.6,at,push:.6});f.star(at(),{s:1.7,life:.55,c:Fx.GOLD,r:.8,w:-.5,wait:.08,at,push:.6});f.glow(at(),{s:3.2,c:[1,.95,.8],life:.6,a:.40,at});f.twinkle(J.eye(0),14,5,{c:Fx.PALE});this.word(7,()=>add(mul(J.eye(0),ZS),[-.42,.40,0]),.95,.56)},
 fuse(){const f=this.fx,p=this.J.bud0();f.smoke(p,9,{s:.9,sp:8,up:6,c:[1,.90,.95],d:[.50,.38,.62]});f.petals(p,24,{sp:14,g:-3,cols:[Fx.ROSE,[1,.75,.85],Fx.GOLD]});f.star(p,{s:4,life:.4,c:Fx.GOLD});this.rocket=this.T},
 boom(i){const x0=HILL[0]+.45,Y=(this.hy||2.2)+1.6,P=this.asp<1,L=[[0,19.5,-14,16,1,[1,.95,.90],[1,.62,.76]],[-7.6,15.5,-17,9.5,0,[1,.10,.26],[1,.55,.12]],[8.0,14,-15,9.0,0,[.20,.42,1],[.62,.90,1]],[-.4,25,-20,10.5,3,[1,.16,.42],[1,.66,.80]],[6.6,24.5,-21,9.5,2,[1,.58,.08],[1,.18,.36]],
  [0,18,-14,12,1,[1,.26,.50],[1,.80,.26]],[-6,17,-15,10,0,[.24,.72,1],[1,1,1]],[6,16,-15,10,4,[1,.66,.16],[1,.26,.14]],[0,20,-16,11,3,[1,.14,.38],[1,.62,.76]],
  [0,23.5,-16,20,4,[1,.74,.24],[1,.30,.10]],[-8.6,16.5,-15,10.5,6,[1,1,1],[1,1,1]],[8.4,17.5,-17,11,1,[.66,.26,1],[1,.70,1]],[-5.4,27,-22,11,5,[1,.78,.14],[1,.40,.10]],[5.6,28,-22,11.5,0,[1,.18,.48],[1,.82,.36]],[-7.0,13.5,-14,8.5,1,[1,.46,.66],[1,.92,.44]],[7.2,12.6,-14,8,2,[.30,.80,1],[1,.44,.72]]][i];const[x,y,z,r,k,a,b]=L,w=P?1:1.75;this.fw.push({p:[x0+x*w,Y+y*(P?1:.80),z],r:r*(P?1:.92),k,a,b,t:this.T,sd:i*17+3,n:k===1||k===4?300:k===0||k===6?260:200});this.lit(i===0?1.15:i===9?1.0:.62,lerp3(a,[1,1,1],.12),1.7);if(i===0||i===9)this.fx.shake(.25)},
 // ---- 1 飛行
 inA(){this.rain=[3,.55];this.ext=G_.extra||[];this.B.off=0;this.jOff=1;this.jMir=1;this.blowGo();
  // 画面の左下から、花びらがいっせいに吹きこむ
  const{f,r,u}=(()=>{const c=this.camAt('A',0);this.cam=c;return this.basis()})(),P=this.asp<1,e=this.cam.e;for(let i=0;i<96;i++){const d=Fx.R(1.3,5.2),k=Math.random(),x=(P?.62:1.15)*d*Fx.R(-1.5,-.2)*(P?.62:1),y=d*Fx.R(-.62,.30);const p=add(e,add(mul(f,d),add(mul(r,x),mul(u,y)))),v=add(mul(r,Fx.R(6,17)),add(mul(u,Fx.R(1,8)),mul(f,Fx.R(2,12))));this.fx.put('petal',w2zs(p),{v,dr:.35,g:1.2,s:Fx.R(.26,.62),life:Fx.R(2.0,3.8),wait:Fx.R(0,1.25)+k*.2,c:Fx.pick([[1,.72,.80],[1,.86,.90],[1,.62,.72],[1,.95,.95]]),d:[.72,.34,.44],mode:3,q:E(Fx.R(6),Fx.R(6),0),wq:[Fx.R(-4,4),Fx.R(-4,4),Fx.R(-2,2)],fl:2.6,nf:1,ein:.12,eout:.72})}},
 upA(u){this.refl=.62;this.calmW=lerp(1,.45,ss(5.5,8.5,u));this.wv=1;this.mir=u>6.1;this.mirK=sq(6.2,8.0,u);this.refA=0;this.st.ct=u*2.7;if(u>5.6)this.ext=[]},
 lateA(u){const w=this.way,L=w.L,v=(u-FLY[0])/(FLY[1]-FLY[0]),l=L*FV(v),c=this.cam,{f,r,u:p}=this.basis();
  // 主役の花びら：カメラの少し先を、ひらひらと
  const a=sq(.1,1.9,u),b=sq(6.7,8.95,u),n0=add(c.e,add(mul(f,lerp(1.25,1.75,a)),add(mul(r,.16*S(u*1.35+.4)+lerp(-.42,0,a)),mul(p,lerp(-.34,-.05,a)+.11*S(u*1.7)))));const q=lerp3(n0,LAND,b),tq=E(u*2.1+S(u*1.3)*.6,u*1.3,u*1.7);this.pet={p:q,q:Qt.slerp(tq,E(-PI/2+.08,.6,0),sq(7.4,9.0,u)),s:lerp(lerp(.050,.088,a),.070,b)*sq(.05,.6,u)+.0001,key:null};
  this.fx.rate('pt',20*ss(.8,1.8,u)*(1-b),this.dt,()=>{const z=w2zs(add(n0,mul(f,Fx.R(-.2,1.6))));this.fx.put('petal',add(z,[Fx.R(-6,6),Fx.R(-4,4),Fx.R(-4,4)]),{v:add(mul(f,Fx.R(10,26)),[Fx.R(-3,3),Fx.R(-1,4),Fx.R(-3,3)]),dr:.5,g:-1,s:Fx.R(.22,.50),life:Fx.R(1.4,2.6),c:Fx.pick([[1,.72,.80],[1,.86,.90],[1,.62,.72]]),d:[.72,.34,.44],mode:3,q:E(Fx.R(6),Fx.R(6),0),wq:[Fx.R(-4,4),Fx.R(-4,4),2],fl:2.4,nf:1,ein:.10})})},
 // ---- 2 水面
 inB(){this.st.seam=-PI;this.ext=[];this.mir=1;this.mirK=1;this.B.off=0;this.rain=[3,.5];this.jOff=0;this.jMir=1;this.settle();this.place(AT,PI)},
 upB(u){this.jMir=u<3.45;this.refA=sq(.55,3.3,u);this.refB=.040*(1-sq(.9,3.5,u));this.po=[-.98,-.06,.36,.30*ss(.25,1.5,u)*(1-ss(1.9,4.0,u))];this.refl=lerp(.62,.40,ss(3.2,5,u));this.calmW=lerp(.45,1,ss(3.6,5.6,u));this.st.ct=24.8+u*.25;this.pet=u<5?{p:[LAND[0]+.010*u,.372,LAND[2]+.006*u],q:E(-PI/2+.06*S(u*1.7),.6+u*.10,.05*S(u*1.3)),s:.070}:null;this.st.key=[-.75,.55,-.30];this.st.rk=[1,.66,.30,1.5];
  this.fx.rate('gl',5*ss(.3,1.5,u)*(1-ss(3,4,u)),this.dt,()=>this.fx.star(w2zs([Fx.R(-1.15,-.45),.39,Fx.R(-.25,.45)]),{s:Fx.R(.12,.34),life:.8,c:[1,.90,.70],push:.1}))},
 // ---- 3 小鳥
 inC(){this.jMir=0;this.mir=0;this.refB=0;this.po[3]=0;this.refA=1;this.fc=null;this.B.wl=[.84,.79,.82];this.st.key=[-.80,.50,-.30];this.st.rk=[1,.66,.30,1.6];this.B.at=[0,FL,0];this.B.yaw=PI*.96;this.B.hd=[.05,.25,0];this.pet=null},
 upC(u){const t=this.T-19.16,B=this.B;if(t>0){B.at=[2.0*t,FL+4*t+42*t*t,-3*t];B.pit=-.5}else B.hd=u<1.5?[.02,.35*S(u*2),0]:B.hd},
 // ---- 4 落ちてくる
 inD(){this.slow=.30;this.wv=.05;this.dz=1.25;this.rain=[0,0];this.camY=7.3;this.fc=null;this.st.key=[-.30,.85,-.25];this.st.rk=[1,.80,.55,.7];this.B.fly=1;this.B.pit=-.25;this.B.fr=30;this.bslow=1.3;this.drop=null},
 upD(u,dt){const T=this.T,f=face(this);this.fc=this.fc?lerp3(this.fc,f,1-Math.exp(-dt*6)):f;const B=this.B,k=u/2.4,p=kf(k,[[0,[.95,2.9,-.10],'l'],[.36,[.26,5.15,1.15],'l'],[.80,[-1.15,6.1,2.6],'l'],[1,[-2.6,6.6,3.8],'l']]);B.at=w2zs(p);B.yaw=-.78;B.rol=.18;B.wl=[.95,.93,.98];
  const d=(T-20.30)/1.72;if(d>0){const y0=5.25,y1=f[1]+.07,q=Math.pow(cl(d),1.75),y=lerp(y0,y1,q);this.drop={p:[lerp(.16,f[0]+.02,Math.min(1,d*1.4)),y,lerp(1.25,f[2]-.03,Math.min(1,d*1.4))],s:.074,x:.90-.12*S(d*24)*(1-d*.6),q:E(-.66+.12*S(d*9),.3*S(d*5),.54+.10*S(d*8)),key:[-.55,.62,.25]};this.camY=lerp(7.15,y+lerp(1.2,.40,ss(.1,1,d)),ss(0,.30,d))}else this.camY=lerp(7.35,7.15,ss(0,.7,u));
  if(u<.1&&!this.hung){this.hung=1;for(let i=0;i<46;i++){const a=Fx.R(TAU),r=Fx.R(1,17),h=Fx.R(20,62);this.fx.put(i%3?'drop':'petal',[C(a)*r,h,S(a)*r+16],{v:[Fx.R(-1,1),Fx.R(-3,0),Fx.R(-1,1)],dr:.2,g:-1,s:Fx.R(.16,.40),life:9,c:i%3?[.86,.94,1]:Fx.pick([[1,.72,.80],[1,.86,.90]]),d:i%3?[.45,.62,.80]:[.72,.34,.44],mode:i%3?0:3,q:E(Fx.R(6),Fx.R(6),0),wq:[1,1,.5],eout:.95,nf:1})}}
  this.st.P.rad=[.5,.5,.35*ss(.8,2.3,u),.10];this.st.P.fade=T>21.98?[.012,.008,.016,1]:[0,0,0,0];if(T>21.98)this.st.P.fk=0},
 // ---- 5 しずけさ
 inE(){this.slow=1;this.bslow=1;this.wv=1;this.dz=1;this.drop=null;this.fx.clear();const P=this.st.P;P.rad=[.5,.5,0,0];const B=this.B;B.at=[0,FL,0];B.fly=B.fw=0;B.pit=B.rol=0;B.yaw=PI;B.hd=[0,0,0];B.h=[0,0,0];B.fr=26;this.splat=[.46,29.26,.90,.05];this.st.key=[-.30,.62,-.72];this.st.rk=[1,.70,.36,1.1];this.rain=[3,.35];this.f1=null},
 upE(u){this.st.P.fade=[.012,.008,.016,1-ss(0,.10,u)];this.splat[3]=.05+.16*u;this.mir=1},
 inE2(){this.mir=0;this.f1=null;this.st.wl=[.86,.82,.86];this.st.key=[-.62,.50,-.60]},
 upE2(u){const k=ss(.1,1.5,u);this.splat=[.46+.03*k,29.26-.46*k,.90,.26+.66*k]},
 // ---- 6 うなだれて、目がともる
 inF(){this.woke=0;this.B.off=0;this.st.key=[-.70,.62,.35];this.st.wl=null},
 upF(u,dt){const st=this.st,k=ss(.1,1.7,u);this.dk=.62*k;this.splat=[.49,28.80-.12*u,.90,.92+.16*u];st.wl=lerp3([.86,.82,.86],[.40,.30,.40],k);const w=this.woke?cl((this.T-this.woke)/.25):0;this.J.eyeC=lerp3(lerp3([1,1,1],[.05,.03,.04],k),[2.0,.42,.16],w);this.J.gk=1+.5*w;st.rk=[...lerp3([1,.70,.36],[1,.22,.10],k),1.2+1.0*k];st.rd=[.55,.30,.78];this.rain=[3,.35*(1-k)];this.wv=lerp(1,.12,k);st.P.fk&&0;this.gw=[0,0,0]},
 // 手のすきまで、目が光る。水も小石も、さかのぼる
 inF2(){this.fs=null;this.dz=.5},
 upF2(u,dt){const k=ss(0,2,u),z=ein(cl((u-1.2)/.95)),st=this.st,J=this.J;this.dk=.62-.30*k;this.wv=lerp(.12,-2.4,ss(.2,1.5,u));this.up=ss(.6,2.0,u)*.9;this.gw=mul([.60,.11,.04],ss(.7,1.8,u));const s=this.splat||[.49,28.6,.9,1.2];this.splat=[s[0],s[1]-.10*dt,.90,Math.min(1.5,s[3]+.2*dt)];J.eyeC=mul([2.0,.42,.16],1+.18*S(this.T*21)*z);J.gk=1.5+.8*z;st.wl=lerp3([.40,.30,.40],[.62,.42,.46],k);st.key=[.10,-.62,-.72];st.rd=null;st.rk=[1,.24,.10,1.6+1.0*z];st.pl=[O[0],O[1]+.5,O[2]+.6,1.4*k+.01];st.pc=mul([1.2,.25,.10],k);this.rain=[0,0];st.P.ca=.007*z;st.P.rad=[.5,.52,.16*z,.22];horizF(this,dt,50*ss(.3,1.8,u),.45+.5*k);if(this.crack)this.crack[1]=(.35+this.crack[0]*.75)*(1+.25*S(this.T*23));
  this.fx.rate('up',60*ss(.2,1.6,u),dt,()=>{const r=Fx.R(TAU),d=Fx.R(3,16);this.fx.put(Math.random()<.2?'card':'petal',J.W([C(r)*d,Fx.R(0,6),S(r)*d]),{v:[0,Fx.R(6,20)*(1+z),0],g:6,dr:.4,s:Fx.R(.3,.7),ax:.8,life:Fx.R(1.0,2.0),c:Fx.pick([Fx.RED,Fx.WINE,Fx.ROSE]),d:Fx.WINE,mode:3,q:E(Fx.R(6),Fx.R(6),0),wq:[3,4,2],nf:1})})},
 // ---- 7 大魔法
 rageBase(dt,n=40,big=.9){const st=this.st,T=this.T;horizF(this,dt,n,big);this.wv=-2.4;this.up=1.2;this.gw=[.62,.12,.12];this.J.gk=1.6+.25*S(T*19);this.rain=[0,0];this.dk=0;st.wl=null;st.rd=null;st.P.ca=.003},
 magic(dt){const T=this.T,st=this.st,s=st.S,c=this.cam,R=this.rings=[],e=c?c.e:[0,3,0];this.rg.forEach((t,i)=>{if(!t)return;if(i===5&&this.cut==='G6')return;const u=T-t,[y0,r,k,a,b]=RGS[i],y=i===6&&this.cut==='G6'?11.5:y0,pr=eout(u/.55),z=(i%2?-1:1),pu=Math.exp(-((T-R1)%BT)/BT*3)*.10,q=.045*S(T*1.3+i);R.push({p:[AX[0],AX[1]+y+.05*S(T*1.7+i*2)*(i?1:0),AX[2]],s:r*lerp(.35,1,back(cl(u/.42),1.6))*(1+pu*.35),x:[C(q),S(q),0],y:[0,0,-1],c:a,d:b,k,t:T*z*(1+.18*i)*1.5,pr,sd:i*3.7,fl:(Math.exp(-u*3.4)*.9+pu)*(this.rA??1),a:.78*(this.rA??1)})});
  for(const q of this.crks){const u=T-q.t;if(u<0)continue;R.push({p:[q.p[0],.045,q.p[2]],s:q.s,c:[1,.55,.20],d:[.85,.08,.10],k:4,t:T,pr:eoutq(u/.5)*1.05,sd:q.sd,a:.95-.45*ss(1.5,5,u)})}
  s.mx=ss(31.9,34.2,T);s.ecl=ss(33.2,35.6,T);s.ph=(T-31)*1.25;s.hole=.3*ss(36.5,38,T);const bp=this.ballP=BP.slice();if(this.cut==='G6')bp[1]=11.5;const n=(T-bt(18))/BT,i=Math.floor(n);this.ball=n<0?0:lerp(RB[Math.min(8,i)],RB[Math.min(9,i+1)],eoutq((n-i)*1.7))+.04*S(T*9);if(c)st.vx=nrm(sub(bp,e));st.vc=[1,.26,.62];
  st.pl=[O[0],O[1]+.25,O[2]+AX[2]-1.0,1.7];st.pc=[1.15,.30,.42];
  const B=this.beams=[];for(const p of this.pil){const u=T-p.t,dc=Math.hypot(p.x-e[0],p.z-e[2]);if(u<0||u>1.5||dc<1.7)continue;const h=p.h*eoutq(u/.26),a=1-ss(.45,1.45,u);B.push({a:[p.x,0,p.z],b:[p.x,h+.05,p.z],c:[1,.40,.14],o:1.0*a,w0:p.w*(1+.5*Math.exp(-u*9)),w1:p.w*.45,sd:p.sd});this.fx.rate('pf'+p.sd,20*a,dt,()=>this.fx.flame(w2zs([p.x+Fx.R(-.14,.14),Fx.R(.15,h*.55),p.z+Fx.R(-.14,.14)]),{s:Fx.R(3.0,7.5),c:Fx.pick([[1,.42,.12],[.95,.22,.14]]),d:Fx.WINE}))}this.pil=this.pil.filter(p=>T-p.t<1.5);
  if(this.ball>0){const w=(.10+.30*ss(bt(18),bt(22),T)),h0=(this.J.info.off||[0,0,0])[1]*ZS+3.3;B.push({a:[AX[0],h0,AX[2]],b:[bp[0],bp[1]-this.ball*.7,bp[2]],c:[1,.42,.62],o:.60*ss(bt(18),bt(18)+.3,T),w0:w,w1:w*1.8,sd:1});const m=this.J.ms,bk=ss(bt(19),bt(20),T);if(bk>0&&m.all)ORD.forEach((n,i)=>{const q=m.M[n];if(!q||!q.p||q.s<.3)return;const p=mul(q.p,ZS),V=VAR[n];B.push({a:p,b:sub(bp,mul(nrm(sub(bp,p)),this.ball*.8)),c:lerp3(V.c,[1,.5,.7],.25),o:bk*(.40+.16*S(T*13+i*2)),w0:.04,w1:.17,sd:i*5.1})})}},
 inG1(){this.B.at=[0,FL,0];this.B.yaw=PI*.85;this.st.P.rad=[.5,.5,0,0];this.st.P.fk=0;this.fs=null;this.dk=0},
 upG1(u,dt){const st=this.st;this.slow=u<.30?lerp(.10,1,ss(.10,.30,u)):1;this.rageBase(dt,60*ss(.1,.4,u),.9);this.dk=0;st.key=[.45,.30,-.85];st.rk=[1,.34,.14,2.0];st.pl=[O[0]+.3,O[1]+.5,O[2]+2.4,1.8];st.pc=[1.25,.32,.12];st.P.rad=[.5,.55,.30*(1-ss(.05,.5,u)),.22];
  // 1こまだけ、墨絵のように
  st.P.ink=u<.055?1:0;st.P.ca=.010*(1-ss(0,.5,u));this.splat=null;vortex(this,dt,70*ss(.2,.8,u),RAGEC.concat([Fx.GOLD]),.2)},
 inG2(){this.place(A2,PI);this.settle(6);this.fx.P=this.fx.P.filter(q=>q.k===0||q.k===16);this.st.P.ink=0},
 upG2(u,dt){const st=this.st,hit=u>.31;this.slow=1;this.rageBase(dt,hit?46:8,hit?.9:.4);this.stoneStep(1);this.magic(dt);st.key=[.55,.15,-.80];st.rk=[1,.38,.16,2.0];st.P.rad=[.5,.45,.22*(hit?Math.exp(-(u-.31)*5):0),.25];if(!hit){this.fx.rate('dv',90,dt,()=>this.fx.put('streak',this.J.W([Fx.R(-7,7),Fx.R(24,60),Fx.R(-7,7)]),{v:[0,-Fx.R(90,140),0],s:2.4,ax:.045,life:.20,c:Fx.pick([Fx.GOLD,[1,.5,.4]]),mode:4,nf:1}))}else vortex(this,dt,50,RAGEC.concat([Fx.GOLD]),.2)},
 inG3(){this.J.ms.halo=1;this.settle(3)},
 upG3(u,dt){const st=this.st;this.rageBase(dt,40,.8);this.stoneStep(1);this.magic(dt);vortex(this,dt,150,COLS,.34);st.key=[.3,-.20,-.9];st.rk=[1,.42,.62,2.0];
  // 体のまわりを走る、光の輪
  this.fx.rate('sp',9,dt,()=>{const a=Fx.R(TAU),h=(this.J.info.off||[0,0,0])[1]+Fx.R(6,24);this.fx.put('arc',this.J.W([0,h,0]),{s0:7,s1:13,life:.30,c:Fx.pick([[1,.75,.45],[1,.5,.7]]),d:[.85,.10,.30],mode:2,q:E(-PI/2+Fx.R(-.25,.25),a,0),ein:.01,eout:.3,ease:3,nf:1})})},
 upG4(u,dt){const st=this.st;this.rageBase(dt,34,.8);this.stoneStep(1);this.magic(dt);vortex(this,dt,90,COLS,.25);st.key=[-.5,.25,-.85];st.rk=[1,.44,.66,2.0]},
 upG5(u,dt){const st=this.st;this.rA=.40;this.rageBase(dt,26,.7);this.stoneStep(1);this.magic(dt);vortex(this,dt,120,COLS,.25);st.key=[.2,.75,-.5];st.rk=[1,.44,.66,2.0]},
 // 巨大な幻
 inG6(){const Z=this.J2;Z.at=[17,30,176];Z.yaw=PI+.10;this.phS=7.4;this.phH=12;this.phY=3.0;Z.film=t=>POSES.hold(t);Z.gk=1.8;for(const s of Z.sw)s.x=null;for(let i=0;i<20;i++)Z.step(.04,null);this.phA=.001},
 upG6(u,dt){const st=this.st;this.rA=.50;this.rageBase(dt,24,.8);this.stoneStep(1);this.magic(dt);vortex(this,dt,60,COLS,.2);this.phA=ss(0,.55,u);this.J2.at[1]=lerp(-60,56,eoutq(u/.95));st.key=[-.3,.4,-.85];st.rk=[1,.44,.66,1.8];this.op=eio((u-.05)/1.0);this.roseA=ss(0,.35,u);this.fire=ss(.1,.6,u);this.roseR=lerp(.6,1.75,eout(u/1.2));this.roseY=.96;
  this.fx.rate('mt',11,dt,()=>{const x=Fx.R(-15,15),z=Fx.R(2,20),p=w2zs([x+5,Fx.R(20,26),z]);this.fx.put('streak',p,{v:[Fx.R(-60,-40),Fx.R(-130,-90),0],s:6.5,ax:.10,life:1.4,c:Fx.pick([[1,.52,.20],[1,.40,.62],Fx.GOLD]),mode:4,nf:1,g:-20,dr:0,eout:.85})})},
 inG7(){this.fs=null;this.phA=0;this.fire=1;this.rA=1},
 upG7(u,dt){const st=this.st;this.rageBase(dt,60,1);this.stoneStep(1);this.magic(dt);vortex(this,dt,50,RAGEC,.1);st.key=[.40,-.55,-.75];st.rk=[1,.34,.20,2.2];st.wl=[.66,.46,.50];st.P.ca=.006;st.P.rad=[.5,.55,.18*Math.exp(-(u%BT)*8),.3]},
 inG7b(){this.st.P.ca=0;this.st.P.rad=[.5,.5,0,0];this.B.pre=0;this.B.at=[0,FL+.4,0];this.B.yaw=PI*.80;this.B.hd=[0,0,0];this.B.off=0;this.B.wl=[.90,.76,.84]},
 upG7b(u,dt){this.rageBase(dt,40,.8);this.st.P.ca=0;this.stoneStep(1);this.magic(dt);vortex(this,dt,50,[Fx.RED,Fx.ROSE,Fx.GOLD]);this.op=1;this.fire=1;this.roseR=.72;this.roseY=1.22;this.roseA=1;const B=this.B;B.pre=ss(.02,.16,u)*(1-ss(.60,.72,u));this.st.key=[-.4,.3,-.85];this.st.rk=[1,.50,.50,1.4]},
 inG8(){const Z=this.J2;this.phS=2.9;this.phH=5;this.phY=.6;Z.at=[58,2,152];Z.yaw=-2.62;Z.film=t=>POSES.grasp(t);for(const s of Z.sw)s.x=null;for(let i=0;i<20;i++)Z.step(.04,null);this.phA=1;this.roseA=0;this.op=1;this.fire=1;this.B.pre=0;this.J.ms.solo=1},
 upG8(u,dt){this.rageBase(dt,50,.9);this.stoneStep(1);this.magic(dt);vortex(this,dt,60,COLS,.2);this.st.key=[.35,.25,-.9];this.st.rk=[1,.42,.40,2.0]},
 // ---- 8 墨絵
 inH(){this.J.ms.halo=0;this.J.ms.solo=1;this.ft=tipR(this);this.st.P.fk=0;this.phA=0;this.B.pre=0;this.B.yaw=.10;this.B.hd=[-.20,-.1,.16];this.B.h=[-.20,-.1,.16]},
 upH(u,dt){this.slow=lerp(1,.0,ss(0,.16,u))+.004;const P=this.st.P;P.ink=ss(.05,.24,u);P.ca=0;this.magic(dt);this.wv=0;this.ft=tipR(this);this.beams=[];{const g=cl((u-.80)/.62);this.glint=g<=0||g>=1?0:g<.28?eout(g/.28):1-ss(.28,1,g)}},
 // ---- 9 ノヴァが天から
 inN(){this.glint=0;this.slow=1;const P=this.st.P;P.ink=0;this.N.on=true;this.holed=0;this.towelOn=1;this.towelHide=0;this.cloth.first=1;this.tow=dt=>{const p=w2zs(add(sub(this.N.pos,O),[0,.62,.16])),t=this.T,k=ss(43.55,43.7,t),d=nrm(lerp3([.10*S(t*5),.90,.52],[.12*S(t*5),.42,.90],k));this.cloth.cape(p,d,[1,0,.05],nrm([0,-d[2],d[1]]),t,lerp(.92,.62,k));this.cloth.snap()};this.B.at=[0,FL,0];this.J.ms.solo=1;this.fx.P=this.fx.P.filter(q=>q.k===0||q.k===16);this.phA=0},
 upN(u,dt){this.rageBase(dt,30,.8);this.stoneStep(1);this.magic(dt);vortex(this,dt,40,COLS,.2);const T=this.T,N=this.N,y=u<1.2?33.1-20.5*u:lerp(8.5,4.55,1-Math.pow(1-cl((u-1.2)/.55),2.6));N.pos=add(O,[.0+.10*S(u*7),y,AX[2]+.02]);Object.assign(this.nv,{e:0,m:9,w:1,yaw:PI,pit:.62,rol:.10*S(u*13),sp:30});this.rings=this.rings.filter(r=>r.k!==4);if(u>.55)this.beams=[];
  const d=len(sub(this.cam?this.cam.e:[0,30,0],BP));this.rA=u>.60?.50:1;this.ballA=u>.60?(this.holed?0:.80*ss(this.ball*.8,this.ball*1.6,d)):1;if(u<.62){this.fx.rate('sl',110,dt,()=>{const p=w2zs(add(sub(N.pos,O),[Fx.R(-2.6,2.6),Fx.R(-4.5,-1),Fx.R(-1.4,2.4)]));this.fx.put('streak',p,{v:[0,Fx.R(60,120),0],s:3.0,ax:.05,life:.22,c:Fx.pick([[1,.92,.96],[1,.62,.80],Fx.GOLD]),mode:4,nf:1})})}
  this.fx.rate('nt',70,dt,()=>this.fx.put('star',w2zs(add(sub(N.pos,O),[Fx.R(-.25,.25),Fx.R(.5,1.1),Fx.R(-.1,.3)])),{v:[Fx.R(-4,4),Fx.R(10,30),Fx.R(-4,4)],g:-6,dr:1,s0:Fx.R(.6,1.5),s1:.1,life:Fx.R(.4,.9),c:Fx.pick([Fx.GOLD,Fx.PALE,[1,.75,.90]])}));this.st.key=[-.3,-.55,-.75];this.st.rk=[1,.50,.70,1.6];this.st.P.ca=0},
 // ---- 10 ふぁさっ
 inI(){const J=this.J;this.rA=1;J.ms.solo=1;this.towelT=0;this.rings=[];this.ballA=1;this.st.P.rad=[.5,.5,0,0];this.cloth.first=1;const h0=this.hcen();
  this.tow=dt=>{const J=this.J,T=this.T,tc=45.20,h=this.hcen(),top=J.bn('head',[0,4.35,-.2]);if(T<tc){const k=cl((T-44.66)/.46);this.cloth.aim({c:add(top,[.6*(1-k),lerp(13.5,.2,Math.pow(k,1.5)),0]),yaw:h.yaw+.25*(1-k),R:3.0,ex:0,fo:.25,b:(s,q)=>-.38*Math.min(1,s/6)+.20*S(s*1.0+q*.8+T*9)});this.cloth.step(dt,900,420,34,22)}else{const q=T-tc;J.hdn=eoutq(q/.35);J.droop=1;this.cloth.aim({c:add(top,[0,-.05-.30*Math.exp(-q*5)*C(q*17),0]),yaw:h.yaw,R:2.95,ex:.34,fo:ss(.1,.6,q),b:this.wrap(q,2.95)});const z=ss(.45,.95,q);this.cloth.step(dt,lerp(1300,520,z),lerp(420,95,z),lerp(40,26,z),lerp(19,8.5,z))}}},
 upI(u,dt){const T=this.T,hit=T>45.20,st=this.st,N=this.N;this.magic(dt*(hit?.15:1));this.stoneStep(1);this.beams=[];this.slow=hit?lerp(.05,1,ss(45.3,45.9,T)):1;this.wv=hit?0:-2.4;this.gw=[.4,.08,.10];this.dk=0;st.key=[-.45,.30,-.80];st.rk=[1,.50,.62,1.5];st.pc=[.8,.22,.36];if(!hit)horizF(this,dt,40,.8);else this.fx.rate('ft',5,dt,()=>this.fx.feathers(this.J.bn('head',[Fx.R(-3,3),5,Fx.R(-2,2)]),1,{s:.8}));
  // 仮面のほのおが消える
  this.J.gk=hit?.4:1.6;N.on=true;const k=eoutq((u-.05)/1.0),p=mul(this.J.bn('head',[0,4.35,-.2]),ZS);N.pos=add(O,add(p,[.10+.45*k,lerp(.85,.30,ss(0,.3,u))+.35*k+.03*S(T*2.6),.12]));Object.assign(this.nv,{e:u>1.0?1:0,m:9,w:.85,yaw:PI-.30,pit:.10*(1-k),rol:-.10+.05*S(T*2),sp:lerp(26,8,k)});if(this.ball>0)this.ball+=hit?.16*S((T-45.2)*9)*Math.exp(-(T-45.2)*1.2):0},
 // ---- もとの、おだやかな広場へ。玉は、しぼんで飛んでいく
 inI3(){const J=this.J,st=this.st;this.slow=1;this.wv=1;this.up=0;this.gw=[0,0,0];this.pil=[];this.crks=[];J.noLine=0;const m=J.ms;m.all=0;m.on=0;m.solo=0;m.fn=null;m.M={};m.worn='rage';J.gk=.5;st.pl=[0,0,0,0];st.ct=60;this.rain=[3,.35];const B=this.B;B.wl=null;B.at=[0,FL,0];B.yaw=PI*.80;B.pre=0;B.hd=[-.35,.2,0];B.off=0;this.mir=0;this.roseA=0;this.op=0;this.fire=0;this.uAm=1;this.phA=0;st.P.fk=0},
 upI3(u,dt){const T=this.T,st=this.st,s=st.S,k=ss(.15,1.6,u);s.mx=1-k;s.ecl=1-ss(0,1.0,u);s.ph+=dt;st.key=lerp3([-.45,.30,-.80],[-.62,.62,-.48],k);st.rk=[1,.92,.76,lerp(1.4,.35,k)];this.stoneStep(1-ss(.1,.9,u));if(u>1&&this.stones)this.dropStones();this.rings=[];
  // ぷしゅ〜：風船のように、くるくる飛んで、しぼむ
  const q=cl((u-.12)/2.0),f=Math.pow(1-q,1.15);if(u<2.12){const a=q*14.5,w=2.1*Math.pow(1-q,.8)*Math.min(1,q*7),c=lerp3([.10,6.9,6.4],[.0,2.38,.0],SQ(q*1.02));this.ballP=[c[0]+S(a)*w*.9,c[1]+S(a*1.31+1)*w*.75-(1-q)*q*2.2,c[2]+C(a)*w*.55-q*(1-q)*3];this.ball=Math.max(.10,2.35*f*(1+.07*S(u*43)));this.ballA=1;this.fx.rate('ps',60*(1-q*.5),dt,()=>{const v=sub(this.ballP,this.bpp||this.ballP),d=len(v)>1e-5?nrm(mul(v,-1)):[0,1,0];this.fx.smoke(w2zs(add(this.ballP,mul(d,this.ball*.9))),1,{sp:8,s:.6+1.9*this.ball*.55,r:.1,c:[1,.90,.96],d:[.84,.62,.82],life:.9});if(Math.random()<.6)this.fx.petals(w2zs(add(this.ballP,mul(d,this.ball*.9))),1,{sp:24,cols:[Fx.ROSE,[1,.75,.85],Fx.GOLD],nf:1})});this.bpp=this.ballP.slice()}
  if(this.fall1){const t=T-this.fall1,h=B_top(this),y=Math.max(h[1],this.ballP[1]-.55*t-1.1*t*t),on=y<=h[1]+1e-4;this.flower={p:[lerp(this.ballP[0],h[0],Math.min(1,t*2.2)),y,lerp(this.ballP[2],h[2],Math.min(1,t*2.2))],q:on?E(-.42,.3,.16):E(.4*S(t*7)-.3,t*4,.4*C(t*6)),s:.074,sh:.3,wl:[1.0,.60,.72]}}
  const N=this.N;const p=mul(this.J.bn('head',[0,4.35,-.2]),ZS),z=ss(0,1.4,u);N.pos=add(O,[p[0]-.62+.05*S(T*1.7),p[1]-.05+.05*S(T*2.4),p[2]-.10]);Object.assign(this.nv,{e:0,m:u>2.2?9:10,w:.8,yaw:PI-.25+.3*S(u*2),rol:.10*S(u*2.4),pit:-.25*(1-z),sp:8});
  this.J.hdn=1;this.J.droop=1;if(u<.1)this.tow=dt=>{const J=this.J,h=this.hcen(),top=J.bn('head',[0,4.30,-.2]);this.cloth.aim({c:top,yaw:h.yaw,R:2.95,ex:.34,fo:1,ph:.10*S(this.T*1.3),b:this.wrap(9,2.95)});this.cloth.step(dt)}},
 // ---- 11 ごしごし
 inJ(){this.flower=null;this.fall1=0;this.ball=0;this.bpp=null;this.J.ms.worn='rage';this.J.gk=.0;this.st.key=[-.66,.60,-.45];this.st.rk=[1,.92,.76,.5];this.st.S.mx=this.st.S.ecl=0;this.N.on=true;this.pull=0;this.fc=null;
  this.tow=dt=>{const J=this.J,T=this.T,h=this.hcen(),w=this.rw||0,e=this.rb||0,top=J.bn('head',[0,4.30,-.2]);if(!this.pull){this.cloth.aim({c:add(top,[1.15*S(w)*e,-.15*Math.abs(C(w))*e,.55*S(w*.5+1)*e]),yaw:h.yaw+.42*S(w-.5)*e,R:2.95,ex:.34,fo:1,ph:.5*S(w-.9)*e,b:this.wrap(9,2.95)});this.cloth.step(dt,620,190,24,9)}else{
   // 端をつかんで、ばさっと引きぬき、マントのようにひるがえす
   const q=this.T-55.42,p=w2zs(add(sub(this.N.pos,O),[0,.46,-.02])),R=lerp(2.95,.55,eoutq(q/.28));this.cloth.aim({c:p,yaw:h.yaw+q*2.2,R,ex:.34*(1-eoutq(q/.3)),fo:1,ph:q*5,b:(s,k)=>Math.min(s/R,1.42+.12*S(k*.9+q*8))-.55*Math.exp(-q*2.6)*Math.min(1,s/5)});this.cloth.step(dt,560,60,22,6.2)}}},
 upJ(u,dt){const T=this.T,N=this.N,n=this.nv,J=this.J,st=this.st;this.rb=pulse(T,50.45,50.75,54.55,54.95);this.rw=(this.rw||0)+dt*lerp(13.5,15.5,ss(52.6,53.2,T));const w=this.rw,e=this.rb;J.rubq=[.05*Math.abs(S(w))*e,.16*S(w)*e,.12*S(w)*e];{const n=Math.floor(w/PI+.5);if(n!==this.rbN){this.rbN=n;if(e>.35)this.snd('rub',n)}}J.hdn=1;J.droop=1;const top=mul(J.bn('head',[0,4.30,-.2]),ZS);const g=ss(50.2,50.55,T);N.pos=add(O,add(top,[.115*S(w)*e-.55*(1-g),lerp(.02,-.36,g)+.035*Math.abs(C(w))*e,.05*S(w*.5+1)*e]));Object.assign(n,{e:1,m:T%1.6<.8?8:9,w:.85,yaw:PI-.10+.22*S(w*.5),pit:.10*e,rol:-.20*S(w)*e,sp:20});
  // 泡が、もこもこ
  const f=this.fx,H=J.bn('head',[0,1.9,0]);f.rate('fo',46*e,dt,()=>{const a=Fx.R(TAU),t=Fx.R(-.5,1.25),r=3.5,p=add(H,[C(a)*C(t)*r*1.12,S(t)*2.9,S(a)*C(t)*r]);f.put('smoke',p,{v:[Fx.R(-1,1),Fx.R(-1.5,2),Fx.R(-1,1)],g:-1,dr:2,s0:.12,s1:Fx.R(.42,1.15),life:Fx.R(.8,1.7),c:[1,1,1],d:[.74,.86,.99],ein:.01,eout:.99,ease:4,nf:1})});f.rate('bb',15*e,dt,()=>f.bubbles(add(H,[Fx.R(-3,3),Fx.R(0,3),Fx.R(-2.5,2.5)]),1,{r:.6,s:Fx.R(.6,1.5)}));f.rate('sw',7*e,dt,()=>f.star(add(H,[Fx.R(-5,5),Fx.R(-2,5),-3]),{s:Fx.R(.6,1.2),life:.45,c:Fx.pick([Fx.GOLD,Fx.PALE])}))},
 inJ2(){this.J.ms.worn='calm';this.J.ms.wp=null;this.J.gk=1;this.J.rubq=null},
 upJ2(u,dt){const T=this.T,J=this.J,N=this.N,q=T-55.42,k=eoutq(q/.55),top=mul(J.bn('head',[0,4.30,-.2]),ZS);J.rubq=null;J.hdn=1-back(cl((q-.02)/.42),2.6);J.droop=q>0?0:1;const a=add(top,[0,-.36,0]),b=this.asp<1?[-.40+.05*S(T*2),3.02+.05*S(T*2.6),AX[2]-.42]:[-1.0+.10*S(T*2),2.75+.06*S(T*2.6),AX[2]-.55];N.pos=add(O,add(lerp3(a,b,k),[0,.60*S(PI*cl(q/.6)),0]));Object.assign(this.nv,{e:q>.5?1:0,m:9,w:1,yaw:PI-.10-.5*k+TAU*(q>0?eoutq(q/1.1)-1:-1)*(q>0?1:0),pit:0,rol:.14*S(T*5),sp:16});this.fx.rate('tw',12,dt,()=>this.fx.star(add(J.eye(0),[Fx.R(-4,4),Fx.R(-4,5),-2]),{s:Fx.R(.6,1.4),life:.55,c:Fx.pick([Fx.GOLD,Fx.PALE,[.75,.92,1]])}));
  // 花びらが横切りながら暗くなって、夕方へ
  this.st.P.fade=[.020,.010,.022,ss(57.02,57.44,T)];if(T>56.90)this.fx.rate('cv',170*ss(56.90,57.3,T),dt,()=>{const c=this.cam,{f,r,u:p}=this.basis(),d=Fx.R(.55,1.3);this.fx.put('petal',w2zs(add(c.e,add(mul(f,d),add(mul(r,-d*Fx.R(.55,.9)*(this.asp<1?.62:1.2)),mul(p,d*Fx.R(-.6,.6)))))),{v:add(mul(r,Fx.R(18,30)),[0,Fx.R(-3,5),0]),dr:.1,s:Fx.R(.5,1.15),life:.9,c:Fx.pick([[1,.74,.82],[1,.88,.92],[1,.64,.74],[1,.80,.86]]),d:[.72,.34,.44],mode:3,q:E(Fx.R(6),Fx.R(6),0),wq:[5,5,2],nf:1,ein:.02})})},
 // ---- 12 夕方
 seat(){const J=this.J,N=this.N,B=this.B;N.on=true;this.nx=[-1.40,.055,-.62];this.place(SEAT,-PI/2);J.rubq=null;J.droop=0;J.hdn=0;J.gk=1;J.eyeC=null;const h=J.bn('hnL2',[-.2,.82,0]);B.off=0;B.at=h;B.yaw=-PI/2;B.fly=0;B.pre=0;B.pit=B.rol=0},
 inK(){const J=this.J,st=this.st;this.towelOn=0;this.tow=null;J.ms.worn='calm';J.ms.wp=null;this.seat();this.settle(24);const keep=this.fx.P.filter(q=>q.k===0&&q.life<1);this.fx.clear();this.fx.P=keep;this.shiftFx=1;this.mir=1;this.mirK=1;this.refA=1;st.key=[-.80,.42,.42];st.rk=[1,.50,.20,2.0];st.ct=40;this.rain=[3,.45];st.sil=[.16,.045,.075,.42];
  // 幕になっていた花びらを、新しいカメラの前へ移す
  const c0=this.cam,b0=this.basis(),c1=this.camAt('K',0),f1=nrm(sub(c1.t,c1.e)),r1=nrm(cross(f1,[0,1,0])),u1=cross(r1,f1),mv=v=>add(mul(f1,dot(v,b0.f)),add(mul(r1,dot(v,b0.r)),mul(u1,dot(v,b0.u))));for(const q of keep){q.p=w2zs(add(c1.e,mv(sub(mul(q.p,ZS),c0.e))));q.v=mv(q.v);q.life=Math.max(q.life,q.t+.45)}},
 upK(u){this.seat();this.st.ct=40+u*.35;this.st.P.fade=[.020,.010,.022,1-ss(.04,1.15,u)];this.nova(u,{yaw:-PI/2,e:1,m:8,w:.8});this.B.hd=[.0,.2*S(u),.1*S(u*1.3)]},
 nova(u,o){const N=this.N,n=this.nv,x=this.nx;if(n.hop){n.hop=Math.max(0,n.hop-this.dt/.7)}const h=n.hop?Math.abs(S(n.hop*PI*2))*.12*n.hop+0:0;N.pos=add(O,[x[0],x[1]+(o.y||0)+h+.012*Math.max(0,S(this.T*2.1)),x[2]]);const k=1-Math.exp(-this.dt*7);n.yaw=ang(n.yaw,o.yaw??-PI/2,k);n.rol=lerp(n.rol,(o.rol||0)+.05*S(this.T*2.1),k);n.pit=lerp(n.pit,o.pit||0,k);n.e=o.e??0;n.m=o.m??9;n.w=o.w??.7;n.sp=o.sp??3},
 inK2(){this.mir=0;this.st.sil=[0,0,0,0];this.st.key=null;this.st.rk=[1,.55,.25,.9];this.st.ct=44},
 upK2(u){this.seat();const T=this.T,tk=T<62.6,lg=T>62.95;this.nova(u,{yaw:tk?-PI/2+.62:-PI/2+.35,e:lg?1:0,m:tk&&S(T*16)>-.1?9:lg?9:8,w:tk?.62+.3*Math.abs(S(T*11)):.9,rol:lg?.12*S(T*9):0,sp:lg?12:4});this.B.hd=[0,.3*S(u*1.4),.2*S(u*2)]},
 inK3(){this.mir=0;this.st.key=[-.75,.45,.30];this.nx=[-1.40,.055,-.62]},
 upK3(u,dt){this.seat();const k=ss(.05,.5,u);this.nova(u,{yaw:lerp(-PI/2,.15,k),y:.30*k,e:0,m:9,w:.95,rol:-.18*k,pit:-.10*k,sp:14});this.st.ct=50+u*.4;const s=ss(.35,1.0,u);this.starP=[0,4.42,8.9];const p=w2zs(this.starP);this.fx.now('glow',p,{s:9*s*(1+.08*S(this.T*9)),c:[1,.72,.34],add:1,a:.62*s,push:3});this.fx.now('star',p,{s:9.5*s*(1+.12*S(this.T*7)),c:[1,.93,.70],r:.0,push:3.4});this.fx.now('star',p,{s:4.4*s,c:[1,.88,.60],r:.78,push:3.5});this.fx.rate('tw',8,dt,()=>this.fx.star(add(p,[Fx.R(-14,14),Fx.R(-9,12),0]),{s:Fx.R(.9,2.0),life:.5,c:Fx.GOLD}))},
 inK4(){this.st.key=[-.85,.35,.30];this.st.rk=[1,.62,.52,1.1]},
 upK4(u){this.seat();const T=this.T;this.nova(u,{yaw:-PI/2+.55,e:T>67.1?1:0,m:9,w:.9,rol:.10*S(T*6),sp:7})},
 // 花を1輪：つまんだ指、花、ノヴァの顔
 inK5(){this.st.key=[.35,.55,-.72];this.st.rk=[1,.60,.36,1.5];this.B.off=0;this.nx=[-1.46,.055,-.70]},
 upK5(u,dt){this.seat();const T=this.T,J=this.J,e=J.arms[1].e;this.nx=this.fp?[this.fp[0]+.44,this.fp[1]-.66,this.fp[2]+.12]:this.nx;this.nova(u,{yaw:-PI/2-.62,e:T>69.55?1:0,m:T>68.6?9:10,w:1,rol:.10*S(T*6),sp:9});const a=J.bn('ixR2',mul(e,.85)),b=J.bn('thR',mul(e,.95)),p=mul(lerp3(a,b,.5),ZS),s=.100,uv=nrm([.36+.05*S(T*1.7),.66,-.66+.05*S(T*1.3)]),q=QM(Qt.fromTo([0,1,0],uv),E(0,.4+.10*S(T*.9),0));const c=add(p,QR(q,[-.09*s,1.30*s,0]));this.fp=c;this.flower={p:c,q,s,sh:.25,l:.0014,key:nrm([.30,.70,-.62]),wl:[.90,.84,.85]};this.fx.rate('tw',6,dt,()=>this.fx.star(add(w2zs(c),[Fx.R(-2.4,2.4),Fx.R(-1.6,2.2),Fx.R(-1,1)]),{s:Fx.R(.4,.95),life:.6,c:Fx.pick([Fx.GOLD,Fx.PALE])}));this.fx.now('glow',w2zs(c),{s:3.4,c:[1,.82,.62],add:1,a:.16,push:-1.2})},
 // ---- 13 丘の上で
 inL(){const J=this.J,st=this.st;st.seam=0;this.flower=null;this.mir=0;this.rain=[0,0];this.noW=1;this.hy=hgt(HILL[0],HILL[1]+21);this.hideAt((x,z,r)=>z>14.5&&z<37&&Math.abs(x-HILL[0]-.5)<11&&r>.6&&r<5);J.ms.worn='calm';this.hill();this.settle(24);this.fx.clear();st.key=[-.35,.30,-.90];st.rk=[.80,.66,1.0,1.7];st.sil=[.035,.03,.085,.26];if(!this.lgp)this.logoPrep()},
 hill(){const J=this.J,B=this.B;this.N.on=true;J.rubq=null;J.droop=0;J.hdn=0;J.gk=1;J.eyeC=null;this.place([HILL[0]/ZS,this.hy/ZS,HILL[1]/ZS],PI-.05);this.nx=[HILL[0]+1.02,this.hy-.02,HILL[1]-.06];B.off=0;B.at=J.bn('hnL2',[-.2,.82,0]);B.yaw=PI;B.fly=0;B.pre=0;B.pit=B.rol=0},
 hillN(u,o={}){this.nova(u,{yaw:PI+.10,pit:-.16,e:1,m:9,w:.9,rol:.06*S(this.T*3),y:.02,sp:5,...o})},
 upL(u,dt){this.hill();const T=this.T;this.hillN(u);this.st.ct=54+T*.2;this.B.hd=[-.4*ss(1,1.8,u),0,0];
  const r=this.rocket;if(r&&T>r&&T<CT.L2){const k=(T-r)/(CT.L2-r),e=1-Math.pow(1-k,1.7),a=mul(this.J.bud0(),ZS),b=[HILL[0]+.45,this.hy+1.6+19.5*(this.asp<1?1:.80),-14],p=add(lerp3(a,b,e),[.5*S(k*15)*(1-k),0,0]),z=w2zs(p),d=len(sub(p,this.cam?this.cam.e:[0,3,33]))/9;this.fx.now('glow',z,{s:7*d,c:[1,.75,.55],add:1,a:.9});this.fx.now('star',z,{s:4.6*d,c:[1,.92,.75],r:T*6});this.fx.rate('rk',120,dt,()=>this.fx.put('star',add(z,[Fx.R(-.6,.6)*d,0,Fx.R(-.6,.6)]),{v:[Fx.R(-3,3),Fx.R(-9,-2)*d,Fx.R(-3,3)],g:-6*d,dr:1,s0:Fx.R(.5,1.3)*d,s1:.1,life:Fx.R(.5,1.1),c:Fx.pick([Fx.GOLD,Fx.ROSE,Fx.PALE]),nf:1}))}},
 // 光る花びらが、しずかに降る
 fallP(dt,n){this.fx.rate('fp',n,dt,()=>{const x=HILL[0]+.5+Fx.R(-7,7),z=HILL[1]-Fx.R(2,16);this.fx.put('petal',w2zs([x,this.hy+Fx.R(4,11),z]),{v:[Fx.R(-3,3),-Fx.R(4,9),0],dr:.2,g:-1,s:Fx.R(.5,1.0),life:Fx.R(2,3.4),c:Fx.pick([[1,.82,.90],[1,.70,.80],Fx.GOLD,[1,1,1]]),d:[.6,.3,.5],mode:3,q:E(Fx.R(6),Fx.R(6),0),wq:[3,3,1],fl:2.4,nf:1,ein:.12})})},
 upL2(u,dt){this.hill();this.hillN(u,{m:9,rol:.10*S(this.T*4)});this.st.ct=54+this.T*.2;this.B.hd=[-.4,0,0];this.fallP(dt,10)},
 inL2b(){const J=this.J;this.st.seam=-PI;J.ms.worn='joy';J.hpop(2);this.st.key=[-.25,.42,-.88];this.st.sil=[0,0,0,0];this.st.rk=[.70,.62,1.0,.7];this.unhide();this.hideAt((x,z,r)=>z<HILL[1]+1.0&&z>HILL[1]-5.5&&Math.abs(x-HILL[0])<5&&r<5)},
 upL2b(u,dt){this.hill();this.hillN(u,{e:S(this.T*2)>.2?1:0,m:9,w:1,rol:.14*S(this.T*6),pit:-.10,y:.06*Math.abs(S(this.T*6)),sp:12});{const f=Math.min(1.2,this.flash)*1.25,c=this.fcol||[1,1,1];this.st.pl=[O[0]+HILL[0]+.4,this.hy+2.4,O[2]+HILL[1]-2.6,4.2];this.st.pc=mul(c,f)}this.B.hd=[-.3,.2*S(u*3),.1];this.fallP(dt,16);this.st.ct=54+this.T*.2},
 inL2c(){this.inL2x()},
 inL2x(){this.st.pl=[0,0,0,0];this.st.seam=0;this.st.key=[-.35,.30,-.90];this.st.rk=[.80,.66,1.0,1.7];this.st.sil=[.035,.03,.085,.26];this.unhide();this.hideAt((x,z,r)=>z>14.5&&z<37&&Math.abs(x-HILL[0]-.5)<11&&r>.6&&r<5)},
 upL2c(u,dt){this.upL2(u,dt)},
 upL3(u,dt){this.upL2(u,dt);this.fallP(dt,14)},
 // ---- おしまい
 upZ1(u,dt){this.upL2(u,dt);const P=this.st.P;P.fade=[.010,.006,.014,ss(0,.92,u)];this.eyes=pulse(u,.95,1.08,1.80,2.25)}
});
// 小鳥の頭のてっぺん
const B_top=F=>mul(F.B.at,ZS).map((v,i)=>v+[0,.29,-.02][i]);
// 幻：水晶玉のように光の玉をかかえ、上から見おろす
POSES.hold=t=>{const b=bre(t*1.1,.4);return ST({root:[0,0,0],hips:[.04,0,.02],spine:[.08,.03,.02],chest:[.10+.02*b,.04,.03],neck:[.18,0,0],head:[.42,.04+.05*S(t*.8),.10],hs:1.12,fL:[2.4,1.3,.4,0,.3,0],fR:[-2.4,1.3,-.4,0,-.3,0],L:{t:[7.6,12.6+b,8.6],d:[-.42,.44,.80],n:[-.70,.70,.05],k:CLAW,p:[1,-.2,-.6],s:1.75},R:{t:[-7.6,11.6+b,8.6],d:[.42,.44,.80],n:[.70,.70,.05],k:CLAW,p:[-1,-.2,-.6],s:1.75},cane:null,wind:3.4,look:0})};
// ---------- 音：前半は、べちゃっ、だけ（あとは怒りの曲にまかせる）。タオルが落ちてからは、ひとつひとつに音がある ----------
// 1本にまとめた音（music/sfx.json。cine/mksfx.py で作ったもの）から切り出して鳴らす
class Cut{
 async load(){if(this.b||!Snd.x)return;const f=await fetch('bgm-sfx.json').then(r=>{if(!r.ok)throw Error('sfx '+r.status);return r.json()}),b=await new Promise((ok,no)=>{const p=Snd.x.decodeAudioData(Bgm.bytes('sfx',f,0),ok,no);if(p&&p.catch)p.catch(no)}),c=b.getChannelData(0),n=Math.round(b.sampleRate*.2);let m=0,k=0;for(let i=0;i<n;i++)if(Math.abs(c[i])>m){m=Math.abs(c[i]);k=i}this.o=k/b.sampleRate-.00125-f.mark;this.at=f.at;this.v=f.v;this.b=b}
}
// 花火の左右、速さ、大きさ、ぱらぱら
const DON=[[0,1,1,1],[-.6,1.02,.9],[.65,1.12,.85],[0,.9,.95],[.55,1.18,.8,.7],[0,.96,1,.9],[-.5,1.1,.85],[.5,1.0,.95,1],[0,1.15,.85],[0,1.06,.95,1.2],[-.7,1.2,.8],[.7,.94,.95,.8],[-.45,1.22,.75],[.45,1.08,.85],[-.55,1.0,.9,.9],[.55,1.16,.8]];
class Score{
 constructor(X,out,nb,o={}){const G=v=>{const g=X.createGain();g.gain.value=v;return g};this.X=X;this.nb=nb;this.off=o.off;this.T=0;this.bus=G(o.v??1);this.bus.connect(out);this.src=new Set();
  // 山びこ：.37秒ごとにくり返し、だんだんこもって遠くなる
  const d=X.createDelay(1),fb=G(.58),lp=X.createBiquadFilter(),hp=X.createBiquadFilter(),wet=G(.80);d.delayTime.value=.38;lp.type='lowpass';lp.frequency.value=3000;hp.type='highpass';hp.frequency.value=260;this.inp=G(1);this.inp.connect(this.bus);this.inp.connect(d);d.connect(lp).connect(hp).connect(fb).connect(d);hp.connect(wet).connect(this.bus);
  // 大きな洞くつのような響き
  const L=Math.round(X.sampleRate*4.2),ir=X.createBuffer(2,L,X.sampleRate);for(let k=0;k<2;k++){const a=ir.getChannelData(k);let z=0;for(let i=0;i<L;i++){const t=i/L,w=(Math.random()*2-1)*Math.exp(-t*6.2)*Math.min(1,i/900);const c=.10+.75*Math.exp(-t*7);z+=(w-z)*c;a[i]=z}}const cv=X.createConvolver(),h2=X.createBiquadFilter();h2.type='highpass';h2.frequency.value=240;cv.buffer=ir;const rv=G(.62);this.inp.connect(h2);hp.connect(h2);h2.connect(cv).connect(rv).connect(this.bus)}
 now(){return this.off===undefined?this.X.currentTime+.012:this.off+this.T}
 tone(t,ty,f0,f1,d,v,a=.004){const X=this.X,s=X.createOscillator(),g=X.createGain();s.type=ty;s.frequency.setValueAtTime(f0,t);s.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(g).connect(this.inp);s.start(t);s.stop(t+d+.03);this.src.add(s);s.onended=()=>this.src.delete(s)}
 nz(t,d,f0,f1,v,q=1,a=.003){const X=this.X,s=X.createBufferSource(),b=X.createBiquadFilter(),g=X.createGain();s.buffer=this.nb;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(g).connect(this.inp);s.start(t,Math.random()*1.5);s.stop(t+d+.03);this.src.add(s);s.onended=()=>this.src.delete(s)}
 // べ・ちゃっ
 splat(t,v){this.tone(t,'sine',240,58,.20,.95*v,.003);this.tone(t,'triangle',170,70,.10,.42*v);this.nz(t,.12,1500,260,2.1*v,1.1);this.nz(t+.050,.11,3300,1100,1.9*v,.9);this.nz(t+.085,.08,2100,2900,1.35*v,2.2);for(let i=0;i<7;i++){const f=420+Math.random()*900,a=t+.06+Math.random()*.17;this.tone(a,'sine',f,f*(1.5+Math.random()),.020+Math.random()*.03,(.20+.20*Math.random())*v,.002)}this.nz(t+.155,.07,1000,560,.9*v,3)}
 // 切り出した音を鳴らす。v 大きさ、r 速さ、d 何秒後、pan 左右（数か、時間でうごく列）
 play(n,{v=1,r=1,d=0,pan}={}){const S=this.sfx,X=this.X;if(!S||!S.b||!S.at[n])return;const[a,l]=S.at[n],s=X.createBufferSource(),g=X.createGain(),t=this.now()+d;s.buffer=S.b;s.playbackRate.value=r;g.gain.value=S.v[n]*v;let q=s;if(pan!==undefined&&X.createStereoPanner){g.gain.value*=1.41;const p=X.createStereoPanner();if(pan.length)p.pan.setValueCurveAtTime(pan,t,l/r);else p.pan.value=pan;q=s.connect(p)}q.connect(g).connect(this.bus);s.start(t,a+S.o,l);this.src.add(s);s.onended=()=>this.src.delete(s)}
 // 噴水の水音：k 大きさ、tc 変わる速さ
 water(k,tc=.45){const S=this.sfx,X=this.X;if(!S||!S.b)return;if(!this.wa){if(!k)return;const[a,l]=S.at.water,s=X.createBufferSource(),g=this.wa=X.createGain();s.buffer=S.b;s.loop=true;s.loopStart=a+S.o;s.loopEnd=a+S.o+l;g.gain.value=0;s.connect(g).connect(this.bus);s.start(this.now(),a+S.o);this.src.add(s)}this.wa.gain.setTargetAtTime(S.v.water*k,this.now(),tc)}
 ev(n,T,i){this.T=T;const R=Math.random;if(n==='pecho')return this.splat(this.now(),2.5);
  if(n==='water')return this.water(...i);
  // しぼむ玉は、左右に飛びまわる
  if(n==='pshu')return this.play(n,{pan:Float32Array.from({length:40},(_,k)=>-.6*Math.sin(k/39*2.2/2*14.5)*Math.pow(Math.max(0,1-k/39*1.1),.7))});
  if(n==='rub'){this.play('rub'+(i%2+2*(R()<.5?0:1)),{v:.85+R()*.3,r:.95+R()*.10,pan:i%2?.18:-.18});if(R()<.75)this.play('pk'+Math.floor(R()*4),{v:.6+R()*.6,r:.85+R()*.4,d:.03+R()*.17,pan:R()-.5});return}
  if(n==='don'){const[p,r,v,c]=DON[i];this.play(i===0||i===9?'donA':i%2?'donB':'donC',{r,v,d:.03,pan:p*.7});if(c)this.play('para',{v:c,r:.9+R()*.25,d:.30,pan:p*.6});return}
  this.play(n,i||{})}
 stop(d=.25){const X=this.X,t=X.currentTime,p=this.bus.gain;p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);p.linearRampToValueAtTime(0,t+d);const S=[...this.src];setTimeout(()=>{for(const s of S)try{s.stop()}catch(e){}try{this.bus.disconnect();this.inp.disconnect()}catch(e){}},d*1000+200)}
}
// ---- 1つの場面のために流す曲（しくみは music.js と同じ）
class Tune{
 constructor(k){this.k=k;this.v=null;this.b=[]}
 async load(){if(!Bgm.x||this.b.length)return this.b.length>0;const f=this.f=await Bgm.file(this.k),n=Math.min(2,f.part.length),b=[];for(let i=0;i<n;i++)b.push(await Bgm.open(this.k,f,i));this.b=b;return true}
 play(vol=1,skip=0){if(!this.b.length||!Bgm.x)return false;const X=Bgm.x,g=X.createGain();g.gain.value=vol;g.connect(Bgm.out);const f=this.f,v=this.v={k:this.k,f,D:f.n/f.sr,g,t0:X.currentTime+.02-skip,i:0,src:[],busy:0,vol};this.b.forEach((b,i)=>{Bgm.put(v,b,i);v.i=i+1});return true}
 at(){return this.v?Bgm.x.currentTime-this.v.t0:null}
 feed(){const v=this.v;if(v&&!v.dead&&this.f.part.length>1)Bgm.feed(v)}
 to(x,tc){const v=this.v;if(!v)return;const t=Bgm.x.currentTime,p=v.g.gain;p.cancelScheduledValues(t);p.setTargetAtTime(x*v.vol,t,tc)}
 stop(d=.03){const v=this.v;if(!v)return;this.v=null;v.dead=1;const t=Bgm.x.currentTime,p=v.g.gain;p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);p.linearRampToValueAtTime(0,t+d);setTimeout(()=>{for(const s of v.src.slice())try{s.stop()}catch(e){}v.g.disconnect()},d*1000+150)}
}
// ---------- 絵と音をいっしょに進める ----------
// タイトルの曲：落ちてくる所で消える [時刻, 大きさ, 変わる速さ]
const SONGV=[[0,.95,1.2],[CT.D+.55,0,.38]];
const RAGE0=CT.F; // 怒りの曲の頭
const Play={
 song(v,tc){this.sv=Bgm.dv=v;if(Bgm.x&&Bgm.dk){const t=Bgm.x.currentTime,p=Bgm.dk.gain;p.cancelScheduledValues(t);p.setTargetAtTime(v,t,tc)}},
 // 曲は、始まる前に開いておく
 async tunes(){if(!Snd.on||!Bgm.x)return;this.rage=this.rage||new Tune('rage');this.mini=this.mini||new Tune('mini');this.sfx=this.sfx||new Cut();try{await this.rage.load()}catch(e){}try{await this.mini.load()}catch(e){}try{await this.sfx.load()}catch(e){}},
 begin(){const F=this.F;this.si=0;this.sc=null;this.lag=0;this.dS=1/60;F.au=null;F.start();this.tunes();if(Snd.on&&Snd.x&&Snd.x.state==='running')try{const s=this.sc=new Score(Snd.x,Snd.s,Snd.nb);s.sfx=this.sfx;F.au=(n,T,i)=>{try{if(n==='rage'){if(this.rage)this.rage.play(1)}else if(n==='rageEnd'){if(this.rage)this.rage.stop(.03)}else if(n==='mini'){if(this.mini)this.mini.play(1)}else if(n==='miniEnd'){if(this.mini)this.mini.to(0,.45)}else if(n==='kira')Snd.paper(2,{v:.95,h:.25});else s.ev(n,T,i)}catch(e){}}}catch(e){this.sc=null}if(!this.dk0){this.dk0=Bgm.duck;Bgm.duck=()=>this.sv}},
 step(dt){const F=this.F;
  // 1こまの長さのばらつきをならして、動きをなめらかに見せる（合計の時間は変えない）
  this.dS+=(dt-this.dS)*.12;this.lag+=dt;let d=Math.max(0,Math.min(this.lag,this.dS+(this.lag-this.dS)*.16));if(this.lag-d>.25)d=this.lag;this.lag-=d;
  // 怒りの曲の間は、絵を曲の拍に合わせる
  const r=this.rage;if(r&&r.v&&F.T>RAGE0&&F.T<CT.I+.6){const e=RAGE0+r.at()-F.T;if(Math.abs(e)<1.2)d=Math.max(0,d+Math.max(-.012,Math.min(.030,e*.12)))}
  let n=0;do{const h=Math.min(d,.045);if(!F.step(h||1e-4))return false;d-=h}while(d>1e-4&&n++<12);while(this.si<SONGV.length&&SONGV[this.si][0]<=F.T){const[,v,tc]=SONGV[this.si++];this.song(v,tc)}if(this.mini)this.mini.feed();F.frame();return true},
 end(d=.25){const F=this.F;if(F){F.au=null;F.stop()}for(const t of[this.rage,this.mini])if(t)t.stop(d);if(this.sc)this.sc.stop(d>.4?1.6:d);this.sc=null;if(this.dk0){Bgm.duck=this.dk0;this.dk0=null;this.song(Bgm.duck(),d>.4?1.1:.35)}},
 // 使う道具をぜんぶ一度だけ動かしておく（始まってから画面が止まらないように）。絵は、いまのタイトルと同じ
 warm(){const F=this.F,z=[0,-40,0],w=[1,1,1];F.au=null;F.start();try{F.step(1e-3);F.mir=1;F.refA=.5;F.jOff=F.jMir=0;F.cam=Object.assign({},F.cam,{fz:3,fk:.6});F.rings=[{p:z,s:.01,c:w,d:w,k:0,t:0,pr:1,sd:0,fl:0,a:.01}];F.beams=[{a:z,b:[0,-39,0],c:w,o:.01,w0:.01,w1:.01,sd:0}];F.ball=.01;F.ballP=z;F.roseA=.03;F.roseR=.01;F.roseY=-40;F.phA=.01;F.fw=[{p:z,r:.01,k:0,a:w,b:w,t:-1,sd:1,n:40}];F.logoGo();if(F.lg){F.lg.t=-9;F.lg.al=0}F.towelOn=1;F.towelHide=0;F.cloth.aim({c:[0,-60,0],R:3,b:()=>0});F.cloth.snap();F.tow=null;F.frame()}finally{F.stop()}},
 // タイトルをはなれたら、使った場所を返す
 free(){if(!this.ready){this.dead=1;return}this.ready=0;this.end(.05);const g=this.W.g,P=this.P,vb=q=>{if(!q)return;if(q.a)g.deleteVertexArray(q.a);if(q.b)g.deleteBuffer(q.b)};for(const k in P.V)vb(P.V[k]);for(const k in P.I)vb(P.I[k]);for(const k in P.obj)vb(P.obj[k]);g.deleteVertexArray(P.em);for(const m of[this.mj,this.mb]){g.deleteVertexArray(m.va);for(const b of m.bufs||[])g.deleteBuffer(b)}for(const t of[this.suit,this.white,this.pics,this.eyeT,this.glT])g.deleteTexture(t);this.st.unsize();g.deleteVertexArray(this.st.em);const f=this.fx;for(const v of[f.va,f.vr])g.deleteVertexArray(v);for(const b of[f.ib,f.rb])g.deleteBuffer(b);this.PG.free();for(const k of['F','J','J2','B','N','P','st','fx','PG','mj','mb','suit','white','pics','eyeT','glT','rage','mini','sfx'])this[k]=null;window.MODELS_C=null}
};
// ---------- 用意と、始まり・終わり ----------
const progs=g=>new Progs(g).add('toon',TVS(0),TFS()).add('line',TVS(1),TFL()).add('td',TD,FNO).add('sky',VQ,SKF()).add('fx',Fx.FXV,Fx.FXF).add('rib',Fx.RBV,Fx.RBF).add('pdn',VQ,PDN).add('pbl',VQ,PBL).add('pdf',VQ,PDF).add('pd2',VQ,PD2).add('prm',VQ,PRM).add('pry',VQ,PRY).add('pfn',VQ,PFN)
 .add('wa',WAV,WAF()).add('cu',CUV,CUF()).add('dr',DRV,DRF).add('mc',MCV,MCF).add('bm',BMV,BMF).add('ob',OBV,OBF).add('rs',RSV,RSF).add('oj',OJV(0),OJF()).add('ol',OJV(1),OJL).add('fw',FWV,FWF).add('ph',TVS(0),PHF()).add('sp',SPV,SPF).add('lg',LGV,LGF);
const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error(src));document.head.append(s)}),nap=(ms=0)=>new Promise(r=>setTimeout(r,ms));
// 闇にひらく、赤い目
const eyePic=()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');for(const s of[-1,1]){g.save();g.translate(256+s*74,132);const q=g.createRadialGradient(0,0,4,0,0,92);q.addColorStop(0,'rgba(255,40,30,.75)');q.addColorStop(.4,'rgba(220,10,20,.28)');q.addColorStop(1,'rgba(160,0,10,0)');g.fillStyle=q;g.fillRect(-120,-120,240,240);g.beginPath();g.moveTo(s*-34,16);g.quadraticCurveTo(s*-4,-6,s*40,-20);g.quadraticCurveTo(s*30,18,s*2,24);g.quadraticCurveTo(s*-20,26,s*-34,16);g.closePath();g.shadowColor='#ff2a1c';g.shadowBlur=26;g.fillStyle='#ff5a3a';g.fill();g.fill();g.shadowBlur=0;g.beginPath();g.moveTo(s*-22,14);g.quadraticCurveTo(s*0,-1,s*30,-11);g.quadraticCurveTo(s*22,13,s*2,18);g.quadraticCurveTo(s*-12,20,s*-22,14);g.closePath();g.fillStyle='#ffd9a0';g.fill();g.restore()}return c};
// 指先のきらめき
const glintPic=()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.translate(128,128);const q=g.createRadialGradient(0,0,2,0,0,90);q.addColorStop(0,'rgba(255,40,28,.85)');q.addColorStop(.35,'rgba(226,12,20,.34)');q.addColorStop(1,'rgba(200,0,10,0)');g.fillStyle=q;g.fillRect(-128,-128,256,256);const s4=(R,w,col,a)=>{g.save();g.rotate(a);g.fillStyle=col;g.beginPath();for(let i=0;i<8;i++){const t=i*PI/4,r=i%2?w:R;g.lineTo(S(t)*r,-C(t)*r)}g.closePath();g.fill();g.restore()};s4(62,7,'#e8131c',PI/4);s4(124,10,'#e8131c',0);s4(104,6,'#fff',0);s4(44,4,'#fff',PI/4);g.beginPath();g.arc(0,0,11,0,7);g.fillStyle='#fff';g.fill();return c};
const Cine={ready:0,T:0,
 load(){return this.ld||(this.ld=this.load_())},
 async load_(){const W=this.W=G_.W,g=W.g,PG=this.PG=progs(g);await script('m-jester.js');const M=window.MODELS_C;this.mj=await loadMesh(g,M.jester);this.mb=await loadMesh(g,M.bird);M.jester=M.bird=null;
  const N=this.N=await Folk.person(W,'nova');{const A=Object.assign({},N.def.anims),id=A.idle;A.cine={look:0,f:(P,t,a)=>{id.f(P,t,a);const n=this.F.nv;P.e('root',n.pit,0,n.rol)}};N.def=Object.assign({},N.def,{anims:A,look:0,over:null})}N.on=false;await nap();
  while(PG.busy())await nap(30);while(!PG.next())await nap();
  this.st=new Stage(W,PG);this.fx=new Fx(g,PG);this.suit=canvasTex(g,suit(1024));this.white=canvasTex(g,(()=>{const c=document.createElement('canvas');c.width=c.height=4;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,4,4);return c})());await nap();
  if(document.fonts&&document.fonts.load)await Promise.race([document.fonts.load('900 100px "Zen Maru Gothic"','ちゅんべゃっぷし〜ごふぁさぽばキラどーゴ').catch(()=>{}),nap(1200)]);this.pics=canvasTex(g,PICS(),{pre:1});this.eyeT=canvasTex(g,eyePic(),{pre:1});this.glT=canvasTex(g,glintPic(),{pre:1});await nap();
  const J=this.J=new Jester('jester',this.mj,1);J.atlas=this.suit;J.fx=null;J.vf=this.fx;const G=this.J2=new Jester('phantom',this.mj,2);G.atlas=this.suit;G.vf=null;const B=this.B=new Bird(this.mb,this.white),P=this.P=new Props(g,PG),cl_=this.cloth=new Drape();P.mesh('towel',cl_.V,1);P.mesh('sheet',new Float32Array(16*26*6*12),1);
  this.F=new Film({W,st:this.st,PG,fx:this.fx,J,J2:G,B,N,P,cloth:cl_,pics:this.pics,eyeT:this.eyeT,glT:this.glT});await this.F.logoPrep();if(this.dead){this.ready=1;this.free();return}this.warm();this.ready=1;if(this.dead)this.free()}
};
Object.assign(Cine,Play);Cine.POSES=POSES;Cine.CT=CT;Cine.k={CAMS,ST,staff,held,plant,FIST,GRIP,REST,OPEN,SPREAD,CLAW,E,bre,lerpN,add,sub,mul};Cine.Score=Score;window.Cine=Cine;
})();
