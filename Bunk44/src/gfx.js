// Rendering: one baked-light shader for the whole bunk, plus live light for things that move.
import { WebGLRenderer, Scene, PerspectiveCamera, Mesh, BufferGeometry, BufferAttribute, RawShaderMaterial, GLSL3, Texture, DataTexture, CanvasTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGBAFormat, NoColorSpace, DoubleSide, Vector2, Vector4, Vector3, Matrix4, ColorManagement, LinearSRGBColorSpace, UniformsUtils } from 'three'
import { gunzipSync } from 'fflate'
import { get, cannotOpen } from './net'
ColorManagement.enabled = false
export const canvas = document.querySelector('canvas')
export const gl = (() => { try { return new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false }) } catch (e) { cannotOpen('Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome.'); throw e } })()
gl.outputColorSpace = LinearSRGBColorSpace
export const scene = new Scene(), cam = new PerspectiveCamera(66, .5, .012, 60)
cam.rotation.order = 'YXZ'; scene.add(cam)
const v3 = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
// Every light is a colour the game can change at any moment. Baking did the hard part.
export const U = {
  lamp: { value: v3() }, corr: { value: v3() }, moon: { value: v3() }, tube: { value: v3() }, spill: { value: v3() }, amb: { value: v3() },
  lampAt: { value: v3(1.162, 1.07, .292) }, torchAt: { value: v3() }, torchTo: { value: v3(0, 0, -1) }, torch: { value: 0 }, medicAt: { value: v3() }, medicTo: { value: v3(0, 0, -1) }, medic: { value: 0 }, sunk: { value: 0 }, gash: { value: new Vector4(0, -9, 0, 0) }, wade: { value: new Vector4(0, -99, 0, 0) }, time: { value: 0 }, eye: { value: v3() },
  feet: { value: new Vector3(-3, -3, 0) }, gap: { value: 0 }, sil: { value: new Vector3(9, 0, .1) }, glow: { value: v3(1, .98, .8) }, flash: { value: 0 }, hut: { value: 1 }, hutman: { value: 0 }, wet: { value: 0 }, own: { value: 0 }, dawn: { value: 0 },
  away: { value: v3(1, 1, 0) }, res: { value: new Vector3(1, 1, 1) }, expo: { value: 1 }, shut: { value: 0 }, sat: { value: 1 }, bare: { value: 0 }, tDet: { value: null }
}
const HEAD = `precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform vec3 medicAt,medicTo;uniform float medic;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare,own,sunk;uniform vec4 gash,wade;
`
const POST = `
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.27,.93,length(q*vec2(.92,1.)));
  if(sunk>.001){float z=1./gl_FragCoord.w,m=exp(-z*z*3.4);c=mix(c,mix(vec3(.034,.021,.009)*(.25+1.5*smoothstep(-.3,.6,q.y+.05*sin(q.x*9.+time*2.3))),c*vec3(1.,.74,.42),m),sunk);}
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.016-.009*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`
const VERT = `precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
#ifdef MORPH
in vec3 pos2,nor2;uniform float blend;
#endif
#ifdef RAVI
uniform vec3 eyeMid,neck;
uniform mat3 faceAxes;
uniform vec4 expression,gesture,offer;
uniform vec2 gaze,focus;
out vec3 features;
#endif
#ifdef RECRUIT
in vec4 anatomy;
out vec4 anatomical;
#endif
out vec3 P,N,O;out vec2 T;out vec4 S;
#if defined(BLADE) || defined(ROOM)
uniform float time;
#endif
void main(){vec3 p=position,n=normal;
#ifdef BLADE
// rain and wind: the tips move, the roots don't
float sw=uv.y*uv.y;p.x+=sw*(.012*sin(time*1.7+p.x*1.9+p.z*1.3)+.006*sin(time*7.3+p.x*31.+p.z*17.));p.z+=sw*.010*sin(time*2.3+p.z*2.7);
#endif
#ifdef RECRUIT
anatomical=anatomy;
#endif
#ifdef MORPH
p=mix(p,pos2,blend);n=normalize(mix(n,nor2,blend));
#endif
#ifdef RAVI
// Measurements in metres from the midpoint of the two eyes in the original pose.
features=transpose(faceAxes)*(p-eyeMid);
float side=abs(features.x),height=features.y,depth=features.z;
vec3 upFace=faceAxes[1];
float front=smoothstep(-.024,.004,depth);
float eyeDist=abs(side-.029);
float lids=(1.-smoothstep(.014,.023,eyeDist))*(1.-smoothstep(.007,.019,abs(height)))*front;
float iris=(1.-smoothstep(.006,.012,eyeDist))*(1.-smoothstep(.005,.011,abs(height)))*front;
p+=faceAxes[0]*focus.x*iris;
p+=upFace*(focus.y*iris-(height+.002)*lids*expression.x);
float brow=(1.-smoothstep(.006,.015,abs(height-.023)))*(1.-smoothstep(.012,.027,eyeDist))*front;
p+=upFace*brow*expression.z*(.005-.08*side);
float jaw=(1.-smoothstep(.025,.064,side))*smoothstep(-.035,.012,depth)*
          smoothstep(.059,.072,-height)*(1.-smoothstep(.099,.146,-height));
p-=(upFace*.012+faceAxes[2]*.002)*jaw*expression.y;
float corners=(1.-smoothstep(.004,.018,abs(side-.020)))*(1.-smoothstep(.003,.018,abs(height+.066)));
// Lift the cheek with the mouth, with a slightly stronger smile on one side.
float smile=expression.w*front*(1.+.16*sign(features.x));
float cheekPad=(1.-smoothstep(.004,.029,abs(side-.037)))*(1.-smoothstep(.008,.033,abs(height+.032)));
p+=upFace*(corners*.007+cheekPad*.003)*smile;
p+=faceAxes[0]*sign(features.x)*corners*.0025*smile;
p+=faceAxes[2]*cheekPad*.0018*smile;
#ifdef RAVI_SIT
// Lower the forearm from the elbow. Taper into the sleeve, leaving the thigh still.
float arm=smoothstep(.29,.355,p.z)*smoothstep(.31,.475,p.y)*smoothstep(.015,.17,p.x);
float angle=arm*gesture.x;
mat2 bend=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
vec2 elbow=vec2(.04,.36);
p.xy=elbow+bend*(p.xy-elbow);n.xy=bend*n.xy;
// The other forearm turns at its own elbow when he holds something out.
vec3 fe=vec3(.35,.32,.07),fa=position-fe;float fw=prop.a*offer.w;
if(fw!=0.){float fc=cos(fw),fs=sin(fw);p=fe+fa*fc+cross(offer.xyz,fa)*fs+offer.xyz*dot(offer.xyz,fa)*(1.-fc);n=n*fc+cross(offer.xyz,n)*fs+offer.xyz*dot(offer.xyz,n)*(1.-fc);}
float weight=smoothstep(.51,.625,position.y)*(1.-smoothstep(.30,.335,position.z));
#elif defined(RAVI_FALLEN)
float weight=smoothstep(.59,.73,p.y)*(1.-smoothstep(.125,.23,p.x));
float handWeight=smoothstep(.20,.38,p.x)*smoothstep(.69,.86,p.y);
p+=handWeight*vec3(.021,.032,.012)*gesture.y;
// offer.x closes the fingers across the palm. offer.yzw moves the hand, from the elbow up.
vec3 knuckle=vec3(.416,.935,.08),across=vec3(-.483,.833,-.269),fp=position-knuckle;
float finger=smoothstep(-.012,.045,dot(fp,vec3(.865,.406,-.296)))*step(.3,position.x)*step(.8,position.y);
float fa=offer.x*finger,fc=cos(fa),fs=sin(fa);vec3 fd=p-knuckle;
p=knuckle+fd*fc+cross(across,fd)*fs+across*dot(across,fd)*(1.-fc);n=n*fc+cross(across,n)*fs+across*dot(across,n)*(1.-fc);
p+=handWeight*offer.yzw;
#else
float weight=smoothstep(.464,.545,p.y)*smoothstep(.12,.25,p.z);
#endif
vec2 a=gaze*weight;
mat2 nod=mat2(cos(a.y),sin(a.y),-sin(a.y),cos(a.y));
mat2 turn=mat2(cos(a.x),-sin(a.x),sin(a.x),cos(a.x));
float roll=gesture.z*weight;
mat2 tilt=mat2(cos(roll),sin(roll),-sin(roll),cos(roll));
p-=neck;p.xy=tilt*p.xy;p.yz=nod*p.yz;p.xz=turn*p.xz;p+=neck;
n.xy=tilt*n.xy;n.yz=nod*n.yz;n.xz=turn*n.xz;
#endif
#ifdef ROOM
// The six occupied bunks have their own sleeping poses under the covers.
// Exclude the two front right beds and all the loose props.
if(prop.x>.99 && prop.y>.99 && abs(prop.z-.333)<.01 && (p.x<0. || p.z>4.)){
  float back=step(4.,p.z), upper=step(1.,p.y);
  float id=4.*step(0.,p.x)+2.*back+upper;
  vec2 chest=vec2(abs(p.x)-2.31,p.z-2.55-3.*back)*vec2(3.3,5.);
  float breath=.5+.5*sin(time*(1.29+.074*id)+id*2.39);
  p.y+=.013*breath*exp(-dot(chest,chest))*smoothstep(.49,.68,p.y-.93*upper);
}
#endif
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`
const BODY = `precision highp float;in vec3 position,normal;in vec2 uv,ao;in vec4 skinIndex,skinWeight,eyes;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform mat4 bones[37];uniform vec3 look;
#ifdef HEAD_
in vec3 blink,open,brows,smile;uniform float grin;
#endif
out vec3 P,N,O,R;out vec2 T,AO;out vec4 S,EY;
#ifdef SHELL
uniform float shell;
#endif
void main(){vec3 p=position,n=normal;
#ifdef HEAD_
p+=(blink*look.x+open*look.y+brows*look.z+smile*grin)*.02;
#endif
ivec4 i=ivec4(skinIndex+.5);vec4 w=skinWeight/max(.001,dot(skinWeight,vec4(1.)));mat4 b=bones[i.x]*w.x+bones[i.y]*w.y+bones[i.z]*w.z+bones[i.w]*w.w;
vec4 q=modelMatrix*(b*vec4(p,1.));P=q.xyz;O=R=p;
#ifdef SHELL
R=position;q.xyz+=normalize(mat3(modelMatrix)*(mat3(b)*(n+vec3(0.,-.25,-.15))))*shell*.0027;P=q.xyz;
#endif
N=mat3(modelMatrix)*(mat3(b)*n);T=uv;S=vec4(.8,.1,0.,1.);AO=ao;EY=eyes;
#ifndef HEAD_
{float bare=0.;for(int k=0;k<4;k++){int j=i[k];j=j>20?j-16:j;bare+=w[k]*(j>5&&j<16||j==3||j==4?1.:0.);}EY=vec4(bare,0.,0.,0.);}
#endif
gl_Position=projectionMatrix*viewMatrix*q;}`
// Sample the same world-space road on both sides of the terrain boundary.
const ROAD = `
// each corner is worked out from whole numbers, so the squares on both sides agree on it
float corner(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float roadNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  vec4 t=vec4(corner(i),corner(i+vec2(1.,0.)),corner(i+vec2(0.,1.)),corner(i+1.));
  return mix(mix(t.x,t.y,f.x),mix(t.z,t.w,f.x),f.y);
}
vec3 roadSurface(vec3 d, vec3 horizon){
  float range=eye.y/(-d.y);
  vec2 road=eye.xz+range*d.xz;
  float soil=roadNoise(road*2.6)*.64+roadNoise(road*13.)*.36;
  float lateral=abs(road.y+7.5+.205*(road.x-8.6)+.16*(soil-.5));
  float rut=1.-smoothstep(.06,.26,abs(lateral-.77));
  float wet=rut*smoothstep(.42,.72,soil);
  vec3 ground=vec3(.0038,.0034,.0027)*(.52+soil)+vec3(.007,.011,.016)*wet;
  ground+=vec3(.072,.085,.11)*flash*(soil+wet);
  return mix(ground,horizon,smoothstep(6.,22.,range));
}`
const FRAG = HEAD + `uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;
#ifdef TINT
uniform vec3 tint;uniform float pale;
#endif
in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;` + POST + ROAD + `
#ifdef REAL
uniform sampler2D tNor,tGrain;
// back and forth, so a picture whose edges don't meet has no seams
vec2 fold(vec2 p){return abs(fract(p*.5)*2.-1.);}
float hash1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash1(i),hash1(i+vec2(1.,0.)),f.x),mix(hash1(i+vec2(0.,1.)),hash1(i+1.),f.x),f.y);}
// one drop at a time in every hand's breadth of water: a ring that opens and is gone
vec2 ripple(vec2 p,float k){vec2 i=floor(p*k),f=fract(p*k)-.5;float s=hash1(i),t=fract(time*(.9+s*.5)+s*7.);float n=mod(floor(time*(.9+s*.5)+s*7.),61.);vec2 c=vec2(hash1(i+3.1+n),hash1(i+9.7+n))*.4-.2;vec2 d=f-c;float l=length(d),w=(l-t*.30)*42.;return d/max(l,.01)*sin(w)*exp(-w*w*.10)*(1.-t);}
#endif
#ifdef RAVI
in vec3 features;
uniform vec4 expression;
#endif
#ifdef RECRUIT
in vec4 anatomical;
uniform sampler2D portrait;
uniform vec3 eyeMap,mouthMap,complexion,crop,fabric;
uniform float hairline;
#endif
#ifdef HUT
float gh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85);}
float gz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1.,0.)),f.x),mix(gh(i+vec2(0.,1.)),gh(i+1.),f.x),f.y);}
#endif
#ifdef FOLK
in vec4 EY;in vec2 AO;in vec3 R;
uniform sampler2D tNor;uniform vec3 tone;uniform vec2 aim;uniform float soaked,bump,lidded,dead,shine;uniform vec3 shorn,tan_;
float hash2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85);}
#define BOOT .302
#define FOOTX .092
#define FRONT .018
#define CAPZ .160
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash2(i),hash2(i+vec2(1.,0.)),f.x),mix(hash2(i+vec2(0.,1.)),hash2(i+1.),f.x),f.y);}
// Where the hair stops: low in front of the ears, over them, and down to the nape. p: his head at rest.
float scalp(vec3 p){float z=p.z,ax=abs(p.x);float f=mix(1.612,1.640,smoothstep(-.050,-.018,z));f=mix(f,1.650,smoothstep(-.010,.012,z));f=mix(f,1.692,smoothstep(.018,.034,z));f=mix(f,1.670,smoothstep(.060,.070,z));f=mix(f,1.712,smoothstep(.078,.096,z));f=mix(f,1.733-.08*max(0.,ax-.030),smoothstep(.100,.126,z));return p.y-f+.007*(nz(p.xy*240.+p.z*190.)-.5)+.007*(nz(p.zy*620.+p.x*500.)-.5);}
#ifdef SHELL
uniform float shell;
#endif
// an eye is drawn, not modelled: the ball turns, the lids and the light stay where they are
vec3 eyeball(vec2 p,out float spark){
  // The lids and corneal reflection stay fixed to the head. Move the
  // iris and pupil together in the eye's own horizontal/vertical axes.
  vec2 q=p;
  vec2 offset=clamp(aim,vec2(-.42,-.26),vec2(.42,.26));
  p-=offset;
  p*=1.+.65*offset*offset;
  float r=length(p),px=max(fwidth(r),.004);
  float a=atan(p.y,p.x);
  const float RI=.455,PU=.21;
  float sclera=length(q),angle=atan(q.y,q.x);
  float veins=smoothstep(.52,.78,nz(vec2(angle*5.5,sclera*5.))*.6+nz(vec2(angle*17.+3.2*sclera,sclera*11.))*.5)*smoothstep(.40,.95,sclera);
  vec3 white=mix(vec3(.25,.225,.195),vec3(.22,.105,.08),clamp(veins*.6+.35*smoothstep(.62,1.05,abs(q.x)),0.,1.));
  float fib=nz(vec2(a*14.,r*6.))*.6+nz(vec2(a*37.,r*9.))*.4;vec3 iris=vec3(.040,.019,.010)*(.42+1.05*fib)*mix(1.3,.4,smoothstep(RI*.55,RI,r));iris*=1.+.9*smoothstep(.15,-.35,p.y)*smoothstep(PU,PU+.1,r);
  iris=mix(iris,vec3(.003),1.-smoothstep(PU-px,PU+px+.015,r));vec3 c=mix(iris,white,smoothstep(RI-.028-px,RI+.022+px,r));
  float lid=1.-.80*smoothstep(-.02,.40,q.y)-.36*smoothstep(.10,.42,-q.y)-.35*smoothstep(.45,.95,abs(q.x));c*=clamp(lid,.13,1.);
  float px2=max(fwidth(q.x),.004);spark=(1.-smoothstep(.052,.070+px2,length((q-vec2(-.135,.165))*vec2(1.,1.25))))+.30*(1.-smoothstep(.02,.04+px2,length(q-vec2(.16,-.17))));return c;}
vec3 lam(float d,float w){vec3 k=vec3(.24,.13,.10)*w;vec3 c=clamp((vec3(d)+k)/(1.+k),0.,1.);return c*mix(vec3(1.),c,.30*w);}
#else
vec3 lam(float d,float w){return vec3(max(0.,d));}
#endif
float tube1(float x,float t){return smoothstep(.75+.22*t,.25,abs(x));}   // water draws a light out towards whoever looks at it
float box(vec2 p,vec2 c,vec2 h,float s){vec2 q=(abs(p-c)-h)/s;return smoothstep(1.,-1.,q.x)*smoothstep(1.,-1.,q.y);}
void main(){
  vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;
  vec3 V=eye-P;float dist=length(V);V/=dist;
float skin=0.,ball=0.,spark=0.,oral=0.,nape=0.;
#ifdef FOLK
  vec3 tn=texture(tNor,T).rgb;vec3 tc=texture(tCol,T).rgb,alb;float rough,det,kind;
  {vec3 q0=cross(dFdy(P),n),q1=cross(n,dFdx(P));vec2 s0=dFdx(T),s1=dFdy(T);vec3 tg=q0*s0.x+q1*s1.x,bt=q0*s0.y+q1*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float k=dm==0.?0.:inversesqrt(dm);vec2 m=(tn.xy*2.-1.)*bump;
   if(EY.z<.5)n=normalize(tg*(m.x*k)-bt*(m.y*k)+n*sqrt(max(.1,1.-dot(m,m))));}
#ifdef HEAD_
  float browed=0.,lips=step(abs(R.x),.042)*step(R.y,1.650)*step(.018,R.z),gum=step(.03,EY.w)*lips,crop=step(.24,EY.w)*(1.-lips);ball=step(.5,EY.z);skin=1.-ball-gum;alb=tc*tc;{float hair=max(crop,1.-smoothstep(.10,.42,dot(tc*tc,vec3(.4,.4,.2))/dot(tone*tone,vec3(.4,.4,.2))));alb=mix(alb,min(alb,shorn),crop);alb*=mix(vec3(1.),tan_,skin*(1.-hair));browed=hair;oral=gum;alb*=mix(vec3(1.),vec3(.30,.23,.20),gum);rough=mix(mix(.60,.44,soaked),.86,hair*(1.-ball)*(1.-gum));n=normalize(mix(n,normalize(N)*(gl_FrontFacing||crop>.5?1.:-1.),crop>.5?1.:max(.35,hair*.8)*(1.-ball)));}det=.10;kind=0.;
  {float hs=scalp(R)+(nz(R.xy*260.+R.z*190.)-.5)*.006+(nz(R.xy*900.+R.z*640.)-.5)*.006,hm=smoothstep(-.012,.012,hs)*(1.-gum)*(1.-ball)*step(1.55,R.y);
#ifdef SHELL
   vec3 hc=R*880.+vec3(nz(R.xy*90.),nz(R.yz*90.),nz(R.zx*90.))*2.4;vec3 hi=floor(hc);float fine=smoothstep(.30,1.5,length(fwidth(R))*880.);float len=mix(.30+.70*hash2(hi.xy+hi.z*17.3),.55+.30*nz(R.xy*300.+R.z*210.),fine*.85)*smoothstep(-.001,.046,hs);if(ball+gum>.5||len<shell)discard;alb=shorn*(.24+.58*shell)*(.8+.4*mix(hash2(hi.zy+hi.x*3.7),.5,fine));rough=.78;det=0.;skin=0.;n=normalize(normalize(N)+(fract(vec3(hash2(hi.xy),hash2(hi.yz),hash2(hi.zx)))-.5)*mix(.8,.22,fine));
#else
   vec3 bare=max(alb,tone*tone*tan_*.80);alb=mix(mix(alb,bare,max(step(.001,R.y-mix(1.62,1.40,step(R.z,.02)))*crop,smoothstep(.040,.052,abs(R.x))*smoothstep(1.655,1.675,R.y)*smoothstep(.070,.084,R.z)*smoothstep(.135,.115,R.z))),mix(shorn*.55,tone*tone*tan_*.22,.34),hm*.90);
   nape=smoothstep(.030,.010,R.z)*smoothstep(1.645,1.625,R.y)*(1.-hm);alb=mix(alb,max(alb,bare),nape);   // the picture of his face has nothing for the back of his neck
rough=mix(rough,.85,hm);skin*=1.-hm*.9;
   // pores, and the grease on a forehead and a nose in the wet
   float po=nz(R.xy*900.+R.z*700.),pq=nz(R.zy*520.+R.x*430.);alb*=1.+(po-.5)*.16*skin;rough=mix(rough,mix(.46,.22,soaked)+.24*pq,skin*.85*(1.-browed));n=normalize(n+(vec3(po,pq,nz(R.xz*760.))-.5)*.085*skin);
   alb=mix(vec3(dot(alb,vec3(.3,.55,.15))),alb,mix(1.,.86,skin));
#endif
  }
  if(ball>.5){alb=eyeball(EY.xy*1.5,spark);rough=.25;det=0.;}
#else
  // the map has cloth, skin and boot on one scale, so a seam between two of them reads as skin: only arms and neck may be bare
  skin=smoothstep(.2,.4,tn.b)*smoothstep(.8,.6,tn.b)*smoothstep(.45,.65,EY.x);float hem=R.y-BOOT-.006*sin(atan(R.z-.01,abs(R.x)-.10)*5.)*step(R.y,.45),boot=max(smoothstep(.75,.95,tn.b)*step(R.y,BOOT+.03),smoothstep(.0015,-.0015,hem));alb=mix(tc*tc,tc*tc*4.*tone*tone*tan_,skin);kind=1.-skin-boot;kind=kind>.5?1.:0.;det=mix(1.,.10,max(skin,boot));rough=mix(mix(.92,.50,soaked),mix(.58,.36,soaked),max(skin,boot));
  {float low=smoothstep(.0015,-.0015,hem);alb=mix(alb,vec3(.0125,.012,.0115)*(.75+.6*nz(R.xy*70.)),low*step(.5,1.-skin));alb*=1.-.62*exp(-max(0.,hem)*70.)*(1.-low);
   if(low>.5){float bx=abs(abs(R.x)-FOOTX),up=smoothstep(.085,.10,R.y)*smoothstep(.292,.285,R.y),front=step(FRONT,R.z),lace=up*front*step(bx,.021),row=fract(R.y*58.+(abs(R.x)-FOOTX)*9.*sign(fract(R.y*29.)-.5));
    alb*=1.-.55*up*front*smoothstep(.030,.022,bx);alb=mix(alb,vec3(.040,.037,.031),lace*smoothstep(.34,.26,abs(row-.5))*step(.16,abs(row-.5)*0.+.2));
    float cap=abs(R.z-CAPZ-.018*cos(bx*40.));alb*=1.-.5*smoothstep(.0035,.0015,cap)*step(R.y,.09)*(1.-lace);
    alb=mix(alb,vec3(.0045),smoothstep(.030,.026,R.y));alb=mix(alb,vec3(.030,.027,.021),smoothstep(.0035,.0015,abs(R.y-.031)));
    float clay=smoothstep(.42,.72,nz(R.zy*31.+R.x*9.)*.6+nz(R.xz*83.)*.4+.34-R.y*2.6);alb=mix(alb,vec3(.060,.034,.019)*(.6+.7*nz(R.zx*160.)),clay*.72);rough=mix(rough,.80,clay*.6);}}   // trousers bloused over the boots, with their own shadow
  alb*=mix(1.,.50,soaked*(1.-skin));alb*=mix(1.,.82,kind);
  if(skin>.3){float po=nz(R.xy*620.+R.z*500.),pq=nz(R.zy*150.+R.x*130.);alb=mix(vec3(dot(alb,vec3(.3,.55,.15))),alb,.84)*(.90+.20*pq)*(.94+.12*po);rough=mix(.52,.28,soaked)+.26*pq;n=normalize(n+(vec3(po,pq,nz(R.xz*540.))-.5)*.10);}
#endif
#elif defined(VCOL)
  vec3 alb=S.rgb;float rough=.80,det=.12,kind=0.;
#ifdef MAN
  // singlet and shorts, cut by where the cloth would be on a man standing straight
  if(T.y>.05){
    float rx=abs(T.x-.5),ry=T.y*2.;
    if(ry<.655||ry>1.265+.13*(rx*rx)/.0058||(ry>1.06&&rx>mix(.178,.120,smoothstep(1.12,1.34,ry))))discard;
    float w=max(fwidth(ry),.0008),e=1.-.45*smoothstep(.012,.0,min(abs(ry-.985),min(ry-.655,abs(ry-1.265-.13*(rx*rx)/.0058))));
    alb*=mix(vec3(.036,.046,.033),vec3(.30,.305,.28)*(1.+.07*sin(T.x*150.+ry*9.)*smoothstep(1.25,1.0,ry)),smoothstep(-w,w,ry-.98))*e;
  }
#endif
#else
#ifdef BLADE
  vec3 alb=S.rgb*S.rgb;float rough=.62,det=0.,kind=0.;n=normalize(n*.55+vec3(0.,.85,0.));
#else
  vec4 tx=texture(tCol,T);vec3 alb=tx.rgb*tx.rgb;float rough=S.r,det=S.g,kind=S.b*3.;
#endif
#ifdef REAL
  kind=S.b*5.;vec3 N0=n;
  {vec2 m=texture(tNor,T).xy*2.-1.;vec3 q0=cross(dFdy(P),n),q1=cross(n,dFdx(P));vec2 s0=dFdx(T),s1=dFdy(T);vec3 tg=q0*s0.x+q1*s1.x,bt=q0*s0.y+q1*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float k=dm==0.?0.:inversesqrt(dm);n=normalize(tg*(m.x*k)-bt*(m.y*k)+n*sqrt(max(.1,1.-dot(m,m))));}
#endif
#ifdef PIC
  if(tx.a<.35)discard;rough=.75;det=0.;if(pic>.5&&!gl_FrontFacing)alb=pic>1.5?vec3(.05,.055,.045):vec3(.52,.47,.34);
#endif
#endif
  // close-up grain that the baked colour is too coarse to hold
  vec3 a=abs(normalize(cross(dFdx(O),dFdy(O))));vec2 uvd=a.x>a.y&&a.x>a.z?O.zy:a.y>a.z?O.xz:O.xy;
  float scale=kind<.5?1.7:kind<1.5?11.:kind<2.5?2.6:1.5;if(kind>2.5&&a.y>a.x&&a.y>a.z)uvd=uvd.yx;vec4 dt=texture(tDet,uvd*scale);
  float h=kind<.5?dt.r:kind<1.5?dt.g:kind<2.5?dt.b:dt.a;
#ifdef REAL
  if(kind>2.5&&kind<3.5)h=mix(h,texture(tGrain,uvd*1.1).r,.55);else if(kind>3.5)h=kind<4.5?texture(tGrain,fold(O.xz*.95)).g:texture(tGrain,fold(O.xz*1.35)).b;
#endif
#ifdef ROOM
  if(kind<.5 && abs(rough-.8)<.01 && det>.85){
    // Dado paint and limewash. Keep the baked stains but soften their contrast.
    float edge=P.y+.003*(dt.r-.5);
    vec3 paint=mix(vec3(.069,.108,.087),vec3(.45,.435,.35),step(1.18,edge));
    paint*=.48+.52*smoothstep(.008,.013,abs(edge-1.176));
    float drip=texture(tDet,uvd*vec2(.88,.068)).r;
    alb=mix(paint,alb,.27)*(.72+.28*smoothstep(.0,.54,P.y+.26*(drip-.5)));
    alb*=1.-.27*smoothstep(.54,.75,drip)*smoothstep(1.2,2.9,P.y);
    det=.13;
  }else if(kind<.5 && rough<.36)det*=.32;
  if(kind>1.5 && kind<2.5 && abs(rough-.2)<.005 && det<.13){
    rough=.34+.09*dt.b;det=.04; // polished Bakelite
  }
  if(abs(kind-1.)<.01 && rough>.99 && det>.99 && P.z>1.7 && abs(P.x)>1.){
    // A coarse wool weave over long creases, running down the hanging sides.
    float u=abs(P.x)+.28*P.y, v=P.z+.6*P.y;
    float fold=sin(29.*u+3.*sin(6.*v+u)+1.6*sin(13.*v+u*6.));
    float ridge=pow(.5+.5*fold,4.);
    alb*=.93+.075*fold+.10*ridge+.04*sin(78.*u+3.*fold);
    h=.65*h+.35*ridge;
  }
#endif
#ifdef HAND
  // Use local coordinates to keep skin detail attached as the arm moves.
  vec2 grain=O.xy+O.z*vec2(.63,-.77);
  vec4 pores=texture(tDet,grain*6.);
  float blotch=texture(tDet,grain*1.6).r-.5;
  alb*=vec3(1.05,1.,.95)+vec3(.24,.39,.43)*blotch+.18*(pores.r-.5);
  rough=.59+.18*pores.b;det=.065;h=pores.r;
#endif
#ifdef TINT
  alb=mix(alb,vec3(dot(alb,vec3(.3,.5,.2)))*vec3(.90,1.,1.04),pale)*tint;rough=mix(rough,.34,pale*.8);
#endif
  float near=smoothstep(7.,1.,dist)*smoothstep(.07,.36,dist);
#ifdef FOLK
  near*=1.-smoothstep(1.2,3.2,length(fwidth(uvd))*5632.);   // threads finer than a pixel turn into rings of dots
#endif
  if(kind>.5&&kind<1.5)near*=smoothstep(3.2,.6,dist);alb*=1.+(h-.5)*(kind>2.5?.55:.95)*det*(.3+.7*near)*smoothstep(.02,.30,dist);
#ifdef RECRUIT
  // Bind the face map to the rest mesh. Leave eyes and lids free to move.
  vec3 rest=anatomical.xyz;
  float ax=abs(rest.x);
  if(abs(anatomical.w-1.)<.1){
    float lower=smoothstep(.018,.064,-rest.y);
    vec2 centre=mix(eyeMap.xy,mouthMap.xy,lower);
    float u=mix(eyeMap.z/.029,mouthMap.z/.022,lower);
    float v=rest.y<0.?(mouthMap.y-eyeMap.y)/.065:4.38;
    vec2 uv=vec2(centre.x+rest.x*u,eyeMap.y-rest.y*v);
    vec3 texel=texture(portrait,clamp(uv,vec2(.04,.045),vec2(.96,.92))).rgb;
    float limit=.061-.020*smoothstep(.066,.12,-rest.y);
    float mask=(1.-smoothstep(limit-.013,limit+.006,ax))*smoothstep(-.043,.011,rest.z)*smoothstep(-.119,-.098,rest.y);
    vec2 orbit=vec2(ax-.029,rest.y+.001);
    float socket=length(orbit*vec2(.47,1.));
    // The eyeballs have their own geometry. Don't paint a second iris on the eyelid.
    float lid=1.-smoothstep(.005,.008,socket);
    vec3 skin=mix(texel*texel,vec3(.31,.144,.085),lid*.92);
    float wet=1.-smoothstep(.006,.021,abs(rest.x));
    alb=mix(alb,skin*complexion,mask);
    float scalp=hairline-.012*smoothstep(.025,.06,ax)-.074*smoothstep(.005,.11,-rest.z);
    float cropMask=smoothstep(scalp-.006,scalp+.005,rest.y+.004*(dt.r-.5));
    alb=mix(alb,crop*(.66+.85*dt.g),cropMask);
    rough=mix(.68,.46,wet*mask);
  } else if(abs(anatomical.w-2.)<.1){
    float chest=smoothstep(.015,.038,rest.z)*(1.-smoothstep(.132,.185,rest.z))*(1.-smoothstep(.14,.18,ax));
    float bib=1.-smoothstep(.055,.069,ax-.36*rest.y);
    float seam=1.-smoothstep(.0008,.0028,abs(ax-.016));
    float flap=1.-smoothstep(.002,.004,abs(rest.y+.117+.09*abs(ax-.09)));
    float pocket=smoothstep(.032,.035,ax)*(1.-smoothstep(.141,.145,ax));
    float disc=length(vec2(rest.x,mod(rest.y+.024,.081)-.0405));
    float button=1.-smoothstep(.005,.007,disc);
    alb*=fabric*(.77+dt.g*.43);
    alb=mix(alb,vec3(.023,.032,.017)*(.8+.32*dt.g),bib*chest);
    float front=chest*smoothstep(-.35,-.30,rest.y)*(1.-smoothstep(-.089,-.064,rest.y));
    alb*=1.+front*(.43*seam-.54*flap*pocket-.72*button);
  } else if(anatomical.w>4.9){
    alb*=complexion*vec3(.92,.95,1.);
  } else if(anatomical.w>3.9){
    float edge=min(T.x,min(T.y,1.-T.y));
    alb=fabric*vec3(.064,.083,.045)*(.73+.45*dt.g)*(.65+.48*T.x);
    alb*=1.+.5*(1.-smoothstep(.008,.025,abs(edge-.044)));
    rough=.84;
  }
#endif
  vec3 dx=dFdx(P),dy=dFdy(P);float hx=dFdx(h),hy=dFdy(h);vec3 r1=cross(dy,n),r2=cross(n,dx);float dd=dot(dx,r1);
  vec3 bn=normalize(abs(dd)*n-(kind>3.5?.0060:kind>2.5?.0008:kind>1.5?.0016:kind>.5?.0011:.0022)*det*near*sign(dd)*(hx*r1+hy*r2));
#ifdef REAL
  if(kind>3.5&&kind<4.5)alb*=vec3(.66,.63,.66);
  // rain stands in the low places of the mud, and on the cement where the roof ends
  float pud=0.;if(N0.y>.8&&(kind<4.5||P.x>6.)&&(kind>3.5||kind<.5)&&P.z<-1.05&&P.y>-.4){float lo=vn(P.xz*vec2(.8,1.15)+2.7)*.62+vn(P.zx*2.6+9.)*.28+vn(P.xz*7.)*.10;pud=smoothstep(.60,.68,lo+.06*(h-.5))*smoothstep(-1.05,-1.55,P.z+.5*(lo-.5))*smoothstep(24.,9.,dist);
    // Twin wheel ruts follow the direction of the section at the track.
    if(P.x>6. && kind>3.5){
      float lateral=abs(P.z+7.5+.205*(P.x-8.6)+.055*(lo-.5));
      float rut=(1.-smoothstep(.11,.25,abs(lateral-.77)+.08*(h-.5)))*smoothstep(6.,8.,P.x);
      float gravel=texture(tGrain,fold(P.xz*mat2(.91,.42,-.42,.91)*3.7)).g;
      alb*=mix(.65,1.42,gravel)*(1.-.32*rut);
      pud=max(pud,rut*smoothstep(.36,.55,lo+.11*(gravel-.5)));
    }
    vec2 rp=ripple(P.xz,7.)+ripple(P.xz+4.3,11.)*.7;alb*=mix(1.,.30,pud)*mix(1.,.62,smoothstep(.42,.62,lo)*step(3.5,kind));rough=mix(rough,.10,pud);bn=normalize(mix(bn,normalize(vec3(rp.x*.16,1.,rp.y*.16)),pud));}
#endif
#ifdef REAL
  // the drain in flood: brown water going past fast, with whatever it has picked up
  if(P.y<-1.34&&N0.y>.8){vec2 w=vec2(P.x*3.4+.35*sin(P.z*2.1+time),P.z*2.5-time*2.6);float e=.04,a0=vn(w)+.5*vn(w*2.7+vec2(0.,-time*1.9))+.25*vn(w*6.1),a1=vn(w+vec2(e,0.))+.5*vn((w+vec2(e,0.))*2.7+vec2(0.,-time*1.9))+.25*vn((w+vec2(e,0.))*6.1),a2=vn(w+vec2(0.,e))+.5*vn((w+vec2(0.,e))*2.7+vec2(0.,-time*1.9))+.25*vn((w+vec2(0.,e))*6.1);
    bn=normalize(vec3((a0-a1)*7.,1.,(a0-a2)*6.));float foam=smoothstep(1.16,1.42,a0+.18*vn(w*17.));if(wade.w>.01){vec2 q=P.xz-wade.xy;float c_=cos(wade.z),s_=sin(wade.z);vec2 r_=vec2(q.x*c_-q.y*s_,q.x*s_+q.y*c_);float d_=length(r_*vec2(1.,1.75))-.235+.05*(vn(P.xz*14.-vec2(0.,time*3.))-.5),tail=smoothstep(.12,.34,q.y)*smoothstep(1.2,.3,q.y)*smoothstep(.30,.10,abs(q.x))*.6;foam=max(foam,wade.w*max(smoothstep(.07,.0,abs(d_-.02))*smoothstep(.25,.62,vn(P.xz*17.-vec2(0.,time*2.4))+.25*step(0.,q.y)),tail*smoothstep(.35,.75,vn(vec2(P.x*22.,P.z*5.-time*5.)))));}alb=mix(vec3(.021,.016,.011),vec3(.23,.21,.17),foam);rough=mix(.07,.8,foam);pud=1.-foam;det=0.;}
#endif
  vec3 l1=vec3(0),l2=vec3(0);
#ifdef BLADE
  {float hi=.28+.72*T.y;l1=vec3(.03*smoothstep(-3.2,-1.6,P.z),.16*smoothstep(-5.,-1.5,P.z),.50)*hi;l2=vec3(.62,.34*smoothstep(-1.,5.,P.x)+.04,.65)*hi;}
#else
#ifndef VCOL
#ifndef PIC
  l1=texture(tL1,T).rgb;l1*=l1*vec3(6.,3.,3.);l2=texture(tL2,T).rgb;l2*=l2*vec3(2.,3.,1.);
#ifdef OUT
  l1.r*=.5;l2.r*=1.5;
#endif
#endif
#endif
#endif
#ifdef HUT
#if !defined(VCOL) && !defined(HEAD_)
  if(gash.w>.001){vec3 gd=P-gash.xyz;float gl=length(gd.xz*vec2(1.15,.85)),gn=.5*gz(P.xz*7.)+.3*gz(P.xz*19.+3.)+.2*gz(P.xz*61.);
#ifdef FOLK
    float bled=smoothstep(.27,.10,length(gd*vec3(1.,1.1,1.))+(gn-.5)*.17);alb=mix(alb,vec3(.050,.0045,.0035),bled*.94*(1.-skin)*(1.-.55*boot));rough=mix(rough,.40,bled*(1.-boot));
#else
    float bled=step(P.y,.075)*smoothstep(gash.w,gash.w-.035,gl+(gn-.5)*.22);alb=mix(alb,vec3(.036,.0030,.0024),bled*.95);rough=mix(rough,.10,bled);bn=normalize(mix(bn,vec3(0.,1.,0.),bled));
#endif
  }
#endif
#endif
  // things that have moved, hands and paper are lit from where the lamps really are
  vec3 toL=lampAt-P;float ld=dot(toL,toL);toL*=inversesqrt(ld);float cone=mix(smoothstep(-.15,.45,toL.y),1.,bare);
  float lv=max(0.,dot(bn,toL)*.8+.2)*cone*1.05/(ld+mix(.035,.11,bare));
  float up=.5+.5*n.y;
  l1=mix(l1,vec3(lv*.30,probe.x*(.6+.4*max(0.,-n.z)),probe.y*(.55+.45*n.z)),live);l2=mix(l2,vec3(probe.z*(.5+.6*up),probe.x*.7*max(0.,-n.z),.75),live);
  #ifdef FOLK
  l1.r=l1.r/(1.+.75*l1.r);   // a match in front of a face lights it, and doesn't bleach it
  #endif
  #ifdef VCOL
  // skin so close to the eye needs its own modelling: light from one side, falling off round the form
  float form=.30+.70*pow(max(0.,dot(n,V)),.75);l1.r*=mix(1.,form,.5);l1.gb*=form*(.35+.9*pow(.5+.5*dot(n,normalize(vec3(.5,.75,.35))),2.));l2.r*=form;l2.g*=form;
  l1.r+=bare*.055*(.4+.6*form)/(ld+.05);   // a flame shines through the fingers that hold it
#endif
#ifdef OUT
#ifdef PIC
  l1=probe*(.6+.4*max(0.,-n.z));l2=vec3(.10,.0,.7);
#endif
#endif
#ifdef FIG
  // whoever stands in the corridor has the light behind him
  l1=vec3(l1.r*(.5+probe.z)+probe.z*(.10+.35*max(0.,bn.z*.8+bn.x*.6)),probe.x*(.70*max(0.,-n.z)+.18*max(0.,n.y)+.045),l1.b*.4);l2=vec3(l2.r*.6,0.,.5);alb=mix(vec3(dot(alb,vec3(.3,.5,.2))),alb,.45)*.62;rough*=.72;
#endif
#ifdef BUNKED
  // Ravi, brought in from the hut: the same cloth and skin as whoever stands by the desk, and never varnished
  alb=mix(vec3(dot(alb,vec3(.3,.5,.2))),alb,anatomical.w>1.5&&anatomical.w<2.5?.42:.72)*(anatomical.w<1.5||anatomical.w>4.9?1.05:.62);rough=mix(rough,1.,.32);
  l1.r*=1.12;l2.r*=.6;
#endif
  float ao=l2.z;
#ifdef FOLK
  // light from the lamp and the room, dimmed where his own chin, arms and collar are in the way
#ifndef HUT
  l1=vec3(l1.r*1.05,probe.x*(.70*max(0.,-n.z)+.18*max(0.,n.y)+.045),l1.b*.55);l2=vec3(probe.z*(.35+.65*up)*.6,0.,.5);
#endif
  float front=mix(1.,AO.y,.80),sky=mix(1.,AO.x,.85);l1*=vec3(front,mix(front,sky,.5),mix(front,sky,.5));l2.xy*=sky;ao*=mix(front,sky,.5);
#ifdef HEAD_
  float cave=max(mix(tn.b,1.,ball),.72*nape);l1*=cave;l2*=cave;ao*=cave;front*=cave;
#endif
#endif
  vec3 irr=lamp*l1.r+corr*l1.g+moon*l1.b+tube*l2.r+spill*l2.g+amb*(.25+.75*ao);
#if !defined(HUT) && !defined(OUT)
  // Project the rear louvres onto the room in world space. Use the baked
  // window exposure to keep the light out of closed cupboards.
  float depthToPane=max(0.,7.4-P.z);
  float paneX=abs(P.x+.29*depthToPane);
  float paneY=P.y+.23*depthToPane;
  float glassMask=(1.-smoothstep(.74,1.04,abs(paneX-1.3)))*(1.-smoothstep(.49,.85,abs(paneY-1.65)));
  float blades=smoothstep(.01,.82,sin(34.*paneY))*(1.-smoothstep(.05,.42,fwidth(paneY)*5.4));
  float facing=max(0.,dot(bn,normalize(vec3(.29,.23,1.))));
  float shafts=glassMask*(.16+.84*blades)*(.15+.85*facing)*clamp(l1.b*5.+ao*.28,0.,1.);
  irr+=mix(vec3(.046,.095,.154),vec3(.87,.58,.28),dawn)*shafts;
  irr+=vec3(.006,.010,.014)*ao*(1.-dawn);
#endif
#ifdef FLOOR
  // light under the door, cut by whoever is standing there
  if(gap>0.&&P.y<.02&&P.z>-.05&&P.z<2.2){
    float sp=1.+1.5*max(P.z,0.),u=P.x/sp,b=smoothstep(.50,.40,abs(u))*exp(-P.z*1.7)*smoothstep(-.03,.03,P.z);
    float pen=.018+.07*P.z;float s=1.-feet.z*max(smoothstep(.065+pen,.045,abs(u-feet.x+.02*P.z)),smoothstep(.062+pen,.042,abs(u-feet.y-.02*P.z)));
    irr+=vec3(1.,.93,.70)*gap*b*s*(.9+.2*h);}
#endif
  #ifdef OUT
  // the corridor: three pairs of tubes, the night, and whatever light falls out of our own door
  irr=corr*l1.r+vec3(.80,1.,.76)*(away.x*l1.g+away.y*l1.b)+moon*l2.r+lamp*away.z*l2.g+amb*(.25+.75*ao);
#endif
#ifdef HUT
  // the range hut: a match, a torch thrown at the roof, the night, lightning, one lamp a long way off
#ifdef HFIG
  l1=vec3(lv*.62*(.35+.65*max(0.,dot(bn,toL))),probe.x*(.16+.5*max(0.,dot(bn,normalize(vec3(-.55,.70,.46))))+.16*max(0.,n.y)),probe.y*(.22+.5*max(0.,dot(bn,normalize(vec3(-.1,.5,-.8))))));
  l2=vec3(.05+1.05*max(0.,dot(bn,normalize(vec3(-9.,14.,-16.)))),probe.z*max(0.,dot(bn,normalize(vec3(.75,.5,-.3)))),.55);ao=.55;
#endif
  float outd=smoothstep(-2.4,-7.,P.z);l1.g*=1.-outd;
  irr=lamp*l1.r+vec3(1.,.82,.56)*tube.g*l1.g+moon*l1.b+vec3(.66,.78,1.)*flash*l2.r*mix(2.2,.9,outd)+vec3(1.,.58,.25)*spill.g*l2.g+amb*(.25+.75*ao);
#endif
  vec3 L=torchAt-P;float d2=dot(L,L);L*=inversesqrt(d2);float c=dot(-L,torchTo);
  float spot=(smoothstep(.885,.985,c)*(.93+.07*cos((1.-c)*230.))+.10*smoothstep(.6,.95,c))*torch;
#ifdef VCOL
  spot*=own>.5?.55:.30;irr*=.72;
#endif
#ifdef HUT
  // your own torch falls off slower, or the rain would eat it before the hut
  if(own>.5) spot*=(1.+d2*.075)*mix(.30,1.,smoothstep(.945,.99,c)); else if(torchAt.y>.9) spot*=mix(.025,14.*smoothstep(.993,.999,c),smoothstep(3.,7.,-P.z));
#endif
  
#ifdef FOLK
  spot*=front;
#endif
  {vec3 near=spot*lam(dot(bn,L),skin)/(d2*.55+.35);
#ifdef FOLK
  near=near/(1.+1.9*near);irr+=vec3(1.,.93,.80)*near;   // a torch in the face is bright, but it stays a face
#else
  irr+=vec3(1.,.86,.62)*near;
#endif
  }
#ifdef HUT
  // the medic's lamp, colder than yours
  if(medic>.004){vec3 M=medicAt-P;float m2=dot(M,M);M*=inversesqrt(m2);float mc=dot(-M,medicTo);
    irr+=vec3(.95,.93,.86)*medic*(smoothstep(.955,.988,mc)+.07*smoothstep(.75,.96,mc))*lam(dot(bn,M),skin)/(m2*.30+.35);}
#endif
#ifdef ROOM
  // Broken spill through the louvres catches the upper ridges of the covers.
  if(P.z>1.65 && P.z<6.25 && abs(P.x)>1. && abs(P.x)<3.1 && P.y<2.){
    float band=sin(29.*(P.y+.37*P.z+.09*P.x));
    float slat=.23+.77*smoothstep(-.54,.57,band);
    float grazing=max(0.,dot(bn,normalize(vec3(-sign(P.x)*.58,.63,.51))));
    float spillMask=smoothstep(1.65,2.,P.z)*(1.-smoothstep(5.99,6.25,P.z));
    spillMask*=smoothstep(1.,1.24,abs(P.x))*(1.-smoothstep(2.73,3.1,abs(P.x)));
    spillMask*=1.-smoothstep(1.75,2.,P.y);
    irr+=vec3(.068,.107,.165)*(.30+grazing*slat)*(.48+.52*ao)*spillMask;
  }
#endif
#if defined(FOLK) && defined(HUT)
  if(eye.x>55.){
    // The vinyl window behind the bench is a broad source. A second,
    // smaller pool of light slides across him with each passing lamp.
    vec3 windowDir=normalize(vec3(.76,.46,-.58));
    float edge=pow(1.-clamp(dot(bn,V),0.,1.),2.);
    float wrap=clamp((dot(bn,windowDir)+.35)/1.35,0.,1.);
    float top=smoothstep(.59,1.4,P.y);
    float key=clamp(.32+.68*dot(bn,L),0.,1.);
    irr*=mix(.59,.84,top);
    irr+=vec3(.085,.17,.26)*wrap*(.28+.72*sky)*(.48+.52*top);
    irr+=vec3(.036,.051,.073)*(.23+edge)*front;
    float spillAmount=(.44+.56*top)*torch*key*front;
    irr+=vec3(.196,.136,.093)*spillAmount;
#ifdef HEAD_
    // Warm transmission at the ears and a little bounce below the cheek.
    float ears=smoothstep(.065,.079,abs(R.x))*skin;
    irr+=vec3(.088,.032,.019)*wrap*ears;
    irr+=vec3(.022,.029,.043)*skin*front;
    // Short damp hair absorbs the warm lamp, including the outer shells.
    float hairline=smoothstep(-.006,.009,scalp(R))*step(1.55,R.y);
    irr*=mix(vec3(1.),vec3(.40,.56,.78),hairline);
    alb=mix(alb,alb*vec3(.96,.99,1.02),skin);
#else
    // Folds follow the rest pose, so the cloth stays put through a turn.
    float fabric=(1.-skin)*smoothstep(.68,.93,R.y);
    float crease=sin(83.*R.y+7.*sin(9.*R.x+R.y*6.)+R.z*21.);
    float binding=1.-smoothstep(.002,.005,abs(abs(R.x)-.014));
    float placket=binding*smoothstep(.08,.13,R.z)*smoothstep(1.,1.15,R.y);
    alb*=1.+fabric*(.09*crease+.045*sin(167.*R.y+crease)-.29*placket);
    irr*=mix(.78,1.,smoothstep(.74,1.1,P.y));
#endif
  }
#endif
#if defined(FOLK) && defined(HEAD_)
  // Nine years in the rain: sockets and cheeks fallen in, lips blue, no blood under the skin.
  if(dead>.004){
    float ax=abs(R.x);
    float socket=exp(-pow(length(vec3(ax-.031,(R.y-1.670)*1.12,(R.z-.112)*.62))/.0235,3.));
    float cheek=exp(-pow(length(vec3(ax-.049,(R.y-1.622)*.74,(R.z-.088)*.55))/.019,2.4));
    float mouth=exp(-pow(length(vec3(R.x*.62,(R.y-1.603)*1.9,(R.z-.125)*.5))/.0175,2.6));
    float grey=dot(alb,vec3(.34,.44,.22)),far=smoothstep(.55,1.,dead);
    alb=mix(alb,grey*vec3(.74,.92,.90),.80*dead*skin);
    // silt dried in the creases and run down from the hair, and thin dark veins at the temples
    float silt=smoothstep(.42,.78,nz(vec2(R.x*95.+nz(R.yz*60.)*2.,R.y*17.))*.62+nz(R.xy*210.)*.38);
    float vein=(1.-smoothstep(.0,.055,abs(nz(R.zy*62.+nz(R.xy*40.)*1.6)-.5)))*smoothstep(.030,.060,ax);
    alb*=1.-skin*far*min(.80,.46*silt+.44*vein);
    alb*=1.-.80*dead*(1.-skin)*(1.-ball);
    alb=mix(alb,vec3(.30,.35,.35),.82*far*ball);
    irr=mix(irr,vec3(dot(irr,vec3(.34,.5,.16)))*vec3(.94,1.02,1.),.85*dead);
    float hollow=1.-dead*skin*min(1.,.90*socket+.60*cheek);
    irr*=hollow; alb=mix(alb,alb*vec3(.45,.50,.62),dead*skin*mouth);
    irr*=mix(vec3(1.),vec3(.66,.72,.74),dead*ball);
  }
#endif
#if defined(FOLK) && !defined(HEAD_)
  {float grey=dot(alb,vec3(.34,.44,.22));alb=mix(alb,grey*vec3(.74,.92,.90)*(1.-.35*smoothstep(.55,1.,dead)),.80*dead*skin);irr=mix(irr,vec3(dot(irr,vec3(.34,.5,.16)))*vec3(.94,1.02,1.),.85*dead*skin);}
#endif
  vec3 col=alb*irr;
#if defined(FOLK) && defined(HUT)
  if(eye.x>55.){
    vec3 reflected=reflect(-V,bn);
    float pane=smoothstep(.64,.98,dot(reflected,normalize(vec3(.6,.32,-.74))));
    float sheen=pow(max(0.,dot(bn,normalize(L+V))),32.);
    float surface=mix(.10,.57,skin)+ball;
    col+=surface*(vec3(.018,.036,.061)*pane*sky+vec3(.078,.057,.039)*torch*sheen*front);
  }
#endif
#ifdef FOLK
  // Soft key, cool wet edge and reflected light on the eyes. Keep the
  // face anchored to the real animated normals during speech and turns.
  vec3 rimDir=normalize(vec3(-.76,.42,-.52));
  float contour=pow(1.-clamp(dot(bn,V),0.,1.),2.);
  float wetEdge=max(0.,dot(bn,rimDir))*contour*sky*smoothstep(.0,.20,dot(n,V));
  float daylight=clamp(dot(irr,vec3(.75,1.4,.85)),0.,1.);
  col+=vec3(.048,.087,.14)*wetEdge*(.17+.83*daylight);
#ifdef HEAD_
  vec3 keyDir=normalize(vec3(.75,.58,.34));
  float shape=dot(bn,keyDir);
  float gleam=pow(max(0.,dot(bn,normalize(keyDir+V))),24.);
  float faceMask=skin*(1.-smoothstep(-.003,.012,scalp(R)));
  col*=1.+faceMask*.34*shape;
  col+=faceMask*daylight*front*(vec3(.049,.033,.021)*gleam+vec3(.003,.005,.009)*max(0.,-shape));
  col+=vec3(.14,.18,.21)*ball*spark*daylight*lidded;
#endif
  col+=spark*ball*vec3(.80,.92,.88)*(.004+.45*(1.-exp(-dot(irr,vec3(.333))*2.2)))*lidded;
#ifdef HEAD_
  // In the dark his eyes are the first thing to find any light there is.
  float wetEye=pow(max(0.,dot(bn,normalize(V+vec3(.10,.30,0.)))),60.);
  col*=1.-.8*smoothstep(.55,1.,dead)*(1.-skin)*(1.-ball);
  col+=ball*lidded*shine*(vec3(.50,.60,.62)*spark*.55+vec3(.34,.43,.45)*wetEye*.5+alb*.05);
#endif
#endif
#ifdef RANGE_VISITOR
  float rim=pow(1.-clamp(dot(n,V),0.,1.),2.);
  col=min(col*.05,vec3(.006,.008,.010))+flash*vec3(.55,.72,1.)*(.0015+.022*rim*rim);
#endif
#ifdef RAVI
  // Soften the hard point light on skin. Retain darker eye sockets and lip edges.
  float cheek=length(features.xy*vec2(.96,.72));
  float face=smoothstep(-.05,.01,features.z)*(1.-smoothstep(.068,.1,cheek));
  vec2 socket=vec2(abs(features.x)-.029,features.y);
  float shade=1.-smoothstep(.007,.026,length(socket*vec2(.77,1.18)));
  float mouth=abs(features.y+.065+.002*expression.y);
  float lip=(1.-smoothstep(.001,.0035+.004*expression.y,mouth))*(1.-smoothstep(.012,.025,abs(features.x)));
  float ledge=(1.-smoothstep(.0045,.0125,abs(features.y+.0745)))*(1.-smoothstep(.027,.036,abs(features.x)))*smoothstep(.10,.55,n.y);
  col*=1.-face*(.25*shade+.57*lip);col*=1.-.72*face*ledge;
  col*=vec3(.87,.89,.92);
#ifdef RAVI_LEAN
  col/=1.+col*vec3(1.4,1.75,1.8);
#endif
#if defined(RAVI_SIT)&&!defined(BUNKED)
  // Warm spill from the cigarette side, cool edge from the open range.
  float sideLight=smoothstep(-.36,.92,dot(bn,normalize(vec3(-.64,.23,.73))));
  float collar=smoothstep(-.18,-.117,features.y)*(1.-smoothstep(-.11,-.073,features.y));
  float falloff=smoothstep(.34,.99,P.y);
  col*=mix(vec3(.38,.44,.53),vec3(1.04,.94,.85),sideLight)*mix(.33,.95,falloff);
  col*=1.-.28*collar*(1.-smoothstep(.05,.115,abs(features.x)));
  col+=vec3(.013,.019,.026)*pow(1.-clamp(dot(n,V),0.,1.),3.)*falloff*(1.-face);
#endif
#ifdef RAVI_FALLEN
  col/=1.+col*vec3(2.25,2.55,2.85);
#endif
  col+=vec3(.007,.009,.014)*(.4+.6*max(0.,n.y))*(1.-.8*face*ledge);
#ifdef RECRUIT
  // Damp iris catchlight and shadow cast by the upper lid.
  if(anatomical.w>2.9 && anatomical.w<3.1 && abs(features.y)<.013){
    col*=.58+.27*smoothstep(-.001,.007,-features.y);
    vec2 pin=vec2(abs(features.x-.0016)-.029,features.y-.002);
    col+=vec3(.29,.26,.21)*(1.-smoothstep(.0002,.0019,length(pin)))*(1.-expression.x);
  }
#endif
#endif
#ifdef SOAKED
  // soaked through: darker and duller than the same uniform dry
  col=mix(vec3(dot(col,vec3(.3,.6,.1))),col,.62)*vec3(.50,.47,.53);
#endif
  // highlights
  float gl=1.-rough;float pw=exp2(2.+gl*8.);vec3 H=normalize(V+toL);float fr=.035+.55*pow(1.-max(0.,dot(bn,V)),5.);
#ifdef FOLK
  float face_=smoothstep(.0,.16,dot(n,V));fr=mix(.035,fr,face_);   // cloth turned right away from you has no shine left to give
#else
  const float face_=1.;
#endif
  float k=gl*gl*(pw+2.)*.05;
#ifdef FOLK
  k*=mix(.22,mix(.30,.36,soaked),skin)*front;
#endif
#if defined(FIG) || defined(RAVI)
  k*=.22;   // rain on skin, not varnish
#endif
#ifdef SOAKED
  k*=.18;
#endif
#ifdef RAVI
  k*=1.-.9*face*(1.-smoothstep(.010,.022,mouth))*(1.-smoothstep(.026,.04,abs(features.x)));   // lips, not lip gloss
#endif
#ifndef OUT
#ifdef FOLK
  k=min(k,.12);
#endif
  col+=lamp*min(l1.r,mix(2.,.55,live))*pow(max(0.,dot(bn,H)),pw)*k*mix(.5,1.,fr);
#endif
  H=normalize(V+L);{float hot=pow(max(0.,dot(bn,H)),pw)*k*.5/(d2*.6+.35);
#ifdef FOLK
  hot=hot/(1.+9.*hot);
#endif
  col+=vec3(1.,.86,.62)*spot*hot;}
#ifdef OUT
  // rain blows in over the parapet: wet cement holds the tubes upside down
  if(P.y<.02&&n.y>.5){vec3 Q=reflect(-V,normalize(n+(bn-n)*.55));float w=smoothstep(-.75,-1.75,P.z+.55*(dt.r-.5)+.35*(texture(tDet,P.xz*.23).r-.5)),f=(.05+.95*pow(1.-max(0.,dot(n,V)),4.))*w;
    float t=2.75/max(.02,Q.y),s=.05+.03*t;vec2 q=(P+Q*t).xz;
    col=mix(col,col*.55,w);col+=f*4.*smoothstep(.09+s,0.,abs(q.y+1.72))*(corr*(tube1(q.x+2.,t)+tube1(q.x-.62,t))+vec3(.80,1.,.76)*(away.x*tube1(q.x+6.9,t)+away.y*tube1(q.x+12.,t)));}
#elif !defined(HUT)
  // soft reflections of the lit windows and the door in polished surfaces
  vec3 R=reflect(-V,normalize(n+(bn-n)*.28));float rf=(.05+.75*pow(1.-max(0.,dot(n,V)),4.))*gl*gl*2.*(.25+.75*ao)*(1.-oral)*face_;
#if defined(FIG) || defined(VCOL) || defined(FOLK)
  rf*=.06;
#endif
  if(R.z<-.02&&P.z>.02){float t=-P.z/R.z;vec2 q=(P+R*t).xy;float s=.03+rough*rough*t*.75;
    col+=rf*(glow*(box(q,vec2(1.6,1.78),vec2(.62,.48),s)*.9+box(q,vec2(0.,2.33),vec2(.46,.17),s))*corr*3.2+spill*4.*box(q,vec2(0.,1.04),vec2(.47,1.04),s));}
  if(R.z>.02&&P.z<7.38){float t=(7.4-P.z)/R.z;vec2 q=(P+R*t).xy;float s=.03+rough*rough*t*.75;q.x=abs(q.x);col+=rf*moon*1.1*box(q,vec2(1.3,1.65),vec2(.88,.63),s);}
#endif
#ifdef REAL
  // what the water shows: the sky, the lightning, the camp lamp
  if(pud>.01){vec3 Q=reflect(-V,bn);float f=(.03+.97*pow(1.-max(0.,dot(bn,V)),5.))*pud;col+=f*(moon*vec3(.045,.058,.078)+vec3(.6,.75,1.)*flash*.45*(.4+.6*Q.y)+vec3(1.,.58,.25)*spill.g*(.03+1.6*pow(max(0.,dot(Q,normalize(vec3(13.,1.4,-6.)))),220.)));}
#endif
  // lying on the floor with the door a hand away: it is only a dark edge
#ifndef HUT
  if(abs(P.z+.02)<.06)col*=smoothstep(.12,.48,dist);
#endif
#ifdef HUT
  // rain in the air: the far targets are half gone
  {float air=eye.z<-1.9?dist:P.z<-1.9?dist*(-1.9-P.z)/max(.1,eye.z-P.z):0.;col=mix(col,moon*.030+amb*.25+vec3(.62,.74,1.)*flash*.10+vec3(1.,.58,.25)*spill.g*.012,1.-exp(-air*.036));}
#else
  col=mix(col,(amb*.35+moon*.02+tube*.03),1.-exp(-dist*.028));
#endif
#ifdef REAL
  if(eye.x>6. && P.x>9.6 && kind>3.5 && P.y<.5 && V.y>.015){
    col=mix(col,roadSurface(-V,col),smoothstep(9.6,11.85,P.x));
  }
#endif
  col=mix(col,min(col*.22,vec3(.0050,.0026,.0022)),oral);   // no light gets into a mouth
#if defined(FOLK) && defined(HUT)
  if(wade.w>.01&&P.y<-1.1){float d_=P.y+1.385-.022*nz(P.xz*26.+vec2(0.,-time*3.));col=mix(col,vec3(.040,.030,.020)*(.05+.30*torch*smoothstep(.80,.97,dot(normalize(P-torchAt),torchTo)))/max(gain,.02),(1.-smoothstep(.004,.022,d_))*wade.w);}
#endif
  o=vec4(grade(col*gain),1.);}`
