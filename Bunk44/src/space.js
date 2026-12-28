import {scene as S,group,face,panel,box,tube,texture,rnd,clamp,smooth,rgb} from './render'
const {sin,cos,exp,abs,pow,floor,PI}=Math
function surface(w,h,fn){
 let t=texture(w,h,()=>{})
 for(let j=0,i=0;j<h;j++)for(let x=0;x<w;x++)t.p[i++]=fn(x/w,j/h,x,j)
 return t
}
const grain=(a=1)=>(rnd()+rnd()-1)*a
let noise=Array.from({length:65536},()=>rnd()-.5)
function N(x,y){
 let i=floor(x),j=floor(y),a=x-i,b=y-j
 function n(u,v){return noise[(u&255)+((v&255)<<8)]}
 return (1-b)*(n(i,j)*(1-a)+n(i+1,j)*a)+b*(n(i,j+1)*(1-a)+n(i+1,j+1)*a)
}
let floorMap=surface(960,1100,(u,v,i,j)=>{
 let x=u*6-3,z=v*7,g=grain(10)+N(x*33,z*32)*9+N(x*5,z*5)*10
 let a=abs(x),c=exp(-a*a*.92)*exp(-z*.48),s=smooth((z-1.2)*3)*smooth((2.5-a)*2)
 let moon=(.28+.72*smooth((sin(z*23+x*8)-.15)*3))*s*exp(-((x+1.2)**2)*.36)
 let grout=i%80<2||j%79<2?-.34:i%80===2?.17:0
 let k=(1+grout+N(floor(i/80),floor(j/79))*.22)*(.95-.81*smooth((a-.73)*3)*s)
 return rgb((29+52*c+43*moon+g)*k,(37+30*c+80*moon+g)*k,(41+15*c+96*moon+g)*k)
})
face(S,[[-3,0,0],[3,0,0],[3,0,7],[-3,0,7]],floorMap)
const glow=texture(256,256,()=>{}),spill=group()
face(spill,[[-1.16,.002,-.08],[1.16,.002,-.08],[1.16,.002,2.4],[-1.16,.002,2.4]],glow)
const glass=texture(256,128,()=>{}),slit=texture(256,4,()=>{})
// Keep static bounce and stone grain. Only the two moving penumbras
// require work during play. One row projects one depth down the aisle.
const tile=new Uint32Array(256*256),light=new Uint8Array(tile.length),coord=new Float32Array(tile.length)
for(let j=0;j<256;j++){
 let z=j/256*2.48-.08,sp=1+.78*z,beam=Math.max(0,1-z/2.4)**2
 for(let i=0;i<256;i++){
  let x=(i/256-.5)*2.32,U=x/sp,k=(floor((z/7*1100)+.01)%79<2?.68:1)*(1+.08*grain())
  let index=j*256+i
  coord[index]=U
  light[index]=Math.min(245,222*beam*smooth((.52-abs(U)+.02*grain())/.05)*k)
  tile[index]=abs(x)>.97?0:rgb((28+55*beam)*k,(34+35*beam)*k,(40+12*beam)*k)
 }}
