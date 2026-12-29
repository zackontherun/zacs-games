(()=>{var Px=Object.defineProperty;var mp=(n,e)=>{for(var t in e)Px(n,t,{get:e[t],enumerable:!0})};var Gp=0,uf=1,Hp=2;var Io=1,Wp=2,Da=3,rs=0,Wn=1,qn=2,Ds=0,Na=1,Po=2,ff=3,df=4,qp=5;var Ns=100,Xp=101,Yp=102,Zp=103,Jp=104,$p=200,Kp=201,Qp=202,jp=203,pf=204,mf=205,em=206,tm=207,nm=208,im=209,rm=210,sm=211,am=212,om=213,lm=214,lc=0,cc=1,hc=2,wa=3,uc=4,fc=5,dc=6,pc=7,gf=0,cm=1,hm=2,ar=0,xf=1,vf=2,_f=3,yf=4,bf=5,Sf=6,wf=7;var Mf=300,Pr=301,ss=302,Lo=303,Do=304,Ma=1e3,ji=1001,mc=1002,$t=1003,Oc=1004;var Tf=1005;var Tn=1006,um=1007;var or=1008;var ui=1009,Af=1010,Ef=1011,Ua=1012,kc=1013,Bi=1014,wi=1015,zi=1016,Bc=1017,zc=1018,Us=1020,Rf=35902,Cf=35899,If=1021,Pf=1022,fi=1023,tr=1026,lr=1027,Lf=1028,Vc=1029,as=1030,Gc=1031;var Hc=1033,No=33776,Uo=33777,Fo=33778,Oo=33779,Wc=35840,qc=35841,Xc=35842,Yc=35843,Zc=36196,Jc=37492,$c=37496,Kc=37488,Qc=37489,ko=37490,jc=37491,eh=37808,th=37809,nh=37810,ih=37811,rh=37812,sh=37813,ah=37814,oh=37815,lh=37816,ch=37817,hh=37818,uh=37819,fh=37820,dh=37821,ph=36492,mh=36494,gh=36495,xh=36283,vh=36284,Bo=36285,_h=36286;var fo=2300,gc=2301,ac=2302,rf=2303,sf=2400,af=2401,of=2402;var fm=3200;var Df=0,dm=1,Mi="",li="srgb",Cs="srgb-linear",po="linear",It="srgb";var oc=7680;var pm=519,mm=512,gm=513,xm=514,Nf=515,vm=516,_m=517,Uf=518,Ff=519,ym=35044;var os="300 es",bi=2e3,mo=2001;function Lx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Dx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dx.Float16Array=Float16Array);function Nx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bm(){let n=go("canvas");return n.style.display="block",n}var gp={},Ta=null;function Of(...n){let e="THREE."+n.shift();Ta?Ta("log",e,...n):console.log(e,...n)}function Sm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qe(...n){n=Sm(n);let e="THREE."+n.shift();if(Ta)Ta("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ye(...n){n=Sm(n);let e="THREE."+n.shift();if(Ta)Ta("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function er(...n){let e=n.join(" ");e in gp||(gp[e]=!0,Qe(...n))}function wm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Mm={[lc]:lc,[hc]:dc,[uc]:uc,[wa]:fc,[cc]:cc,[dc]:hc,[pc]:pc,[fc]:wa},nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nu=Math.PI/180,xc=180/Math.PI;function zo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function Ux(n,e){return(n%e+e)%e}function Uu(n,e,t){return(1-t)*n+t*e}function yh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function kf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=kf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ox(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=kf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Hf=class Hf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hf.prototype.isVector2=!0;var pt=Hf,Vt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],f=i[r+2],u=i[r+3],h=s[a+0],m=s[a+1],v=s[a+2],S=s[a+3];if(u!==S||l!==h||c!==m||f!==v){let x=l*h+c*m+f*v+u*S;x<0&&(h=-h,m=-m,v=-v,S=-S,x=-x);let d=1-o;if(x<.9995){let w=Math.acos(x),P=Math.sin(w);d=Math.sin(d*w)/P,o=Math.sin(o*w)/P,l=l*d+h*o,c=c*d+m*o,f=f*d+v*o,u=u*d+S*o}else{l=l*d+h*o,c=c*d+m*o,f=f*d+v*o,u=u*d+S*o;let w=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=w,c*=w,f*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],u=s[a],h=s[a+1],m=s[a+2],v=s[a+3];return e[t]=o*v+f*u+l*m-c*h,e[t+1]=l*v+f*h+c*u-o*m,e[t+2]=c*v+f*m+o*h-l*u,e[t+3]=f*v-o*u-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),u=o(s/2),h=l(i/2),m=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=h*f*u+c*m*v,this._y=c*m*u-h*f*v,this._z=c*f*v+h*m*u,this._w=c*f*u-h*m*v;break;case"YXZ":this._x=h*f*u+c*m*v,this._y=c*m*u-h*f*v,this._z=c*f*v-h*m*u,this._w=c*f*u+h*m*v;break;case"ZXY":this._x=h*f*u-c*m*v,this._y=c*m*u+h*f*v,this._z=c*f*v+h*m*u,this._w=c*f*u-h*m*v;break;case"ZYX":this._x=h*f*u-c*m*v,this._y=c*m*u+h*f*v,this._z=c*f*v-h*m*u,this._w=c*f*u+h*m*v;break;case"YZX":this._x=h*f*u+c*m*v,this._y=c*m*u+h*f*v,this._z=c*f*v-h*m*u,this._w=c*f*u-h*m*v;break;case"XZY":this._x=h*f*u-c*m*v,this._y=c*m*u-h*f*v,this._z=c*f*v+h*m*u,this._w=c*f*u+h*m*v;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=i+o+u;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(f-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(i>o&&i>u){let m=2*Math.sqrt(1+i-o-u);this._w=(f-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-i-u);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+f)/m}else{let m=2*Math.sqrt(1+u-i-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-r*o,this._w=a*f-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wf=class Wf{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),f=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*f,this.y=i+l*f+o*c-s*u,this.z=r+l*u+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fu.copy(this).projectOnVector(e),this.sub(Fu)}reflect(e){return this.sub(Fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wf.prototype.isVector3=!0;var z=Wf,Fu=new z,xp=new Vt,qf=class qf{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],u=i[7],h=i[2],m=i[5],v=i[8],S=r[0],x=r[3],d=r[6],w=r[1],P=r[4],E=r[7],C=r[2],T=r[5],g=r[8];return s[0]=a*S+o*w+l*C,s[3]=a*x+o*P+l*T,s[6]=a*d+o*E+l*g,s[1]=c*S+f*w+u*C,s[4]=c*x+f*P+u*T,s[7]=c*d+f*E+u*g,s[2]=h*S+m*w+v*C,s[5]=h*x+m*P+v*T,s[8]=h*d+m*E+v*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*s*f+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,h=o*l-f*s,m=c*s-a*l,v=t*u+i*h+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return e[0]=u*S,e[1]=(r*c-f*i)*S,e[2]=(o*i-r*a)*S,e[3]=h*S,e[4]=(f*t-r*l)*S,e[5]=(r*s-o*t)*S,e[6]=m*S,e[7]=(i*l-c*t)*S,e[8]=(a*t-i*s)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ou.makeScale(e,t)),this}rotate(e){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ou.makeRotation(-e)),this}translate(e,t){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qf.prototype.isMatrix3=!0;var tt=qf,Ou=new tt,vp=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_p=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kx(){let n={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===It&&(r.r=Rr(r.r),r.g=Rr(r.g),r.b=Rr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(r.r=Sa(r.r),r.g=Sa(r.g),r.b=Sa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mi?po:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cs]:{primaries:e,whitePoint:i,transfer:po,toXYZ:vp,fromXYZ:_p,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:e,whitePoint:i,transfer:It,toXYZ:vp,fromXYZ:_p,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),n}var ut=kx();function Rr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ca,vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ca===void 0&&(ca=go("canvas")),ca.width=e.width,ca.height=e.height;let r=ca.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ca}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=go("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Rr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Rr(t[i]/255)*255):t[i]=Rr(t[i]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bx=0,Aa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=zo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ku(r[a].image)):s.push(ku(r[a]))}else s=ku(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function ku(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var zx=0,Bu=new z,An=class n extends nr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ji,r=ji,s=Tn,a=or,o=fi,l=ui,c=n.DEFAULT_ANISOTROPY,f=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=zo(),this.name="",this.source=new Aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bu).x}get height(){return this.source.getSize(Bu).y}get depth(){return this.source.getSize(Bu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ma:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ma:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Mf;An.DEFAULT_ANISOTROPY=1;var Xf=class Xf{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],m=l[5],v=l[9],S=l[2],x=l[6],d=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-S)<.01&&Math.abs(v-x)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+S)<.1&&Math.abs(v+x)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(c+1)/2,E=(m+1)/2,C=(d+1)/2,T=(f+h)/4,g=(u+S)/4,M=(v+x)/4;return P>E&&P>C?P<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(P),r=T/i,s=g/i):E>C?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=T/r,s=M/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=g/s,r=M/s),this.set(i,r,s,t),this}let w=Math.sqrt((x-v)*(x-v)+(u-S)*(u-S)+(h-f)*(h-f));return Math.abs(w)<.001&&(w=1),this.x=(x-v)/w,this.y=(u-S)/w,this.z=(h-f)/w,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xf.prototype.isVector4=!0;var Gt=Xf,_c=class extends nr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new An({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Aa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends _c{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xo=class extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Fc=class Fc{constructor(e,t,i,r,s,a,o,l,c,f,u,h,m,v,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,f,u,h,m,v,S,x)}set(e,t,i,r,s,a,o,l,c,f,u,h,m,v,S,x){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=f,d[10]=u,d[14]=h,d[3]=m,d[7]=v,d[11]=S,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ha.setFromMatrixColumn(e,0).length(),s=1/ha.setFromMatrixColumn(e,1).length(),a=1/ha.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=a*f,m=a*u,v=o*f,S=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=m+v*c,t[5]=h-S*c,t[9]=-o*l,t[2]=S-h*c,t[6]=v+m*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,m=l*u,v=c*f,S=c*u;t[0]=h+S*o,t[4]=v*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=m*o-v,t[6]=S+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,m=l*u,v=c*f,S=c*u;t[0]=h-S*o,t[4]=-a*u,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*f,t[9]=S-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,m=a*u,v=o*f,S=o*u;t[0]=l*f,t[4]=v*c-m,t[8]=h*c+S,t[1]=l*u,t[5]=S*c+h,t[9]=m*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,m=a*c,v=o*l,S=o*c;t[0]=l*f,t[4]=S-h*u,t[8]=v*u+m,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=m*u+v,t[10]=h-S*u}else if(e.order==="XZY"){let h=a*l,m=a*c,v=o*l,S=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+S,t[5]=a*f,t[9]=m*u-v,t[2]=v*u-m,t[6]=o*f,t[10]=S*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vx,e,Gx)}lookAt(e,t,i){let r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Zr.crossVectors(i,ai),Zr.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Zr.crossVectors(i,ai)),Zr.normalize(),Ul.crossVectors(ai,Zr),r[0]=Zr.x,r[4]=Ul.x,r[8]=ai.x,r[1]=Zr.y,r[5]=Ul.y,r[9]=ai.y,r[2]=Zr.z,r[6]=Ul.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],u=i[5],h=i[9],m=i[13],v=i[2],S=i[6],x=i[10],d=i[14],w=i[3],P=i[7],E=i[11],C=i[15],T=r[0],g=r[4],M=r[8],O=r[12],D=r[1],F=r[5],Y=r[9],k=r[13],W=r[2],J=r[6],ee=r[10],q=r[14],ie=r[3],Z=r[7],re=r[11],Ae=r[15];return s[0]=a*T+o*D+l*W+c*ie,s[4]=a*g+o*F+l*J+c*Z,s[8]=a*M+o*Y+l*ee+c*re,s[12]=a*O+o*k+l*q+c*Ae,s[1]=f*T+u*D+h*W+m*ie,s[5]=f*g+u*F+h*J+m*Z,s[9]=f*M+u*Y+h*ee+m*re,s[13]=f*O+u*k+h*q+m*Ae,s[2]=v*T+S*D+x*W+d*ie,s[6]=v*g+S*F+x*J+d*Z,s[10]=v*M+S*Y+x*ee+d*re,s[14]=v*O+S*k+x*q+d*Ae,s[3]=w*T+P*D+E*W+C*ie,s[7]=w*g+P*F+E*J+C*Z,s[11]=w*M+P*Y+E*ee+C*re,s[15]=w*O+P*k+E*q+C*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],m=e[14],v=e[3],S=e[7],x=e[11],d=e[15],w=l*m-c*h,P=o*m-c*u,E=o*h-l*u,C=a*m-c*f,T=a*h-l*f,g=a*u-o*f;return t*(S*w-x*P+d*E)-i*(v*w-x*C+d*T)+r*(v*P-S*C+d*g)-s*(v*E-S*T+x*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(s*f-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],m=e[11],v=e[12],S=e[13],x=e[14],d=e[15],w=t*o-i*a,P=t*l-r*a,E=t*c-s*a,C=i*l-r*o,T=i*c-s*o,g=r*c-s*l,M=f*S-u*v,O=f*x-h*v,D=f*d-m*v,F=u*x-h*S,Y=u*d-m*S,k=h*d-m*x,W=w*k-P*Y+E*F+C*D-T*O+g*M;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/W;return e[0]=(o*k-l*Y+c*F)*J,e[1]=(r*Y-i*k-s*F)*J,e[2]=(S*g-x*T+d*C)*J,e[3]=(h*T-u*g-m*C)*J,e[4]=(l*D-a*k-c*O)*J,e[5]=(t*k-r*D+s*O)*J,e[6]=(x*E-v*g-d*P)*J,e[7]=(f*g-h*E+m*P)*J,e[8]=(a*Y-o*D+c*M)*J,e[9]=(i*D-t*Y-s*M)*J,e[10]=(v*T-S*E+d*w)*J,e[11]=(u*E-f*T-m*w)*J,e[12]=(o*O-a*F-l*M)*J,e[13]=(t*F-i*O+r*M)*J,e[14]=(S*P-v*C-x*w)*J,e[15]=(f*C-u*P+h*w)*J,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,u=o+o,h=s*c,m=s*f,v=s*u,S=a*f,x=a*u,d=o*u,w=l*c,P=l*f,E=l*u,C=i.x,T=i.y,g=i.z;return r[0]=(1-(S+d))*C,r[1]=(m+E)*C,r[2]=(v-P)*C,r[3]=0,r[4]=(m-E)*T,r[5]=(1-(h+d))*T,r[6]=(x+w)*T,r[7]=0,r[8]=(v+P)*g,r[9]=(x-w)*g,r[10]=(1-(h+S))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ha.set(r[0],r[1],r[2]).length(),o=ha.set(r[4],r[5],r[6]).length(),l=ha.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ni.copy(this);let c=1/a,f=1/o,u=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=f,Ni.elements[5]*=f,Ni.elements[6]*=f,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,t.setFromRotationMatrix(Ni),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=bi,l=!1){let c=this.elements,f=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),m=(i+r)/(i-r),v,S;if(l)v=s/(a-s),S=a*s/(a-s);else if(o===bi)v=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===mo)v=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=bi,l=!1){let c=this.elements,f=2/(t-e),u=2/(i-r),h=-(t+e)/(t-e),m=-(i+r)/(i-r),v,S;if(l)v=1/(a-s),S=a/(a-s);else if(o===bi)v=-2/(a-s),S=-(a+s)/(a-s);else if(o===mo)v=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Fc.prototype.isMatrix4=!0;var Lt=Fc,ha=new z,Ni=new Lt,Vx=new z(0,0,0),Gx=new z(1,1,1),Zr=new z,Ul=new z,ai=new z,yp=new Lt,bp=new Vt,Qr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],u=r[2],h=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,m),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bp.setFromEuler(this),this.setFromQuaternion(bp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qr.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hx=0,Sp=new z,ua=new Vt,Sr=new Lt,Fl=new z,lo=new z,Wx=new z,qx=new Vt,wp=new z(1,0,0),Mp=new z(0,1,0),Tp=new z(0,0,1),Ap={type:"added"},Xx={type:"removed"},fa={type:"childadded",child:null},zu={type:"childremoved",child:null},Vu=!0,Gu=!0,ir=class n extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=zo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Qr,i=new Vt,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new tt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=Vu,this.matrixWorldAutoUpdate=Gu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(wp,e)}rotateY(e){return this.rotateOnAxis(Mp,e)}rotateZ(e){return this.rotateOnAxis(Tp,e)}translateOnAxis(e,t){return Sp.copy(e).applyQuaternion(this.quaternion),this.position.add(Sp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wp,e)}translateY(e){return this.translateOnAxis(Mp,e)}translateZ(e){return this.translateOnAxis(Tp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fl.copy(e):Fl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(lo,Fl,this.up):Sr.lookAt(Fl,lo,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),ua.setFromRotationMatrix(Sr),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ap),fa.child=e,this.dispatchEvent(fa),fa.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xx),zu.child=e,this.dispatchEvent(zu),zu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ap),fa.child=e,this.dispatchEvent(fa),fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,Wx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,qx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return er('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){er('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return er('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){er('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gu=e}};ir.DEFAULT_UP=new z(0,1,0);var Er=class extends ir{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yx={type:"move"},Ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let x=t.getJointPose(S,i),d=this._getHandJoint(c,S);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),m=.02,v=.005;c.inputState.pinching&&h>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yx)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Er;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function Hu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var bt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=Ux(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Hu(a,s,e+1/3),this.g=Hu(a,s,e),this.b=Hu(a,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=li){function i(s){s!==void 0&&parseFloat(s)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=li){let i=Tm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}copyLinearToSRGB(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return ut.workingToColorSpace(On.copy(this),e),Math.round(xt(On.r*255,0,255))*65536+Math.round(xt(On.g*255,0,255))*256+Math.round(xt(On.b*255,0,255))}getHexString(e=li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(On.copy(this),t);let i=On.r,r=On.g,s=On.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=li){ut.workingToColorSpace(On.copy(this),e);let t=On.r,i=On.g,r=On.b;return e!==li?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(Ms),Ui.s===0&&(Ui.h=Ms.h),Ms.s===0&&(Ms.h=Ui.h);let i=Uu(Ui.h,Ms.h,t),r=Uu(Ui.s,Ms.s,t),s=Uu(Ui.l,Ms.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new bt;bt.NAMES=Tm;var vo=class extends ir{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qr,this.environmentIntensity=1,this.environmentRotation=new Qr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fi=new z,wr=new z,Wu=new z,Mr=new z,da=new z,pa=new z,Ep=new z,qu=new z,Xu=new z,Yu=new z,Zu=new Gt,Ju=new Gt,$u=new Gt,_o=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Fi.subVectors(e,t),r.cross(Fi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Fi.subVectors(r,t),wr.subVectors(i,t),Wu.subVectors(e,t);let a=Fi.dot(Fi),o=Fi.dot(wr),l=Fi.dot(Wu),c=wr.dot(wr),f=wr.dot(Wu),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,m=(c*l-o*f)*h,v=(a*f-o*l)*h;return s.set(1-m-v,v,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Mr)===null?!1:Mr.x>=0&&Mr.y>=0&&Mr.x+Mr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mr.x),l.addScaledVector(a,Mr.y),l.addScaledVector(o,Mr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Zu.setScalar(0),Ju.setScalar(0),$u.setScalar(0),Zu.fromBufferAttribute(e,t),Ju.fromBufferAttribute(e,i),$u.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Zu,s.x),a.addScaledVector(Ju,s.y),a.addScaledVector($u,s.z),a}static isFrontFacing(e,t,i,r){return Fi.subVectors(i,t),wr.subVectors(e,t),Fi.cross(wr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),wr.subVectors(this.a,this.b),Fi.cross(wr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;da.subVectors(r,i),pa.subVectors(s,i),qu.subVectors(e,i);let l=da.dot(qu),c=pa.dot(qu);if(l<=0&&c<=0)return t.copy(i);Xu.subVectors(e,r);let f=da.dot(Xu),u=pa.dot(Xu);if(f>=0&&u<=f)return t.copy(r);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(da,a);Yu.subVectors(e,s);let m=da.dot(Yu),v=pa.dot(Yu);if(v>=0&&m<=v)return t.copy(s);let S=m*c-l*v;if(S<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(pa,o);let x=f*v-m*u;if(x<=0&&u-f>=0&&m-v>=0)return Ep.subVectors(s,r),o=(u-f)/(u-f+(m-v)),t.copy(r).addScaledVector(Ep,o);let d=1/(x+S+h);return a=S*d,o=h*d,t.copy(i).addScaledVector(da,a).addScaledVector(pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jr=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Oi):Oi.fromBufferAttribute(s,a),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ol.copy(i.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(co),kl.subVectors(this.max,co),ma.subVectors(e.a,co),ga.subVectors(e.b,co),xa.subVectors(e.c,co),!Ku(Zx,ma,ga,xa,kl)))return!1;Jr.subVectors(ga,ma),$r.subVectors(xa,ga),Ts.subVectors(ma,xa);let t=[0,-Jr.z,Jr.y,0,-$r.z,$r.y,0,-Ts.z,Ts.y,Jr.z,0,-Jr.x,$r.z,0,-$r.x,Ts.z,0,-Ts.x,-Jr.y,Jr.x,0,-$r.y,$r.x,0,-Ts.y,Ts.x,0];return Ku(t,ma,ga,xa,kl)?(Bl.crossVectors(Jr,$r),t=[Bl.x,Bl.y,Bl.z],Ku(t,ma,ga,xa,kl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Tr=[new z,new z,new z,new z,new z,new z,new z,new z],Oi=new z,Ol=new jr,ma=new z,ga=new z,xa=new z,Jr=new z,$r=new z,Ts=new z,co=new z,kl=new z,Bl=new z,As=new z,Zx=[1,0,0,0,1,0,0,0,1];function Ku(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){As.fromArray(n,s);let o=r.x*Math.abs(As.x)+r.y*Math.abs(As.y)+r.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),f=i.dot(As);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var on=new z,zl=new pt,Jx=0,_n=class extends nr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ym,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=e!==void 0?kf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zl.fromBufferAttribute(this,t),zl.applyMatrix3(e),this.setXY(t,zl.x,zl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ox(e,this.array)}};var yo=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var bo=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Si=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}},$x=new jr,ho=new z,Qu=new z,Ca=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$x.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ho,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(Qu)),this.expandByPoint(ho.copy(e.center).sub(Qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kx=0,yi=new Lt,ju=new ir,va=new z,oi=new jr,uo=new jr,Ki=new z,Vl=new z,Gl=new z,rr=class n extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=zo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lx(e)?bo:yo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,i){return yi.makeTranslation(e,t,i),this.applyMatrix4(yi),this}scale(e,t,i){return yi.makeScale(e,t,i),this.applyMatrix4(yi),this}lookAt(e){return ju.lookAt(e),ju.updateMatrix(),this.applyMatrix4(ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(va).negate(),this.translate(va.x,va.y,va.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Si(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(Vl.addVectors(this.boundingBox.min,oi.min),Gl.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Vl),this.boundingBox.expandByPoint(Gl)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];uo.setFromBufferAttribute(o),this.morphTargetsRelative?(Vl.addVectors(oi.min,uo.min),Gl.addVectors(oi.max,uo.max),oi.expandByPoint(Vl),oi.expandByPoint(Gl)):(oi.expandByPoint(uo.min),oi.expandByPoint(uo.max))}oi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ki.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ki));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Ki.fromBufferAttribute(o,c),l&&(va.fromBufferAttribute(e,c),Ki.add(va)),r=Math.max(r,i.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new _n(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new z,l[O]=new z;let f=new z,u=new z,h=new z,m=new pt,v=new pt,S=new pt,x=new z,d=new z;function w(O,D,F){c[O]=c[D]=c[F]=1,f.fromBufferAttribute(i,O),u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,F),m.fromBufferAttribute(s,O),v.fromBufferAttribute(s,D),S.fromBufferAttribute(s,F),u.sub(f),h.sub(f),v.sub(m),S.sub(m);let Y=1/(v.x*S.y-S.x*v.y);isFinite(Y)&&(x.copy(u).multiplyScalar(S.y).addScaledVector(h,-v.y).multiplyScalar(Y),d.copy(h).multiplyScalar(v.x).addScaledVector(u,-S.x).multiplyScalar(Y),o[O].add(x),o[D].add(x),o[F].add(x),l[O].add(d),l[D].add(d),l[F].add(d))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let O=0,D=P.length;O<D;++O){let F=P[O],Y=F.start,k=F.count;for(let W=Y,J=Math.min(e.count,Y+k);W<J;W+=3)w(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let E=new z,C=new z,T=new z,g=new z;function M(O){T.fromBufferAttribute(r,O),g.copy(T);let D=o[O];E.copy(D),E.sub(T.multiplyScalar(T.dot(D))).normalize(),E.lengthSq()===0&&(Math.abs(g.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(g,E).normalize()),C.crossVectors(g,D);let Y=C.dot(l[O])<0?-1:1;a.setXYZW(O,E.x,E.y,E.z,Y)}for(let O=0,D=i.count;O<D;++O)c[O]&&M(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);let r=new z,s=new z,a=new z,o=new z,l=new z,c=new z,f=new z,u=new z;if(e)for(let h=0,m=e.count;h<m;h+=3){let v=e.getX(h+0),S=e.getX(h+1),x=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,S),a.fromBufferAttribute(t,x),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,x),o.add(f),l.add(f),c.add(f),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ki.fromBufferAttribute(e,t),Ki.normalize(),e.setXYZ(t,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),m=0,v=0;for(let S=0,x=l.length;S<x;S++){o.isInterleavedBufferAttribute?m=l[S]*o.data.stride+o.offset:m=l[S]*f;for(let d=0;d<f;d++)h[v++]=c[m++]}return new _n(h,f,u)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],m=e(h,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let m=c[u];f.push(m.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],u=s[c];for(let h=0,m=u.length;h<m;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ef=new z,Qx=new z,jx=new tt,ki=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ef.subVectors(i,t).cross(Qx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(ef),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jx.getNormalMatrix(e),r=this.coplanarPoint(ef).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ev=0,Is=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=zo(),this.name="",this.type="Material",this.blending=Na,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pf,this.blendDst=mf,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oc,this.stencilZFail=oc,this.stencilZPass=oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ki().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ar=new z,tf=new z,Hl=new z,Wl=new z,So=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ar)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ar.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ar.copy(this.origin).addScaledVector(this.direction,t),Ar.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){tf.copy(e).add(t).multiplyScalar(.5),Hl.copy(t).sub(e).normalize(),Wl.copy(this.origin).sub(tf);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Hl),o=Wl.dot(this.direction),l=-Wl.dot(Hl),c=Wl.lengthSq(),f=Math.abs(1-a*a),u,h,m,v;if(f>0)if(u=a*l-o,h=a*o-l,v=s*f,u>=0)if(h>=-v)if(h<=v){let S=1/f;u*=S,h*=S,m=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=s,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+c;else h<=-v?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+h*(h+2*l)+c):h<=v?(u=0,h=Math.min(Math.max(-s,-l),s),m=h*(h+2*l)+c):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+h*(h+2*l)+c);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(tf).addScaledVector(Hl,h),m}intersectSphere(e,t){if(e.radius<0)return null;Ar.subVectors(e.center,this.origin);let i=Ar.dot(this.direction),r=Ar.dot(Ar)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),f>=0?(s=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ar)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=e.x-a.x,h=e.y-a.y,m=e.z-a.z,v=t.x-a.x,S=t.y-a.y,x=t.z-a.z,d=i.x-a.x,w=i.y-a.y,P=i.z-a.z,E=Math.abs(l),C=Math.abs(c),T=Math.abs(f),g,M,O,D,F,Y,k,W,J,ee,q,ie;if(E>=C&&E>=T?(O=l,Y=u,J=v,ie=d,l>=0?(g=c,M=f,D=h,F=m,k=S,W=x,ee=w,q=P):(g=f,M=c,D=m,F=h,k=x,W=S,ee=P,q=w)):C>=T?(O=c,Y=h,J=S,ie=w,c>=0?(g=f,M=l,D=m,F=u,k=x,W=v,ee=P,q=d):(g=l,M=f,D=u,F=m,k=v,W=x,ee=d,q=P)):(O=f,Y=m,J=x,ie=P,f>=0?(g=l,M=c,D=u,F=h,k=v,W=S,ee=d,q=w):(g=c,M=l,D=h,F=u,k=S,W=v,ee=w,q=d)),O===0)return null;let Z=g/O,re=M/O,Ae=1/O,Le=D-Z*Y,rt=F-re*Y,j=k-Z*J,_e=W-re*J,De=ee-Z*ie,He=q-re*ie,Se=De*_e-He*j,et=Le*He-rt*De,Qt=j*rt-_e*Le;if(r){if(Se<0||et<0||Qt<0)return null}else if((Se<0||et<0||Qt<0)&&(Se>0||et>0||Qt>0))return null;let qe=Se+et+Qt;if(qe===0)return null;let St=Ae*(Se*Y+et*J+Qt*ie);return(qe>0?St<0:St>0)?null:this.at(St/qe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ps=class extends Is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qr,this.combine=gf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rp=new Lt,Es=new So,ql=new Ca,Cp=new z,Xl=new z,Yl=new z,Zl=new z,Ip=new z,Pp=new z,Lp=new z,Jl=new pt,$l=new pt,Kl=new pt,nf=new Gt,Ql=new Gt,Dp=new z,jl=new z,ft=class extends ir{constructor(e=new rr,t=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){Ql.setScalar(0);for(let c=0,f=a.length;c<f;c++){let u=l[c];u!==0&&(nf.fromBufferAttribute(a[c],t),o?Ql.addScaledVector(nf,u):Ql.addScaledVector(nf.sub(i),u))}i.add(Ql)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(s),Es.copy(e.ray).recast(e.near),!(ql.containsPoint(Es.origin)===!1&&(Es.intersectSphere(ql,Cp)===null||Es.origin.distanceToSquared(Cp)>(e.far-e.near)**2))&&(Rp.copy(s).invert(),Es.copy(e.ray).applyMatrix4(Rp),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,S=h.length;v<S;v++){let x=h[v],d=a[x.materialIndex],w=Math.max(x.start,m.start),P=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let E=w,C=P;E<C;E+=3){let T=o.getX(E),g=o.getX(E+1),M=o.getX(E+2);r=ec(this,d,e,i,c,f,u,T,g,M),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let v=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let x=v,d=S;x<d;x+=3){let w=o.getX(x),P=o.getX(x+1),E=o.getX(x+2);r=ec(this,a,e,i,c,f,u,w,P,E),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,S=h.length;v<S;v++){let x=h[v],d=a[x.materialIndex],w=Math.max(x.start,m.start),P=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let E=w,C=P;E<C;E+=3){let T=E,g=E+1,M=E+2;r=ec(this,d,e,i,c,f,u,T,g,M),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let v=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let x=v,d=S;x<d;x+=3){let w=x,P=x+1,E=x+2;r=ec(this,a,e,i,c,f,u,w,P,E),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function tv(n,e,t,i,r,s,a,o){let l;if(e.side===Wn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===rs,o),l===null)return null;jl.copy(o),jl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(jl);return c<t.near||c>t.far?null:{distance:c,point:jl.clone(),object:n}}function ec(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,Xl),n.getVertexAttribute("position",l,Yl),n.getVertexAttribute("position",c,Zl);let f=tv(n,e,t,i,Xl,Yl,Zl,Dp);if(f){let u=new z;_o.getBarycoord(Dp,Xl,Yl,Zl,u),r&&(n.getVertexAttribute("uv",o,Jl),n.getVertexAttribute("uv",l,$l),n.getVertexAttribute("uv",c,Kl),f.uv=new pt().addScaledVector(Jl,u.x).addScaledVector($l,u.y).addScaledVector(Kl,u.z)),s&&(n.getVertexAttribute("uv1",o,Jl),n.getVertexAttribute("uv1",l,$l),n.getVertexAttribute("uv1",c,Kl),f.uv1=new pt().addScaledVector(Jl,u.x).addScaledVector($l,u.y).addScaledVector(Kl,u.z)),a&&(n.getVertexAttribute("normal",o,Ip),n.getVertexAttribute("normal",l,Pp),n.getVertexAttribute("normal",c,Lp),f.normal=new z().addScaledVector(Ip,u.x).addScaledVector(Pp,u.y).addScaledVector(Lp,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};_o.getNormal(Xl,Yl,Zl,h.normal),f.face=h,f.barycoord=u}return f}var Ia=class extends An{constructor(e=null,t=1,i=1,r,s,a,o,l,c=$t,f=$t,u,h){super(null,a,o,l,c,f,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rs=new Ca,nv=new pt(.5,.5),tc=new z,Ls=class{constructor(e=new ki,t=new ki,i=new ki,r=new ki,s=new ki,a=new ki){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],u=s[5],h=s[6],m=s[7],v=s[8],S=s[9],x=s[10],d=s[11],w=s[12],P=s[13],E=s[14],C=s[15];if(r[0].setComponents(c-a,m-f,d-v,C-w).normalize(),r[1].setComponents(c+a,m+f,d+v,C+w).normalize(),r[2].setComponents(c+o,m+u,d+S,C+P).normalize(),r[3].setComponents(c-o,m-u,d-S,C-P).normalize(),i)r[4].setComponents(l,h,x,E).normalize(),r[5].setComponents(c-l,m-h,d-x,C-E).normalize();else if(r[4].setComponents(c-l,m-h,d-x,C-E).normalize(),t===bi)r[5].setComponents(c+l,m+h,d+x,C+E).normalize();else if(t===mo)r[5].setComponents(l,h,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=nv.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(tc.x=r.normal.x>0?e.max.x:e.min.x,tc.y=r.normal.y>0?e.max.y:e.min.y,tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Np=new Lt,bc=class n{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Np.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ls),i[r].setFromProjectionMatrix(Np,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ls),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var wo=class extends An{constructor(e=[],t=Pr,i,r,s,a,o,l,c,f){super(e,t,i,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},es=class extends An{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Cr=class extends An{constructor(e,t,i=Bi,r,s,a,o=$t,l=$t,c,f=tr,u=1){if(f!==tr&&f!==lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,r,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Mo=class extends Cr{constructor(e,t=Bi,i=Pr,r,s,a=$t,o=$t,l,c=tr){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},To=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pa=class n extends rr{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,m=0;v("z","y","x",-1,-1,i,t,e,a,s,0),v("z","y","x",1,-1,i,t,-e,a,s,1),v("x","z","y",1,1,e,i,t,r,a,2),v("x","z","y",1,-1,e,i,-t,r,a,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Si(c,3)),this.setAttribute("normal",new Si(f,3)),this.setAttribute("uv",new Si(u,2));function v(S,x,d,w,P,E,C,T,g,M,O){let D=E/g,F=C/M,Y=E/2,k=C/2,W=T/2,J=g+1,ee=M+1,q=0,ie=0,Z=new z;for(let re=0;re<ee;re++){let Ae=re*F-k;for(let Le=0;Le<J;Le++){let rt=Le*D-Y;Z[S]=rt*w,Z[x]=Ae*P,Z[d]=W,c.push(Z.x,Z.y,Z.z),Z[S]=0,Z[x]=0,Z[d]=T>0?1:-1,f.push(Z.x,Z.y,Z.z),u.push(Le/g),u.push(1-re/M),q+=1}}for(let re=0;re<M;re++)for(let Ae=0;Ae<g;Ae++){let Le=h+Ae+J*re,rt=h+Ae+J*(re+1),j=h+(Ae+1)+J*(re+1),_e=h+(Ae+1)+J*re;l.push(Le,rt,_e),l.push(rt,j,_e),ie+=6}o.addGroup(m,ie,O),m+=ie,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ao=class n extends rr{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,u=e/o,h=t/l,m=[],v=[],S=[],x=[];for(let d=0;d<f;d++){let w=d*h-a;for(let P=0;P<c;P++){let E=P*u-s;v.push(E,-w,0),S.push(0,0,1),x.push(P/o),x.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){let P=w+c*d,E=w+c*(d+1),C=w+1+c*(d+1),T=w+1+c*d;m.push(P,E,T),m.push(E,C,T)}this.setIndex(m),this.setAttribute("position",new Si(v,3)),this.setAttribute("normal",new Si(S,3)),this.setAttribute("uv",new Si(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Up(r))r.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Up(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function kn(n){let e={};for(let t=0;t<n.length;t++){let i=Fs(n[t]);for(let r in i)e[r]=i[r]}return e}function Up(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function iv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Am={clone:Fs,merge:kn},rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sr=class extends Is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rv,this.fragmentShader=sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=iv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new bt().setHex(r.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Gt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ir=class extends sr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Sc=class extends Is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wc=class extends Is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _a(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function nc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ts=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mc=class extends ts{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sf,endingEnd:sf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case af:s=e,o=2*t-i;break;case of:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case af:a=e,l=2*i-t;break;case of:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,m=this._weightNext,v=(i-t)/(r-t),S=v*v,x=S*v,d=-h*x+2*h*S-h*v,w=(1+h)*x+(-1.5-2*h)*S+(-.5+h)*v+1,P=(-1-m)*x+(1.5+m)*S+.5*v,E=m*x-m*S;for(let C=0;C!==o;++C)s[C]=d*a[f+C]+w*a[c+C]+P*a[l+C]+E*a[u+C];return s}},Tc=class extends ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(r-t),u=1-f;for(let h=0;h!==o;++h)s[h]=a[c+h]*u+a[l+h]*f;return s}},Ac=class extends ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ec=class extends ts{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let v=(i-t)/(r-t),S=1-v;for(let x=0;x!==o;++x)s[x]=a[c+x]*S+a[l+x]*v;return s}let h=o*2,m=e-1;for(let v=0;v!==o;++v){let S=a[c+v],x=a[l+v],d=m*h+v*2,w=u[d],P=u[d+1],E=e*h+v*2,C=f[E],T=f[E+1],g=ov(i,t,w,C,r);s[v]=Em(g,S,P,T,x)}return s}};function Em(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function av(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function ov(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=Em(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=av(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var hi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_a(t,this.TimeBufferType),this.values=_a(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_a(e.times,Array),values:_a(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),nc(e.settings)&&(i.settings={inTangents:_a(e.settings.inTangents,Array),outTangents:_a(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case gc:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break;case rf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return ac;case this.InterpolantFactoryMethodBezier:return rf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;nc(this.settings)&&(Fp(this.settings.inTangents,e),Fp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;nc(this.settings)&&(Op(this.settings.inTangents,e),Op(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Nx(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ac,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,h=u-i,m=u+i;for(let v=0;v!==i;++v){let S=t[u+v];if(S!==t[h+v]||S!==t[m+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,h=a*i;for(let m=0;m!==i;++m)t[h+m]=t[u+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,nc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Fp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Op(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=gc;var ns=class extends hi{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=fo;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends hi{constructor(e,t,i,r){super(e,t,i,r)}};Rc.prototype.ValueTypeName="color";var Cc=class extends hi{constructor(e,t,i,r){super(e,t,i,r)}};Cc.prototype.ValueTypeName="number";var Ic=class extends ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let f=c+o;c!==f;c+=4)Vt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Eo=class extends hi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends hi{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=fo;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends hi{constructor(e,t,i,r){super(e,t,i,r)}};Pc.prototype.ValueTypeName="vector";var Lc=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let m=c[u],v=c[u+1];if(m.global&&(m.lastIndex=0),m.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rm=new Lc,Dc=class{constructor(e){this.manager=e!==void 0?e:Rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ic=new z,rc=new Vt,Qi=new z,Ro=class extends ir{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ic,rc,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,rc,Qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ic,rc,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,rc,Qi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Kr=new z,kp=new pt,Bp=new pt,Hn=class extends Ro{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xc*2*Math.atan(Math.tan(Nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kr.x,Kr.y).multiplyScalar(-e/Kr.z),Kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kr.x,Kr.y).multiplyScalar(-e/Kr.z)}getViewSize(e,t){return this.getViewBounds(e,kp,Bp),t.subVectors(Bp,kp)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nu*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Nc=class extends Ro{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ya=-90,ba=1,La=class extends ir{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Hn(ya,ba,e,t);r.layers=this.layers,this.add(r);let s=new Hn(ya,ba,e,t);s.layers=this.layers,this.add(s);let a=new Hn(ya,ba,e,t);a.layers=this.layers,this.add(a);let o=new Hn(ya,ba,e,t);o.layers=this.layers,this.add(o);let l=new Hn(ya,ba,e,t);l.layers=this.layers,this.add(l);let c=new Hn(ya,ba,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Uc=class extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zf="\\[\\]\\.:\\/",lv=new RegExp("["+zf+"]","g"),Vf="[^"+zf+"]",cv="[^"+zf.replace("\\.","")+"]",hv=/((?:WC+[\/:])*)/.source.replace("WC",Vf),uv=/(WCOD+)?/.source.replace("WCOD",cv),fv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vf),dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vf),pv=new RegExp("^"+hv+uv+fv+dv+"$"),mv=["material","materials","bones","map"],sc=["__proto__","constructor","prototype"],lf=class{constructor(e,t,i){let r=i||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lv,"")}static parseTrackName(e){let t=pv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);mv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(sc.includes(i)||sc.includes(t.objectIndex)||sc.includes(r)||sc.includes(s)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=lf;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dM=new Float32Array(1);var zp=new Lt,Co=class{constructor(e,t,i=0,r=1/0){this.ray=new So(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zp),this}intersectObject(e,t=!0,i=[]){return cf(e,this,i,t),i.sort(Vp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)cf(e[r],this,i,t);return i.sort(Vp),i}};function Vp(n,e){return n.distance-e.distance}function cf(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)cf(s[a],e,t,!0)}}var Yf=class Yf{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Yf.prototype.isMatrix2=!0;var hf=Yf;function Gf(n,e,t,i){let r=gv(i);switch(t){case If:return n*e;case Lf:return n*e/r.components*r.byteLength;case Vc:return n*e/r.components*r.byteLength;case as:return n*e*2/r.components*r.byteLength;case Gc:return n*e*2/r.components*r.byteLength;case Pf:return n*e*3/r.components*r.byteLength;case fi:return n*e*4/r.components*r.byteLength;case Hc:return n*e*4/r.components*r.byteLength;case No:case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qc:case Yc:return Math.max(n,16)*Math.max(e,8)/4;case Wc:case Xc:return Math.max(n,8)*Math.max(e,8)/2;case Zc:case Jc:case Kc:case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $c:case ko:case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ih:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ch:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ph:case mh:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xh:case vh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bo:case _h:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gv(n){switch(n){case ui:case Af:return{byteLength:1,components:1};case Ua:case Ef:case zi:return{byteLength:2,components:1};case Bc:case zc:return{byteLength:2,components:4};case Bi:case kc:case wi:return{byteLength:4,components:1};case Rf:case Cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $m(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function vv(n){let e=new WeakMap;function t(l,c){let f=l.array,u=l.usage,h=f.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,f,u),l.onUploadCallback();let v;if(f instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)v=n.HALF_FLOAT;else if(f instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=n.SHORT;else if(f instanceof Uint32Array)v=n.UNSIGNED_INT;else if(f instanceof Int32Array)v=n.INT;else if(f instanceof Int8Array)v=n.BYTE;else if(f instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,f){let u=c.array,h=c.updateRanges;if(n.bindBuffer(f,l),h.length===0)n.bufferSubData(f,0,u);else{h.sort(r);let m=0;for(let v=1;v<h.length;v++){let S=h[m],x=h[v];x.start<=S.start+S.count+1?S.count=Math.max(S.count,x.start+x.count-S.start):(++m,h[m]=x)}h.length=m+1;for(let v=0,S=h.length;v<S;v++){let x=h[v];n.bufferSubData(f,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:s,remove:a,update:o}}var _v=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,bv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Av=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ev=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Lv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Dv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Gv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Hv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$v=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Kv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,jv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,t_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,a_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,h_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,u_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,g_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,x_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,v_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,__=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,b_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,R_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,U_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,O_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,G_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,n1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,i1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,r1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,a1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,l1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,f1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,d1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,x1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,T1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,A1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,E1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,P1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,L1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,D1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,O1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,B1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,z1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,H1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Y1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Z1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,K1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:_v,alphahash_pars_fragment:yv,alphamap_fragment:bv,alphamap_pars_fragment:Sv,alphatest_fragment:wv,alphatest_pars_fragment:Mv,aomap_fragment:Tv,aomap_pars_fragment:Av,batching_pars_vertex:Ev,batching_vertex:Rv,begin_vertex:Cv,beginnormal_vertex:Iv,bsdfs:Pv,iridescence_fragment:Lv,bumpmap_pars_fragment:Dv,clipping_planes_fragment:Nv,clipping_planes_pars_fragment:Uv,clipping_planes_pars_vertex:Fv,clipping_planes_vertex:Ov,color_fragment:kv,color_pars_fragment:Bv,color_pars_vertex:zv,color_vertex:Vv,common:Gv,defaultnormal_vertex:Hv,displacementmap_pars_vertex:Wv,displacementmap_vertex:qv,emissivemap_fragment:Xv,emissivemap_pars_fragment:Yv,colorspace_fragment:Zv,colorspace_pars_fragment:Jv,envmap_fragment:$v,envmap_common_pars_fragment:Kv,envmap_pars_fragment:Qv,envmap_pars_vertex:jv,envmap_physical_pars_fragment:h_,envmap_vertex:e_,fog_vertex:t_,fog_pars_vertex:n_,fog_fragment:i_,fog_pars_fragment:r_,gradientmap_pars_fragment:s_,lightmap_pars_fragment:a_,lights_lambert_fragment:o_,lights_lambert_pars_fragment:l_,lights_pars_begin:c_,lights_toon_fragment:u_,lights_toon_pars_fragment:f_,lights_phong_fragment:d_,lights_phong_pars_fragment:p_,lights_physical_fragment:m_,lights_physical_pars_fragment:g_,lights_fragment_begin:x_,lights_fragment_maps:v_,lights_fragment_end:__,lightprobes_pars_fragment:y_,logdepthbuf_fragment:b_,logdepthbuf_pars_fragment:S_,logdepthbuf_pars_vertex:w_,logdepthbuf_vertex:M_,map_fragment:T_,map_pars_fragment:A_,map_particle_fragment:E_,map_particle_pars_fragment:R_,metalnessmap_fragment:C_,metalnessmap_pars_fragment:I_,morphinstance_vertex:P_,morphcolor_vertex:L_,morphnormal_vertex:D_,morphtarget_pars_vertex:N_,morphtarget_vertex:U_,normal_fragment_begin:F_,normal_fragment_maps:O_,normal_pars_fragment:k_,normal_pars_vertex:B_,normal_vertex:z_,normalmap_pars_fragment:V_,clearcoat_normal_fragment_begin:G_,clearcoat_normal_fragment_maps:H_,clearcoat_pars_fragment:W_,iridescence_pars_fragment:q_,opaque_fragment:X_,packing:Y_,premultiplied_alpha_fragment:Z_,project_vertex:J_,dithering_fragment:$_,dithering_pars_fragment:K_,roughnessmap_fragment:Q_,roughnessmap_pars_fragment:j_,shadowmap_pars_fragment:e1,shadowmap_pars_vertex:t1,shadowmap_vertex:n1,shadowmask_pars_fragment:i1,skinbase_vertex:r1,skinning_pars_vertex:s1,skinning_vertex:a1,skinnormal_vertex:o1,specularmap_fragment:l1,specularmap_pars_fragment:c1,tonemapping_fragment:h1,tonemapping_pars_fragment:u1,transmission_fragment:f1,transmission_pars_fragment:d1,uv_pars_fragment:p1,uv_pars_vertex:m1,uv_vertex:g1,worldpos_vertex:x1,background_vert:v1,background_frag:_1,backgroundCube_vert:y1,backgroundCube_frag:b1,cube_vert:S1,cube_frag:w1,depth_vert:M1,depth_frag:T1,distance_vert:A1,distance_frag:E1,equirect_vert:R1,equirect_frag:C1,linedashed_vert:I1,linedashed_frag:P1,meshbasic_vert:L1,meshbasic_frag:D1,meshlambert_vert:N1,meshlambert_frag:U1,meshmatcap_vert:F1,meshmatcap_frag:O1,meshnormal_vert:k1,meshnormal_frag:B1,meshphong_vert:z1,meshphong_frag:V1,meshphysical_vert:G1,meshphysical_frag:H1,meshtoon_vert:W1,meshtoon_frag:q1,points_vert:X1,points_frag:Y1,shadow_vert:Z1,shadow_frag:J1,sprite_vert:$1,sprite_frag:K1},Ho=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new wo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Pa(5,5,5),s=new sr({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:Ds});s.uniforms.tEquirect.value=t;let a=new ft(r,s),o=t.minFilter;return t.minFilter===or&&(t.minFilter=Tn),new La(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},wh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new La(1,10,null),this._boxMesh=new ft(new Pa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Pr||e.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Im(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Im(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mh(n,e,t){return new Ho(n,{minFilter:or,generateMipmaps:e,type:zi,colorSpace:Cs,depthBuffer:t})}function Oa(n,e,t){return new sr({name:n,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Wn,blending:Ds,depthTest:!1,depthWrite:!1})}function Cm(n){return Oa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Im(n){return Oa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Q1=256,Pm=256,j1=512,$f=class{constructor(e){this._cubeMapGenerator=new wh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(yh(6/s),16),Q1),o=Math.min(2*a,Pm),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Mh(a,!1,!1),i.texture.minFilter=Tn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ey());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Pr||e.mapping===ss?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(yh(r),Pm),j1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ey(){return Oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Te={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},hr={basic:{uniforms:kn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:kn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:kn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:kn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:kn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new bt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:kn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:kn([Te.points,Te.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:kn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:kn([Te.common,Te.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:kn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:kn([Te.sprite,Te.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:kn([Te.common,Te.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:kn([Te.lights,Te.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};hr.physical={uniforms:kn([hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var bh={r:0,b:0,g:0},ty=new Lt,Km=new tt;Km.set(-1,0,0,0,1,0,0,0,1);function ny(n,e,t,i,r,s){let a=new bt(0),o=r===!0?0:1,l,c,f=null,u=0,h=null,m=new WeakMap,v=null;function S(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let g=T.mapping;(g===Pr||g===ss||g===Lo||g===Do)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=x(C):T=e.get(T)}return T}function x(C){let T=C.background,g=m.get(C);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(C,g));let M=C.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==M){let O=T.image;if(!(O&&(T.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;v===null&&(v=new $f(n)),g.renderTarget=v.fromTexture(T,M,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function d(C){let T=!1,g=S(C);g===null?P(a,o):g&&g.isColor&&(P(g,1),T=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(C,T){let g=S(T);g&&g.isCubeTexture?(c===void 0&&(c=new ft(new Pa(1,1,1),new sr({name:"BackgroundCubeMaterial",uniforms:Fs(hr.backgroundCube.uniforms),vertexShader:hr.backgroundCube.vertexShader,fragmentShader:hr.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,O,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ty.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Km),c.material.toneMapped=ut.getTransfer(g.colorSpace)!==It,(f!==g||u!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=g,u=g.version,h=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ft(new Ao(2,2),new sr({name:"BackgroundMaterial",uniforms:Fs(hr.background.uniforms),vertexShader:hr.background.vertexShader,fragmentShader:hr.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ut.getTransfer(g.colorSpace)!==It,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||u!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=g,u=g.version,h=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function P(C,T){C.getRGB(bh,Bf(n)),t.buffers.color.setClear(bh.r,bh.g,bh.b,T,s)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(C,T=1){a.set(C),o=T,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,P(a,o)},render:d,addToRenderList:w,dispose:E}}function iy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,a=!1;function o(F,Y,k,W,J){let ee=!1,q=u(F,W,k,Y);s!==q&&(s=q,c(s.object)),ee=m(F,W,k,J),ee&&v(F,W,k,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,E(F,Y,k,W),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function f(F){return n.deleteVertexArray(F)}function u(F,Y,k,W){let J=W.wireframe===!0,ee=i[Y.id];ee===void 0&&(ee={},i[Y.id]=ee);let q=F.isInstancedMesh===!0?F.id:0,ie=ee[q];ie===void 0&&(ie={},ee[q]=ie);let Z=ie[k.id];Z===void 0&&(Z={},ie[k.id]=Z);let re=Z[J];return re===void 0&&(re=h(l()),Z[J]=re),re}function h(F){let Y=[],k=[],W=[];for(let J=0;J<t;J++)Y[J]=0,k[J]=0,W[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:k,attributeDivisors:W,object:F,attributes:{},index:null}}function m(F,Y,k,W){let J=s.attributes,ee=Y.attributes,q=0,ie=k.getAttributes();for(let Z in ie)if(ie[Z].location>=0){let Ae=J[Z],Le=ee[Z];if(Le===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(Le=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(Le=F.instanceColor)),Ae===void 0||Ae.attribute!==Le||Le&&Ae.data!==Le.data)return!0;q++}return s.attributesNum!==q||s.index!==W}function v(F,Y,k,W){let J={},ee=Y.attributes,q=0,ie=k.getAttributes();for(let Z in ie)if(ie[Z].location>=0){let Ae=ee[Z];Ae===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(Ae=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(Ae=F.instanceColor));let Le={};Le.attribute=Ae,Ae&&Ae.data&&(Le.data=Ae.data),J[Z]=Le,q++}s.attributes=J,s.attributesNum=q,s.index=W}function S(){let F=s.newAttributes;for(let Y=0,k=F.length;Y<k;Y++)F[Y]=0}function x(F){d(F,0)}function d(F,Y){let k=s.newAttributes,W=s.enabledAttributes,J=s.attributeDivisors;k[F]=1,W[F]===0&&(n.enableVertexAttribArray(F),W[F]=1),J[F]!==Y&&(n.vertexAttribDivisor(F,Y),J[F]=Y)}function w(){let F=s.newAttributes,Y=s.enabledAttributes;for(let k=0,W=Y.length;k<W;k++)Y[k]!==F[k]&&(n.disableVertexAttribArray(k),Y[k]=0)}function P(F,Y,k,W,J,ee,q){q===!0?n.vertexAttribIPointer(F,Y,k,J,ee):n.vertexAttribPointer(F,Y,k,W,J,ee)}function E(F,Y,k,W){S();let J=W.attributes,ee=k.getAttributes(),q=Y.defaultAttributeValues;for(let ie in ee){let Z=ee[ie];if(Z.location>=0){let re=J[ie];if(re===void 0&&(ie==="instanceMatrix"&&F.instanceMatrix&&(re=F.instanceMatrix),ie==="instanceColor"&&F.instanceColor&&(re=F.instanceColor)),re!==void 0){let Ae=re.normalized,Le=re.itemSize,rt=e.get(re);if(rt===void 0)continue;let j=rt.buffer,_e=rt.type,De=rt.bytesPerElement,He=_e===n.INT||_e===n.UNSIGNED_INT||re.gpuType===kc;if(re.isInterleavedBufferAttribute){let Se=re.data,et=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Qt=re.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let qe=0;qe<Z.locationSize;qe++)d(Z.location+qe,Se.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let qe=0;qe<Z.locationSize;qe++)x(Z.location+qe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let qe=0;qe<Z.locationSize;qe++)P(Z.location+qe,Le/Z.locationSize,_e,Ae,et*De,(Qt+Le/Z.locationSize*qe)*De,He)}else{if(re.isInstancedBufferAttribute){for(let Se=0;Se<Z.locationSize;Se++)d(Z.location+Se,re.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Se=0;Se<Z.locationSize;Se++)x(Z.location+Se);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Se=0;Se<Z.locationSize;Se++)P(Z.location+Se,Le/Z.locationSize,_e,Ae,Le*De,Le/Z.locationSize*Se*De,He)}}else if(q!==void 0){let Ae=q[ie];if(Ae!==void 0)switch(Ae.length){case 2:n.vertexAttrib2fv(Z.location,Ae);break;case 3:n.vertexAttrib3fv(Z.location,Ae);break;case 4:n.vertexAttrib4fv(Z.location,Ae);break;default:n.vertexAttrib1fv(Z.location,Ae)}}}}w()}function C(){O();for(let F in i){let Y=i[F];for(let k in Y){let W=Y[k];for(let J in W){let ee=W[J];for(let q in ee)f(ee[q].object),delete ee[q];delete W[J]}}delete i[F]}}function T(F){if(i[F.id]===void 0)return;let Y=i[F.id];for(let k in Y){let W=Y[k];for(let J in W){let ee=W[J];for(let q in ee)f(ee[q].object),delete ee[q];delete W[J]}}delete i[F.id]}function g(F){for(let Y in i){let k=i[Y];for(let W in k){let J=k[W];if(J[F.id]===void 0)continue;let ee=J[F.id];for(let q in ee)f(ee[q].object),delete ee[q];delete J[F.id]}}}function M(F){for(let Y in i){let k=i[Y],W=F.isInstancedMesh===!0?F.id:0,J=k[W];if(J!==void 0){for(let ee in J){let q=J[ee];for(let ie in q)f(q[ie].object),delete q[ie];delete J[ee]}delete k[W],Object.keys(k).length===0&&delete i[Y]}}}function O(){D(),a=!0,s!==r&&(s=r,c(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:O,resetDefaultState:D,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:x,disableUnusedAttributes:w}}function ry(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let m=0;m<f;m++)h+=c[m];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function sy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(g){return!(g!==fi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ui&&g!==wi&&!M&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(Qe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:w,maxVaryings:P,maxFragmentUniforms:E,maxSamples:C,samples:T}}function ay(n){let e=this,t=null,i=0,r=!1,s=!1,a=new ki,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let m=u.length!==0||h||i!==0||r;return r=h,i=u.length,m},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,m){let v=u.clippingPlanes,S=u.clipIntersection,x=u.clipShadows,d=n.get(u);if(!r||v===null||v.length===0||s&&!x)s?f(null):c();else{let w=s?0:i,P=w*4,E=d.clippingState||null;l.value=E,E=f(v,h,P,m);for(let C=0;C!==P;++C)E[C]=t[C];d.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,h,m,v){let S=u!==null?u.length:0,x=null;if(S!==0){if(x=l.value,v!==!0||x===null){let d=m+S*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(x===null||x.length<d)&&(x=new Float32Array(d));for(let P=0,E=m;P!==S;++P,E+=4)a.copy(u[P]).applyMatrix4(w,o),a.normal.toArray(x,E),x[E+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,x}}var Lm=256,oy=3,ly=20,Qm=256,jm=16,cy=3,hy=new z,uy=new bt,Th=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=hy}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(uy));let x=new La(i,r,f);return x.position.copy(o),x.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=v,e.background=S,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lm,yh(e))}_fromTexture(e,t){e.mapping===Pr||e.mapping===ss?this._setSize(e.image.length===0?Lm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Mh(e,!1,!1),i=Math.log2(e)-oy;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fy(),this._integrationMaterial=dy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/jm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-cy)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Qm*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=py());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function fy(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dy(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function py(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ly}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function my(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,m=!1){return h==null?null:m?a(h):s(h)}function s(h){if(h&&h.isTexture){let m=h.mapping;if(m===Lo||m===Do)if(e.has(h)){let v=e.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let S=new Ho(v.height);return S.fromEquirectangularTexture(n,h),e.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,v=m===Lo||m===Do,S=m===Pr||m===ss;if(v||S){let x=t.get(h),d=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new Th(n)),x=v?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{let w=h.image;return v&&w&&w.height>0||S&&w&&l(w)?(i===null&&(i=new Th(n)),x=v?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",f),x.texture):null}}}return h}function o(h,m){return m===Lo?h.mapping=Pr:m===Do&&(h.mapping=ss),h}function l(h){let m=0,v=6;for(let S=0;S<v;S++)h[S]!==void 0&&m++;return m===v}function c(h){let m=h.target;m.removeEventListener("dispose",c);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function f(h){let m=h.target;m.removeEventListener("dispose",f);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function gy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&er("WebGLRenderer: "+i+" extension not supported."),r}}}function xy(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let x in v.attributes)e.remove(v.attributes[x]);v.removeEventListener("dispose",o),delete r[v.id],a.unregister(v);let S=s.get(v);S&&(e.remove(S),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function f(v){let S=v.attributes;for(let x in S)e.update(S[x],n.ARRAY_BUFFER)}function u(v){let S=v.index,x=v.attributes.position,d=0;if(x===void 0)return;let w=S!==null?S.count:x.count-1,P=x.count>=65535?bo:yo,E=new P(Math.ceil(w/3)*6,1),C=E.array;if(S!==null){let g=S.array;d=S.version;for(let M=0,O=0;M<w;M+=3){let D=g[M+0],F=g[M+1],Y=g[M+2];C[O++]=D,C[O++]=F,C[O++]=F,C[O++]=Y,C[O++]=Y,C[O++]=D}}else{d=x.version;for(let g=0,M=0;g<w;g+=3){let O=g+0,D=g+1,F=g+2;C[M++]=O,C[M++]=D,C[M++]=D,C[M++]=F,C[M++]=F,C[M++]=O}}E.version=d;let T=s.get(v);T&&e.remove(T),s.set(v,E)}function h(v){let S=s.get(v);if(S){let x=v.index;x!==null&&S.version<x.version&&u(v)}else u(v);return s.get(v)}function m(){for(let v in r){let S=r[v].deref();S!==void 0&&l(S)}}return{get:c,update:f,getWireframeAttribute:h,dispose:m}}function vy(n,e,t){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,h){n.drawElements(i,h,s,u*a),t.update(h,i,1)}function c(u,h,m){m!==0&&(n.drawElementsInstanced(i,h,s,u*a,m),t.update(h,i,m))}function f(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,u,0,m);let S=0;for(let x=0;x<m;x++)S+=h[x];t.update(S,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function _y(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function yy(n,e,t){let i=new WeakMap,r=new Gt;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==u){let O=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",O)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],P=0;m===!0&&(P=1),v===!0&&(P=2),S===!0&&(P=3);let E=o.attributes.position.count*P,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let T=new Float32Array(E*C*4*u),g=new xo(T,E,C,u);g.type=wi,g.needsUpdate=!0;let M=P*4;for(let D=0;D<u;D++){let F=x[D],Y=d[D],k=w[D],W=E*C*4*D;for(let J=0;J<F.count;J++){let ee=J*M;m===!0&&(r.fromBufferAttribute(F,J),T[W+ee+0]=r.x,T[W+ee+1]=r.y,T[W+ee+2]=r.z,T[W+ee+3]=0),v===!0&&(r.fromBufferAttribute(Y,J),T[W+ee+4]=r.x,T[W+ee+5]=r.y,T[W+ee+6]=r.z,T[W+ee+7]=0),S===!0&&(r.fromBufferAttribute(k,J),T[W+ee+8]=r.x,T[W+ee+9]=r.y,T[W+ee+10]=r.z,T[W+ee+11]=k.itemSize===4?r.w:1)}}h={count:u,texture:g,size:new pt(E,C)},i.set(o,h),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function by(n,e,t,i,r){let s=new WeakMap;function a(c){let f=r.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==f&&(e.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==f&&(m.update(),s.set(m,f))}return h}function o(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var Sy={[xf]:"LINEAR_TONE_MAPPING",[vf]:"REINHARD_TONE_MAPPING",[_f]:"CINEON_TONE_MAPPING",[yf]:"ACES_FILMIC_TONE_MAPPING",[Sf]:"AGX_TONE_MAPPING",[wf]:"NEUTRAL_TONE_MAPPING",[bf]:"CUSTOM_TONE_MAPPING"};function wy(n,e,t,i,r,s){let a=new ci(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new rr;f.setAttribute("position",new Si([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Si([0,2,0,0,2,0],2));let u=new Ir({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ft(f,u),m=new Nc(-1,1,1,-1,0,1),v=null,S=null,x=!1,d,w=null,P=[],E=!1,C=performance.now();this.setSize=function(T,g){a.setSize(T,g),o!==null&&o.setSize(T,g),l!==null&&l.setSize(T,g);for(let M=0;M<P.length;M++){let O=P[M];O.setSize&&O.setSize(T,g)}},this.setEffects=function(T){P=T,E=P.length>0&&P[0].isRenderPass===!0;let g=a.width,M=a.height;P.length>0&&o===null&&(o=new ci(g,M,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new ci(g,M,{type:zi,depthBuffer:!1,stencilBuffer:!1}));let O=r===!0&&P.some(D=>D.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new Cr(g,M),s===!0&&(c.format=lr,c.type=Us)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let D=0;D<P.length;D++){let F=P[D];F.setSize&&F.setSize(g,M),O&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(T,g){if(x||T.toneMapping===ar&&P.length===0)return!1;if(w=g,g!==null){let M=g.width,O=g.height;(a.width!==M||a.height!==O)&&this.setSize(M,O)}return E===!1&&T.setRenderTarget(a),d=T.toneMapping,T.toneMapping=ar,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=d,x=!0;let g=performance.now(),M=(g-C)/1e3;C=g;let O=a,D=o;for(let F=0;F<P.length;F++){let Y=P[F];Y.enabled!==!1&&(Y.render(T,D,O,M),Y.needsSwap!==!1&&(O=D,D=D===o?l:o))}if(v!==T.outputColorSpace||S!==T.toneMapping){v=T.outputColorSpace,S=T.toneMapping,u.defines={},ut.getTransfer(v)===It&&(u.defines.SRGB_TRANSFER="");let F=Sy[S];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=O.texture,T.setRenderTarget(w),T.render(h,m),w=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}var e0=new An,t0=new Cr(1,1),n0=new Mo(1),i0=new xo,r0=new yc,s0=new wo,Dm=[],Nm=[],Um=new Float32Array(16),Fm=new Float32Array(9),Om=new Float32Array(4);function ka(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Dm[r];if(s===void 0&&(s=new Float32Array(r),Dm[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Eh(n,e){let t=Nm[e];t===void 0&&(t=new Int32Array(e),Nm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function My(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2fv(this.addr,e),dn(t,e)}}function Ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;n.uniform3fv(this.addr,e),dn(t,e)}}function Ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4fv(this.addr,e),dn(t,e)}}function Ry(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;Om.set(i),n.uniformMatrix2fv(this.addr,!1,Om),dn(t,i)}}function Cy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;Fm.set(i),n.uniformMatrix3fv(this.addr,!1,Fm),dn(t,i)}}function Iy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;Um.set(i),n.uniformMatrix4fv(this.addr,!1,Um),dn(t,i)}}function Py(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2iv(this.addr,e),dn(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3iv(this.addr,e),dn(t,e)}}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4iv(this.addr,e),dn(t,e)}}function Uy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2uiv(this.addr,e),dn(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3uiv(this.addr,e),dn(t,e)}}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4uiv(this.addr,e),dn(t,e)}}function Rh(n){return n.version===0&&(n.compareFunction=Ff,n.needsUpdate=!0),n}function By(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Rh(t0):s=e0,t.setTexture2D(e||s,r)}function zy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||r0,r)}function Vy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Rh(n0):s=s0,t.setTextureCube(e||s,r)}function Gy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||i0,r)}function Hy(n){switch(n){case 5126:return My;case 35664:return Ty;case 35665:return Ay;case 35666:return Ey;case 35674:return Ry;case 35675:return Cy;case 35676:return Iy;case 5124:case 35670:return Py;case 35667:case 35671:return Ly;case 35668:case 35672:return Dy;case 35669:case 35673:return Ny;case 5125:return Uy;case 36294:return Fy;case 36295:return Oy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}function Wy(n,e){n.uniform1fv(this.addr,e)}function qy(n,e){let t=ka(e,this.size,2);n.uniform2fv(this.addr,t)}function Xy(n,e){let t=ka(e,this.size,3);n.uniform3fv(this.addr,t)}function Yy(n,e){let t=ka(e,this.size,4);n.uniform4fv(this.addr,t)}function Zy(n,e){let t=ka(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jy(n,e){let t=ka(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $y(n,e){let t=ka(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ky(n,e){n.uniform1iv(this.addr,e)}function Qy(n,e){n.uniform2iv(this.addr,e)}function jy(n,e){n.uniform3iv(this.addr,e)}function eb(n,e){n.uniform4iv(this.addr,e)}function tb(n,e){n.uniform1uiv(this.addr,e)}function nb(n,e){n.uniform2uiv(this.addr,e)}function ib(n,e){n.uniform3uiv(this.addr,e)}function rb(n,e){n.uniform4uiv(this.addr,e)}function sb(n,e,t){let i=this.cache,r=e.length,s=Eh(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Rh(t0):a=e0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function ab(n,e,t){let i=this.cache,r=e.length,s=Eh(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||r0,s[a])}function ob(n,e,t){let i=this.cache,r=e.length,s=Eh(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Rh(n0):a=s0;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function lb(n,e,t){let i=this.cache,r=e.length,s=Eh(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||i0,s[a])}function cb(n){switch(n){case 5126:return Wy;case 35664:return qy;case 35665:return Xy;case 35666:return Yy;case 35674:return Zy;case 35675:return Jy;case 35676:return $y;case 5124:case 35670:return Ky;case 35667:case 35671:return Qy;case 35668:case 35672:return jy;case 35669:case 35673:return eb;case 5125:return tb;case 36294:return nb;case 36295:return ib;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return lb}}var Kf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Hy(t.type)}},Qf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cb(t.type)}},jf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Zf=/(\w+)(\])?(\[|\.)?/g;function km(n,e){n.seq.push(e),n.map[e.id]=e}function hb(n,e,t){let i=n.name,r=i.length;for(Zf.lastIndex=0;;){let s=Zf.exec(i),a=Zf.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){km(t,c===void 0?new Kf(o,n,e):new Qf(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new jf(o),km(t,u)),t=u}}}var Fa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);hb(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Bm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ub=37297,fb=0;function db(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var zm=new tt;function pb(n){ut._getMatrix(zm,ut.workingColorSpace,n);let e=`mat3( ${zm.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case po:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+db(n.getShaderSource(e),o)}else return s}function mb(n,e){let t=pb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gb={[xf]:"Linear",[vf]:"Reinhard",[_f]:"Cineon",[yf]:"ACESFilmic",[Sf]:"AgX",[wf]:"Neutral",[bf]:"Custom"};function xb(n,e){let t=gb[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sh=new z;function vb(){ut.getLuminanceCoefficients(Sh);let n=Sh.x.toFixed(4),e=Sh.y.toFixed(4),t=Sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _b(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function yb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Go(n){return n!==""}function Gm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ed(n){return n.replace(Sb,wb)}function wb(n,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ed(t)}var Mb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wm(n){return n.replace(Mb,Tb)}function Tb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function qm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ab={[Io]:"SHADOWMAP_TYPE_PCF",[Da]:"SHADOWMAP_TYPE_VSM"};function Eb(n){return Ab[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rb={[ss]:"ENVMAP_MODE_REFRACTION"};function Cb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Rb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ib={[gf]:"ENVMAP_BLENDING_MULTIPLY",[cm]:"ENVMAP_BLENDING_MIX",[hm]:"ENVMAP_BLENDING_ADD"};function Pb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ib[n.combine]||"ENVMAP_BLENDING_NONE"}function Lb(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Eb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Cb(t),u=Pb(t),h=_b(t),m=yb(s),v=r.createProgram(),S,x,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Go).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Go).join(`
`),x.length>0&&(x+=`
`)):(S=[qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),x=[qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ar?"#define TONE_MAPPING":"",t.toneMapping!==ar?ct.tonemapping_pars_fragment:"",t.toneMapping!==ar?xb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,mb("linearToOutputTexel",t.outputColorSpace),vb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Go).join(`
`)),a=ed(a),a=Gm(a,t),a=Hm(a,t),o=ed(o),o=Gm(o,t),o=Hm(o,t),a=Wm(a),o=Wm(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",t.glslVersion===os?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===os?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let w=d+S+a,P=d+x+o,E=Bm(r,r.VERTEX_SHADER,w),C=Bm(r,r.FRAGMENT_SHADER,P);r.attachShader(v,E),r.attachShader(v,C),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(D){if(n.debug.checkShaderErrors){let F=r.getProgramInfoLog(v)||"",Y=r.getShaderInfoLog(E)||"",k=r.getShaderInfoLog(C)||"",W=F.trim(),J=Y.trim(),ee=k.trim(),q=!0,ie=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,E,C);else{let Z=Vm(r,E,"vertex"),re=Vm(r,C,"fragment");Ye("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+Z+`
`+re)}else W!==""?Qe("WebGLProgram: Program Info Log:",W):(J===""||ee==="")&&(ie=!1);ie&&(D.diagnostics={runnable:q,programLog:W,vertexShader:{log:J,prefix:S},fragmentShader:{log:ee,prefix:x}})}r.deleteShader(E),r.deleteShader(C),g=new Fa(r,v),M=bb(r,v)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(v,ub)),O},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=C,this}var Db=0,td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new nd(e),t.set(e,i)),i}},nd=class{constructor(e){this.id=Db++,this.code=e,this.usedTimes=0}};function Nb(n){return n===as||n===ko||n===Bo}function Ub(n,e,t,i,r,s){let a=new Ea,o=new td,l=new Set,c=[],f=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,M,O,D,F,Y){let k=D.fog,W=F.geometry,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?D.environment:null,ee=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,q=e.get(g.envMap||J,ee),ie=h[g.type],Z=i.precision;g.precision!==null&&(Z=i.getMaxPrecision(g.precision),Z!==g.precision&&Qe("WebGLProgram.getParameters:",g.precision,"not supported, using",Z,"instead."));let re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ae=re!==void 0?re.length:0,Le=0;W.morphAttributes.position!==void 0&&(Le=1),W.morphAttributes.normal!==void 0&&(Le=2),W.morphAttributes.color!==void 0&&(Le=3);let rt,j,_e,De;if(ie){let Me=hr[ie];rt=Me.vertexShader,j=Me.fragmentShader}else{rt=g.vertexShader,j=g.fragmentShader;let Me=o.getVertexShaderStage(g),lt=o.getFragmentShaderStage(g);o.update(g,Me,lt),_e=Me.id,De=lt.id}let He=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),et=F.isInstancedMesh===!0,Qt=F.isBatchedMesh===!0,qe=!!g.map,St=!!g.matcap,Ut=!!q,mt=Ut&&q.isPMREMTexture===!0,wn=!!g.aoMap,jt=!!g.lightMap,gi=!!g.bumpMap&&g.wireframe===!1,Xt=!!g.normalMap,Pi=!!g.displacementMap,Mn=!!g.emissiveMap,si=!!g.metalnessMap,xi=!!g.roughnessMap,vi=g.anisotropy>0,U=g.clearcoat>0,_i=g.diffuseRoughness>0,Yt=g.dispersion>0,Zt=g.retroreflectivity>0,pe=g.iridescence>0,hn=g.sheen>0,Je=g.transmission>0,nt=vi&&!!g.anisotropyMap,A=U&&!!g.clearcoatMap,y=U&&!!g.clearcoatNormalMap,V=U&&!!g.clearcoatRoughnessMap,se=_i&&!!g.diffuseRoughnessMap,ne=pe&&!!g.iridescenceMap,ue=pe&&!!g.iridescenceThicknessMap,me=hn&&!!g.sheenColorMap,K=hn&&!!g.sheenRoughnessMap,Q=!!g.specularMap,de=!!g.specularColorMap,Ne=!!g.specularIntensityMap,L=Je&&!!g.transmissionMap,$=Je&&!!g.thicknessMap,ae=!!g.gradientMap,le=!!g.alphaMap,ye=g.alphaTest>0,we=!!g.alphaHash,$e=!!g.extensions,oe=ar;g.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(oe=n.toneMapping);let ot=mt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ve={shaderID:ie,shaderType:g.type,shaderName:g.name,vertexShader:rt,fragmentShader:j,defines:g.defines,customVertexShaderID:_e,customFragmentShaderID:De,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Z,batching:Qt,batchingColor:Qt&&F._colorsTexture!==null,instancing:et,instancingColor:et&&F.instanceColor!==null,instancingMorph:et&&F.morphTexture!==null,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:qe,matcap:St,envMap:Ut,envMapMode:Ut&&q.mapping,envMapPMREM:mt,envMapMaxLod:mt?ot.length-1:null,envMapSize:mt?ot[0].width:null,aoMap:wn,lightMap:jt,bumpMap:gi,normalMap:Xt,displacementMap:Pi,emissiveMap:Mn,normalMapObjectSpace:Xt&&g.normalMapType===dm,normalMapTangentSpace:Xt&&g.normalMapType===Df,packedNormalMap:Xt&&g.normalMapType===Df&&Nb(g.normalMap.format),metalnessMap:si,roughnessMap:xi,anisotropy:vi,anisotropyMap:nt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:V,diffuseRoughness:_i,diffuseRoughnessMap:se,dispersion:Yt,retroreflection:Zt,iridescence:pe,iridescenceMap:ne,iridescenceThicknessMap:ue,sheen:hn,sheenColorMap:me,sheenRoughnessMap:K,specularMap:Q,specularColorMap:de,specularIntensityMap:Ne,transmission:Je,transmissionMap:L,thicknessMap:$,gradientMap:ae,opaque:g.transparent===!1&&g.blending===Na&&g.alphaToCoverage===!1,alphaMap:le,alphaTest:ye,alphaHash:we,combine:g.combine,mapUv:qe&&m(g.map.channel),aoMapUv:wn&&m(g.aoMap.channel),lightMapUv:jt&&m(g.lightMap.channel),bumpMapUv:gi&&m(g.bumpMap.channel),normalMapUv:Xt&&m(g.normalMap.channel),displacementMapUv:Pi&&m(g.displacementMap.channel),emissiveMapUv:Mn&&m(g.emissiveMap.channel),metalnessMapUv:si&&m(g.metalnessMap.channel),roughnessMapUv:xi&&m(g.roughnessMap.channel),anisotropyMapUv:nt&&m(g.anisotropyMap.channel),clearcoatMapUv:A&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:me&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(g.sheenRoughnessMap.channel),specularMapUv:Q&&m(g.specularMap.channel),specularColorMapUv:de&&m(g.specularColorMap.channel),specularIntensityMapUv:Ne&&m(g.specularIntensityMap.channel),transmissionMapUv:L&&m(g.transmissionMap.channel),thicknessMapUv:$&&m(g.thicknessMap.channel),alphaMapUv:le&&m(g.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Xt||vi),vertexNormals:!!W.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(qe||le),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||W.attributes.normal===void 0&&Xt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Le,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:qe&&g.map.isVideoTexture===!0&&ut.getTransfer(g.map.colorSpace)===It,decodeVideoTextureEmissive:Mn&&g.emissiveMap.isVideoTexture===!0&&ut.getTransfer(g.emissiveMap.colorSpace)===It,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===qn,flipSided:g.side===Wn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:$e&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&g.extensions.multiDraw===!0||Qt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function S(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let O in g.defines)M.push(O),M.push(g.defines[O]);return g.isRawShaderMaterial===!1&&(x(M,g),d(M,g)),M.push(g.customProgramCacheKey),M.join()}function x(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function d(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function w(g){let M=h[g.type],O;if(M){let D=hr[M];O=Am.clone(D.uniforms)}else O=g.uniforms;return O}function P(g,M){let O=f.get(M);return O!==void 0?++O.usedTimes:(O=new Lb(n,M,g,r),c.push(O),f.set(M,O)),O}function E(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:w,acquireProgram:P,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:T}}function Fb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Ob(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Xm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ym(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,v,S,x,d){let w=n[e];return w===void 0?(w={id:h.id,object:h,geometry:m,material:v,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:x,group:d},n[e]=w):(w.id=h.id,w.object=h,w.geometry=m,w.material=v,w.materialVariant=a(h),w.groupOrder=S,w.renderOrder=h.renderOrder,w.z=x,w.group=d),e++,w}function l(h,m,v,S,x,d,w){w.reversedDepth===!0&&(x=-x);let P=o(h,m,v,S,x,d);v.transmission>0?i.push(P):v.transparent===!0?r.push(P):t.push(P)}function c(h,m,v,S,x,d){let w=o(h,m,v,S,x,d);v.transmission>0?i.unshift(w):v.transparent===!0?r.unshift(w):t.unshift(w)}function f(h,m){t.length>1&&t.sort(h||Ob),i.length>1&&i.sort(m||Xm),r.length>1&&r.sort(m||Xm)}function u(){for(let h=e,m=n.length;h<m;h++){let v=n[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:f}}function kb(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Ym,n.set(i,[a])):r>=s.length?(a=new Ym,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new bt};break;case"SpotLight":t={position:new z,direction:new z,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function zb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Vb=0;function Gb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Hb(n){let e=new Bb,t=zb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new z,s=new Lt,a=new Lt;function o(c){let f=0,u=0,h=0,m=0,v=0,S=0,x=0,d=0,w=0,P=0,E=0,C=0,T=0,g=0,M=0,O=0;c.sort(Gb);for(let F=0,Y=c.length;F<Y;F++){let k=c[F],W=k.color,J=k.intensity,ee=k.distance,q=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===as?q=k.shadow.map.texture:q=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)f+=W.r*J,u+=W.g*J,h+=W.b*J;else if(k.isSunLight){let ie=e.get(k);if(ie.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Z=k.shadow,re=t.get(k);re.shadowIntensity=Z.intensity,re.shadowBias=Z.bias,re.shadowNormalBias=Z.normalBias,re.shadowRadius=Z.radius,re.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[v]=re,i.sunShadowMap[v]=q;let Ae=Z.getViewportCount();for(let Le=0;Le<Ae;Le++)i.sunShadowMatrix[S+Le]=Z.getMatrix(Le),i.sunShadowCascade[S+Le]=Z._cascadeData[Le];S+=Ae,v++}i.sun[m]=ie,m++}else if(k.isDirectionalLight){let ie=e.get(k);if(ie.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Z=k.shadow,re=t.get(k);re.shadowIntensity=Z.intensity,re.shadowBias=Z.bias,re.shadowNormalBias=Z.normalBias,re.shadowRadius=Z.radius,re.shadowMapSize=Z.mapSize,i.directionalShadow[x]=re,i.directionalShadowMap[x]=q,i.directionalShadowMatrix[x]=k.shadow.matrix,C++}i.directional[x]=ie,x++}else if(k.isSpotLight){let ie=e.get(k);ie.position.setFromMatrixPosition(k.matrixWorld),ie.color.copy(W).multiplyScalar(J),ie.distance=ee,ie.coneCos=Math.cos(k.angle),ie.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ie.decay=k.decay,i.spot[w]=ie;let Z=k.shadow;if(k.map&&(i.spotLightMap[M]=k.map,M++,Z.updateMatrices(k),k.castShadow&&O++),i.spotLightMatrix[w]=Z.matrix,k.castShadow){let re=t.get(k);re.shadowIntensity=Z.intensity,re.shadowBias=Z.bias,re.shadowNormalBias=Z.normalBias,re.shadowRadius=Z.radius,re.shadowMapSize=Z.mapSize,i.spotShadow[w]=re,i.spotShadowMap[w]=q,g++}w++}else if(k.isRectAreaLight){let ie=e.get(k);ie.color.copy(W).multiplyScalar(J),ie.halfWidth.set(k.width*.5,0,0),ie.halfHeight.set(0,k.height*.5,0),i.rectArea[P]=ie,P++}else if(k.isPointLight){let ie=e.get(k);if(ie.color.copy(k.color).multiplyScalar(k.intensity),ie.distance=k.distance,ie.decay=k.decay,k.castShadow){let Z=k.shadow,re=t.get(k);re.shadowIntensity=Z.intensity,re.shadowBias=Z.bias,re.shadowNormalBias=Z.normalBias,re.shadowRadius=Z.radius,re.shadowMapSize=Z.mapSize,re.shadowCameraNear=Z.camera.near,re.shadowCameraFar=Z.camera.far,i.pointShadow[d]=re,i.pointShadowMap[d]=q,i.pointShadowMatrix[d]=k.shadow.matrix,T++}i.point[d]=ie,d++}else if(k.isHemisphereLight){let ie=e.get(k);ie.skyColor.copy(k.color).multiplyScalar(J),ie.groundColor.copy(k.groundColor).multiplyScalar(J),i.hemi[E]=ie,E++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;let D=i.hash;(D.sunLength!==m||D.directionalLength!==x||D.pointLength!==d||D.spotLength!==w||D.rectAreaLength!==P||D.hemiLength!==E||D.numSunShadows!==v||D.numDirectionalShadows!==C||D.numPointShadows!==T||D.numSpotShadows!==g||D.numSpotMaps!==M)&&(i.sun.length=m,i.directional.length=x,i.spot.length=w,i.rectArea.length=P,i.point.length=d,i.hemi.length=E,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-O,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=O,D.sunLength=m,D.directionalLength=x,D.pointLength=d,D.spotLength=w,D.rectAreaLength=P,D.hemiLength=E,D.numSunShadows=v,D.numDirectionalShadows=C,D.numPointShadows=T,D.numSpotShadows=g,D.numSpotMaps=M,i.version=Vb++)}function l(c,f){let u=0,h=0,m=0,v=0,S=0,x=0,d=f.matrixWorldInverse;for(let w=0,P=c.length;w<P;w++){let E=c[w];if(E.isSunLight){let C=i.sun[u];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(d),u++}else if(E.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(d),h++}else if(E.isSpotLight){let C=i.spot[v];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(d),C.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(d),v++}else if(E.isRectAreaLight){let C=i.rectArea[S];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(d),a.identity(),s.copy(E.matrixWorld),s.premultiply(d),a.extractRotation(s),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(E.isPointLight){let C=i.point[m];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(d),m++}else if(E.isHemisphereLight){let C=i.hemi[x];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(d),x++}}}return{setup:o,setupView:l,state:i}}function Zm(n){let e=new Hb(n),t=[],i=[],r=[];function s(u){f.camera=u,t.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),r.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wb(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Zm(n),e.set(r,[o])):s>=a.length?(o=new Zm(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var qb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Yb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Zb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Jm=new Lt,Vo=new z,Jf=new z;function Jb(n,e,t){let i=new Ls,r=new pt,s=new pt,a=new Gt,o=new Sc,l=new wc,c={},f=t.maxTextureSize,u={[rs]:Wn,[Wn]:rs,[qn]:qn},h=new sr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:qb,fragmentShader:Xb}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let v=new rr;v.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ft(v,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let d=this.type;this.render=function(T,g,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;this.type===Wp&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Io);let O=n.getRenderTarget(),D=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Ds),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let k=d!==this.type;k&&g.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(J=>J.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,J=T.length;W<J;W++){let ee=T[W],q=ee.shadow;if(q===void 0){Qe("WebGLShadowMap:",ee,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let ie=q.getFrameExtents();r.multiply(ie),s.copy(q.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ie.x),r.x=s.x*ie.x,q.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ie.y),r.y=s.y*ie.y,q.mapSize.y=s.y));let Z=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Z,q.map===null||k===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Da){if(ee.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ci(r.x,r.y,{format:as,type:zi,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),q.map.texture.name=ee.name+".shadowMap",q.map.depthTexture=new Cr(r.x,r.y,wi),q.map.depthTexture.name=ee.name+".shadowMapDepth",q.map.depthTexture.format=tr,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=$t,q.map.depthTexture.magFilter=$t}else ee.isPointLight?(q.map=new Ho(r.x),q.map.depthTexture=new Mo(r.x,Bi)):(q.map=new ci(r.x,r.y),q.map.depthTexture=new Cr(r.x,r.y,Bi)),q.map.depthTexture.name=ee.name+".shadowMap",q.map.depthTexture.format=tr,this.type===Io?(q.map.depthTexture.compareFunction=Z?Uf:Nf,q.map.depthTexture.minFilter=Tn,q.map.depthTexture.magFilter=Tn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=$t,q.map.depthTexture.magFilter=$t);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);let re=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();ee.isPointLight!==!0&&q.updateMatrices(ee,M);let Ae=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:M.layers;for(let Le=0;Le<re;Le++){let rt=q.getCamera(Le);if(ee.isPointLight){let j=q.camera,_e=q.matrix,De=ee.distance||j.far;De!==j.far&&(j.far=De,j.updateProjectionMatrix()),Vo.setFromMatrixPosition(ee.matrixWorld),j.position.copy(Vo),Jf.copy(j.position),Jf.add(Yb[Le]),j.up.copy(Zb[Le]),j.lookAt(Jf),j.updateMatrixWorld(),_e.makeTranslation(-Vo.x,-Vo.y,-Vo.z),Jm.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Jm,j.coordinateSystem,j.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,Le),n.clear();else{Le===0&&(n.setRenderTarget(q.map),n.clear());let j=q.getViewport(Le);a.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),Y.viewport(a)}i=q.getFrustum(Le),E(g,M,rt,ee,Ae,this.type)}q.isPointLightShadow!==!0&&this.type===Da&&w(q,M),q.needsUpdate=!1}d=this.type,x.needsUpdate=!1,n.setRenderTarget(O,D,F)};function w(T,g){let M=e.update(S);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new ci(r.x,r.y,{format:as,type:zi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(g,null,M,h,S,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(g,null,M,m,S,null)}function P(T,g,M,O){let D=null,F=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)D=F;else if(D=M.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let Y=D.uuid,k=g.uuid,W=c[Y];W===void 0&&(W={},c[Y]=W);let J=W[k];J===void 0&&(J=D.clone(),W[k]=J,g.addEventListener("dispose",C)),D=J}if(D.visible=g.visible,D.wireframe=g.wireframe,O===Da?D.side=g.shadowSide!==null?g.shadowSide:g.side:D.side=g.shadowSide!==null?g.shadowSide:u[g.side],D.alphaMap=g.alphaMap,D.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,D.map=g.map,D.clipShadows=g.clipShadows,D.clippingPlanes=g.clippingPlanes,D.clipIntersection=g.clipIntersection,D.displacementMap=g.displacementMap,D.displacementScale=g.displacementScale,D.displacementBias=g.displacementBias,D.wireframeLinewidth=g.wireframeLinewidth,D.linewidth=g.linewidth,M.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let Y=n.properties.get(D);Y.light=M}return D}function E(T,g,M,O,D,F){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===Da)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let W=e.update(T),J=T.material;if(Array.isArray(J)){let ee=W.groups;for(let q=0,ie=ee.length;q<ie;q++){let Z=ee[q],re=J[Z.materialIndex];if(re&&re.visible){let Ae=P(T,re,O,F);T.onBeforeShadow(n,T,g,M,W,Ae,Z),n.renderBufferDirect(M,null,W,Ae,T,Z),T.onAfterShadow(n,T,g,M,W,Ae,Z)}}}else if(J.visible){let ee=P(T,J,O,F);T.onBeforeShadow(n,T,g,M,W,ee,null),n.renderBufferDirect(M,null,W,ee,T,null),T.onAfterShadow(n,T,g,M,W,ee,null)}}let k=T.children;for(let W=0,J=k.length;W<J;W++)E(k[W],g,M,O,D,F)}function C(T){T.target.removeEventListener("dispose",C);for(let M in c){let O=c[M],D=T.target.uuid;D in O&&(O[D].dispose(),delete O[D])}}}function $b(n,e){function t(){let L=!1,$=new Gt,ae=null,le=new Gt(0,0,0,0);return{setMask:function(ye){ae!==ye&&!L&&(n.colorMask(ye,ye,ye,ye),ae=ye)},setLocked:function(ye){L=ye},setClear:function(ye,we,$e,oe,ot){ot===!0&&(ye*=oe,we*=oe,$e*=oe),$.set(ye,we,$e,oe),le.equals($)===!1&&(n.clearColor(ye,we,$e,oe),le.copy($))},reset:function(){L=!1,ae=null,le.set(-1,0,0,0)}}}function i(){let L=!1,$=!1,ae=null,le=null,ye=null;return{setReversed:function(we){if($!==we){let $e=e.get("EXT_clip_control");we?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),$=we;let oe=ye;ye=null,this.setClear(oe)}},getReversed:function(){return $},setTest:function(we){we?Se(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(we){ae!==we&&!L&&(n.depthMask(we),ae=we)},setFunc:function(we){if($&&(we=Mm[we]),le!==we){switch(we){case lc:n.depthFunc(n.NEVER);break;case cc:n.depthFunc(n.ALWAYS);break;case hc:n.depthFunc(n.LESS);break;case wa:n.depthFunc(n.LEQUAL);break;case uc:n.depthFunc(n.EQUAL);break;case fc:n.depthFunc(n.GEQUAL);break;case dc:n.depthFunc(n.GREATER);break;case pc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=we}},setLocked:function(we){L=we},setClear:function(we){ye!==we&&(ye=we,$&&(we=1-we),n.clearDepth(we))},reset:function(){L=!1,ae=null,le=null,ye=null,$=!1}}}function r(){let L=!1,$=null,ae=null,le=null,ye=null,we=null,$e=null,oe=null,ot=null;return{setTest:function(Ve){L||(Ve?Se(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(Ve){$!==Ve&&!L&&(n.stencilMask(Ve),$=Ve)},setFunc:function(Ve,Me,lt){(ae!==Ve||le!==Me||ye!==lt)&&(n.stencilFunc(Ve,Me,lt),ae=Ve,le=Me,ye=lt)},setOp:function(Ve,Me,lt){(we!==Ve||$e!==Me||oe!==lt)&&(n.stencilOp(Ve,Me,lt),we=Ve,$e=Me,oe=lt)},setLocked:function(Ve){L=Ve},setClear:function(Ve){ot!==Ve&&(n.clearStencil(Ve),ot=Ve)},reset:function(){L=!1,$=null,ae=null,le=null,ye=null,we=null,$e=null,oe=null,ot=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,f={},u={},h={},m=new WeakMap,v=[],S=null,x=!1,d=null,w=null,P=null,E=null,C=null,T=null,g=null,M=new bt(0,0,0),O=0,D=!1,F=null,Y=null,k=null,W=null,J=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ie=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=ie>=1):Z.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=ie>=2);let re=null,Ae={},Le=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),j=new Gt().fromArray(Le),_e=new Gt().fromArray(rt);function De(L,$,ae,le){let ye=new Uint8Array(4),we=n.createTexture();n.bindTexture(L,we),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<ae;$e++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D($+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return we}let He={};He[n.TEXTURE_2D]=De(n.TEXTURE_2D,n.TEXTURE_2D,1),He[n.TEXTURE_CUBE_MAP]=De(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[n.TEXTURE_2D_ARRAY]=De(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),He[n.TEXTURE_3D]=De(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(n.DEPTH_TEST),a.setFunc(wa),Xt(!1),Pi(uf),Se(n.CULL_FACE),jt(Ds);function Se(L){f[L]!==!0&&(n.enable(L),f[L]=!0)}function et(L){f[L]!==!1&&(n.disable(L),f[L]=!1)}function Qt(L,$){return L===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===$&&h[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),h[n.DRAW_FRAMEBUFFER]=$,h[n.READ_FRAMEBUFFER]=$,!0):h[L]===$?!1:(n.bindFramebuffer(L,$),h[L]=$,!0)}function qe(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),h[L]||null}function St(L,$){let ae=v,le=!1;if(L){ae=m.get($),ae===void 0&&(ae=[],m.set($,ae));let ye=L.textures;if(ae.length!==ye.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let we=0,$e=ye.length;we<$e;we++)ae[we]=n.COLOR_ATTACHMENT0+we;ae.length=ye.length,le=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,le=!0);le&&n.drawBuffers(ae)}function Ut(L){return S!==L?(n.useProgram(L),S=L,!0):!1}let mt={[Ns]:n.FUNC_ADD,[Xp]:n.FUNC_SUBTRACT,[Yp]:n.FUNC_REVERSE_SUBTRACT};mt[Zp]=n.MIN,mt[Jp]=n.MAX;let wn={[$p]:n.ZERO,[Kp]:n.ONE,[Qp]:n.SRC_COLOR,[pf]:n.SRC_ALPHA,[rm]:n.SRC_ALPHA_SATURATE,[nm]:n.DST_COLOR,[em]:n.DST_ALPHA,[jp]:n.ONE_MINUS_SRC_COLOR,[mf]:n.ONE_MINUS_SRC_ALPHA,[im]:n.ONE_MINUS_DST_COLOR,[tm]:n.ONE_MINUS_DST_ALPHA,[sm]:n.CONSTANT_COLOR,[am]:n.ONE_MINUS_CONSTANT_COLOR,[om]:n.CONSTANT_ALPHA,[lm]:n.ONE_MINUS_CONSTANT_ALPHA};function jt(L,$,ae,le,ye,we,$e,oe,ot,Ve){if(L===Ds){x===!0&&(et(n.BLEND),x=!1);return}if(x===!1&&(Se(n.BLEND),x=!0),L!==qp){if(L!==d||Ve!==D){if((w!==Ns||C!==Ns)&&(n.blendEquation(n.FUNC_ADD),w=Ns,C=Ns),Ve)switch(L){case Na:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Po:n.blendFunc(n.ONE,n.ONE);break;case ff:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case df:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ye("WebGLState: Invalid blending: ",L);break}else switch(L){case Na:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Po:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ff:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case df:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",L);break}P=null,E=null,T=null,g=null,M.set(0,0,0),O=0,d=L,D=Ve}return}ye=ye||$,we=we||ae,$e=$e||le,($!==w||ye!==C)&&(n.blendEquationSeparate(mt[$],mt[ye]),w=$,C=ye),(ae!==P||le!==E||we!==T||$e!==g)&&(n.blendFuncSeparate(wn[ae],wn[le],wn[we],wn[$e]),P=ae,E=le,T=we,g=$e),(oe.equals(M)===!1||ot!==O)&&(n.blendColor(oe.r,oe.g,oe.b,ot),M.copy(oe),O=ot),d=L,D=!1}function gi(L,$){L.side===qn?et(n.CULL_FACE):Se(n.CULL_FACE);let ae=L.side===Wn;$&&(ae=!ae),Xt(ae),L.blending===Na&&L.transparent===!1?jt(Ds):jt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let le=L.stencilWrite;o.setTest(le),le&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),si(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(L){F!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),F=L)}function Pi(L){L!==Gp?(Se(n.CULL_FACE),L!==Y&&(L===uf?n.cullFace(n.BACK):L===Hp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),Y=L}function Mn(L){L!==k&&(q&&n.lineWidth(L),k=L)}function si(L,$,ae){L?(Se(n.POLYGON_OFFSET_FILL),(W!==$||J!==ae)&&(W=$,J=ae,a.getReversed()&&($=-$,ae=-ae),n.polygonOffset($,ae))):et(n.POLYGON_OFFSET_FILL)}function xi(L){L?Se(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function vi(L){L===void 0&&(L=n.TEXTURE0+ee-1),re!==L&&(n.activeTexture(L),re=L)}function U(L,$,ae){ae===void 0&&(re===null?ae=n.TEXTURE0+ee-1:ae=re);let le=Ae[ae];le===void 0&&(le={type:void 0,texture:void 0},Ae[ae]=le),(le.type!==L||le.texture!==$)&&(re!==ae&&(n.activeTexture(ae),re=ae),n.bindTexture(L,$||He[L]),le.type=L,le.texture=$)}function _i(){let L=Ae[re];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Yt(){try{n.compressedTexImage2D(...arguments)}catch(L){Ye("WebGLState:",L)}}function Zt(){try{n.compressedTexImage3D(...arguments)}catch(L){Ye("WebGLState:",L)}}function pe(){try{n.texSubImage2D(...arguments)}catch(L){Ye("WebGLState:",L)}}function hn(){try{n.texSubImage3D(...arguments)}catch(L){Ye("WebGLState:",L)}}function Je(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Ye("WebGLState:",L)}}function nt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Ye("WebGLState:",L)}}function A(){try{n.texStorage2D(...arguments)}catch(L){Ye("WebGLState:",L)}}function y(){try{n.texStorage3D(...arguments)}catch(L){Ye("WebGLState:",L)}}function V(){try{n.texImage2D(...arguments)}catch(L){Ye("WebGLState:",L)}}function se(){try{n.texImage3D(...arguments)}catch(L){Ye("WebGLState:",L)}}function ne(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function ue(L,$){u[L]!==$&&(n.pixelStorei(L,$),u[L]=$)}function me(L){j.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),j.copy(L))}function K(L){_e.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),_e.copy(L))}function Q(L,$){let ae=c.get($);ae===void 0&&(ae=new WeakMap,c.set($,ae));let le=ae.get(L);le===void 0&&(le=n.getUniformBlockIndex($,L.name),n.uniformBlockBinding($,le,le),ae.set(L,le))}function de(L,$,ae){let ye=c.get($).get(L);l[ye]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,ae),l[ye]=ae)}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},re=null,Ae={},h={},l={},m=new WeakMap,v=[],S=null,x=!1,d=null,w=null,P=null,E=null,C=null,T=null,g=null,M=new bt(0,0,0),O=0,D=!1,F=null,Y=null,k=null,W=null,J=null,j.set(0,0,n.canvas.width,n.canvas.height),_e.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Se,disable:et,bindFramebuffer:Qt,getBoundFramebuffer:qe,drawBuffers:St,useProgram:Ut,setBlending:jt,setMaterial:gi,setFlipSided:Xt,setCullFace:Pi,setLineWidth:Mn,setPolygonOffset:si,setScissorTest:xi,activeTexture:vi,bindTexture:U,unbindTexture:_i,compressedTexImage2D:Yt,compressedTexImage3D:Zt,texImage2D:V,texImage3D:se,pixelStorei:ue,getParameter:ne,updateUBOMapping:Q,uniformBlockBinding:de,texStorage2D:A,texStorage3D:y,texSubImage2D:pe,texSubImage3D:hn,compressedTexSubImage2D:Je,compressedTexSubImage3D:nt,scissor:me,viewport:K,reset:Ne}}function Kb(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,f=new WeakMap,u=new Set,h,m=new WeakMap,v=new Set,S=new FinalizationRegistry(A=>v.delete(A)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(A,y){return x?new OffscreenCanvas(A,y):go("canvas")}function w(A,y,V){let se=1,ne=nt(A);if((ne.width>V||ne.height>V)&&(se=V/Math.max(ne.width,ne.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ue=Math.floor(se*ne.width),me=Math.floor(se*ne.height);h===void 0&&(h=d(ue,me));let K=y?d(ue,me):h;return K.width=ue,K.height=me,K.getContext("2d").drawImage(A,0,0,ue,me),Qe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ue+"x"+me+")."),K}else return"data"in A&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function P(A){return A.type===wi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function E(A){n.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,y,V,se,ne,ue=!1){if(A!==null){if(n[A]!==void 0)return n[A];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let me;se&&(me=e.get("EXT_texture_norm16"),me||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8),V===n.UNSIGNED_SHORT&&me&&(K=me.R16_EXT),V===n.SHORT&&me&&(K=me.R16_SNORM_EXT)),y===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),y===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8),V===n.UNSIGNED_SHORT&&me&&(K=me.RG16_EXT),V===n.SHORT&&me&&(K=me.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),y===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),y===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),y===n.RGB&&(V===n.UNSIGNED_SHORT&&me&&(K=me.RGB16_EXT),V===n.SHORT&&me&&(K=me.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),y===n.RGBA){let Q=ue?po:ut.getTransfer(ne);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=Q===It?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&me&&(K=me.RGBA16_EXT),V===n.SHORT&&me&&(K=me.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function g(A,y){let V;return A?y===null||y===Bi||y===Us?V=n.DEPTH24_STENCIL8:y===wi?V=n.DEPTH32F_STENCIL8:y===Ua&&(V=n.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Bi||y===Us?V=n.DEPTH_COMPONENT24:y===wi?V=n.DEPTH_COMPONENT32F:y===Ua&&(V=n.DEPTH_COMPONENT16),V}function M(A,y){return P(A)===!0||A.isFramebufferTexture&&A.minFilter!==$t&&A.minFilter!==Tn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function O(A){let y=new WeakRef(A);i.get(A).__ref=y,v.add(y),S.register(A,y,y)}function D(A){let y=i.get(A).__ref;y!==void 0&&(v.delete(y),S.unregister(y))}function F(A){k(A.target)}function Y(A){W(A.target)}function k(A){A.removeEventListener("dispose",F),D(A),ee(A),A.isVideoTexture&&f.delete(A),A.isHTMLTexture&&u.delete(A)}function W(A){A.removeEventListener("dispose",Y),D(A),ie(A)}function J(){for(let A of v){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?W(y):k(y))}v.clear(),u.clear()}function ee(A){let y=i.get(A);if(y.__webglInit===void 0)return;let V=A.source,se=m.get(V);if(se){let ne=se[y.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&q(A),Object.keys(se).length===0&&m.delete(V)}i.remove(A)}function q(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let V=A.source,se=m.get(V);delete se[y.__cacheKey],a.memory.textures--}function ie(A){let y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&k(V),A.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(y.__webglFramebuffer[ne]))for(let ue=0;ue<y.__webglFramebuffer[ne].length;ue++)n.deleteFramebuffer(y.__webglFramebuffer[ne][ue]);else n.deleteFramebuffer(y.__webglFramebuffer[ne]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ne])}else{if(Array.isArray(y.__webglFramebuffer))for(let ne=0;ne<y.__webglFramebuffer.length;ne++)n.deleteFramebuffer(y.__webglFramebuffer[ne]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ne=0;ne<y.__webglColorRenderbuffer.length;ne++)y.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ne]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let se=A.textures;for(let ne=0,ue=se.length;ne<ue;ne++){let me=i.get(se[ne]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(se[ne])}i.remove(A)}let Z=0;function re(){Z=0}function Ae(){return Z}function Le(A){Z=A}function rt(){let A=Z;return A>=r.maxTextures&&Qe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,A}function j(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function _e(A,y){let V=i.get(A);if(A.isVideoTexture&&hn(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let se=A.image;if(se===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{jt(V,A,y);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+y)}function De(A,y){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){jt(V,A,y);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+y)}function He(A,y){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){jt(V,A,y);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+y)}function Se(A,y){let V=i.get(A);if(A.version>0&&V.__version!==A.version){gi(V,A,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+y)}let et={[Ma]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[mc]:n.MIRRORED_REPEAT},Qt={[$t]:n.NEAREST,[Oc]:n.NEAREST_MIPMAP_NEAREST,[Tf]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[um]:n.LINEAR_MIPMAP_NEAREST,[or]:n.LINEAR_MIPMAP_LINEAR},qe={[mm]:n.NEVER,[Ff]:n.ALWAYS,[gm]:n.LESS,[Nf]:n.LEQUAL,[xm]:n.EQUAL,[Uf]:n.GEQUAL,[vm]:n.GREATER,[_m]:n.NOTEQUAL};function St(A,y){let V=y.magFilter,se=y.minFilter;if(y.type===wi&&y.format!==tr&&y.format!==lr&&e.has("OES_texture_float_linear")===!1&&((V!==$t||se!==$t&&se!==Oc)&&er("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=$t,se=se!==$t&&se!==Tn&&y.mipmaps.length>0?Oc:$t),n.texParameteri(A,n.TEXTURE_WRAP_S,et[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,et[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,et[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Qt[V]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Qt[se]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,qe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===$t||y.minFilter!==Tf&&y.minFilter!==or||y.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ut(A,y){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",F),O(y));let se=y.source,ne=m.get(se);ne===void 0&&(ne={},m.set(se,ne));let ue=j(y);if(ue!==A.__cacheKey){ne[ue]===void 0&&(ne[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ne[ue].usedTimes++;let me=ne[A.__cacheKey];me!==void 0&&(ne[A.__cacheKey].usedTimes--,me.usedTimes===0&&q(y)),A.__cacheKey=ue,A.__webglTexture=ne[ue].texture}return V}function mt(A,y,V){return Math.floor(Math.floor(A/V)/y)}function wn(A,y,V,se){let ue=A.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,V,se,y.data);else{ue.sort((Ne,L)=>Ne.start-L.start);let me=0;for(let Ne=1;Ne<ue.length;Ne++){let L=ue[me],$=ue[Ne],ae=L.start+L.count,le=mt($.start,y.width,4),ye=mt(L.start,y.width,4);$.start<=ae+1&&le===ye&&mt($.start+$.count-1,y.width,4)===le?L.count=Math.max(L.count,$.start+$.count-L.start):(++me,ue[me]=$)}ue.length=me+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Ne=0,L=ue.length;Ne<L;Ne++){let $=ue[Ne],ae=Math.floor($.start/4),le=Math.ceil($.count/4),ye=ae%y.width,we=Math.floor(ae/y.width),$e=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,we),t.texSubImage2D(n.TEXTURE_2D,0,ye,we,$e,oe,V,se,y.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function jt(A,y,V){let se=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(se=n.TEXTURE_3D);let ne=Ut(A,y),ue=y.source;t.bindTexture(se,A.__webglTexture,n.TEXTURE0+V);let me=i.get(ue);if(ue.version!==me.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let oe=ut.getPrimaries(ut.workingColorSpace),ot=y.colorSpace===Mi?null:ut.getPrimaries(y.colorSpace),Ve=y.colorSpace===Mi||oe===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=w(y.image,!1,r.maxTextureSize);Q=Je(y,Q);let de=s.convert(y.format,y.colorSpace),Ne=s.convert(y.type),L=T(y.internalFormat,de,Ne,y.normalized,y.colorSpace,y.isVideoTexture);St(se,y);let $,ae=y.mipmaps,le=y.isVideoTexture!==!0,ye=me.__version===void 0||ne===!0,we=ue.dataReady,$e=M(y,Q);if(y.isDepthTexture)L=g(y.format===lr,y.type),ye&&(le?t.texStorage2D(n.TEXTURE_2D,1,L,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,L,Q.width,Q.height,0,de,Ne,null));else if(y.isDataTexture)if(ae.length>0){le&&ye&&t.texStorage2D(n.TEXTURE_2D,$e,L,ae[0].width,ae[0].height);for(let oe=0,ot=ae.length;oe<ot;oe++)$=ae[oe],le?we&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,de,Ne,$.data):t.texImage2D(n.TEXTURE_2D,oe,L,$.width,$.height,0,de,Ne,$.data);y.generateMipmaps=!1}else le?(ye&&t.texStorage2D(n.TEXTURE_2D,$e,L,Q.width,Q.height),we&&wn(y,Q,de,Ne)):t.texImage2D(n.TEXTURE_2D,0,L,Q.width,Q.height,0,de,Ne,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){le&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,L,ae[0].width,ae[0].height,Q.depth);for(let oe=0,ot=ae.length;oe<ot;oe++)if($=ae[oe],y.format!==fi)if(de!==null)if(le){if(we)if(y.layerUpdates.size>0){let Ve=Gf($.width,$.height,y.format,y.type);for(let Me of y.layerUpdates){let lt=$.data.subarray(Me*Ve/$.data.BYTES_PER_ELEMENT,(Me+1)*Ve/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Me,$.width,$.height,1,de,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,Q.depth,de,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,L,$.width,$.height,Q.depth,0,$.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,Q.depth,de,Ne,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,L,$.width,$.height,Q.depth,0,de,Ne,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{le&&ye&&t.texStorage2D(n.TEXTURE_2D,$e,L,ae[0].width,ae[0].height);for(let oe=0,ot=ae.length;oe<ot;oe++)$=ae[oe],y.format!==fi?de!==null?le?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,de,$.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,L,$.width,$.height,0,$.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?we&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,de,Ne,$.data):t.texImage2D(n.TEXTURE_2D,oe,L,$.width,$.height,0,de,Ne,$.data)}else if(y.isDataArrayTexture)if(le){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,L,Q.width,Q.height,Q.depth),we)if(y.layerUpdates.size>0){let oe=Gf(Q.width,Q.height,y.format,y.type);for(let ot of y.layerUpdates){let Ve=Q.data.subarray(ot*oe/Q.data.BYTES_PER_ELEMENT,(ot+1)*oe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,Q.width,Q.height,1,de,Ne,Ve)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,de,Ne,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,de,Ne,Q.data);else if(y.isData3DTexture)le?(ye&&t.texStorage3D(n.TEXTURE_3D,$e,L,Q.width,Q.height,Q.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,de,Ne,Q.data)):t.texImage3D(n.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,de,Ne,Q.data);else if(y.isFramebufferTexture){if(ye)if(le)t.texStorage2D(n.TEXTURE_2D,$e,L,Q.width,Q.height);else{let oe=Q.width,ot=Q.height;for(let Ve=0;Ve<$e;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,L,oe,ot,0,de,Ne,null),oe>>=1,ot>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let oe=n.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==oe){oe.appendChild(Q),u.add(y),oe.onpaint=lt=>{let an=lt.changedElements;for(let Li of u)an.includes(Li.image)&&(Li.needsUpdate=!0)},oe.requestPaint();return}let ot;try{ot=oe.getElementImageDefaultSize(Q)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;oe.requestPaint();return}let Ve=Math.ceil(ot.width),Me=Math.ceil(ot.height);if(Ve===0||Me===0)return;(ye||A.__width!==Ve||A.__height!==Me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ve,Me,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=Ve,A.__height=Me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Ve,height:Me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(le&&ye){let oe=nt(ae[0]);t.texStorage2D(n.TEXTURE_2D,$e,L,oe.width,oe.height)}for(let oe=0,ot=ae.length;oe<ot;oe++)$=ae[oe],le?we&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,de,Ne,$):t.texImage2D(n.TEXTURE_2D,oe,L,de,Ne,$);y.generateMipmaps=!1}else if(le){if(ye){let oe=nt(Q);t.texStorage2D(n.TEXTURE_2D,$e,L,oe.width,oe.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Ne,Q)}else t.texImage2D(n.TEXTURE_2D,0,L,de,Ne,Q);P(y)&&y.mipmapsAutoUpdate===!0&&E(se),me.__version=ue.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function gi(A,y,V){if(y.image.length!==6)return;let se=Ut(A,y),ne=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);let ue=i.get(ne);if(ne.version!==ue.__version||se===!0){t.activeTexture(n.TEXTURE0+V);let me=ut.getPrimaries(ut.workingColorSpace),K=y.colorSpace===Mi?null:ut.getPrimaries(y.colorSpace),Q=y.colorSpace===Mi||me===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let de=y.isCompressedTexture||y.image[0].isCompressedTexture,Ne=y.image[0]&&y.image[0].isDataTexture,L=[];for(let Me=0;Me<6;Me++)!de&&!Ne?L[Me]=w(y.image[Me],!0,r.maxCubemapSize):L[Me]=Ne?y.image[Me].image:y.image[Me],L[Me]=Je(y,L[Me]);let $=L[0],ae=s.convert(y.format,y.colorSpace),le=s.convert(y.type),ye=T(y.internalFormat,ae,le,y.normalized,y.colorSpace),we=y.isVideoTexture!==!0,$e=ue.__version===void 0||se===!0,oe=ne.dataReady,ot=M(y,$);St(n.TEXTURE_CUBE_MAP,y);let Ve;if(y.isDepthTexture){if(ye=g(y.format===lr,y.type),$e)if(we)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,$.width,$.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,$.width,$.height,0,ae,le,null)}else if(de){we&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,ye,$.width,$.height);for(let Me=0;Me<6;Me++){Ve=L[Me].mipmaps;for(let lt=0;lt<Ve.length;lt++){let an=Ve[lt];y.format!==fi?ae!==null?we?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt,0,0,an.width,an.height,ae,an.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt,ye,an.width,an.height,0,an.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt,0,0,an.width,an.height,ae,le,an.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt,ye,an.width,an.height,0,ae,le,an.data)}}}else{if(Ve=y.mipmaps,we&&$e){Ve.length>0&&ot++;let Me=nt(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,ye,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Ne){we?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,L[Me].width,L[Me].height,ae,le,L[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,L[Me].width,L[Me].height,0,ae,le,L[Me].data);for(let lt=0;lt<Ve.length;lt++){let Li=Ve[lt].image[Me].image;we?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt+1,0,0,Li.width,Li.height,ae,le,Li.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt+1,ye,Li.width,Li.height,0,ae,le,Li.data)}}else{we?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ae,le,L[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,ae,le,L[Me]);for(let lt=0;lt<Ve.length;lt++){let an=Ve[lt];we?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt+1,0,0,ae,le,an.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt+1,ye,ae,le,an.image[Me])}}}P(y)&&y.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),ue.__version=ne.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Xt(A,y,V,se,ne,ue){let me=s.convert(V.format,V.colorSpace),K=s.convert(V.type),Q=T(V.internalFormat,me,K,V.normalized,V.colorSpace),de=i.get(y),Ne=i.get(V);if(Ne.__renderTarget=y,!de.__hasExternalTextures){let L=Math.max(1,y.width>>ue),$=Math.max(1,y.height>>ue);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,ue,Q,L,$,y.depth,0,me,K,null):t.texImage2D(ne,ue,Q,L,$,0,me,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),pe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ne,Ne.__webglTexture,0,Zt(y)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ne,Ne.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pi(A,y,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let se=y.depthTexture,ne=se&&se.isDepthTexture?se.type:null,ue=g(y.stencilBuffer,ne),me=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt(y),ue,y.width,y.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt(y),ue,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ue,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,A)}else{let se=y.textures;for(let ne=0;ne<se.length;ne++){let ue=se[ne],me=s.convert(ue.format,ue.colorSpace),K=s.convert(ue.type),Q=T(ue.internalFormat,me,K,ue.normalized,ue.colorSpace);pe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt(y),Q,y.width,y.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt(y),Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mn(A,y,V){let se=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(y.depthTexture);ne.__renderTarget=y;let ue=se?y.depthTexture.image[0]:y.depthTexture.image;(!ne.__webglTexture||ue.width!==y.width||ue.height!==y.height)&&(ue.width=y.width,ue.height=y.height,y.depthTexture.needsUpdate=!0),se?Se(y.depthTexture,0):_e(y.depthTexture,0);let me=ne.__webglTexture,K=Zt(y),Q=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,de=y.depthTexture.format===lr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===tr)pe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,Q,me,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,de,Q,me,0);else if(y.depthTexture.format===lr)pe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,Q,me,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,de,Q,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function si(A){let y=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),se){let ne=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,se.removeEventListener("dispose",ne)};se.addEventListener("dispose",ne),y.__depthDisposeCallback=ne}y.__boundDepthTexture=se}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let se=0;se<6;se++)Mn(y.__webglFramebuffer[se],A,se);else A.texture.mipmaps.length>0?Mn(y.__webglFramebuffer[0],A,0):Mn(y.__webglFramebuffer,A,0);else if(V){y.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[se]),y.__webglDepthbuffer[se]===void 0)y.__webglDepthbuffer[se]=n.createRenderbuffer(),Pi(y.__webglDepthbuffer[se],A,!1);else{let ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=y.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,ue)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Pi(y.__webglDepthbuffer,A,!1);else{let ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xi(A,y,V){let se=i.get(A);y!==void 0&&Xt(se.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&si(A)}function vi(A){let y=A.texture,V=i.get(A),se=i.get(y);A.addEventListener("dispose",Y),O(A);let ne=A.textures,ue=A.isWebGLCubeRenderTarget===!0,me=ne.length>1;if(me||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=y.version,a.memory.textures++),ue){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let Q=0;Q<y.mipmaps.length;Q++)V.__webglFramebuffer[K][Q]=n.createFramebuffer()}else V.__webglFramebuffer[K]=n.createFramebuffer()}else{if(y.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)V.__webglFramebuffer[K]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(me)for(let K=0,Q=ne.length;K<Q;K++){let de=i.get(ne[K]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&pe(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<ne.length;K++){let Q=ne[K];V.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let de=s.convert(Q.format,Q.colorSpace),Ne=s.convert(Q.type),L=T(Q.internalFormat,de,Ne,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),$=Zt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,L,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,V.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Pi(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),St(n.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Xt(V.__webglFramebuffer[K][Q],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else Xt(V.__webglFramebuffer[K],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);P(y)?E(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(me){for(let K=0,Q=ne.length;K<Q;K++){let de=ne[K],Ne=i.get(de),L=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,Ne.__webglTexture),St(L,de),Xt(V.__webglFramebuffer,A,de,n.COLOR_ATTACHMENT0+K,L,0),P(de)&&E(L)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,se.__webglTexture),St(K,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Xt(V.__webglFramebuffer[Q],A,y,n.COLOR_ATTACHMENT0,K,Q);else Xt(V.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,K,0);P(y)?E(K):y.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&si(A)}function U(A){let y=A.textures;for(let V=0,se=y.length;V<se;V++){let ne=y[V];if(P(ne)&&ne.mipmapsAutoUpdate===!0){let ue=C(A),me=i.get(ne).__webglTexture;t.bindTexture(ue,me),E(ue),t.unbindTexture()}}}let _i=[];function Yt(A){if(A.samples>0){if(pe(A)===!1){let y=A.textures,V=A.width,se=A.height,ne=n.COLOR_BUFFER_BIT,ue=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(A),K=y.length>1;if(K)for(let de=0;de<y.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let de=0;de<y.length;de++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[de]);let Ne=i.get(y[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,V,se,0,0,V,se,ne,n.NEAREST),l===!0&&(_i.length=0,_i.push(n.COLOR_ATTACHMENT0+de),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&_i.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_i))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let de=0;de<y.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,me.__webglColorRenderbuffer[de]);let Ne=i.get(y[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Zt(A){return Math.min(r.maxSamples,A.samples)}function pe(A){let y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function hn(A){let y=a.render.frame;f.get(A)!==y&&(f.set(A,y),A.update())}function Je(A,y){let V=A.colorSpace,se=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Cs&&V!==Mi&&(ut.getTransfer(V)===It?(se!==fi||ne!==ui)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",V)),y}function nt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=rt,this.resetTextureUnits=re,this.getTextureUnits=Ae,this.setTextureUnits=Le,this.setTexture2D=_e,this.setTexture2DArray=De,this.setTexture3D=He,this.setTextureCube=Se,this.rebindTextures=xi,this.setupRenderTarget=vi,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=si,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=pe,this.dispose=J}function Qb(n,e){function t(i,r=Mi){let s,a=ut.getTransfer(r);if(i===ui)return n.UNSIGNED_BYTE;if(i===Bc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Af)return n.BYTE;if(i===Ef)return n.SHORT;if(i===Ua)return n.UNSIGNED_SHORT;if(i===kc)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===zi)return n.HALF_FLOAT;if(i===If)return n.ALPHA;if(i===Pf)return n.RGB;if(i===fi)return n.RGBA;if(i===tr)return n.DEPTH_COMPONENT;if(i===lr)return n.DEPTH_STENCIL;if(i===Lf)return n.RED;if(i===Vc)return n.RED_INTEGER;if(i===as)return n.RG;if(i===Gc)return n.RG_INTEGER;if(i===Hc)return n.RGBA_INTEGER;if(i===No||i===Uo||i===Fo||i===Oo)if(a===It)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===No)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===No)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wc||i===qc||i===Xc||i===Yc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Wc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zc||i===Jc||i===$c||i===Kc||i===Qc||i===ko||i===jc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Zc||i===Jc)return a===It?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$c)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Kc)return s.COMPRESSED_R11_EAC;if(i===Qc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ko)return s.COMPRESSED_RG11_EAC;if(i===jc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===eh||i===th||i===nh||i===ih||i===rh||i===sh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===eh)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===th)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nh)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ih)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rh)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sh)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ah)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oh)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lh)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ch)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hh)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uh)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fh)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dh)return a===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ph||i===mh||i===gh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ph)return a===It?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xh||i===vh||i===Bo||i===_h)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===xh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===vh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_h)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new To(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new sr({vertexShader:jb,fragmentShader:eS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Ao(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rd=class extends nr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,m=null,v=null,S=typeof XRWebGLBinding<"u",x=new id,d={},w=t.getContextAttributes(),P=null,E=null,C=[],T=[],g=new pt,M=null,O=null,D=new Hn;D.viewport=new Gt;let F=new Hn;F.viewport=new Gt;let Y=[D,F],k=new Uc,W=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let _e=C[j];return _e===void 0&&(_e=new Ra,C[j]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(j){let _e=C[j];return _e===void 0&&(_e=new Ra,C[j]=_e),_e.getGripSpace()},this.getHand=function(j){let _e=C[j];return _e===void 0&&(_e=new Ra,C[j]=_e),_e.getHandSpace()};function ee(j){let _e=T.indexOf(j.inputSource);if(_e===-1)return;let De=C[_e];De!==void 0&&(De.update(j.inputSource,j.frame,c||a),De.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){r.removeEventListener("select",ee),r.removeEventListener("selectstart",ee),r.removeEventListener("selectend",ee),r.removeEventListener("squeeze",ee),r.removeEventListener("squeezestart",ee),r.removeEventListener("squeezeend",ee),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",ie);for(let j=0;j<C.length;j++){let _e=T[j];_e!==null&&(T[j]=null,C[j].disconnect(_e))}W=null,J=null,x.reset();for(let j in d)delete d[j];if(e.setRenderTarget(P),m=null,h=null,u=null,r=null,E=null,rt.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),O!==null){let j=O.camera;j.fov=O.fov,j.zoom=O.zoom,j.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(P=e.getRenderTarget(),r.addEventListener("select",ee),r.addEventListener("selectstart",ee),r.addEventListener("selectend",ee),r.addEventListener("squeeze",ee),r.addEventListener("squeezestart",ee),r.addEventListener("squeezeend",ee),r.addEventListener("end",q),r.addEventListener("inputsourceschange",ie),w.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,He=null,Se=null;w.depth&&(Se=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=w.stencil?lr:tr,He=w.stencil?Us:Bi);let et={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(et),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new ci(h.textureWidth,h.textureHeight,{format:fi,type:ui,depthTexture:new Cr(h.textureWidth,h.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let De={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,De),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new ci(m.framebufferWidth,m.framebufferHeight,{format:fi,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),rt.setContext(r),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ie(j){for(let _e=0;_e<j.removed.length;_e++){let De=j.removed[_e],He=T.indexOf(De);He>=0&&(T[He]=null,C[He].disconnect(De))}for(let _e=0;_e<j.added.length;_e++){let De=j.added[_e],He=T.indexOf(De);if(He===-1){for(let et=0;et<C.length;et++)if(et>=T.length){T.push(De),He=et;break}else if(T[et]===null){T[et]=De,He=et;break}if(He===-1)break}let Se=C[He];Se&&Se.connect(De)}}function Z(j,_e){_e===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(_e.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let _e=j.near,De=j.far;x.texture!==null&&(x.depthNear>0&&(_e=x.depthNear),x.depthFar>0&&(De=x.depthFar)),k.near=F.near=D.near=_e,k.far=F.far=D.far=De,(W!==k.near||J!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),W=k.near,J=k.far),k.layers.mask=j.layers.mask|6,D.layers.mask=k.layers.mask&-5,F.layers.mask=k.layers.mask&-3;let He=j.parent,Se=k.cameras;Z(k,He);for(let et=0;et<Se.length;et++)Z(Se[et],He);k.projectionMatrix.copy(D.projectionMatrix),k.projectionMatrixInverse.copy(D.projectionMatrixInverse),O===null&&j.isPerspectiveCamera&&(O={camera:j,fov:j.fov,zoom:j.zoom}),re(j,k,He)};function re(j,_e,De){De===null?j.matrix.copy(_e.matrixWorld):(j.matrix.copy(De.matrixWorld),j.matrix.invert(),j.matrix.multiply(_e.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(_e.projectionMatrix),j.projectionMatrixInverse.copy(_e.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=xc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(k)},this.getCameraTexture=function(j){return d[j]};let Ae=null;function Le(j,_e){if(f=_e.getViewerPose(c||a),v=_e,f!==null){let De=f.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let He=!1;De.length!==k.cameras.length&&(k.cameras.length=0,He=!0);for(let qe=0;qe<De.length;qe++){let St=De[qe],Ut=null;if(m!==null)Ut=m.getViewport(St);else{let wn=u.getViewSubImage(h,St);Ut=wn.viewport,qe===0&&(e.setRenderTargetTextures(E,wn.colorTexture,wn.depthStencilTexture),e.setRenderTarget(E))}let mt=Y[qe];mt===void 0&&(mt=new Hn,mt.layers.enable(qe),mt.viewport=new Gt,Y[qe]=mt),mt.matrix.fromArray(St.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(St.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),qe===0&&(k.matrix.copy(mt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),He===!0&&k.cameras.push(mt)}let Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){u=i.getBinding();let qe=u.getDepthInformation(De[0]);qe&&qe.isValid&&qe.texture&&x.init(qe,r.renderState)}if(Se&&Se.includes("camera-access")&&S){e.state.unbindTexture(),u=i.getBinding();for(let qe=0;qe<De.length;qe++){let St=De[qe].camera;if(St){let Ut=d[St];Ut||(Ut=new To,d[St]=Ut);let mt=u.getCameraImage(St);Ut.sourceTexture=mt}}}}for(let De=0;De<C.length;De++){let He=T[De],Se=C[De];He!==null&&Se!==void 0&&Se.update(He,_e,c||a)}Ae&&Ae(j,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),v=null}let rt=new $m;rt.setAnimationLoop(Le),this.setAnimationLoop=function(j){Ae=j},this.dispose=function(){}}},tS=new Lt,a0=new tt;a0.set(-1,0,0,0,1,0,0,0,1);function nS(n,e){function t(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function i(x,d){d.color.getRGB(x.fogColor.value,Bf(n)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function r(x,d,w,P,E){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(x,d):d.isMeshLambertMaterial?(s(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(x,d),u(x,d)):d.isMeshPhongMaterial?(s(x,d),f(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(x,d),h(x,d),d.isMeshPhysicalMaterial&&m(x,d,E)):d.isMeshMatcapMaterial?(s(x,d),v(x,d)):d.isMeshDepthMaterial?s(x,d):d.isMeshDistanceMaterial?(s(x,d),S(x,d)):d.isMeshNormalMaterial?s(x,d):d.isLineBasicMaterial?(a(x,d),d.isLineDashedMaterial&&o(x,d)):d.isPointsMaterial?l(x,d,w,P):d.isSpriteMaterial?c(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,t(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===Wn&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,t(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===Wn&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,t(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,t(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let w=e.get(d),P=w.envMap,E=w.envMapRotation;P&&(x.envMap.value=P,x.envMapRotation.value.setFromMatrix4(tS.makeRotationFromEuler(E)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(a0),x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,x.aoMapTransform))}function a(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform))}function o(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function l(x,d,w,P){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*w,x.scale.value=P*.5,d.map&&(x.map.value=d.map,t(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function c(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function f(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function u(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function h(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function m(x,d,w){x.ior.value=d.ior,d.diffuseRoughness>0&&(x.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Wn&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.retroreflectivity>0&&(x.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,d){d.matcap&&(x.matcap.value=d.matcap)}function S(x,d){let w=e.get(d).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function iS(n,e,t,i){let r={},s={};function a(w,P){let E=P.program;i.uniformBlockBinding(w,E,r[w.id])}function o(w,P){let E=r[w.id];E===void 0&&(v(w),E=l(w),r[w.id]=E,w.addEventListener("dispose",x));let C=P.program;i.updateUBOMapping(w,C);let T=e.render.frame;s[w.id]!==T&&(c(w),s[w.id]=T)}function l(w){let P=n.createBuffer(),E=w.__size,C=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,E,C),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(w){let P=r[w.id],E=w.uniforms,C=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let T=0,g=E.length;T<g;T++){let M=E[T];if(Array.isArray(M))for(let O=0,D=M.length;O<D;O++)f(M[O],T,O,C);else f(M,T,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,P,E,C){if(h(w,P,E,C)===!0){let T=w.__offset,g=w.value;if(Array.isArray(g)){let M=0;for(let O=0;O<g.length;O++){let D=g[O],F=S(D,!0);u(D,w.__data,M),M+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,w.__data)}}function u(w,P,E){typeof w=="number"||typeof w=="boolean"?P[E]=w:w.isMatrix3?(P[E]=w.elements[0],P[E+1]=w.elements[1],P[E+2]=w.elements[2],P[E+3]=0,P[E+4]=w.elements[3],P[E+5]=w.elements[4],P[E+6]=w.elements[5],P[E+7]=0,P[E+8]=w.elements[6],P[E+9]=w.elements[7],P[E+10]=w.elements[8],P[E+11]=0):ArrayBuffer.isView(w)?P.set(w.subarray(0,P.length-E),E):w.toArray(P,E)}function h(w,P,E,C){let T=w.value,g=P+"_"+E;if(Array.isArray(T)){C[g]===void 0&&(C[g]=[]);let M=C[g],O=!1;for(let D=0;D<T.length;D++)m(T[D],M,D)===!0&&(O=!0);return O}return m(T,C,g)}function m(w,P,E){if(P[E]===void 0)return typeof w=="number"||typeof w=="boolean"?P[E]=w:ArrayBuffer.isView(w)?P[E]=w.slice():P[E]=w.clone(),!0;{let C=P[E];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return P[E]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(C.equals(w)===!1)return C.copy(w),!0}}return!1}function v(w){let P=w.uniforms,E=0,C=16;for(let g=0,M=P.length;g<M;g++){let O=Array.isArray(P[g])?P[g]:[P[g]];for(let D=0,F=O.length;D<F;D++){let Y=O[D],k=Array.isArray(Y.value)?Y.value:[Y.value],W=Array.isArray(P[g])||Array.isArray(Y.value),J=E;for(let q=0,ie=k.length;q<ie;q++){let Z=k[q],re=S(Z,W),Ae=E%C,Le=Ae%re.boundary,rt=Ae+Le;E+=Le,rt!==0&&C-rt<re.storage&&(E+=C-rt),q===0&&(J=E),E+=re.storage}let ee=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new ee((E-J)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=J}}let T=E%C;return T>0&&(E+=C-T),w.__size=E,w.__cache={},this}function S(w,P){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=16,E.storage=48):w.isMatrix4?(E.boundary=16,E.storage=64):w.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(E.boundary=16,E.storage=w.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",w),P===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function x(w){let P=w.target;P.removeEventListener("dispose",x),n.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function d(){for(let w in r)n.deleteBuffer(r[w]);r={},s={}}return{bind:a,update:o,dispose:d}}var rS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cr=null;function sS(){return cr===null&&(cr=new Ia(rS,16,16,as,zi),cr.name="DFG_LUT",cr.minFilter=Tn,cr.magFilter=Tn,cr.wrapS=ji,cr.wrapT=ji,cr.generateMipmaps=!1,cr.needsUpdate=!0),cr}var Ah=class{constructor(e={}){let{canvas:t=bm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:m=ui}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let S=m,x=new Set([Hc,Gc,Vc]),d=new Set([ui,Bi,Ua,Us,Bc,zc]),w=new Uint32Array(4),P=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,g=[],M=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,F=!1,Y=null,k=null,W=null,J=null;this._outputColorSpace=li;let ee=0,q=0,ie=null,Z=-1,re=null,Ae=new Gt,Le=new Gt,rt=null,j=new bt(0),_e=0,De=t.width,He=t.height,Se=1,et=null,Qt=null,qe=new Gt(0,0,De,He),St=new Gt(0,0,De,He),Ut=!1,mt=new Ls,wn=new bc,jt=!1,gi=!1,Xt=new Lt,Pi=new z,Mn=new Gt,si={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xi=!1;function vi(){return ie===null?Se:1}let U=i;function _i(b,N){return t.getContext(b,N)}let Yt,Zt,pe,hn,Je,nt,A,y,V,se,ne,ue,me,K,Q,de,Ne,L,$,ae,le,ye,we;try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Me,!1),U===null){let N="webgl2";if(U=_i(N,b),U===null)throw _i(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(b){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ye("WebGLRenderer: "+b.message),b}function $e(){Yt=new gy(U),Yt.init(),le=new Qb(U,Yt),Zt=new sy(U,Yt,e,le),pe=new $b(U,Yt),Zt.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),k=U.createFramebuffer(),W=U.createFramebuffer(),J=U.createFramebuffer(),hn=new _y(U),Je=new Fb,nt=new Kb(U,Yt,pe,Je,Zt,le,hn),A=new my(D),y=new vv(U),ye=new iy(U,y),V=new xy(U,y,hn,ye),se=new by(U,V,y,ye,hn),L=new yy(U,Zt,nt),Q=new ay(Je),ne=new Ub(D,A,Yt,Zt,ye,Q),ue=new nS(D,Je),me=new kb,K=new Wb(Yt),Ne=new ny(D,A,pe,se,v,l),de=new Jb(D,se,Zt),we=new iS(U,hn,Zt,pe),$=new ry(U,Yt,hn),ae=new vy(U,Yt,hn),hn.programs=ne.programs,D.capabilities=Zt,D.extensions=Yt,D.properties=Je,D.renderLists=me,D.shadowMap=de,D.state=pe,D.info=hn}S!==ui&&(O=new wy(S,t.width,t.height,o,r,s));let oe=new rd(D,U);this.xr=oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=Yt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Yt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(b){b===void 0||b===Se||(Se=b,this.setSize(De,He,!1))},this.getSize=function(b){return b.set(De,He)},this.setSize=function(b,N,X=!0){if(oe.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}De=b,He=N,t.width=Math.floor(b*Se),t.height=Math.floor(N*Se),X===!0&&(t.style.width=b+"px",t.style.height=N+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(De*Se,He*Se).floor()},this.setDrawingBufferSize=function(b,N,X){De=b,He=N,Se=X,t.width=Math.floor(b*X),t.height=Math.floor(N*X),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(S===ui){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Ae)},this.getViewport=function(b){return b.copy(qe)},this.setViewport=function(b,N,X,G){b.isVector4?qe.set(b.x,b.y,b.z,b.w):qe.set(b,N,X,G),pe.viewport(Ae.copy(qe).multiplyScalar(vi()).round())},this.getScissor=function(b){return b.copy(St)},this.setScissor=function(b,N,X,G){b.isVector4?St.set(b.x,b.y,b.z,b.w):St.set(b,N,X,G),pe.scissor(Le.copy(St).multiplyScalar(vi()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(b){pe.setScissorTest(Ut=b)},this.setOpaqueSort=function(b){et=b},this.setTransparentSort=function(b){Qt=b},this.getClearColor=function(b){return b.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,X=!0){let G=0;if(b){let H=!1;if(ie!==null){let ge=ie.texture.format;H=x.has(ge)}if(H){let ge=ie.texture.type,Oe=d.has(ge),xe=Ne.getClearColor(),Re=Ne.getClearAlpha(),We=xe.r,Ke=xe.g,gt=xe.b;Oe?(w[0]=We,w[1]=Ke,w[2]=gt,w[3]=Re,U.clearBufferuiv(U.COLOR,0,w)):(P[0]=We,P[1]=Ke,P[2]=gt,P[3]=Re,U.clearBufferiv(U.COLOR,0,P))}else G|=U.COLOR_BUFFER_BIT}N&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),Y=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),O!==null&&O.dispose(),Ne.dispose(),me.dispose(),K.dispose(),nt.dispose(),Je.dispose(),A.dispose(),se.dispose(),V.dispose(),ye.dispose(),we.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",sp),oe.removeEventListener("sessionend",ap),bs.stop()};function ot(b){b.preventDefault(),Of("WebGLRenderer: Context Lost."),F=!0}function Ve(){Of("WebGLRenderer: Context Restored."),F=!1;let b=hn.autoReset,N=de.enabled,X=de.autoUpdate,G=de.needsUpdate,H=de.type;$e(),hn.autoReset=b,de.enabled=N,de.autoUpdate=X,de.needsUpdate=G,de.type=H}function Me(b){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function lt(b){let N=b.target;N.removeEventListener("dispose",lt),an(N)}function an(b){Li(b),Je.remove(b)}function Li(b){let N=Je.get(b).programs;N!==void 0&&(N.forEach(function(X){ne.releaseProgram(X)}),(b.isShaderMaterial||b.isNodeMaterial)&&ne.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,X,G,H,ge){N===null&&(N=si);let Oe=H.isMesh&&H.matrixWorld.determinantAffine()<0,xe=Rx(b,N,X,G,H);pe.setMaterial(G,Oe);let Re=X.index,We=1;if(G.wireframe===!0){if(Re=V.getWireframeAttribute(X),Re===void 0)return;We=2}let Ke=X.drawRange,gt=X.attributes.position,ze=Ke.start*We,ht=(Ke.start+Ke.count)*We;ge!==null&&(ze=Math.max(ze,ge.start*We),ht=Math.min(ht,(ge.start+ge.count)*We)),Re!==null?(ze=Math.max(ze,0),ht=Math.min(ht,Re.count)):gt!=null&&(ze=Math.max(ze,0),ht=Math.min(ht,gt.count));let en=ht-ze;if(en<0||en===1/0)return;ye.setup(H,G,xe,X,Re);let kt,Ft=$;if(Re!==null&&(kt=y.get(Re),Ft=ae,Ft.setIndex(kt)),H.isMesh)G.wireframe===!0?(pe.setLineWidth(G.wireframeLinewidth*vi()),Ft.setMode(U.LINES)):Ft.setMode(U.TRIANGLES);else if(H.isLine){let Nn=G.linewidth;Nn===void 0&&(Nn=1),pe.setLineWidth(Nn*vi()),H.isLineSegments?Ft.setMode(U.LINES):H.isLineLoop?Ft.setMode(U.LINE_LOOP):Ft.setMode(U.LINE_STRIP)}else H.isPoints?Ft.setMode(U.POINTS):H.isSprite&&Ft.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))Ft.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Nn=H._multiDrawStarts,ke=H._multiDrawCounts,Gn=H._multiDrawCount,At=Re?y.get(Re).bytesPerElement:1,Ss=Je.get(G).currentProgram.getUniforms();for(let Un=0;Un<Gn;Un++)Ss.setValue(U,"_gl_DrawID",Un),Ft.render(Nn[Un]/At,ke[Un])}else if(H.isInstancedMesh)Ft.renderInstances(ze,en,H.count);else if(X.isInstancedBufferGeometry){let Nn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ke=Math.min(X.instanceCount,Nn);Ft.renderInstances(ze,en,ke)}else Ft.render(ze,en)};function rp(b,N,X,G){Y!==null&&b.isNodeMaterial&&Y.setObject(G,b),jt===!0&&Q.setState(b,X,!1),b.transparent===!0&&b.side===qn&&b.forceSinglePass===!1?(b.side=Wn,b.needsUpdate=!0,oo(b,N,G),b.side=rs,b.needsUpdate=!0,oo(b,N,G),b.side=qn):oo(b,N,G)}this.compile=function(b,N,X=null){X===null&&(X=b),Y!==null&&Y.renderStart(b,N,X),T=K.get(X),T.init(N),M.push(T),X.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),b!==X&&b.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),Y!==null&&Y.updateLights(T.state.lightsArray),gi=this.localClippingEnabled,jt=Q.init(this.clippingPlanes,gi),jt===!0&&Q.setGlobalState(this.clippingPlanes,N),Y!==null&&de.render(T.state.shadowsArray,X,N);let G=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ge=H.material;if(ge)if(Array.isArray(ge))for(let Oe=0;Oe<ge.length;Oe++){let xe=ge[Oe];rp(xe,X,N,H),G.add(xe)}else rp(ge,X,N,H),G.add(ge)}),T=M.pop(),Y!==null&&Y.renderEnd(),G},this.compileAsync=function(b,N,X=null){let G=this.compile(b,N,X);return new Promise(H=>{function ge(){if(G.forEach(function(Oe){let Re=Je.get(Oe).currentProgram;(Re===void 0||Re.isReady())&&G.delete(Oe)}),G.size===0){H(b);return}setTimeout(ge,10)}Yt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Lu=null;function Ax(b){Lu&&Lu(b)}function sp(){bs.stop()}function ap(){bs.start()}let bs=new $m;bs.setAnimationLoop(Ax),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(b){Lu=b,oe.setAnimationLoop(b),b===null?bs.stop():bs.start()},oe.addEventListener("sessionstart",sp),oe.addEventListener("sessionend",ap),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;Y!==null&&Y.renderStart(b,N);let X=oe.enabled===!0&&oe.isPresenting===!0,G=O!==null&&(ie===null||X)&&O.begin(D,ie);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(D,b,N,ie),T=K.get(b,M.length),T.init(N),T.state.textureUnits=nt.getTextureUnits(),M.push(T),Xt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?wn.setFromArrayCamera(N):mt.setFromProjectionMatrix(Xt,bi,N.reversedDepth),gi=this.localClippingEnabled,jt=Q.init(this.clippingPlanes,gi),C=me.get(b,g.length),C.init(),g.push(C),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Oe=D.xr.getDepthSensingMesh();Oe!==null&&Du(Oe,N,-1/0,D.sortObjects)}Du(b,N,0,D.sortObjects),C.finish(),Y!==null&&Y.updateLights(T.state.lightsArray),D.sortObjects===!0&&C.sort(et,Qt),xi=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,xi&&Ne.addToRenderList(C,b),this.info.autoReset===!0&&this.info.reset(),jt===!0&&Q.beginShadows();let H=T.state.shadowsArray;if(de.render(H,b,N),jt===!0&&Q.endShadows(),(G&&O.hasRenderPass())===!1){let Oe=C.opaque,xe=C.transmissive;if(T.setupLights(),N.isArrayCamera){let Re=N.cameras;if(xe.length>0)for(let We=0,Ke=Re.length;We<Ke;We++){let gt=Re[We];lp(Oe,xe,b,gt)}xi&&Ne.render(b);for(let We=0,Ke=Re.length;We<Ke;We++){let gt=Re[We];op(C,b,gt,gt.viewport)}}else xe.length>0&&lp(Oe,xe,b,N),xi&&Ne.render(b),op(C,b,N)}ie!==null&&q===0&&(nt.updateMultisampleRenderTarget(ie),nt.updateRenderTargetMipmap(ie)),G&&O.end(D),b.isScene===!0&&b.onAfterRender(D,b,N),ye.resetDefaultState(),Z=-1,re=null,M.pop(),M.length>0?(T=M[M.length-1],nt.setTextureUnits(T.state.textureUnits),jt===!0&&Q.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,Y!==null&&Y.renderEnd()};function Du(b,N,X,G){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Oe=N.isArrayCamera?wn:mt;if(!b.frustumCulled||b.intersectsFrustum(Oe)){G&&Mn.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Xt);let xe=se.update(b),Re=b.material;Re.visible&&C.push(b,xe,Re,X,Mn.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let Oe=N.isArrayCamera?wn:mt;if(!b.frustumCulled||b.intersectsFrustum(Oe)){let xe=se.update(b),Re=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Mn.copy(b.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Mn.copy(xe.boundingSphere.center)),Mn.applyMatrix4(b.matrixWorld).applyMatrix4(Xt)),Array.isArray(Re)){let We=xe.groups;for(let Ke=0,gt=We.length;Ke<gt;Ke++){let ze=We[Ke],ht=Re[ze.materialIndex];ht&&ht.visible&&C.push(b,xe,ht,X,Mn.z,ze,N)}}else Re.visible&&C.push(b,xe,Re,X,Mn.z,null,N)}}}let ge=b.children;for(let Oe=0,xe=ge.length;Oe<xe;Oe++)Du(ge[Oe],N,X,G)}function op(b,N,X,G){let{opaque:H,transmissive:ge,transparent:Oe}=b;T.setupLightsView(X),jt===!0&&Q.setGlobalState(D.clippingPlanes,X),G&&pe.viewport(Ae.copy(G)),H.length>0&&Dl(H,N,X),ge.length>0&&Dl(ge,N,X),Oe.length>0&&Dl(Oe,N,X),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function lp(b,N,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let ze=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new ci(1,1,{generateMipmaps:!0,type:ze?zi:ui,minFilter:or,samples:Math.max(4,Zt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let ge=T.state.transmissionRenderTarget[G.id],Oe=G.viewport||Ae;ge.setSize(Oe.z*D.transmissionResolutionScale,Oe.w*D.transmissionResolutionScale);let xe=D.getRenderTarget(),Re=D.getActiveCubeFace(),We=D.getActiveMipmapLevel();D.setRenderTarget(ge),D.getClearColor(j),_e=D.getClearAlpha(),_e<1&&D.setClearColor(16777215,.5),D.clear(),xi&&Ne.render(X);let Ke=D.toneMapping;D.toneMapping=ar;let gt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),jt===!0&&Q.setGlobalState(D.clippingPlanes,G),Dl(b,X,G),nt.updateMultisampleRenderTarget(ge),nt.updateRenderTargetMipmap(ge),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ht=0,en=N.length;ht<en;ht++){let kt=N[ht],{object:Ft,geometry:Nn,material:ke,group:Gn}=kt;if(ke.side===qn&&Ft.layers.test(G.layers)){let At=ke.side;ke.side=Wn,ke.needsUpdate=!0,cp(Ft,X,G,Nn,ke,Gn),ke.side=At,ke.needsUpdate=!0,ze=!0}}ze===!0&&(nt.updateMultisampleRenderTarget(ge),nt.updateRenderTargetMipmap(ge))}D.setRenderTarget(xe,Re,We),D.setClearColor(j,_e),gt!==void 0&&(G.viewport=gt),D.toneMapping=Ke}function Dl(b,N,X){let G=N.isScene===!0?N.overrideMaterial:null;for(let H=0,ge=b.length;H<ge;H++){let Oe=b[H],{object:xe,geometry:Re,group:We}=Oe,Ke=Oe.material;Ke.allowOverride===!0&&G!==null&&(Ke=G),xe.layers.test(X.layers)&&cp(xe,N,X,Re,Ke,We)}}function cp(b,N,X,G,H,ge){Y!==null&&H.isNodeMaterial&&Y.setObject(b,H),b.onBeforeRender(D,N,X,G,H,ge),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(D,N,X,G,b,ge),H.transparent===!0&&H.side===qn&&H.forceSinglePass===!1?(H.side=Wn,H.needsUpdate=!0,D.renderBufferDirect(X,N,G,H,b,ge),H.side=rs,H.needsUpdate=!0,D.renderBufferDirect(X,N,G,H,b,ge),H.side=qn):D.renderBufferDirect(X,N,G,H,b,ge),b.onAfterRender(D,N,X,G,H,ge)}function hp(b){let N=0;for(let X of b)X.texture!==null&&N++;return N}function oo(b,N,X){N.isScene!==!0&&(N=si);let G=Je.get(b),H=T.state.lights,ge=T.state.shadowsArray,Oe=H.state.version,xe=ne.getParameters(b,H.state,ge,N,X,T.state.lightProbeGridArray),Re=ne.getProgramCacheKey(xe),We=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Ke=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=A.get(b.envMap||G.environment,Ke),G.envMapRotation=G.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,We===void 0&&(b.addEventListener("dispose",lt),We=new Map,G.programs=We,G.programVariants=new Map);let gt=We.get(Re);if(gt!==void 0){if(G.currentProgram===gt&&G.lightsStateVersion===Oe)return fp(b,xe),gt}else xe.uniforms=ne.getUniforms(b),Y!==null&&b.isNodeMaterial&&Y.build(b,X,xe),b.onBeforeCompile(xe,D),gt=ne.acquireProgram(xe,Re),We.set(Re,gt),G.uniforms=xe.uniforms;let ze=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ze.clippingPlanes=Q.uniform),fp(b,xe),G.needsLights=Ix(b),G.lightsStateVersion=Oe,G.needsLights&&(ze.ambientLightColor.value=H.state.ambient,ze.sunLights.value=H.state.sun,ze.sunLightShadows.value=H.state.sunShadow,ze.directionalLights.value=H.state.directional,ze.directionalLightShadows.value=H.state.directionalShadow,ze.spotLights.value=H.state.spot,ze.spotLightShadows.value=H.state.spotShadow,ze.rectAreaLights.value=H.state.rectArea,ze.ltc_1.value=H.state.rectAreaLTC1,ze.ltc_2.value=H.state.rectAreaLTC2,ze.pointLights.value=H.state.point,ze.pointLightShadows.value=H.state.pointShadow,ze.hemisphereLights.value=H.state.hemi,ze.sunShadowMatrix.value=H.state.sunShadowMatrix,ze.sunShadowCascade.value=H.state.sunShadowCascade,ze.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ze.spotLightMatrix.value=H.state.spotLightMatrix,ze.spotLightMap.value=H.state.spotLightMap,ze.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=hp(T.state.lightProbeGridArray),G.currentProgram=gt,G.uniformsList=null,gt}function Ex(b,N,X,G,H){let ge=Je.get(b),Oe=ge.currentProgram.id+","+G+","+H,xe=ge.programVariants.get(Oe);return xe===void 0?(xe=oo(b,N,X),ge.programVariants.set(Oe,xe)):(ge.currentProgram=xe,ge.uniformsList=null,ge.outputColorSpace=G,ge.toneMapping=H),xe}function up(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Fa.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function fp(b,N){let X=Je.get(b);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Rx(b,N,X,G,H){N.isScene!==!0&&(N=si),nt.resetTextureUnits();let ge=N.fog,Oe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,xe=ie===null?D.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ut.workingColorSpace,Re=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,We=A.get(G.envMap||Oe,Re),Ke=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,gt=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ze=!!X.morphAttributes.position,ht=!!X.morphAttributes.normal,en=!!X.morphAttributes.color,kt=ar;G.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(kt=D.toneMapping);let Ft=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Nn=Ft!==void 0?Ft.length:0,ke=Je.get(G),Gn=T.state.lights;if(jt===!0&&(gi===!0||b!==re)){let Bt=b===re&&G.id===Z;Q.setState(G,b,Bt)}let At=!1,Ss=!1;G.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Gn.state.version||H.isBatchedMesh&&ke.batching===!1||!H.isBatchedMesh&&ke.batching===!0||H.isBatchedMesh&&ke.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&ke.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&ke.instancing===!1||!H.isInstancedMesh&&ke.instancing===!0||H.isSkinnedMesh&&ke.skinning===!1||!H.isSkinnedMesh&&ke.skinning===!0||H.isInstancedMesh&&ke.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ke.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ke.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ke.instancingMorph===!1&&H.morphTexture!==null||ke.envMap!==We||G.fog===!0&&ke.fog!==ge||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Q.numPlanes||ke.numIntersection!==Q.numIntersection)||ke.vertexAlphas!==Ke||ke.vertexTangents!==gt||ke.morphTargets!==ze||ke.morphNormals!==ht||ke.morphColors!==en||ke.morphTargetsCount!==Nn||ke.numLightProbeGrids!==hp(T.state.lightProbeGridArray)?At=!0:(ke.outputColorSpace!==xe||ke.toneMapping!==kt)&&(Ss=!0):(At=!0,ke.__version=G.version);let Un=ke.currentProgram;(At===!0||Ss===!0)&&(Un=Ss===!0?Ex(G,N,H,xe,kt):oo(G,N,H),Y&&G.isNodeMaterial&&Y.onUpdateProgram(G,Un,ke));let Nl=!1,Yr=!1,ws=!1,yt=Un.getUniforms(),vn=ke.uniforms;if(pe.useProgram(Un.program)&&(Nl=!0,Yr=!0,ws=!0),G.id!==Z&&(Z=G.id,Yr=!0),Nl||re!==b){pe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),yt.setValue(U,"projectionMatrix",b.projectionMatrix),yt.setValue(U,"viewMatrix",b.matrixWorldInverse);let un=yt.map.cameraPosition;un!==void 0&&un.setValue(U,Pi.setFromMatrixPosition(b.matrixWorld)),Zt.logarithmicDepthBuffer&&yt.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&yt.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),re!==b&&(re=b,Yr=!0,ws=!0)}if(ke.needsLights&&(Gn.state.sunShadowMap.length>0&&yt.setValue(U,"sunShadowMap",Gn.state.sunShadowMap,nt),Gn.state.directionalShadowMap.length>0&&yt.setValue(U,"directionalShadowMap",Gn.state.directionalShadowMap,nt),Gn.state.spotShadowMap.length>0&&yt.setValue(U,"spotShadowMap",Gn.state.spotShadowMap,nt),Gn.state.pointShadowMap.length>0&&yt.setValue(U,"pointShadowMap",Gn.state.pointShadowMap,nt)),H.isSkinnedMesh){yt.setOptional(U,H,"bindMatrix"),yt.setOptional(U,H,"bindMatrixInverse");let Bt=H.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),yt.setValue(U,"boneTexture",Bt.boneTexture,nt))}H.isBatchedMesh&&(yt.setOptional(U,H,"batchingTexture"),yt.setValue(U,"batchingTexture",H._matricesTexture,nt),yt.setOptional(U,H,"batchingIdTexture"),yt.setValue(U,"batchingIdTexture",H._indirectTexture,nt),yt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&yt.setValue(U,"batchingColorTexture",H._colorsTexture,nt));let Di=X.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&L.update(H,X,Un),(Yr||ke.receiveShadow!==H.receiveShadow)&&(ke.receiveShadow=H.receiveShadow,yt.setValue(U,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(vn.envMapIntensity.value=N.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=sS()),Yr){if(yt.setValue(U,"toneMappingExposure",D.toneMappingExposure),ke.needsLights&&Cx(vn,ws),ge&&G.fog===!0&&ue.refreshFogUniforms(vn,ge),ue.refreshMaterialUniforms(vn,G,Se,He,T.state.transmissionRenderTarget[b.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Bt=E,un=0;for(let $i of T.state.lightProbeGridArray)$i.texture!==null&&(Bt.textures[un]=$i.texture,Bt.min[un]=$i.boundingBox.min,Bt.max[un]=$i.boundingBox.max,Bt.resolution[un]=$i.resolution,Bt.intensity[un]=$i.intensity,un++);for(let $i in Bt)Bt[$i].length=un;vn.probesSH.value=Bt.textures,vn.probesMin.value=Bt.min,vn.probesMax.value=Bt.max,vn.probesResolution.value=Bt.resolution,vn.probesIntensity.value=Bt.intensity}Fa.upload(U,up(ke),vn,nt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Fa.upload(U,up(ke),vn,nt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&yt.setValue(U,"center",H.center),yt.setValue(U,"modelViewMatrix",H.modelViewMatrix),yt.setValue(U,"normalMatrix",H.normalMatrix),yt.setValue(U,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let Bt=G.uniformsGroups;for(let un=0,$i=Bt.length;un<$i;un++){let pp=Bt[un];we.update(pp,Un),we.bind(pp,Un)}}return Un}function Cx(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Ix(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(b,N,X){let G=Je.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Je.get(b.texture).__webglTexture=N,Je.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let X=Je.get(b);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,X=0){ie=b,ee=N,q=X;let G=null,H=!1,ge=!1;if(b){let xe=Je.get(b);if(xe.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(U.FRAMEBUFFER,xe.__webglFramebuffer),Ae.copy(b.viewport),Le.copy(b.scissor),rt=b.scissorTest,pe.viewport(Ae),pe.scissor(Le),pe.setScissorTest(rt),Z=-1;return}else if(xe.__webglFramebuffer===void 0)nt.setupRenderTarget(b);else if(xe.__hasExternalTextures)nt.rebindTextures(b,Je.get(b.texture).__webglTexture,Je.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ke=b.depthTexture;if(xe.__boundDepthTexture!==Ke){if(Ke!==null&&Je.has(Ke)&&(b.width!==Ke.image.width||b.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(b)}}let Re=b.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ge=!0);let We=Je.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(We[N])?G=We[N][X]:G=We[N],H=!0):b.samples>0&&nt.useMultisampledRTT(b)===!1?G=Je.get(b).__webglMultisampledFramebuffer:Array.isArray(We)?G=We[X]:G=We,Ae.copy(b.viewport),Le.copy(b.scissor),rt=b.scissorTest}else Ae.copy(qe).multiplyScalar(Se).round(),Le.copy(St).multiplyScalar(Se).round(),rt=Ut;if(X!==0&&(G=k),pe.bindFramebuffer(U.FRAMEBUFFER,G)&&pe.drawBuffers(b,G),pe.viewport(Ae),pe.scissor(Le),pe.setScissorTest(rt),H){let xe=Je.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,X)}else if(ge){let xe=N;for(let Re=0;Re<b.textures.length;Re++){let We=Je.get(b.textures[Re]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Re,We.__webglTexture,X,xe)}}else if(b!==null&&X!==0){let xe=Je.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xe.__webglTexture,X)}Z=-1};function dp(b){let N=Je.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=Zt.textureFormatReadable(b.format),N.__typeReadable=Zt.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,X,G,H,ge,Oe,xe=0){if(!(b&&b.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Je.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Oe!==void 0&&(Re=Re[Oe]),Array.isArray(Re)&&(Re=Re[0]),Re){let We=pe.getBoundFramebuffer(U.READ_FRAMEBUFFER);pe.bindFramebuffer(U.READ_FRAMEBUFFER,Re);try{let Ke=b.textures[xe],gt=Ke.format,ze=Ke.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let ht=dp(Ke);if(ht.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-G&&X>=0&&X<=b.height-H&&U.readPixels(N,X,G,H,le.convert(gt),le.convert(ze),ge)}finally{pe.bindFramebuffer(U.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(b,N,X,G,H,ge,Oe,xe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Je.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Oe!==void 0&&(Re=Re[Oe]),Array.isArray(Re)&&(Re=Re[0]),Re)if(N>=0&&N<=b.width-G&&X>=0&&X<=b.height-H){let We=pe.getBoundFramebuffer(U.READ_FRAMEBUFFER);pe.bindFramebuffer(U.READ_FRAMEBUFFER,Re);let Ke=b.textures[xe],gt=Ke.format,ze=Ke.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let ht=dp(Ke);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,en),U.bufferData(U.PIXEL_PACK_BUFFER,ge.byteLength,U.STREAM_READ),U.readPixels(N,X,G,H,le.convert(gt),le.convert(ze),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(U.READ_FRAMEBUFFER,We);let kt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wm(U,kt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,en),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ge),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(en),U.deleteSync(kt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,X=0){let G=Math.pow(2,-X),H=Math.floor(b.image.width*G),ge=Math.floor(b.image.height*G),Oe=N!==null?N.x:0,xe=N!==null?N.y:0;nt.setTexture2D(b,0),pe.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Oe,xe,H,ge),pe.unbindTexture()},this.copyTextureToTexture=function(b,N,X=null,G=null,H=0,ge=0){let Oe,xe,Re,We,Ke,gt,ze,ht,en,kt=b.isCompressedTexture?b.mipmaps[ge]:b.image;if(X!==null)Oe=X.max.x-X.min.x,xe=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,We=X.min.x,Ke=X.min.y,gt=X.isBox3?X.min.z:0;else{let yt=Math.pow(2,-H);Oe=Math.floor(b.width*yt),xe=Math.floor(b.height*yt),b.isDataArrayTexture?Re=kt.depth:b.isData3DTexture?Re=Math.floor(kt.depth*yt):Re=1,We=0,Ke=0,gt=0}G!==null?(ze=G.x,ht=G.y,en=G.z):(ze=0,ht=0,en=0);let Ft=le.convert(N.format),Nn=le.convert(N.type),ke;N.isData3DTexture?(nt.setTexture3D(N,0),ke=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(nt.setTexture2DArray(N,0),ke=U.TEXTURE_2D_ARRAY):(nt.setTexture2D(N,0),ke=U.TEXTURE_2D),pe.activeTexture(U.TEXTURE0),pe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),pe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pe.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let Gn=pe.getParameter(U.UNPACK_ROW_LENGTH),At=pe.getParameter(U.UNPACK_IMAGE_HEIGHT),Ss=pe.getParameter(U.UNPACK_SKIP_PIXELS),Un=pe.getParameter(U.UNPACK_SKIP_ROWS),Nl=pe.getParameter(U.UNPACK_SKIP_IMAGES);pe.pixelStorei(U.UNPACK_ROW_LENGTH,kt.width),pe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,kt.height),pe.pixelStorei(U.UNPACK_SKIP_PIXELS,We),pe.pixelStorei(U.UNPACK_SKIP_ROWS,Ke),pe.pixelStorei(U.UNPACK_SKIP_IMAGES,gt);let Yr=b.isDataArrayTexture||b.isData3DTexture,ws=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let yt=Je.get(b),vn=Je.get(N),Di=Je.get(yt.__renderTarget),Bt=Je.get(vn.__renderTarget);pe.bindFramebuffer(U.READ_FRAMEBUFFER,Di.__webglFramebuffer),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let un=0;un<Re;un++)Yr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Je.get(b).__webglTexture,H,gt+un),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Je.get(N).__webglTexture,ge,en+un)),U.blitFramebuffer(We,Ke,We+Oe,Ke+xe,ze,ht,ze+Oe,ht+xe,U.DEPTH_BUFFER_BIT,U.NEAREST);pe.bindFramebuffer(U.READ_FRAMEBUFFER,null),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Je.has(b)){let yt=Je.get(b),vn=Je.get(N);pe.bindFramebuffer(U.READ_FRAMEBUFFER,W),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,J);for(let Di=0;Di<Re;Di++)Yr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.__webglTexture,H,gt+Di):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,H),ws?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,vn.__webglTexture,ge,en+Di):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vn.__webglTexture,ge),H!==0?U.blitFramebuffer(We,Ke,We+Oe,Ke+xe,ze,ht,ze+Oe,ht+xe,U.COLOR_BUFFER_BIT,U.NEAREST):ws?U.copyTexSubImage3D(ke,ge,ze,ht,en+Di,We,Ke,Oe,xe):U.copyTexSubImage2D(ke,ge,ze,ht,We,Ke,Oe,xe);pe.bindFramebuffer(U.READ_FRAMEBUFFER,null),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ws?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(ke,ge,ze,ht,en,Oe,xe,Re,Ft,Nn,kt.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(ke,ge,ze,ht,en,kt.width,kt.height,Re,Ft,kt.data):U.texSubImage3D(ke,ge,ze,ht,en,Oe,xe,Re,Ft,Nn,kt):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ge,ze,ht,Oe,xe,Ft,Nn,kt.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ge,ze,ht,kt.width,kt.height,Ft,kt.data):U.texSubImage2D(U.TEXTURE_2D,ge,ze,ht,Oe,xe,Ft,Nn,kt);pe.pixelStorei(U.UNPACK_ROW_LENGTH,Gn),pe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,At),pe.pixelStorei(U.UNPACK_SKIP_PIXELS,Ss),pe.pixelStorei(U.UNPACK_SKIP_ROWS,Un),pe.pixelStorei(U.UNPACK_SKIP_IMAGES,Nl),ge===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(ke),pe.unbindTexture()},this.initRenderTarget=function(b){Je.get(b).__webglFramebuffer===void 0&&nt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?nt.setTextureCube(b,0):b.isData3DTexture?nt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?nt.setTexture2DArray(b,0):nt.setTexture2D(b,0),pe.unbindTexture()},this.resetState=function(){ee=0,q=0,ie=null,pe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var di=Uint8Array,Ba=Uint16Array,aS=Int32Array,o0=new di([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),l0=new di([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),oS=new di([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),c0=function(n,e){for(var t=new Ba(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new aS(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},h0=c0(o0,2),u0=h0.b,lS=h0.r;u0[28]=258,lS[258]=28;var f0=c0(l0,0),cS=f0.b,nE=f0.r,od=new Ba(32768);for(Et=0;Et<32768;++Et)Lr=(Et&43690)>>1|(Et&21845)<<1,Lr=(Lr&52428)>>2|(Lr&13107)<<2,Lr=(Lr&61680)>>4|(Lr&3855)<<4,od[Et]=((Lr&65280)>>8|(Lr&255)<<8)>>1;var Lr,Et,Wo=(function(n,e,t){for(var i=n.length,r=0,s=new Ba(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new Ba(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Ba(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],f=e-n[r],u=a[n[r]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)o[od[u]>>l]=c}else for(o=new Ba(i),r=0;r<i;++r)n[r]&&(o[r]=od[a[n[r]-1]++]>>15-n[r]);return o}),qo=new di(288);for(Et=0;Et<144;++Et)qo[Et]=8;var Et;for(Et=144;Et<256;++Et)qo[Et]=9;var Et;for(Et=256;Et<280;++Et)qo[Et]=7;var Et;for(Et=280;Et<288;++Et)qo[Et]=8;var Et,d0=new di(32);for(Et=0;Et<32;++Et)d0[Et]=5;var Et;var hS=Wo(qo,9,1);var uS=Wo(d0,5,1),sd=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Vi=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},ad=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},fS=function(n){return(n+7)/8|0},dS=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new di(n.subarray(e,t))};var pS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Gi=function(n,e,t){var i=new Error(e||pS[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Gi),!t)throw i;return i},mS=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new di(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new di(r*3));var c=function(qe){var St=t.length;if(qe>St){var Ut=new di(Math.max(St*2,qe));Ut.set(t),t=Ut}},f=e.f||0,u=e.p||0,h=e.b||0,m=e.l,v=e.d,S=e.m,x=e.n,d=r*8;do{if(!m){f=Vi(n,u,1);var w=Vi(n,u+1,3);if(u+=3,w)if(w==1)m=hS,v=uS,S=9,x=5;else if(w==2){var T=Vi(n,u,31)+257,g=Vi(n,u+10,15)+4,M=T+Vi(n,u+5,31)+1;u+=14;for(var O=new di(M),D=new di(19),F=0;F<g;++F)D[oS[F]]=Vi(n,u+F*3,7);u+=g*3;for(var Y=sd(D),k=(1<<Y)-1,W=Wo(D,Y,1),F=0;F<M;){var J=W[Vi(n,u,k)];u+=J&15;var P=J>>4;if(P<16)O[F++]=P;else{var ee=0,q=0;for(P==16?(q=3+Vi(n,u,3),u+=2,ee=O[F-1]):P==17?(q=3+Vi(n,u,7),u+=3):P==18&&(q=11+Vi(n,u,127),u+=7);q--;)O[F++]=ee}}var ie=O.subarray(0,T),Z=O.subarray(T);S=sd(ie),x=sd(Z),m=Wo(ie,S,1),v=Wo(Z,x,1)}else Gi(1);else{var P=fS(u)+4,E=n[P-4]|n[P-3]<<8,C=P+E;if(C>r){l&&Gi(0);break}o&&c(h+E),t.set(n.subarray(P,C),h),e.b=h+=E,e.p=u=C*8,e.f=f;continue}if(u>d){l&&Gi(0);break}}o&&c(h+131072);for(var re=(1<<S)-1,Ae=(1<<x)-1,Le=u;;Le=u){var ee=m[ad(n,u)&re],rt=ee>>4;if(u+=ee&15,u>d){l&&Gi(0);break}if(ee||Gi(2),rt<256)t[h++]=rt;else if(rt==256){Le=u,m=null;break}else{var j=rt-254;if(rt>264){var F=rt-257,_e=o0[F];j=Vi(n,u,(1<<_e)-1)+u0[F],u+=_e}var De=v[ad(n,u)&Ae],He=De>>4;De||Gi(3),u+=De&15;var Z=cS[He];if(He>3){var _e=l0[He];Z+=ad(n,u)&(1<<_e)-1,u+=_e}if(u>d){l&&Gi(0);break}o&&c(h+131072);var Se=h+j;if(h<Z){var et=s-Z,Qt=Math.min(Z,Se);for(et+h<0&&Gi(3);h<Qt;++h)t[h]=i[et+h]}for(;h<Se;++h)t[h]=t[h-Z]}}e.l=m,e.p=Le,e.b=h,e.f=f,m&&(f=1,e.m=S,e.d=v,e.n=x)}while(!f);return h!=t.length&&a?dS(t,0,h):t.subarray(0,h)};var gS=new di(0);var xS=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Gi(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},vS=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Ch(n,e){var t=xS(n);return t+8>n.length&&Gi(6,"invalid gzip data"),mS(n.subarray(t,-8),{i:2},e&&e.out||new di(vS(n)),e&&e.dictionary)}var _S=typeof TextDecoder<"u"&&new TextDecoder,yS=0;try{_S.decode(gS,{stream:!0}),yS=1}catch{}async function ur(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let c=await a.blob();return clearTimeout(r),c}let o=[],l=a.body.getReader();for(;;){let{done:c,value:f}=await l.read();if(c)break;s(),o.push(f)}return clearTimeout(r),new Blob(o,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(o=>setTimeout(o,500*t))}}}function Ih(n){let e=document.querySelector("#load");e.classList.remove("gone"),e.innerHTML=`<p>${n}</p>`,e.style.pointerEvents="auto",e.onclick=()=>location.reload()}ut.enabled=!1;var Dr=document.querySelector("canvas"),En=(()=>{try{return new Ah({canvas:Dr,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw Ih("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();En.outputColorSpace=Cs;var Rt=new vo,be=new Hn(66,.5,.012,60);be.rotation.order="YXZ";Rt.add(be);var pi=(n=0,e=0,t=0)=>new z(n,e,t),Pe={lamp:{value:pi()},corr:{value:pi()},moon:{value:pi()},tube:{value:pi()},spill:{value:pi()},amb:{value:pi()},lampAt:{value:pi(1.162,1.07,.292)},torchAt:{value:pi()},torchTo:{value:pi(0,0,-1)},torch:{value:0},time:{value:0},eye:{value:pi()},feet:{value:new z(-3,-3,0)},gap:{value:0},sil:{value:new z(9,0,.1)},glow:{value:pi(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},dawn:{value:0},away:{value:pi(1,1,0)},res:{value:new z(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},Lh=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare;
`,Dh=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.22,.86,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.052-.03*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,Nh=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
#ifdef MORPH
in vec3 pos2,nor2;uniform float blend;
#endif
#ifdef RAVI_SIT
uniform vec2 gaze,expression;
#endif
out vec3 P,N,O;out vec2 T;out vec4 S;
void main(){vec3 p=position,n=normal;
#ifdef MORPH
p=mix(p,pos2,blend);n=normalize(mix(n,nor2,blend));
#endif
#ifdef RAVI_SIT
// The packed seated mesh includes the eyes and mouth. Work in face-local metres
// before turning the neck, so the expression stays attached at every angle.
vec3 upFace=vec3(-.063,.996,.067), sideFace=vec3(.684,.092,-.724);
vec3 offset=p-vec3(.21935,.70285,.2398);
float side=abs(dot(offset,sideFace)), height=dot(offset,upFace);
float depth=dot(offset,vec3(.727,0.,.687));
float eyes=(1.-smoothstep(.014,.023,abs(side-.029)))*
           (1.-smoothstep(.007,.019,abs(height)))*smoothstep(-.008,.008,depth);
p-=upFace*(height+.002)*eyes*expression.x;
float jaw=(1.-smoothstep(.025,.064,side))*smoothstep(-.035,.012,depth)*
          smoothstep(.059,.072,-height)*(1.-smoothstep(.099,.146,-height));
p-=vec3(.001,.010,.002)*jaw*expression.y;
// In seated hip coordinates, blend up the neck and exclude the raised hand.
vec3 neck=vec3(.145,.57,.164);
float weight=smoothstep(.51,.625,p.y)*(1.-smoothstep(.30,.365,p.z));
vec2 a=gaze*weight;
mat2 nod=mat2(cos(a.y),sin(a.y),-sin(a.y),cos(a.y));
mat2 turn=mat2(cos(a.x),-sin(a.x),sin(a.x),cos(a.x));
p-=neck;p.yz=nod*p.yz;p.xz=turn*p.xz;p+=neck;
n.yz=nod*n.yz;n.xz=turn*n.xz;
#endif
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,bS=Lh+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Dh+`
float tube1(float x,float t){return smoothstep(.75+.22*t,.25,abs(x));}   // water draws a light out towards whoever looks at it
float box(vec2 p,vec2 c,vec2 h,float s){vec2 q=(abs(p-c)-h)/s;return smoothstep(1.,-1.,q.x)*smoothstep(1.,-1.,q.y);}
void main(){
  vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;
  vec3 V=eye-P;float dist=length(V);V/=dist;
#ifdef VCOL
  vec3 alb=S.rgb;float rough=.80,det=.12,kind=0.;
#else
  vec4 tx=texture(tCol,T);vec3 alb=tx.rgb*tx.rgb;float rough=S.r,det=S.g,kind=S.b*3.;
#ifdef PIC
  if(tx.a<.35)discard;rough=.75;det=0.;if(pic>.5&&!gl_FrontFacing)alb=pic>1.5?vec3(.05,.055,.045):vec3(.52,.47,.34);
#endif
#endif
  // close-up grain that the baked colour is too coarse to hold
  vec3 a=abs(normalize(cross(dFdx(O),dFdy(O))));vec2 uvd=a.x>a.y&&a.x>a.z?O.zy:a.y>a.z?O.xz:O.xy;
  float scale=kind<.5?1.7:kind<1.5?11.:kind<2.5?2.6:1.5;if(kind>2.5&&a.y>a.x&&a.y>a.z)uvd=uvd.yx;vec4 dt=texture(tDet,uvd*scale);
  float h=kind<.5?dt.r:kind<1.5?dt.g:kind<2.5?dt.b:dt.a;float near=smoothstep(7.,1.,dist)*smoothstep(.07,.36,dist);
  if(kind>.5&&kind<1.5)near*=smoothstep(3.2,.6,dist);alb*=1.+(h-.5)*(kind>2.5?.55:.95)*det*(.3+.7*near)*smoothstep(.02,.30,dist);
  vec3 dx=dFdx(P),dy=dFdy(P);float hx=dFdx(h),hy=dFdy(h);vec3 r1=cross(dy,n),r2=cross(n,dx);float dd=dot(dx,r1);
  vec3 bn=normalize(abs(dd)*n-(kind>2.5?.0008:kind>1.5?.0016:kind>.5?.0011:.0022)*det*near*sign(dd)*(hx*r1+hy*r2));
  vec3 l1=vec3(0),l2=vec3(0);
#ifndef VCOL
#ifndef PIC
  l1=texture(tL1,T).rgb;l1*=l1*vec3(6.,3.,3.);l2=texture(tL2,T).rgb;l2*=l2*vec3(2.,3.,1.);
#ifdef OUT
  l1.r*=.5;l2.r*=1.5;
#endif
#endif
#endif
  // things that have moved, hands and paper are lit from where the lamps really are
  vec3 toL=lampAt-P;float ld=dot(toL,toL);toL*=inversesqrt(ld);float cone=mix(smoothstep(-.15,.45,toL.y),1.,bare);
  float lv=max(0.,dot(bn,toL)*.8+.2)*cone*1.05/(ld+mix(.035,.11,bare));
  float up=.5+.5*n.y;
  l1=mix(l1,vec3(lv*.30,probe.x*(.6+.4*max(0.,-n.z)),probe.y*(.55+.45*n.z)),live);l2=mix(l2,vec3(probe.z*(.5+.6*up),probe.x*.7*max(0.,-n.z),.75),live);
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
  l1=vec3(l1.r*(.5+probe.z)+probe.z*(.10+.35*max(0.,bn.z*.8+bn.x*.6)),probe.x*(.95*max(0.,-n.z)+.34*max(0.,n.y)+.03),l1.b*.4);l2=vec3(l2.r*.6,0.,.5);alb=mix(vec3(dot(alb,vec3(.3,.5,.2))),alb,.45)*.62;rough*=.72;
#endif
  float ao=l2.z;
  vec3 irr=lamp*l1.r+corr*l1.g+moon*l1.b+tube*l2.r+spill*l2.g+amb*(.25+.75*ao);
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
  spot*=.30;irr*=.72;
#endif
  irr+=vec3(1.,.86,.62)*spot*max(0.,dot(bn,L))/(d2*.55+.35);
  vec3 col=alb*irr;
#ifdef RANGE_VISITOR
  float rim=pow(1.-clamp(dot(n,V),0.,1.),2.);
  col+=flash*vec3(.55,.72,1.)*(.03+.23*rim);
#endif
  // highlights
  float gl=1.-rough;float pw=exp2(2.+gl*8.);vec3 H=normalize(V+toL);float fr=.035+.55*pow(1.-max(0.,dot(bn,V)),5.);
  float k=gl*gl*(pw+2.)*.05;
#ifdef FIG
  k*=.22;   // rain on skin, not varnish
#endif
#ifndef OUT
  col+=lamp*min(l1.r,mix(2.,.55,live))*pow(max(0.,dot(bn,H)),pw)*k*mix(.5,1.,fr);
#endif
  H=normalize(V+L);col+=vec3(1.,.86,.62)*spot*pow(max(0.,dot(bn,H)),pw)*k*.5/(d2*.6+.35);
#ifdef OUT
  // rain blows in over the parapet: wet cement holds the tubes upside down
  if(P.y<.02&&n.y>.5){vec3 Q=reflect(-V,normalize(n+(bn-n)*.55));float w=smoothstep(-.75,-1.75,P.z+.55*(dt.r-.5)+.35*(texture(tDet,P.xz*.23).r-.5)),f=(.05+.95*pow(1.-max(0.,dot(n,V)),4.))*w;
    float t=2.75/max(.02,Q.y),s=.05+.03*t;vec2 q=(P+Q*t).xz;
    col=mix(col,col*.55,w);col+=f*4.*smoothstep(.09+s,0.,abs(q.y+1.72))*(corr*(tube1(q.x+2.,t)+tube1(q.x-.62,t))+vec3(.80,1.,.76)*(away.x*tube1(q.x+6.9,t)+away.y*tube1(q.x+12.,t)));}
#elif !defined(HUT)
  // soft reflections of the lit windows and the door in polished surfaces
  vec3 R=reflect(-V,normalize(n+(bn-n)*.28));float rf=(.05+.75*pow(1.-max(0.,dot(n,V)),4.))*gl*gl*2.*(.25+.75*ao);
  if(R.z<-.02&&P.z>.02){float t=-P.z/R.z;vec2 q=(P+R*t).xy;float s=.03+rough*rough*t*.75;
    col+=rf*(glow*(box(q,vec2(1.6,1.78),vec2(.62,.48),s)*.9+box(q,vec2(0.,2.33),vec2(.46,.17),s))*corr*3.2+spill*4.*box(q,vec2(0.,1.04),vec2(.47,1.04),s));}
  if(R.z>.02&&P.z<7.38){float t=(7.4-P.z)/R.z;vec2 q=(P+R*t).xy;float s=.03+rough*rough*t*.75;q.x=abs(q.x);col+=rf*moon*1.1*box(q,vec2(1.3,1.65),vec2(.88,.63),s);}
#endif
  // lying on the floor with the door a hand away: it is only a dark edge
#ifndef HUT
  if(abs(P.z+.02)<.06)col*=smoothstep(.12,.48,dist);
#endif
  col=mix(col,(amb*.35+moon*.02+tube*.03),1.-exp(-dist*.028));
  o=vec4(grade(col*gain),1.);}`,SS=Lh+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Dh+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,wS=Lh+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+Dh+`
const float HX=.35;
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
  else c=mix(c*.5,vec3(.006,.009,.010),smoothstep(t1+.5,t1+.3,el))+corr*.004;
  float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.7;vec2 r=vec2(az*k*7.+el*.35*k,el*.9*k+time*(9.+3.*float(i)));vec2 id=floor(vec2(r.x*2.4,r.y*.55+h(floor(r.x*2.4))*9.));float x=abs(fract(r.x*2.4)-.5);a+=step(.86,h(id.x*3.+id.y*17.+float(i)))*smoothstep(.10,.0,x)*(.5+.5*fract(r.y*.55));}
  c+=a*(vec3(.02,.026,.034)*(moon.b*.4+.1)+corr*(side>0.?0.:.018)+vec3(.12,.15,.2)*flash);
  o=vec4(grade(c),1.);}`,Uh=n=>{let e={};for(let t in Pe)e[t]=Pe[t];return Object.assign(e,n)};function Xn({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:o,out:l=n==="C",hut:c=n==="D"||n==="Q",gain:f=1,probe:u=[.1,.1,.3]}){let h={};i&&(h.FLOOR=1),r&&(h.FIG=1),s&&(h.VCOL=1),a&&(h.PIC=1),o&&(h.MORPH=1),l&&(h.OUT=1),c&&(h.HUT=1),n==="Q"&&(h.HFIG=1);let m=n?Ph[n]:{};return new Ir({glslVersion:os,vertexShader:Nh,fragmentShader:bS,defines:h,side:qn,uniforms:Uh({tCol:{value:e||m.col||null},tL1:{value:m.l1||null},tL2:{value:m.l2||null},live:{value:t},gain:{value:f},pic:{value:0},blend:{value:0},probe:{value:pi(...u)}})})}var MS=()=>new Ir({glslVersion:os,vertexShader:Nh,fragmentShader:SS,side:qn,uniforms:Uh({})}),Xo=n=>new Ir({glslVersion:os,vertexShader:Nh,fragmentShader:wS,side:qn,uniforms:Uh({side:{value:n}})}),Os=(n,e={},t={})=>new Ir({glslVersion:os,vertexShader:Nh,fragmentShader:Lh+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Dh+n,side:qn,uniforms:Uh(e),...t}),Ph={};function m0(n,e){return ur(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new An(t);return i.flipY=!1,i.colorSpace=Mi,i.anisotropy=4,i.needsUpdate=!0,i})}function g0(n){let e=new es(n);return e.colorSpace=Mi,e.anisotropy=8,e.minFilter=or,e}function TS(){let e=new Uint8Array(1048576),t=(()=>{let f=7;return()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296})(),i=f=>{let u=Float32Array.from({length:f*f},t);return(h,m,v=f)=>{h*=f,m*=v;let S=Math.floor(h),x=Math.floor(m),d=h-S,w=m-x;d=d*d*(3-2*d),w=w*w*(3-2*w);let P=(E,C)=>u[(E%f+f)%f+(C%v+v)%v*f];return(P(S,x)*(1-d)+P(S+1,x)*d)*(1-w)+(P(S,x+1)*(1-d)+P(S+1,x+1)*d)*w}},r=i(8),s=i(31),a=i(97),o=i(211),l=i(256);for(let f=0,u=0;f<512;f++)for(let h=0;h<512;h++,u+=4){let m=h/512,v=f/512,S=s(m,v)*.16+a(m,v)*.4+o(m,v)*.44;e[u]=255*Math.min(1,Math.max(0,.5+(S-.5)*1.5+(r(m,v)-.5)*.1));let x=Math.sin(h*Math.PI/2+(f>>1)%2*1.57)*.22+Math.sin(f*Math.PI/2)*.22;e[u+1]=255*Math.min(1,Math.max(0,.5+x+(a(m,v)-.5)*.5+(s(m,v)-.5)*.3)),e[u+2]=255*Math.min(1,Math.max(0,.5+(o(m,v)-.5)*.5+(l(m,v,16)-.5)*.4+(a(m,v)>.84?.3:0))),e[u+3]=255*Math.min(1,Math.max(0,.5+(l(m,v,8)-.5)*.9+(o(m,v,13)-.5)*.5))}let c=new Ia(e,512,512,fi);return c.wrapS=c.wrapT=Ma,c.minFilter=or,c.magFilter=Tn,c.generateMipmaps=!0,c.needsUpdate=!0,c}var he={},Nr={};function Ti(n,e,t,i,r){let s=new rr;return s.setAttribute("position",new _n(n,3)),s.setAttribute("normal",e instanceof Int8Array?new _n(e,4,!0):new _n(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new _n(t,2,!0):new _n(t,2)),i&&s.setAttribute("prop",new _n(i,4,!0)),s.setIndex(new _n(r,1)),s}var x0=n=>n[0]===31&&n[1]===139?Ch(n):n;function v0(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let o=new Uint16Array(t,s+a.pos,a.nv*4),l=new Float32Array(a.nv*3);for(let u=0;u<a.nv;u++)for(let h=0;h<3;h++)l[u*3+h]=a.min[h]+o[u*4+h]/65535*a.ext[h];let c=Ti(l,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni)),f=new ft(c,e(a));f.name=a.name,f.position.set(...a.pivot),f.matrixAutoUpdate=!0,Rt.add(f),he[a.name]=f}return r}async function _0(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([ur(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp"].map(r=>m0(n+r,e))]);return Ph.D={col:i[0],l1:i[1],l2:i[2]},Ph.Q={col:i[3]},v0(x0(new Uint8Array(t)),r=>Xn({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}var p0={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function y0(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";Pe.tDet.value=TS();let s=ur(r+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),x0(new Uint8Array(l)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([l,c,f])=>{let u=await m0(r+f,i);(Ph[l]||={})[c]=u}));let o=v0(await s,l=>l.name in p0?Os(`void main(){o=vec4(grade(${p0[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?Os("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):MS():Xn({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)Nr[l]=o.pics[l]}function pn(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),l=new Uint8Array(r*4).fill(255),c=[];for(let f=0,u=0;f<=i;f++)for(let h=0;h<=t;h++,u++)s.set([(h/t-.5)*n,(.5-f/i)*e,0],u*3),a.set([0,0,1],u*3),o.set([h/t,1-f/i],u*2),f<i&&h<t&&c.push(u,u+t+1,u+1,u+1,u+t+1,u+t+2);return Ti(s,a,o,l,new Uint16Array(c))}function b0(n,e){let t=e.rot,i=new Lt().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var st={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function za(){let n=innerWidth,e=innerHeight;En.setPixelRatio(st.scale),En.setSize(n,e,!1),be.aspect=n/e,be.userData.wide=n>e,Pe.res.value.set(En.domElement.width,En.domElement.height,1),be.updateProjectionMatrix()}function S0(n){if(n>.2||st.lock)return;st.ms+=(n*1e3-st.ms)*.06,st.fps=1e3/st.ms;let e=st.half?36:21.5,t=Math.abs(st.ms-33.3)<1.6;if(st.ms>e){if(st.good=0,++st.bad<46)return;if(st.bad=0,t&&st.step?.at30){st.scale=st.step.scale,st.half=!0,st.step=null,za();return}st.scale>.95?(st.step={scale:st.scale,at30:t},st.scale=Math.max(.9,st.scale*.84),za()):st.half||(st.half=!0,st.ms=33)}else st.bad=0,!st.half&&st.ms<17.4&&st.scale<st.max&&++st.good>600&&(st.good=0,st.scale=Math.min(st.max,st.scale*1.1),za())}function w0(){Object.assign(st,{half:!1,bad:0,good:0,ms:16,step:null})}var{sin:fr,cos:fE,PI:Ur,abs:ld,min:M0,max:Fh,exp:ks,hypot:cd,atan2:T0,asin:A0,sqrt:dE}=Math,dt=(n,e=0,t=1)=>Fh(e,M0(t,n)),wt=n=>(n=dt(n),n*n*(3-2*n)),dr=(n,e,t)=>n+(e-n)*t,vt={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[.5,.5,.5],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},hd=n=>T0(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),ud=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return A0(e[1]/cd(...e))},R={at:"cover",p:new z(...vt.cover.p),yaw:hd(vt.cover),pitch:ud(vt.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new z,lock:0,stepped:0},E0=(n,e)=>{let t=(n-e)%(2*Ur);return e+(t>Ur?t-2*Ur:t<-Ur?t+2*Ur:t)};function Kt(n,e){if(R.at===n&&R.t>=1)return R.ox*=.999,Promise.resolve(!0);R.glance=null;let t=vt[n],i=R.p.clone(),r=new z(...t.p),s=cd(i.x-r.x,i.z-r.z),a=R.yaw+R.ox,o=E0(hd(t),a);if(R.from={a:i,b:r,yaw:a,pitch:R.pitch+R.oy,y1:o,p1:ud(t),mid:null,d:s,fov:R.fov,f1:t.fov||0},t.hut)t.mid&&(R.from.mid=new z(...t.mid));else if(i.z<-.3!=r.z<-.3)R.from.mid=new z(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let l=i.clone().lerp(r,.5);l.x=dr(l.x,.1,Fh(i.z,r.z)>1.9?.9:.25),l.y=Fh(i.y,r.y,1.5),R.from.mid=l}return R.dur=e||dt(.55+s*.62,.6,t.out?3.6:3),R.t=0,R.at=n,R.ox=R.oy=R.vx=R.vy=0,R.stepped=0,R.onArrive?.(!1),new Promise(l=>R.onArrive=l)}function fd(n,e){let t=1.55/innerHeight*1.25;R.vx=n*t,R.vy=e*t,R.ox+=R.vx,R.oy+=R.vy}function nn(n,e,t,i=1){let[r,s,a]=vt[R.at].look,o=r<5,l=E0(T0(-(n-R.p.x),-(t-R.p.z)),R.yaw+R.ox)-R.yaw,c=A0(dt((e-R.p.y)/cd(n-R.p.x,e-R.p.y,t-R.p.z),-1,1))-R.pitch;o&&(l=dt(l,-r*.8,r*.8),c=dt(c,-a*.8,s*.8)),R.glance={yaw:l,pitch:c,k:i,t:o?1.2:3}}function R0(n){let e=vt[R.at];if(R.phase+=n,R.t<1){let d=R.from;R.t=M0(1,R.t+n/R.dur);let w=wt(R.t);if(d.mid){let E=1-w;R.p.set(0,0,0).addScaledVector(d.a,E*E).addScaledVector(d.mid,2*E*w).addScaledVector(d.b,w*w)}else R.p.lerpVectors(d.a,d.b,w);let P=wt(R.t*(d.mid?1.05:1.25));if(R.yaw=dr(d.yaw,d.y1,P),R.pitch=dr(d.pitch,d.p1,wt(R.t*1.1-.1))-(d.d>1?.1*fr(Ur*R.t):0),R.fov=dr(d.fov,d.f1,w),d.d>.8){let E=Fh(1,Math.round(d.d/.68)),C=R.t*E;R.bob=fr(Ur*(C%1))*.026*fr(Ur*dt(R.t*1.15)),Math.floor(C)>R.stepped&&(R.stepped=Math.floor(C),R.onStep?.())}if(R.t===1){let E=R.onArrive;R.onArrive=null,R.bob=0,E?.(!0)}}if(R.glance&&(R.glance.t-=n)<0&&(R.glance=null),R.glance&&!R.grab){let d=R.glance,w=1-ks(-n*2.6*d.k);R.ox+=(d.yaw-R.ox)*w,R.oy+=(d.pitch-R.oy)*w,ld(d.yaw-R.ox)<.03&&(R.glance=null)}if(R.grab)R.glance=null;else{R.ox+=R.vx*n*60*.9,R.oy+=R.vy*n*60*.9;let d=ks(-n*5.2);R.vx*=d,R.vy*=d}let[t,i,r]=e.look,s=1-ks(-n*9),a=t<5?-r:-r-R.pitch,o=t<5?i:i-R.pitch;if(t<5&&ld(R.ox)>t&&(R.ox=dr(R.ox,Math.sign(R.ox)*t,s)),R.oy>o&&(R.oy=dr(R.oy,o,s)),R.oy<a&&(R.oy=dr(R.oy,a,s)),t<5){let d=ks(-n*(R.grab?0:.9));R.ox*=d,R.oy*=d}let l=R.breath,c=R.phase,f=fr(c*1.45)*l,u=fr(c*.61+1)*.6+fr(c*.37)*.4;R.shake*=ks(-n*4.2),R.jolt*=ks(-n*7),R.roll+=(R.rollTo-R.roll)*(1-ks(-n*3));let h=R.shake,m=R.yaw+R.ox+.0065*u+h*.02*fr(c*47),v=R.pitch+R.oy+.0042*f+h*.024*fr(c*53)-R.jolt*.03;be.position.copy(R.p).add(R.extra),be.position.y+=.0042*f-R.bob+h*.006*fr(c*61),be.position.x+=.004*u+fr(Ur*R.stepped)*R.bob,be.rotation.set(v,m,R.roll+.004*u-R.vx*.22,"YXZ");let S=be.aspect>1,x=R.fov||(S?48:dt(66+(.46-be.aspect)*60,60,74));S&&R.fov&&(x=R.fov*.8),ld(be.fov-x)>.01&&(be.fov=x,be.updateProjectionMatrix()),be.updateMatrixWorld(),Pe.eye.value.copy(be.position)}function Ai(n){let e=vt[n];R.at=n,R.t=1,R.p.set(...e.p),R.yaw=hd(e),R.pitch=ud(e),R.ox=R.oy=R.vx=R.vy=R.bob=0,R.fov=e.fov||0,R.roll=R.rollTo=0,R.glance=null,R.onArrive=null,R.extra.set(0,0,0)}var Pt={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new z(0,.4,1),q:new Vt,tips:{},tap:0},Hi,hs,ls;async function D0(){let n=new Uint8Array(await(await ur("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=Ch(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);ls=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=ls.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(ls.poses.length*i*6/4)*4+i*4,ls.tri*3),Hi={},hs={},ls.poses.forEach((l,c)=>{let f=new Int16Array(e,s+c*i*6,i*3),u=new Float32Array(i*3),h=new Float32Array(i*3);for(let m=0;m<i*3;m++)u[m]=f[m]/32767*ls.scale;for(let m=0;m<r.length;m+=3){let v=r[m]*3,S=r[m+1]*3,x=r[m+2]*3,d=u[S]-u[v],w=u[S+1]-u[v+1],P=u[S+2]-u[v+2],E=u[x]-u[v],C=u[x+1]-u[v+1],T=u[x+2]-u[v+2],g=w*T-P*C,M=P*E-d*T,O=d*C-w*E;for(let D of[v,S,x])h[D]+=g,h[D+1]+=M,h[D+2]+=O}for(let m=0;m<i*3;m+=3){let v=Math.hypot(h[m],h[m+1],h[m+2])||1;h[m]/=v,h[m+1]/=v,h[m+2]/=v}Hi[l]=u,hs[l]=h});let a=new Uint8Array(e,s+Math.ceil(ls.poses.length*i*6/4)*4,i*4);[a,r]=AS(a,r),i=a.length/4;let o=Ti(Hi.relax.slice(),hs.relax.slice(),new Float32Array(i*2),a,r);Pt.mesh=new ft(o,Xn({vcol:!0,live:1,probe:[.12,.08,.3]})),Pt.mesh.frustumCulled=!1,Pt.mesh.visible=!1,Pt.tips=ls.tips,Rt.add(Pt.mesh)}function AS(n,e){let t=n.length/4,i=Hi.relax,r=new Map,s=new Int32Array(t),a=new Map,o=[];for(let d=0;d<t;d++){let w=[0,1,2].map(P=>Math.round(i[d*3+P]*2e4)).join();r.has(w)||r.set(w,d),s[d]=r.get(w)}for(let d=0;d<e.length;d+=3)for(let w=0;w<3;w++){let P=e[d+w],E=e[d+(w+1)%3],C=s[P]<s[E]?s[P]+"_"+s[E]:s[E]+"_"+s[P];a.has(C)?a.set(C,null):a.set(C,[P,E])}let l=[...a.values()].filter(Boolean),c=Math.max(...l.map(([d])=>i[d*3+2]));l=l.filter(([d,w])=>i[d*3+2]>c-.05&&i[w*3+2]>c-.05);let f=[...new Set(l.flat())],u=new Map(f.map((d,w)=>[d,w])),h=f.length,m=[[.1,1.12],[.62,1.7]],v=t+h*m.length,S=[...e];l.forEach(([d,w])=>{let P=[d,w],E=C=>C;m.forEach((C,T)=>{let g=D=>t+T*h+u.get(D),M=T?t+(T-1)*h+u.get(d):d,O=T?t+(T-1)*h+u.get(w):w;S.push(O,M,g(d),O,g(d),g(w))})});for(let d in Hi){let w=new Float32Array(v*3),P=new Float32Array(v*3),E=[0,0,0];w.set(Hi[d]),P.set(hs[d]);for(let C of f)for(let T=0;T<3;T++)E[T]+=Hi[d][C*3+T]/h;m.forEach(([C,T],g)=>f.forEach((M,O)=>{let D=(t+g*h+O)*3;for(let F=0;F<3;F++)w[D+F]=E[F]+(Hi[d][M*3+F]-E[F])*(F<2?T:0)+(F===2?C:0),P[D+F]=hs[d][M*3+F]})),Hi[d]=w,hs[d]=P}let x=new Uint8Array(v*4);return x.set(n),m.forEach((d,w)=>f.forEach((P,E)=>x.set(n.subarray(P*4,P*4+4),(t+w*h+E)*4))),[x,new Uint16Array(S)]}var C0=new z,Yo=new z,cs=new z,I0=new Lt,Bs=new z,P0=new z,Oh=new Vt,L0=new z;function mn(n,e,t="i"){Pt.mesh&&(Pt.pose!==e&&(ES(),Pt.pose=e,Pt.blend=0),Pt.target=n,Pt.tip=t,!Pt.on&&Pt.k<.02&&(Pt.k=0,Pt.fresh=!0),Pt.on=!0)}Pt.gripPose=()=>({p:Hi.grip,n:hs.grip});var Wi=()=>{Pt.on=!1},kh,dd;function ES(){let n=Pt.mesh.geometry;kh=n.attributes.position.array.slice(),dd=n.attributes.normal.array.slice()}function N0(n){let e=Pt;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&kh){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,o=a.attributes.position.array,l=a.attributes.normal.array,c=Hi[e.pose],f=hs[e.pose],u=e.blend*e.blend*(3-2*e.blend);for(let h=0;h<o.length;h++)o[h]=kh[h]+(c[h]-kh[h])*u,l[h]=dd[h]+(f[h]-dd[h])*u;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();Bs.copy(t.at),L0.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(be.matrixWorld),t.arm?cs.copy(t.arm):cs.copy(L0).sub(Bs),cs.normalize(),Yo.copy(t.up||be.up),Yo.addScaledVector(cs,-Yo.dot(cs)).normalize(),C0.crossVectors(Yo,cs),I0.makeBasis(C0,Yo,cs),Oh.setFromRotationMatrix(I0);let i=e.tips[e.pose][e.tip];P0.set(i[0],i[1],i[2]).applyQuaternion(Oh),Bs.sub(P0);let r=1-e.k;Bs.addScaledVector(cs,r*.34+e.tap*.035),Bs.y-=r*.16,e.fresh&&(e.pos.copy(Bs),e.q.copy(Oh),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(Bs,s),e.q.slerp(Oh,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var RS={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},F0=[],O0=()=>Promise.all(["photo","photo_alone"].map(async(n,e)=>{F0[e]=await createImageBitmap(await ur(`assets/${n}.jpg`))})),k0=()=>Promise.all(Object.entries(RS).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),U0=11,Ht=()=>(U0=Math.imul(U0,1664525)+1013904223>>>0)/4294967296,Hh="#1b2450";var Vh="#8c2420";function Va(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=Ht()*n,c=Ht()*e,f=(.05+Ht()*.3)*n,u=s.createRadialGradient(l,c,0,l,c,f);u.addColorStop(0,`rgba(${Ht()<.5?"96,70,36":"225,215,185"},${.05*i})`),u.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=u,s.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)s.fillStyle=`rgba(80,55,30,${Ht()*.22})`,s.beginPath(),s.arc(Ht()*n,Ht()*e,Ht()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function Xe(n,e,t,i,r,s="lee",a=Hh,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(s==="form"?0:(Ht()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let l=0;for(let c of e.split(" "))n.globalAlpha=.82+Ht()*.18,n.fillText(c,l,(Ht()-.5)*r*.07),l+=n.measureText(c+" ").width}n.restore()}var Ei=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function Gh(n,e,t,i,r=Hh,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(Ht()+.3)+(a/9%s-s/2)*2);n.stroke()}function zs(n,e,t,i=1,r=Hh,s=1){n.save(),n.translate(e,t),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let a=Math.min(1,i*2.6),o=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*a,-2+20*a),o&&n.lineTo(-5+33*o,18-46*o),n.stroke(),n.restore()}var Rn=768,Zo=1040,md=[Rn,Zo],CS=["CHIN K. S.","GOH B. H.","HAFIZ B. RAHMAN","LEE W. M.","LIM T. K.","RAVI S/O CHANDRAN","TAN J. W.","WEE C. H."],Fr=n=>330+n*62;function Jo(n,e,t=!0){let[i,r]=Va(Rn,Zo);if(t)for(let s of[Rn*.3,Rn*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return Xe(r,n,56,122,40,"form","#22262c"),Xe(r,e,56,164,25,"form","#3b3f45"),Ei(r,50,182,Rn-50,182,4),[i,r]}function B0(n=[],e=!1){let[t,i]=Jo("STRENGTH STATE","BUNK 44    A COY    INF TRG DEPOT, P. TEKONG");return Xe(i,"DATE",56,232,24,"form","#3b3f45"),Xe(i,e?"29 Aug 96":"28 Aug 96",134,232,36),Xe(i,e?"FIRST PARADE":"LAST PARADE",400,232,24,"form","#3b3f45"),Xe(i,e?"0600 h":"2230 h",582,232,36),Xe(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),Xe(i,"PRESENT",596,282,23,"form","#3b3f45"),CS.forEach((r,s)=>{Ei(i,50,Fr(s)+18,Rn-50,Fr(s)+18,1.5,"rgba(40,50,60,.35)"),Xe(i,s+1+"",66,Fr(s),29,"form","#22262c"),Xe(i,"REC "+r,126,Fr(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,Fr(s)-32,40,40)}),Ei(i,50,840,Rn-50,840,4),Xe(i,"STRENGTH",56,898,28,"form","#22262c"),Xe(i,"PRESENT",300,898,28,"form","#22262c"),Xe(i,"ABSENT",540,898,28,"form","#22262c"),Xe(i,"8",212,902,50),Xe(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),Ei(i,250,984,Rn-60,984,1.5),Xe(i,"Lee W. M.",270,974,42),n.forEach((r,s)=>r&&zs(i,650,Fr(s)-12)),t}var gd=(n,e,t,i,r,s,a)=>e.forEach(o=>{if(o){let[l,...c]=Array.isArray(o)?o:[o];if(Xe(n,l,60,t,r,i,a),c[0]==="x"){n.font=`${r}px b${i}`;let f=n.measureText(l).width;Gh(n,56,t-r*.28,f,a),Gh(n,60,t-r*.18,f-10,a,3)}}t+=s});function z0(n){let[e,t]=Jo("OCCURRENCES","28 AUG 96    DUTY RECRUIT: LEE W. M.");for(let i=0;i<12;i++)Ei(t,50,250+i*62,Rn-50,250+i*62,1.2,"rgba(60,80,110,.3)");return gd(t,["2230  Last parade. 8 present.","2240  Lights out.",n==="range"?["2315  Phone. Did not pick up.","x"]:["2315  Phone. Ravi. \u201CI\u2019m still at","x"],n==="range"?"":["the range.\u201D I put it down.","x"],"2316  Wrong number.","0000  All asleep.","0100  All asleep."],244,"lee",37,62,Hh),e}function V0(){let[n,e]=Jo("OCCURRENCES","19 NOV 94    DUTY RECRUIT: YEO H. L.");for(let t=0;t<12;t++)Ei(e,50,250+t*62,Rn-50,250+t*62,1.2,"rgba(60,80,110,.3)");gd(e,["0205  Knocking. Third door only.","0206  Said he is Ahmad.","0207  Opened for him."],244,"yeo",27,62,"#1c1c28");for(let t=0;t<6;t++)Xe(e,"0600  Strength 8. Present 8.",60,244+62*(4+t),44,"faizal","#1c1c28",0);return Xe(e,"Ahmad was warded that night. \u2014 Sgt",120,950,40,"ravi",Vh,-.05),n}function G0(){let[n,e]=Jo("OCCURRENCES","03 MAR 95    DUTY RECRUIT: FAIZAL B. OSMAN");for(let t=0;t<12;t++)Ei(e,50,250+t*62,Rn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return gd(e,["0150  Phone. My buddy\u2019s voice.","0210  Knocking. The same voice.","0215  It only says what it has","          heard somebody say.","0230  Counted. Book 8, beds 7.","          I marked him present.","          He was not.","0240  Rubbed it out. Wrote 7.","0240  Knocking stopped.","","Whoever reads this, count."],244,"faizal",50,62,"#22222c"),n}function $o(n="OCCURRENCES",e="29 AUG 96    BUNK 44"){let[t,i]=Jo(n,e);for(let r=0;r<12;r++)Ei(i,50,250+r*62,Rn-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function H0(){let[n,e]=Va(Rn,Zo,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(Ht()*Rn,Ht()*Zo,1+Ht()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),Xe(e,"STRENGTH BOOK",208,630,44,"form","#22262c"),Xe(e,"A COY",160,700,27,"form","#3b3f45"),Xe(e,"P. TEKONG",430,700,27,"form","#3b3f45"),Xe(e,"From  Jan 94",160,768,40),Xe(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",Rn/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",Rn/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${Ht()*.7})`,e.beginPath(),e.ellipse(Ht()*Rn,Ht()*Zo*.5,Ht()*9,Ht()*3,Ht()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var qi=(n,e,t,i,r=1)=>{let[s,a]=Va(n,e,t,r);return i(a,n,e),s},gn={p_orders:n=>qi(512,708,"#d2ccb8",(e,t)=>{Xe(e,"STANDING ORDERS",60,70,43,"form","#20242a"),Xe(e,"DUTY RECRUIT",130,112,34,"form","#20242a"),Ei(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Third door stays bolted","   after lights out.","3. Answer the phone by","   the third ring.","4. No names through a","   closed door.",n?"5. THE BEDS MUST AGREE":"5. THE BOOK MUST AGREE",n?"   WITH THE BOOK.":"   WITH THE BEDS."])Xe(e,r,36,i,31,"form","#262a30"),i+=53;Ei(e,86,i-40,470,i-40,4,Vh)}),p_card:()=>qi(512,711,"#d8d2bd",(n,e)=>{Xe(n,"TELEPHONE",120,84,50,"form",Vh),Ei(n,30,112,e-30,112,4),[["COY OFFICE",2],["MEDICAL",4],["RANGE HUT",5],["GUARDROOM",9]].forEach(([t,i],r)=>{Xe(n,t,40,220+r*118,47,"form","#22262c"),Xe(n,i+"",418,226+r*118,72,"form","#22262c"),Ei(n,30,250+r*118,e-30,250+r*118,2)})}),p_calendar:()=>qi(400,600,"#ddd6c2",(n,e)=>{n.fillStyle="#7d1f1b",n.fillRect(0,0,e,96),n.fillStyle="#e8dcbc",n.font="44px bform",n.textAlign="center",n.fillText("AUGUST 1996",e/2,66),n.fillStyle="#1d1d1d",n.font="250px bform",n.fillText("28",e/2,350),n.font="44px bform",n.fillText("WEDNESDAY",e/2,430),n.fillStyle=Vh,n.font="38px serif",n.fillText("\u4E03\u6708\u5341\u4E94",e/2,500),n.fillText("\u4E2D\u5143\u7BC0",e/2,552),n.textAlign="left"}),p_nameRavi:()=>zh("REC RAVI"),p_nameLee:()=>zh("REC LEE W M"),p_bunk1:()=>zh("LEE"),p_bunk2:()=>zh("RAVI"),p_torch:()=>qi(384,82,"#b9ae8c",n=>Xe(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>qi(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>Bh(44),p_out42:()=>Bh(42),p_out43:()=>Bh(43),p_out44:()=>Bh(44),p_str42:()=>pd(42,"7","1"),p_str43:()=>pd(43,"8","-"),p_str44:()=>pd(44,"8","-"),p_note:()=>qi(512,512,"#d9cf6f",(n,e)=>{["Lee","Knock 3 times, I will","always finish it with 2.","If I don\u2019t finish, it is","not me, it\u2019s Sergeant.","HIDE THE MAGGI."].forEach((t,i)=>Xe(n,t,40,78+i*74,i?53:62,"ravi","#1c2a5c")),Xe(n,"Ravi",350,494,46,"ravi","#1c2a5c")},.5),p_birthday:()=>qi(360,504,"#d7b9a8",(n,e)=>{n.fillStyle="#8d2f42";for(let t=0;t<9;t++)n.beginPath(),n.ellipse(180+Math.cos(t*.7)*74,170+Math.sin(t*.7)*74,36,22,t*.7,0,7),n.fill();n.fillStyle="#d6a044",n.beginPath(),n.arc(180,170,40,0,7),n.fill(),Xe(n,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),Xe(n,"Amma",128,396,64,"ravi","#5b1f2c"),Xe(n,"Home on Sunday. I promise.",40,462,34,"ravi","#1c2a5c")},.5),p_cig:()=>qi(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},Bh=n=>qi(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),pd=(n,e,t)=>qi(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["STRENGTH","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(s,34,l),i.fillRect(34,l+26,r-68,2),Xe(i,a,262,l+8,78,"lee","#e9e6da")}),t==="1"&&Xe(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(Ht()*r,100+Ht()*340),i.rotate(-.4+Ht()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),zh=n=>qi(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function W0(){let[n,e]=Va(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}function q0(){let[n,e]=Va(512,512,"#141312",.3);e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.fillStyle="#17120e",e.textAlign="center",e.textBaseline="middle",e.font="58px bform";for(let t=0;t<10;t++){let i=us(t);e.fillText((t+1)%10,Math.cos(i)*172,-Math.sin(i)*172+4)}return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}var us=n=>(62+n*29.5)*Math.PI/180;function X0(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=us(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=us(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var Xi=n=>g0(n);function Y0(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function Z0(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+Ht()*.3})`,e.fillRect(0,t,64,1);return n}function Wh(n){let[e,t]=Va(360,522,"#e4dfd0",.4),i=F0[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),Xe(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var Sd={};mp(Sd,{V:()=>Ee,W:()=>_,book:()=>Ue,build:()=>_d,closeBook:()=>DS,dialAt:()=>il,dialPoint:()=>bd,fig:()=>Wt,flip:()=>Br,hitBox:()=>ps,holdPencil:()=>Zs,onPlane:()=>ds,pagePoint:()=>Wa,pages:()=>Ys,pic:()=>Dt,rayAt:()=>ti,screen:()=>VS,track:()=>jh,update:()=>yd});var{sin:Jt,cos:jn,PI:ei,abs:nl,min:Ga,max:kr,exp:Bn,atan2:IS,hypot:Q0}=Math,Ee=(n,e,t)=>new z(n,e,t),_={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},Dt={},Qo={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},Ue={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function Cn(n,e,t,i=1,r=!1){let s=Nr[n],a=new ft(pn(s.w,s.h),Xn({tex:Xi(e),pic:!0,live:i,probe:t,out:r}));return b0(a,s),n==="p_dial"&&a.translateZ(.0032),Rt.add(a),Dt[n]=a,a}var Qh=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=Xi(e),this.mesh=new ft(pn(Ue.w*(i?1.04:1),Ue.h*(i?1.03:1),1,r),Xn({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(Ue.x,Ue.y+.013-t*.0012,Ue.z-Ue.h/2),this.mesh.frustumCulled=!1,Rt.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=Ue.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,o=Ue.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let c=0;c<=s;c++){let f=c/s,u=this.stiff?this.f*ei*.985:ei*.985*wt(dt(this.f*1.7-.7*(1-f)))+l*f*f*3;for(let h=0;h<2;h++)e.position.setXYZ(c*2+h,h?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(c*2+h,0,jn(u),-Jt(u));i+=Jt(u)*a,r+=jn(u)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&Ue.top===this.i?1:0;t!==(this.l||0)&&(this.l=nl(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-Bn(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-Bn(-e*30)):nl(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-Bn(-e*7.5)),this.bend())}},Wa=(n,e,t=.002)=>Ee(Ue.x+(n-.5)*Ue.w,Ue.y+.013+t,Ue.z-Ue.h/2+e*Ue.h),Kh,Xs,j0,eg,Hs,fs,qh,vd,Ws;function PS(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,o,l,c=0)=>{e.beginPath(),e.ellipse(s,a,o,l,c,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,o=s?-1:1;r(a+3*o,76,31,50,.06*o),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,o])=>r(s,a,o,o*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function jh(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,o,l,c=.3],f)=>{let u=s===3?.2:.125,h=jn(l),m=Jt(l);for(let[v,S]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let x=v*u,d=S*c;e.push(a-x*h+d*m,.003+f*2e-5,o+x*m+d*h),t.push(0,1,0),i.push((s+.5+v*.98)/4,.5+S)}r.push(f*4,f*4+1,f*4+2,f*4,f*4+2,f*4+3)}),Ws.geometry.dispose(),Ws.geometry=Ti(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),Ws.visible=n.length>0}function LS(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,o)=>{let l=e.createRadialGradient(r,s,0,r,s,a);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new ft(pn(.78,1.05),new Ps({map:new es(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-ei/2,i.visible=!1,Rt.add(i),i}function _d(){let n=new ft(pn(34,14),Xo(1));n.position.set(0,3,13),n.rotation.y=ei,Rt.add(n);let e=new ft(pn(150,40),Xo(-1));e.position.set(0,3,-7),Rt.add(e),Cn("p_orders",gn.p_orders(),[.35,.08,.4]),Cn("p_card",gn.p_card(),[.25,.05,.4]),Cn("p_calendar",gn.p_calendar(),[.3,.1,.4]),Cn("p_44",gn.p_44(),[.05,.15,.4]),Cn("p_nameRavi",gn.p_nameRavi(),[.12,.2,.4]),Cn("p_nameLee",gn.p_nameLee(),[.12,.2,.4]),Cn("p_bunk1",gn.p_bunk1(),[.05,.25,.4]),Cn("p_bunk2",gn.p_bunk2(),[.05,.25,.4]),Cn("p_torch",gn.p_torch(),[.2,.05,.4]),Cn("p_cig",gn.p_cig(),[.02,.1,.2]),Cn("p_clock",W0(),[.6,.2,.5]),Cn("p_note",gn.p_note(),[.1,.1,.2]),Cn("p_birthday",gn.p_birthday(),[.02,.08,.15]),Cn("p_photo",Wh(),[.1,.1,.2]),Nr.p_bag&&(Cn("p_bag",gn.p_bag(),[.05,.15,.5]),he.kitbag.attach(Dt.p_bag),Dt.p_bag.rotateZ(ei),_.bagY=he.kitbag.position.y);let t=(h,m,v)=>{let S=pn(h,m);S.translate(0,m*.42,0);let x=new ft(S,Os("void main(){o=vec4(grade(vec3(.004)),1.);}"));return x.position.set(.2,2.79,.0445+v),Rt.add(x),x};j0=t(.01,.058,0),eg=t(.007,.086,6e-4);let i=(h,m,v,S)=>{he[m].attach(h),h.position.set(v,S,-.0112),h.rotation.set(0,ei,0)};i(Dt.p_note,"lockRavi",-.155,.47),i(Dt.p_photo,"lockRavi",-.125,.28),he.lockRavi.attach(Dt.p_nameRavi),he.lockLee.attach(Dt.p_nameLee),Dt.p_nameRavi.position.set(-.138,.63,.0092),Dt.p_nameLee.position.set(-.138,.63,.0092),he.door.attach(he.bolt),he.door.attach(he.handle),he.door.attach(Dt.p_44),he.torch.attach(Dt.p_torch),_.boltX=he.bolt.position.x;let r=Cn("p_dial",q0(),[.2,.04,.4]);Kh=new ft(pn(.114,.114),Xn({tex:Xi(X0()),pic:!0,live:1,probe:[.2,.04,.4]})),Kh.position.z=.0022,r.add(Kh),qh=new ft(pn(.03,.006),Xn({tex:Xi(Y0()),pic:!0,live:1})),qh.position.set(jn(-.24)*.048,Jt(-.24)*.048,.0034),qh.rotation.z=-.24,r.add(qh),Xs=new ft(FS(),Os("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),Xs.frustumCulled=!1,Rt.add(Xs);let s=new ft(NS(Ue.w*1.04,.012,Ue.h*1.03),Xn({tex:Xi(Z0()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set(Ue.x,Ue.y+2e-4,Ue.z),Rt.add(s),Ue.board=s,Hs=new Er;let a=new ft(US(),Xn({vcol:!0,live:1}));Hs.add(a),Hs.visible=!1,Rt.add(Hs);let o=Pt.mesh.geometry.clone(),l=Pt.gripPose(),c=o.attributes.position.array,f=o.attributes.normal.array;for(let h=0;h<c.length;h+=3)c[h]=-l.p[h],c[h+1]=l.p[h+1],c[h+2]=l.p[h+2],f[h]=-l.n[h],f[h+1]=l.n[h+1],f[h+2]=l.n[h+2];let u=o.index.array;for(let h=0;h<u.length;h+=3){let m=u[h];u[h]=u[h+1],u[h+1]=m}fs=new ft(o,Xn({vcol:!0,live:1,probe:[.11,.07,.24]})),fs.frustumCulled=!1,fs.visible=!1,Rt.add(fs);for(let h of[42,43,44])for(let m of["p_out","p_str"]){let v=Cn(m+h,gn[m+h](),h===44?[.3,.01,0]:h===43?[.01,.34,.01]:[0,.01,.34],1,!0);m+h==="p_out44"&&he.door.attach(v)}Ws=new ft(pn(.01,.01),new Ps({map:new es(PS()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),Ws.frustumCulled=!1,Ws.visible=!1,Rt.add(Ws),he.strayboot.visible=!1,_.home={recv:{p:he.receiver.position.clone(),q:he.receiver.quaternion.clone()},torch:{p:he.torch.position.clone(),q:he.torch.quaternion.clone()}};for(let h of["ravishape","ravioff","fig_it","fig_ravi"])he[h].visible=!1;vd=LS()}function Ys(n){for(let e of Ue.sheets)Rt.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();Ue.top=0,Ue.sheets=[new Qh(H0(),0,!0),...n.map((e,t)=>new Qh(e,t+1))],Ue.top=0}function Br(n){let e=Ue,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function DS(){for(let n of Ue.sheets)n.to=0;Ue.top=0}function NS(n,e,t){let i=pn(1,1),r=[],s=[],a=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([c,f,u,h],m)=>{for(let[v,S]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c[0]+f[0]*v+u[0]*S,c[1]+f[1]*v+u[1]*S,c[2]+f[2]*v+u[2]*S),s.push(...h),a.push(v+.5,S+.5);o.push(m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3)}),Ti(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function US(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,o,l],c)=>{for(let f=0;f<s;f++){let u=f/s*2*ei;if(e.push(a*jn(u),o,a*Jt(u)),t.push(jn(u),0,Jt(u)),i.push(...l.map(h=>(h/255)**2*255),255),c){let h=(c-1)*s+f,m=(c-1)*s+(f+1)%s;r.push(h,h+s,m,m,h+s,m+s)}}}),Ti(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var Gs=300,Yn=5;function FS(){let n=[];for(let e=0;e<Gs-1;e++)for(let t=0;t<Yn;t++){let i=e*Yn+t,r=e*Yn+(t+1)%Yn;n.push(i,i+Yn,r,r,i+Yn,r+Yn)}return Ti(new Float32Array(Gs*Yn*3),new Float32Array(Gs*Yn*3),new Float32Array(Gs*Yn*2),new Uint8Array(Gs*Yn*4),new Uint16Array(n))}var Xh=Ee(),Yh=Ee(),jo=Ee(),Zh=Ee(),J0=Ee(),el=Ee(),Jh=Ee(),$h=Ee(),xd=Ee(),Vs=Ee();function OS(){Xh.set(1.625+.235*wt(_.recv),.778,.19+.05*_.recv),Yh.set(-.098,-.03,0).applyQuaternion(he.receiver.quaternion).add(he.receiver.position);let n=Xh.distanceTo(Yh);jo.addVectors(Xh,Yh).multiplyScalar(.5),jo.y-=kr(.02,.42-n*.5),jo.z-=.02,jo.x-=.16-.26*_.recv;let e=Xs.geometry.attributes.position,t=Xs.geometry.attributes.normal,i=(a,o)=>o.set(0,0,0).addScaledVector(Xh,(1-a)*(1-a)).addScaledVector(jo,2*a*(1-a)).addScaledVector(Yh,a*a),r=.0068,s=40;for(let a=0;a<Gs;a++){let o=a/(Gs-1);i(o,Zh),i(Ga(1,o+.01),J0),Jh.subVectors(J0,i(kr(0,o-.01),el)).normalize(),$h.set(0,0,1).cross(Jh).normalize(),xd.crossVectors(Jh,$h);let l=o*s*2*ei,c=r*wt(o*14)*wt((1-o)*14);Zh.y=kr(Zh.y,.7725),el.copy(Zh).addScaledVector($h,jn(l)*c).addScaledVector(xd,Jt(l)*c);for(let f=0;f<Yn;f++){let u=f/Yn*2*ei;Vs.set(0,0,0).addScaledVector($h,jn(l)*jn(u)).addScaledVector(xd,Jt(l)*jn(u)).addScaledVector(Jh,Jt(u)),e.setXYZ(a*Yn+f,el.x+Vs.x*.0021,el.y+Vs.y*.0021,el.z+Vs.z*.0021),t.setXYZ(a*Yn+f,Vs.x,Vs.y,Vs.z)}}e.needsUpdate=t.needsUpdate=!0}var tl=new Vt,Or=Ee(),tg=new Lt,pr=Ee(),qs=Ee(),Ha=Ee(),kS=(n,e,t,i)=>(pr.copy(e).normalize(),qs.copy(t).addScaledVector(pr,-t.dot(pr)).normalize(),Ha.crossVectors(pr,qs),n.setFromRotationMatrix(tg.makeBasis(pr,qs,Ha))),Wt={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},Qn=0;function yd(n,e){Qn+=n,Pe.time.value=Qn;for(let g in _.L)_.L[g]+=(_.T[g]-_.L[g])*(1-Bn(-n*(g==="spill"?9:5)));let t=_.L,i=1-.05*(Jt(Qn*31)>.93?1:0)-.02*Jt(Qn*7.3),r=_.flicker>0?Jt(Qn*43)+Jt(Qn*71)>.1?1:.12:1;_.flicker=kr(0,_.flicker-n),Pe.lamp.value.set(...Qo.lamp).multiplyScalar(t.lamp*(1+.012*Jt(Qn*13))*r),Pe.corr.value.set(...Qo.corr).lerp(Or.set(1,.8,.58),_.dawn).multiplyScalar(t.corr*i*(_.corrF??1)*(_.dip>0?.03:1)),_.dip=kr(0,(_.dip||0)-n);let s=Pe.flash.value;Pe.moon.value.set(...Qo.moon).lerp(Or.set(1,.93,.82),_.dawn).multiplyScalar(t.moon+s*(_.hut?.25:5)),Pe.tube.value.set(...Qo.tube).multiplyScalar(t.tube*(_.tubeF??1)),Pe.spill.value.set(...Qo.spill).multiplyScalar(t.spill*i),Pe.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(Pe.moon.value,.012),Pe.dawn.value=_.dawn,Pe.away.value.set(kr(0,t.corr)*i*(_.midF??1)*(_.dip>0?.03:1),kr(0,t.corr)*i*(_.farF??1)*(_.dip>0?.03:1),wt(nl(_.door)/1.2)),Pe.gap.value=t.corr*.95*i*(1-wt(_.door*3)),Pe.flash.value*=Bn(-n*7);let a=-Jt(be.rotation.y)*jn(be.rotation.x),o=-jn(be.rotation.y)*jn(be.rotation.x),l=1.35-be.position.x,c=.25-be.position.z,f=Q0(l,c),u=wt(((a*l+o*c)/f-.35)/.5)*wt((3.2-f)/2)*Ga(1,t.lamp);u=kr(u,wt(-be.rotation.x*1.4-.5)*(f<1?1:0),Ga(1,t.tube),Ga(1,t.spill*1.4)*(R.at==="open"?.85:.7),_.torch&&_.torchOn?.55:0),be.position.z<-.1&&(u=.3+.55*Ga(1,be.position.x>-3.6?_.corrF??1:be.position.x>-9?_.midF??1:_.farF??1));let h=_.hut?_.hut*_.expo:_.expo*dr(4.1,1,u)*(!_.torch&&["lockRavi","lockLee","low"].includes(R.at)?1.7:1);Pe.expo.value+=(h-Pe.expo.value)*(1-Bn(-n*(h<Pe.expo.value?4:1.3))),_.door+=(_.doorTo-_.door)*(1-Bn(-n*3.4)),_.rattle*=Bn(-n*7),he.door.material?.uniforms&&(he.door.material.uniforms.gain.value=dr(1,.26,wt(nl(_.door)/1.2))),he.door.rotation.y=_.door+_.rattle*.012*Jt(Qn*58),he.bolt.position.x=_.boltX+_.bolt*.083+_.rattle*.002*Jt(Qn*77),he.bolt.rotation.x=-_.boltTurn||0,he.handle.rotation.z=-_.handle*.62-_.rattle*.03*Jt(Qn*49);for(let g of["lockRavi","lockLee"])_[g]+=(_[g+"To"]-_[g])*(1-Bn(-n*5)),he[g].rotation.y=_[g];_.fanV+=(_.fan-_.fanV)*(1-Bn(-n*.7)),_.fanA=(_.fanA||0)+n*4.4*_.fanV,he.fan0.rotation.y=_.fanA,he.fan1.rotation.y=-_.fanA*.93+1;let m=_.home.recv,v=he.receiver;_.recv+=((_.held?1:0)-_.recv)*(1-Bn(-n*7));let S=wt(_.recv),x=be.aspect>1,d=R.at==="dial"?.022:0;Or.set((x?.125:.07)+d,-.047-d,-.128).applyMatrix4(be.matrixWorld),kS(tl,pr.set(-.2,-.62,-.74).transformDirection(be.matrixWorld).clone(),qs.set(.85,-.42,.1).transformDirection(be.matrixWorld).clone()),v.position.lerpVectors(m.p,Or,S),v.position.y+=Jt(S*ei)*.05,v.quaternion.slerpQuaternions(m.q,tl,S),_.ring&&!_.held&&(v.position.y+=nl(Jt(Qn*95))*.0016*_.ring,v.rotation.z+=Jt(Qn*88)*.006*_.ring),v.material.uniforms.live.value=S,v.material.uniforms.probe.value.set(.15,.08,.3),(S>.002||_.ring||!Xs.done)&&(OS(),Xs.done=S<=.002&&!_.ring),Dt.p_dial.material.uniforms.live.value=1,Kh.rotation.z=-_.dial;for(let g of Ue.sheets)g.step(n);eg.rotation.z=-_.minutes/60*2*ei,j0.rotation.z=-_.minutes/720*2*ei;let w=he.torch,P=_.home.torch;_.torchK=(_.torchK||0)+((_.torch?1:0)-(_.torchK||0))*(1-Bn(-n*6));let E=wt(_.torchK);_.low=(_.low||0)+((["desk","book","dial","gap"].includes(R.at)||_.stow?1:0)-(_.low||0))*(1-Bn(-n*5)),Or.set((x?-.21:-.098)-.06*_.low,-.158-.17*_.low+.01*Jt(Qn*1.4),-.335).applyMatrix4(be.matrixWorld);let C=qs.set(.02,.1,-1).transformDirection(be.matrixWorld).clone();if(_.aim||=C.clone(),_.aim.lerp(C,1-Bn(-n*9)).normalize(),Ha.copy(_.aim),pr.set(0,1,0).cross(Ha).normalize(),qs.crossVectors(Ha,pr),tl.setFromRotationMatrix(tg.makeBasis(pr,qs,Ha)),E>.001){let g=_.torchFix||=zS();tl.multiply(g),w.position.lerpVectors(P.p,Or,E),w.quaternion.slerpQuaternions(P.q,tl,E)}w.material.uniforms.live.value=E,w.material.uniforms.probe.value.set(.04,.03,.12),Pe.torch.value+=((_.torch&&_.torchOn?1.25*(1-.75*_.low):0)*(_.torchF??1)-Pe.torch.value)*(1-Bn(-n*22)),_.torchSelf&&!_.torch?(Pe.torch.value+=(.9*(_.torchF??1)-Pe.torch.value)*(1-Bn(-n*30)),Pe.torchAt.value.set(1.93,.83,.6),Pe.torchTo.value.set(-.02,-.015,1).normalize()):(Pe.torchTo.value.copy(_.aim),Pe.torchAt.value.copy(Or.set(-.1,-.09,-.34).applyMatrix4(be.matrixWorld))),fs.visible=E>.5,fs.visible&&(fs.position.set((x?-.245:-.128)-.06*_.low,-.222-.17*_.low+.01*Jt(Qn*1.4),-.215).applyMatrix4(be.matrixWorld),fs.quaternion.copy(be.quaternion).multiply(BS));let T=Wt.it.on?Wt.it:Wt.ravi.on?Wt.ravi:null;vd.visible=!!T&&T.z>-2,T&&vd.position.set(T.x,.006,T.z+.27);for(let g in Wt){let M=Wt[g],O=he["fig_"+g];O.visible=M.on,M.on&&(O.position.set(M.x,M.y||0,M.z),O.rotation.set(M.rx||0,M.yaw,M.rz||0),O.material.uniforms.probe.value.set(M.lit??1.1,.06,M.warm||0),O.material.uniforms.gain.value=g==="it"?.07:.5)}}var BS=new Vt().setFromAxisAngle(Ee(1,0,0),.38).multiply(new Vt().setFromAxisAngle(Ee(0,0,1),.95)).multiply(new Vt().setFromAxisAngle(Ee(0,1,0),-.22));function zS(){return new Vt().setFromAxisAngle(Ee(0,1,0),34*ei/180).multiply(new Vt().setFromAxisAngle(Ee(1,0,0),ei/2)).invert()}function Zs(n,e,t=!0){Hs.visible=t,n&&(Hs.position.copy(n),Hs.quaternion.setFromUnitVectors(Or.set(0,1,0),pr.copy(e).normalize()))}var $0=new Co,K0=new pt,IE=Ee();function ti(n,e){return K0.set(n/innerWidth*2-1,1-e/innerHeight*2),$0.setFromCamera(K0,be),$0.ray}function ds(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,Ee()):null}function ps(n,[e,t,i,r,s,a]){let o=0,l=99;for(let[c,f,u,h]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let m=1/(f||1e-9),v=(u-h/2-c)*m,S=(u+h/2-c)*m;if(v>S&&([v,S]=[S,v]),o=kr(o,v),l=Ga(l,S),o>l)return null}return o}function VS(n){let e=n.clone().project(be);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}function il(n,e,t=ti(n,e)){let i=Dt.p_dial,r=Ee(0,0,1).applyQuaternion(i.quaternion),s=Or.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,Ee()),o=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:IS(o.y,o.x),r:Q0(o.x,o.y),p:a}}var bd=(n,e)=>{let t=us(n)-e;return Ee(jn(t)*.0383,Jt(t)*.0383,.004).applyQuaternion(Dt.p_dial.quaternion).add(Dt.p_dial.position)};var qa=[],ce={now:0},I=n=>new Promise(e=>qa.push({at:ce.now+n,ok:e})),je=(n,e=1/0)=>new Promise(t=>qa.push({test:n,at:ce.now+e,ok:t}));function ng(n){ce.now+=n;let e=qa;qa=[];for(let t of e)t.test?.()?t.ok(!0):ce.now>=t.at?t.ok(!1):qa.push(t)}var ig=()=>{qa=[]};var eu=["present","comein","nobody","two","knuckles","heard","seven","eight","outside","first"],rg="bunk44",GS=()=>{try{return JSON.parse(localStorage.getItem(rg))||{}}catch{return{}}},Ze=Object.assign({nights:0,found:[],captions:2,bright:1,sound:1,sway:1,resume:null,met:!1},GS()),mr=()=>{try{localStorage.setItem(rg,JSON.stringify(Ze))}catch{}},p={};function wd(n){for(let e in p)delete p[e];Object.assign(p,{board:{42:0,43:0,44:0},chalk:{42:0,43:0,44:0},real:n,phase:"title",book:8,rub:0,corrected:!1,called:!1,opened:!1,ended:!1,found:new Set,read:new Set,knocks:[],digit:null,ringing:!1,pressing:!1,bolting:!1,bare:!1,shape:!1,boots:0,looks:0,listened:0,busy:!1,lifted:null,allowBolt:!1})}wd("range");var sg={smoke:[0,.1,4.64],couldnt:[0,4.9,.74],promised:[0,5.8,1.94],scared:[0,7.9,6.1],present:[0,14.16,1.16],nobody:[0,15.48,1.64],twoam:[0,17.28,1],first:[0,18.44,1.56],second:[0,20.16,.9],ours:[0,21.22,1.52],wasravi:[0,22.9,.9],pulled:[0,23.96,2.44],secondlater:[0,26.56,2.76],truth:[0,29.48,1.64],found:[0,31.28,1.52],beside:[0,32.96,3.76],morning:[0,36.88,4.96],dawn:[0,42,3.4],knuckles:[0,45.56,1.14],cold:[0,46.86,1.14],slidback:[0,48.16,2.16],myown:[0,50.48,2.66],d_cold:[0,53.3,3.064],d_crawl:[0,56.524,2.12],d_hear:[0,58.804,1.882],d_its:[0,60.846,2.421],d_leave:[0,63.427,2.34],d_open:[0,65.927,1.623],d_sunday:[0,67.71,2.417],g_1:[0,70.287,.921],g_again:[0,71.368,.916],g_book:[0,72.444,4.096],g_go:[0,76.7,5.609],g_seven:[0,82.469,1.825],h_ans:[0,84.454,3.479],h_book:[0,88.093,7.155],h_can:[0,95.408,.784],h_come:[0,96.352,2.789],h_dont:[0,99.301,1.642],h_extra:[0,101.104,2.786],h_go:[0,104.05,3.33],h_knock:[0,107.54,6.431],h_last:[0,114.131,2.138],h_lee:[0,116.429,1.689],h_leg:[0,118.278,2.356],h_light:[0,120.794,1.594],h_miss:[0,122.548,2.17],h_phone:[0,124.878,4.774],h_prom:[0,129.812,1.105],h_run:[0,131.078,1.547],h_see:[0,132.785,1.39],h_seven:[0,134.335,3.546],h_sunday:[0,138.041,4.424],h_try:[0,142.626,.965],h_why:[0,143.75,2.297],p_follow:[0,146.207,3.892],p_hut:[0,150.259,4.312],p_lee:[0,154.731,2.09],p_nine:[0,156.981,3.209],p_said:[0,160.35,2.09],p_send:[0,162.6,1.258],p_still:[0,164.017,1.835],p_who:[0,166.012,3.256],p_you:[0,169.428,2.837],r_chin:[0,172.425,1.136],r_goh:[0,173.721,1.082],r_hafiz:[0,174.963,1.07],r_lim:[0,176.193,.883],r_tan:[0,177.237,.861],r_wee:[0,178.258,1.255],s_chin:[0,179.673,.49],s_goh:[0,180.323,.458],s_hafiz:[0,180.941,.745],s_lee:[0,181.845,.545],s_lim:[0,182.55,.51],s_out:[0,183.22,2.039],s_ravi:[0,185.419,.518],s_ravi2:[0,186.097,.665],s_seven:[0,186.922,.675],s_tan:[0,187.758,.419],s_wee:[0,188.337,.446],s_who:[0,188.942,.803],y_count:[0,189.905,3.361],y_door:[0,193.426,1.728],y_hello:[0,195.314,1.848],y_hold:[0,197.321,1.737],y_name:[0,199.218,4.908],y_ravi:[0,204.286,.662],y_soon:[0,205.108,1.544],y_voice:[0,206.812,1.48],y_where:[0,208.452,1.545],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6]};var Fe,zr,al,sl,Ed,ms,Qs,Xa,Md,js={},nu={},tu=new Set,yn={ready:!1,vol:1,muffle:0,inside:0},Td={},ag=["voice","fx","rain","air","night","fan","dread","zinc"],HS={rain(){Js("rain",.19,{at:[0,2,9]}),Js("rain",.11,{via:Ed,at:[0,1.5,-2.4],rate:.93})},night(){Js("night",.1,{at:[0,1.5,10]})},zinc(){Js("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){Js("air",.1,{})},fan(){Js("fan",.07,{at:[0,2.7,2.6]})},dread(){Js("dread",0,{},"dread")}},og=n=>Promise.all(ag.map(e=>ur(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{Td[e]=t,n?.(),lg(e)}).catch(()=>{yn.missing=!0})));async function lg(n){let e=Td[n];!Fe||!e||(Td[n]=null,await new Promise(t=>{Fe.decodeAudioData(e,r=>{js[n]=r,t()},t)?.catch?.(t)}),js[n]&&HS[n]?.())}async function iu(){if(Fe){Fe.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Fe=new(window.AudioContext||window.webkitAudioContext),yn.ctx=Fe,Fe.resume();let n=Fe.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,zr=Fe.createGain(),zr.gain.value=0,zr.gain.linearRampToValueAtTime(1,Fe.currentTime+1.2),zr.connect(n);let e=Fe.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(Fe.destination),yn.out=n,al=Fe.createGain(),al.connect(zr),sl=Fe.createConvolver(),sl.buffer=WS(1.25,3.1,3600);let t=Fe.createGain();t.gain.value=.55,sl.connect(t),t.connect(zr),ms=Fe.createBiquadFilter(),ms.type="lowpass",ms.frequency.value=900,ms.Q.value=.3,Qs=Fe.createGain(),Qs.gain.value=.8,Ed=ms,ms.connect(Qs),Qs.connect(al);let i=Fe.createGain();i.gain.value=.5,Qs.connect(i),i.connect(sl),Xa=Fe.createBiquadFilter(),Xa.type="highpass",Xa.frequency.value=420;let r=Fe.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=Fe.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=Fe.createWaveShaper();a.curve=Float32Array.from({length:1024},(l,c)=>Math.tanh((c/512-1)*2.6)*.7),Md=Fe.createGain();let o=Fe.createStereoPanner?Fe.createStereoPanner():Fe.createGain();o.pan&&(o.pan.value=.72),Xa.connect(r),r.connect(s),s.connect(a),a.connect(Md),Md.connect(o),o.connect(zr),ag.forEach(lg),yn.ready=!0}function WS(n,e,t){let i=Fe.sampleRate*n|0,r=Fe.createBuffer(2,i,Fe.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let l=0;l<i;l++){let c=l/i,f=Math.exp(-2*Math.PI*(t*(1-.75*c))/Fe.sampleRate);o=o*f+(Math.random()*2-1)*(1-f),a[l]=o*Math.pow(1-c,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])a[l*(1+s*.13)*Fe.sampleRate|0]+=.22}return r}function cg(n,e=1.1,t=1.15){let i=Fe.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,hg(i,n),i}var hg=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function B(n,e={}){let t=sg[n],i=t?t[2]/(e.rate||1):0,r={len:i,stop(){},move(){},gain(){}};if(!Fe||!t||!js[t[0]?"fx":"voice"])return r;let s=Fe.createBufferSource(),a=Fe.createGain(),o=a,l,c=Fe.currentTime+(e.delay||0)+.003;if(s.buffer=js[t[0]?"fx":"voice"],s.playbackRate.value=e.rate||1,a.gain.value=e.g??1,s.connect(a),e.lp){let u=Fe.createBiquadFilter();u.type="lowpass",u.frequency.value=e.lp,a.connect(u),o=u}if(e.at&&(l=cg(e.at,e.ref,e.roll),o.connect(l),o=l),e.via==="phone")o.connect(Xa);else if(e.via==="out")o.connect(Ed);else{o.connect(al);let u=e.wet??(e.via==="head"?0:.5);if(u){let h=Fe.createGain();h.gain.value=u,(e.at?l:o).connect(h),h.connect(sl)}}s.start(c,t[1],t[2]+.03);let f={len:i,stop(u=.08){try{a.gain.setTargetAtTime(0,Fe.currentTime,u/3),s.stop(Fe.currentTime+u)}catch{}},move(u){l&&hg(l,u)},gain(u,h=.1){a.gain.setTargetAtTime(u,Fe.currentTime,h)}};if(e.face&&s.buffer.copyFromChannel){let u=new Float32Array(960),h=s.buffer;f.energy=()=>{let m=Fe.currentTime-c;if(m<0||m>=i||!tu.has(f))return 0;let v=Math.floor((t[1]+m)*h.sampleRate);if(v+u.length>h.length)return 0;h.copyFromChannel(u,0,v);let S=0;for(let x=0;x<u.length;x+=4)S+=u[x]**2;return Math.min(1,Math.sqrt(S/(u.length/4))*7)}}return tu.add(f),s.onended=()=>{tu.delete(f),s.disconnect(),a.disconnect(),l?.disconnect()},f}function Js(n,e,t,i){if(!js[n])return;let r=Fe.createBufferSource(),s=Fe.createGain(),a=s;if(r.buffer=js[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let l=cg(t.at,3,.8);s.connect(l),a=l}a.connect(t.via||al),r.start(0,Math.random()*js[n].duration);let o=i||n+(t.via?"Out":"");Ad[o]!=null&&(s.gain.value=e*Ad[o]),nu[o]={v:s,g:e,s:r}}var Ad={zinc:0},Mt=(n,e,t=.8)=>{Ad[n]=e;let i=nu[n];i&&i.v.gain.setTargetAtTime(e*i.g,Fe.currentTime,t)},rn=(n,e=1.6)=>{let t=nu.dread;t&&t.v.gain.setTargetAtTime(n,Fe.currentTime,e)};function bn(n=0,e=.25,t=0){if(!Fe)return;let i=Fe.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=nu[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var rl;function Nt(n){if(!Fe)return;if(rl){let c=rl;rl=null,c.g.gain.setTargetAtTime(0,Fe.currentTime,.01),setTimeout(()=>{c.o.stop(),c.n?.stop()},90)}if(!n)return;let e=Fe.createGain(),t=Fe.createOscillator();t.frequency.value=425;let i=Fe.currentTime,r=Fe.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(Xa),n==="ring"){r.gain.setValueAtTime(0,i);for(let c=0;c<12;c++)for(let[f,u]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+c*3+f),r.gain.setValueAtTime(0,i+.5+c*3+u)}if(n==="busy")for(let c=0;c<40;c++)r.gain.setValueAtTime(.055,i+c*1.5),r.gain.setValueAtTime(0,i+c*1.5+.75);t.start(),rl={g:e,o:t};let s=Fe.createBufferSource(),a=Fe.sampleRate*2,o=Fe.createBuffer(1,a,Fe.sampleRate),l=o.getChannelData(0);for(let c=0;c<a;c++)l[c]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=o,s.loop=!0,s.connect(e),s.start(),rl.n=s}var $s=new z,Ks=new z;function ug(n){if(!Fe)return;let e=Fe.listener,t=be.position;$s.set(0,0,-1).applyQuaternion(be.quaternion),Ks.set(0,1,0).applyQuaternion(be.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=$s.x,e.forwardY.value=$s.y,e.forwardZ.value=$s.z,e.upX.value=Ks.x,e.upY.value=Ks.y,e.upZ.value=Ks.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation($s.x,$s.y,$s.z,Ks.x,Ks.y,Ks.z));let i=850+1700*yn.muffle+9e3*yn.inside,r=1-Math.exp(-n*8);ms.frequency.value+=(i-ms.frequency.value)*r,Qs.gain.value+=(.8+.55*yn.muffle+.3*yn.inside-Qs.gain.value)*r}var ru=n=>{Fe&&(n?Fe.suspend():Fe.resume())},fg=()=>{for(let n of tu)n.stop(.05);Nt(null)},su=n=>{yn.vol=n,zr&&zr.gain.setTargetAtTime(n,Fe.currentTime,.1)};var Za=n=>document.querySelector(n),Ya=Za("#cap"),au=Za("#hint"),ol=Za("#card"),ea=Za("#mark"),ta=Za("#form"),pg=0,Cd=0;function Ce(n,e="",t=2.6,i=1){if(Ze.captions<i)return;if(Ya.innerHTML="",e){let s=document.createElement("b");s.textContent=e,Ya.append(s)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",Ya.append(r),Ya.className="on",pg=ce.now+t}function ln(n,e=6){au.textContent=n,au.className="on",Cd=ce.now+e}var In=()=>{Cd=0};async function ll(n,e,t=4.2){ol.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,ol.append(s)}ol.className="on",await I(t),ol.className="",await I(1.1)}var ni=null;function Ot(n,e=1.2){return ni={a:Pe.shut.value,b:n,t:0,d:e},I(e)}function mg(n){if(ce.now>pg&&(Ya.className=""),ce.now>Cd&&(au.className=""),ni){ni.t=Math.min(1,ni.t+n/ni.d);let e=ni.t*ni.t*(3-2*ni.t);Pe.shut.value=ni.a+(ni.b-ni.a)*e,ni.t===1&&(ni=null)}}var gg=()=>{Ya.className=au.className=ol.className="",ni=null},dg=0,xg=n=>{clearTimeout(dg),ea.classList.remove("rest"),dg=setTimeout(()=>ea.classList.add("rest"),n)},gs=n=>{ea.hidden=!n,n&&xg(9e3)};addEventListener("pointerdown",n=>{!ea.hidden&&n.clientY<innerHeight*.16&&xg(4e3)},!0);var na={on:!1},Id={again(){}},qS=[["Captions",()=>["off","voices","voices and sounds"][Ze.captions],()=>{Ze.captions=(Ze.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((Ze.bright-.75)/.25)]||"normal",()=>{Ze.bright=Ze.bright>=1.5?.75:Ze.bright+.25}],["Sound",()=>["off","half","full"][Math.round(Ze.sound*2)],()=>{Ze.sound=Ze.sound>=1?0:Ze.sound+.5,su(Ze.sound)}],["Head movement",()=>Ze.sway?"natural":"steady",()=>{Ze.sway=Ze.sway?0:1}]];function vg(){let n=ta.querySelector("ul");n.innerHTML="";for(let[e,t,i]of qS){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),mr(),vg()},r.append(s),n.append(r)}ta.querySelector("#found").textContent=`Nights on record: ${Ze.found.length} of ${eu.length}`}function Ja(n){na.on!==n&&(na.on=n,ta.hidden=!n,ru(n),n&&vg())}ea.onclick=()=>Ja(!0);ta.querySelector("#back").onclick=()=>Ja(!1);ta.querySelector("#again").onclick=()=>{Ja(!1),Id.again()};ta.addEventListener("click",n=>{n.target===ta&&Ja(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!ea.hidden?Ja(!0):document.hidden?ru(!0):na.on||ru(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&!ea.hidden&&Ja(!na.on)});var Rd=/[?&]fps/.test(location.search)?Za("#fps"):null;Rd&&(Rd.hidden=!1,setInterval(()=>{Rd.textContent=`${Math.round(st.fps)} fps  ${st.ms.toFixed(1)} ms  x${st.scale.toFixed(2)}${st.half?"  steady 30":""}`},400));var Hd={};mp(Hd,{FOOT:()=>Ud,SLEEPERS:()=>to,addTargets:()=>kd,bookPoint:()=>gl,boxAt:()=>Wr,buzz:()=>at,cancel:()=>mu,coverAt:()=>Hr,down:()=>Bd,drawRoll:()=>vs,hangUp:()=>ri,holeMax:()=>pl,inspect:()=>fl,lift:()=>cu,move:()=>zd,newRoll:()=>ja,on:()=>Be,pen:()=>Ie,penHold:()=>eo,penRest:()=>Zi,pencilAt:()=>Rg,pick:()=>Dg,putBack:()=>vl,resetTouch:()=>gu,rollPage:()=>zn,stepTouch:()=>Gd,touch:()=>Yi,up:()=>Vd,walk:()=>mi,writeTick:()=>xl});var{PI:XS,random:_g}=Math,Vr={42:-12.5,43:-6.4,44:0},Gr=()=>!!vt[R.at].out,Ri=()=>_.doorTo>.5,cl=XS/2;function YS(n,e){let t=[],i=0;for(let r=n+.5;r<e-.35;r+=.36)t.push([i%2,r,-1.16+(i++%2?.1:-.1),cl+(i%3-1)*.05]);return[...t,[0,e-.13,-.56,.05],[1,e-.34,-.54,-.06]]}function ZS(n,e){let t=[];for(let i=n+.4,r=0;i<e-.3;i+=.46,r++)t.push([0,i,-.86+.05*(r%2),cl+.12]),t.push([3,i+.16,-.62-.04*(r%3),cl-.06,.56]),r%3===1&&t.push([2,i+.3,-.66,cl-.5]);return[...t,[3,e,-.46,cl,.5],[0,e-.2,-.52,.5]]}function hl(n,e){let t=n==="it"?YS:ZS,i=[-15.4,Vr[42],Vr[43],Vr[44]],r=[];for(let s=0;s<e;s++)r.push(...t(i[s],i[s+1]));jh(r),he.strayboot.visible=n==="ravi"&&e>1}async function ia(n,e=0){for(let t of[.2,1,.1,.7,.05,.5])_[n]=t,await I(.05+_g()*.11);_[n]=e,Math.abs(R.p.z)>0&&B("buzz",{at:[n==="farF"?-12:-6.9,2.7,-1.7],via:"out",g:.7,ref:3})}function yg(){_.farF=_.midF=1,_.dip=0,jh([]),he.strayboot.visible=!1;for(let n of[42,43,44])Ld(n)}var Pd=n=>Dt["p_str"+n].material.uniforms.tCol.value;function Ld(n){let e=Pd(n);e.image.getContext("2d").drawImage(gn["p_str"+n](),0,0),e.needsUpdate=!0,p.board[n]=0,p.chalk[n]=0}function bg(n,e,t,i){let r=Pd(n),s=r.image.getContext("2d"),a=e*360,o=t*460;return s.save(),s.translate(a,o),s.rotate(-.35+_g()*.7),s.fillStyle="rgba(30,36,32,.42)",s.beginPath(),s.ellipse(0,0,34,17,0,0,7),s.fill(),s.fillStyle="rgba(205,205,195,.045)",s.fillRect(-46,-9,92,18),s.restore(),r.needsUpdate=!0,p.chalk[n]=Math.min(1,p.chalk[n]+i)}function Sg(n,e,t){let i=Pd(n),r=i.image.getContext("2d");r.fillStyle="#171c19",r.fillRect(34,404,150,30),[250,354].forEach(s=>{for(let a=0;a<9;a++)r.fillStyle="rgba(30,36,32,.5)",r.beginPath(),r.ellipse(262+a*7,s-8+a*13%17,30,30,0,0,7),r.fill()}),r.fillStyle="#b8b296",r.fillRect(34,298,292,2),r.fillRect(34,402,292,2),Xe(r,e,262,280,78,"lee","#f1eee4"),Xe(r,t,262,384,78,"lee","#f1eee4"),i.needsUpdate=!0,p.board[n]=1}async function wg(n){await I(1),B("sleep"+(n===42?0:2),{at:[Vr[n],1,.6],g:1.1,lp:900}),await I(.5),B("sleep1",{at:[Vr[n]+1,1,1.2],g:.8,lp:800}),Ce(n===42?"(Breathing. Seven men, asleep.)":"(Breathing. Eight men, asleep.)","",3.4,2)}var{abs:Tt,min:xs,max:ra,exp:Ka,hypot:Qa,PI:fu,floor:o3}=Math,Be={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},chalk(){},dust(){}},at=n=>{try{navigator.vibrate?.(n)}catch{}},Fd=Ee(0,1,0),Od={sx:.2,sy:-.42,sz:-.3},Zn=0;function Yi(n,e,t,i=.55,r=Fd){mn(()=>({at:n,up:r}),e,t),Zn=ce.now+i}var Jn=(n=.12)=>{Zn=ce.now+n};async function mi(n){let e=vt[R.at].out,t=vt[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(R.at)&&!await mi("d44")||n!=="open"&&!await mi("open"))||t&&!e&&!["door","open"].includes(R.at)&&!await mi("open"))return!1;_.held&&!["desk","dial"].includes(n)&&ri(),p.lifted&&vl(),R.at!==n&&((vt[n].stand||vt[R.at].stand)&&B("cloth",{g:.25}),Wi(),Be.look(n));let i=await Kt(n);return i&&n==="book"&&R.at==="book"&&p.phase==="night"&&Be.page(Ue.top),i}var JS=n=>!n.at||n.at.includes(R.at)&&R.t>.8;function cu(){_.held||(_.held=!0,_.ring=0,B("pick",{at:[1.72,.9,.25],g:.8}),at(12),mn(()=>({at:Ee(.012,.012,.022).applyQuaternion(he.receiver.quaternion).add(he.receiver.position),up:Ee(1,.3,.55).transformDirection(be.matrixWorld)}),"grip","m"),Zn=1/0,Be.lift())}function ri(){_.held&&(_.held=!1,Nt(null),B("clack",{at:[1.72,.85,.25],g:.7}),Jn(.4),Be.hang())}var xr=null,pl=n=>us(n)+.24;function $S(n,e){return xr={i:n,turn:0,full:!1,back:!1,last:0},Zn=1/0,mn(()=>({at:bd(n,_.dial),up:Ee(0,1,.3),...Od}),"point","i"),{move(t,i){let{a:r,r:s}=il(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));Eg(dt(xr.turn+a,0,pl(n)))}e=r},up(t){if(t.cancelled)xr.full=!1;else if(!t.moved){xr.auto=!0;return}xr.back=!0,Jn(.2)}}}function Eg(n){let e=xr;e.turn=n,_.dial=n,Tt(n-e.last)>.13&&(e.last=n,B("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>pl(e.i)-.07&&(e.full=!0,B("tap",{at:[1.71,.85,.33],g:.9}),at(10))}function KS(n){let e=xr;if(e&&(e.auto&&(Eg(xs(pl(e.i),e.turn+n*7)),e.full&&e.turn>=pl(e.i)-.001&&(e.auto=!1,e.back=!0,Jn(.1))),e.back&&(e.turn=ra(0,e.turn-n*5.6),_.dial=e.turn,Tt(e.turn-e.last)>.24&&(e.last=e.turn,B("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;xr=null,e.full&&Be.digit(t)}}var du=md[0],ml=md[1],Wr=n=>({x:650,y:Fr(n)-12}),gl=n=>{let e=ds(n,1,Ue.y+.015);return e&&{u:(e.x-Ue.x)/Ue.w+.5,v:(e.z-Ue.z)/Ue.h+.5,p:e}},zn={base:null,page:null,ticks:[],smudge:0,seven:0},QS=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function ja(n,e=!1){let t=zn;return t.base=B0([],e),t.total=n.every(i=>i),t.page=QS(t.base),t.ticks=n.slice(),t.smudge=t.seven=0,vs(),t.page}function vs(n=-1,e=1){let t=zn,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),t.ticks.forEach((s,a)=>{if(s||a===n){let o=Wr(a);zs(i,o.x,o.y,a===n?e:1)}}),t.smudge&&!t.ticks[5]){let s=Wr(5);zs(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&zs(i,s.x,s.y)}t.total&&(Xe(i,"8",440,904,54,"lee","#1b2450"),t.seven||Xe(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(Gh(i,432,886,44,"#3a3836",5),Xe(i,"7",486,904,54,"lee","#3a3836"),Xe(i,"1",658,904,50,"lee","#3a3836"));let r=Ue.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var hu=Ee(.8,.46,.6).normalize();function Rg(n,e,t=.002,i=!1){let r=Wa(n,e,t);return i?Zs(r.clone().addScaledVector(hu,.1695),hu.clone().negate()):Zs(r,hu),r}var Ie={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function eo(n=!0){Ie.on=n,n?(Ie.lay=!1,mn(()=>({at:Ie.p.clone().addScaledVector(hu,Ie.rub?.07:.06),up:Ee(-.45,1,.25),...Od}),"pinch","i"),Zn=1/0):Jn(0)}function Zi(){Ie.on=!1,Ie.lay=!0,Jn(0)}var dl=null;function jS(){let n=p.phase==="night"&&!p.busy&&!p.corrected&&R.at==="book"&&R.t>=1&&Ue.top===1&&Ue.sheets[1]?.f<.05&&p.read.has("faizal")&&!ii?.h&&!Pn;if(n&&!Ie.on){let e=Wr(5);Ie.offer=Ie.rub=!0,Ie.tu=e.x/du+.02,Ie.tv=e.y/ml+.03,Ie.tup=.012,eo()}else!n&&Ie.offer&&(Ie.offer=!1,ii?.h?p.rubbing||(Ie.on=Ie.rub=!1,Ie.lay=!0):(Ie.rub=!1,Zi()))}function xl(n){dl={i:n,k:0},B("tick",{at:[1.46,.78,.45],g:.8})}function ew(n){Pn?.alone&&(R.at==="book"&&Ue.top===1?Ig(n):pu()),jS();let e=1-Ka(-n*13);if(Ie.u+=(Ie.tu-Ie.u)*e,Ie.v+=(Ie.tv-Ie.v)*e,Ie.up+=(Ie.tup-Ie.up)*e,dl){let t=dl;t.k=xs(1,t.k+n*2.6);let i=Wr(t.i),r=xs(1,t.k*2.6),s=ra(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),o=i.y-2+20*r-46*s;Ie.u=Ie.tu=a/du,Ie.v=Ie.tv=o/ml,Ie.up=6e-4,Ie.tup=6e-4,vs(t.i,t.k),t.k===1&&(zn.ticks[t.i]=1,vs(),dl=null,Ie.tup=.018)}if(Ie.on)Ie.p=Rg(Ie.u,Ie.v,Ie.up,Ie.rub);else if(Ie.lay){let t=Ue.sheets[Ue.top];t&&t.canvas===zn.page&&t.f<.05?Zs(Wa(.93,.86,.005),Ee(-.04,.012,-1)):Zs(Wa(1.1,.86,-.012),Ee(.06,.01,-1))}else Zs(null,Fd,!1)}var Pn=null;function tw(n){let e=n.x0,t=n.y0,i=ce.now,r=0,s=null,a=Wr(5),o={u:a.x/du,v:a.y/ml};return Ie.offer=!1,Pn={at:{...o},home:o,begun:!1,sound:0,alone:!1},p.rubbing=Ie.rub=!0,eo(),Ie.tup=.001,Ie.tu=o.u,Ie.tv=o.v,{step(l){!s&&(Pn?.begun||ce.now-i>.4)&&Ig(l)},move(l,c){if(s)return s.move(l,c);if(!Pn)return;let f=gl(ti(l,c)),u=Qa(l-e,c-t);if(e=l,t=c,r+=u,!f)return;let h=Tt(f.u-o.u)>.15||Tt(f.v-o.v)>.075;if(h&&!Pn.begun)return Pn=null,p.rubbing=Ie.rub=!1,Zi(),s=Pg(n),s.move(l,c);Pn.at.u=dt(f.u,o.u-.05,o.u+.05),Pn.at.v=dt(f.v,o.v-.03,o.v+.03),!h&&(Pn.begun||r+(p.scrubs||0)>(Tt(l-n.x0)>Tt(c-n.y0)?12:42))&&Cg(xs(u,40)/700)},up(l){if(s)return s.up(l);Pn&&(Pn.begun||(p.scrubs=(p.scrubs||0)+r,B("tap",{at:[1.46,.78,.47],g:.3}),Be.dab()),p.rub>.5&&!p.corrected&&!l?.cancelled?Pn.alone=!0:pu())}}}function pu(){Pn=null,p.rubbing=Ie.rub=!1,p.corrected||Zi()}function Cg(n){if(p.corrected||p.busy||p.phase!=="night")return;let e=Pn;e.begun||(e.begun=!0,Be.pull("rub")),p.rub=xs(p.rubMax??1,p.rub+n),zn.ticks[5]=0,zn.smudge=ra(.1,p.rub),vs(),ce.now>e.sound&&(e.sound=ce.now+.17,B("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),p.rub>=1&&(p.corrected=!0,pu(),Be.rubbed())}function Ig(n){let e=Pn;if(!e)return;if(p.busy||p.phase!=="night"){pu();return}let t=ce.now*15;Ie.tu=e.at.u+.03*Math.sin(t),Ie.tv=e.at.v+.012*Math.sin(t+.5),Cg(n*(e.alone?.36:.27))}function Pg(n){let e=Ue,t=e.sheets.length-1,i=0,r=null;return{move(s,a){let o=(n.y0-a)/(innerHeight*.34);if(!i&&Tt(o)>.03){if(i=o>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,B("page",{at:[1.4,.78,.45],g:.55,rate:.95}),mn(()=>({at:Wa(.8,dt(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(fu*dt(r.f))),up:Ee(-.2,1,.2),...Od}),"pinch","i"),Zn=1/0}r&&(r.to=i>0?dt(o):dt(1+o))},up(s){if(r){r.held=!1;let a=i>0?r.to:1-r.to;!s.cancelled&&a>.22?(Br(i),Be.page(e.top)):r.to=i>0?0:1,Jn(.1)}else if(!s.cancelled&&!s.moved&&!i){let a=gl(ti(s.x,s.y));a&&a.v>.55&&e.top<t?(Br(1),B("page",{at:[1.4,.78,.45],g:.55}),Be.page(e.top)):a&&a.v<.2&&e.top>1&&(Br(-1),B("page",{at:[1.4,.78,.45],g:.55}),Be.page(e.top))}}}}var it=null,Nd=new z,Mg=new Vt;function fl(n){let e=Dt[n];if(it)return;it={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},Rt.attach(e),it.p1=e.position.clone(),it.q1=e.quaternion.clone(),p.lifted=n,B("page",{g:.35,rate:1.25});let t=Nr[n].w,i=Nr[n].h,r=Math.tan(be.fov*fu/360);it.d=ra(t/(2*r*be.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),mn(()=>({at:Ee(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:Ee(.5,.45,.7).transformDirection(be.matrixWorld)}),"pinch","t"),Zn=1/0,Be.find(n)}function vl(){!it||!it.to||(it.to=0,Jn(.05),B("page",{g:.25,rate:1.1}))}function nw(n){if(!it)return;it.k+=(it.to-it.k)*(1-Ka(-n*8));let e=wt(it.k),t=it.m;Nd.set(0,.012+.002*Math.sin(ce.now*1.3),-it.d).applyMatrix4(be.matrixWorld),Mg.copy(be.quaternion),it.to||(it.parent.updateWorldMatrix(!0,!1),it.p1.copy(it.p0).applyMatrix4(it.parent.matrixWorld),it.parent.getWorldQuaternion(it.q1),it.q1.multiply(it.q0)),t.position.lerpVectors(it.p1,Nd,e),t.quaternion.slerpQuaternions(it.q1,Mg,e),!it.to&&it.k<.02&&(it.parent.add(t),t.position.copy(it.p0),t.quaternion.copy(it.q0),t.material.uniforms.probe.value.copy(it.pr),it=null,p.lifted=null)}var iw=(n,e)=>{let t=ds(ti(n,e),2,.006);return t?Ee(dt(t.x,-.4,.42),dt(t.y,.5,1.95),.004):Ee(0,1.3,.004)};function rw(n){let e=iw(n.x0,n.y0),t=ce.now,i=!1,r=!1;return mn(()=>({at:e,up:Fd,sx:.22,sy:-.34}),"fist","k"),Zn=1/0,{step(){if(!i&&!r&&ce.now-t>.34){i=!0,p.pressing=!0,vt.press.p[0]=dt(e.x+.14,-.26,.3),vt.press.at[0]=dt(e.x-.12,-.45,.3);let s=Ee(dt(e.x,-.36,.3),dt(e.y,1.12,1.42),.004);mn(()=>({at:s,up:Ee(0,.25,1),arm:Ee(.42,-.75,.55)}),"palm","p"),B("cloth",{g:.3}),Kt("press",.7),Be.press(!0)}},move(s,a,o,l){if(i)fd(o*.5,l*.5);else if(Qa(s-n.x0,a-n.y0)>22&&ce.now-t<.3)return r=!0,Wi(),"look"},up(s){r=!0,i?(p.pressing=!1,Be.press(!1),Jn(.05),R.at==="press"&&Kt("door",.6)):R.at==="door"&&!s.cancelled&&(Pt.tap=1,B("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),_.rattle=ra(_.rattle,.12),at(14),Jn(.5),Be.knock(ce.now))}}}var sw=()=>Ee(-.385+_.bolt*.083,1.15,.058),ul={at:[-.38,1.15,.05]};function aw(n){let e=ds(ti(n.x0,n.y0),2,.05)?.x??0,t=_.bolt,i=_.bolt,r=_.bolt,s=0,a=_.bolt,o=ce.now;p.bolting=!0,mn(()=>({at:sw(),up:Ee(.1,1,.25)}),"pinch","i"),Zn=1/0,B("bolt_move",{...ul,g:.35,rate:1.2});let l=f=>{let u=_.bolt;_.bolt=f,Tt(f-r)>.16&&(r=f,B("bolt_move",{...ul,g:.7,rate:.92+Math.random()*.16}),at(8)),(f===0&&u>0||f===1&&u<1)&&(B("bolt_clack",{...ul,g:1}),at(22))},c=!1;return{step(f){if(c||!p.siege||!_.bolt||i>.97||ce.now-o<.15)return;let u=ra(0,_.bolt-.42*f);t-=_.bolt-u,l(u),a=u},move(f){Tt(f-n.x0)>6&&(c=!0);let u=ds(ti(f,n.y0),2,.05);if(!u||!c)return;let h=t+(u.x-e)/.083*.82;!p.allowBolt&&h>.3&&(h=.3+(h-.3)*.16),h=dt(h,0,p.allowBolt?1:ra(.46,i)),s*(h-a)>0?a=h:Tt(h-a)>.07&&(s=Math.sign(h-a),a=h),l(h)},up(f){p.bolting=!1,Jn(.15),!p.allowBolt&&c&&_.bolt>i&&!f?.cancelled&&(B("rattle",{...ul,g:.6}),Be.locked("bolt"));let u=_.bolt,h=!p.allowBolt||f?.cancelled?u>.95&&p.allowBolt?1:0:u>.97?1:u<.1||s<=0?0:u>.4?1:0;h!==u&&(B("bolt_clack",{...ul,g:.9}),at(18)),_.bolt=h,h||(_.creep=0),h===1&&i<.97&&Be.unbolt()}}}function ow(n,e){let t=Dt["p_str"+n].position,i=t.z-.004,r,s,a=0,o=0,l=!1,c=(u,h)=>{let m=ds(ti(u,h),2,i);m&&(r=Ee(dt(m.x,t.x-.16,t.x+.16),dt(m.y,t.y-.2,t.y+.12),i),s={u:.5-(r.x-t.x)/.36,v:.5-(r.y-t.y)/.46})},f=u=>{p.board[n]||!s||Tt(s.u-.79)>.16||Tt(s.v-.55)>.13||(ce.now>a&&(a=ce.now+.16,B("rub",{at:[t.x,t.y,i],g:.55,rate:1.15+Math.random()*.3})),!l&&p.chalk[n]<.01&&(l=!0,Be.dust(n)),bg(n,s.u+Math.random()*.05-.025,s.v+Math.random()*.04-.02,u)>=1&&(p.board[n]=1,Jn(.6),Be.chalk(n)))};return c(e.x0,e.y0),mn(()=>({at:r,up:Ee(0,.8,.6)}),"point","i"),Zn=1/0,{step(u){f(u*.42)},move(u,h){let m=r;if(c(u,h),!r||!m)return;let v=m.distanceTo(r);o+=v,f(xs(v,.05)*1.5)},up(){Jn(.3)}}}function lw(){let n=ce.now,e=_.bolt>.9&&p.allowBolt,t=!1,i=0;mn(()=>({at:Ee(-.33,.995-.03*_.handle,.05),up:Ee(0,.5,1)}),"grip","m"),Zn=1/0;let r=()=>{t||(t=!0,Be.open())};return{step(){t||(_.handle=xs(1,_.handle+.2),e?ce.now-n>.3&&r():ce.now>i&&(i=ce.now+1.1,_.rattle=.7,B("rattle",{at:[-.35,1,.04],g:.7}),at([10,40,10]),Be.locked()))},move(){},up(s){Jn(.3),e&&!s.cancelled&&r()}}}var gr=null,Ud=.98;function Hr(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=Ud+(t-Ud)*n.scale.x,n.scale.y=1+.1*Math.sin(e*fu),n===he.ravicover&&cw(n.visible,e)}function cw(n,e){let t=he.kitbag;t.position.y=_.bagY-(n?.1*(1-wt(dt(e*1.3))):0),n&&(t.visible=e>.08)}function hw(n){gr=null;let e=he.ravishape.visible?he.ravishape:he.ravicover,t=0,i=!1;mn(()=>({at:Ee(2.38-1.2*t,.9-.12*t,2.42),up:Ee(0,1,0)}),"grip","m"),Zn=1/0;let r=0;return{move(s,a){i||(t=dt(Qa(s-n.x0,a-n.y0)/(innerHeight*.24)),Tt(t-r)>.3&&(r=t,B("blanket",{at:[1.7,.8,2.5],g:.6})),Hr(e,wt(t)*.9),t>=1&&(i=!0,Jn(.1),Hr(e,0),Be.pull(e===he.ravishape?"shape":"cover")))},up(s){i||(t<.3&&!s?.cancelled&&(t=.25,B("blanket",{at:[1.7,.8,2.5],g:.55}),Hr(e,wt(t)*.9),at(9)),Jn(.1),gr={o:e,k:wt(t)*.9})}}}var sn=(...n)=>e=>ps(e,n),Dd=new Vt,ou=new z,lu=new z,$a=(n,e=.012)=>t=>{let i=Dt[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(Dd).invert(),ou.copy(t.origin).sub(Nd.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(Dd),lu.copy(t.direction).applyQuaternion(Dd);let r=-ou.z/lu.z;if(!(r>0))return null;let s=ou.x+lu.x*r,a=ou.y+lu.y*r;return Tt(s)>=Nr[n].w/2+e||Tt(a)>=Nr[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},to=[["L",2.55,0,"chin"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),uw=()=>p.phase!=="hut"&&p.phase!=="title"&&p.phase!=="roll"&&p.phase!=="last"&&p.phase!=="end",Ct=()=>uw()&&!p.busy,Lg=()=>Ct()&&_.door<.15,Tg=()=>Lg()||p.morning===1&&_.door<.15,uu=[{id:"title",when:()=>p.phase==="title",hit:()=>0,tap:()=>Be.title()},{id:"putback",when:()=>it&&it.to,hit:()=>0,tap:vl},{id:"endpage",when:()=>p.phase==="end",hit:sn(1.4,.78,.475,.3,.04,.42),grab:n=>({move(){},up(){Be.page("end")}})},{id:"tick",when:()=>p.phase==="roll"||p.phase==="last"&&R.at==="book",at:["book"],hit:n=>{let e=gl(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*ml+12-Fr(0))/62);return t<0||t>7||e.v<.26?null:(uu.row=t,.01)},tap:()=>Be.tick(uu.row)},{id:"rub",when:()=>p.phase==="night"&&Ct()&&!p.corrected&&Ue.sheets[Ue.top]?.canvas===zn.page&&Ue.sheets[Ue.top].f<.05,at:["book"],hit:n=>{let e=gl(n),t=Wr(5);return e&&Tt(e.u-t.x/du)<.12&&Tt(e.v-t.y/ml)<.052?.01:null},grab:tw},{id:"page",when:()=>Ct()&&p.phase!=="last",at:["book"],hit:sn(1.4,.78,.475,.26,.04,.36),grab:Pg},{id:"book",when:()=>Ct()&&R.at!=="book",hit:sn(1.4,.78,.475,.26,.05,.36),go:"book"},{id:"dial",when:()=>Ct()&&!xr&&!(p.ringing&&!_.held),at:["dial"],hit:n=>{let{r:e}=il(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=il(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Tt(e.a-us(r));s=xs(s,Tt(s-2*fu)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(_.held||cu(),$S(t,e.a))}},{id:"phone",when:Ct,hit:sn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(_.held){ri();return}if(R.at==="dial"||p.ringing&&R.at==="desk")cu();else{let n=p.ringing;await mi(n?"desk":"dial")&&(n||p.ringing)&&cu()}}},{id:"torch",when:()=>Ct()&&!_.torch,hit:sn(1.94,.77,.48,.17,.12,.22),tap:async()=>{R.at!=="desk"&&R.at!=="dial"&&!await mi("desk")||(_.torch=!0,_.torchOn=!0,B("torch",{g:.7}),B("cloth",{g:.3}),at(12),Be.find("torch"))}},{id:"leaf",when:()=>Ct()&&_.doorTo>.5&&_.door>.7,at:["open","door"],hit:sn(.43,1.03,.45,.12,2.02,.92),tap:()=>{Yi(Ee(.4,1,.8),"palm","p",.5),Be.shut()}},{id:"out",when:()=>Ct()&&_.door>.7,at:["open","door"],hit:sn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>Ct()&&_.door>.7&&vt[R.at].out,hit:sn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,44].map(n=>({id:"chalk"+n,when:()=>Ct()&&p.phase==="night"&&!p.board[n],at:["d"+n],hit:$a("p_str"+n,.02),grab:e=>ow(n,e)})),{id:"count43",when:Ct,at:["d43"],hit:$a("p_str43",.02),tap:()=>{let n=Dt.p_str43.position;Yi(Ee(n.x-.09,n.y-.04,n.z-.004),"point","i",.6),B("tap",{at:[n.x,n.y,n.z],g:.4}),Be.dust(43)}},...[42,43].map(n=>({id:"d"+n,when:()=>Ct()&&vt[R.at].out,hit:sn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(R.at!=="d"+n){mi("d"+n);return}let e=vt[R.at].at[0]+.5;Yi(Ee(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)B("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});Be.other(n)}})),{id:"bolt",when:Tg,at:["door"],hit:n=>{let e=ps(n,[-.385+_.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:aw},{id:"handle",when:Tg,at:["door"],hit:n=>{let e=ps(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:lw},{id:"switch",when:Ct,at:["door","lockRavi","orders"],hit:sn(-.66,1.32,.02,.13,.17,.06),tap:()=>{Yi(Ee(-.65,1.32,.035),"point","i",.5),B("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),Be.switch()}},{id:"gap",when:Lg,at:["door"],hit:sn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:Ct,at:["door"],hit:n=>_.door<.1?ps(n,[0,1.15,0,.92,1.8,.03]):null,grab:rw},{id:"knockout",when:()=>p.shutOut,hit:n=>ps(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=Ee(dt(ti(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);Yi(e,"fist","k",.5),B("knock_me",{at:[e.x,1.3,-.1],g:1}),_.rattle=.12,at(14),Be.knock(ce.now)}},{id:"door",when:()=>Ct()&&R.at!=="door"&&!vt[R.at].out&&_.door<.7,hit:sn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>Ct()&&!["door","open"].includes(R.at)&&!vt[R.at].out&&_.door>.7,hit:sn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>Ct()&&!_.held,at:["desk","dial"],hit:$a("p_card",.012),tap:()=>fl("p_card")},{id:"lever",when:Ct,at:["desk","dial"],hit:sn(1.575,1.66,.02,.12,.26,.08),tap:()=>{B("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),at(8),Be.lever()}},{id:"orders",when:Ct,hit:sn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_note","p_photo"].map(n=>({id:n,when:()=>Ct()&&Tt(_.lockRavi)>1,at:["lockRavi"],hit:$a(n,.026),tap:()=>fl(n)})),{id:"p_birthday",when:()=>Ct()&&Tt(_.lockRavi)>1,at:["lockRavi"],hit:$a("p_birthday",.03),tap:()=>fl("p_birthday")},{id:"p_cig",when:()=>Ct()&&Tt(_.lockLee)>1,at:["lockLee"],hit:$a("p_cig",.03),tap:()=>fl("p_cig")},{id:"boots",when:()=>Ct()&&Tt(_.lockLee)>1,at:["lockLee","low"],hit:sn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{R.at!=="low"&&!await mi("low")||(Yi(Ee(-1.52,.2,.46),"point","i",.9),B("drip",{at:[-1.5,.2,.4],g:.8}),Be.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:Ct,hit:sn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(R.at!==n){let t=!["lockRavi","lockLee","low"].includes(R.at);if(!await mi(n))return;if(Tt(_[n+"To"])>1||t&&p.found.size<1){n==="lockRavi"&&Tt(_.lockRaviTo)>1&&nn(-.76,1.27,.5,.9);return}}Tt(_[n+"To"])<1?fw(n,e):n==="lockRavi"&&(B("page",{g:.25}),nn(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>Ct()&&!p.bare,at:["bed"],hit:sn(1.95,.68,2.55,1.95,.6,1),grab:hw},{id:"bedRavi",when:Ct,hit:sn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...to.map(n=>({id:"sleep",when:Ct,hit:sn(...n.box),tap:async()=>{Qa(be.position.x-n.at[0],be.position.z-n.at[2])>2.9?await mi(n.at[2]>4?"aisle":"bed")&&nn(...n.at):Be.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:Ct,hit:sn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],kd=n=>uu.unshift(...n);function fw(n,e){let t=Tt(_[n+"To"])<1;_[n+"To"]=t?2.6*(_.lockSign||1):0,Yi(Ee(e+.22,1.15,.56),"pinch","i",.5),B(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),at(12),t&&(Be.find(n),n==="lockRavi"&&nn(-.76,1.27,.5,.9))}var dw=["door","lockRavi","lockLee","bed","aisle","window","desk"];function pw(n,e){let t=ds(ti(n,e),1,0);if(t&&vt[R.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Tt(t.x)>2.9)return null;let i=null,r=9;for(let s of dw){let a=Qa(vt[s].p[0]-t.x,vt[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var mw=new Set(["in","chalk42","chalk44","count43","d42","d43","knockout","putback"]);function Dg(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=ti(n+r,e+s);for(let l of uu){if(p.phase==="night"&&vt[R.at].out&&!mw.has(l.id)||l.when&&!l.when()||l.at&&!JS(l))continue;let c=l.hit(o);c==null||c!==c||c+a<i&&(i=c+a,t=l)}if(t&&!r&&!s)break}return t}function Ag(n){_.held&&ri(),mi(n)}var ii=null;function Bd(n,e,t,i){if(Be.any(),ii){if(!i)return;mu(ii.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:ce.now,moved:!1,h:null,target:null};if(ii=r,_.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(R.at)){r.target={tap(){_.torchOn=!_.torchOn,B("torch",{g:.6,rate:_.torchOn?1:.92}),at(8)}};return}r.target=Dg(e,t),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function zd(n,e,t){let i=ii;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,Qa(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&p.phase!=="title"&&(R.grab=!0,fd(r,s))}function Vd(n){let e=ii;if(!e||e.id!==n)return;if(ii=null,R.grab=!1,e.h){e.h.up(e);return}if(e.moved){let i=vt[R.at].up;i&&R.t>=1&&Ct()&&Tt(e.x-e.x0)>innerWidth*.3&&Tt(e.x-e.x0)>Tt(e.y-e.y0)*1.3&&Ag(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==R.at&&mi(t.go);else if(Ct()){let i=pw(e.x,e.y),r=vt[R.at].up;r?Ag(r):_.held?ri():i&&i!==R.at&&mi(i)}}}var mu=n=>{if(ii&&(n==null||n===ii.id)){let e=ii;ii=null,R.grab=!1,e.cancelled=!0,e.h?.up(e)}};function Gd(n){ii?.h?.step?.(n),KS(n),ew(n),nw(n),_.handle>.01&&(_.handle*=Ka(-n*5)),gr&&(gr.k*=Ka(-n*7),Hr(gr.o,gr.k),gr.k<.01&&(Hr(gr.o,0),gr=null)),_.boltTurn=(_.boltTurn||0)+((p.bolting?.5:0)-(_.boltTurn||0))*(1-Ka(-n*12)),yn.muffle+=((p.pressing?1:R.at==="gap"?.7:R.at==="door"?.25:0)-yn.muffle)*(1-Ka(-n*6)),yn.inside=wt(Tt(_.door)/1.2),ce.now>Zn&&(Wi(),Zn=1/0)}function gu(){ii=null,xr=null,dl=null,gr=null,Zn=0,Ie.on=Ie.lay=Ie.rub=Ie.offer=!1,Pn=null,_.dial=0,it&&(it.m.material.uniforms.probe.value.copy(it.pr),it.parent.add(it.m),it.m.position.copy(it.p0),it.m.quaternion.copy(it.q0),it=null),p.lifted=null,Wi(),_.held=!1}var{abs:sa,sign:Ng,max:gw,min:xw,exp:Ug,random:vw,sin:_w}=Math,ve={on:!1,kind:"it",x:-14,tx:-14,speed:1.05,stride:0,foot:0,down:0,away:!1,near:0},no=()=>ve.kind==="ravi",Fg={it:.7,ravi:.46};function xu(n,e){Object.assign(ve,{on:!0,kind:n,x:e,tx:e,stride:0,foot:0,down:0,away:!1,near:0,face:void 0,z:void 0,inside:!1}),ve.speed=n==="it"?1.12:.52}var _s=()=>{ve.on=!1,Wt.it.on=Wt.ravi.on=!1,Pe.sil.value.y=0,Pe.feet.value.z=0},_l=async(n,e)=>{ve.tx=n,e&&(ve.speed=e),await je(()=>sa(ve.x-ve.tx)<.02)};function yw(){let n=[ve.x,.1,-1],e=ve.quiet?.35:.9;no()?ve.foot++%2?B("drag",{at:n,via:"out",g:e*.8,rate:.95+vw()*.1}):B("boot"+ve.foot%3,{at:n,via:"out",g:e*.7,rate:.92}):B("boot"+ve.foot++%3,{at:n,via:"out",g:e,rate:1})}function Og(n){let e=ve,t=Pe.sil.value,i=Pe.feet.value;if(e.on){let r=e.tx-e.x;if(sa(r)>.02){let u=xw(sa(r),e.speed*n);e.x+=Ng(r)*u,e.stride+=u,e.stride>Fg[e.kind]&&(e.stride=0,yw())}else e.x=e.tx;let s=sa(r)>.02,a=no()?_w(e.stride/Fg.ravi*6.28)*.05:0;t.set(e.x+a,(e.down?0:.92)*wt((9-sa(e.x))/4),.16);let o=s?.06:0,l=e.down?.26:.11;i.set(e.x-l+o,e.x+l-o,sa(e.x)<1.3?1:0);let c=Wt[e.kind],f=Wt[e.kind==="it"?"ravi":"it"];if(f.on=!1,c.lit=e.kind==="it"&&vt[R.at].out?.4:void 0,c.on=sa(e.x)<(vt[R.at].out?15:2)&&!e.inside&&!(e.down&&e.kind==="ravi"&&R.at!=="gap"),vt[R.at].out&&!no()&&s){let u=Math.floor(e.x/.8)*.8;u!==e.q&&(e.q=u,_.dip=.13)}else e.q=e.x;c.x=e.q+.02,c.z=e.z??(vt[R.at].out?-1.15:-.78)-(e.back||0)-(no()&&R.at==="gap"?.16:0),c.yaw=s?Ng(r)*1.57:e.face??(e.away?3.14:0),c.y=no()?-.03:0,c.rz=no()?R.at==="gap"?.28:.12:0}else t.y*=Ug(-n*6),i.z*=Ug(-n*8)}async function $n(n=[.55,.55],e={}){let t=n.length+1;e.silent||Ce(e.text||["","(One knock.)","(Two knocks.)","(Three knocks.)","(Four knocks.)"][t]||`(${t} knocks.)`,"",2.4,2);for(let i=0;i<t;i++)B(e.sound||"knock"+i%3,{at:[ve.x+.05,e.low?.5:1.32,-.12],via:"out",g:e.g??1,rate:e.rate||1}),_.rattle=gw(_.rattle,.22*(e.g??1)),at(R.at==="press"||R.at==="door"?18:0),i<t-1&&await I(n[i])}function aa(n=1){B("thump",{at:[ve.x,1.1,-.1],via:"out",g:n}),_.rattle=1.3*n,R.shake=R.at==="press"?.8*n:R.at==="door"?.4*n:.12,at([30,30,40])}var{sin:Vn,cos:kg,exp:yl,random:bw,max:C3,min:I3,PI:bl,abs:P3}=Math,Ji=(n,e,t)=>new z(n,e,t),Bg=["lean","sit","fallen","slump"],te={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:Ji(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:Ji(4.42,-1.22,-1.46),beamAim:Ji(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0},Wd={lean:Ji(),sit:Ji()},tn={},vu=[],Sl=()=>te.ready||=_0().then(n=>(vu=n,Sw(),te.ok=!0,!0)).catch(n=>(console.warn("hut",n),te.ready=null,!1));function qr(n,e){return n.layers.set(1),n.frustumCulled=!1,Rt.add(n),tn[e]=n,n}var io=(n,e)=>Os(n,e,{transparent:!0,depthWrite:!1,blending:Po});function Sw(){for(let l of vu)he[l].layers.set(1),he[l].visible=!0;Pt.mesh.layers.enable(1);for(let[l,c,f]of[[0,-26,0],[24,0,-bl/2],[-24,0,bl/2]]){let u=new ft(pn(90,40),Xo(-1));u.position.set(l,6,c),u.rotation.y=f,qr(u,"sky"+f)}let n="uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}";for(let[l,c,f]of[[-1.92,.62,5],[-3.4,.72,16],[-6.2,.7,26]]){let u=new ft(pn(f,7),io(l<-3?n.replace("i<3","i<2"):n,{dense:{value:c}}));u.position.set(0,2.6,l),qr(u,"rain"+l)}let e=new ft(pn(9,7),io(n.replace("i<3","i<2"),{dense:{value:.72}}));e.rotation.y=bl/2,e.position.set(7.5,2.4,-2),qr(e,"rainside");let t=Vg([[0,0,0],[0,.042,0]],.0011,[196,158,104]);qr(t,"stick");let i=Vg([[0,.04,0],[0,.0455,0]],.0019,[120,26,16]);t.add(i),i.layers.set(1),qr(new ft(pn(.13,.17),io("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),qr(new ft(pn(.05,.05),io("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new ft(Mw(.053,.015,.036),Xn({tex:Xi(ww()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,qr(r,"box");let s=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[l,c,f,u]of s){let h=new ft(pn(2.6*u,2.6*u),io("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));h.position.set(l,c,f),qr(h,"camp"+l).face=!0}let a=new ft(pn(.07,.07),io("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));a.position.set(-.35,.578,.52),a.rotation.x=-bl/2,qr(a,"lens");for(let l of["lean","sit"]){let c=he["ravi_"+l];c.userData.q=c.quaternion.clone(),c.userData.y=c.position.y}he.extra.userData.far=he.extra.position.clone(),he.extra.material.defines.RANGE_VISITOR=1;let o=he.ravi_sit.material;o.defines.RAVI_SIT=1,o.uniforms.expression={value:new Float32Array(2)},o.uniforms.gaze={value:new Float32Array(2)},Wd.lean.set(...zg.lean),Wd.sit.set(...zg.sit)}var zg={lean:[.31,.895,.23],sit:[.3,.99,.31]};function ww(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function Mw(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],o=[];return i.forEach(([l,c,f,u,h,m,v,S,x],d)=>{let w=Ji(u,h,m).cross(Ji(v,S,x)).normalize(),P=d===2||d===3;for(let[E,C]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(l+u*E+v*C,c+h*E+S*C,f+m*E+x*C),s.push(w.x,w.y,w.z),a.push(P?E+.5:.5+E*.02,P?C+.5:.06);o.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)}),Ti(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function Vg([n,e],t,i){let r=[],s=[],a=[],o=[],l=6;for(let[c,f]of[[n[1],0],[e[1],l]])for(let u=0;u<l;u++){let h=u/l*2*bl;if(r.push(kg(h)*t,c,Vn(h)*t),s.push(kg(h),0,Vn(h)),a.push(...i.map(m=>(m/255)**2*255),255),!f){let m=(u+1)%l;o.push(u,u+l,m,m,u+l,m+l)}}return new ft(Ti(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(a),new Uint16Array(o)),Xn({vcol:!0,live:1}))}function ro(n){te.on=n,_.hut=n?te.expo:0,be.layers.set(n?1:0),be.far=60,Pe.bare.value=n?1:0,Pe.lampAt.value.set(1.162,1.07,.292),Pt.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Wt.it.on=Wt.ravi.on=!1,Pe.gap.value=0)}var vr=n=>{if(te.pose=n,te.glance=te.nod=0,te.voice=null,n==="sit"){let e=he.ravi_sit.material.uniforms;e.gaze.value.fill(0),e.expression.value.fill(0),te.blinkAt=Sn+1.35}},Tw=Ji(0,1,0),Hg=Ji(),Gg=Ji(),Aw=new Vt,Sn=0,wl=(n,e,t)=>Hg.set(n,e,t).applyMatrix4(be.matrixWorld).clone();function Wg(n){if(!te.on)return;Sn+=n;for(let i of Bg){let r=he["ravi_"+i];if(r.visible=te.pose===i,r.visible&&r.userData.q){let s=.006*Vn(Sn*1.3)+.003*Vn(Sn*.53);r.rotation.set(s,0,.5*s),r.position.y=r.userData.y+.002*Vn(Sn*1.3)}if(i==="fallen"&&r.visible){let s=.01*Vn(Sn*2.1)+.006*Vn(Sn*5.3);r.rotation.set(s,.5*s,s)}}if(te.pose==="sit"){let i=he.ravi_sit.material.uniforms,r=i.gaze.value,s=i.expression.value,a=1-yl(-n*5),o=Sn-te.blinkAt;s[0]=wt(o/.065)*(1-wt((o-.075)/.115)),o>.19&&(te.blinkAt=Sn+2.4+bw()*3.1);let l=te.voice?.energy?.()||0;s[1]+=(l-s[1])*(1-yl(-n*(l>s[1]?32:16))),r[0]+=(te.glance+.035*Vn(Sn*1.6)-r[0])*a,r[1]+=(te.nod+.023*Vn(Sn*2.3)-r[1])*a}te.near?he.extra.position.set(-.18,-.12,-5.4):he.extra.position.copy(he.extra.userData.far),he.extra.visible=te.extra,he.hutphone.visible=te.handset,he.morningphone.visible=!te.handset,he.huttorch.visible=te.torch,tn.lens.visible=te.torch;for(let i in tn)i.startsWith("rain")&&(tn[i].visible=te.rain>.02);for(let i in tn)tn[i].face&&(tn[i].quaternion.copy(be.quaternion),tn[i].visible=!te.morning);te.flame+=(te.flameTo-te.flame)*(1-yl(-n*(te.flameTo>te.flame?16:9)));let e=te.flame*(.9+.07*Vn(Sn*19)+.05*Vn(Sn*31+1)+.03*Vn(Sn*47));_.L.lamp=_.T.lamp=0,Pe.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),Pe.lampAt.value.copy(te.at).add(Hg.set(.002*Vn(Sn*23),.022,.002*Vn(Sn*17))),tn.stick.visible=te.stick>0,tn.stick.visible&&(tn.stick.position.copy(te.base||=Ji(1,1,.5)),tn.stick.quaternion.setFromUnitVectors(Tw,Gg.copy(te.at).sub(te.base).normalize())),tn.flame.visible=te.flame>.02,tn.flame.position.copy(te.at).y+=.021,tn.flame.quaternion.copy(be.quaternion),tn.box.visible=te.box,te.box&&(tn.box.position.copy(wl(-.068,-.145-.2*(1-wt(te.boxK??1)),-.44)),tn.box.quaternion.copy(be.quaternion).multiply(Aw.setFromAxisAngle(Gg.set(1,.25,.1).normalize(),.75)));let t=Wd[te.pose];te.ember+=(te.emberTo-te.ember)*(1-yl(-n*2.4)),tn.ember.visible=!!t&&te.ember>.02,t&&(tn.ember.position.copy(t),tn.ember.quaternion.copy(be.quaternion),tn.ember.material.uniforms.k.value=te.ember*(.8+.2*Vn(Sn*9))),te.beam+=(te.beamTo-te.beam)*(1-yl(-n*6)),Pe.torch.value=te.beam*(.94+.06*Vn(Sn*27)),Pe.torchAt.value.copy(te.beamAt),Pe.torchTo.value.copy(te.beamAim).sub(te.beamAt).normalize();for(let i of Bg)he["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);Pe.amb.value.multiplyScalar(1.4),_.hut=te.expo,Pe.gap.value=0}var qd=()=>{let n=be.layers.mask,e={};be.layers.set(1);for(let t of vu)e[t]=he[t].visible,he[t].visible=!0;En.compile(Rt,be),En.render(Rt,be);for(let t of vu)he[t].visible=e[t];be.layers.mask=n};var{random:$d,hypot:W3,min:q3,max:qg,PI:Ew,sin:Rw}=Math,Yd=[.2,1,.15],_u=[.8,.45,-.06],Zd=[11,1.5,-6],fe={},Su;fe.hold=()=>Yg();var Xg=n=>{Su=n};async function xn(n,e=.5,t={}){let i=await Su(n,"Ravi",{at:fe.voice||Yd,g:2.1,wet:.15,ref:1.2,face:te.pose==="sit",...t},e);return te.voice=i,await I(i.len+e),te.voice=null,!0}var Ml=async(n,e=.4)=>{let t=await Su(n,"You",{via:"head",g:1},e);await I(t.len+e)},bu=(n,e=!0)=>{Pe.flash.value=n,I(.1).then(()=>{Pe.flash.value=n*.75}),I(.22).then(()=>{Pe.flash.value=qg(Pe.flash.value,n*.9)}),e&&B("thunder"+($d()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},Cw=n=>{Object.assign(_.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},Xd=()=>wl(-.068+.03*fe.k,-.132+.007*fe.k,-.43);function Yg(){let n=()=>(fe.lit?Ee(-.42,.9,-.05):Ee(-.92,.34,-.12)).normalize().transformDirection(be.matrixWorld);te.stick=1,mn(()=>{let e=te.at.clone().addScaledVector(n(),-.046);return te.base=e,{at:e,up:fe.lit?Ee(.75,.55,.35).transformDirection(be.matrixWorld):Ee(-.3,1,.2),sx:fe.lit?.44:.3,sy:fe.lit?-.56:-.46,sz:fe.lit?-.12:-.02}},"pinch","i")}var Iw=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!fe.strike||(i=qg(i,Math.hypot(s-n.x0,a-n.y0)/e),fe.k=.8-1.65*dt(i),!r&&i>.18&&(r=!0,B("strike",{at:[.95,.95,.45],g:1,rate:.95+$d()*.1}),at(10)),i>=1&&(t=!0,fe.struck=!0))},up(s){t||!fe.strike||(fe.k=.8,!(s?.cancelled||!r)&&(fe.tries++,te.flame=.95,at(12),ln("Swipe across the box",3)))}}};kd([{id:"strike",when:()=>te.on&&fe.strike,hit:()=>.001,grab:Iw},{id:"crate",when:()=>te.on&&fe.knock,hit:()=>.001,tap:n=>{fe.taps.push(ce.now);let e=ti(n.x0,n.y0),t=(_u[1]-e.origin.y)/e.direction.y,i=t>0?e.at(t,Ee()):Ee(..._u);Yi(Ee(dt(i.x,.62,.98),_u[1],dt(i.z,-.16,.08)),"fist","k",.5),B("knock1",{at:_u,g:1.2,rate:1.15}),at(14)}},{id:"run",when:()=>te.on&&fe.run,hit:()=>.001,tap:()=>{fe.gone=!0}},{id:"hold",when:()=>te.on&&fe.reach,hit:()=>.001,grab:()=>(fe.holding=!0,B("grip",{at:[4.4,-.4,-1.8],g:1}),at([18,30,18]),{move(){},up(){fe.holding=!1}})},{id:"receiver",when:()=>te.on&&fe.receiver,hit:()=>.001,tap:()=>{fe.lifted=!0}}]);async function wu(){for(let o in fe)delete fe[o];Object.assign(fe,{k:.8,tries:0,taps:[]}),p.phase="hut";let n=Sl(),e=!1;if(await ll("2150","Pulau Tekong, August 1996. The range, out of bounds.",3.6),n.then(o=>{e=o?"yes":"no"}),await je(()=>e,14),e!=="yes")return;qd(),ro(!0),Object.assign(te,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),vr("lean"),Cw({moon:.3,spill:.22}),Object.assign(_.L,_.T),Ai("hut"),Mt("fan",0,.1),Mt("zinc",1,1.2),Mt("rain",.7,1),Mt("rainOut",0,.1),Mt("night",.8,1),R.onStep=()=>te.on&&B("mud"+(fe.step=((fe.step||0)+1)%3),{at:[R.p.x,.05,R.p.z],g:.9}),await Ot(0,1.8),await I(.5),await xn("h_lee",.5),bu(.22),await I(.5),await xn("h_light",.3),te.box=!0;for(let o=0;o<=12;o++)te.boxK=o/12,await I(.03);te.at.copy(Xd()),fe.lit=!1,Yg(),fe.strike=!0;let t=ce.now,i=!1;for(;!fe.struck&&ce.now-t<24;)te.at.copy(Xd()),!i&&ce.now-t>1.6&&!fe.tries&&(i=!0,ln("Swipe across the box",9)),await je(()=>fe.struck,.001);fe.strike=!1,In(),B("flare",{at:[.9,1,.45],g:1.1}),at([10,20,30]),te.flame=1.6,te.flameTo=1,fe.lit=!0,te.expo=2;let r=Xd(),s=Ee(.375,.925,.285);await I(.45);for(let o=1;o<=40;o++)te.at.lerpVectors(r,s,wt(o/40)).y+=.05*Rw(o/40*Ew),o===8&&(te.box=!1),await I(.028);await I(.35),te.emberTo=1,B("puff",{at:Yd,g:.5,rate:1.5}),await I(1.1),te.emberTo=.5;let a=Ee(.6,1,.33);for(let o=1;o<=24;o++)te.at.lerpVectors(s,a,wt(o/24)),await I(.03);B("puff",{at:Yd,g:.8}),await xn("h_last",.9),te.flameTo=.55,await I(.7),te.flame=0,te.flameTo=0,B("fizz",{at:[.6,1,.3],g:.8}),te.stick=0,Wi(),await I(.35),vr(""),await I(.75),vr("sit"),te.expo=2.5,B("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])_.tubeF=o,_.L.tube=_.T.tube=1,await I(.07);B("tap",{at:[-.3,.6,.5],g:.9}),await I(.4),_.tubeF=1,await I(1),Lw(),await xn("h_sunday",1.1),te.glance=-.42,await xn("h_seven",.2,{delay:.2}),R.grab||nn(-4.6,.75,-8.6,.7),await I(.9),bu(1),await I(2.6),te.glance=.38,await xn("h_phone",.4),R.grab||nn(.55,1.3,1.5,.8),await I(2.4),te.glance=0,Jd(),await I(.6),await xn("h_knock",.3),nn(.62,.55,0,.9),await I(.3),await xn("h_try",.1),te.nod=.16,await Dw(),te.nod=0,Jd(),await xn("h_see",1.2),await xn("h_why",.7),await Ml("h_miss",.65),await Pw(),await xn("h_book",1),await xn("h_ans",.7),await Ml("h_can",.7),await Nw()}var Jd=()=>{R.grab||nn(-.02,.86,-.33,.8)};async function Pw(){let n=fe.taps.length===3,e=n?[fe.taps[1]-fe.taps[0],fe.taps[2]-fe.taps[1]]:[.4,.4];fe.listening=!0,Mt("zinc",.24,.3),Mt("rain",.18,.3),await I(.55);let t=[-1.55,1.3,-11.75];for(let i=0;i<3;i++)B("knock1",{at:t,g:.94,ref:9,rate:1.15,lp:2200}),i||(te.glance=-.52,Ce(n?"(My three knocks. Out on the range.)":"(Three knocks from the range.)","",2.3,2)),i<2&&await I(dt(e[i],.14,.9));await I(1.1),await xn("h_extra",.35),R.grab||nn(...t,1.1),await I(1.1),_.tubeF=.04,te.extra=!0,bu(1),await I(.65),te.extra=!1,await I(.68),te.near=!0,te.extra=!0,bu(.84,!1),await I(.64),te.extra=te.near=!1,_.tubeF=1,Mt("zinc",1,.65),Mt("rain",.7,.65),fe.listening=!1,await I(.65),te.glance=0,Jd()}async function Lw(){for(;te.on&&te.pose==="sit"&&_.T.tube&&(await I(5+$d()*6),!!_.T.tube);)fe.listening||(_.tubeF=.25,await I(.07),_.tubeF=1,await I(.09),_.tubeF=.5,await I(.05),_.tubeF=1)}async function Dw(){let n=0;for(let e=0;e<4;e++){fe.taps=[],fe.knock=!0;let t=ce.now;if(e||I(3.5).then(()=>{fe.knock&&!fe.taps.length&&ln("Knock on the crate",8)}),await je(()=>fe.taps.length&&ce.now-fe.taps[fe.taps.length-1]>.95,11),fe.knock=!1,In(),fe.taps.length===3||e===3)break;n++;for(let i=0;i<3;i++)B("knock1",{at:[.1,.4,.1],g:1,rate:1.05}),await I(.4);if(Ce("(He knocks. One, two, three.)","",2.4,2),!fe.taps.length&&n>1)break;await I(.7)}await I(.25);for(let e=0;e<2;e++)B("knock2",{at:[.1,.4,.1],g:1.1,rate:1.05}),await I(.36);Ce("(Ravi knocks twice.)","",2,2),await I(.7)}async function Nw(){B("whistle",{at:Zd,g:1.3,ref:4}),Ce("(A whistle.)","",2,2),await I(.6);let n=Su("s_who","Sergeant",{at:Zd,g:2.6,ref:4,wet:.5},.1);_.T.spill=1,R.grab||nn(4,1.1,-5,1.6),await n,await I(.7),_.T.tube=0,_.tubeF=0,B("torch",{at:[-.3,.6,.5],g:.9}),te.emberTo=te.ember=0,te.torch=!1,vr(""),fe.run=!0,xn("h_run",.1,{at:[1.2,1.4,-1.4]}),ln("Run",6),await je(()=>fe.gone,5),fe.run=!1,In(),rn(.25,.5),R.breath=3,te.expo=3,await Kt("hutout",.95),Mt("zinc",.35,.6),Mt("rain",1.6,.4),at(10),await Kt("plank",1.25),B("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),Kt("across",.9),await I(.35),Ce("(The plank. Something heavy, behind you.)","",2.6,2),R.shake=.5,at([30,40,60]),await je(()=>R.t>=1,2),await I(.5),vr("fallen"),fe.voice=[4.1,-.8,-1.8],await Ml("y_ravi",.1),te.beamTo=1.5,_.T.spill=.5,await Kt("edge",1.7),rn(0,1),await I(.4),await xn("h_leg",.6),await Uw()}async function Uw(){let n=ce.now,e=!1;fe.reach=!0;let t=0,i=0,r=!1,s=ce.now,a=[()=>xn("h_go",.5),()=>xn("h_come",.4),()=>Ml("h_prom",.9)],o=!1,l=!1,c=()=>mn(()=>({at:Ee(...yu),up:Ee(.2,1,.2),sx:.16,sy:-.1,sz:-.12}),"grip","m"),f=()=>mn(()=>({at:Ee(yu[0]+.17,yu[1]+.17,yu[2]+.03),up:Ee(0,1,0),sx:.18,sy:-.16,sz:-.1}),"palm","p");for(I(.9).then(()=>{fe.reach&&!fe.holding&&f()});;){await I(.05);let u=ce.now-n,h=!r&&!fe.holding&&u>20;if(!r&&!fe.holding&&t&&!o&&i<3&&u>2&&!e&&(e=!0,ln("Hold on until he finishes",6),at([12,70,12])),!!fe.holding!==r)if(r=!!fe.holding,r)In(),t++,R.shake=.12,c();else{if(i>=3&&!o)break;n=ce.now,e=!1,f(),o||(o=!0,xn("h_dont",.3).then(()=>{o=!1}))}if(!r&&!o&&!t&&ce.now-s>2.6&&!l&&(l=!0,ln("Hold his hand",9)),(r||h)&&!o&&i<3&&(o=!0,a[i++]().then(()=>{o=!1})),i>=3&&!o){if(h||!r)break;if(!fe.whistled)fe.whistled=ce.now,B("whistle",{at:Zd,g:.8,ref:4}),Ce("(Last parade.)","",2.4,2);else if(ce.now-fe.whistled>3.4&&!fe.tipped)fe.tipped=!0,ln("Let go",9);else if(ce.now-fe.whistled>26)break}}fe.reach=!1,In(),Wi(),at(24),B("grip",{at:[4.4,-.4,-1.8],g:.5,rate:.8}),await I(.5),B("torch",{at:[4.6,-.6,-1.7],g:.6}),te.beamTo=0,R.oy+=.1,await I(.7),Kt("across",1.1),xn("h_dont",.2,{g:1.6}),await I(1),await Ot(1,.9);for(let u=0;u<6;u++)B("mud"+u%3,{via:"head",g:.7-u*.07}),await I(.27);Kd(),Ze.met=!0,mr(),await I(.5)}var yu=[4.39,-.36,-1.67],Zg=()=>{te.on&&Kd()};function Kd(){ro(!1),R.onStep=null,R.breath=1,Nt(null),Wi(),te.stick=0,te.box=!1,te.beam=te.beamTo=0,_.tubeF=1,vr(""),Mt("zinc",0,.4),Mt("rain",1,.6),Mt("rainOut",1,.4),Mt("night",1,.6),Mt("fan",1,.6),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(_.L,_.T)}async function Mu(){if(!te.ok&&!await Promise.race([Sl(),I(8)]))return;for(let t in fe)delete fe[t];let n=p.phase;p.phase="hut",qd(),ro(!0),Object.assign(te,{extra:!1,near:!1,box:!1,flame:0,flameTo:0,stick:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:0,handset:!1,torch:!1,morning:!0,expo:2.2}),vr("slump"),_.dawn=1,Object.assign(_.T,{lamp:0,corr:0,moon:1.5,tube:0,spill:0,amb:2}),Object.assign(_.L,_.T),Mt("fan",0,.1),Mt("rain",.08,.4),Mt("rainOut",0,.1),Mt("zinc",0,.1),Mt("night",.5,.5),R.onStep=()=>te.on&&B("mud"+(fe.step=((fe.step||0)+1)%3),{at:[R.p.x,.05,R.p.z],g:.5}),Ai("back"),B("koel",{at:[6,5,-14],g:.5,ref:5}),await Ot(0,2.4),await I(1.4),await Kt("found",3.4),await I(1.2),fe.receiver=!0;let e=ce.now;B("crackle",{at:[.45,.2,1],g:.5}),I(5).then(()=>{fe.receiver&&!fe.lifted&&ln("The receiver is still in his hand",7)}),await je(()=>fe.lifted,13),fe.receiver=!1,In(),Yi(Ee(.47,.24,.98),"grip","m",3.4,Ee(0,1,.3)),B("cloth",{g:.4}),await I(1.1),B("crackle",{via:"phone",g:.4}),await I(.8),B("present",{via:"phone",g:1.1}),Ce("Present, Sergeant.","Phone, in your voice",2.8),await I(2.6),Nt("tone"),await I(1.3),Nt(null),await Ot(1,1.8),Kd(),p.phase=n}async function Tu(){if(!te.ok)return;let n=he.ravi_slump,e=n.position.clone(),t=n.rotation.y,i=p.phase;n.position.set(-.36,0,-.44),n.rotation.y=-1.95,n.layers.enable(0),n.visible=!0,Pe.bare.value=0,p.phase="hut",p.allowBolt=!0,p.morning=1,Ai("door"),bn(.35,1),B("koel",{at:[-3,5,-14],g:.5,ref:5}),await Ot(0,2.6),await I(.8),B("knock2",{at:[0,.25,-.1],via:"out",g:.8,rate:.8}),Ce("(One knock. Low down, and slow.)","",3,2);let r=ce.now;I(4).then(()=>{p.morning===1&&_.bolt<.5&&ln("Draw the bolt",8)}),await je(()=>p.morning===2||_.bolt>=1||ce.now-r>16,17),In(),_.bolt<1?(_.bolt=1,B("bolt_clack",{at:[-.38,1.15,.02],g:1})):await I(.5),p.morning=2,Kt("open",.9),_.doorTo=1.45,B("door_open",{at:[.1,1,0],g:.9}),await I(.8),nn(-.12,.42,-.42,.9),await I(1.9),Kt("sill",1.9),await I(2.2),await Ml("y_ravi",.6);for(let s=0;s<2;s++)B("knock2",{at:[-.1,.05,-.4],g:.8,rate:.85}),at(12),await I(.75);Ce("(His knuckles, on the floor. Twice.)","",3.2,2),await I(3.6),await Ot(1,1.8),n.layers.disable(0),n.position.copy(e),n.rotation.y=t,n.visible=!1,p.morning=0,p.phase=i,_.doorTo=_.door=0,_.bolt=0}var Jg={h_lee:"Lee. Hey, Lee.",h_light:"You got light or not?",h_last:"Last two sticks. One for you.",h_sunday:"This Sunday I\u2019m going home. My mother\u2019s birthday. I promised already.",h_knock:"Next time you\u2019re not sure who is outside, knock three times. I\u2019ll knock back two. If there\u2019s no two, it\u2019s not me.",h_try:"Go on, try.",h_see:"See? That\u2019s me.",h_seven:"See the targets? Seven of them. I painted all today.",h_phone:"You see that phone? It rings in our bunk. Last week I scared Hafiz with it.",h_why:"You know why they count us every night?",h_miss:"In case somebody is missing.",h_extra:"No. In case there is one extra.",h_book:"They say if you write eight, there must be eight. If one is missing, something else will come and sleep in his bed.",h_ans:"If I\u2019m late for the count, you say present for me. Can?",h_can:"Can.",s_who:"Who is there?",h_run:"Run! Run!",h_leg:"My leg. Lee, my leg!",h_go:"Just go. Take the torch. They\u2019re counting soon.",h_come:"But you must come back for me. Promise.",h_prom:"I\u2019ll come back.",h_dont:"Don\u2019t leave me here!",y_hello:"Hello? Bunk 44.",p_lee:"Lee? Lee, is that you?",y_where:"Ravi? Where are you?",p_hut:"At the range hut. I crawled to the phone. Lee, I can\u2019t walk.",p_said:"You said you would come back.",y_count:"I said present for you. The book says eight.",p_who:"Eight? But I\u2019m here. So who is number eight?",p_follow:"Lee. Something was here just now. It went your way.",y_door:"Then who is at the door?",p_you:"That was your voice. Lee, don\u2019t open.",y_voice:"That\u2019s my voice.",p_still:"Lee? You still there?",p_nine:"Dial nine. Tell them the truth. Please.",p_send:"Did you send somebody?",y_soon:"Soon. I promise.",d_its:"Lee. It\u2019s me. It\u2019s Ravi.",d_open:"Open, lah. Please.",d_crawl:"I crawled all the way back.",d_sunday:"Sunday, Lee. I promised her.",d_hear:"Did you hear me knocking?",d_leave:"Please don\u2019t leave me outside again.",d_cold:"Lee, I\u2019m so cold. I can\u2019t stand already.",y_name:"Ravi. He fell at the range. He is in the hut. He can\u2019t walk.",y_hold:"I\u2019m holding the door shut.",y_ravi:"Ravi?",smoke:"Ravi and I sneaked out for a smoke. He fell by the firing range.",couldnt:"Couldn\u2019t walk.",promised:"I promised I\u2019d get help.",scared:"But at roll call I was scared we\u2019d both get charged. So when Sergeant called Ravi\u2019s name\u2026",present:"Present, Sergeant.",nobody:"Nobody went looking.",twoam:"At two in the morning\u2026",first:"Someone tried the first door.",second:"Then the second.",ours:"Ours was the third.",wasravi:"It was Ravi.",pulled:"I pulled him inside. He started crying.",secondlater:"A second later\u2026 so did the phone.",truth:"This time, I told the truth.",found:"They found Ravi at the range.",beside:"He was beside me when the knocking started again.",morning:"At morning roll call, the thing I let in\u2026 answered for me.",dawn:"At dawn, I found Ravi sitting against the door.",knuckles:"His knuckles were split.",cold:"His hand was cold.",slidback:"The bolt slid back behind me.",myown:"My own voice said, \u201CCome in, Ravi.\u201D",s_lee:"Lee!",s_lim:"Lim!",s_ravi:"Ravi!",s_ravi2:"Ravi?",s_tan:"Tan!",s_wee:"Wee!",s_chin:"Chin!",s_goh:"Goh!",s_hafiz:"Hafiz!",s_out:"Eight. All present. Lights out.",s_seven:"Seven.",r_chin:"Present, Sergeant!",r_goh:"Present, Sergeant!",r_hafiz:"Present, Sergeant!",r_lim:"Present, Sergeant!",r_tan:"Present, Sergeant.",r_wee:"Present, Sergeant!",g_1:"Guardroom.",g_book:"Bunk 44? Your book says eight, all present. Go back to sleep.",g_again:"Say again?",g_seven:"Seven? Who is missing?",g_go:"Range hut. Okay. We are sending a party now. Stay inside. Don\u2019t open that door."};var{random:Dn,abs:la,max:Au,min:Al,sin:$g,floor:lR,PI:Fw}=Math,Ii=[1.95,.75,2.55],Eu=[1.72,.88,.24];var _r=0,ox=[];async function br(n,e,t,i=.3){for(;ce.now<_r;)await je(()=>ce.now>=_r);let r=B(n,t),s=r.len||1.5;return _r=ce.now+s+i,Ce(Jg[n],e,s+.7),ox.push(n),r}Xg(br);var cn=async(n,e)=>{let t=await br(n,"",{via:"head",g:.95},e);await I(t.len+(e??.3))},ao=async(n,e)=>{let t=await br(n,"You",{via:"head",g:1,wet:.35},e);await I(t.len+(e??.3))},Ci=async(n,e=[.4,1.65,4.2],t=.2)=>{let i=await br(n,"Sergeant",{at:e,g:2.3,wet:.8},t);await I(i.len+t)};async function qt(n,e=.5,t={}){if(!_.held)return!1;let i=await br(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!_.held)return i.stop(),!1;let r=await je(()=>!_.held,i.len+e);return r&&(i.stop(),_r=ce.now),!r}var Xr=async(n,e=.4)=>_.held?(await ao(n,e),_.held):!1;async function Ow(){for(;;)p.ringing&&!_.held?(B("ring",{at:Eu,g:.85,wet:.6}),Ce("(The duty phone.)","",2,2),_.ring=1,await je(()=>_.held,1.65),_.ring=0,await je(()=>_.held,1.2)):(_.ring=0,await I(.15))}async function Ru(n,e,t){for(await I(Dn()*3);;)if(t()){let i=B("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});p.breaths.push(i),await I(i.len+.3+Dn()*1.4)}else await I(.4)}var Qd=()=>{for(let n of p.breaths)n.stop(.25);p.breaths=[]};async function kw(){for(;;)await I(7),p.phase!=="title"&&p.phase!=="roll"&&(_.minutes++,p.breaths.length>20&&p.breaths.splice(0,10))}async function Bw(){for(;;)await I(24+Dn()*38),p.phase==="night"&&!p.still&&Rl(Dn()<.5?.5:.9)}function Rl(n=1){Pe.flash.value=n,Kn(.11,()=>{Pe.flash.value=n*.8}),B("thunder"+(Dn()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6})}var Kn=async(n,e)=>{await I(n),e()};function zw(){Zg(),fg(),ig(),gg(),gu(),_s(),_r=0,ox=[],Object.assign(_,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0}),yg(),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(ve,{z:void 0,back:0,quiet:!1,inside:!1}),Wt.ravi.warm=0,Cl("cover"),Pe.sat.value=1,Pe.shut.value=0,Dt.p_photo.material.uniforms.tCol.value=lx()[0],ep(0),p.breaths=[],rn(0),bn(1,.5)}var Vw,Kg,lx=()=>Vw||=[Dt.p_photo.material.uniforms.tCol.value,Xi(Wh(!0))],ep=n=>{Kg||=[Dt.p_orders.material.uniforms.tCol.value,Xi(gn.p_orders(!0))],Dt.p_orders.material.uniforms.tCol.value=Kg[n]};function Cl(n){he.ravicover.visible=n==="cover",he.ravioff.visible=n==="bare",he.kitbag.visible=n!=="shape",he.ravishape.visible=n==="shape",Hr(he.ravicover,0),Hr(he.ravishape,0)}function Il(){zw();let n=Ze.resume;wd(n?.real||(Ze.nights===0?"range":Ze.nights===1?"door":Dn()<.5?"range":"door")),p.breaths=[],p.phase="title",gs(!1),Ys([ja(Ze.nights?[1,1,1,1,1,0,1,1]:[1,1,0,0,0,0,0,0]),$o()[0]]),Ai("cover"),Ie.on=Ie.lay=!1,ln("Open the strength book",9999),(async()=>{for(;p.phase==="title";)await I(4+Dn()*5),p.phase==="title"&&(_.flicker=.12+Dn()*.3)})()}var cx=async()=>{},hx=n=>{cx=n};Be.title=async()=>{if(!(p.phase!=="title"||p.opening)){if(p.opening=!0,In(),cx(),je(()=>yn.missing,40).then(n=>n&&ln("Some sounds could not load. Captions are on.",6)),B("cover",{at:[1.4,.78,.5],g:.9}),at(14),Br(1),gs(!0),Gw(),Ze.resume){await I(1),await Ot(1,.8),await ll("0158","I will tell it again from here.",3),ux();return}Ze.met||(p.eve=!0,await I(1.1),await Ot(1,.9),await wu(),p.phase="roll",Ys([ja(Ze.nights?[1,1,1,1,1,0,1,1]:[1,1,0,0,0,0,0,0]),$o()[0]]),Ue.sheets[0].f=Ue.sheets[0].to=1,Ue.sheets[0].bend(),Ue.top=1,Ai("cover"),Ot(0,1.6)),Hw()}};function Gw(){Ow(),kw(),Bw()}Id.again=()=>{Ze.resume=null,mr(),Il()};var Qg=["Each time I tell it, he is somewhere else.","I was awake. I heard everything.","Some nights I open the door.","Some nights I pick up the phone.","Eight beds. I still count."],Cu=n=>{let e=Wr(n);Ie.tu=(e.x+4)/768,Ie.tv=(e.y+2)/1040,Ie.tup=.016};async function Tl(n,e){p.expect=n,Cu(n);let t=0;for(;!zn.ticks[n]&&t<e&&!await je(()=>p.done===n,1.7);)t+=1.7,Ie.up=.001,B("tap",{at:[1.46,.78,.45],g:.3,rate:1.7});p.expect=-1,p.done!==n&&(n===5&&Ce("(Your hand does it anyway.)","",2.8,2),xl(n)),await je(()=>zn.ticks[n]),p.done=-1}Be.tick=n=>{p.expect>=0&&(p.phase==="last"?n===p.expect:la(n-p.expect)<=1)?(p.done=p.expect,p.expect=-1,xl(p.done),at(10)):Ie.on&&(Ie.up=.001,B("tap",{at:[1.46,.78,.45],g:.25,rate:1.5}))};async function Hw(){p.phase="roll",p.expect=p.done=-1,Kt("book",1.7),B("buzz",{at:[0,3,3.7],g:.4}),_.tubeF=.3,_.T.tube=.95,await I(.18),_.tubeF=1.1,await I(.09),_.tubeF=.2,await I(.16),_.tubeF=1,await I(1),Cu(2),Ie.u=.95,Ie.v=.7,eo(),await I(.25);let n=r=>br(r,"",{at:to.find(s=>s.n===r.slice(2)).at.map((s,a)=>a===1?1.5:a===0?s*.5:s),g:2,wet:.7},.05),e=!Ze.nights;e&&(Ci("s_hafiz"),await I(.75),await n("r_hafiz"),await I(.25),xl(2),await I(1),Ci("s_lee"),await I(.65),ao("present",.05),Kn(1.6,()=>{zn.ticks[3]||ln("Tick the box",5)}),await I(.5),await Tl(3,14),In(),await I(.35),Ci("s_lim"),await I(.6),await n("r_lim"),await Tl(4,9)),await I(.4);let t=Ci("s_ravi"),i=()=>p.done===5;if(await I(.6),Cu(5),p.done=-1,p.expect=5,await t,Mt("fan",.3,.6),!await je(i,2.6))for(let r=0;r<3&&!i();r++)B("boot"+r,{at:[.35,.1,4-r*.7],g:.8}),await je(i,.62);i()||await Ci("s_ravi2",[.4,1.65,2.2]),i()||await Tl(5,7),p.expect=-1,await je(()=>zn.ticks[5]),p.done=-1,await I(.55),await ao("present",.5),Mt("fan",1),Rl(.25),await I(.8),e&&(Ci("s_tan"),await I(.55),await n("r_tan"),await Tl(6,9),await I(.25),Ci("s_wee"),await I(.55),await n("r_wee"),await Tl(7,9)),await I(.4),Zi(),await Ci("s_out"),B("clack",{at:[-.6,1.3,.1],g:1}),_.T.tube=0,_.tubeF=0;for(let r=e?0:2;r<4;r++)B("boot"+r%3,{at:[.2,.1,1.5-r*.8],g:.7-r*.12}),await I(.55);B("door_open",{at:[0,1,0],g:.5,rate:1.15}),await I(.5),await Ot(1,e?1.6:.9),B("latch",{at:[0,1,0],g:.6}),bn(.25,.8),await I(.6),await ll("BUNK 44",Ze.nights?Qg[Al(Ze.nights,Qg.length)-1]:"Pulau Tekong, 1996",e?3.4:2.6),ux()}async function ux(){p.phase="night",Ze.resume={real:p.real},mr(),_.minutes=118,_.tubeF=1,Pe.sat.value=.9,Pe.hut.value=p.real==="range"?1:0,Pe.hutman.value=p.real==="range"?.6:0,Ys([ja([1,1,1,1,1,1,1,1]),z0(p.real),G0(),V0()]);let n=Ue.sheets[0];n.f=n.to=1,n.bend(),Ue.top=1;for(let t of Ue.sheets)t.bend();Zi(),Ai("desk"),R.oy=-.06,bn(1,1.6),to.forEach((t,i)=>{i!==1&&i!==4&&Ru(t.at,i%3,()=>p.breath)}),Ru(Ii,1,()=>p.breath&&p.bedBreath),p.breath=!0;let e=!Ze.nights;await I(e?.4:.3),await Ot(0,e?2:1.2),await I(e?.7:.4),p.ringing=!0,p.call=Ww,Ze.nights||Kn(7,()=>{!_.held&&p.ringing&&ln("Lift the receiver",8)})}var fx=async n=>{p.talking=!0,await n(),p.talking=p.out=!1;let e=p.wish;p.wish=null,e!=null&&_.held&&Be.digit(e)};Be.lift=()=>{if(In(),p.ringing){p.ringing=!1;let n=p.call;p.call=null,n&&fx(n)}else Nt("tone"),p.tone=!0};Be.hang=()=>{if(p.tone=!1,p.recall){let n=p.recall;p.recall=null,n()}};async function Ww(){if(Nt("open"),await I(.6),await Xr("y_hello",.5)&&await qt("p_lee",.35)&&await Xr("y_where",.4)&&await qt("p_hut",.7)&&await qt("p_said",.9)&&await Xr("y_count",.9)&&await qt("p_who",.3),_.held&&(B("crackle",{via:"phone",g:.5}),await I(.9),Nt("tone")),dx(),p.bedBreath=!0,B("bed2",{at:Ii,g:1}),Ce("(A bed creaks behind you.)","",2.4,2),await je(()=>!_.held,4),_.held&&ri(),await I(.5),ao("y_ravi"),await I(.4),R.at==="desk"&&nn(1.95,.7,2.55,.8),!Ze.nights){let n=ce.now;Kn(3.5,()=>{R.at==="desk"&&!(p.lastTouch>n)&&ln("Drag to look around. Touch what you want to reach.",9)})}tp()}async function dx(){if(!_.torch){_.torchSelf=!0,B("torch",{at:[1.9,.8,.48],g:.5});for(let n=0;n<9;n++)_.torchF=Dn()<.5?.15:1,await I(.05+Dn()*.12);for(_.torchF=.85;!_.torch&&(await I(4+Dn()*5),!_.torch);)_.torchF=.1,await I(.08),_.torchF=.85;_.torchSelf=!1,_.torchF=1}}var px=async()=>{p.remembered||(p.remembered=!0,p.eve||(await cn("smoke"),await cn("couldnt",.5)),await cn("promised"))};Be.find=async n=>{let e=!p.found.has(n);p.found.add(n),e&&(n==="boots"&&(await I(.6),px()),n==="p_photo"&&(await I(.4),B("koel",{via:"head",g:0})))};Be.pull=n=>{if(n==="rub"){p.confessing||(p.confessing=!0,p.rubMax=.3,p.t0||(p.ringing=!1,p.call=null,dx(),p.bedBreath=!0,tp()),iM());return}In(),p.bare=!0,Cl("bare"),B("blanket",{at:[1.7,.7,2.5],g:.9}),n==="cover"&&(p.found.add("bed"),p.bedBreath=!1,Qd(),p.breath=!1,bn(.35,.1,3),Ce("(The breathing stops.)","",3,2),rn(.35,.4),Kn(5,()=>{p.breath=!p.still,rn(.1)})),n==="shape"&&(p.shape=!1,p.bedBreath=!1,Qd(),B("present",{at:Ii,g:.5,rate:.94,lp:1500}),Ce("Present, Sergeant.","Under the blanket",2.6),bn(.2,.08,3),R.shake=.5,at([20,30,60]),rn(.8,.1),Kn(2.5,()=>rn(.3)))};Be.murmur=n=>{(n.t||0)>ce.now||(n.t=ce.now+9,B("blanket",{at:n.at,g:.3}),Kn(.5,()=>{B("r_"+n.n,{at:n.at,g:.42,lp:1300,rate:.88}),Ce("Present, Sergeant\u2026","Asleep",2.2)}))};Be.switch=async()=>{_.T.tube=.35,_.tubeF=1,B("buzz",{at:[0,3,3.7],g:.5}),await I(.12),_.tubeF=.1,await I(.2),_.tubeF=1.2,await I(.1),_.tubeF=0,_.T.tube=0,B("ping",{at:[0,3,3.7],g:.3})};Be.page=n=>{if(n==="end"){p.turnable&&(p.turnable=!1,cM());return}let e=["","roll","tonight","faizal","yeo"][n];e&&p.read.add(e),n===1&&!Ze.nights&&p.read.has("faizal")&&!p.rubTip&&(p.rubTip=!0,Kn(5,()=>{R.at==="book"&&Ue.top===1&&!p.confessing&&ln("Rub it out",6)}))};Be.any=()=>{p.lastTouch=ce.now};async function tp(){if(p.t0)return;p.t0=ce.now,p.lastTouch=ce.now,p.allowBolt=!0;let n=!Ze.nights,e=()=>ce.now-p.t0,t=()=>p.siege||p.found.size>=(n?9:6)&&e()>(n?110:45)||p.corrected&&e()>30,i=async r=>{let s=ce.now,a=()=>t()||p.ear>s+6&&ce.now-p.ear>1.6&&p.pressing;await je(a,n?r:r*.64),await je(()=>a()||ce.now-(p.foundAt||0)>11,n?26:12)};qw(),p.real==="range"&&Kn(16+Dn()*10,Xw),await i(34),!p.corrected&&!p.siege&&await jg(42,["twoam","first"]),await i(34),!p.corrected&&!p.siege&&(await jg(43,["second"]),await I(2.5),!p.siege&&!_.held&&await px()),await i(n?24:28),await je(()=>!p.peek),!(p.corrected&&p.real==="range")&&mx()}async function qw(){let n=ce.now,e=0,t=new Set,i=(r,s,a)=>{ce.now-p.lastTouch>3&&!p.lifted&&R.at==="desk"&&nn(r,s,a,.7)};for(;!p.siege&&!p.corrected&&p.phase==="night";)if(await I(1.5),p.found.size!==e&&(e=p.found.size,n=p.foundAt=ce.now),!(ce.now-n<15||ce.now<_r||_.held))if(n=ce.now,!p.found.has("bed")&&!t.has("bed"))t.add("bed"),B("bed2",{at:Ii,g:.9}),Ce("(Ravi\u2019s bed creaks.)","",2.6,2),i(1.95,.7,2.55);else if(!p.found.has("lockRavi")&&!t.has("r"))t.add("r"),B("locker_open",{at:[-1,1.2,.5],g:.5,rate:.85}),_.lockRaviTo||(_.lockRaviTo=.42),Ce("(A locker door swings.)","",2.6,2),i(-.95,1.2,.5);else if(!p.found.has("boots")&&!t.has("l")){t.add("l"),_.lockLeeTo||(_.lockLeeTo=.38),Ce("(Dripping, inside your own locker.)","",3,2),i(-1.55,.9,.5);for(let r=0;r<4;r++)B("drip",{at:[-1.5,.3,.4],g:1.1}),await I(.9)}else if(!p.found.has("hall")&&!t.has("o")){t.add("o"),Ce("(Water dripping, out in the corridor.)","",3,2);for(let r=0;r<4;r++)B("drip",{at:[-.4,.1,-1],via:"out",g:2}),await I(.8)}else t.has("p")||(t.add("p"),R.at!=="book"&&El())}async function jg(n,e){let t=Vr[n],i=n===42?"farF":"midF",r=()=>R.at==="d42"||n===43&&R.at==="d43",s=p.real==="range";if(r()){B("buzz",{at:[t,2.7,-1.7],g:.8}),_[i]=.4,Ce(s?"(Boots, on the stairs behind you.)":"(Something on the stairs. Dragging.)","",3.4,2);for(let a=0;a<9&&r();a++)B(s||a%2?"boot"+a%3:"drag",{at:[-15.8-(9-a)*.25,-.6,-1.1],g:.5+a*.09}),await je(()=>!r(),s?.62:.95);if(r()&&s){ve.on=!0,ve.x=ve.tx=R.p.x-1,yx();return}if(r()){p.siege=!0,_[i]=.85,xu("ravi",R.p.x-1),ve.tx=ve.x,Pl();return}}await ia(i),B("rattle",{at:[t,1,-.8],via:"out",g:1.6,ref:2.4}),Ce("(Far down the corridor, a door handle.)","",2.6,2),await I(1.4),B("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await I(.5),B("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await I(1.1),hl(s?"it":"ravi",n-41);for(let a of e)await cn(a);_[i]=.3,await I(.12),_[i]=.02,await I(.2),_[i]=.5}async function Xw(){p.phase!=="night"||ve.on||(Wt.it.on=!0,Object.assign(Wt.it,{x:-.95,z:8.6,y:-.12,yaw:Fw,lit:0}),Rl(1),await I(.42),ve.on||(Wt.it.on=!1),Wt.it.y=0,delete Wt.it.lit)}var yr=Symbol("cut"),_t=()=>p.phase!=="siege"&&p.phase!=="night"||p.opened||p.ended||p.corrected&&p.real==="range";async function Ge(n){if(await je(_t,n)||_t())throw yr}async function Ln(n,e=1,t=.3){if(_t())throw yr;let i=await br(n,"Door",{at:[ve.x,ve.down?.6:1.5,-.22],via:"out",g:2.1*e},t);if(await je(_t,i.len+t))throw i.stop(.05),yr}var Yw=n=>(...e)=>n(...e).catch(t=>{if(t!==yr)throw t}),mx=Yw(async()=>{if(p.siege)return;p.siege=!0,p.allowBolt=!1;let n=p.real==="range";if(p.breath=!1,Qd(),_.fan=0,Mt("fan",0,1.2),Mt("night",.1,.8),Mt("rain",.55,1),rn(.18,3),p.still=!0,await Ge(p.hurry?.8:2.2),n&&p.board[42]&&!p.hurry){await Zw();return}let e=Gr()||Ri();if(e){(!Gr()||!n)&&ia("farF"),Ce(n?"(Boots on the stairs.)":"(Something on the stairs. Dragging.)","",3,2);for(let t=0;t<5;t++)B(n||t%2?"boot"+t%3:"drag",{at:[-16.4+t*.2,-.5,-1.1],via:"out",g:.7+t*.12}),await Ge(n?.62:.9);(!Gr()||!n)&&ia("midF"),await Ge(.6),e=Gr()||Ri()}else _.farF=_.midF=0;if(xu(n?"it":"ravi",e?n?-13.6:-7.6:n?p.hurry?-4.4:-7:-4.2),Ce(n?"(Boots in the corridor.)":"(One boot. Something dragging.)","",3,2),hl(n?"it":"ravi",2),await _l(n&&!p.hurry&&!e?3.4:n?-.02:.03,n&&(p.hurry||e)?1.35:0),_t())throw yr;if(hl(n?"it":"ravi",3),n&&p.board[44]&&!p.hurry){ve.quiet=!0,await Ge(1.2);for(let t=0;t<4;t++)B("write",{at:[-.84,1.4,-.25],via:Ri()?void 0:"out",g:2.2,rate:.6+t*.03}),t===1&&Ce("(Chalk, on the board outside.)","",3,2),await Ge(.55);Ld(44),await Ge(1)}if(Ri()&&(p.atDoor=!0,await Ge(.5),Ri())){n?Iu():Pl();return}if(n&&ve.x>.5&&(p.hurry||await Ge(1.8),Ce("(The boots come back.)","",2.4,2),await _l(-.02,p.hurry?1.5:.95)),n&&_.bolt>.5&&(await Ge(1.4),_.handle=1,B("rattle",{at:[-.35,1,-.05],via:"out",g:.9}),Ce("(The handle. The bolt is open.)","",3,2),await Ge(p.hurry?4.5:3.2),_.bolt>.5)){_.bolt=1,Iu();return}return Jw(),R.at!=="orders"&&ep(1),await Ge(p.hurry?.5:1.6),p.allowBolt=!0,p.atDoor=!0,Ze.nights||Kn(26,()=>{!p.touchedDoor&&!_t()&&ln("Knock. Or hold your hand against the door and listen.",7)}),n?$w():Kw()});async function Zw(){let n=Gr()||Ri(),e=Vr[42];Ce("(Boots on the stairs.)","",3,2);for(let t=0;t<6;t++)B("boot"+t%3,{at:[-16.4+t*.3,-.5+t*.08,-1.1],via:"out",g:.8+t*.14}),await Ge(.62);n?(xu("it",-14.4),await _l(e-.05,1.1),await Ge(2.6)):(ia("farF"),await Ge(1.4)),p.busy=p.opened=!0,gs(!1),In(),_.creep=0,p.ringing=!1,_.held&&ri(),B("rattle",{at:[e,1,-.2],via:"out",g:1.6,ref:3}),Ce("(The first door. The handle.)","",2.8,2),await I(1.7),B("door_open",{at:[e,1,-.2],via:"out",g:2,ref:3}),Ce("(It opens.)","",2.2,2),await I(1.2),n&&(_.farF=.02,_.dip=.3,await I(.3),_.dip=0,_s(),_.farF=.5),hl("it",1),await I(1),await br("present","Bunk 42",{at:[e,1.5,.4],via:"out",g:2.4,ref:3},.3).then(t=>I(t.len+.6)),B("bed",{at:[e+1,.7,2],via:"out",g:2.4,ref:3}),Ce("(Somebody gets into bed.)","",2.6,2),await I(2.6),B("door_open",{at:[e,1,-.2],via:"out",g:1.4,rate:1.25,ref:3}),await I(1),bn(1,2),_.fan=1,p.breath=!0,Ce("(Quiet. Eight of them, breathing.)","",3,2),await I(3.4),await cn("first",.6),B("ring",{at:Eu,g:.8}),await I(1.4),await Ot(1,2.4),B("ring",{at:Eu,g:.45}),await I(1.6),ys("first",["nobody"])}async function Jw(){for(let n=0;n<7;n++)_.corrF=.25+Dn()*.6,await I(.05+Dn()*.09);_.corrF=.82}var so=(n,e=9)=>{_.held?p.recall=()=>Kn(2,()=>{p.called||p.busy||(p.ringing=!0,p.call=n)}):(p.ringing=!0,p.call=n)};function oa(n,e=1){if(p.pressing){aa(.7);return}let t=Au(.3,1-_.bolt);_.creep=t/n,_.creepCap=Au(e,_.bolt),_.creepWarn=1-t*.4,Ce("(The bolt is sliding open.)","",3.4,2)}async function $w(){if(p.hurry?(await $n([.5,.5],{g:1.15}),await Ge(.5),await Ln("p_lee",1.1,.1),p.spoke=!0,await Ge(.8),oa(15,.8),await Ge(3),await Ln("p_said",1.1),await Ge(9),p.hurry=!1):(await $n([.62,.62]),await Ge(2.6),await cn("ours"),await Ge(1.2),await Ln("p_lee"),p.spoke=!0,await Ge(3.2),await Ln("p_hut"),await Ge(6),oa(12,.55),await Ge(11)),_.bolt>.3&&(aa(1),await Ge(2.4)),await $n([.62,.62]),await Ge(3),so(ex),await je(()=>_t()||!p.ringing,24),_t())throw yr;if(p.ringing&&(p.ringing=!1,p.missed=!0),await Ge(12),El(),await Ge(7),aa(.8),await Ge(2),await Ln(p.pressed?"y_hold":"p_said",1.05),await Ge(4),oa(9.5),await Ge(13),p.missed){if(so(ex),await je(()=>_t()||!p.ringing,22),_t())throw yr;p.ringing=!1}if(xx(),await Ge(19),await $n([.62,.62]),await Ge(1.4),await Ln("present",1),await Ge(8),oa(8.2),await Ge(12),so(gx),await je(()=>_t()||!p.ringing,24),_t())throw yr;p.ringing=!1,await Ge(16),El(!0),await Ge(10),aa(1),await Ge(1.5),await Ln(p.copied?"y_door":"y_where",.9),await Ge(5),oa(7.6),await Ge(14),await $n([.62,.62,.62,.62],{g:1.1}),await Ge(12),await Ln("p_said",.8),await Ge(8),oa(7),await Ge(16),await ip("nobody",["nobody"])}async function ex(){if(Nt("open"),await I(.7),!(!await qt("p_still",.5)||!await qt("p_follow",.5)||!await Xr("y_door",.6))){if(ve.on&&!_t()){let n=await br("y_door","Door, in your voice",{at:[ve.x,1.5,-.22],via:"out",g:2.3},.6);if(await I(n.len+.5),p.copied=!0,!await Xr("y_voice",.4)||!await qt("p_you",.7))return}B("crackle",{via:"phone",g:.6}),await I(.8),_.held&&Nt("tone"),_t()||oa(9)}}async function gx(){Nt("open"),await I(.6),await qt(p.corrected?"p_send":"p_still",.7)&&(p.corrected?await Xr("y_soon",.8):await qt("p_nine",.6),_.held&&Nt("tone"))}async function Kw(){if(await $n([.9,1.15],{g:.7,low:!0}),await Ge(2.4),await cn("ours"),await Ln("d_its",.9),await Ge(1.6),await Ln("d_open",.85),await Ge(8),await $n([.95,1.2],{g:.6,low:!0}),await Ge(5),await Ln("d_crawl",.9),p.saidCrawl=!0,await Ge(9),so(tx),await je(()=>_t()||!p.ringing,26),_t())throw yr;if(p.ringing&&(p.ringing=!1,p.missed=!0),await Ge(12),await Ln("d_sunday",.85),await Ge(9),El(),await Ge(5),await $n([1,1.35],{g:.5,low:!0}),await Ge(10),!p.corrected&&p.missed){if(so(tx),await je(()=>_t()||!p.ringing,20),_t())throw yr;p.ringing=!1}await Ln("d_cold",.8),ve.down=1,B("thump",{at:[0,.4,-.1],via:"out",g:.5}),_.rattle=.5,Ce("(Something slides down the door.)","",3,2),await Ge(6),p.asked||await Ln("d_hear",.75),await Ge(11),p.corrected||xx(),await Ge(18),await Ln("d_leave",.7),await Ge(12),await $n([1.2,1.7],{g:.32,low:!0}),await Ge(15),p.called&&await Ge(18),await $n([1.6],{g:.2,low:!0}),await Ge(12),p.lost=!0,await ip(p.called?"heard":"knuckles",p.called?[]:["dawn","knuckles","cold"])}async function tx(){let n={who:"Phone, in your voice"};Nt("open"),await I(.6),!(!await qt("y_hello",.5,n)||!await qt("p_lee",.35)||!await qt("y_where",.4,n)||!await qt("p_hut",1.1)||!await qt("d_open",.8)||!await Xr("y_door",.8))&&await qt("y_door",.7,n)&&(p.copied=!0,await Xr("y_voice",.8)&&(bn(.2,.1,4),await qt("present",.6,{g:1.2})&&(B("crackle",{via:"phone",g:.8}),await I(.8),_.held&&Nt("tone"))))}var nx=0;Be.knock=async n=>{if(p.shutOut){p.outs=(p.outs||0)+1;return}p.knocks.push(n),p.touchedDoor=!0;let e=++nx;if(await I(1.05),e!==nx)return;let t=p.knocks;if(p.knocks=[],!ve.on||!p.atDoor||_t()||la(ve.x)>.6)return;let i=t.slice(1).map((r,s)=>dt(r-t[s],.12,1.2));if(ce.now<_r&&await je(()=>ce.now>=_r),p.real==="range")await $n(i,{sound:"knock_me",g:1.15,text:t.length===3?"(The same three knocks.)":"(The same knock.)"}),p.echoed=(p.echoed||0)+1,p.echoed===3&&(await I(2.4),_t()||aa(.9));else{if(p.lost)return;await I(.35),t.length===3?(await $n([.42],{low:!0,g:.75,text:"(Two knocks back.)"}),p.finished=!0):(await $n([],{low:!0,g:.5,text:"(One knock. Then he waits.)"}),await I(.8),!_t()&&!p.asked&&(p.asked=!0,Ln("d_hear",.8).catch(()=>0)))}};Be.press=n=>{p.touchedDoor=!0,n&&(p.ear=ce.now,!ve.on&&p.phase==="night"&&!(ce.now<p.earSaid)&&Kn(.9,()=>{p.pressing&&!ve.on&&ce.now>_r&&(p.earSaid=ce.now+9,Ce(p.corrected?"(Rain. Nobody.)":ix[Al(p.ears=(p.ears||0)+1,ix.length)-1],"",3,2))}),p.siege&&!_t()&&Qw())};var ix=["(Rain on the parade square. Nobody at our door yet.)","(Rain in the monsoon drain.)","(Your own breath on the wood.)"];async function Qw(){let n=++p.listened;if(await I(1.5),!p.pressing||_t()||n!==p.listened||(p.atDoor||(await je(()=>!p.pressing||_t()||p.atDoor),await I(2)),!p.pressing||_t()||n!==p.listened)||!p.pressed&&(p.pressed=!0,p.real==="range"&&(await ao("y_hold",.8),!p.pressing||_t())))return;let e=p.real==="range",t=[ve.x,ve.down?.6:1.42,-.1],i;e?(i=B("sleep1",{at:t,via:"out",g:1.5,rate:.8}),Ce("(Slow breathing, right against the wood.)","",3,2)):(i=B("gasp",{at:t,via:"out",g:1.2}),Ce("(Short, shaking breaths.)","",3,2)),await je(()=>!p.pressing||_t(),4.2),i.stop(.2),!(!p.pressing||_t()||!e)&&(await I(1.6),p.pressing&&!_t()&&ce.now>_r&&Ln(p.pressed&&n>1?"y_hold":"p_lee",.7).catch(()=>0))}Be.look=n=>{vt[n].out&&p.found.add(n==="d44"?"hall":n),n==="gap"&&(p.looks++,ve.on&&p.real==="range"&&(ve.away=p.looks===2,ve.back=p.looks===1?0:p.looks===2?.25:-.42),ve.on&&p.looks===3&&B("heart",{via:"head",g:.5}))};function El(n){if(_.held){je(()=>!_.held).then(()=>El(n));return}if(p.corrected||R.at==="book"||!n&&p.read.has("faizal"))return;let e=n?1:3;for(_.flicker=.7,B("page",{at:[1.4,.8,.45],g:.9}),Ce("(A page turns on the desk.)","",2.6,2);Ue.top<e&&Br(1););for(;Ue.top>e&&Br(-1););R.at==="desk"&&nn(1.4,.78,.45)}async function xx(){if(_t())return;let n=p.bare&&!["bed","aisle"].includes(R.at);Mt("rain",.25,.5);for(let e of["chin","goh","hafiz","lim"]){let t=to.find(i=>i.n===e);if(B("r_"+e,{at:t.at,g:.34,lp:1100,rate:.85}),e==="chin"&&Ce("Present, Sergeant\u2026 Present, Sergeant\u2026","Asleep",4),await I(1.25),_t())return}if(await I(.9),B("present",{at:Ii,g:.85,lp:2200,rate:.97}),Ce("Present, Sergeant.",p.bare?"Ravi\u2019s empty bed":"Ravi\u2019s bed",3),n&&(Cl("shape"),p.shape=!0,p.bare=!1,p.bedBreath=!0,Ru(Ii,1,()=>p.shape)),rn(.45,.5),await I(3.5),rn(.2),Mt("rain",.55,1.5),Dt.p_photo.material.uniforms.tCol.value=lx()[1],await I(5),p.phase==="night"&&!_t()&&R.at!=="lockRavi"){B("locker_open",{at:[-1,1.2,.5],g:.55,rate:.8});let e=la(_.lockRaviTo)>1;_.lockRaviTo=2.6,Ce(e?"(Something shifts in Ravi\u2019s locker.)":"(Ravi\u2019s locker swings open.)","",3,2)}}Be.unbolt=async()=>{p.atDoor&&(at(30),(p.real==="door"&&!p.corrected||p.real==="door"&&ve.on)&&(_.handle=1,B("drag",{at:[0,.5,-.2],via:"out",g:.9}),Ce("(He pulls himself up by the handle.)","",2.6,2)),!(p.corrected&&p.real==="range")&&(p.real==="range"?(await I(1.3),_.bolt>.9&&!_t()&&Iu()):(await I(2.6),_.bolt>.9&&!_t()&&Pl())))};Be.open=()=>{if(p.morning){p.morning=2;return}if(!p.opened){if(!p.siege||p.corrected&&p.real==="range"){jw();return}p.real==="range"?Iu():Pl()}};async function jw(){Ri()||p.busy||(_.held&&ri(),B("latch",{at:[-.3,1,0],g:.8}),B("door_open",{at:[0,1,0],g:.8}),_.doorTo=1.5,_.T.spill=.9,Kt("open",1),await I(1.7),Ri()&&!ve.on&&Ce("(Rain. Nobody.)","",2.4,2))}Be.shut=async()=>{Ri()&&(_.doorTo=0,_.T.spill=0,B("door_open",{at:[0,1,0],g:.6,rate:1.25}),await I(.75),B("latch",{at:[0,1,0],g:1}),at(18),!Gr()&&!p.opened&&R.at==="open"&&Kt("door",.7),await I(2.2),_.bolt>.5&&!Ri()&&!p.opened&&!p.boltTold&&(p.boltTold=!0,Ce("(The bolt is still back.)","",2.6,2)))};Be.other=n=>{p.found.add("d"+n),wg(n)};var eM={42:"(Chalk. It comes off on your finger.)",43:"(Eight. All in.)",44:"(Your own handwriting. It comes off on your finger.)"};Be.dust=n=>Ce(eM[n],"",2.8,2);Be.chalk=async n=>{let[e,t]=n===42?["8","-"]:["7","1"];await I(.5);for(let i=0;i<2;i++)B("write",{at:[Vr[n]-.84,1.45,-.2],g:1,rate:.72}),await I(.32);Sg(n,e,t),p.found.add("chalk"+n),p.foundAt=ce.now,Ce(n===42?"(Bunk 42. Present, eight.)":"(Bunk 44. Present, seven.)","",3,2),await I(1.6),!(p.real!=="range"||p.siege)&&(bn(.3,.3,2.5),rn(.25,.5),Kn(4,()=>p.siege||rn(.1)))};Be.lever=()=>Ce("(Rusted open.)","",2,2);Be.dab=()=>{p.confessing||ln("Rub it out",4)};Be.locked=n=>{if(n==="bolt"){p.talking||Ce(p.siege?"(Footsteps outside. I hold the bolt shut.)":"(The phone. I should get that first.)","",2);return}Ce(_.bolt>.5?"(Your hand will not turn it.)":"(The bolt is across.)","",2,2)};function np(){p.opened=!0,gs(!1),p.lifted&&vl(),p.busy=!0,p.ringing=!1,_.creep=0,In(),_.held&&ri(),Ri()||(B("latch",{at:[-.3,1,0],g:1}),B("door_open",{at:[0,1,0],g:1})),bn(.25,.2)}async function Iu(){p.opened||p.busy||(np(),["door","open"].includes(R.at)||Kt("open",1.1),await I(.35),ve.inside=!0,_.doorTo=1.5,_.T.spill=.7,_.T.lamp=.35,_.corrF=.7,rn(.4,.8),await I(1.5),B("drip",{at:[0,.1,-.6],g:.8}),Ce("(Nobody.)","",1.6,2),await I(1.7),await vx(),await I(.5),B("present",{at:[0,1.5,-.5],g:1.35,wet:.6}),Ce("Present, Sergeant.","You",2.6),await I(1.7),await _x(),ys("present",["morning"]))}async function vx(){B("buzz",{at:[0,2.7,-1.7],g:.7}),_.corrF=.02,_.T.spill=.1,_.torch&&(_.torchF=0),await I(.32),ve.away=ve.inside=!1,ve.back=0,ve.x=ve.tx=-.02,_.T.spill=.5,rn(.8,.1),at([20,30,60]),tM()}async function tM(){let n=-1.02;ve.z=n;for(let e=0;e<26&&p.phase!=="end";e++)e%6===5&&(_.corrF=.02,B("buzz",{at:[0,2.7,-1.7],g:.5}),await I(.13),ve.z=n=Math.min(-.4,n+.16),await I(.09)),_.corrF=.5+Dn()*.12,await I(.1+Dn()*.12)}async function _x(){_.corrF=.2;for(let n=0;n<2;n++)B("boot"+n,{at:[0,.1,-.4+n*.5],g:1.2}),await I(.5);Ot(1,.75);for(let n=0,e=ve.z??-.6;n<40;n++)ve.z=e+n*.03,await I(.02);ve.z=void 0,_s(),_.corrF=1,_.torchF=1,Ce("(Boots. Past you, and on.)","",2,2);for(let n=0;n<4;n++)B("boot"+n%3,{at:[.2+n*.32,.1,.6+n*.55],g:1.1-n*.1}),await I(.52);B("bed",{at:Ii,g:1}),Ce("(Ravi\u2019s bed takes a weight.)","",1.9,2),await I(1.7),B("sleep1",{at:Ii,g:.9}),await I(1.5)}async function nM(){p.opened||p.busy||(np(),_.corrF=.03,await I(.2),_.doorTo=1.5,_.T.spill=.06,R.at==="low"?Kt("lockLee",.6).then(()=>nn(0,1.4,-.5,1.6)):["door","lockRavi","lockLee","bed","aisle","window"].includes(R.at)?nn(0,1.4,-.5,1.6):Kt("away",1.7),ve.inside=!0,rn(.4,.5),_.corrF=.5,await cn("slidback",.8),await vx(),await cn("myown",.1),await _x(),ys("comein",[]))}async function Pl(){if(p.opened||p.busy)return;np();let n=Gr();!n&&!["door","open"].includes(R.at)&&Kt("open",1.1),await I(.4),ve.down=0,Wt.ravi.warm=.34,_.corrF=.5,_.doorTo=1.5,_.T.spill=.6,n&&(ve.tx=ve.x,ve.face=1.4,la(R.p.x-ve.x)>3&&(Kt("d44",dt(la(R.p.x)*.28,1,3.4)),await je(()=>R.t>=1,4)),ve.face=R.p.x>ve.x?1.4:-1.4);let e=n&&la(R.p.x-ve.x)<1.3,[t,i]=n?[ve.x,-1.15]:[0,-.72];if(await I(.7),nn(t-.12,.42,e?i+.2:i,1.7),await I(1.5),nn(t+(n?0:.1),e?1.42:1.32,e?i+.26:i,1.5),await I(.8),await cn("wasravi",.1),Ot(1,1.1),await I(.7),B("blanket",{at:[0,.6,.2],g:.8}),B("drag",{at:[0,.1,.3],g:.8}),cn("pulled",.5),await I(1.4),B("door_open",{at:[0,1,0],g:.7,rate:1.2}),_s(),_.doorTo=0,_.T.spill=0,await I(1.8),B("bolt_clack",{at:[-.38,1.1,.05],g:1}),_.bolt=0,_.T.lamp=1.5,await I(1),p.corrected){p.busy=!1,Sx();return}B("ring",{at:Eu,g:.6}),await cn("secondlater",.6),ys("two",[])}async function yx(){if(p.opened||p.busy)return;p.opened=p.busy=p.siege=!0,gs(!1),In(),_.creep=0,p.ringing=!1,_.held&&ri();let n=ve.x;B("buzz",{at:[n,2.7,-1.7],g:.9}),_.corrF=_.midF=_.farF=.02,ve.inside=!0,bn(.3,.1),at([20,30,60]),rn(.7,.2),R.shake=.5,await I(.5),Ce("(Boots. Past you, and in.)","",2.4,2);for(let i=0,r=Al(n,R.p.x-.6);i<5;i++)B("boot"+i%3,{at:[r+(0-r)*i/4,.1,i<4?-.95:.5],g:1.15}),await I(.5);_.doorTo=0,_.T.spill=0,B("door_open",{at:[0,1,-.1],g:1,rate:1.3}),await I(.55),B("latch",{at:[0,1,-.1],g:1.3}),R.shake=.4,_s(),Kt("shut",Au(1,Al(3.2,la(R.p.x)*.3))),await I(.7),B("bolt_move",{at:[-.38,1.15,0],via:"out",g:1.6}),await I(.35),B("bolt_clack",{at:[-.38,1.15,0],via:"out",g:2}),Ce("(The bolt, from the inside.)","",2.8,2),_.bolt=0,at(30),rn(.15,1),await je(()=>R.t>=1,4);for(let i of[.3,.05,.5,.1,.62])_.corrF=i,await I(.09);bn(1,2),p.knocks=[],p.shutOut=!0;let e=async i=>{let r=p.outs||0;if(await je(()=>(p.outs||0)>r,i),(p.outs||0)===r){Ce("(Your hand does it anyway.)","",2.2,2);for(let s=0;s<3;s++)B("knock_me",{at:[0,1.3,-.1],g:1}),_.rattle=.12,at(14),await I(.42)}await I(1.5)},t=async(i,r,s="Inside")=>{let a=await br(i,s,{at:[.1,1.5,r],via:"out",g:2.1},.3);await I(a.len+.4)};await e(7),await t("y_ravi",.4,"Your voice, inside"),await e(6),await t("present",.5,"Your voice, inside"),await I(.9);for(let i=0;i<4;i++)B("boot"+i%3,{at:[.4+i*.4,.1,.8+i*.5],via:"out",g:1.2}),await I(.5);B("bed",{at:Ii,via:"out",g:2}),Ce("(Somebody gets into bed.)","",2.6,2),await I(2.2),_.corrF=.05,await I(.1),_.corrF=.4,await I(.12),p.shutOut=!1,await Ot(1,.5),_.corrF=1,await cn("ours",.8),ys("outside",["nobody"])}async function iM(){let n=ce.now,e=p.real==="range"&&!p.atDoor;e&&(p.hurry=!0,mx()),je(()=>(p.rubMax=dt(.3+(ce.now-n)/6,0,e&&!p.spoke?.82:.96),p.rubMax>=.96)),await cn("scared",.25),await cn("present",.4),e&&await je(()=>p.spoke,16),p.rubMax=1}Be.rubbed=async()=>{if(p.corrected=!0,_.creep=0,Ie.rub=!1,ep(0),await I(.25),B("write",{at:[1.44,.78,.52],g:.9}),Ie.tu=502/768,Ie.tv=890/1040,Ie.tup=.001,await I(.45),zn.seven=1,vs(),at(18),await I(.6),Zi(),p.ringing=!1,p.still=!1,p.t0||tp(),p.real==="range"&&(bn(0,.05),rn(0,.2),Ce("(Everything stops.)","",2.4,2),_.corrF=1,ve.creep=0),await I(2),await cn("nobody",.5),p.real==="range"){if(bn(1,1.4),_.fan=1,p.breath=!0,ve.on&&(ve.away=!0,_l(15,1).then(_s),Ce("(The boots go away.)","",3,2)),await I(7),!p.called){so(gx);for(let n=0;!p.called&&(n<75||_.held&&n<150);n+=.5)await I(.5)}if(!p.called){ip("nobody",["nobody"]);return}}};Be.digit=async n=>{if(_.held){if(p.talking){p.wish=n;return}Nt(null),p.tone=!1,p.out=!0,fx(async()=>{if(await I(.35),!!_.held){if(n===9)return sM();if(n===5)return rM();if(n===2||n===4){Nt("ring"),Ce("(It rings. Nobody picks up.)","",3,2);return}Nt("busy"),Ce("(Engaged.)","",2,2)}})}};var bx=()=>!_.held||p.wish!=null;async function rM(){if(Nt("ring"),Ce("(It rings.)","",2.4,2),!await je(bx,p.real==="range"?4.6:11)){if(p.real!=="range"){B("crackle",{via:"phone",g:.5}),Nt("tone"),Ce("(Nobody picks up.)","",3,2);return}Nt("open"),await I(.8),await qt("p_lee",.7)&&(p.found.add("hut"),p.siege&&!p.corrected?await qt("p_follow",.6):await qt(p.corrected?"p_send":"p_nine",.6),_.held&&(B("crackle",{via:"phone",g:.5}),await I(.7),Nt("tone")))}}async function sM(){if(Nt("ring"),Ce("(It rings.)","",2.4,2),!await je(bx,3.4)&&(Nt("open"),await I(.4),!!await qt("g_1",.7))){if(!p.corrected){if(p.told&&!await qt("g_again",.5))return;p.told=!0,await I(.6),await qt("g_book",.4),_.held&&Nt("tone");return}if(p.called){await qt("g_again",.4),_.held&&Nt("tone");return}await cn("truth",.4),await qt("g_seven",.6)&&await Xr("y_name",.5)&&await qt("g_go",.5)&&(p.called=!0,_.held&&Nt("tone"),p.real==="range"&&(await je(()=>!_.held,5),_.held&&ri(),p.busy=!0,await I(1.5),await Ot(1,1.8),_.fan=1,await I(.8),p.busy=!1,Sx("found")))}}function jd(){_.dawn=1,Object.assign(_.T,{lamp:0,corr:2.1,moon:2.3,tube:.1,spill:0,amb:2}),Object.assign(_.L,_.T),_.doorTo=_.door=0,_.fan=1,_.bolt=0,_.minutes=360,_.creep=0,p.still=!1,p.siege=!1,p.ringing=!1,Pe.hut.value=0,_.torch=!1,_s(),bn(.35,1),Mt("night",.3),rn(0)}async function ip(n,e){p.opened||p.ended||(p.busy=!0,p.ringing=!1,_.held&&ri(),await Ot(1,2.2),await I(1),ys(n,e))}async function aM(){Ce("(I tap the desk three times.)","",1.7);for(let n=0;n<3;n++)B("tap",{at:[1.3,.77,.5],g:1.1,rate:.7}),at(12),await I(.42);await I(.6),B("blanket",{at:Ii,g:.45}),Ce("(Two knocks from Ravi\u2019s bunk. Just like he promised.)","",3);for(let n=0;n<2;n++)B("knock2",{at:Ii,g:.95,rate:1.05}),await I(.36);await I(2.4)}async function Sx(n){_.held&&ri(),Pe.shut.value<.9&&await Ot(1,1),jd(),p.phase="last",p.done=p.expect=-1,p.bare=!0,Cl("shape"),p.shape=!1,p.breath=!0,Ru(Ii,1,()=>p.phase==="last"),Ys([ja([1,1,1,1,1,0,1,1],!0),$o()[0]]);let e=Ue.sheets[0];e.f=e.to=1,e.bend(),Ue.top=1,Zi(),Ai("book"),B("koel",{at:[2,4,14],g:.5,ref:5}),await I(1),n&&await cn(n,.4),await Ot(0,2.6),await I(1.2);let t=[.3,1.65,3.6];if(await Ci("s_lee",t),await ao("present",.5),await aM(),await Ci("s_ravi",t),p.expect=5,eo(),Cu(5),await je(()=>p.done===5,9)||(await Ci("s_ravi2",t),await je(()=>p.done===5,11)))return rx();p.expect=-1,Zi(),await Ci("s_seven",t),await I(2.2),bn(.05,.1),ve.x=0,await $n([.62,.62],{g:1.1}),await I(.8),await cn("beside",.6),await Ot(1,1.2),ys("seven",[])}async function rx(){await je(()=>zn.ticks[5]),await I(.4),Ie.tu=440/768,Ie.tv=890/1040,Ie.tup=.001,B("write",{at:[1.44,.78,.52],g:.8}),await I(.4),zn.total=!0,vs(),await I(1),Zi(),await I(1.2),await Ot(1,1.4),ys("eight",["truth"])}var oM={present:["All present",["0252  Opened for him.","0600  Strength 8. Present 8.","Nobody asked who answered."]],comein:["Come in, Ravi",["0247  Bolt open. Not by me.","0600  Strength 8. Present 8.","I still hear myself say it."]],nobody:["Nobody went looking",["0600  Knocking stopped.","0640  Found him at the range.","The receiver was in his hand."]],two:["Two of us",["0251  Opened. It was Ravi.","0252  Phone. Also crying.","We don\u2019t pick up any more."]],knuckles:["Split knuckles",["0600  Opened the door.","He had knocked for three hours.","I wrote \u201CAll asleep\u201D."]],heard:["Did you hear me knock?",["0410  Party found him. Our door.","He asked if I heard him knock.","I said no."]],seven:["Strength seven",["0600  Strength 7. Beds 8.","0601  Knocking. Third door only.","I never wrote him back in."]],outside:["Third door",["0249  Bolted, from inside.","0600  Strength 8. Present 8.","I heard myself answer."]],first:["First door",["0249  Bunk 42. Their door, not ours.","0600  Bunk 42. Present 8.","Theirs is still in hospital."]],eight:["Eight",["0600  Strength 8. Present 8.","Confined two weeks. Both of us.","He finished the knock."]]},lM=["nobody","first","present"];async function ys(n,e){if(p.ended)return;p.ended=!0,p.busy=!0,p.phase="end",Ze.resume=null,Ze.nights++,Ze.found.includes(n)||Ze.found.push(n),mr(),gs(!1),Pe.shut.value<.9&&await Ot(1,1),p.real==="range"&&!p.called&&lM.includes(n)&&await Mu(),n==="knuckles"&&(jd(),await Tu()),jd(),p.breath=!1,Cl(n==="eight"||n==="two"?"shape":p.bare?"bare":"cover");let[t,i]=$o("OCCURRENCES","29 AUG 96    DUTY RECRUIT: LEE W. M.");Ys([t]);let r=Ue.sheets[0];r.f=r.to=1,r.bend(),Ue.top=1;let s=Ue.sheets[1];s.bend(),gu(),Ai("book"),p.phase="end",Kn(3.2,()=>gs(!0)),n!=="eight"&&B("koel",{at:[2,4,14],g:.4,ref:5,delay:1.5}),await I(.6),Ot(0,2.4),await I(1.4);let[a,o]=oM[n],l=(async()=>{for(let c of e)await cn(c,.5)})();for(let c=0;c<o.length;c++){let f=60;for(let u of o[c].split(new RegExp("(?<=\\S)\\s+(?=\\S)")))i.font="40px blee",Xe(i,u,f,306+c*62,40,"lee","#1b2450"),f+=i.measureText(u+(/^\d{4}$/.test(u)?"  ":" ")).width,s.tex.needsUpdate=!0,B("write",{at:[1.4,.78,.45],g:.35,rate:.9+Dn()*.3}),await I(.2+u.length*.025);await I(.5)}await l,await I(.5),B("clack",{at:[1.4,.78,.5],g:.5}),at(14),i.textAlign="center",Xe(i,a,384,660,a.length>18?48:60,"form","#7a2320"),i.textAlign="left",Xe(i,"NIGHTS ON RECORD",56,800,24,"form","#3b3f45"),eu.forEach((c,f)=>{let u=78+f*68;i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(u-20,830,40,40),Ze.found.includes(c)&&zs(i,u,850)}),s.tex.needsUpdate=!0,Xe(i,"P.T.O.",640,985,30,"form","#3b3f45"),s.tex.needsUpdate=!0,await I(1),p.turnable=!0,Kn(7,()=>{p.turnable&&ln("Turn the page",9999)})}async function cM(){B("page",{g:.7}),In(),await Ot(1,.8),Il(),Pe.shut.value=1,Ot(0,1.2)}var sx=0,ax=!1;function wx(n){if(_.creep&&!p.opened)if(p.bolting)_.bolt<.02&&(_.creep=0);else if(p.pressing)p.held=(p.held||0)+n,p.held>2.4&&(p.held=0,_.creep=0,aa(.9));else{let t=$g(ce.now*5.1)+$g(ce.now*8.3)>-.5?1.45:.1;R.at==="book"&&!p.confessing&&(t*=.5),_.bolt=Al(1,_.bolt+_.creep*t*n),_.bolt>_.creepWarn&&(_.creepWarn=2,Ce("(The bolt is nearly out.)","",3,2),B("bolt_clack",{at:[-.38,1.15,.02],g:.7,rate:.8,ref:1.8}),at(20)),ce.now>sx&&(sx=ce.now+1.6,B("bolt_creep",{at:[-.38,1.15,.02],g:1.1,ref:1.8})),_.creepCap<1&&_.bolt>=_.creepCap&&(_.creep=0,B("bolt_clack",{at:[-.38,1.15,.02],g:.8,ref:1.8})),_.bolt>=1&&(_.creep=0,B("bolt_clack",{at:[-.38,1.15,.02],g:1.2,ref:2}),nM())}p.siege&&p.pressing&&!p.bolting&&!p.opened&&_.bolt>0&&_.bolt<1&&(_.bolt=Au(0,_.bolt-.15*n),_.bolt||(_.creep=0,B("bolt_clack",{at:[-.38,1.15,.02],g:.9,ref:1.8}),at(22)));let e=Gr()&&R.t>.5;e!==ax&&(ax=e,Mt("rainOut",e?3:1,.5)),e&&ve.on&&p.siege&&!p.opened&&!p.busy&&!(p.corrected&&p.real==="range")&&ve.x>R.p.x-(p.real==="range"?1.1:1.6)&&ve.x<R.p.x+1.2&&(p.real==="range"?yx():Pl()),ve.on&&p.siege&&p.real==="range"&&!p.busy&&!p.corrected&&(ve.x>-10.4&&ve.x<-6&&_.farF>.9&&ia("farF"),ve.x>-5&&ve.x<0&&_.midF>.9&&ia("midF")),(p.phase==="night"||p.phase==="siege")&&(_.T.amb=["low","lockLee","lockRavi"].includes(R.at)?R.at==="low"?3.4:2.2:1),R.breath+=((p.pressing?.35:p.siege?1.9:1)*(Ze.sway?1:.15)-R.breath)*.02}var Mx=n=>document.querySelector(n);function Ll(n){ng(n),wx(n),Og(n),Gd(n),_.expo=Ze.bright,R0(n),yd(n),Wg(n),N0(n),mg(n),ug(n)}var Pu=0;function Tx(n){if(requestAnimationFrame(Tx),window.HOLD){Pu=n;return}let e=(n-Pu)/1e3;st.half&&e<.0265||(Pu=n,!na.on&&(Ll(Math.min(.05,e)),En.render(Rt,be),S0(e)))}function hM(){Dr.addEventListener("pointerdown",n=>{n.preventDefault();try{Dr.setPointerCapture(n.pointerId)}catch{}iu(),Bd(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),Dr.addEventListener("pointermove",n=>zd(n.pointerId,n.clientX,n.clientY)),Dr.addEventListener("pointerup",n=>Vd(n.pointerId)),Dr.addEventListener("pointercancel",n=>mu(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>yn.ctx&&iu(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||w0());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])Dr.addEventListener(n,e=>e.preventDefault(),{passive:!1})}async function uM(){let n=Mx("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!En.getContext())throw Error("webgl");og(),await Promise.all([y0(i=>t(i*.95)),D0(),k0(),O0()]),_d(),addEventListener("resize",()=>{za(),na.on&&En.render(Rt,be)}),za(),hx(async()=>{await iu(),su(Ze.sound)}),Il(),Ll(1/60),En.compile(Rt,be);for(let i in he)he[i].userData.v=he[i].visible,he[i].visible=!0;En.render(Rt,be);for(let i in he)he[i].visible=he[i].userData.v;Ll(1/60),En.render(Rt,be),t(1),hM(),Dr.addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()}),Mx("#load").classList.add("gone"),requestAnimationFrame(i=>{Pu=i,Tx(i)}),Sl()}catch(i){console.error(i),Ih("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={H:te,E:fe,hut:{show:ro,pose:vr,chest:wl,doorstep:Tu,found:Mu,evening:wu},reach:mn,drop:Wi,G:p,W:_,U:Pe,V:ve,rig:R,reset:Ai,ST:vt,world:Sd,obj:he,hand:Pt,cam:be,perf:st,clock:ce,touch:Hd,saved:Ze,save:mr,play:B,A:yn,fig:Wt,lightning:Rl,frame:Ll,title:Il,gl:En,scene:Rt,async run(n,e=1/30){for(let t=0;t<n;t+=e)Ll(e),await 0,await 0,await 0,await 0},draw:()=>En.render(Rt,be)});uM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