const GLASS = HEAD + `in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;` + POST + `
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`
const SKY = HEAD + `in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;` + POST + ROAD + `
const float HX=.35;float hr(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h(float p){return fract(sin(p*127.1)*43758.5);}float n1(float p){float i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=h(i.x+i.y*57.),b=h(i.x+1.+i.y*57.),c=h(i.x+i.y*57.+57.),d=h(i.x+i.y*57.+58.);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
void main(){
  vec3 d=normalize(P-eye);float az=atan(d.x,abs(d.z))*9.,el=d.y*9.;
  float cl=ns(vec2(az*.5+time*.02,el*1.2))*.6+ns(vec2(az*1.3+time*.03,el*2.4))*.4;
  vec3 c=mix(vec3(.010,.015,.026),vec3(.034,.046,.068),cl)*(1.+1.6*exp(-abs(el-.7)*.8))*(moon.b*.45+.05);c=mix(c,mix(vec3(.30,.17,.085),vec3(.075,.10,.15),clamp(el*.16,0.,1.))+vec3(.05,.03,.02)*cl,dawn);
  c+=vec3(.55,.66,1.)*flash*(.35+cl*1.1);
  float t1=.75+.55*n1(az*.9+3.)+.30*n1(az*3.1)+.14*n1(az*11.)+.05*n1(az*37.),t2=.18+.42*n1(az*1.4+9.)+.25*n1(az*4.7+2.)+.12*n1(az*17.)+.05*n1(az*51.);float gapx=exp(-(az-HX)*(az-HX)*1.3);t2=mix(t2,.26+.10*n1(az*17.),gapx);
  if(side>0.){c=mix(c,vec3(.0060,.0090,.0125)*(moon.b*.4+.05)+vec3(.05,.06,.09)*flash+vec3(.035,.036,.034)*dawn,smoothstep(t1+.03,t1-.03,el));
    vec2 q=vec2(az-HX,el-.78);float hutb=max(step(abs(q.x),.62)*step(abs(q.y),.34),step(abs(q.x),.78-max(0.,q.y-.34)*1.6)*step(.34,q.y)*step(q.y,.56));c=mix(c,vec3(.0035,.004,.005)+vec3(.05,.06,.08)*flash+vec3(.016,.013,.011)*dawn,hutb);
    vec2 wq=vec2(q.x-.10,q.y-.02);float win=smoothstep(.215,.195,abs(wq.x))*smoothstep(.155,.135,abs(wq.y));win*=1.-.85*smoothstep(.016,.008,min(abs(wq.x),abs(wq.y)));float man=max(smoothstep(.066,.056,length((wq-vec2(.07*hutman,-.02))*vec2(1.,.92))),smoothstep(.115,.10,abs(wq.x-.07*hutman))*step(wq.y,-.075))*step(.01,abs(hutman));
    c+=vec3(1.,.60,.22)*hut*(win*.85*(1.-.94*man)+.040*exp(-dot(q-vec2(.1,0.),q-vec2(.1,0.))*3.4)+.05*step(q.y,-.34)*exp(-abs(q.x-.1)*3.)*exp((q.y+.34)*3.));
    c=mix(c,vec3(.0022,.0034,.0045)*(moon.b*.4+.05)+vec3(.012,.014,.02)*flash+vec3(.010,.013,.010)*dawn,smoothstep(t2+.03,t2-.03,el));}
  else if(side < -1.5){
    // Distant canopy, then broken crowns with gaps below the branches.
    float angle=atan(d.x,d.z);
    vec2 q=vec2(angle*9.,el);
    float leaf=ns(q*15.)*.32+ns(q*38.)*.15;
    float farEdge=.62+.85*n1(q.x*1.3)+leaf;
    vec3 fog=vec3(.006,.010,.016)+flash*vec3(.14,.17,.22);
    c=mix(c*.63,fog,1.-smoothstep(farEdge-.06,farEdge+.06,el));
    float tree=q.x*.81+.14*sin(q.x*1.71);
    float mask=0.;   // a crown reaches past its own strip, so ask the neighbours too
    for(int k=-1;k<2;k++){float cell=floor(tree)+float(k),seed=h(cell);
      float trunk=abs(tree-cell-.28-.44*seed-.047*el*sin(cell));
      float height=.58+seed*1.48;
      float crown=length(vec2(trunk,(el-height)*mix(.55,1.05,h(cell+5.))))-.14-.19*h(cell+14.)-leaf;
      float lob=(h(cell+3.)-.5)*.62,lobe=length(vec2(tree-cell-.28-.44*seed-lob,(el-height-.10+.34*(h(cell+7.)-.35))*.9))-.09-.10*h(cell+9.)-leaf;crown=min(crown,lobe);
      mask=max(mask,max(1.-smoothstep(-.02,.02,crown),(1.-smoothstep(.023,.045,trunk))*step(el,height)));}
    c=mix(c,fog*(.21+.28*leaf),max(mask,1.-smoothstep(.0,.38,el-leaf)));
    // Past the end of the baked ground, continue the road to the mist.
    if(eye.x>6. && d.y<-.015 && d.x>0.){
      c=roadSurface(d,c);
    }
  }
  else c=mix(c*.5,vec3(.006,.009,.010),smoothstep(t1+.5,t1+.3,el))+corr*.004;
  float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.7;vec2 r=vec2(az*k*7.+el*.35*k,el*.9*k+time*(9.+3.*float(i)));vec2 id=floor(vec2(r.x*2.4,r.y*.55+h(floor(r.x*2.4))*9.));float x=abs(fract(r.x*2.4)-.5);a+=step(.86,hr(id.x*3.+mod(id.y,61.)*17.+float(i)))*smoothstep(.10,.0,x)*(.5+.5*fract(r.y*.55));}
  a*=step(-1.5,side);   // out at the hut the rain is hung nearer than the sky
  c+=a*(vec3(.02,.026,.034)*(moon.b*.4+.1)+corr*(side>0.?0.:.018)+vec3(.12,.15,.2)*flash);
  o=vec4(grade(c),1.);}`