let was=''
export function shadow(a,b,flick){
 let key=[Math.round(80*a),Math.round(80*b),Math.round(flick*20)].join()
 if(key===was)return;was=key
 let L=-.153-(1-a)*1.06,R=.14-(1-b)*1.3
 for(let j=0;j<256;j++){
 let z=j/256*2.48-.08,d=1/(.014+.044*z),l=L-.012*z,r=R+.013*z
 for(let i=j*256;i<(j+1)*256;i++){
 let c=tile[i],u=coord[i]
 if(!light[i]){glow.p[i]=c;continue}
 let sh=smooth((abs(u-l)-.061)*d)*smooth((abs(u-r)-.047)*d)
 let m=light[i]*(.03+.97*sh)*flick
 glow.p[i]=rgb((c&255)+m,((c>>8)&255)+m*.53,((c>>16)&255)+m*.16)
 }}
 for(let j=0;j<128;j++)for(let i=0;i<256;i++){
 let x=i/256-.5,y=j/128
 let dim=1-.9*smooth((.154-Math.hypot(x-(R-.1),(.53-y)*.56))/.065)*b
 let l=(.85+noise[j*256+i]*.23-.33*y)*flick*dim
 glass.p[j*256+i]=rgb(344*l,199*l,86*l)
 if(j<4){let q=(abs(x-L)<.06||abs(x-R)<.055)?.034:flick;slit.p[j*256+i]=rgb(430*q,280*q,147*q)}
 }
}
shadow(0,0,1)
panel(S,0,.021,-.025,1.05,.044,slit)
let wall=surface(1400,760,(u,v)=>{
 let x=u*6-3,y=3.2*(1-v),c=exp(-((x+.15)**2+(y-2.4)**2)*1.4),blue=exp(-((x+1.96)**2+(y-1.61)**2)*.9)
 let g=grain(10)+N(x*8,y*8)*10+N(x*57,y*40)*8+N(x*42,y*2)*4
 let l=(.79-.46*exp(-y*4))*(.55+.45*smooth((abs(x)-.54)*5))
 let m=y<1.17+grain(.003)?.51:1
 return rgb((84+125*c+12*blue+g)*l*m,(95+73*c+60*blue+g)*l*(m+.03),(98+21*c+78*blue+g)*l*m)
})
for(let s of [-1,1]){
 let t=texture(570,760,(g,w,h)=>{wall.g.putImageData(wall.img,0,0);g.drawImage(wall.g.canvas,s<0?0:830,0,570,760,0,0,w,h)})
 panel(S,s*1.76,1.6,-.065,2.48,3.2,t)
 box(S,1.8*s,.07,0,2.46,.14,.05,0x11191a)
 box(S,1.8*s,1.16,0,2.46,.029,.03,0x172422)
 box(S,s*.553,1.24,0,.09,2.48,.16,0x392b20)
 box(S,s*.558,1.25,.09,.062,2.5,.024,0x614334)
 box(S,s*.61,1.24,.056,.038,2.48,.051,0x291e19)
 box(S,s*.581,1.25,.102,.009,2.48,.004,0xa17754)
 box(S,3*s,1.6,3.5,.1,3.2,7,0x25363a)
 for(let j=0;j<3;j++){
 let z=1.68+j*2.21
 box(S,2.91*s,1.86,z,.05,1.66,1.76,0x5b91a3)
 for(let i=0;i<13;i++)box(S,2.85*s,1.1+.127*i,z,.15,.093,1.78,0x192e39)
 for(let k of [-.89,0,.89])box(S,2.8*s,1.89,z+k,.09,1.8,.05,0x080f15)
 }
}
panel(S,0,2.856,-.061,1.05,.71,surface(256,160,(u,v)=>{let n=grain(8)+v*v*59;return rgb(36+n,44+n*.6,49+n*.15)}))
panel(S,0,2.31,-.006,1.036,.285,glass)
for(let x of [-.33,-.165,0,.165,.33])box(S,x,2.32,.022,.019,.31,.04,0x413021)
for(let y of [2.135,2.5])box(S,0,y,.02,1.26,.087,.17,0x533825)
box(S,0,3.22,3.5,6,.09,7,0x344142)
for(let i=0;i<4;i++)box(S,0,3.09,i*2,6,.22,.2,0x263138)
export const fan=group(0,2.77,2.45)
tube(S,0,2.96,2.45,.014,.014,.42,0x1b1b1c)
tube(fan,0,0,0,.101,.146,.12,0x262724)
for(let i=0;i<3;i++){let arm=group(0,0,0,fan);arm.rotation.y=i*PI*2/3;box(arm,.384,0,0,.57,.022,.129,0x151b20)}
// Dormitory beds and pressed steel cupboards
for(let s of [-1,1]){
 for(let i=0;i<3;i++){
 let x=s*1.88,z=2.16+1.82*i,P=group(x,0,z)
 for(let dx of [-.99,.99])for(let dz of [-.448,.448]){
 box(P,dx,1.02,dz,.045,2.04,.045,0x334549)
 box(P,dx,2.045,dz,.056,.018,.056,0x728285)}
 for(let y of [.41,1.51]){
 box(P,0,y,0,2,.08,.92,0x283638)
 box(P,0,y+.107,0,1.93,.145,.87,0x7b8580)
 box(P,-.29*s,y+.172,0,1.28,.079,.9,0x334a43)
 box(P,-.87*s,y+.11,0,.135,.183,.9,0x344e48)
 box(P,.64*s,y+.215,0,.39,.105,.64,0x808784)
 for(let dy of [.32,.49])box(P,-.99*s,y+dy,0,.037,.039,.94,0x273d45)
 for(let j=-2;j<3;j++)box(P,-.99*s,y+.29,j*.16,.023,.4,.023,0x29373c)
 box(P,-1.017*s,y+.406,0,.012,.135,.34,0x121f22)
 }
 for(let y=.31;y<1.52;y+=.28)box(P,-1.02*s,y,.3,.042,.029,.29,0x49595a)
 for(let dz of [.15,.346]){
 box(P,-1.04*s,.975,dz,.031,1.24,.035,0x536468)
 box(P,-.69*s,.116,dz,.179,.232,.137,0x0c1113)
 box(P,-.81*s,.066,dz,.18,.121,.136,0x111618)
 }
 }
 for(let j=0;j<2;j++){
 let x=(1.48+.63*j)*s
 box(S,x,1,.46,.62,2,.54,0x243235)
 box(S,x,1,.74,.584,1.96,.019,0x364744)
 for(let y of [1.72,.18])for(let a=0;a<5;a++)box(S,x,y+.035*a,.759,.33,.013,.025,0x132326)
 box(S,x-.19,1.11,.774,.034,.226,.05,0x181a17)
 }}
