import {PerspectiveCamera,Matrix4,Vector3,Group} from 'three'
export const scene=new Group(),cam=new PerspectiveCamera(65,1,.04,40),canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false})
export const group=(x=0,y=0,z=0,parent=scene)=>{let o=new Group();parent.add(o);o.position.set(x,y,z);return o}
let seed=210
export const rnd=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
export const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
export function texture(w,h,paint){
 let c=document.createElement('canvas');c.width=w;c.height=h;let g=c.getContext('2d',{willReadFrequently:true});paint(g,w,h)
 const img=g.getImageData(0,0,w,h);return {w,h,p:new Uint32Array(img.data.buffer),img,g}
}
export function rgb(r,g,b){return 0xff000000|Math.min(255,Math.max(0,r))|(Math.min(255,Math.max(0,g))<<8)|(Math.min(255,Math.max(0,b))<<16)}
const shapes=new Map(),colors=new Map()
export function flat(col,f=1){
 if(typeof col!='number')return col
 let id=col+':'+f
 if(!colors.has(id))colors.set(id,{w:1,h:1,p:[rgb((col>>16)*f,((col>>8)&255)*f,(col&255)*f)]})
 return colors.get(id)
}
export function face(parent,points,tex){
 if(!shapes.has(parent))shapes.set(parent,[])
 let verts=points.map(([x,y,z],i)=>({x,y,z,u:(i===1||i===2)?1:0,v:i>=2?1:0}))
 shapes.get(parent).push([verts,flat(tex)])
}
export function panel(p,x,y,z,w,h,t){face(p,[[x-w/2,y+h/2,z],[x+w/2,y+h/2,z],[x+w/2,y-h/2,z],[x-w/2,y-h/2,z]],t)}
export function box(p,x,y,z,w,h,d,t,front=t,top=flat(t,1.36)){
 let l=x-w/2,r=l+w,u=y+h/2,b=u-h,f=z+d/2,a=f-d
 panel(p,x,y,f,w,h,front)
 panel(p,x,y,a,-w,h,flat(t,.52))
 face(p,[[l,u,a],[r,u,a],[r,u,f],[l,u,f]],top)
 face(p,[[l,b,f],[r,b,f],[r,b,a],[l,b,a]],flat(t,.31))
 face(p,[[l,u,a],[l,u,f],[l,b,f],[l,b,a]],flat(t,.76))
 face(p,[[r,u,f],[r,u,a],[r,b,a],[r,b,f]],flat(t,.62))
}
export function tube(p,x,y,z,r1,r2,h,t,axis=1,n=16){
 let point=(i,r,a)=>{let angle=i*Math.PI*2/n,u=r*Math.cos(angle),v=r*Math.sin(angle);return axis===1?[x+u,y+a,z+v]:axis===0?[x+a,y+v,z+u]:[x+v,y+u,z+a]}
 for(let i=0;i<n;i++){
 let q=point(i,r1,-h/2),s=point(i+1,r1,-h/2),a=point(i,r2,h/2),b=point(i+1,r2,h/2),k=(i+.5)*Math.PI*2/n
 let light=axis===0?.24+.41*(1+Math.sin(k+.65))+1.38*Math.pow(Math.max(0,Math.cos(k-.75)),46)+.41*Math.pow(Math.max(0,Math.cos(k+.86)),48):.31+.36*(1+Math.sin(k+.24))+.82*Math.pow(Math.max(0,Math.sin(k-.68)),18)
 face(p,[q,s,b,a],flat(t,light));face(p,[a,b,point(i,0,h/2)],flat(t,.73));face(p,[s,q,point(i,0,-h/2)],flat(t,.55))
 }}