const uni = extra => { let u = {}; for (let k in U) u[k] = U[k]; return Object.assign(u, extra) }
/** Skin that can be darker, or colder. Returns the material. */
export const tinted = (m, r = 1, g = r, b = r, pale = 0) => { if (!m.uniforms.tint) { m.defines.TINT = 1; m.uniforms.tint = { value: new Vector3() }; m.uniforms.pale = { value: 0 }; m.needsUpdate = true } m.uniforms.tint.value.set(r, g, b); m.uniforms.pale.value = pale; return m }
export function mat({ atlas, tex, live = 0, floor, fig, vcol, pic, morph, out = atlas === 'C', hut = 'DEGQ'.includes(atlas || '-'), gain = 1, probe = [.1, .1, .3] }) {
  let defines = {}; if (['A','B','C'].includes(atlas)) defines.ROOM = 1; if (floor) defines.FLOOR = 1; if (fig) defines.FIG = 1; if (vcol) defines.VCOL = 1; if (pic) defines.PIC = 1; if (morph) defines.MORPH = 1; if (out) defines.OUT = 1; if (hut) defines.HUT = 1; if (atlas === 'Q') defines.HFIG = 1; if (atlas === 'D' || atlas === 'E') defines.REAL = 1; if (atlas === 'G') defines.BLADE = 1
  let a = tex_[atlas] || {}
  return new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: VERT, fragmentShader: FRAG, defines, side: DoubleSide, uniforms: uni({ tCol: { value: tex || a.col || null }, tNor: { value: a.nor || null }, tGrain: { value: a.grain || null }, tL1: { value: a.l1 || null }, tL2: { value: a.l2 || null }, live: { value: live }, gain: { value: gain }, pic: { value: 0 }, blend: { value: 0 }, probe: { value: v3(...probe) } }) })
}
/** A person with bones (src/folk.js). head: the face, with lids, lips and eyes of its own. */
export function folkMat({ tex, nor, head, hut, bones, tone, look, grin = 0 }) {
  const defines = { FOLK: 1 }; if (head) defines.HEAD_ = 1; if (hut) defines.HUT = defines.HFIG = 1
  return new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: BODY, fragmentShader: FRAG, defines, side: DoubleSide, uniforms: uni({ tCol: { value: tex }, tNor: { value: nor }, tL1: { value: null }, tL2: { value: null }, live: { value: 1 }, gain: { value: 1 }, pic: { value: 0 }, probe: { value: v3(.1, .1, .42) }, bones: { value: bones }, tone: { value: tone }, look: { value: look }, aim: { value: new Vector2() }, grin: { value: grin }, soaked: { value: 0 }, bump: { value: 1 }, lidded: { value: 1 }, dead: { value: 0 }, shine: { value: 0 }, shorn: { value: tone.x > .55 ? v3(.105, .074, .055) : v3(.026, .020, .016) }, tan_: { value: tone.x > .55 ? v3(1, 1, 1) : v3(.74, .70, .68) } }) })
}
/** The same face, a hair's breadth further out: ten of them make a crew cut. */
export function furMat(m, shell) { const f = m.clone(); f.uniforms = { ...m.uniforms, shell: { value: shell } }; f.defines = { ...m.defines, SHELL: 1 }; return f }
export const plainBin = u => plain(u)
export const glassMat = () => new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: VERT, fragmentShader: GLASS, side: DoubleSide, uniforms: uni({}) })
export const skyMat = side => new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: VERT, fragmentShader: SKY, side: DoubleSide, uniforms: uni({ side: { value: side } }) })
export const flatMat = (body, extra = {}, opt = {}) => new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: VERT, fragmentShader: HEAD + 'in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;' + POST + body, side: DoubleSide, uniforms: uni(extra), ...opt })
const tex_ = {}
export function image(url, tick) {
  return get(url).then(b => createImageBitmap(b, { imageOrientation: 'none', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }).catch(() => new Promise((ok, no) => { let i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(b) }))).then(im => { tick(); let t = new Texture(im); t.flipY = false; t.colorSpace = NoColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t })
}
export function canvasTex(c) { let t = new CanvasTexture(c); t.colorSpace = NoColorSpace; t.anisotropy = 8; t.minFilter = LinearMipmapLinearFilter; return t }
function detail() {   // plaster, cloth, metal, wood in r,g,b,a
  const n = 512, d = new Uint8Array(n * n * 4), R = (() => { let s = 7; return () => (s = Math.imul(s, 1664525) + 1013904223 >>> 0) / 4294967296 })()
  const lat = k => { let g = Float32Array.from({ length: k * k }, R); return (x, y, ky = k) => { x *= k; y *= ky; let i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const q = (u, v) => g[(u % k + k) % k + (v % ky + ky) % ky * k]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b } }
  const A = lat(8), B = lat(31), C = lat(97), D = lat(211), E = lat(256)
  for (let y = 0, i = 0; y < n; y++) for (let x = 0; x < n; x++, i += 4) {
    let u = x / n, v = y / n, f = B(u, v) * .16 + C(u, v) * .40 + D(u, v) * .44
    d[i] = 255 * Math.min(1, Math.max(0, .5 + (f - .5) * 1.5 + (A(u, v) - .5) * .1))
    let w = Math.sin(x * Math.PI / 2 + (y >> 1) % 2 * 1.57) * .22 + Math.sin(y * Math.PI / 2) * .22; d[i + 1] = 255 * Math.min(1, Math.max(0, .5 + w + (C(u, v) - .5) * .5 + (B(u, v) - .5) * .3))
    d[i + 2] = 255 * Math.min(1, Math.max(0, .5 + (D(u, v) - .5) * .5 + (E(u, v, 16) - .5) * .4 + (C(u, v) > .84 ? .3 : 0)))
    d[i + 3] = 255 * Math.min(1, Math.max(0, .5 + (E(u, v, 8) - .5) * .9 + (D(u, v, 13) - .5) * .5))
  }
  let t = new DataTexture(d, n, n, RGBAFormat); t.wrapS = t.wrapT = RepeatWrapping; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t
}
export const obj = {}, pics = {}
export function geometry(pos, nor, uv, prop, idx) {
  let g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('normal', nor instanceof Int8Array ? new BufferAttribute(nor, 4, true) : new BufferAttribute(nor, 3)); g.setAttribute('uv', uv instanceof Uint16Array ? new BufferAttribute(uv, 2, true) : new BufferAttribute(uv, 2)); if (prop) g.setAttribute('prop', new BufferAttribute(prop, 4, true)); g.setIndex(new BufferAttribute(idx, 1)); return g
}
const plain = u => u[0] === 31 && u[1] === 139 ? gunzipSync(u) : u
// One subdivision of the handset. Project the middle of each short edge
// toward its tangent planes, keeping the original atlas islands separate.
function roundReceiver(g) {
  const { position, normal, uv, prop } = g.attributes
  const points = [], normals = [], coords = [], paint = [], indices = [], edges = new Map()
  const vertex = (a, b) => {
    const key = Math.min(a,b)*position.count + Math.max(a,b)
    if (edges.has(key)) return edges.get(key)
    const p = v3().fromBufferAttribute(position,a), q = v3().fromBufferAttribute(position,b)
    const n = v3().fromBufferAttribute(normal,a), m = v3().fromBufferAttribute(normal,b)
    const mid = p.clone().lerp(q,.5)
    if (p.distanceTo(q)<.055 && n.dot(m)>.35) {
      const edge = p.sub(q)
      mid.addScaledVector(n,.25*n.dot(edge)).addScaledVector(m,-.25*m.dot(edge))
    }
    const i = points.length/3
    points.push(...mid.toArray()); normals.push(...n.add(m).normalize().toArray())
    for (let k=0;k<2;k++) coords.push((uv.array[2*a+k]+uv.array[2*b+k])*.5)
    paint.push(...prop.array.subarray(a*4,a*4+4)); edges.set(key,i)
    return i
  }
  for(let i=0;i<g.index.count;i+=3){
    const [a,b,c]=g.index.array.subarray(i,i+3)
    const x=vertex(a,a), y=vertex(b,b), z=vertex(c,c)
    const u=vertex(a,b), v=vertex(b,c), w=vertex(c,a)
    indices.push(x,u,w, u,y,v, v,z,w, u,v,w)
  }
  return geometry(new Float32Array(points),new Float32Array(normals),new Uint16Array(coords),new Uint8Array(paint),new Uint16Array(indices))
}