function sign(line,bg,fg,size=75){
 return texture(512,128,(g,w,h)=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}g.fillStyle=fg;g.font='bold '+size+'px monospace';g.textAlign='center';g.fillText(line,256,64+size*.33)})
}
panel(S,-1.48,1.53,.756,.31,.077,sign('PTE  RAVI','#969879','#121818'))
panel(S,1.48,1.53,.756,.31,.077,sign('PTE  LEE','#969879','#121818'))
// Weathered timber with recessed panels. Hinge on right.
export const door=group(.515,0,0),bolt=group(-.888,1.158,.093,door),handle=group(-.902,.922,.079,door)
const max0=x=>Math.max(0,x)
const timber=surface(768,1536,(u,v,i,j)=>{
 let x=u+N(u*15,v*5)*.002,y=v
 let g=grain(11)+N(x*68,v*6)*10+N(x*588,v*21)*15+N(x*158,v*11)*10+N(x*17,y*22)*10
 let c=exp(-((u-.22)**2+(v-.01)**2*4)*4),beam=exp(-((u-.1)**2+(v-.458)**2*3.4)*7)
 let a=.45+.49*beam+.32*exp(-((v-.2)**2)*5)
 let patina=sin(x*90+N(x*22,v*2)*.6)*.5+.5
 let edge=Math.min(u,1-u,1-v,v),chip=(edge<.01&&rnd()<.44||N(x*72,y*97)+N(x*238,y*115)>.77)?1:0
 let occl=(x,y,w,h,b)=>exp(-Math.hypot(max0(abs(u-x)-w),max0(abs(v-y)-h)*2)/b)
 let k=(1-.85*occl(.157,.452,.146,.026,.014))*(1-.8*occl(.12,.572,.047,.023,.022))*(1-.58*occl(.188,.592,.076,.005,.015))*(1-.79*occl(.49,.187,.149,.038,.03))*(1-.65*exp(-edge*41))*(1-.71*exp(-((u-.123)**2+(v-.456)**2*4)*155))*(.96+.04*patina)
 return rgb((43+119*c+28*beam+g+92*chip)*a*k,(65+69*c+22*beam+g+51*chip)*a*k,(57+31*c+21*beam+g+26*chip)*a*k)
})
box(door,-.514,1.062,0,1.022,2.05,.065,0x1c211c,timber)
for(let [y,h] of [[.49,.62],[1.544,.742]])for(let x of [-.686,-.333]){
 for(let k of [-1,1]){
 box(door,x+.157*k,y,.041,.016,h,.015,0x1d2923,k>0?0x546458:0x1c2d26)
 box(door,x,y+h*.5*k,.041,.33,.019,.016,0x1a3029,k<0?0x576559:0x223126)
 }}
box(door,-.514,1.719,.058,.296,.156,.025,0x100e0b)
panel(door,-.514,1.719,.073,.286,.143,texture(384,192,(g,w,h)=>{g.fillStyle='#202723';g.fillRect(0,0,w,h);g.strokeStyle=g.fillStyle='#e8d19b';g.lineWidth=4;g.strokeRect(7,7,w-14,h-14);g.textAlign='center';g.font='bold 137px monospace';g.fillText('44',192,142)}))
let brass=surface(512,154,(u,v)=>{
 let l=grain(22)+N(u*80,v*17)*27+N(u*14,v*4)*42+178*exp(-v*59)+24*sin(v*7+u*3)+16
 let k=(1-.8*exp(-((v-.64)**2)*29))*(.35+.65*smooth(Math.min(abs(u-.108),abs(u-.822))*7))*(.72+.28*sin(PI*u))
 return rgb((123+l)*k,(83+l*.85)*k,(39+l*.73)*k)})