let w,h,frame,out,zbuf
export function resize(scale=1){
 let a=innerWidth/innerHeight;cam.aspect=a;cam.fov=a<1?72:59;cam.updateProjectionMatrix()
 h=canvas.height=Math.round(Math.min(innerHeight*devicePixelRatio,Math.sqrt(580000/a),1080)*scale)
 w=canvas.width=Math.round(h*a);frame=ctx.createImageData(w,h);out=new Uint32Array(frame.data.buffer);zbuf=new Float32Array(w*h)
}
// Each scanline interpolates reciprocal depth and uv/depth in camera space.
const mat=new Matrix4(),view=new Matrix4()
function raster(V,T){
 let lo=h,hi=0
 for(let v of V){let k=-1/v.z;v.sx=w*.5+v.x*focus*k;v.sy=h*.5-v.y*focus*k;v.k=k;v.a=v.u*k*(T.w-.001);v.b=v.v*k*(T.h-.001);lo=Math.min(lo,v.sy);hi=Math.max(hi,v.sy)}
 let max=Math.min(h,Math.ceil(hi-.5)),tw=T.w,p=T.p
 for(let y=Math.max(0,Math.ceil(lo-.5));y<max;y++){
 let l=1e9,r=-1e9,lk,rk,la,ra,lb,rb
 for(let j=0,i=V.length-1;j<V.length;i=j++){
 let a=V[i],b=V[j];if((a.sy>y+.5)===(b.sy>y+.5))continue
 let f=(y+.5-a.sy)/(b.sy-a.sy),x=a.sx+(b.sx-a.sx)*f
 if(x<l){l=x;lk=a.k+(b.k-a.k)*f;la=a.a+(b.a-a.a)*f;lb=a.b+(b.b-a.b)*f}
 if(x>r){r=x;rk=a.k+(b.k-a.k)*f;ra=a.a+(b.a-a.a)*f;rb=a.b+(b.b-a.b)*f}
 }
 let x=Math.max(0,Math.ceil(l-.5)),end=Math.min(w,Math.ceil(r-.5));if(end<=x)continue
 let dx=1/(r-l),dk=(rk-lk)*dx,da=(ra-la)*dx,db=(rb-lb)*dx,f=x+.5-l,k=lk+dk*f,u=la+da*f,v=lb+db*f,i=y*w+x
 if(tw===1){for(;x<end;x++,k+=dk,i++)if(k>zbuf[i]){out[i]=p[0];zbuf[i]=k}}
 else for(;x<end;x++,i++,u+=da,v+=db,k+=dk)if(k>zbuf[i]){
 let ix=(u/k|0)+(v/k|0)*tw,c=p[ix];if(c>>>24>110){out[i]=c;zbuf[i]=k}
 }
 }}
let focus
export function render(){
 scene.updateMatrixWorld();cam.updateMatrixWorld();focus=h*.5*cam.projectionMatrix.elements[5]
 view.copy(cam.matrixWorldInverse);out.fill(0xff100c08);zbuf.fill(0)
 for(let [o,list] of shapes){
 if(!o.visible)continue
 let m=mat.multiplyMatrices(view,o.matrixWorld).elements
 for(let [verts,t] of list){
 let V=[],any=false,near=false,mask=31
 for(let q of verts){
 let {x,y,z,u,v}=q,X=m[0]*x+m[4]*y+m[8]*z+m[12],Y=m[1]*x+m[5]*y+m[9]*z+m[13],Z=m[2]*x+m[6]*y+m[10]*z+m[14]
 let a=-Z*w/(2*focus),b=-Z*h/(2*focus)
 mask&=(X<-a?1:0)|(X>a?2:0)|(Y<-b?4:0)|(Y>b?8:0)|(Z>-.035?16:0)
 near||=Z>-.035;V.push({x:X,y:Y,z:Z,u,v})
 }
 if(mask)continue
 if(near){
 let A=[];for(let i=0;i<V.length;i++){
 let a=V[i],b=V[(i+1)%V.length]
 if(a.z<=-.035)A.push(a)
 if((a.z<=-.035)!=(b.z<=-.035)){let f=(-.035-a.z)/(b.z-a.z),v={z:-.035};for(let k of ['x','y','u','v'])v[k]=a[k]+(b[k]-a[k])*f;A.push(v)}
 }V=A}
 if(V.length>2)raster(V,t)
 }}
 ctx.putImageData(frame,0,0)
}
export function project(o,x,y,z){
 let v=new Vector3(x,y,z).applyMatrix4(o.matrixWorld).project(cam)
 return [(1+v.x)*innerWidth/2,(1-v.y)*innerHeight/2]
}