/** One packed model file: every mesh in it goes into the scene and into obj. */
function unpack(u8, material) {
  let buf = u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength), hl = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))), o0 = 4 + hl
  for (let m of head.meshes) {
    let q = new Uint16Array(buf, o0 + m.pos, m.nv * 4), pos = new Float32Array(m.nv * 3)
    for (let i = 0; i < m.nv; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = m.min[k] + q[i * 4 + k] / 65535 * m.ext[k]
    let g = geometry(pos, new Int8Array(buf, o0 + m.nor, m.nv * 4), new Uint16Array(buf, o0 + m.uv, m.nv * 2), new Uint8Array(buf, o0 + m.prop, m.nv * 4), m.big ? new Uint32Array(buf, o0 + m.idx, m.ni) : new Uint16Array(buf, o0 + m.idx, m.ni))
    if (m.name === 'receiver') g = roundReceiver(g)
    if (['staticA','staticB','ravicover','ravishape','ravioff'].includes(m.name)) {
      const prop = g.attributes.prop
      for (let i = 0; i < m.nv; i++) {
        if (prop.getX(i) !== 1 || prop.getY(i) !== 1 || Math.abs(prop.getZ(i) - 1/3) > .01) continue
        const x = pos[i*3], z = pos[i*3+2]
        if (m.name.startsWith('static') && (Math.abs(x)<1 || z<1.7)) continue
        const fold = Math.sin(14*x + 1.6*Math.sin(z*7)) + .48*Math.sin(22*z + 3*x)
        pos[i*3+1] += .014*fold
      }
    }
    let o = new Mesh(g, material(m)); o.name = m.name; o.position.set(...m.pivot); o.matrixAutoUpdate = true; scene.add(o); obj[m.name] = o
  } return head
}
/** The range hut is a second place with files of its own. It is fetched after the bunk, and nobody waits for it unless the night starts there. */
export async function loadHut() {
  let A = 'assets/', none = () => {}, [bin, ...t] = await Promise.all([get(A + 'hut.bin.gz').then(b => b.arrayBuffer()), ...['colD.webp', 'lightD1.jpg', 'lightD2.jpg', 'colQ.webp', 'norD.webp', 'colE.webp', 'lightE1.jpg', 'lightE2.jpg', 'norE.webp', 'grain.jpg'].map(f => image(A + f, none))])
  t[9].wrapS = t[9].wrapT = RepeatWrapping; t[0].anisotropy = t[5].anisotropy = 8
  tex_.D = { col: t[0], l1: t[1], l2: t[2], nor: t[4], grain: t[9] }; tex_.E = { col: t[5], l1: t[6], l2: t[7], nor: t[8], grain: t[9] }; tex_.Q = { col: t[3] }; return unpack(plain(new Uint8Array(bin)), m => mat({ atlas: m.atlas, live: m.atlas === 'Q' ? 1 : 0 })).meshes.map(m => m.name)
}
/** Six bunkmates in four attitudes. They wait out of sight until one moment in the night. */
export async function loadMen() {
  const u8 = plain(new Uint8Array(await (await get('assets/men.bin.gz')).arrayBuffer())), kinds = {}
  unpack(u8, () => { const m = mat({ vcol: true, live: 1, probe: [.10, .10, .42] }); m.defines.MAN = 1; return m }).meshes.forEach(({ name }) => { let k = name.slice(4); kinds[k] = obj[name]; scene.remove(obj[name]); delete obj[name] }); return kinds
}
const TUBES = { tubeN: 'corr', tubeM: 'vec3(.80,1.,.76)*away.x', tubeF: 'vec3(.80,1.,.76)*away.y' }
export async function load(progress) {
  let n = 0, all = 11, tick = () => progress(++n / all), A = 'assets/'
  U.tDet.value = detail()
  let bin = get(A + 'bunk.bin.gz').then(b => b.arrayBuffer()).then(b => { tick(); return plain(new Uint8Array(b)) })
  let names = [['A', 'col', 'colA.webp'], ['A', 'l1', 'lightA1.jpg'], ['A', 'l2', 'lightA2.jpg'], ['B', 'col', 'colB.webp'], ['B', 'l1', 'lightB1.jpg'], ['B', 'l2', 'lightB2.jpg'], ['P', 'col', 'colP.webp'], ['C', 'col', 'colC.webp'], ['C', 'l1', 'lightC1.jpg'], ['C', 'l2', 'lightC2.jpg']]
  await Promise.all(names.map(async ([a, k, f]) => { let t = await image(A + f, tick); (tex_[a] ||= {})[k] = t }))
  let head = unpack(await bin, m => m.name in TUBES ? flatMat(`void main(){o=vec4(grade(${TUBES[m.name]}*2.6+vec3(.01)),1.);}`) : m.atlas === 'N' ? (m.name === 'bulb' ? flatMat('void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}') : glassMat()) : mat({ atlas: m.atlas, live: m.atlas === 'P' ? 1 : 0, fig: m.atlas === 'P', floor: m.name === 'staticA' }))
  for (let k in head.pics) pics[k] = head.pics[k]
}
export function quad(w, h, nx = 1, ny = 1) {   // xy plane facing +z, uv 0..1 with v down so canvases read upright
  let n = (nx + 1) * (ny + 1), p = new Float32Array(n * 3), N = new Float32Array(n * 3), u = new Float32Array(n * 2), pr = new Uint8Array(n * 4).fill(255), I = []
  for (let j = 0, i = 0; j <= ny; j++) for (let k = 0; k <= nx; k++, i++) { p.set([(k / nx - .5) * w, (.5 - j / ny) * h, 0], i * 3); N.set([0, 0, 1], i * 3); u.set([k / nx, 1 - j / ny], i * 2); if (j < ny && k < nx) I.push(i, i + nx + 1, i + 1, i + 1, i + nx + 1, i + nx + 2) }
  return geometry(p, N, u, pr, new Uint16Array(I))
}
export function place(o, pic) { let r = pic.rot, m = new Matrix4().set(r[0], r[3], r[6], 0, r[1], r[4], r[7], 0, r[2], r[5], r[8], 0, 0, 0, 0, 1); o.quaternion.setFromRotationMatrix(m); o.position.set(...pic.at); return o }
// Resolution follows the phone: full sharpness when it keeps up, softer when it does not, steady 30 as the last resort.
export const perf = { scale: Math.min(devicePixelRatio || 1, 2), max: Math.min(devicePixelRatio || 1, 2), ms: 16, fps: 60, half: false, bad: 0, good: 0, lock: false, step: null }
export function resize() {
  let w = innerWidth, h = innerHeight; gl.setPixelRatio(perf.scale); gl.setSize(w, h, false); cam.aspect = w / h; cam.userData.wide = w > h; U.res.value.set(gl.domElement.width, gl.domElement.height, 1); cam.updateProjectionMatrix()
}
export function pace(dt) {
  if (dt > .2 || perf.lock) return; perf.ms += (dt * 1000 - perf.ms) * .06; perf.fps = 1000 / perf.ms
  let slow = perf.half ? 36 : 21.5, at30 = Math.abs(perf.ms - 33.3) < 1.6
  if (perf.ms > slow) {
    perf.good = 0; if (++perf.bad < 46) return; perf.bad = 0
    // a screen that only refreshes 30 times a second (Low Power Mode) does not get faster by getting blurrier
    if (at30 && perf.step?.at30) { perf.scale = perf.step.scale; perf.half = true; perf.step = null; resize(); return }
    if (perf.scale > .95) { perf.step = { scale: perf.scale, at30 }; perf.scale = Math.max(.9, perf.scale * .84); resize() } else if (!perf.half) { perf.half = true; perf.ms = 33 }
  } else { perf.bad = 0; if (!perf.half && perf.ms < 17.4 && perf.scale < perf.max && ++perf.good > 600) { perf.good = 0; perf.scale = Math.min(perf.max, perf.scale * 1.1); resize() } }
}
/** Coming back to the game is a fresh start: the phone may have cooled down, or left Low Power Mode. */
export function repace() { Object.assign(perf, { half: false, bad: 0, good: 0, ms: 16, step: null }) }