let clampTex=surface(96,128,(u,v)=>{let f=grain(16)+N(u*27,v*5)*22+N(u*12,v*8)*20+120*exp(-v*14)+104*exp(-u*35)-54*v;return rgb(117+f,83+f*.82,47+f*.7)})
let patina=surface(128,128,(u,v)=>{let x=u-.5,y=v-.5,r=Math.hypot(x,y)
 if(r>.498)return 0
 let f=grain(12)+12*N(u*14,v*31)+36*cos(r*68)+46*(x-y)+85*exp(-((r-.43)**2)*860)-127*exp(-r*7)
 return rgb(117+f,79+f*.81,46+f*.6)})
function mount(obj,x,w,z){
 box(obj,x,1.158,z,w,.108,.03,0x39281e,brass)
 for(let a of [-1,1])for(let b of [-1,1]){
 tube(obj,x+(w/2-.013)*a,1.158+b*.039,z+.017,.005,.005,.004,0x292321,2,8)
 box(obj,x+(w/2-.013)*a,1.158+b*.039,z+.0195,.008,.001,.001,0xaf956d)}
}
mount(door,-.866,.295,.053);mount(S,-.552,.083,.115)
tube(bolt,-.078,0,0,.016,.016,.258,0x966338,0,32)
for(let x of [-.981,-.771])box(door,x,1.158,.096,.05,.062,.061,0x754522,clampTex)
box(S,-.545,1.158,.146,.049,.065,.04,0x795429,clampTex)
tube(bolt,0,0,.025,.012,.012,.055,0xb88b4f,2)
tube(bolt,0,0,.061,.024,.021,.024,0xcda86d,2,24)
tube(bolt,0,0,.075,.019,.019,.004,0xd09054,2)
panel(bolt,0,0,.0775,.039,.039,patina)
tube(door,-.902,.922,.056,.061,.057,.037,0x785734,2,24)
panel(door,-.902,.922,.075,.115,.115,patina)
tube(handle,0,0,.021,.022,.022,.055,0x926332,2)
tube(handle,.065,0,.056,.018,.014,.157,0x906336,0,28)
// Duty ledge, bakelite exchange phone and flex
const desk=group(.878,.867,.338)
box(desk,0,-.06,0,.552,.108,.604,0x473429)
box(desk,0,-.009,0,.562,.035,.61,0x865e39,0x765238,surface(420,380,(u,v)=>{let k=grain(9)+N(u*6,v*202)*24+N(u*6,v*40)*28-42*exp(-((u-.48)**2+(v-.56)**2)*6)
 let xx=u-.44,yy=v-.61,edge=Math.max(abs(xx*.92+yy*.4)-.211,abs(yy*.92-xx*.4)-.18)
 let f=(.23+.77*smooth(edge*12))*(.59+.41*sin(PI*u))
 return rgb((138+k)*f,(97+k)*f,(53+k)*f)}))
for(let a of [-.209,.209])box(desk,a,-.48,.212,.055,.88,.052,0x35291e)
const phone=group(.84,.9,.39);phone.rotation.y=-.41
box(phone,0,.002,0,.256,.054,.228,0x14191b)
box(phone,0,.049,-.029,.237,.053,.158,0x242524)
for(let x of [-.079,.079])box(phone,x,.102,-.068,.021,.072,.072,0x292827)
const dial=group(0,.095,.034,phone);dial.rotation.x=-1.27
let disc=texture(400,400,(g,w,h)=>{
 g.translate(200,200);function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()}
 circle(0,0,198,'#101010');circle(0,0,185,'#917851');circle(0,0,173,'#5f5447')
 circle(0,0,108,'#211f1b');circle(0,0,85,'#cec1a3')
 g.fillStyle='#171316';g.font='bold 38px monospace';g.textAlign='center';g.fillText('DUTY',0,-4);g.fillText('044',0,36)
 for(let i=0;i<10;i++){let a=-.08-i*.51,x=142*cos(a),y=142*sin(a);circle(x,y,30,'#181617');g.fillStyle='#e7dbc5';g.font='bold 31px monospace';g.fillText((i+1)%10,x,y+10)}
})
box(phone,0,.046,.065,.23,.031,.114,0x1a1919)
tube(dial,0,0,-.012,.09,.088,.023,0x2d241e,2,36)
panel(dial,0,0,0,.167,.167,disc)
export const rec=group(.863,1.055,.33)
box(rec,0,0,0,.221,.038,.047,0x212324,0x252626,0x53504b)
for(let s of [-1,1]){
 let end=group(.12*s,0,0,rec);end.rotation.z=-s*.24
 tube(end,0,-.001,0,.044,.028,.043,0x242321)
 tube(end,0,-.039,0,.048,.041,.038,0x151616)
 tube(end,0,-.058,0,.05,.05,.01,0x332e28)
}
for(let i=0;i<36;i++)tube(phone,.118+.038*sin(i*.24),.01+.0029*i,-.074+.011*sin(i*1.7),.006,.006,.013,0x111318,1,5)
box(S,.858,1.287,.02,.395,.178,.034,0x1c1915)
panel(S,.858,1.292,.043,.37,.106,sign('DUTY  44','#2c2923','#f7d090',84))
tube(S,.87,1.476,.147,.128,.048,.11,0x594f38)
tube(S,.87,1.415,.147,.092,.09,.016,0xffe093)
const hot=surface(256,384,(u,v)=>{let l=exp(-((u-.5)**2*9+v*v*4)),n=grain(9);return rgb(62+179*l+n,65+94*l+n,57+24*l+n)})
panel(S,.879,1.06,.003,.53,.753,hot)
export const led=group(.841,1.004,.284,phone);led.position.set(0,.112,-.075)
tube(led,0,0,0,.014,.014,.025,0xff5822)
// Lit corridor beyond door
panel(S,0,1.44,-2.77,7,3,surface(600,320,(u,v)=>{
 let l=(.2+.8*exp(-((u-.45)**2*41+(v-.5)**2*6)))*(.91+grain(.12)+.1*N(u*70,v*20))
 return rgb(53*l,115*l,148*l)}))
for(let i=-6;i<=6;i++)box(S,i*.27,.71,-2.6,.04,1.49,.04,0x171d22)
box(S,0,1.46,-2.6,5,.052,.064,0x5b625e)
box(S,0,-.038,-1.37,6,.071,2.8,0x704729)
export const figure=group(-.05,0,-.59)
// Backlit uniform and profile, shaped in horizontal cross-sections.
export const head=group(0,1.544,.035,figure)
function form(o,levels,c){
 for(let j=1;j<levels.length;j++){
  function point(i,[y,w,d,z=0]){
   let u=i*PI/14
   return [w*cos(u),y,d*sin(u)+z]
  }
  for(let i=0;i<28;i++){
   let a=levels[j-1],b=levels[j]
   face(o,[point(i,a),point(i+1,a),point(i+1,b),point(i,b)],c)
  }
 }
}
form(figure,[[.71,.158,.131],[.98,.172,.129],[1.12,.164,.125],[1.35,.216,.131],[1.429,.238,.114],[1.472,.219,.105],[1.49,.18,.098],[1.518,.104,.083],[1.55,.082,.073],[1.564,.061,.069],[1.63,.061,.065]],0x030508)
form(head,[[.032,.029,.055,.054],[.042,.048,.085,.033],[.068,.073,.092,.019],[.111,.084,.098,.009],[.17,.09,.106],[.21,.093,.111],[.235,.089,.1],[.261,.077,.089],[.278,.058,.064],[.29,.028,.03],[.291,0,0]],0x030507)
for(let s of [-1,1]){
 let ear=group(.088*s,.135,0,head)
 form(ear,[[-.031,.004,.008],[.008,.015,.02],[.031,.011,.016],[.035,0,0]],0x050609)
 let arm=group(.22*s,1.429,0,figure)
 arm.rotation.z=s*.098
 form(arm,[[-.66,.039,.04],[-.32,.064,.062],[-.26,.089,.09],[-.03,.069,.082],[.021,.048,.046],[.045,0,0]],0x040708)
 tube(figure,s*.102,.4,0,.059,.092,.85,0x060709)
 let ep=group(.175*s,1.495,0,figure)
 ep.rotation.z=-s*.30;box(ep,0,0,0,.108,.014,.094,0x040508)
}
