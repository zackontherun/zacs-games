(()=>{var Ux=Object.defineProperty;var yp=(n,e)=>{for(var t in e)Ux(n,t,{get:e[t],enumerable:!0})};var Yp=0,xf=1,Zp=2;var Do=1,Jp=2,Fa=3,rs=0,Yn=1,Zn=2,Us=0,Oa=1,No=2,vf=3,_f=4,$p=5;var Fs=100,Kp=101,Qp=102,jp=103,em=104,tm=200,nm=201,im=202,rm=203,yf=204,bf=205,sm=206,am=207,om=208,lm=209,cm=210,hm=211,um=212,fm=213,dm=214,uc=0,fc=1,dc=2,Aa=3,pc=4,mc=5,gc=6,xc=7,wf=0,pm=1,mm=2,lr=0,Sf=1,Mf=2,Tf=3,Af=4,Ef=5,Rf=6,Cf=7;var If=300,Lr=301,ss=302,Uo=303,Fo=304,Ea=1e3,tr=1001,vc=1002,jt=1003,zc=1004;var Pf=1005;var Rn=1006,gm=1007;var cr=1008;var pi=1009,Lf=1010,Df=1011,ka=1012,Vc=1013,Gi=1014,Ei=1015,Hi=1016,Gc=1017,Hc=1018,Os=1020,Nf=35902,Uf=35899,Ff=1021,Of=1022,mi=1023,ir=1026,hr=1027,kf=1028,Wc=1029,as=1030,qc=1031;var Xc=1033,Oo=33776,ko=33777,Bo=33778,zo=33779,Yc=35840,Zc=35841,Jc=35842,$c=35843,Kc=36196,Qc=37492,jc=37496,eh=37488,th=37489,Vo=37490,nh=37491,ih=37808,rh=37809,sh=37810,ah=37811,oh=37812,lh=37813,ch=37814,hh=37815,uh=37816,fh=37817,dh=37818,ph=37819,mh=37820,gh=37821,xh=36492,vh=36494,_h=36495,yh=36283,bh=36284,Go=36285,wh=36286;var go=2300,_c=2301,cc=2302,hf=2303,uf=2400,ff=2401,df=2402;var xm=3200;var Bf=0,vm=1,Ri="",ui="srgb",Ps="srgb-linear",xo="linear",Lt="srgb";var hc=7680;var _m=519,ym=512,bm=513,wm=514,zf=515,Sm=516,Mm=517,Vf=518,Gf=519,Tm=35044;var os="300 es",Ti=2e3,vo=2001;function Fx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Ox={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ox.Float16Array=Float16Array);function kx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Am(){let n=_o("canvas");return n.style.display="block",n}var bp={},Ra=null;function Hf(...n){let e="THREE."+n.shift();Ra?Ra("log",e,...n):console.log(e,...n)}function Em(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=Em(n);let e="THREE."+n.shift();if(Ra)Ra("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ye(...n){n=Em(n);let e="THREE."+n.shift();if(Ra)Ra("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function nr(...n){let e=n.join(" ");e in bp||(bp[e]=!0,je(...n))}function Rm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Cm={[uc]:uc,[dc]:gc,[pc]:pc,[Aa]:mc,[fc]:fc,[gc]:dc,[xc]:xc,[mc]:Aa},rr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zu=Math.PI/180,yc=180/Math.PI;function Ho(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function Bx(n,e){return(n%e+e)%e}function Vu(n,e,t){return(1-t)*n+t*e}function Sh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Wf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Vx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Jf=class Jf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jf.prototype.isVector2=!0;var pt=Jf,Wt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],f=i[r+2],u=i[r+3],h=s[a+0],m=s[a+1],v=s[a+2],w=s[a+3];if(u!==w||l!==h||c!==m||f!==v){let x=l*h+c*m+f*v+u*w;x<0&&(h=-h,m=-m,v=-v,w=-w,x=-x);let p=1-o;if(x<.9995){let S=Math.acos(x),P=Math.sin(S);p=Math.sin(p*S)/P,o=Math.sin(o*S)/P,l=l*p+h*o,c=c*p+m*o,f=f*p+v*o,u=u*p+w*o}else{l=l*p+h*o,c=c*p+m*o,f=f*p+v*o,u=u*p+w*o;let S=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=S,c*=S,f*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],u=s[a],h=s[a+1],m=s[a+2],v=s[a+3];return e[t]=o*v+f*u+l*m-c*h,e[t+1]=l*v+f*h+c*u-o*m,e[t+2]=c*v+f*m+o*h-l*u,e[t+3]=f*v-o*u-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),u=o(s/2),h=l(i/2),m=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=h*f*u+c*m*v,this._y=c*m*u-h*f*v,this._z=c*f*v+h*m*u,this._w=c*f*u-h*m*v;break;case"YXZ":this._x=h*f*u+c*m*v,this._y=c*m*u-h*f*v,this._z=c*f*v-h*m*u,this._w=c*f*u+h*m*v;break;case"ZXY":this._x=h*f*u-c*m*v,this._y=c*m*u+h*f*v,this._z=c*f*v+h*m*u,this._w=c*f*u-h*m*v;break;case"ZYX":this._x=h*f*u-c*m*v,this._y=c*m*u+h*f*v,this._z=c*f*v-h*m*u,this._w=c*f*u+h*m*v;break;case"YZX":this._x=h*f*u+c*m*v,this._y=c*m*u+h*f*v,this._z=c*f*v-h*m*u,this._w=c*f*u-h*m*v;break;case"XZY":this._x=h*f*u-c*m*v,this._y=c*m*u-h*f*v,this._z=c*f*v+h*m*u,this._w=c*f*u+h*m*v;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=i+o+u;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(f-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(i>o&&i>u){let m=2*Math.sqrt(1+i-o-u);this._w=(f-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-i-u);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+f)/m}else{let m=2*Math.sqrt(1+u-i-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-r*o,this._w=a*f-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$f=class $f{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),f=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*f,this.y=i+l*f+o*c-s*u,this.z=r+l*u+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gu.copy(this).projectOnVector(e),this.sub(Gu)}reflect(e){return this.sub(Gu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$f.prototype.isVector3=!0;var V=$f,Gu=new V,wp=new Wt,Kf=class Kf{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],u=i[7],h=i[2],m=i[5],v=i[8],w=r[0],x=r[3],p=r[6],S=r[1],P=r[4],E=r[7],I=r[2],T=r[5],g=r[8];return s[0]=a*w+o*S+l*I,s[3]=a*x+o*P+l*T,s[6]=a*p+o*E+l*g,s[1]=c*w+f*S+u*I,s[4]=c*x+f*P+u*T,s[7]=c*p+f*E+u*g,s[2]=h*w+m*S+v*I,s[5]=h*x+m*P+v*T,s[8]=h*p+m*E+v*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*s*f+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,h=o*l-f*s,m=c*s-a*l,v=t*u+i*h+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/v;return e[0]=u*w,e[1]=(r*c-f*i)*w,e[2]=(o*i-r*a)*w,e[3]=h*w,e[4]=(f*t-r*l)*w,e[5]=(r*s-o*t)*w,e[6]=m*w,e[7]=(i*l-c*t)*w,e[8]=(a*t-i*s)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hu.makeScale(e,t)),this}rotate(e){return nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hu.makeRotation(-e)),this}translate(e,t){return nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kf.prototype.isMatrix3=!0;var et=Kf,Hu=new et,Sp=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mp=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gx(){let n={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Lt&&(r.r=Cr(r.r),r.g=Cr(r.g),r.b=Cr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(r.r=Ta(r.r),r.g=Ta(r.g),r.b=Ta(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ri?xo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ps]:{primaries:e,whitePoint:i,transfer:xo,toXYZ:Sp,fromXYZ:Mp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:Sp,fromXYZ:Mp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),n}var ft=Gx();function Cr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ta(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fa,bc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fa===void 0&&(fa=_o("canvas")),fa.width=e.width,fa.height=e.height;let r=fa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=fa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_o("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Cr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Cr(t[i]/255)*255):t[i]=Cr(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hx=0,Ca=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Ho(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Wu(r[a].image)):s.push(Wu(r[a]))}else s=Wu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Wu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Wx=0,qu=new V,Cn=class n extends rr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=tr,r=tr,s=Rn,a=cr,o=mi,l=pi,c=n.DEFAULT_ANISOTROPY,f=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=Ho(),this.name="",this.source=new Ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qu).x}get height(){return this.source.getSize(qu).y}get depth(){return this.source.getSize(qu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==If)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ea:e.x=e.x-Math.floor(e.x);break;case tr:e.x=e.x<0?0:1;break;case vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ea:e.y=e.y-Math.floor(e.y);break;case tr:e.y=e.y<0?0:1;break;case vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=If;Cn.DEFAULT_ANISOTROPY=1;var Qf=class Qf{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],m=l[5],v=l[9],w=l[2],x=l[6],p=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-w)<.01&&Math.abs(v-x)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+w)<.1&&Math.abs(v+x)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(c+1)/2,E=(m+1)/2,I=(p+1)/2,T=(f+h)/4,g=(u+w)/4,M=(v+x)/4;return P>E&&P>I?P<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(P),r=T/i,s=g/i):E>I?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=T/r,s=M/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=g/s,r=M/s),this.set(i,r,s,t),this}let S=Math.sqrt((x-v)*(x-v)+(u-w)*(u-w)+(h-f)*(h-f));return Math.abs(S)<.001&&(S=1),this.x=(x-v)/S,this.y=(u-w)/S,this.z=(h-f)/S,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qf.prototype.isVector4=!0;var qt=Qf,wc=class extends rr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Cn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ca(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends wc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},yo=class extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sc=class extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bc=class Bc{constructor(e,t,i,r,s,a,o,l,c,f,u,h,m,v,w,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,f,u,h,m,v,w,x)}set(e,t,i,r,s,a,o,l,c,f,u,h,m,v,w,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=u,p[14]=h,p[3]=m,p[7]=v,p[11]=w,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/da.setFromMatrixColumn(e,0).length(),s=1/da.setFromMatrixColumn(e,1).length(),a=1/da.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=a*f,m=a*u,v=o*f,w=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=m+v*c,t[5]=h-w*c,t[9]=-o*l,t[2]=w-h*c,t[6]=v+m*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,m=l*u,v=c*f,w=c*u;t[0]=h+w*o,t[4]=v*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=m*o-v,t[6]=w+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,m=l*u,v=c*f,w=c*u;t[0]=h-w*o,t[4]=-a*u,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*f,t[9]=w-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,m=a*u,v=o*f,w=o*u;t[0]=l*f,t[4]=v*c-m,t[8]=h*c+w,t[1]=l*u,t[5]=w*c+h,t[9]=m*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,m=a*c,v=o*l,w=o*c;t[0]=l*f,t[4]=w-h*u,t[8]=v*u+m,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=m*u+v,t[10]=h-w*u}else if(e.order==="XZY"){let h=a*l,m=a*c,v=o*l,w=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+w,t[5]=a*f,t[9]=m*u-v,t[2]=v*u-m,t[6]=o*f,t[10]=w*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qx,e,Xx)}lookAt(e,t,i){let r=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Zr.crossVectors(i,ci),Zr.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Zr.crossVectors(i,ci)),Zr.normalize(),kl.crossVectors(ci,Zr),r[0]=Zr.x,r[4]=kl.x,r[8]=ci.x,r[1]=Zr.y,r[5]=kl.y,r[9]=ci.y,r[2]=Zr.z,r[6]=kl.z,r[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],u=i[5],h=i[9],m=i[13],v=i[2],w=i[6],x=i[10],p=i[14],S=i[3],P=i[7],E=i[11],I=i[15],T=r[0],g=r[4],M=r[8],B=r[12],D=r[1],O=r[5],Z=r[9],z=r[13],q=r[2],$=r[6],te=r[10],X=r[14],ie=r[3],J=r[7],re=r[11],Ee=r[15];return s[0]=a*T+o*D+l*q+c*ie,s[4]=a*g+o*O+l*$+c*J,s[8]=a*M+o*Z+l*te+c*re,s[12]=a*B+o*z+l*X+c*Ee,s[1]=f*T+u*D+h*q+m*ie,s[5]=f*g+u*O+h*$+m*J,s[9]=f*M+u*Z+h*te+m*re,s[13]=f*B+u*z+h*X+m*Ee,s[2]=v*T+w*D+x*q+p*ie,s[6]=v*g+w*O+x*$+p*J,s[10]=v*M+w*Z+x*te+p*re,s[14]=v*B+w*z+x*X+p*Ee,s[3]=S*T+P*D+E*q+I*ie,s[7]=S*g+P*O+E*$+I*J,s[11]=S*M+P*Z+E*te+I*re,s[15]=S*B+P*z+E*X+I*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],m=e[14],v=e[3],w=e[7],x=e[11],p=e[15],S=l*m-c*h,P=o*m-c*u,E=o*h-l*u,I=a*m-c*f,T=a*h-l*f,g=a*u-o*f;return t*(w*S-x*P+p*E)-i*(v*S-x*I+p*T)+r*(v*P-w*I+p*g)-s*(v*E-w*T+x*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(s*f-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],m=e[11],v=e[12],w=e[13],x=e[14],p=e[15],S=t*o-i*a,P=t*l-r*a,E=t*c-s*a,I=i*l-r*o,T=i*c-s*o,g=r*c-s*l,M=f*w-u*v,B=f*x-h*v,D=f*p-m*v,O=u*x-h*w,Z=u*p-m*w,z=h*p-m*x,q=S*z-P*Z+E*O+I*D-T*B+g*M;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/q;return e[0]=(o*z-l*Z+c*O)*$,e[1]=(r*Z-i*z-s*O)*$,e[2]=(w*g-x*T+p*I)*$,e[3]=(h*T-u*g-m*I)*$,e[4]=(l*D-a*z-c*B)*$,e[5]=(t*z-r*D+s*B)*$,e[6]=(x*E-v*g-p*P)*$,e[7]=(f*g-h*E+m*P)*$,e[8]=(a*Z-o*D+c*M)*$,e[9]=(i*D-t*Z-s*M)*$,e[10]=(v*T-w*E+p*S)*$,e[11]=(u*E-f*T-m*S)*$,e[12]=(o*B-a*O-l*M)*$,e[13]=(t*O-i*B+r*M)*$,e[14]=(w*P-v*I-x*S)*$,e[15]=(f*I-u*P+h*S)*$,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,u=o+o,h=s*c,m=s*f,v=s*u,w=a*f,x=a*u,p=o*u,S=l*c,P=l*f,E=l*u,I=i.x,T=i.y,g=i.z;return r[0]=(1-(w+p))*I,r[1]=(m+E)*I,r[2]=(v-P)*I,r[3]=0,r[4]=(m-E)*T,r[5]=(1-(h+p))*T,r[6]=(x+S)*T,r[7]=0,r[8]=(v+P)*g,r[9]=(x-S)*g,r[10]=(1-(h+w))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=da.set(r[0],r[1],r[2]).length(),o=da.set(r[4],r[5],r[6]).length(),l=da.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Oi.copy(this);let c=1/a,f=1/o,u=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=f,Oi.elements[5]*=f,Oi.elements[6]*=f,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,t.setFromRotationMatrix(Oi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Ti,l=!1){let c=this.elements,f=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),m=(i+r)/(i-r),v,w;if(l)v=s/(a-s),w=a*s/(a-s);else if(o===Ti)v=-(a+s)/(a-s),w=-2*a*s/(a-s);else if(o===vo)v=-a/(a-s),w=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Ti,l=!1){let c=this.elements,f=2/(t-e),u=2/(i-r),h=-(t+e)/(t-e),m=-(i+r)/(i-r),v,w;if(l)v=1/(a-s),w=a/(a-s);else if(o===Ti)v=-2/(a-s),w=-(a+s)/(a-s);else if(o===vo)v=-1/(a-s),w=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Bc.prototype.isMatrix4=!0;var Ut=Bc,da=new V,Oi=new Ut,qx=new V(0,0,0),Xx=new V(1,1,1),Zr=new V,kl=new V,ci=new V,Tp=new Ut,Ap=new Wt,Qr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],u=r[2],h=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,m),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ap.setFromEuler(this),this.setFromQuaternion(Ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qr.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yx=0,Ep=new V,pa=new Wt,Sr=new Ut,Bl=new V,uo=new V,Zx=new V,Jx=new Wt,Rp=new V(1,0,0),Cp=new V(0,1,0),Ip=new V(0,0,1),Pp={type:"added"},$x={type:"removed"},ma={type:"childadded",child:null},Xu={type:"childremoved",child:null},Yu=!0,Zu=!0,sr=class n extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Qr,i=new Wt,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ut},normalMatrix:{value:new et}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=Yu,this.matrixWorldAutoUpdate=Zu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pa.setFromAxisAngle(e,t),this.quaternion.multiply(pa),this}rotateOnWorldAxis(e,t){return pa.setFromAxisAngle(e,t),this.quaternion.premultiply(pa),this}rotateX(e){return this.rotateOnAxis(Rp,e)}rotateY(e){return this.rotateOnAxis(Cp,e)}rotateZ(e){return this.rotateOnAxis(Ip,e)}translateOnAxis(e,t){return Ep.copy(e).applyQuaternion(this.quaternion),this.position.add(Ep.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rp,e)}translateY(e){return this.translateOnAxis(Cp,e)}translateZ(e){return this.translateOnAxis(Ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bl.copy(e):Bl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(uo,Bl,this.up):Sr.lookAt(Bl,uo,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),pa.setFromRotationMatrix(Sr),this.quaternion.premultiply(pa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pp),ma.child=e,this.dispatchEvent(ma),ma.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($x),Xu.child=e,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pp),ma.child=e,this.dispatchEvent(ma),ma.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,Zx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,Jx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zu=e}};sr.DEFAULT_UP=new V(0,1,0);var Rr=class extends sr{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kx={type:"move"},Pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let w of e.hand.values()){let x=t.getJointPose(w,i),p=this._getHandJoint(c,w);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),m=.02,v=.005;c.inputState.pinching&&h>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kx)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Im={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},As={h:0,s:0,l:0};function Ju(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var bt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ft.workingColorSpace){if(e=Bx(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ju(a,s,e+1/3),this.g=Ju(a,s,e),this.b=Ju(a,s,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=ui){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let i=Im[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return ft.workingToColorSpace(Bn.copy(this),e),Math.round(xt(Bn.r*255,0,255))*65536+Math.round(xt(Bn.g*255,0,255))*256+Math.round(xt(Bn.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Bn.copy(this),t);let i=Bn.r,r=Bn.g,s=Bn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=ui){ft.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,i=Bn.g,r=Bn.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(As),ki.s===0&&(ki.h=As.h),As.s===0&&(As.h=ki.h);let i=Vu(ki.h,As.h,t),r=Vu(ki.s,As.s,t),s=Vu(ki.l,As.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new bt;bt.NAMES=Im;var bo=class extends sr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qr,this.environmentIntensity=1,this.environmentRotation=new Qr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bi=new V,Mr=new V,$u=new V,Tr=new V,ga=new V,xa=new V,Lp=new V,Ku=new V,Qu=new V,ju=new V,ef=new qt,tf=new qt,nf=new qt,wo=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Bi.subVectors(e,t),r.cross(Bi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Bi.subVectors(r,t),Mr.subVectors(i,t),$u.subVectors(e,t);let a=Bi.dot(Bi),o=Bi.dot(Mr),l=Bi.dot($u),c=Mr.dot(Mr),f=Mr.dot($u),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,m=(c*l-o*f)*h,v=(a*f-o*l)*h;return s.set(1-m-v,v,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Tr)===null?!1:Tr.x>=0&&Tr.y>=0&&Tr.x+Tr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Tr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Tr.x),l.addScaledVector(a,Tr.y),l.addScaledVector(o,Tr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return ef.setScalar(0),tf.setScalar(0),nf.setScalar(0),ef.fromBufferAttribute(e,t),tf.fromBufferAttribute(e,i),nf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ef,s.x),a.addScaledVector(tf,s.y),a.addScaledVector(nf,s.z),a}static isFrontFacing(e,t,i,r){return Bi.subVectors(i,t),Mr.subVectors(e,t),Bi.cross(Mr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),Mr.subVectors(this.a,this.b),Bi.cross(Mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;ga.subVectors(r,i),xa.subVectors(s,i),Ku.subVectors(e,i);let l=ga.dot(Ku),c=xa.dot(Ku);if(l<=0&&c<=0)return t.copy(i);Qu.subVectors(e,r);let f=ga.dot(Qu),u=xa.dot(Qu);if(f>=0&&u<=f)return t.copy(r);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(ga,a);ju.subVectors(e,s);let m=ga.dot(ju),v=xa.dot(ju);if(v>=0&&m<=v)return t.copy(s);let w=m*c-l*v;if(w<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(xa,o);let x=f*v-m*u;if(x<=0&&u-f>=0&&m-v>=0)return Lp.subVectors(s,r),o=(u-f)/(u-f+(m-v)),t.copy(r).addScaledVector(Lp,o);let p=1/(x+w+h);return a=w*p,o=h*p,t.copy(i).addScaledVector(ga,a).addScaledVector(xa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jr=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zi):zi.fromBufferAttribute(s,a),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zl.copy(i.boundingBox)),zl.applyMatrix4(e.matrixWorld),this.union(zl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fo),Vl.subVectors(this.max,fo),va.subVectors(e.a,fo),_a.subVectors(e.b,fo),ya.subVectors(e.c,fo),!rf(Qx,va,_a,ya,Vl)))return!1;Jr.subVectors(_a,va),$r.subVectors(ya,_a),Es.subVectors(va,ya);let t=[0,-Jr.z,Jr.y,0,-$r.z,$r.y,0,-Es.z,Es.y,Jr.z,0,-Jr.x,$r.z,0,-$r.x,Es.z,0,-Es.x,-Jr.y,Jr.x,0,-$r.y,$r.x,0,-Es.y,Es.x,0];return rf(t,va,_a,ya,Vl)?(Gl.crossVectors(Jr,$r),t=[Gl.x,Gl.y,Gl.z],rf(t,va,_a,ya,Vl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ar),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ar=[new V,new V,new V,new V,new V,new V,new V,new V],zi=new V,zl=new jr,va=new V,_a=new V,ya=new V,Jr=new V,$r=new V,Es=new V,fo=new V,Vl=new V,Gl=new V,Rs=new V,Qx=[1,0,0,0,1,0,0,0,1];function rf(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Rs.fromArray(n,s);let o=r.x*Math.abs(Rs.x)+r.y*Math.abs(Rs.y)+r.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),f=i.dot(Rs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var un=new V,Hl=new pt,jx=0,Mn=class extends rr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tm,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=e!==void 0?Wf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vx(e,this.array)}};var So=class extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Mo=class extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ai=class extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},ev=new jr,po=new V,sf=new V,La=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ev.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(po,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(sf)),this.expandByPoint(po.copy(e.center).sub(sf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tv=0,Mi=new Ut,af=new sr,ba=new V,hi=new jr,mo=new jr,ji=new V,Wl=new V,ql=new V,ar=class n extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=Ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fx(e)?Mo:So)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,i){return Mi.makeTranslation(e,t,i),this.applyMatrix4(Mi),this}scale(e,t,i){return Mi.makeScale(e,t,i),this.applyMatrix4(Mi),this}lookAt(e){return af.lookAt(e),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ba).negate(),this.translate(ba.x,ba.y,ba.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ai(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];hi.setFromBufferAttribute(s),this.morphTargetsRelative?(Wl.addVectors(this.boundingBox.min,hi.min),ql.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Wl),this.boundingBox.expandByPoint(ql)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new La);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];mo.setFromBufferAttribute(o),this.morphTargetsRelative?(Wl.addVectors(hi.min,mo.min),ql.addVectors(hi.max,mo.max),hi.expandByPoint(Wl),hi.expandByPoint(ql)):(hi.expandByPoint(mo.min),hi.expandByPoint(mo.max))}hi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)ji.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ji));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ji.fromBufferAttribute(o,c),l&&(ba.fromBufferAttribute(e,c),ji.add(ba)),r=Math.max(r,i.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new V,l[B]=new V;let f=new V,u=new V,h=new V,m=new pt,v=new pt,w=new pt,x=new V,p=new V;function S(B,D,O){c[B]=c[D]=c[O]=1,f.fromBufferAttribute(i,B),u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,O),m.fromBufferAttribute(s,B),v.fromBufferAttribute(s,D),w.fromBufferAttribute(s,O),u.sub(f),h.sub(f),v.sub(m),w.sub(m);let Z=1/(v.x*w.y-w.x*v.y);isFinite(Z)&&(x.copy(u).multiplyScalar(w.y).addScaledVector(h,-v.y).multiplyScalar(Z),p.copy(h).multiplyScalar(v.x).addScaledVector(u,-w.x).multiplyScalar(Z),o[B].add(x),o[D].add(x),o[O].add(x),l[B].add(p),l[D].add(p),l[O].add(p))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let B=0,D=P.length;B<D;++B){let O=P[B],Z=O.start,z=O.count;for(let q=Z,$=Math.min(e.count,Z+z);q<$;q+=3)S(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let E=new V,I=new V,T=new V,g=new V;function M(B){T.fromBufferAttribute(r,B),g.copy(T);let D=o[B];E.copy(D),E.sub(T.multiplyScalar(T.dot(D))).normalize(),E.lengthSq()===0&&(Math.abs(g.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(g,E).normalize()),I.crossVectors(g,D);let Z=I.dot(l[B])<0?-1:1;a.setXYZW(B,E.x,E.y,E.z,Z)}for(let B=0,D=i.count;B<D;++B)c[B]&&M(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,f=new V,u=new V;if(e)for(let h=0,m=e.count;h<m;h+=3){let v=e.getX(h+0),w=e.getX(h+1),x=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,w),a.fromBufferAttribute(t,x),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,x),o.add(f),l.add(f),c.add(f),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ji.fromBufferAttribute(e,t),ji.normalize(),e.setXYZ(t,ji.x,ji.y,ji.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),m=0,v=0;for(let w=0,x=l.length;w<x;w++){o.isInterleavedBufferAttribute?m=l[w]*o.data.stride+o.offset:m=l[w]*f;for(let p=0;p<f;p++)h[v++]=c[m++]}return new Mn(h,f,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],m=e(h,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let m=c[u];f.push(m.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],u=s[c];for(let h=0,m=u.length;h<m;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var of=new V,nv=new V,iv=new et,Vi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=of.subVectors(i,t).cross(nv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(of),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||iv.getNormalMatrix(e),r=this.coplanarPoint(of).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rv=0,Ls=class extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=Ho(),this.name="",this.type="Material",this.blending=Oa,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yf,this.blendDst=bf,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_m,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hc,this.stencilZFail=hc,this.stencilZPass=hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Vi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Er=new V,lf=new V,Xl=new V,Yl=new V,To=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Er.copy(this.origin).addScaledVector(this.direction,t),Er.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){lf.copy(e).add(t).multiplyScalar(.5),Xl.copy(t).sub(e).normalize(),Yl.copy(this.origin).sub(lf);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Xl),o=Yl.dot(this.direction),l=-Yl.dot(Xl),c=Yl.lengthSq(),f=Math.abs(1-a*a),u,h,m,v;if(f>0)if(u=a*l-o,h=a*o-l,v=s*f,u>=0)if(h>=-v)if(h<=v){let w=1/f;u*=w,h*=w,m=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=s,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+c;else h<=-v?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+h*(h+2*l)+c):h<=v?(u=0,h=Math.min(Math.max(-s,-l),s),m=h*(h+2*l)+c):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+h*(h+2*l)+c);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(lf).addScaledVector(Xl,h),m}intersectSphere(e,t){if(e.radius<0)return null;Er.subVectors(e.center,this.origin);let i=Er.dot(this.direction),r=Er.dot(Er)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),f>=0?(s=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Er)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=e.x-a.x,h=e.y-a.y,m=e.z-a.z,v=t.x-a.x,w=t.y-a.y,x=t.z-a.z,p=i.x-a.x,S=i.y-a.y,P=i.z-a.z,E=Math.abs(l),I=Math.abs(c),T=Math.abs(f),g,M,B,D,O,Z,z,q,$,te,X,ie;if(E>=I&&E>=T?(B=l,Z=u,$=v,ie=p,l>=0?(g=c,M=f,D=h,O=m,z=w,q=x,te=S,X=P):(g=f,M=c,D=m,O=h,z=x,q=w,te=P,X=S)):I>=T?(B=c,Z=h,$=w,ie=S,c>=0?(g=f,M=l,D=m,O=u,z=x,q=v,te=P,X=p):(g=l,M=f,D=u,O=m,z=v,q=x,te=p,X=P)):(B=f,Z=m,$=x,ie=P,f>=0?(g=l,M=c,D=u,O=h,z=v,q=w,te=p,X=S):(g=c,M=l,D=h,O=u,z=w,q=v,te=S,X=p)),B===0)return null;let J=g/B,re=M/B,Ee=1/B,Le=D-J*Z,rt=O-re*Z,ee=z-J*$,_e=q-re*$,Ne=te-J*ie,He=X-re*ie,we=Ne*_e-He*ee,tt=Le*He-rt*Ne,tn=ee*rt-_e*Le;if(r){if(we<0||tt<0||tn<0)return null}else if((we<0||tt<0||tn<0)&&(we>0||tt>0||tn>0))return null;let qe=we+tt+tn;if(qe===0)return null;let wt=Ee*(we*Z+tt*$+tn*ie);return(qe>0?wt<0:wt>0)?null:this.at(wt/qe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ds=class extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qr,this.combine=wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dp=new Ut,Cs=new To,Zl=new La,Np=new V,Jl=new V,$l=new V,Kl=new V,Up=new V,Fp=new V,Op=new V,Ql=new pt,jl=new pt,ec=new pt,cf=new qt,tc=new qt,kp=new V,nc=new V,dt=class extends sr{constructor(e=new ar,t=new Ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){tc.setScalar(0);for(let c=0,f=a.length;c<f;c++){let u=l[c];u!==0&&(cf.fromBufferAttribute(a[c],t),o?tc.addScaledVector(cf,u):tc.addScaledVector(cf.sub(i),u))}i.add(tc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zl.copy(i.boundingSphere),Zl.applyMatrix4(s),Cs.copy(e.ray).recast(e.near),!(Zl.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Zl,Np)===null||Cs.origin.distanceToSquared(Np)>(e.far-e.near)**2))&&(Dp.copy(s).invert(),Cs.copy(e.ray).applyMatrix4(Dp),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,w=h.length;v<w;v++){let x=h[v],p=a[x.materialIndex],S=Math.max(x.start,m.start),P=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let E=S,I=P;E<I;E+=3){let T=o.getX(E),g=o.getX(E+1),M=o.getX(E+2);r=ic(this,p,e,i,c,f,u,T,g,M),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let v=Math.max(0,m.start),w=Math.min(o.count,m.start+m.count);for(let x=v,p=w;x<p;x+=3){let S=o.getX(x),P=o.getX(x+1),E=o.getX(x+2);r=ic(this,a,e,i,c,f,u,S,P,E),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,w=h.length;v<w;v++){let x=h[v],p=a[x.materialIndex],S=Math.max(x.start,m.start),P=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let E=S,I=P;E<I;E+=3){let T=E,g=E+1,M=E+2;r=ic(this,p,e,i,c,f,u,T,g,M),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let v=Math.max(0,m.start),w=Math.min(l.count,m.start+m.count);for(let x=v,p=w;x<p;x+=3){let S=x,P=x+1,E=x+2;r=ic(this,a,e,i,c,f,u,S,P,E),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function sv(n,e,t,i,r,s,a,o){let l;if(e.side===Yn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===rs,o),l===null)return null;nc.copy(o),nc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(nc);return c<t.near||c>t.far?null:{distance:c,point:nc.clone(),object:n}}function ic(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,Jl),n.getVertexAttribute("position",l,$l),n.getVertexAttribute("position",c,Kl);let f=sv(n,e,t,i,Jl,$l,Kl,kp);if(f){let u=new V;wo.getBarycoord(kp,Jl,$l,Kl,u),r&&(n.getVertexAttribute("uv",o,Ql),n.getVertexAttribute("uv",l,jl),n.getVertexAttribute("uv",c,ec),f.uv=new pt().addScaledVector(Ql,u.x).addScaledVector(jl,u.y).addScaledVector(ec,u.z)),s&&(n.getVertexAttribute("uv1",o,Ql),n.getVertexAttribute("uv1",l,jl),n.getVertexAttribute("uv1",c,ec),f.uv1=new pt().addScaledVector(Ql,u.x).addScaledVector(jl,u.y).addScaledVector(ec,u.z)),a&&(n.getVertexAttribute("normal",o,Up),n.getVertexAttribute("normal",l,Fp),n.getVertexAttribute("normal",c,Op),f.normal=new V().addScaledVector(Up,u.x).addScaledVector(Fp,u.y).addScaledVector(Op,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new V,materialIndex:0};wo.getNormal(Jl,$l,Kl,h.normal),f.face=h,f.barycoord=u}return f}var Da=class extends Cn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=jt,f=jt,u,h){super(null,a,o,l,c,f,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=new La,av=new pt(.5,.5),rc=new V,Ns=class{constructor(e=new Vi,t=new Vi,i=new Vi,r=new Vi,s=new Vi,a=new Vi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ti,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],u=s[5],h=s[6],m=s[7],v=s[8],w=s[9],x=s[10],p=s[11],S=s[12],P=s[13],E=s[14],I=s[15];if(r[0].setComponents(c-a,m-f,p-v,I-S).normalize(),r[1].setComponents(c+a,m+f,p+v,I+S).normalize(),r[2].setComponents(c+o,m+u,p+w,I+P).normalize(),r[3].setComponents(c-o,m-u,p-w,I-P).normalize(),i)r[4].setComponents(l,h,x,E).normalize(),r[5].setComponents(c-l,m-h,p-x,I-E).normalize();else if(r[4].setComponents(c-l,m-h,p-x,I-E).normalize(),t===Ti)r[5].setComponents(c+l,m+h,p+x,I+E).normalize();else if(t===vo)r[5].setComponents(l,h,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){Is.center.set(0,0,0);let t=av.distanceTo(e.center);return Is.radius=.7071067811865476+t,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(rc.x=r.normal.x>0?e.max.x:e.min.x,rc.y=r.normal.y>0?e.max.y:e.min.y,rc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bp=new Ut,Mc=class n{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Bp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ns),i[r].setFromProjectionMatrix(Bp,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ns),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ao=class extends Cn{constructor(e=[],t=Lr,i,r,s,a,o,l,c,f){super(e,t,i,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},es=class extends Cn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ir=class extends Cn{constructor(e,t,i=Gi,r,s,a,o=jt,l=jt,c,f=ir,u=1){if(f!==ir&&f!==hr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,r,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ca(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Eo=class extends Ir{constructor(e,t=Gi,i=Lr,r,s,a=jt,o=jt,l,c=ir){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ro=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Na=class n extends ar{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,m=0;v("z","y","x",-1,-1,i,t,e,a,s,0),v("z","y","x",1,-1,i,t,-e,a,s,1),v("x","z","y",1,1,e,i,t,r,a,2),v("x","z","y",1,-1,e,i,-t,r,a,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ai(c,3)),this.setAttribute("normal",new Ai(f,3)),this.setAttribute("uv",new Ai(u,2));function v(w,x,p,S,P,E,I,T,g,M,B){let D=E/g,O=I/M,Z=E/2,z=I/2,q=T/2,$=g+1,te=M+1,X=0,ie=0,J=new V;for(let re=0;re<te;re++){let Ee=re*O-z;for(let Le=0;Le<$;Le++){let rt=Le*D-Z;J[w]=rt*S,J[x]=Ee*P,J[p]=q,c.push(J.x,J.y,J.z),J[w]=0,J[x]=0,J[p]=T>0?1:-1,f.push(J.x,J.y,J.z),u.push(Le/g),u.push(1-re/M),X+=1}}for(let re=0;re<M;re++)for(let Ee=0;Ee<g;Ee++){let Le=h+Ee+$*re,rt=h+Ee+$*(re+1),ee=h+(Ee+1)+$*(re+1),_e=h+(Ee+1)+$*re;l.push(Le,rt,_e),l.push(rt,ee,_e),ie+=6}o.addGroup(m,ie,B),m+=ie,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Co=class n extends ar{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,u=e/o,h=t/l,m=[],v=[],w=[],x=[];for(let p=0;p<f;p++){let S=p*h-a;for(let P=0;P<c;P++){let E=P*u-s;v.push(E,-S,0),w.push(0,0,1),x.push(P/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let P=S+c*p,E=S+c*(p+1),I=S+1+c*(p+1),T=S+1+c*p;m.push(P,E,T),m.push(E,I,T)}this.setIndex(m),this.setAttribute("position",new Ai(v,3)),this.setAttribute("normal",new Ai(w,3)),this.setAttribute("uv",new Ai(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function ks(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(zp(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(zp(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function zn(n){let e={};for(let t=0;t<n.length;t++){let i=ks(n[t]);for(let r in i)e[r]=i[r]}return e}function zp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ov(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Pm={clone:ks,merge:zn},lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,or=class extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lv,this.fragmentShader=cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=ov(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new bt().setHex(r.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new qt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pr=class extends or{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Tc=class extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ac=class extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function sc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ts=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ec=class extends ts{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uf,endingEnd:uf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ff:s=e,o=2*t-i;break;case df:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ff:a=e,l=2*i-t;break;case df:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,m=this._weightNext,v=(i-t)/(r-t),w=v*v,x=w*v,p=-h*x+2*h*w-h*v,S=(1+h)*x+(-1.5-2*h)*w+(-.5+h)*v+1,P=(-1-m)*x+(1.5+m)*w+.5*v,E=m*x-m*w;for(let I=0;I!==o;++I)s[I]=p*a[f+I]+S*a[c+I]+P*a[l+I]+E*a[u+I];return s}},Rc=class extends ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(r-t),u=1-f;for(let h=0;h!==o;++h)s[h]=a[c+h]*u+a[l+h]*f;return s}},Cc=class extends ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ic=class extends ts{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let v=(i-t)/(r-t),w=1-v;for(let x=0;x!==o;++x)s[x]=a[c+x]*w+a[l+x]*v;return s}let h=o*2,m=e-1;for(let v=0;v!==o;++v){let w=a[c+v],x=a[l+v],p=m*h+v*2,S=u[p],P=u[p+1],E=e*h+v*2,I=f[E],T=f[E+1],g=uv(i,t,S,I,r);s[v]=Lm(g,w,P,T,x)}return s}};function Lm(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function hv(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function uv(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=Lm(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=hv(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var di=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wa(t,this.TimeBufferType),this.values=wa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wa(e.times,Array),values:wa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),sc(e.settings)&&(i.settings={inTangents:wa(e.settings.inTangents,Array),outTangents:wa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case go:t=this.InterpolantFactoryMethodDiscrete;break;case _c:t=this.InterpolantFactoryMethodLinear;break;case cc:t=this.InterpolantFactoryMethodSmooth;break;case hf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return cc;case this.InterpolantFactoryMethodBezier:return hf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;sc(this.settings)&&(Vp(this.settings.inTangents,e),Vp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;sc(this.settings)&&(Gp(this.settings.inTangents,e),Gp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&kx(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===cc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,h=u-i,m=u+i;for(let v=0;v!==i;++v){let w=t[u+v];if(w!==t[h+v]||w!==t[m+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,h=a*i;for(let m=0;m!==i;++m)t[h+m]=t[u+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,sc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Vp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Gp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=_c;var ns=class extends di{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=go;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends di{constructor(e,t,i,r){super(e,t,i,r)}};Pc.prototype.ValueTypeName="color";var Lc=class extends di{constructor(e,t,i,r){super(e,t,i,r)}};Lc.prototype.ValueTypeName="number";var Dc=class extends ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let f=c+o;c!==f;c+=4)Wt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Io=class extends di{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends di{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=go;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends di{constructor(e,t,i,r){super(e,t,i,r)}};Nc.prototype.ValueTypeName="vector";var Uc=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let m=c[u],v=c[u+1];if(m.global&&(m.lastIndex=0),m.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dm=new Uc,Fc=class{constructor(e){this.manager=e!==void 0?e:Dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ac=new V,oc=new Wt,er=new V,Po=class extends sr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ac,oc,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,oc,er.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ac,oc,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,oc,er.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Kr=new V,Hp=new pt,Wp=new pt,Xn=class extends Po{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yc*2*Math.atan(Math.tan(zu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kr.x,Kr.y).multiplyScalar(-e/Kr.z),Kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kr.x,Kr.y).multiplyScalar(-e/Kr.z)}getViewSize(e,t){return this.getViewBounds(e,Hp,Wp),t.subVectors(Wp,Hp)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zu*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Oc=class extends Po{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Sa=-90,Ma=1,Ua=class extends sr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xn(Sa,Ma,e,t);r.layers=this.layers,this.add(r);let s=new Xn(Sa,Ma,e,t);s.layers=this.layers,this.add(s);let a=new Xn(Sa,Ma,e,t);a.layers=this.layers,this.add(a);let o=new Xn(Sa,Ma,e,t);o.layers=this.layers,this.add(o);let l=new Xn(Sa,Ma,e,t);l.layers=this.layers,this.add(l);let c=new Xn(Sa,Ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},kc=class extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xf="\\[\\]\\.:\\/",fv=new RegExp("["+Xf+"]","g"),Yf="[^"+Xf+"]",dv="[^"+Xf.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",Yf),mv=/(WCOD+)?/.source.replace("WCOD",dv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yf),xv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yf),vv=new RegExp("^"+pv+mv+gv+xv+"$"),_v=["material","materials","bones","map"],lc=["__proto__","constructor","prototype"],pf=class{constructor(e,t,i){let r=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fv,"")}static parseTrackName(e){let t=vv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);_v.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(lc.includes(i)||lc.includes(t.objectIndex)||lc.includes(r)||lc.includes(s)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=pf;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _M=new Float32Array(1);var qp=new Ut,Lo=class{constructor(e,t,i=0,r=1/0){this.ray=new To(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qp),this}intersectObject(e,t=!0,i=[]){return mf(e,this,i,t),i.sort(Xp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)mf(e[r],this,i,t);return i.sort(Xp),i}};function Xp(n,e){return n.distance-e.distance}function mf(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)mf(s[a],e,t,!0)}}var jf=class jf{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};jf.prototype.isMatrix2=!0;var gf=jf;function Zf(n,e,t,i){let r=yv(i);switch(t){case Ff:return n*e;case kf:return n*e/r.components*r.byteLength;case Wc:return n*e/r.components*r.byteLength;case as:return n*e*2/r.components*r.byteLength;case qc:return n*e*2/r.components*r.byteLength;case Of:return n*e*3/r.components*r.byteLength;case mi:return n*e*4/r.components*r.byteLength;case Xc:return n*e*4/r.components*r.byteLength;case Oo:case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bo:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zc:case $c:return Math.max(n,16)*Math.max(e,8)/4;case Yc:case Jc:return Math.max(n,8)*Math.max(e,8)/2;case Kc:case Qc:case eh:case th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jc:case Vo:case nh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case oh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case lh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ch:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case dh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ph:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case mh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case gh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xh:case vh:case _h:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yh:case bh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Go:case wh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yv(n){switch(n){case pi:case Lf:return{byteLength:1,components:1};case ka:case Df:case Hi:return{byteLength:2,components:1};case Gc:case Hc:return{byteLength:2,components:4};case Gi:case Vc:case Ei:return{byteLength:4,components:1};case Nf:case Uf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function t0(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function wv(n){let e=new WeakMap;function t(l,c){let f=l.array,u=l.usage,h=f.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,f,u),l.onUploadCallback();let v;if(f instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)v=n.HALF_FLOAT;else if(f instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=n.SHORT;else if(f instanceof Uint32Array)v=n.UNSIGNED_INT;else if(f instanceof Int32Array)v=n.INT;else if(f instanceof Int8Array)v=n.BYTE;else if(f instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,f){let u=c.array,h=c.updateRanges;if(n.bindBuffer(f,l),h.length===0)n.bufferSubData(f,0,u);else{h.sort(r);let m=0;for(let v=1;v<h.length;v++){let w=h[m],x=h[v];x.start<=w.start+w.count+1?w.count=Math.max(w.count,x.start+x.count-w.start):(++m,h[m]=x)}h.length=m+1;for(let v=0,w=h.length;v<w;v++){let x=h[v];n.bufferSubData(f,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:s,remove:a,update:o}}var Sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mv=`#ifdef USE_ALPHAHASH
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
#endif`,Tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Av=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cv=`#ifdef USE_AOMAP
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
#endif`,Iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pv=`#ifdef USE_BATCHING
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
#endif`,Lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fv=`#ifdef USE_IRIDESCENCE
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
#endif`,Ov=`#ifdef USE_BUMPMAP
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
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xv=`#define PI 3.141592653589793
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
} // validated`,Yv=`vec3 transformedNormal = objectNormal;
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
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qv="gl_FragColor = linearToOutputTexel( gl_FragColor );",jv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e_=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c_=`#ifdef USE_GRADIENTMAP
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
}`,h_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p_=`#ifdef USE_ANISOTROPY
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
#endif`,m_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,__=`PhysicalMaterial material;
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
#endif`,y_=`uniform sampler2D dfgLUT;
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
}`,b_=`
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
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
#endif`,S_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L_=`#if defined( USE_POINTS_UV )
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
#endif`,D_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F_=`#if defined( USE_MORPHCOLORS )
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
#endif`,O_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k_=`#ifdef USE_MORPHTARGETS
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
#endif`,B_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q_=`#ifdef USE_NORMALMAP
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
#endif`,X_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o1=`float getShadowMask() {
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
}`,l1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,h1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,f1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g1=`#ifdef USE_TRANSMISSION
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
#endif`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S1=`uniform sampler2D t2D;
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform float backgroundBlurriness;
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`#include <common>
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
}`,C1=`#if DEPTH_PACKING == 3200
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
}`,I1=`#define DISTANCE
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
}`,P1=`#define DISTANCE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`uniform float scale;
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
}`,U1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,O1=`uniform vec3 diffuse;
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
}`,k1=`#define LAMBERT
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
}`,B1=`#define LAMBERT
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
}`,z1=`#define MATCAP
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
}`,V1=`#define MATCAP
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
}`,G1=`#define NORMAL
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
}`,H1=`#define NORMAL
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
}`,W1=`#define PHONG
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
}`,q1=`#define PHONG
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
}`,X1=`#define STANDARD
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
}`,Y1=`#define STANDARD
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
}`,Z1=`#define TOON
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
}`,J1=`#define TOON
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
}`,$1=`uniform float size;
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
}`,K1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,j1=`uniform vec3 color;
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
}`,ey=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Sv,alphahash_pars_fragment:Mv,alphamap_fragment:Tv,alphamap_pars_fragment:Av,alphatest_fragment:Ev,alphatest_pars_fragment:Rv,aomap_fragment:Cv,aomap_pars_fragment:Iv,batching_pars_vertex:Pv,batching_vertex:Lv,begin_vertex:Dv,beginnormal_vertex:Nv,bsdfs:Uv,iridescence_fragment:Fv,bumpmap_pars_fragment:Ov,clipping_planes_fragment:kv,clipping_planes_pars_fragment:Bv,clipping_planes_pars_vertex:zv,clipping_planes_vertex:Vv,color_fragment:Gv,color_pars_fragment:Hv,color_pars_vertex:Wv,color_vertex:qv,common:Xv,defaultnormal_vertex:Yv,displacementmap_pars_vertex:Zv,displacementmap_vertex:Jv,emissivemap_fragment:$v,emissivemap_pars_fragment:Kv,colorspace_fragment:Qv,colorspace_pars_fragment:jv,envmap_fragment:e_,envmap_common_pars_fragment:t_,envmap_pars_fragment:n_,envmap_pars_vertex:i_,envmap_physical_pars_fragment:p_,envmap_vertex:r_,fog_vertex:s_,fog_pars_vertex:a_,fog_fragment:o_,fog_pars_fragment:l_,gradientmap_pars_fragment:c_,lightmap_pars_fragment:h_,lights_lambert_fragment:u_,lights_lambert_pars_fragment:f_,lights_pars_begin:d_,lights_toon_fragment:m_,lights_toon_pars_fragment:g_,lights_phong_fragment:x_,lights_phong_pars_fragment:v_,lights_physical_fragment:__,lights_physical_pars_fragment:y_,lights_fragment_begin:b_,lights_fragment_maps:w_,lights_fragment_end:S_,lightprobes_pars_fragment:M_,logdepthbuf_fragment:T_,logdepthbuf_pars_fragment:A_,logdepthbuf_pars_vertex:E_,logdepthbuf_vertex:R_,map_fragment:C_,map_pars_fragment:I_,map_particle_fragment:P_,map_particle_pars_fragment:L_,metalnessmap_fragment:D_,metalnessmap_pars_fragment:N_,morphinstance_vertex:U_,morphcolor_vertex:F_,morphnormal_vertex:O_,morphtarget_pars_vertex:k_,morphtarget_vertex:B_,normal_fragment_begin:z_,normal_fragment_maps:V_,normal_pars_fragment:G_,normal_pars_vertex:H_,normal_vertex:W_,normalmap_pars_fragment:q_,clearcoat_normal_fragment_begin:X_,clearcoat_normal_fragment_maps:Y_,clearcoat_pars_fragment:Z_,iridescence_pars_fragment:J_,opaque_fragment:$_,packing:K_,premultiplied_alpha_fragment:Q_,project_vertex:j_,dithering_fragment:e1,dithering_pars_fragment:t1,roughnessmap_fragment:n1,roughnessmap_pars_fragment:i1,shadowmap_pars_fragment:r1,shadowmap_pars_vertex:s1,shadowmap_vertex:a1,shadowmask_pars_fragment:o1,skinbase_vertex:l1,skinning_pars_vertex:c1,skinning_vertex:h1,skinnormal_vertex:u1,specularmap_fragment:f1,specularmap_pars_fragment:d1,tonemapping_fragment:p1,tonemapping_pars_fragment:m1,transmission_fragment:g1,transmission_pars_fragment:x1,uv_pars_fragment:v1,uv_pars_vertex:_1,uv_vertex:y1,worldpos_vertex:b1,background_vert:w1,background_frag:S1,backgroundCube_vert:M1,backgroundCube_frag:T1,cube_vert:A1,cube_frag:E1,depth_vert:R1,depth_frag:C1,distance_vert:I1,distance_frag:P1,equirect_vert:L1,equirect_frag:D1,linedashed_vert:N1,linedashed_frag:U1,meshbasic_vert:F1,meshbasic_frag:O1,meshlambert_vert:k1,meshlambert_frag:B1,meshmatcap_vert:z1,meshmatcap_frag:V1,meshnormal_vert:G1,meshnormal_frag:H1,meshphong_vert:W1,meshphong_frag:q1,meshphysical_vert:X1,meshphysical_frag:Y1,meshtoon_vert:Z1,meshtoon_frag:J1,points_vert:$1,points_frag:K1,shadow_vert:Q1,shadow_frag:j1,sprite_vert:ey,sprite_frag:ty},Xo=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ao(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Na(5,5,5),s=new or({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:Us});s.uniforms.tEquirect.value=t;let a=new dt(r,s),o=t.minFilter;return t.minFilter===cr&&(t.minFilter=Rn),new Ua(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Ah=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ua(1,10,null),this._boxMesh=new dt(new Na(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Lr||e.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Um(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Um(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Eh(n,e,t){return new Xo(n,{minFilter:cr,generateMipmaps:e,type:Hi,colorSpace:Ps,depthBuffer:t})}function za(n,e,t){return new or({name:n,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:Yn,blending:Us,depthTest:!1,depthWrite:!1})}function Nm(n){return za(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Um(n){return za(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ny=256,Fm=256,iy=512,nd=class{constructor(e){this._cubeMapGenerator=new Ah(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Sh(6/s),16),ny),o=Math.min(2*a,Fm),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Eh(a,!1,!1),i.texture.minFilter=Rn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ry());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Lr||e.mapping===ss?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Sh(r),Fm),iy);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ry(){return za("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},fr={basic:{uniforms:zn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:zn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:zn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:zn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:zn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new bt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:zn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:zn([Te.points,Te.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:zn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:zn([Te.common,Te.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:zn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:zn([Te.sprite,Te.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:zn([Te.common,Te.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:zn([Te.lights,Te.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};fr.physical={uniforms:zn([fr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Mh={r:0,b:0,g:0},sy=new Ut,n0=new et;n0.set(-1,0,0,0,1,0,0,0,1);function ay(n,e,t,i,r,s){let a=new bt(0),o=r===!0?0:1,l,c,f=null,u=0,h=null,m=new WeakMap,v=null;function w(I){let T=I.isScene===!0?I.background:null;if(T&&T.isTexture){let g=T.mapping;(g===Lr||g===ss||g===Uo||g===Fo)&&I.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=x(I):T=e.get(T)}return T}function x(I){let T=I.background,g=m.get(I);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(I,g));let M=I.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==M){let B=T.image;if(!(B&&(T.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;v===null&&(v=new nd(n)),g.renderTarget=v.fromTexture(T,M,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function p(I){let T=!1,g=w(I);g===null?P(a,o):g&&g.isColor&&(P(g,1),T=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(I,T){let g=w(T);g&&g.isCubeTexture?(c===void 0&&(c=new dt(new Na(1,1,1),new or({name:"BackgroundCubeMaterial",uniforms:ks(fr.backgroundCube.uniforms),vertexShader:fr.backgroundCube.vertexShader,fragmentShader:fr.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,B,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sy.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(n0),c.material.toneMapped=ft.getTransfer(g.colorSpace)!==Lt,(f!==g||u!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=g,u=g.version,h=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new dt(new Co(2,2),new or({name:"BackgroundMaterial",uniforms:ks(fr.background.uniforms),vertexShader:fr.background.vertexShader,fragmentShader:fr.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ft.getTransfer(g.colorSpace)!==Lt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||u!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=g,u=g.version,h=n.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function P(I,T){I.getRGB(Mh,qf(n)),t.buffers.color.setClear(Mh.r,Mh.g,Mh.b,T,s)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(I,T=1){a.set(I),o=T,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,P(a,o)},render:p,addToRenderList:S,dispose:E}}function oy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,a=!1;function o(O,Z,z,q,$){let te=!1,X=u(O,q,z,Z);s!==X&&(s=X,c(s.object)),te=m(O,q,z,$),te&&v(O,q,z,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,E(O,Z,z,q),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function f(O){return n.deleteVertexArray(O)}function u(O,Z,z,q){let $=q.wireframe===!0,te=i[Z.id];te===void 0&&(te={},i[Z.id]=te);let X=O.isInstancedMesh===!0?O.id:0,ie=te[X];ie===void 0&&(ie={},te[X]=ie);let J=ie[z.id];J===void 0&&(J={},ie[z.id]=J);let re=J[$];return re===void 0&&(re=h(l()),J[$]=re),re}function h(O){let Z=[],z=[],q=[];for(let $=0;$<t;$++)Z[$]=0,z[$]=0,q[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:z,attributeDivisors:q,object:O,attributes:{},index:null}}function m(O,Z,z,q){let $=s.attributes,te=Z.attributes,X=0,ie=z.getAttributes();for(let J in ie)if(ie[J].location>=0){let Ee=$[J],Le=te[J];if(Le===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(Le=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(Le=O.instanceColor)),Ee===void 0||Ee.attribute!==Le||Le&&Ee.data!==Le.data)return!0;X++}return s.attributesNum!==X||s.index!==q}function v(O,Z,z,q){let $={},te=Z.attributes,X=0,ie=z.getAttributes();for(let J in ie)if(ie[J].location>=0){let Ee=te[J];Ee===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(Ee=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(Ee=O.instanceColor));let Le={};Le.attribute=Ee,Ee&&Ee.data&&(Le.data=Ee.data),$[J]=Le,X++}s.attributes=$,s.attributesNum=X,s.index=q}function w(){let O=s.newAttributes;for(let Z=0,z=O.length;Z<z;Z++)O[Z]=0}function x(O){p(O,0)}function p(O,Z){let z=s.newAttributes,q=s.enabledAttributes,$=s.attributeDivisors;z[O]=1,q[O]===0&&(n.enableVertexAttribArray(O),q[O]=1),$[O]!==Z&&(n.vertexAttribDivisor(O,Z),$[O]=Z)}function S(){let O=s.newAttributes,Z=s.enabledAttributes;for(let z=0,q=Z.length;z<q;z++)Z[z]!==O[z]&&(n.disableVertexAttribArray(z),Z[z]=0)}function P(O,Z,z,q,$,te,X){X===!0?n.vertexAttribIPointer(O,Z,z,$,te):n.vertexAttribPointer(O,Z,z,q,$,te)}function E(O,Z,z,q){w();let $=q.attributes,te=z.getAttributes(),X=Z.defaultAttributeValues;for(let ie in te){let J=te[ie];if(J.location>=0){let re=$[ie];if(re===void 0&&(ie==="instanceMatrix"&&O.instanceMatrix&&(re=O.instanceMatrix),ie==="instanceColor"&&O.instanceColor&&(re=O.instanceColor)),re!==void 0){let Ee=re.normalized,Le=re.itemSize,rt=e.get(re);if(rt===void 0)continue;let ee=rt.buffer,_e=rt.type,Ne=rt.bytesPerElement,He=_e===n.INT||_e===n.UNSIGNED_INT||re.gpuType===Vc;if(re.isInterleavedBufferAttribute){let we=re.data,tt=we.isInterleavedBuffer===!0?we.stride:we.itemSize,tn=re.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let qe=0;qe<J.locationSize;qe++)p(J.location+qe,we.meshPerAttribute);O.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let qe=0;qe<J.locationSize;qe++)x(J.location+qe);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let qe=0;qe<J.locationSize;qe++)P(J.location+qe,Le/J.locationSize,_e,Ee,tt*Ne,(tn+Le/J.locationSize*qe)*Ne,He)}else{if(re.isInstancedBufferAttribute){for(let we=0;we<J.locationSize;we++)p(J.location+we,re.meshPerAttribute);O.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let we=0;we<J.locationSize;we++)x(J.location+we);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let we=0;we<J.locationSize;we++)P(J.location+we,Le/J.locationSize,_e,Ee,Le*Ne,Le/J.locationSize*we*Ne,He)}}else if(X!==void 0){let Ee=X[ie];if(Ee!==void 0)switch(Ee.length){case 2:n.vertexAttrib2fv(J.location,Ee);break;case 3:n.vertexAttrib3fv(J.location,Ee);break;case 4:n.vertexAttrib4fv(J.location,Ee);break;default:n.vertexAttrib1fv(J.location,Ee)}}}}S()}function I(){B();for(let O in i){let Z=i[O];for(let z in Z){let q=Z[z];for(let $ in q){let te=q[$];for(let X in te)f(te[X].object),delete te[X];delete q[$]}}delete i[O]}}function T(O){if(i[O.id]===void 0)return;let Z=i[O.id];for(let z in Z){let q=Z[z];for(let $ in q){let te=q[$];for(let X in te)f(te[X].object),delete te[X];delete q[$]}}delete i[O.id]}function g(O){for(let Z in i){let z=i[Z];for(let q in z){let $=z[q];if($[O.id]===void 0)continue;let te=$[O.id];for(let X in te)f(te[X].object),delete te[X];delete $[O.id]}}}function M(O){for(let Z in i){let z=i[Z],q=O.isInstancedMesh===!0?O.id:0,$=z[q];if($!==void 0){for(let te in $){let X=$[te];for(let ie in X)f(X[ie].object),delete X[ie];delete $[te]}delete z[q],Object.keys(z).length===0&&delete i[Z]}}}function B(){D(),a=!0,s!==r&&(s=r,c(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:B,resetDefaultState:D,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:w,enableAttribute:x,disableUnusedAttributes:S}}function ly(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let m=0;m<f;m++)h+=c[m];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function cy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(g){return!(g!==mi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==pi&&g!==Ei&&!M&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(je("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:w,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:P,maxFragmentUniforms:E,maxSamples:I,samples:T}}function hy(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Vi,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let m=u.length!==0||h||i!==0||r;return r=h,i=u.length,m},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,m){let v=u.clippingPlanes,w=u.clipIntersection,x=u.clipShadows,p=n.get(u);if(!r||v===null||v.length===0||s&&!x)s?f(null):c();else{let S=s?0:i,P=S*4,E=p.clippingState||null;l.value=E,E=f(v,h,P,m);for(let I=0;I!==P;++I)E[I]=t[I];p.clippingState=E,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,h,m,v){let w=u!==null?u.length:0,x=null;if(w!==0){if(x=l.value,v!==!0||x===null){let p=m+w*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let P=0,E=m;P!==w;++P,E+=4)a.copy(u[P]).applyMatrix4(S,o),a.normal.toArray(x,E),x[E+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}var Om=256,uy=3,fy=20,i0=256,r0=16,dy=3,py=new V,my=new bt,Rh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ah(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=py}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(my));let x=new Ua(i,r,f);return x.position.copy(o),x.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=v,e.background=w,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Om,Sh(e))}_fromTexture(e,t){e.mapping===Lr||e.mapping===ss?this._setSize(e.image.length===0?Om:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Eh(e,!1,!1),i=Math.log2(e)-uy;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Eh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gy(),this._integrationMaterial=xy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/r0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-dy)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(i0*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vy());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function gy(){return za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i0}u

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
	`)}function xy(){return za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:r0}},`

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
	`)}function vy(){return za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fy}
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
	`)}function _y(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,m=!1){return h==null?null:m?a(h):s(h)}function s(h){if(h&&h.isTexture){let m=h.mapping;if(m===Uo||m===Fo)if(e.has(h)){let v=e.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let w=new Xo(v.height);return w.fromEquirectangularTexture(n,h),e.set(h,w),h.addEventListener("dispose",c),o(w.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,v=m===Uo||m===Fo,w=m===Lr||m===ss;if(v||w){let x=t.get(h),p=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Rh(n)),x=v?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{let S=h.image;return v&&S&&S.height>0||w&&S&&l(S)?(i===null&&(i=new Rh(n)),x=v?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",f),x.texture):null}}}return h}function o(h,m){return m===Uo?h.mapping=Lr:m===Fo&&(h.mapping=ss),h}function l(h){let m=0,v=6;for(let w=0;w<v;w++)h[w]!==void 0&&m++;return m===v}function c(h){let m=h.target;m.removeEventListener("dispose",c);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function f(h){let m=h.target;m.removeEventListener("dispose",f);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function yy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&nr("WebGLRenderer: "+i+" extension not supported."),r}}}function by(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let x in v.attributes)e.remove(v.attributes[x]);v.removeEventListener("dispose",o),delete r[v.id],a.unregister(v);let w=s.get(v);w&&(e.remove(w),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,w){return r[w.id]!==void 0||(w.addEventListener("dispose",o),r[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function f(v){let w=v.attributes;for(let x in w)e.update(w[x],n.ARRAY_BUFFER)}function u(v){let w=v.index,x=v.attributes.position,p=0;if(x===void 0)return;let S=w!==null?w.count:x.count-1,P=x.count>=65535?Mo:So,E=new P(Math.ceil(S/3)*6,1),I=E.array;if(w!==null){let g=w.array;p=w.version;for(let M=0,B=0;M<S;M+=3){let D=g[M+0],O=g[M+1],Z=g[M+2];I[B++]=D,I[B++]=O,I[B++]=O,I[B++]=Z,I[B++]=Z,I[B++]=D}}else{p=x.version;for(let g=0,M=0;g<S;g+=3){let B=g+0,D=g+1,O=g+2;I[M++]=B,I[M++]=D,I[M++]=D,I[M++]=O,I[M++]=O,I[M++]=B}}E.version=p;let T=s.get(v);T&&e.remove(T),s.set(v,E)}function h(v){let w=s.get(v);if(w){let x=v.index;x!==null&&w.version<x.version&&u(v)}else u(v);return s.get(v)}function m(){for(let v in r){let w=r[v].deref();w!==void 0&&l(w)}}return{get:c,update:f,getWireframeAttribute:h,dispose:m}}function wy(n,e,t){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,h){n.drawElements(i,h,s,u*a),t.update(h,i,1)}function c(u,h,m){m!==0&&(n.drawElementsInstanced(i,h,s,u*a,m),t.update(h,i,m))}function f(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,u,0,m);let w=0;for(let x=0;x<m;x++)w+=h[x];t.update(w,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Sy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function My(n,e,t){let i=new WeakMap,r=new qt;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==u){let B=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],P=0;m===!0&&(P=1),v===!0&&(P=2),w===!0&&(P=3);let E=o.attributes.position.count*P,I=1;E>e.maxTextureSize&&(I=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let T=new Float32Array(E*I*4*u),g=new yo(T,E,I,u);g.type=Ei,g.needsUpdate=!0;let M=P*4;for(let D=0;D<u;D++){let O=x[D],Z=p[D],z=S[D],q=E*I*4*D;for(let $=0;$<O.count;$++){let te=$*M;m===!0&&(r.fromBufferAttribute(O,$),T[q+te+0]=r.x,T[q+te+1]=r.y,T[q+te+2]=r.z,T[q+te+3]=0),v===!0&&(r.fromBufferAttribute(Z,$),T[q+te+4]=r.x,T[q+te+5]=r.y,T[q+te+6]=r.z,T[q+te+7]=0),w===!0&&(r.fromBufferAttribute(z,$),T[q+te+8]=r.x,T[q+te+9]=r.y,T[q+te+10]=r.z,T[q+te+11]=z.itemSize===4?r.w:1)}}h={count:u,texture:g,size:new pt(E,I)},i.set(o,h),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let w=0;w<c.length;w++)m+=c[w];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Ty(n,e,t,i,r){let s=new WeakMap;function a(c){let f=r.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==f&&(e.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==f&&(m.update(),s.set(m,f))}return h}function o(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var Ay={[Sf]:"LINEAR_TONE_MAPPING",[Mf]:"REINHARD_TONE_MAPPING",[Tf]:"CINEON_TONE_MAPPING",[Af]:"ACES_FILMIC_TONE_MAPPING",[Rf]:"AGX_TONE_MAPPING",[Cf]:"NEUTRAL_TONE_MAPPING",[Ef]:"CUSTOM_TONE_MAPPING"};function Ey(n,e,t,i,r,s){let a=new fi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new ar;f.setAttribute("position",new Ai([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ai([0,2,0,0,2,0],2));let u=new Pr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new dt(f,u),m=new Oc(-1,1,1,-1,0,1),v=null,w=null,x=!1,p,S=null,P=[],E=!1,I=performance.now();this.setSize=function(T,g){a.setSize(T,g),o!==null&&o.setSize(T,g),l!==null&&l.setSize(T,g);for(let M=0;M<P.length;M++){let B=P[M];B.setSize&&B.setSize(T,g)}},this.setEffects=function(T){P=T,E=P.length>0&&P[0].isRenderPass===!0;let g=a.width,M=a.height;P.length>0&&o===null&&(o=new fi(g,M,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new fi(g,M,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&P.some(D=>D.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new Ir(g,M),s===!0&&(c.format=hr,c.type=Os)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let D=0;D<P.length;D++){let O=P[D];O.setSize&&O.setSize(g,M),B&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(T,g){if(x||T.toneMapping===lr&&P.length===0)return!1;if(S=g,g!==null){let M=g.width,B=g.height;(a.width!==M||a.height!==B)&&this.setSize(M,B)}return E===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=lr,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=p,x=!0;let g=performance.now(),M=(g-I)/1e3;I=g;let B=a,D=o;for(let O=0;O<P.length;O++){let Z=P[O];Z.enabled!==!1&&(Z.render(T,D,B,M),Z.needsSwap!==!1&&(B=D,D=D===o?l:o))}if(v!==T.outputColorSpace||w!==T.toneMapping){v=T.outputColorSpace,w=T.toneMapping,u.defines={},ft.getTransfer(v)===Lt&&(u.defines.SRGB_TRANSFER="");let O=Ay[w];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=B.texture,T.setRenderTarget(S),T.render(h,m),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}var s0=new Cn,a0=new Ir(1,1),o0=new Eo(1),l0=new yo,c0=new Sc,h0=new Ao,km=[],Bm=[],zm=new Float32Array(16),Vm=new Float32Array(9),Gm=new Float32Array(4);function Va(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=km[r];if(s===void 0&&(s=new Float32Array(r),km[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function gn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ih(n,e){let t=Bm[e];t===void 0&&(t=new Int32Array(e),Bm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ry(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function Iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function Py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function Ly(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;Gm.set(i),n.uniformMatrix2fv(this.addr,!1,Gm),xn(t,i)}}function Dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;Vm.set(i),n.uniformMatrix3fv(this.addr,!1,Vm),xn(t,i)}}function Ny(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;zm.set(i),n.uniformMatrix4fv(this.addr,!1,zm),xn(t,i)}}function Uy(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function By(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function Ph(n){return n.version===0&&(n.compareFunction=Gf,n.needsUpdate=!0),n}function Hy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Ph(a0):s=s0,t.setTexture2D(e||s,r)}function Wy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||c0,r)}function qy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Ph(o0):s=h0,t.setTextureCube(e||s,r)}function Xy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||l0,r)}function Yy(n){switch(n){case 5126:return Ry;case 35664:return Cy;case 35665:return Iy;case 35666:return Py;case 35674:return Ly;case 35675:return Dy;case 35676:return Ny;case 5124:case 35670:return Uy;case 35667:case 35671:return Fy;case 35668:case 35672:return Oy;case 35669:case 35673:return ky;case 5125:return By;case 36294:return zy;case 36295:return Vy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Xy}}function Zy(n,e){n.uniform1fv(this.addr,e)}function Jy(n,e){let t=Va(e,this.size,2);n.uniform2fv(this.addr,t)}function $y(n,e){let t=Va(e,this.size,3);n.uniform3fv(this.addr,t)}function Ky(n,e){let t=Va(e,this.size,4);n.uniform4fv(this.addr,t)}function Qy(n,e){let t=Va(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jy(n,e){let t=Va(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function eb(n,e){let t=Va(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function tb(n,e){n.uniform1iv(this.addr,e)}function nb(n,e){n.uniform2iv(this.addr,e)}function ib(n,e){n.uniform3iv(this.addr,e)}function rb(n,e){n.uniform4iv(this.addr,e)}function sb(n,e){n.uniform1uiv(this.addr,e)}function ab(n,e){n.uniform2uiv(this.addr,e)}function ob(n,e){n.uniform3uiv(this.addr,e)}function lb(n,e){n.uniform4uiv(this.addr,e)}function cb(n,e,t){let i=this.cache,r=e.length,s=Ih(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ph(a0):a=s0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function hb(n,e,t){let i=this.cache,r=e.length,s=Ih(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||c0,s[a])}function ub(n,e,t){let i=this.cache,r=e.length,s=Ih(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ph(o0):a=h0;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function fb(n,e,t){let i=this.cache,r=e.length,s=Ih(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||l0,s[a])}function db(n){switch(n){case 5126:return Zy;case 35664:return Jy;case 35665:return $y;case 35666:return Ky;case 35674:return Qy;case 35675:return jy;case 35676:return eb;case 5124:case 35670:return tb;case 35667:case 35671:return nb;case 35668:case 35672:return ib;case 35669:case 35673:return rb;case 5125:return sb;case 36294:return ab;case 36295:return ob;case 36296:return lb;case 35678:case 36198:case 36298:case 36306:case 35682:return cb;case 35679:case 36299:case 36307:return hb;case 35680:case 36300:case 36308:case 36293:return ub;case 36289:case 36303:case 36311:case 36292:return fb}}var id=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Yy(t.type)}},rd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=db(t.type)}},sd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},ed=/(\w+)(\])?(\[|\.)?/g;function Hm(n,e){n.seq.push(e),n.map[e.id]=e}function pb(n,e,t){let i=n.name,r=i.length;for(ed.lastIndex=0;;){let s=ed.exec(i),a=ed.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Hm(t,c===void 0?new id(o,n,e):new rd(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new sd(o),Hm(t,u)),t=u}}}var Ba=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);pb(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Wm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var mb=37297,gb=0;function xb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var qm=new et;function vb(n){ft._getMatrix(qm,ft.workingColorSpace,n);let e=`mat3( ${qm.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case xo:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+xb(n.getShaderSource(e),o)}else return s}function _b(n,e){let t=vb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yb={[Sf]:"Linear",[Mf]:"Reinhard",[Tf]:"Cineon",[Af]:"ACESFilmic",[Rf]:"AgX",[Cf]:"Neutral",[Ef]:"Custom"};function bb(n,e){let t=yb[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Th=new V;function wb(){ft.getLuminanceCoefficients(Th);let n=Th.x.toFixed(4),e=Th.y.toFixed(4),t=Th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function Mb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Tb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function qo(n){return n!==""}function Ym(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ab=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(n){return n.replace(Ab,Eb)}function Eb(n,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ad(t)}var Rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jm(n){return n.replace(Rb,Cb)}function Cb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function $m(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Ib={[Do]:"SHADOWMAP_TYPE_PCF",[Fa]:"SHADOWMAP_TYPE_VSM"};function Pb(n){return Ib[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lb={[ss]:"ENVMAP_MODE_REFRACTION"};function Db(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Lb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nb={[wf]:"ENVMAP_BLENDING_MULTIPLY",[pm]:"ENVMAP_BLENDING_MIX",[mm]:"ENVMAP_BLENDING_ADD"};function Ub(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Nb[n.combine]||"ENVMAP_BLENDING_NONE"}function Fb(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Pb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Db(t),u=Ub(t),h=Sb(t),m=Mb(s),v=r.createProgram(),w,x,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(qo).join(`
`),w.length>0&&(w+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(qo).join(`
`),x.length>0&&(x+=`
`)):(w=[$m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),x=[$m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==lr?"#define TONE_MAPPING":"",t.toneMapping!==lr?ht.tonemapping_pars_fragment:"",t.toneMapping!==lr?bb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,_b("linearToOutputTexel",t.outputColorSpace),wb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),a=ad(a),a=Ym(a,t),a=Zm(a,t),o=ad(o),o=Ym(o,t),o=Zm(o,t),a=Jm(a),o=Jm(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,w=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,x=["#define varying in",t.glslVersion===os?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===os?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=p+w+a,P=p+x+o,E=Wm(r,r.VERTEX_SHADER,S),I=Wm(r,r.FRAGMENT_SHADER,P);r.attachShader(v,E),r.attachShader(v,I),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(D){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(v)||"",Z=r.getShaderInfoLog(E)||"",z=r.getShaderInfoLog(I)||"",q=O.trim(),$=Z.trim(),te=z.trim(),X=!0,ie=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,E,I);else{let J=Xm(r,E,"vertex"),re=Xm(r,I,"fragment");Ye("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+q+`
`+J+`
`+re)}else q!==""?je("WebGLProgram: Program Info Log:",q):($===""||te==="")&&(ie=!1);ie&&(D.diagnostics={runnable:X,programLog:q,vertexShader:{log:$,prefix:w},fragmentShader:{log:te,prefix:x}})}r.deleteShader(E),r.deleteShader(I),g=new Ba(r,v),M=Tb(r,v)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(v,mb)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=I,this}var Ob=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ld(e),t.set(e,i)),i}},ld=class{constructor(e){this.id=Ob++,this.code=e,this.usedTimes=0}};function kb(n){return n===as||n===Vo||n===Go}function Bb(n,e,t,i,r,s){let a=new Ia,o=new od,l=new Set,c=[],f=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,M,B,D,O,Z){let z=D.fog,q=O.geometry,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?D.environment:null,te=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,X=e.get(g.envMap||$,te),ie=h[g.type],J=i.precision;g.precision!==null&&(J=i.getMaxPrecision(g.precision),J!==g.precision&&je("WebGLProgram.getParameters:",g.precision,"not supported, using",J,"instead."));let re=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ee=re!==void 0?re.length:0,Le=0;q.morphAttributes.position!==void 0&&(Le=1),q.morphAttributes.normal!==void 0&&(Le=2),q.morphAttributes.color!==void 0&&(Le=3);let rt,ee,_e,Ne;if(ie){let Me=fr[ie];rt=Me.vertexShader,ee=Me.fragmentShader}else{rt=g.vertexShader,ee=g.fragmentShader;let Me=o.getVertexShaderStage(g),ct=o.getFragmentShaderStage(g);o.update(g,Me,ct),_e=Me.id,Ne=ct.id}let He=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),tt=O.isInstancedMesh===!0,tn=O.isBatchedMesh===!0,qe=!!g.map,wt=!!g.matcap,kt=!!X,mt=kt&&X.isPMREMTexture===!0,An=!!g.aoMap,nn=!!g.lightMap,yi=!!g.bumpMap&&g.wireframe===!1,Zt=!!g.normalMap,Ni=!!g.displacementMap,En=!!g.emissiveMap,li=!!g.metalnessMap,bi=!!g.roughnessMap,wi=g.anisotropy>0,F=g.clearcoat>0,Si=g.diffuseRoughness>0,Jt=g.dispersion>0,$t=g.retroreflectivity>0,pe=g.iridescence>0,pn=g.sheen>0,$e=g.transmission>0,nt=wi&&!!g.anisotropyMap,A=F&&!!g.clearcoatMap,y=F&&!!g.clearcoatNormalMap,G=F&&!!g.clearcoatRoughnessMap,se=Si&&!!g.diffuseRoughnessMap,ne=pe&&!!g.iridescenceMap,fe=pe&&!!g.iridescenceThicknessMap,me=pn&&!!g.sheenColorMap,Q=pn&&!!g.sheenRoughnessMap,j=!!g.specularMap,de=!!g.specularColorMap,Ue=!!g.specularIntensityMap,L=$e&&!!g.transmissionMap,K=$e&&!!g.thicknessMap,ae=!!g.gradientMap,ce=!!g.alphaMap,ye=g.alphaTest>0,Se=!!g.alphaHash,Ke=!!g.extensions,oe=lr;g.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(oe=n.toneMapping);let ot=mt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ve={shaderID:ie,shaderType:g.type,shaderName:g.name,vertexShader:rt,fragmentShader:ee,defines:g.defines,customVertexShaderID:_e,customFragmentShaderID:Ne,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:J,batching:tn,batchingColor:tn&&O._colorsTexture!==null,instancing:tt,instancingColor:tt&&O.instanceColor!==null,instancingMorph:tt&&O.morphTexture!==null,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:qe,matcap:wt,envMap:kt,envMapMode:kt&&X.mapping,envMapPMREM:mt,envMapMaxLod:mt?ot.length-1:null,envMapSize:mt?ot[0].width:null,aoMap:An,lightMap:nn,bumpMap:yi,normalMap:Zt,displacementMap:Ni,emissiveMap:En,normalMapObjectSpace:Zt&&g.normalMapType===vm,normalMapTangentSpace:Zt&&g.normalMapType===Bf,packedNormalMap:Zt&&g.normalMapType===Bf&&kb(g.normalMap.format),metalnessMap:li,roughnessMap:bi,anisotropy:wi,anisotropyMap:nt,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Si,diffuseRoughnessMap:se,dispersion:Jt,retroreflection:$t,iridescence:pe,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:pn,sheenColorMap:me,sheenRoughnessMap:Q,specularMap:j,specularColorMap:de,specularIntensityMap:Ue,transmission:$e,transmissionMap:L,thicknessMap:K,gradientMap:ae,opaque:g.transparent===!1&&g.blending===Oa&&g.alphaToCoverage===!1,alphaMap:ce,alphaTest:ye,alphaHash:Se,combine:g.combine,mapUv:qe&&m(g.map.channel),aoMapUv:An&&m(g.aoMap.channel),lightMapUv:nn&&m(g.lightMap.channel),bumpMapUv:yi&&m(g.bumpMap.channel),normalMapUv:Zt&&m(g.normalMap.channel),displacementMapUv:Ni&&m(g.displacementMap.channel),emissiveMapUv:En&&m(g.emissiveMap.channel),metalnessMapUv:li&&m(g.metalnessMap.channel),roughnessMapUv:bi&&m(g.roughnessMap.channel),anisotropyMapUv:nt&&m(g.anisotropyMap.channel),clearcoatMapUv:A&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:me&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(g.sheenRoughnessMap.channel),specularMapUv:j&&m(g.specularMap.channel),specularColorMapUv:de&&m(g.specularColorMap.channel),specularIntensityMapUv:Ue&&m(g.specularIntensityMap.channel),transmissionMapUv:L&&m(g.transmissionMap.channel),thicknessMapUv:K&&m(g.thicknessMap.channel),alphaMapUv:ce&&m(g.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Zt||wi),vertexNormals:!!q.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!q.attributes.uv&&(qe||ce),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||q.attributes.normal===void 0&&Zt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Le,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:qe&&g.map.isVideoTexture===!0&&ft.getTransfer(g.map.colorSpace)===Lt,decodeVideoTextureEmissive:En&&g.emissiveMap.isVideoTexture===!0&&ft.getTransfer(g.emissiveMap.colorSpace)===Lt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Zn,flipSided:g.side===Yn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ke&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&g.extensions.multiDraw===!0||tn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function w(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let B in g.defines)M.push(B),M.push(g.defines[B]);return g.isRawShaderMaterial===!1&&(x(M,g),p(M,g)),M.push(g.customProgramCacheKey),M.join()}function x(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){let M=h[g.type],B;if(M){let D=fr[M];B=Pm.clone(D.uniforms)}else B=g.uniforms;return B}function P(g,M){let B=f.get(M);return B!==void 0?++B.usedTimes:(B=new Fb(n,M,g,r),c.push(B),f.set(M,B)),B}function E(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function I(g){o.remove(g)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:w,getUniforms:S,acquireProgram:P,releaseProgram:E,releaseShaderCache:I,programs:c,dispose:T}}function zb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Vb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Km(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qm(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,v,w,x,p){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:m,material:v,materialVariant:a(h),groupOrder:w,renderOrder:h.renderOrder,z:x,group:p},n[e]=S):(S.id=h.id,S.object=h,S.geometry=m,S.material=v,S.materialVariant=a(h),S.groupOrder=w,S.renderOrder=h.renderOrder,S.z=x,S.group=p),e++,S}function l(h,m,v,w,x,p,S){S.reversedDepth===!0&&(x=-x);let P=o(h,m,v,w,x,p);v.transmission>0?i.push(P):v.transparent===!0?r.push(P):t.push(P)}function c(h,m,v,w,x,p){let S=o(h,m,v,w,x,p);v.transmission>0?i.unshift(S):v.transparent===!0?r.unshift(S):t.unshift(S)}function f(h,m){t.length>1&&t.sort(h||Vb),i.length>1&&i.sort(m||Km),r.length>1&&r.sort(m||Km)}function u(){for(let h=e,m=n.length;h<m;h++){let v=n[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:f}}function Gb(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Qm,n.set(i,[a])):r>=s.length?(a=new Qm,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Hb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new bt};break;case"SpotLight":t={position:new V,direction:new V,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function Wb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qb=0;function Xb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Yb(n){let e=new Hb,t=Wb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new Ut,a=new Ut;function o(c){let f=0,u=0,h=0,m=0,v=0,w=0,x=0,p=0,S=0,P=0,E=0,I=0,T=0,g=0,M=0,B=0;c.sort(Xb);for(let O=0,Z=c.length;O<Z;O++){let z=c[O],q=z.color,$=z.intensity,te=z.distance,X=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===as?X=z.shadow.map.texture:X=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=q.r*$,u+=q.g*$,h+=q.b*$;else if(z.isSunLight){let ie=e.get(z);if(ie.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,re=t.get(z);re.shadowIntensity=J.intensity,re.shadowBias=J.bias,re.shadowNormalBias=J.normalBias,re.shadowRadius=J.radius,re.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[v]=re,i.sunShadowMap[v]=X;let Ee=J.getViewportCount();for(let Le=0;Le<Ee;Le++)i.sunShadowMatrix[w+Le]=J.getMatrix(Le),i.sunShadowCascade[w+Le]=J._cascadeData[Le];w+=Ee,v++}i.sun[m]=ie,m++}else if(z.isDirectionalLight){let ie=e.get(z);if(ie.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,re=t.get(z);re.shadowIntensity=J.intensity,re.shadowBias=J.bias,re.shadowNormalBias=J.normalBias,re.shadowRadius=J.radius,re.shadowMapSize=J.mapSize,i.directionalShadow[x]=re,i.directionalShadowMap[x]=X,i.directionalShadowMatrix[x]=z.shadow.matrix,I++}i.directional[x]=ie,x++}else if(z.isSpotLight){let ie=e.get(z);ie.position.setFromMatrixPosition(z.matrixWorld),ie.color.copy(q).multiplyScalar($),ie.distance=te,ie.coneCos=Math.cos(z.angle),ie.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ie.decay=z.decay,i.spot[S]=ie;let J=z.shadow;if(z.map&&(i.spotLightMap[M]=z.map,M++,J.updateMatrices(z),z.castShadow&&B++),i.spotLightMatrix[S]=J.matrix,z.castShadow){let re=t.get(z);re.shadowIntensity=J.intensity,re.shadowBias=J.bias,re.shadowNormalBias=J.normalBias,re.shadowRadius=J.radius,re.shadowMapSize=J.mapSize,i.spotShadow[S]=re,i.spotShadowMap[S]=X,g++}S++}else if(z.isRectAreaLight){let ie=e.get(z);ie.color.copy(q).multiplyScalar($),ie.halfWidth.set(z.width*.5,0,0),ie.halfHeight.set(0,z.height*.5,0),i.rectArea[P]=ie,P++}else if(z.isPointLight){let ie=e.get(z);if(ie.color.copy(z.color).multiplyScalar(z.intensity),ie.distance=z.distance,ie.decay=z.decay,z.castShadow){let J=z.shadow,re=t.get(z);re.shadowIntensity=J.intensity,re.shadowBias=J.bias,re.shadowNormalBias=J.normalBias,re.shadowRadius=J.radius,re.shadowMapSize=J.mapSize,re.shadowCameraNear=J.camera.near,re.shadowCameraFar=J.camera.far,i.pointShadow[p]=re,i.pointShadowMap[p]=X,i.pointShadowMatrix[p]=z.shadow.matrix,T++}i.point[p]=ie,p++}else if(z.isHemisphereLight){let ie=e.get(z);ie.skyColor.copy(z.color).multiplyScalar($),ie.groundColor.copy(z.groundColor).multiplyScalar($),i.hemi[E]=ie,E++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;let D=i.hash;(D.sunLength!==m||D.directionalLength!==x||D.pointLength!==p||D.spotLength!==S||D.rectAreaLength!==P||D.hemiLength!==E||D.numSunShadows!==v||D.numDirectionalShadows!==I||D.numPointShadows!==T||D.numSpotShadows!==g||D.numSpotMaps!==M)&&(i.sun.length=m,i.directional.length=x,i.spot.length=S,i.rectArea.length=P,i.point.length=p,i.hemi.length=E,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-B,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=B,D.sunLength=m,D.directionalLength=x,D.pointLength=p,D.spotLength=S,D.rectAreaLength=P,D.hemiLength=E,D.numSunShadows=v,D.numDirectionalShadows=I,D.numPointShadows=T,D.numSpotShadows=g,D.numSpotMaps=M,i.version=qb++)}function l(c,f){let u=0,h=0,m=0,v=0,w=0,x=0,p=f.matrixWorldInverse;for(let S=0,P=c.length;S<P;S++){let E=c[S];if(E.isSunLight){let I=i.sun[u];I.direction.setFromMatrixPosition(E.matrixWorld),I.direction.transformDirection(p),u++}else if(E.isDirectionalLight){let I=i.directional[h];I.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),h++}else if(E.isSpotLight){let I=i.spot[v];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),v++}else if(E.isRectAreaLight){let I=i.rectArea[w];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(p),a.identity(),s.copy(E.matrixWorld),s.premultiply(p),a.extractRotation(s),I.halfWidth.set(E.width*.5,0,0),I.halfHeight.set(0,E.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),w++}else if(E.isPointLight){let I=i.point[m];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(p),m++}else if(E.isHemisphereLight){let I=i.hemi[x];I.direction.setFromMatrixPosition(E.matrixWorld),I.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:i}}function jm(n){let e=new Yb(n),t=[],i=[],r=[];function s(u){f.camera=u,t.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),r.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zb(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new jm(n),e.set(r,[o])):s>=a.length?(o=new jm(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$b=`uniform sampler2D shadow_pass;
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
}`,Kb=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Qb=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],e0=new Ut,Wo=new V,td=new V;function jb(n,e,t){let i=new Ns,r=new pt,s=new pt,a=new qt,o=new Tc,l=new Ac,c={},f=t.maxTextureSize,u={[rs]:Yn,[Yn]:rs,[Zn]:Zn},h=new or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Jb,fragmentShader:$b}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let v=new ar;v.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new dt(v,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Do;let p=this.type;this.render=function(T,g,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;this.type===Jp&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Do);let B=n.getRenderTarget(),D=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(Us),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let z=p!==this.type;z&&g.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach($=>$.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,$=T.length;q<$;q++){let te=T[q],X=te.shadow;if(X===void 0){je("WebGLShadowMap:",te,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let ie=X.getFrameExtents();r.multiply(ie),s.copy(X.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ie.x),r.x=s.x*ie.x,X.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ie.y),r.y=s.y*ie.y,X.mapSize.y=s.y));let J=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Fa){if(te.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new fi(r.x,r.y,{format:as,type:Hi,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),X.map.texture.name=te.name+".shadowMap",X.map.depthTexture=new Ir(r.x,r.y,Ei),X.map.depthTexture.name=te.name+".shadowMapDepth",X.map.depthTexture.format=ir,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=jt,X.map.depthTexture.magFilter=jt}else te.isPointLight?(X.map=new Xo(r.x),X.map.depthTexture=new Eo(r.x,Gi)):(X.map=new fi(r.x,r.y),X.map.depthTexture=new Ir(r.x,r.y,Gi)),X.map.depthTexture.name=te.name+".shadowMap",X.map.depthTexture.format=ir,this.type===Do?(X.map.depthTexture.compareFunction=J?Vf:zf,X.map.depthTexture.minFilter=Rn,X.map.depthTexture.magFilter=Rn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=jt,X.map.depthTexture.magFilter=jt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==r.x||X.map.height!==r.y)&&X.map.setSize(r.x,r.y);let re=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();te.isPointLight!==!0&&X.updateMatrices(te,M);let Ee=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:M.layers;for(let Le=0;Le<re;Le++){let rt=X.getCamera(Le);if(te.isPointLight){let ee=X.camera,_e=X.matrix,Ne=te.distance||ee.far;Ne!==ee.far&&(ee.far=Ne,ee.updateProjectionMatrix()),Wo.setFromMatrixPosition(te.matrixWorld),ee.position.copy(Wo),td.copy(ee.position),td.add(Kb[Le]),ee.up.copy(Qb[Le]),ee.lookAt(td),ee.updateMatrixWorld(),_e.makeTranslation(-Wo.x,-Wo.y,-Wo.z),e0.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),X._frustum.setFromProjectionMatrix(e0,ee.coordinateSystem,ee.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Le),n.clear();else{Le===0&&(n.setRenderTarget(X.map),n.clear());let ee=X.getViewport(Le);a.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),Z.viewport(a)}i=X.getFrustum(Le),E(g,M,rt,te,Ee,this.type)}X.isPointLightShadow!==!0&&this.type===Fa&&S(X,M),X.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(B,D,O)};function S(T,g){let M=e.update(w);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new fi(r.x,r.y,{format:as,type:Hi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(g,null,M,h,w,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(g,null,M,m,w,null)}function P(T,g,M,B){let D=null,O=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)D=O;else if(D=M.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let Z=D.uuid,z=g.uuid,q=c[Z];q===void 0&&(q={},c[Z]=q);let $=q[z];$===void 0&&($=D.clone(),q[z]=$,g.addEventListener("dispose",I)),D=$}if(D.visible=g.visible,D.wireframe=g.wireframe,B===Fa?D.side=g.shadowSide!==null?g.shadowSide:g.side:D.side=g.shadowSide!==null?g.shadowSide:u[g.side],D.alphaMap=g.alphaMap,D.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,D.map=g.map,D.clipShadows=g.clipShadows,D.clippingPlanes=g.clippingPlanes,D.clipIntersection=g.clipIntersection,D.displacementMap=g.displacementMap,D.displacementScale=g.displacementScale,D.displacementBias=g.displacementBias,D.wireframeLinewidth=g.wireframeLinewidth,D.linewidth=g.linewidth,M.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let Z=n.properties.get(D);Z.light=M}return D}function E(T,g,M,B,D,O){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===Fa)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let q=e.update(T),$=T.material;if(Array.isArray($)){let te=q.groups;for(let X=0,ie=te.length;X<ie;X++){let J=te[X],re=$[J.materialIndex];if(re&&re.visible){let Ee=P(T,re,B,O);T.onBeforeShadow(n,T,g,M,q,Ee,J),n.renderBufferDirect(M,null,q,Ee,T,J),T.onAfterShadow(n,T,g,M,q,Ee,J)}}}else if($.visible){let te=P(T,$,B,O);T.onBeforeShadow(n,T,g,M,q,te,null),n.renderBufferDirect(M,null,q,te,T,null),T.onAfterShadow(n,T,g,M,q,te,null)}}let z=T.children;for(let q=0,$=z.length;q<$;q++)E(z[q],g,M,B,D,O)}function I(T){T.target.removeEventListener("dispose",I);for(let M in c){let B=c[M],D=T.target.uuid;D in B&&(B[D].dispose(),delete B[D])}}}function ew(n,e){function t(){let L=!1,K=new qt,ae=null,ce=new qt(0,0,0,0);return{setMask:function(ye){ae!==ye&&!L&&(n.colorMask(ye,ye,ye,ye),ae=ye)},setLocked:function(ye){L=ye},setClear:function(ye,Se,Ke,oe,ot){ot===!0&&(ye*=oe,Se*=oe,Ke*=oe),K.set(ye,Se,Ke,oe),ce.equals(K)===!1&&(n.clearColor(ye,Se,Ke,oe),ce.copy(K))},reset:function(){L=!1,ae=null,ce.set(-1,0,0,0)}}}function i(){let L=!1,K=!1,ae=null,ce=null,ye=null;return{setReversed:function(Se){if(K!==Se){let Ke=e.get("EXT_clip_control");Se?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),K=Se;let oe=ye;ye=null,this.setClear(oe)}},getReversed:function(){return K},setTest:function(Se){Se?we(n.DEPTH_TEST):tt(n.DEPTH_TEST)},setMask:function(Se){ae!==Se&&!L&&(n.depthMask(Se),ae=Se)},setFunc:function(Se){if(K&&(Se=Cm[Se]),ce!==Se){switch(Se){case uc:n.depthFunc(n.NEVER);break;case fc:n.depthFunc(n.ALWAYS);break;case dc:n.depthFunc(n.LESS);break;case Aa:n.depthFunc(n.LEQUAL);break;case pc:n.depthFunc(n.EQUAL);break;case mc:n.depthFunc(n.GEQUAL);break;case gc:n.depthFunc(n.GREATER);break;case xc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=Se}},setLocked:function(Se){L=Se},setClear:function(Se){ye!==Se&&(ye=Se,K&&(Se=1-Se),n.clearDepth(Se))},reset:function(){L=!1,ae=null,ce=null,ye=null,K=!1}}}function r(){let L=!1,K=null,ae=null,ce=null,ye=null,Se=null,Ke=null,oe=null,ot=null;return{setTest:function(Ve){L||(Ve?we(n.STENCIL_TEST):tt(n.STENCIL_TEST))},setMask:function(Ve){K!==Ve&&!L&&(n.stencilMask(Ve),K=Ve)},setFunc:function(Ve,Me,ct){(ae!==Ve||ce!==Me||ye!==ct)&&(n.stencilFunc(Ve,Me,ct),ae=Ve,ce=Me,ye=ct)},setOp:function(Ve,Me,ct){(Se!==Ve||Ke!==Me||oe!==ct)&&(n.stencilOp(Ve,Me,ct),Se=Ve,Ke=Me,oe=ct)},setLocked:function(Ve){L=Ve},setClear:function(Ve){ot!==Ve&&(n.clearStencil(Ve),ot=Ve)},reset:function(){L=!1,K=null,ae=null,ce=null,ye=null,Se=null,Ke=null,oe=null,ot=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,f={},u={},h={},m=new WeakMap,v=[],w=null,x=!1,p=null,S=null,P=null,E=null,I=null,T=null,g=null,M=new bt(0,0,0),B=0,D=!1,O=null,Z=null,z=null,q=null,$=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ie=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=ie>=1):J.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=ie>=2);let re=null,Ee={},Le=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),ee=new qt().fromArray(Le),_e=new qt().fromArray(rt);function Ne(L,K,ae,ce){let ye=new Uint8Array(4),Se=n.createTexture();n.bindTexture(L,Se),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<ae;Ke++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(K+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return Se}let He={};He[n.TEXTURE_2D]=Ne(n.TEXTURE_2D,n.TEXTURE_2D,1),He[n.TEXTURE_CUBE_MAP]=Ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[n.TEXTURE_2D_ARRAY]=Ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),He[n.TEXTURE_3D]=Ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(n.DEPTH_TEST),a.setFunc(Aa),Zt(!1),Ni(xf),we(n.CULL_FACE),nn(Us);function we(L){f[L]!==!0&&(n.enable(L),f[L]=!0)}function tt(L){f[L]!==!1&&(n.disable(L),f[L]=!1)}function tn(L,K){return L===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===K&&h[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),h[n.DRAW_FRAMEBUFFER]=K,h[n.READ_FRAMEBUFFER]=K,!0):h[L]===K?!1:(n.bindFramebuffer(L,K),h[L]=K,!0)}function qe(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),h[L]||null}function wt(L,K){let ae=v,ce=!1;if(L){ae=m.get(K),ae===void 0&&(ae=[],m.set(K,ae));let ye=L.textures;if(ae.length!==ye.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Ke=ye.length;Se<Ke;Se++)ae[Se]=n.COLOR_ATTACHMENT0+Se;ae.length=ye.length,ce=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,ce=!0);ce&&n.drawBuffers(ae)}function kt(L){return w!==L?(n.useProgram(L),w=L,!0):!1}let mt={[Fs]:n.FUNC_ADD,[Kp]:n.FUNC_SUBTRACT,[Qp]:n.FUNC_REVERSE_SUBTRACT};mt[jp]=n.MIN,mt[em]=n.MAX;let An={[tm]:n.ZERO,[nm]:n.ONE,[im]:n.SRC_COLOR,[yf]:n.SRC_ALPHA,[cm]:n.SRC_ALPHA_SATURATE,[om]:n.DST_COLOR,[sm]:n.DST_ALPHA,[rm]:n.ONE_MINUS_SRC_COLOR,[bf]:n.ONE_MINUS_SRC_ALPHA,[lm]:n.ONE_MINUS_DST_COLOR,[am]:n.ONE_MINUS_DST_ALPHA,[hm]:n.CONSTANT_COLOR,[um]:n.ONE_MINUS_CONSTANT_COLOR,[fm]:n.CONSTANT_ALPHA,[dm]:n.ONE_MINUS_CONSTANT_ALPHA};function nn(L,K,ae,ce,ye,Se,Ke,oe,ot,Ve){if(L===Us){x===!0&&(tt(n.BLEND),x=!1);return}if(x===!1&&(we(n.BLEND),x=!0),L!==$p){if(L!==p||Ve!==D){if((S!==Fs||I!==Fs)&&(n.blendEquation(n.FUNC_ADD),S=Fs,I=Fs),Ve)switch(L){case Oa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case No:n.blendFunc(n.ONE,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _f:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ye("WebGLState: Invalid blending: ",L);break}else switch(L){case Oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case No:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vf:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _f:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",L);break}P=null,E=null,T=null,g=null,M.set(0,0,0),B=0,p=L,D=Ve}return}ye=ye||K,Se=Se||ae,Ke=Ke||ce,(K!==S||ye!==I)&&(n.blendEquationSeparate(mt[K],mt[ye]),S=K,I=ye),(ae!==P||ce!==E||Se!==T||Ke!==g)&&(n.blendFuncSeparate(An[ae],An[ce],An[Se],An[Ke]),P=ae,E=ce,T=Se,g=Ke),(oe.equals(M)===!1||ot!==B)&&(n.blendColor(oe.r,oe.g,oe.b,ot),M.copy(oe),B=ot),p=L,D=!1}function yi(L,K){L.side===Zn?tt(n.CULL_FACE):we(n.CULL_FACE);let ae=L.side===Yn;K&&(ae=!ae),Zt(ae),L.blending===Oa&&L.transparent===!1?nn(Us):nn(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let ce=L.stencilWrite;o.setTest(ce),ce&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),li(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(L){O!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),O=L)}function Ni(L){L!==Yp?(we(n.CULL_FACE),L!==Z&&(L===xf?n.cullFace(n.BACK):L===Zp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):tt(n.CULL_FACE),Z=L}function En(L){L!==z&&(X&&n.lineWidth(L),z=L)}function li(L,K,ae){L?(we(n.POLYGON_OFFSET_FILL),(q!==K||$!==ae)&&(q=K,$=ae,a.getReversed()&&(K=-K,ae=-ae),n.polygonOffset(K,ae))):tt(n.POLYGON_OFFSET_FILL)}function bi(L){L?we(n.SCISSOR_TEST):tt(n.SCISSOR_TEST)}function wi(L){L===void 0&&(L=n.TEXTURE0+te-1),re!==L&&(n.activeTexture(L),re=L)}function F(L,K,ae){ae===void 0&&(re===null?ae=n.TEXTURE0+te-1:ae=re);let ce=Ee[ae];ce===void 0&&(ce={type:void 0,texture:void 0},Ee[ae]=ce),(ce.type!==L||ce.texture!==K)&&(re!==ae&&(n.activeTexture(ae),re=ae),n.bindTexture(L,K||He[L]),ce.type=L,ce.texture=K)}function Si(){let L=Ee[re];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Jt(){try{n.compressedTexImage2D(...arguments)}catch(L){Ye("WebGLState:",L)}}function $t(){try{n.compressedTexImage3D(...arguments)}catch(L){Ye("WebGLState:",L)}}function pe(){try{n.texSubImage2D(...arguments)}catch(L){Ye("WebGLState:",L)}}function pn(){try{n.texSubImage3D(...arguments)}catch(L){Ye("WebGLState:",L)}}function $e(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Ye("WebGLState:",L)}}function nt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Ye("WebGLState:",L)}}function A(){try{n.texStorage2D(...arguments)}catch(L){Ye("WebGLState:",L)}}function y(){try{n.texStorage3D(...arguments)}catch(L){Ye("WebGLState:",L)}}function G(){try{n.texImage2D(...arguments)}catch(L){Ye("WebGLState:",L)}}function se(){try{n.texImage3D(...arguments)}catch(L){Ye("WebGLState:",L)}}function ne(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function fe(L,K){u[L]!==K&&(n.pixelStorei(L,K),u[L]=K)}function me(L){ee.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),ee.copy(L))}function Q(L){_e.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),_e.copy(L))}function j(L,K){let ae=c.get(K);ae===void 0&&(ae=new WeakMap,c.set(K,ae));let ce=ae.get(L);ce===void 0&&(ce=n.getUniformBlockIndex(K,L.name),n.uniformBlockBinding(K,ce,ce),ae.set(L,ce))}function de(L,K,ae){let ye=c.get(K).get(L);l[ye]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,ae),l[ye]=ae)}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},re=null,Ee={},h={},l={},m=new WeakMap,v=[],w=null,x=!1,p=null,S=null,P=null,E=null,I=null,T=null,g=null,M=new bt(0,0,0),B=0,D=!1,O=null,Z=null,z=null,q=null,$=null,ee.set(0,0,n.canvas.width,n.canvas.height),_e.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:we,disable:tt,bindFramebuffer:tn,getBoundFramebuffer:qe,drawBuffers:wt,useProgram:kt,setBlending:nn,setMaterial:yi,setFlipSided:Zt,setCullFace:Ni,setLineWidth:En,setPolygonOffset:li,setScissorTest:bi,activeTexture:wi,bindTexture:F,unbindTexture:Si,compressedTexImage2D:Jt,compressedTexImage3D:$t,texImage2D:G,texImage3D:se,pixelStorei:fe,getParameter:ne,updateUBOMapping:j,uniformBlockBinding:de,texStorage2D:A,texStorage3D:y,texSubImage2D:pe,texSubImage3D:pn,compressedTexSubImage2D:$e,compressedTexSubImage3D:nt,scissor:me,viewport:Q,reset:Ue}}function tw(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,f=new WeakMap,u=new Set,h,m=new WeakMap,v=new Set,w=new FinalizationRegistry(A=>v.delete(A)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,y){return x?new OffscreenCanvas(A,y):_o("canvas")}function S(A,y,G){let se=1,ne=nt(A);if((ne.width>G||ne.height>G)&&(se=G/Math.max(ne.width,ne.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let fe=Math.floor(se*ne.width),me=Math.floor(se*ne.height);h===void 0&&(h=p(fe,me));let Q=y?p(fe,me):h;return Q.width=fe,Q.height=me,Q.getContext("2d").drawImage(A,0,0,fe,me),je("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+me+")."),Q}else return"data"in A&&je("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function P(A){return A.type===Ei&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function E(A){n.generateMipmap(A)}function I(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,y,G,se,ne,fe=!1){if(A!==null){if(n[A]!==void 0)return n[A];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let me;se&&(me=e.get("EXT_texture_norm16"),me||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=y;if(y===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8),G===n.UNSIGNED_SHORT&&me&&(Q=me.R16_EXT),G===n.SHORT&&me&&(Q=me.R16_SNORM_EXT)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),y===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8),G===n.UNSIGNED_SHORT&&me&&(Q=me.RG16_EXT),G===n.SHORT&&me&&(Q=me.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),y===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),y===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),y===n.RGB&&(G===n.UNSIGNED_SHORT&&me&&(Q=me.RGB16_EXT),G===n.SHORT&&me&&(Q=me.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),y===n.RGBA){let j=fe?xo:ft.getTransfer(ne);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=j===Lt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&me&&(Q=me.RGBA16_EXT),G===n.SHORT&&me&&(Q=me.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function g(A,y){let G;return A?y===null||y===Gi||y===Os?G=n.DEPTH24_STENCIL8:y===Ei?G=n.DEPTH32F_STENCIL8:y===ka&&(G=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Gi||y===Os?G=n.DEPTH_COMPONENT24:y===Ei?G=n.DEPTH_COMPONENT32F:y===ka&&(G=n.DEPTH_COMPONENT16),G}function M(A,y){return P(A)===!0||A.isFramebufferTexture&&A.minFilter!==jt&&A.minFilter!==Rn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function B(A){let y=new WeakRef(A);i.get(A).__ref=y,v.add(y),w.register(A,y,y)}function D(A){let y=i.get(A).__ref;y!==void 0&&(v.delete(y),w.unregister(y))}function O(A){z(A.target)}function Z(A){q(A.target)}function z(A){A.removeEventListener("dispose",O),D(A),te(A),A.isVideoTexture&&f.delete(A),A.isHTMLTexture&&u.delete(A)}function q(A){A.removeEventListener("dispose",Z),D(A),ie(A)}function $(){for(let A of v){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?q(y):z(y))}v.clear(),u.clear()}function te(A){let y=i.get(A);if(y.__webglInit===void 0)return;let G=A.source,se=m.get(G);if(se){let ne=se[y.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&X(A),Object.keys(se).length===0&&m.delete(G)}i.remove(A)}function X(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let G=A.source,se=m.get(G);delete se[y.__cacheKey],a.memory.textures--}function ie(A){let y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&z(G),A.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(y.__webglFramebuffer[ne]))for(let fe=0;fe<y.__webglFramebuffer[ne].length;fe++)n.deleteFramebuffer(y.__webglFramebuffer[ne][fe]);else n.deleteFramebuffer(y.__webglFramebuffer[ne]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ne])}else{if(Array.isArray(y.__webglFramebuffer))for(let ne=0;ne<y.__webglFramebuffer.length;ne++)n.deleteFramebuffer(y.__webglFramebuffer[ne]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ne=0;ne<y.__webglColorRenderbuffer.length;ne++)y.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ne]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let se=A.textures;for(let ne=0,fe=se.length;ne<fe;ne++){let me=i.get(se[ne]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(se[ne])}i.remove(A)}let J=0;function re(){J=0}function Ee(){return J}function Le(A){J=A}function rt(){let A=J;return A>=r.maxTextures&&je("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),J+=1,A}function ee(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function _e(A,y){let G=i.get(A);if(A.isVideoTexture&&pn(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let se=A.image;if(se===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{nn(G,A,y);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function Ne(A,y){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){nn(G,A,y);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function He(A,y){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){nn(G,A,y);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function we(A,y){let G=i.get(A);if(A.version>0&&G.__version!==A.version){yi(G,A,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}let tt={[Ea]:n.REPEAT,[tr]:n.CLAMP_TO_EDGE,[vc]:n.MIRRORED_REPEAT},tn={[jt]:n.NEAREST,[zc]:n.NEAREST_MIPMAP_NEAREST,[Pf]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[gm]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},qe={[ym]:n.NEVER,[Gf]:n.ALWAYS,[bm]:n.LESS,[zf]:n.LEQUAL,[wm]:n.EQUAL,[Vf]:n.GEQUAL,[Sm]:n.GREATER,[Mm]:n.NOTEQUAL};function wt(A,y){let G=y.magFilter,se=y.minFilter;if(y.type===Ei&&y.format!==ir&&y.format!==hr&&e.has("OES_texture_float_linear")===!1&&((G!==jt||se!==jt&&se!==zc)&&nr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=jt,se=se!==jt&&se!==Rn&&y.mipmaps.length>0?zc:jt),n.texParameteri(A,n.TEXTURE_WRAP_S,tt[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,tt[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,tt[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,tn[G]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,tn[se]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,qe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===jt||y.minFilter!==Pf&&y.minFilter!==cr||y.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function kt(A,y){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",O),B(y));let se=y.source,ne=m.get(se);ne===void 0&&(ne={},m.set(se,ne));let fe=ee(y);if(fe!==A.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[fe].usedTimes++;let me=ne[A.__cacheKey];me!==void 0&&(ne[A.__cacheKey].usedTimes--,me.usedTimes===0&&X(y)),A.__cacheKey=fe,A.__webglTexture=ne[fe].texture}return G}function mt(A,y,G){return Math.floor(Math.floor(A/G)/y)}function An(A,y,G,se){let fe=A.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,G,se,y.data);else{fe.sort((Ue,L)=>Ue.start-L.start);let me=0;for(let Ue=1;Ue<fe.length;Ue++){let L=fe[me],K=fe[Ue],ae=L.start+L.count,ce=mt(K.start,y.width,4),ye=mt(L.start,y.width,4);K.start<=ae+1&&ce===ye&&mt(K.start+K.count-1,y.width,4)===ce?L.count=Math.max(L.count,K.start+K.count-L.start):(++me,fe[me]=K)}fe.length=me+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Ue=0,L=fe.length;Ue<L;Ue++){let K=fe[Ue],ae=Math.floor(K.start/4),ce=Math.ceil(K.count/4),ye=ae%y.width,Se=Math.floor(ae/y.width),Ke=ce,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,ye,Se,Ke,oe,G,se,y.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function nn(A,y,G){let se=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(se=n.TEXTURE_3D);let ne=kt(A,y),fe=y.source;t.bindTexture(se,A.__webglTexture,n.TEXTURE0+G);let me=i.get(fe);if(fe.version!==me.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let oe=ft.getPrimaries(ft.workingColorSpace),ot=y.colorSpace===Ri?null:ft.getPrimaries(y.colorSpace),Ve=y.colorSpace===Ri||oe===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let j=S(y.image,!1,r.maxTextureSize);j=$e(y,j);let de=s.convert(y.format,y.colorSpace),Ue=s.convert(y.type),L=T(y.internalFormat,de,Ue,y.normalized,y.colorSpace,y.isVideoTexture);wt(se,y);let K,ae=y.mipmaps,ce=y.isVideoTexture!==!0,ye=me.__version===void 0||ne===!0,Se=fe.dataReady,Ke=M(y,j);if(y.isDepthTexture)L=g(y.format===hr,y.type),ye&&(ce?t.texStorage2D(n.TEXTURE_2D,1,L,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,L,j.width,j.height,0,de,Ue,null));else if(y.isDataTexture)if(ae.length>0){ce&&ye&&t.texStorage2D(n.TEXTURE_2D,Ke,L,ae[0].width,ae[0].height);for(let oe=0,ot=ae.length;oe<ot;oe++)K=ae[oe],ce?Se&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,de,Ue,K.data):t.texImage2D(n.TEXTURE_2D,oe,L,K.width,K.height,0,de,Ue,K.data);y.generateMipmaps=!1}else ce?(ye&&t.texStorage2D(n.TEXTURE_2D,Ke,L,j.width,j.height),Se&&An(y,j,de,Ue)):t.texImage2D(n.TEXTURE_2D,0,L,j.width,j.height,0,de,Ue,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ce&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,L,ae[0].width,ae[0].height,j.depth);for(let oe=0,ot=ae.length;oe<ot;oe++)if(K=ae[oe],y.format!==mi)if(de!==null)if(ce){if(Se)if(y.layerUpdates.size>0){let Ve=Zf(K.width,K.height,y.format,y.type);for(let Me of y.layerUpdates){let ct=K.data.subarray(Me*Ve/K.data.BYTES_PER_ELEMENT,(Me+1)*Ve/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Me,K.width,K.height,1,de,ct)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,j.depth,de,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,L,K.width,K.height,j.depth,0,K.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,j.depth,de,Ue,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,L,K.width,K.height,j.depth,0,de,Ue,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ce&&ye&&t.texStorage2D(n.TEXTURE_2D,Ke,L,ae[0].width,ae[0].height);for(let oe=0,ot=ae.length;oe<ot;oe++)K=ae[oe],y.format!==mi?de!==null?ce?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,de,K.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,L,K.width,K.height,0,K.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Se&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,de,Ue,K.data):t.texImage2D(n.TEXTURE_2D,oe,L,K.width,K.height,0,de,Ue,K.data)}else if(y.isDataArrayTexture)if(ce){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,L,j.width,j.height,j.depth),Se)if(y.layerUpdates.size>0){let oe=Zf(j.width,j.height,y.format,y.type);for(let ot of y.layerUpdates){let Ve=j.data.subarray(ot*oe/j.data.BYTES_PER_ELEMENT,(ot+1)*oe/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,j.width,j.height,1,de,Ue,Ve)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,de,Ue,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,j.width,j.height,j.depth,0,de,Ue,j.data);else if(y.isData3DTexture)ce?(ye&&t.texStorage3D(n.TEXTURE_3D,Ke,L,j.width,j.height,j.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,de,Ue,j.data)):t.texImage3D(n.TEXTURE_3D,0,L,j.width,j.height,j.depth,0,de,Ue,j.data);else if(y.isFramebufferTexture){if(ye)if(ce)t.texStorage2D(n.TEXTURE_2D,Ke,L,j.width,j.height);else{let oe=j.width,ot=j.height;for(let Ve=0;Ve<Ke;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,L,oe,ot,0,de,Ue,null),oe>>=1,ot>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let oe=n.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==oe){oe.appendChild(j),u.add(y),oe.onpaint=ct=>{let hn=ct.changedElements;for(let Ui of u)hn.includes(Ui.image)&&(Ui.needsUpdate=!0)},oe.requestPaint();return}let ot;try{ot=oe.getElementImageDefaultSize(j)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;oe.requestPaint();return}let Ve=Math.ceil(ot.width),Me=Math.ceil(ot.height);if(Ve===0||Me===0)return;(ye||A.__width!==Ve||A.__height!==Me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ve,Me,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=Ve,A.__height=Me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Ve,height:Me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ce&&ye){let oe=nt(ae[0]);t.texStorage2D(n.TEXTURE_2D,Ke,L,oe.width,oe.height)}for(let oe=0,ot=ae.length;oe<ot;oe++)K=ae[oe],ce?Se&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,de,Ue,K):t.texImage2D(n.TEXTURE_2D,oe,L,de,Ue,K);y.generateMipmaps=!1}else if(ce){if(ye){let oe=nt(j);t.texStorage2D(n.TEXTURE_2D,Ke,L,oe.width,oe.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Ue,j)}else t.texImage2D(n.TEXTURE_2D,0,L,de,Ue,j);P(y)&&y.mipmapsAutoUpdate===!0&&E(se),me.__version=fe.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function yi(A,y,G){if(y.image.length!==6)return;let se=kt(A,y),ne=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+G);let fe=i.get(ne);if(ne.version!==fe.__version||se===!0){t.activeTexture(n.TEXTURE0+G);let me=ft.getPrimaries(ft.workingColorSpace),Q=y.colorSpace===Ri?null:ft.getPrimaries(y.colorSpace),j=y.colorSpace===Ri||me===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let de=y.isCompressedTexture||y.image[0].isCompressedTexture,Ue=y.image[0]&&y.image[0].isDataTexture,L=[];for(let Me=0;Me<6;Me++)!de&&!Ue?L[Me]=S(y.image[Me],!0,r.maxCubemapSize):L[Me]=Ue?y.image[Me].image:y.image[Me],L[Me]=$e(y,L[Me]);let K=L[0],ae=s.convert(y.format,y.colorSpace),ce=s.convert(y.type),ye=T(y.internalFormat,ae,ce,y.normalized,y.colorSpace),Se=y.isVideoTexture!==!0,Ke=fe.__version===void 0||se===!0,oe=ne.dataReady,ot=M(y,K);wt(n.TEXTURE_CUBE_MAP,y);let Ve;if(y.isDepthTexture){if(ye=g(y.format===hr,y.type),Ke)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,K.width,K.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,K.width,K.height,0,ae,ce,null)}else if(de){Se&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,ye,K.width,K.height);for(let Me=0;Me<6;Me++){Ve=L[Me].mipmaps;for(let ct=0;ct<Ve.length;ct++){let hn=Ve[ct];y.format!==mi?ae!==null?Se?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct,0,0,hn.width,hn.height,ae,hn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct,ye,hn.width,hn.height,0,hn.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct,0,0,hn.width,hn.height,ae,ce,hn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct,ye,hn.width,hn.height,0,ae,ce,hn.data)}}}else{if(Ve=y.mipmaps,Se&&Ke){Ve.length>0&&ot++;let Me=nt(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,ye,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Ue){Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,L[Me].width,L[Me].height,ae,ce,L[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,L[Me].width,L[Me].height,0,ae,ce,L[Me].data);for(let ct=0;ct<Ve.length;ct++){let Ui=Ve[ct].image[Me].image;Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct+1,0,0,Ui.width,Ui.height,ae,ce,Ui.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct+1,ye,Ui.width,Ui.height,0,ae,ce,Ui.data)}}else{Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ae,ce,L[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,ae,ce,L[Me]);for(let ct=0;ct<Ve.length;ct++){let hn=Ve[ct];Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct+1,0,0,ae,ce,hn.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct+1,ye,ae,ce,hn.image[Me])}}}P(y)&&y.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),fe.__version=ne.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Zt(A,y,G,se,ne,fe){let me=s.convert(G.format,G.colorSpace),Q=s.convert(G.type),j=T(G.internalFormat,me,Q,G.normalized,G.colorSpace),de=i.get(y),Ue=i.get(G);if(Ue.__renderTarget=y,!de.__hasExternalTextures){let L=Math.max(1,y.width>>fe),K=Math.max(1,y.height>>fe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,fe,j,L,K,y.depth,0,me,Q,null):t.texImage2D(ne,fe,j,L,K,0,me,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),pe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ne,Ue.__webglTexture,0,$t(y)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ne,Ue.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ni(A,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let se=y.depthTexture,ne=se&&se.isDepthTexture?se.type:null,fe=g(y.stencilBuffer,ne),me=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t(y),fe,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t(y),fe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,fe,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,A)}else{let se=y.textures;for(let ne=0;ne<se.length;ne++){let fe=se[ne],me=s.convert(fe.format,fe.colorSpace),Q=s.convert(fe.type),j=T(fe.internalFormat,me,Q,fe.normalized,fe.colorSpace);pe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t(y),j,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t(y),j,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,j,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function En(A,y,G){let se=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(y.depthTexture);ne.__renderTarget=y;let fe=se?y.depthTexture.image[0]:y.depthTexture.image;(!ne.__webglTexture||fe.width!==y.width||fe.height!==y.height)&&(fe.width=y.width,fe.height=y.height,y.depthTexture.needsUpdate=!0),se?we(y.depthTexture,0):_e(y.depthTexture,0);let me=ne.__webglTexture,Q=$t(y),j=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,de=y.depthTexture.format===hr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===ir)pe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,j,me,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,de,j,me,0);else if(y.depthTexture.format===hr)pe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,j,me,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,de,j,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function li(A){let y=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),se){let ne=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,se.removeEventListener("dispose",ne)};se.addEventListener("dispose",ne),y.__depthDisposeCallback=ne}y.__boundDepthTexture=se}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let se=0;se<6;se++)En(y.__webglFramebuffer[se],A,se);else A.texture.mipmaps.length>0?En(y.__webglFramebuffer[0],A,0):En(y.__webglFramebuffer,A,0);else if(G){y.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[se]),y.__webglDepthbuffer[se]===void 0)y.__webglDepthbuffer[se]=n.createRenderbuffer(),Ni(y.__webglDepthbuffer[se],A,!1);else{let ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=y.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,fe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Ni(y.__webglDepthbuffer,A,!1);else{let ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function bi(A,y,G){let se=i.get(A);y!==void 0&&Zt(se.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&li(A)}function wi(A){let y=A.texture,G=i.get(A),se=i.get(y);A.addEventListener("dispose",Z),B(A);let ne=A.textures,fe=A.isWebGLCubeRenderTarget===!0,me=ne.length>1;if(me||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=y.version,a.memory.textures++),fe){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let j=0;j<y.mipmaps.length;j++)G.__webglFramebuffer[Q][j]=n.createFramebuffer()}else G.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)G.__webglFramebuffer[Q]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(me)for(let Q=0,j=ne.length;Q<j;Q++){let de=i.get(ne[Q]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&pe(A)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){let j=ne[Q];G.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let de=s.convert(j.format,j.colorSpace),Ue=s.convert(j.type),L=T(j.internalFormat,de,Ue,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),K=$t(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,L,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ni(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),wt(n.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)Zt(G.__webglFramebuffer[Q][j],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else Zt(G.__webglFramebuffer[Q],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);P(y)?E(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Q=0,j=ne.length;Q<j;Q++){let de=ne[Q],Ue=i.get(de),L=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,Ue.__webglTexture),wt(L,de),Zt(G.__webglFramebuffer,A,de,n.COLOR_ATTACHMENT0+Q,L,0),P(de)&&E(L)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,se.__webglTexture),wt(Q,y),y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)Zt(G.__webglFramebuffer[j],A,y,n.COLOR_ATTACHMENT0,Q,j);else Zt(G.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,Q,0);P(y)?E(Q):y.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&li(A)}function F(A){let y=A.textures;for(let G=0,se=y.length;G<se;G++){let ne=y[G];if(P(ne)&&ne.mipmapsAutoUpdate===!0){let fe=I(A),me=i.get(ne).__webglTexture;t.bindTexture(fe,me),E(fe),t.unbindTexture()}}}let Si=[];function Jt(A){if(A.samples>0){if(pe(A)===!1){let y=A.textures,G=A.width,se=A.height,ne=n.COLOR_BUFFER_BIT,fe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(A),Q=y.length>1;if(Q)for(let de=0;de<y.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let de=0;de<y.length;de++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[de]);let Ue=i.get(y[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ue,0)}n.blitFramebuffer(0,0,G,se,0,0,G,se,ne,n.NEAREST),l===!0&&(Si.length=0,Si.push(n.COLOR_ATTACHMENT0+de),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Si.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Si))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let de=0;de<y.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,me.__webglColorRenderbuffer[de]);let Ue=i.get(y[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,Ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function $t(A){return Math.min(r.maxSamples,A.samples)}function pe(A){let y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function pn(A){let y=a.render.frame;f.get(A)!==y&&(f.set(A,y),A.update())}function $e(A,y){let G=A.colorSpace,se=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Ps&&G!==Ri&&(ft.getTransfer(G)===Lt?(se!==mi||ne!==pi)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",G)),y}function nt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=rt,this.resetTextureUnits=re,this.getTextureUnits=Ee,this.setTextureUnits=Le,this.setTexture2D=_e,this.setTexture2DArray=Ne,this.setTexture3D=He,this.setTextureCube=we,this.rebindTextures=bi,this.setupRenderTarget=wi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=li,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=pe,this.dispose=$}function nw(n,e){function t(i,r=Ri){let s,a=ft.getTransfer(r);if(i===pi)return n.UNSIGNED_BYTE;if(i===Gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lf)return n.BYTE;if(i===Df)return n.SHORT;if(i===ka)return n.UNSIGNED_SHORT;if(i===Vc)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===Hi)return n.HALF_FLOAT;if(i===Ff)return n.ALPHA;if(i===Of)return n.RGB;if(i===mi)return n.RGBA;if(i===ir)return n.DEPTH_COMPONENT;if(i===hr)return n.DEPTH_STENCIL;if(i===kf)return n.RED;if(i===Wc)return n.RED_INTEGER;if(i===as)return n.RG;if(i===qc)return n.RG_INTEGER;if(i===Xc)return n.RGBA_INTEGER;if(i===Oo||i===ko||i===Bo||i===zo)if(a===Lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yc||i===Zc||i===Jc||i===$c)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Yc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$c)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kc||i===Qc||i===jc||i===eh||i===th||i===Vo||i===nh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Kc||i===Qc)return a===Lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===jc)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===eh)return s.COMPRESSED_R11_EAC;if(i===th)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Vo)return s.COMPRESSED_RG11_EAC;if(i===nh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ih||i===rh||i===sh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ih)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rh)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sh)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ah)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oh)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lh)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ch)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hh)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uh)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fh)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dh)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ph)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mh)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gh)return a===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xh||i===vh||i===_h)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===xh)return a===Lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_h)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yh||i===bh||i===Go||i===wh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===yh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===bh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Go)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var iw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rw=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new or({vertexShader:iw,fragmentShader:rw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Co(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hd=class extends rr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,m=null,v=null,w=typeof XRWebGLBinding<"u",x=new cd,p={},S=t.getContextAttributes(),P=null,E=null,I=[],T=[],g=new pt,M=null,B=null,D=new Xn;D.viewport=new qt;let O=new Xn;O.viewport=new qt;let Z=[D,O],z=new kc,q=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let _e=I[ee];return _e===void 0&&(_e=new Pa,I[ee]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(ee){let _e=I[ee];return _e===void 0&&(_e=new Pa,I[ee]=_e),_e.getGripSpace()},this.getHand=function(ee){let _e=I[ee];return _e===void 0&&(_e=new Pa,I[ee]=_e),_e.getHandSpace()};function te(ee){let _e=T.indexOf(ee.inputSource);if(_e===-1)return;let Ne=I[_e];Ne!==void 0&&(Ne.update(ee.inputSource,ee.frame,c||a),Ne.dispatchEvent({type:ee.type,data:ee.inputSource}))}function X(){r.removeEventListener("select",te),r.removeEventListener("selectstart",te),r.removeEventListener("selectend",te),r.removeEventListener("squeeze",te),r.removeEventListener("squeezestart",te),r.removeEventListener("squeezeend",te),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",ie);for(let ee=0;ee<I.length;ee++){let _e=T[ee];_e!==null&&(T[ee]=null,I[ee].disconnect(_e))}q=null,$=null,x.reset();for(let ee in p)delete p[ee];if(e.setRenderTarget(P),m=null,h=null,u=null,r=null,E=null,rt.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),B!==null){let ee=B.camera;ee.fov=B.fov,ee.zoom=B.zoom,ee.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return u===null&&w&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(P=e.getRenderTarget(),r.addEventListener("select",te),r.addEventListener("selectstart",te),r.addEventListener("selectend",te),r.addEventListener("squeeze",te),r.addEventListener("squeezestart",te),r.addEventListener("squeezeend",te),r.addEventListener("end",X),r.addEventListener("inputsourceschange",ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,He=null,we=null;S.depth&&(we=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=S.stencil?hr:ir,He=S.stencil?Os:Gi);let tt={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(tt),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new fi(h.textureWidth,h.textureHeight,{format:mi,type:pi,depthTexture:new Ir(h.textureWidth,h.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ne={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,Ne),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new fi(m.framebufferWidth,m.framebufferHeight,{format:mi,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),rt.setContext(r),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ie(ee){for(let _e=0;_e<ee.removed.length;_e++){let Ne=ee.removed[_e],He=T.indexOf(Ne);He>=0&&(T[He]=null,I[He].disconnect(Ne))}for(let _e=0;_e<ee.added.length;_e++){let Ne=ee.added[_e],He=T.indexOf(Ne);if(He===-1){for(let tt=0;tt<I.length;tt++)if(tt>=T.length){T.push(Ne),He=tt;break}else if(T[tt]===null){T[tt]=Ne,He=tt;break}if(He===-1)break}let we=I[He];we&&we.connect(Ne)}}function J(ee,_e){_e===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(_e.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let _e=ee.near,Ne=ee.far;x.texture!==null&&(x.depthNear>0&&(_e=x.depthNear),x.depthFar>0&&(Ne=x.depthFar)),z.near=O.near=D.near=_e,z.far=O.far=D.far=Ne,(q!==z.near||$!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,$=z.far),z.layers.mask=ee.layers.mask|6,D.layers.mask=z.layers.mask&-5,O.layers.mask=z.layers.mask&-3;let He=ee.parent,we=z.cameras;J(z,He);for(let tt=0;tt<we.length;tt++)J(we[tt],He);z.projectionMatrix.copy(D.projectionMatrix),z.projectionMatrixInverse.copy(D.projectionMatrixInverse),B===null&&ee.isPerspectiveCamera&&(B={camera:ee,fov:ee.fov,zoom:ee.zoom}),re(ee,z,He)};function re(ee,_e,Ne){Ne===null?ee.matrix.copy(_e.matrixWorld):(ee.matrix.copy(Ne.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(_e.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(_e.projectionMatrix),ee.projectionMatrixInverse.copy(_e.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=yc*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(ee){return p[ee]};let Ee=null;function Le(ee,_e){if(f=_e.getViewerPose(c||a),v=_e,f!==null){let Ne=f.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let He=!1;Ne.length!==z.cameras.length&&(z.cameras.length=0,He=!0);for(let qe=0;qe<Ne.length;qe++){let wt=Ne[qe],kt=null;if(m!==null)kt=m.getViewport(wt);else{let An=u.getViewSubImage(h,wt);kt=An.viewport,qe===0&&(e.setRenderTargetTextures(E,An.colorTexture,An.depthStencilTexture),e.setRenderTarget(E))}let mt=Z[qe];mt===void 0&&(mt=new Xn,mt.layers.enable(qe),mt.viewport=new qt,Z[qe]=mt),mt.matrix.fromArray(wt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(wt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(kt.x,kt.y,kt.width,kt.height),qe===0&&(z.matrix.copy(mt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),He===!0&&z.cameras.push(mt)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){u=i.getBinding();let qe=u.getDepthInformation(Ne[0]);qe&&qe.isValid&&qe.texture&&x.init(qe,r.renderState)}if(we&&we.includes("camera-access")&&w){e.state.unbindTexture(),u=i.getBinding();for(let qe=0;qe<Ne.length;qe++){let wt=Ne[qe].camera;if(wt){let kt=p[wt];kt||(kt=new Ro,p[wt]=kt);let mt=u.getCameraImage(wt);kt.sourceTexture=mt}}}}for(let Ne=0;Ne<I.length;Ne++){let He=T[Ne],we=I[Ne];He!==null&&we!==void 0&&we.update(He,_e,c||a)}Ee&&Ee(ee,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),v=null}let rt=new t0;rt.setAnimationLoop(Le),this.setAnimationLoop=function(ee){Ee=ee},this.dispose=function(){}}},sw=new Ut,u0=new et;u0.set(-1,0,0,0,1,0,0,0,1);function aw(n,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,qf(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function r(x,p,S,P,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(x,p):p.isMeshLambertMaterial?(s(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(x,p),u(x,p)):p.isMeshPhongMaterial?(s(x,p),f(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(x,p),h(x,p),p.isMeshPhysicalMaterial&&m(x,p,E)):p.isMeshMatcapMaterial?(s(x,p),v(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),w(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,S,P):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Yn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Yn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let S=e.get(p),P=S.envMap,E=S.envMapRotation;P&&(x.envMap.value=P,x.envMapRotation.value.setFromMatrix4(sw.makeRotationFromEuler(E)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(u0),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,S,P){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=P*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function f(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function h(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function m(x,p,S){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,p){p.matcap&&(x.matcap.value=p.matcap)}function w(x,p){let S=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ow(n,e,t,i){let r={},s={};function a(S,P){let E=P.program;i.uniformBlockBinding(S,E,r[S.id])}function o(S,P){let E=r[S.id];E===void 0&&(v(S),E=l(S),r[S.id]=E,S.addEventListener("dispose",x));let I=P.program;i.updateUBOMapping(S,I);let T=e.render.frame;s[S.id]!==T&&(c(S),s[S.id]=T)}function l(S){let P=n.createBuffer(),E=S.__size,I=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,E,I),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(S){let P=r[S.id],E=S.uniforms,I=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let T=0,g=E.length;T<g;T++){let M=E[T];if(Array.isArray(M))for(let B=0,D=M.length;B<D;B++)f(M[B],T,B,I);else f(M,T,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,P,E,I){if(h(S,P,E,I)===!0){let T=S.__offset,g=S.value;if(Array.isArray(g)){let M=0;for(let B=0;B<g.length;B++){let D=g[B],O=w(D,!0);u(D,S.__data,M),M+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,S.__data)}}function u(S,P,E){typeof S=="number"||typeof S=="boolean"?P[E]=S:S.isMatrix3?(P[E]=S.elements[0],P[E+1]=S.elements[1],P[E+2]=S.elements[2],P[E+3]=0,P[E+4]=S.elements[3],P[E+5]=S.elements[4],P[E+6]=S.elements[5],P[E+7]=0,P[E+8]=S.elements[6],P[E+9]=S.elements[7],P[E+10]=S.elements[8],P[E+11]=0):ArrayBuffer.isView(S)?P.set(S.subarray(0,P.length-E),E):S.toArray(P,E)}function h(S,P,E,I){let T=S.value,g=P+"_"+E;if(Array.isArray(T)){I[g]===void 0&&(I[g]=[]);let M=I[g],B=!1;for(let D=0;D<T.length;D++)m(T[D],M,D)===!0&&(B=!0);return B}return m(T,I,g)}function m(S,P,E){if(P[E]===void 0)return typeof S=="number"||typeof S=="boolean"?P[E]=S:ArrayBuffer.isView(S)?P[E]=S.slice():P[E]=S.clone(),!0;{let I=P[E];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return P[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(I.equals(S)===!1)return I.copy(S),!0}}return!1}function v(S){let P=S.uniforms,E=0,I=16;for(let g=0,M=P.length;g<M;g++){let B=Array.isArray(P[g])?P[g]:[P[g]];for(let D=0,O=B.length;D<O;D++){let Z=B[D],z=Array.isArray(Z.value)?Z.value:[Z.value],q=Array.isArray(P[g])||Array.isArray(Z.value),$=E;for(let X=0,ie=z.length;X<ie;X++){let J=z[X],re=w(J,q),Ee=E%I,Le=Ee%re.boundary,rt=Ee+Le;E+=Le,rt!==0&&I-rt<re.storage&&(E+=I-rt),X===0&&($=E),E+=re.storage}let te=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new te((E-$)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=$}}let T=E%I;return T>0&&(E+=I-T),S.__size=E,S.__cache={},this}function w(S,P){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):je("WebGLRenderer: Unsupported uniform value type.",S),P===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function x(S){let P=S.target;P.removeEventListener("dispose",x),n.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function p(){for(let S in r)n.deleteBuffer(r[S]);r={},s={}}return{bind:a,update:o,dispose:p}}var lw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ur=null;function cw(){return ur===null&&(ur=new Da(lw,16,16,as,Hi),ur.name="DFG_LUT",ur.minFilter=Rn,ur.magFilter=Rn,ur.wrapS=tr,ur.wrapT=tr,ur.generateMipmaps=!1,ur.needsUpdate=!0),ur}var Ch=class{constructor(e={}){let{canvas:t=Am(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:m=pi}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let w=m,x=new Set([Xc,qc,Wc]),p=new Set([pi,Gi,ka,Os,Gc,Hc]),S=new Uint32Array(4),P=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,T=null,g=[],M=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,Z=null,z=null,q=null,$=null;this._outputColorSpace=ui;let te=0,X=0,ie=null,J=-1,re=null,Ee=new qt,Le=new qt,rt=null,ee=new bt(0),_e=0,Ne=t.width,He=t.height,we=1,tt=null,tn=null,qe=new qt(0,0,Ne,He),wt=new qt(0,0,Ne,He),kt=!1,mt=new Ns,An=new Mc,nn=!1,yi=!1,Zt=new Ut,Ni=new V,En=new qt,li={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bi=!1;function wi(){return ie===null?we:1}let F=i;function Si(b,N){return t.getContext(b,N)}let Jt,$t,pe,pn,$e,nt,A,y,G,se,ne,fe,me,Q,j,de,Ue,L,K,ae,ce,ye,Se;try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Me,!1),F===null){let N="webgl2";if(F=Si(N,b),F===null)throw Si(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(b){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ye("WebGLRenderer: "+b.message),b}function Ke(){Jt=new yy(F),Jt.init(),ce=new nw(F,Jt),$t=new cy(F,Jt,e,ce),pe=new ew(F,Jt),$t.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),z=F.createFramebuffer(),q=F.createFramebuffer(),$=F.createFramebuffer(),pn=new Sy(F),$e=new zb,nt=new tw(F,Jt,pe,$e,$t,ce,pn),A=new _y(D),y=new wv(F),ye=new oy(F,y),G=new by(F,y,pn,ye),se=new Ty(F,G,y,ye,pn),L=new My(F,$t,nt),j=new hy($e),ne=new Bb(D,A,Jt,$t,ye,j),fe=new aw(D,$e),me=new Gb,Q=new Zb(Jt),Ue=new ay(D,A,pe,se,v,l),de=new jb(D,se,$t),Se=new ow(F,pn,$t,pe),K=new ly(F,Jt,pn),ae=new wy(F,Jt,pn),pn.programs=ne.programs,D.capabilities=$t,D.extensions=Jt,D.properties=$e,D.renderLists=me,D.shadowMap=de,D.state=pe,D.info=pn}w!==pi&&(B=new Ey(w,t.width,t.height,o,r,s));let oe=new hd(D,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=Jt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Jt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(b){b===void 0||b===we||(we=b,this.setSize(Ne,He,!1))},this.getSize=function(b){return b.set(Ne,He)},this.setSize=function(b,N,Y=!0){if(oe.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=b,He=N,t.width=Math.floor(b*we),t.height=Math.floor(N*we),Y===!0&&(t.style.width=b+"px",t.style.height=N+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Ne*we,He*we).floor()},this.setDrawingBufferSize=function(b,N,Y){Ne=b,He=N,we=Y,t.width=Math.floor(b*Y),t.height=Math.floor(N*Y),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(w===pi){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Ee)},this.getViewport=function(b){return b.copy(qe)},this.setViewport=function(b,N,Y,H){b.isVector4?qe.set(b.x,b.y,b.z,b.w):qe.set(b,N,Y,H),pe.viewport(Ee.copy(qe).multiplyScalar(wi()).round())},this.getScissor=function(b){return b.copy(wt)},this.setScissor=function(b,N,Y,H){b.isVector4?wt.set(b.x,b.y,b.z,b.w):wt.set(b,N,Y,H),pe.scissor(Le.copy(wt).multiplyScalar(wi()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(b){pe.setScissorTest(kt=b)},this.setOpaqueSort=function(b){tt=b},this.setTransparentSort=function(b){tn=b},this.getClearColor=function(b){return b.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,Y=!0){let H=0;if(b){let W=!1;if(ie!==null){let ge=ie.texture.format;W=x.has(ge)}if(W){let ge=ie.texture.type,Oe=p.has(ge),xe=Ue.getClearColor(),Ce=Ue.getClearAlpha(),We=xe.r,Qe=xe.g,gt=xe.b;Oe?(S[0]=We,S[1]=Qe,S[2]=gt,S[3]=Ce,F.clearBufferuiv(F.COLOR,0,S)):(P[0]=We,P[1]=Qe,P[2]=gt,P[3]=Ce,F.clearBufferiv(F.COLOR,0,P))}else H|=F.COLOR_BUFFER_BIT}N&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),Z=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),B!==null&&B.dispose(),Ue.dispose(),me.dispose(),Q.dispose(),nt.dispose(),$e.dispose(),A.dispose(),se.dispose(),G.dispose(),ye.dispose(),Se.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",hp),oe.removeEventListener("sessionend",up),Ss.stop()};function ot(b){b.preventDefault(),Hf("WebGLRenderer: Context Lost."),O=!0}function Ve(){Hf("WebGLRenderer: Context Restored."),O=!1;let b=pn.autoReset,N=de.enabled,Y=de.autoUpdate,H=de.needsUpdate,W=de.type;Ke(),pn.autoReset=b,de.enabled=N,de.autoUpdate=Y,de.needsUpdate=H,de.type=W}function Me(b){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ct(b){let N=b.target;N.removeEventListener("dispose",ct),hn(N)}function hn(b){Ui(b),$e.remove(b)}function Ui(b){let N=$e.get(b).programs;N!==void 0&&(N.forEach(function(Y){ne.releaseProgram(Y)}),(b.isShaderMaterial||b.isNodeMaterial)&&ne.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,Y,H,W,ge){N===null&&(N=li);let Oe=W.isMesh&&W.matrixWorld.determinantAffine()<0,xe=Lx(b,N,Y,H,W);pe.setMaterial(H,Oe);let Ce=Y.index,We=1;if(H.wireframe===!0){if(Ce=G.getWireframeAttribute(Y),Ce===void 0)return;We=2}let Qe=Y.drawRange,gt=Y.attributes.position,ze=Qe.start*We,ut=(Qe.start+Qe.count)*We;ge!==null&&(ze=Math.max(ze,ge.start*We),ut=Math.min(ut,(ge.start+ge.count)*We)),Ce!==null?(ze=Math.max(ze,0),ut=Math.min(ut,Ce.count)):gt!=null&&(ze=Math.max(ze,0),ut=Math.min(ut,gt.count));let rn=ut-ze;if(rn<0||rn===1/0)return;ye.setup(W,H,xe,Y,Ce);let zt,Bt=K;if(Ce!==null&&(zt=y.get(Ce),Bt=ae,Bt.setIndex(zt)),W.isMesh)H.wireframe===!0?(pe.setLineWidth(H.wireframeLinewidth*wi()),Bt.setMode(F.LINES)):Bt.setMode(F.TRIANGLES);else if(W.isLine){let Fn=H.linewidth;Fn===void 0&&(Fn=1),pe.setLineWidth(Fn*wi()),W.isLineSegments?Bt.setMode(F.LINES):W.isLineLoop?Bt.setMode(F.LINE_LOOP):Bt.setMode(F.LINE_STRIP)}else W.isPoints?Bt.setMode(F.POINTS):W.isSprite&&Bt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Fn=W._multiDrawStarts,ke=W._multiDrawCounts,qn=W._multiDrawCount,At=Ce?y.get(Ce).bytesPerElement:1,Ms=$e.get(H).currentProgram.getUniforms();for(let On=0;On<qn;On++)Ms.setValue(F,"_gl_DrawID",On),Bt.render(Fn[On]/At,ke[On])}else if(W.isInstancedMesh)Bt.renderInstances(ze,rn,W.count);else if(Y.isInstancedBufferGeometry){let Fn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ke=Math.min(Y.instanceCount,Fn);Bt.renderInstances(ze,rn,ke)}else Bt.render(ze,rn)};function cp(b,N,Y,H){Z!==null&&b.isNodeMaterial&&Z.setObject(H,b),nn===!0&&j.setState(b,Y,!1),b.transparent===!0&&b.side===Zn&&b.forceSinglePass===!1?(b.side=Yn,b.needsUpdate=!0,ho(b,N,H),b.side=rs,b.needsUpdate=!0,ho(b,N,H),b.side=Zn):ho(b,N,H)}this.compile=function(b,N,Y=null){Y===null&&(Y=b),Z!==null&&Z.renderStart(b,N,Y),T=Q.get(Y),T.init(N),M.push(T),Y.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),b!==Y&&b.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),Z!==null&&Z.updateLights(T.state.lightsArray),yi=this.localClippingEnabled,nn=j.init(this.clippingPlanes,yi),nn===!0&&j.setGlobalState(this.clippingPlanes,N),Z!==null&&de.render(T.state.shadowsArray,Y,N);let H=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ge=W.material;if(ge)if(Array.isArray(ge))for(let Oe=0;Oe<ge.length;Oe++){let xe=ge[Oe];cp(xe,Y,N,W),H.add(xe)}else cp(ge,Y,N,W),H.add(ge)}),T=M.pop(),Z!==null&&Z.renderEnd(),H},this.compileAsync=function(b,N,Y=null){let H=this.compile(b,N,Y);return new Promise(W=>{function ge(){if(H.forEach(function(Oe){let Ce=$e.get(Oe).currentProgram;(Ce===void 0||Ce.isReady())&&H.delete(Oe)}),H.size===0){W(b);return}setTimeout(ge,10)}Jt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ku=null;function Ix(b){ku&&ku(b)}function hp(){Ss.stop()}function up(){Ss.start()}let Ss=new t0;Ss.setAnimationLoop(Ix),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(b){ku=b,oe.setAnimationLoop(b),b===null?Ss.stop():Ss.start()},oe.addEventListener("sessionstart",hp),oe.addEventListener("sessionend",up),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;Z!==null&&Z.renderStart(b,N);let Y=oe.enabled===!0&&oe.isPresenting===!0,H=B!==null&&(ie===null||Y)&&B.begin(D,ie);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(D,b,N,ie),T=Q.get(b,M.length),T.init(N),T.state.textureUnits=nt.getTextureUnits(),M.push(T),Zt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?An.setFromArrayCamera(N):mt.setFromProjectionMatrix(Zt,Ti,N.reversedDepth),yi=this.localClippingEnabled,nn=j.init(this.clippingPlanes,yi),I=me.get(b,g.length),I.init(),g.push(I),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Oe=D.xr.getDepthSensingMesh();Oe!==null&&Bu(Oe,N,-1/0,D.sortObjects)}Bu(b,N,0,D.sortObjects),I.finish(),Z!==null&&Z.updateLights(T.state.lightsArray),D.sortObjects===!0&&I.sort(tt,tn),bi=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,bi&&Ue.addToRenderList(I,b),this.info.autoReset===!0&&this.info.reset(),nn===!0&&j.beginShadows();let W=T.state.shadowsArray;if(de.render(W,b,N),nn===!0&&j.endShadows(),(H&&B.hasRenderPass())===!1){let Oe=I.opaque,xe=I.transmissive;if(T.setupLights(),N.isArrayCamera){let Ce=N.cameras;if(xe.length>0)for(let We=0,Qe=Ce.length;We<Qe;We++){let gt=Ce[We];dp(Oe,xe,b,gt)}bi&&Ue.render(b);for(let We=0,Qe=Ce.length;We<Qe;We++){let gt=Ce[We];fp(I,b,gt,gt.viewport)}}else xe.length>0&&dp(Oe,xe,b,N),bi&&Ue.render(b),fp(I,b,N)}ie!==null&&X===0&&(nt.updateMultisampleRenderTarget(ie),nt.updateRenderTargetMipmap(ie)),H&&B.end(D),b.isScene===!0&&b.onAfterRender(D,b,N),ye.resetDefaultState(),J=-1,re=null,M.pop(),M.length>0?(T=M[M.length-1],nt.setTextureUnits(T.state.textureUnits),nn===!0&&j.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?I=g[g.length-1]:I=null,Z!==null&&Z.renderEnd()};function Bu(b,N,Y,H){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Oe=N.isArrayCamera?An:mt;if(!b.frustumCulled||b.intersectsFrustum(Oe)){H&&En.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Zt);let xe=se.update(b),Ce=b.material;Ce.visible&&I.push(b,xe,Ce,Y,En.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let Oe=N.isArrayCamera?An:mt;if(!b.frustumCulled||b.intersectsFrustum(Oe)){let xe=se.update(b),Ce=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),En.copy(b.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),En.copy(xe.boundingSphere.center)),En.applyMatrix4(b.matrixWorld).applyMatrix4(Zt)),Array.isArray(Ce)){let We=xe.groups;for(let Qe=0,gt=We.length;Qe<gt;Qe++){let ze=We[Qe],ut=Ce[ze.materialIndex];ut&&ut.visible&&I.push(b,xe,ut,Y,En.z,ze,N)}}else Ce.visible&&I.push(b,xe,Ce,Y,En.z,null,N)}}}let ge=b.children;for(let Oe=0,xe=ge.length;Oe<xe;Oe++)Bu(ge[Oe],N,Y,H)}function fp(b,N,Y,H){let{opaque:W,transmissive:ge,transparent:Oe}=b;T.setupLightsView(Y),nn===!0&&j.setGlobalState(D.clippingPlanes,Y),H&&pe.viewport(Ee.copy(H)),W.length>0&&Fl(W,N,Y),ge.length>0&&Fl(ge,N,Y),Oe.length>0&&Fl(Oe,N,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function dp(b,N,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let ze=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new fi(1,1,{generateMipmaps:!0,type:ze?Hi:pi,minFilter:cr,samples:Math.max(4,$t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let ge=T.state.transmissionRenderTarget[H.id],Oe=H.viewport||Ee;ge.setSize(Oe.z*D.transmissionResolutionScale,Oe.w*D.transmissionResolutionScale);let xe=D.getRenderTarget(),Ce=D.getActiveCubeFace(),We=D.getActiveMipmapLevel();D.setRenderTarget(ge),D.getClearColor(ee),_e=D.getClearAlpha(),_e<1&&D.setClearColor(16777215,.5),D.clear(),bi&&Ue.render(Y);let Qe=D.toneMapping;D.toneMapping=lr;let gt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),nn===!0&&j.setGlobalState(D.clippingPlanes,H),Fl(b,Y,H),nt.updateMultisampleRenderTarget(ge),nt.updateRenderTargetMipmap(ge),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ut=0,rn=N.length;ut<rn;ut++){let zt=N[ut],{object:Bt,geometry:Fn,material:ke,group:qn}=zt;if(ke.side===Zn&&Bt.layers.test(H.layers)){let At=ke.side;ke.side=Yn,ke.needsUpdate=!0,pp(Bt,Y,H,Fn,ke,qn),ke.side=At,ke.needsUpdate=!0,ze=!0}}ze===!0&&(nt.updateMultisampleRenderTarget(ge),nt.updateRenderTargetMipmap(ge))}D.setRenderTarget(xe,Ce,We),D.setClearColor(ee,_e),gt!==void 0&&(H.viewport=gt),D.toneMapping=Qe}function Fl(b,N,Y){let H=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ge=b.length;W<ge;W++){let Oe=b[W],{object:xe,geometry:Ce,group:We}=Oe,Qe=Oe.material;Qe.allowOverride===!0&&H!==null&&(Qe=H),xe.layers.test(Y.layers)&&pp(xe,N,Y,Ce,Qe,We)}}function pp(b,N,Y,H,W,ge){Z!==null&&W.isNodeMaterial&&Z.setObject(b,W),b.onBeforeRender(D,N,Y,H,W,ge),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(D,N,Y,H,b,ge),W.transparent===!0&&W.side===Zn&&W.forceSinglePass===!1?(W.side=Yn,W.needsUpdate=!0,D.renderBufferDirect(Y,N,H,W,b,ge),W.side=rs,W.needsUpdate=!0,D.renderBufferDirect(Y,N,H,W,b,ge),W.side=Zn):D.renderBufferDirect(Y,N,H,W,b,ge),b.onAfterRender(D,N,Y,H,W,ge)}function mp(b){let N=0;for(let Y of b)Y.texture!==null&&N++;return N}function ho(b,N,Y){N.isScene!==!0&&(N=li);let H=$e.get(b),W=T.state.lights,ge=T.state.shadowsArray,Oe=W.state.version,xe=ne.getParameters(b,W.state,ge,N,Y,T.state.lightProbeGridArray),Ce=ne.getProgramCacheKey(xe),We=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=A.get(b.envMap||H.environment,Qe),H.envMapRotation=H.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,We===void 0&&(b.addEventListener("dispose",ct),We=new Map,H.programs=We,H.programVariants=new Map);let gt=We.get(Ce);if(gt!==void 0){if(H.currentProgram===gt&&H.lightsStateVersion===Oe)return xp(b,xe),gt}else xe.uniforms=ne.getUniforms(b),Z!==null&&b.isNodeMaterial&&Z.build(b,Y,xe),b.onBeforeCompile(xe,D),gt=ne.acquireProgram(xe,Ce),We.set(Ce,gt),H.uniforms=xe.uniforms;let ze=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ze.clippingPlanes=j.uniform),xp(b,xe),H.needsLights=Nx(b),H.lightsStateVersion=Oe,H.needsLights&&(ze.ambientLightColor.value=W.state.ambient,ze.sunLights.value=W.state.sun,ze.sunLightShadows.value=W.state.sunShadow,ze.directionalLights.value=W.state.directional,ze.directionalLightShadows.value=W.state.directionalShadow,ze.spotLights.value=W.state.spot,ze.spotLightShadows.value=W.state.spotShadow,ze.rectAreaLights.value=W.state.rectArea,ze.ltc_1.value=W.state.rectAreaLTC1,ze.ltc_2.value=W.state.rectAreaLTC2,ze.pointLights.value=W.state.point,ze.pointLightShadows.value=W.state.pointShadow,ze.hemisphereLights.value=W.state.hemi,ze.sunShadowMatrix.value=W.state.sunShadowMatrix,ze.sunShadowCascade.value=W.state.sunShadowCascade,ze.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ze.spotLightMatrix.value=W.state.spotLightMatrix,ze.spotLightMap.value=W.state.spotLightMap,ze.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=mp(T.state.lightProbeGridArray),H.currentProgram=gt,H.uniformsList=null,gt}function Px(b,N,Y,H,W){let ge=$e.get(b),Oe=ge.currentProgram.id+","+H+","+W,xe=ge.programVariants.get(Oe);return xe===void 0?(xe=ho(b,N,Y),ge.programVariants.set(Oe,xe)):(ge.currentProgram=xe,ge.uniformsList=null,ge.outputColorSpace=H,ge.toneMapping=W),xe}function gp(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Ba.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function xp(b,N){let Y=$e.get(b);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function Lx(b,N,Y,H,W){N.isScene!==!0&&(N=li),nt.resetTextureUnits();let ge=N.fog,Oe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,xe=ie===null?D.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ft.workingColorSpace,Ce=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,We=A.get(H.envMap||Oe,Ce),Qe=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,gt=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ze=!!Y.morphAttributes.position,ut=!!Y.morphAttributes.normal,rn=!!Y.morphAttributes.color,zt=lr;H.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(zt=D.toneMapping);let Bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Fn=Bt!==void 0?Bt.length:0,ke=$e.get(H),qn=T.state.lights;if(nn===!0&&(yi===!0||b!==re)){let Gt=b===re&&H.id===J;j.setState(H,b,Gt)}let At=!1,Ms=!1;H.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==qn.state.version||W.isBatchedMesh&&ke.batching===!1||!W.isBatchedMesh&&ke.batching===!0||W.isBatchedMesh&&ke.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&ke.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&ke.instancing===!1||!W.isInstancedMesh&&ke.instancing===!0||W.isSkinnedMesh&&ke.skinning===!1||!W.isSkinnedMesh&&ke.skinning===!0||W.isInstancedMesh&&ke.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ke.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ke.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ke.instancingMorph===!1&&W.morphTexture!==null||ke.envMap!==We||H.fog===!0&&ke.fog!==ge||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==j.numPlanes||ke.numIntersection!==j.numIntersection)||ke.vertexAlphas!==Qe||ke.vertexTangents!==gt||ke.morphTargets!==ze||ke.morphNormals!==ut||ke.morphColors!==rn||ke.morphTargetsCount!==Fn||ke.numLightProbeGrids!==mp(T.state.lightProbeGridArray)?At=!0:(ke.outputColorSpace!==xe||ke.toneMapping!==zt)&&(Ms=!0):(At=!0,ke.__version=H.version);let On=ke.currentProgram;(At===!0||Ms===!0)&&(On=Ms===!0?Px(H,N,W,xe,zt):ho(H,N,W),Z&&H.isNodeMaterial&&Z.onUpdateProgram(H,On,ke));let Ol=!1,Yr=!1,Ts=!1,yt=On.getUniforms(),Sn=ke.uniforms;if(pe.useProgram(On.program)&&(Ol=!0,Yr=!0,Ts=!0),H.id!==J&&(J=H.id,Yr=!0),Ol||re!==b){pe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),yt.setValue(F,"projectionMatrix",b.projectionMatrix),yt.setValue(F,"viewMatrix",b.matrixWorldInverse);let mn=yt.map.cameraPosition;mn!==void 0&&mn.setValue(F,Ni.setFromMatrixPosition(b.matrixWorld)),$t.logarithmicDepthBuffer&&yt.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&yt.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),re!==b&&(re=b,Yr=!0,Ts=!0)}if(ke.needsLights&&(qn.state.sunShadowMap.length>0&&yt.setValue(F,"sunShadowMap",qn.state.sunShadowMap,nt),qn.state.directionalShadowMap.length>0&&yt.setValue(F,"directionalShadowMap",qn.state.directionalShadowMap,nt),qn.state.spotShadowMap.length>0&&yt.setValue(F,"spotShadowMap",qn.state.spotShadowMap,nt),qn.state.pointShadowMap.length>0&&yt.setValue(F,"pointShadowMap",qn.state.pointShadowMap,nt)),W.isSkinnedMesh){yt.setOptional(F,W,"bindMatrix"),yt.setOptional(F,W,"bindMatrixInverse");let Gt=W.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),yt.setValue(F,"boneTexture",Gt.boneTexture,nt))}W.isBatchedMesh&&(yt.setOptional(F,W,"batchingTexture"),yt.setValue(F,"batchingTexture",W._matricesTexture,nt),yt.setOptional(F,W,"batchingIdTexture"),yt.setValue(F,"batchingIdTexture",W._indirectTexture,nt),yt.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&yt.setValue(F,"batchingColorTexture",W._colorsTexture,nt));let Fi=Y.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&L.update(W,Y,On),(Yr||ke.receiveShadow!==W.receiveShadow)&&(ke.receiveShadow=W.receiveShadow,yt.setValue(F,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Sn.envMapIntensity.value=N.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=cw()),Yr){if(yt.setValue(F,"toneMappingExposure",D.toneMappingExposure),ke.needsLights&&Dx(Sn,Ts),ge&&H.fog===!0&&fe.refreshFogUniforms(Sn,ge),fe.refreshMaterialUniforms(Sn,H,we,He,T.state.transmissionRenderTarget[b.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Gt=E,mn=0;for(let Qi of T.state.lightProbeGridArray)Qi.texture!==null&&(Gt.textures[mn]=Qi.texture,Gt.min[mn]=Qi.boundingBox.min,Gt.max[mn]=Qi.boundingBox.max,Gt.resolution[mn]=Qi.resolution,Gt.intensity[mn]=Qi.intensity,mn++);for(let Qi in Gt)Gt[Qi].length=mn;Sn.probesSH.value=Gt.textures,Sn.probesMin.value=Gt.min,Sn.probesMax.value=Gt.max,Sn.probesResolution.value=Gt.resolution,Sn.probesIntensity.value=Gt.intensity}Ba.upload(F,gp(ke),Sn,nt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ba.upload(F,gp(ke),Sn,nt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&yt.setValue(F,"center",W.center),yt.setValue(F,"modelViewMatrix",W.modelViewMatrix),yt.setValue(F,"normalMatrix",W.normalMatrix),yt.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Gt=H.uniformsGroups;for(let mn=0,Qi=Gt.length;mn<Qi;mn++){let _p=Gt[mn];Se.update(_p,On),Se.bind(_p,On)}}return On}function Dx(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Nx(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(b,N,Y){let H=$e.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),$e.get(b.texture).__webglTexture=N,$e.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let Y=$e.get(b);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,Y=0){ie=b,te=N,X=Y;let H=null,W=!1,ge=!1;if(b){let xe=$e.get(b);if(xe.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(F.FRAMEBUFFER,xe.__webglFramebuffer),Ee.copy(b.viewport),Le.copy(b.scissor),rt=b.scissorTest,pe.viewport(Ee),pe.scissor(Le),pe.setScissorTest(rt),J=-1;return}else if(xe.__webglFramebuffer===void 0)nt.setupRenderTarget(b);else if(xe.__hasExternalTextures)nt.rebindTextures(b,$e.get(b.texture).__webglTexture,$e.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Qe=b.depthTexture;if(xe.__boundDepthTexture!==Qe){if(Qe!==null&&$e.has(Qe)&&(b.width!==Qe.image.width||b.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(b)}}let Ce=b.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ge=!0);let We=$e.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(We[N])?H=We[N][Y]:H=We[N],W=!0):b.samples>0&&nt.useMultisampledRTT(b)===!1?H=$e.get(b).__webglMultisampledFramebuffer:Array.isArray(We)?H=We[Y]:H=We,Ee.copy(b.viewport),Le.copy(b.scissor),rt=b.scissorTest}else Ee.copy(qe).multiplyScalar(we).round(),Le.copy(wt).multiplyScalar(we).round(),rt=kt;if(Y!==0&&(H=z),pe.bindFramebuffer(F.FRAMEBUFFER,H)&&pe.drawBuffers(b,H),pe.viewport(Ee),pe.scissor(Le),pe.setScissorTest(rt),W){let xe=$e.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,Y)}else if(ge){let xe=N;for(let Ce=0;Ce<b.textures.length;Ce++){let We=$e.get(b.textures[Ce]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ce,We.__webglTexture,Y,xe)}}else if(b!==null&&Y!==0){let xe=$e.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xe.__webglTexture,Y)}J=-1};function vp(b){let N=$e.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=$t.textureFormatReadable(b.format),N.__typeReadable=$t.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,Y,H,W,ge,Oe,xe=0){if(!(b&&b.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=$e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ce=Ce[Oe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let We=pe.getBoundFramebuffer(F.READ_FRAMEBUFFER);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ce);try{let Qe=b.textures[xe],gt=Qe.format,ze=Qe.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);let ut=vp(Qe);if(ut.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-H&&Y>=0&&Y<=b.height-W&&F.readPixels(N,Y,H,W,ce.convert(gt),ce.convert(ze),ge)}finally{pe.bindFramebuffer(F.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(b,N,Y,H,W,ge,Oe,xe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=$e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ce=Ce[Oe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(N>=0&&N<=b.width-H&&Y>=0&&Y<=b.height-W){let We=pe.getBoundFramebuffer(F.READ_FRAMEBUFFER);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ce);let Qe=b.textures[xe],gt=Qe.format,ze=Qe.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);let ut=vp(Qe);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,rn),F.bufferData(F.PIXEL_PACK_BUFFER,ge.byteLength,F.STREAM_READ),F.readPixels(N,Y,H,W,ce.convert(gt),ce.convert(ze),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(F.READ_FRAMEBUFFER,We);let zt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Rm(F,zt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,rn),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ge),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(rn),F.deleteSync(zt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(b.image.width*H),ge=Math.floor(b.image.height*H),Oe=N!==null?N.x:0,xe=N!==null?N.y:0;nt.setTexture2D(b,0),pe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Oe,xe,W,ge),pe.unbindTexture()},this.copyTextureToTexture=function(b,N,Y=null,H=null,W=0,ge=0){let Oe,xe,Ce,We,Qe,gt,ze,ut,rn,zt=b.isCompressedTexture?b.mipmaps[ge]:b.image;if(Y!==null)Oe=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,We=Y.min.x,Qe=Y.min.y,gt=Y.isBox3?Y.min.z:0;else{let yt=Math.pow(2,-W);Oe=Math.floor(b.width*yt),xe=Math.floor(b.height*yt),b.isDataArrayTexture?Ce=zt.depth:b.isData3DTexture?Ce=Math.floor(zt.depth*yt):Ce=1,We=0,Qe=0,gt=0}H!==null?(ze=H.x,ut=H.y,rn=H.z):(ze=0,ut=0,rn=0);let Bt=ce.convert(N.format),Fn=ce.convert(N.type),ke;N.isData3DTexture?(nt.setTexture3D(N,0),ke=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(nt.setTexture2DArray(N,0),ke=F.TEXTURE_2D_ARRAY):(nt.setTexture2D(N,0),ke=F.TEXTURE_2D),pe.activeTexture(F.TEXTURE0),pe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),pe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pe.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let qn=pe.getParameter(F.UNPACK_ROW_LENGTH),At=pe.getParameter(F.UNPACK_IMAGE_HEIGHT),Ms=pe.getParameter(F.UNPACK_SKIP_PIXELS),On=pe.getParameter(F.UNPACK_SKIP_ROWS),Ol=pe.getParameter(F.UNPACK_SKIP_IMAGES);pe.pixelStorei(F.UNPACK_ROW_LENGTH,zt.width),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,zt.height),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,We),pe.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,gt);let Yr=b.isDataArrayTexture||b.isData3DTexture,Ts=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let yt=$e.get(b),Sn=$e.get(N),Fi=$e.get(yt.__renderTarget),Gt=$e.get(Sn.__renderTarget);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Fi.__webglFramebuffer),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let mn=0;mn<Ce;mn++)Yr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.get(b).__webglTexture,W,gt+mn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.get(N).__webglTexture,ge,rn+mn)),F.blitFramebuffer(We,Qe,We+Oe,Qe+xe,ze,ut,ze+Oe,ut+xe,F.DEPTH_BUFFER_BIT,F.NEAREST);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||$e.has(b)){let yt=$e.get(b),Sn=$e.get(N);pe.bindFramebuffer(F.READ_FRAMEBUFFER,q),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,$);for(let Fi=0;Fi<Ce;Fi++)Yr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,yt.__webglTexture,W,gt+Fi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,yt.__webglTexture,W),Ts?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Sn.__webglTexture,ge,rn+Fi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Sn.__webglTexture,ge),W!==0?F.blitFramebuffer(We,Qe,We+Oe,Qe+xe,ze,ut,ze+Oe,ut+xe,F.COLOR_BUFFER_BIT,F.NEAREST):Ts?F.copyTexSubImage3D(ke,ge,ze,ut,rn+Fi,We,Qe,Oe,xe):F.copyTexSubImage2D(ke,ge,ze,ut,We,Qe,Oe,xe);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ts?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(ke,ge,ze,ut,rn,Oe,xe,Ce,Bt,Fn,zt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(ke,ge,ze,ut,rn,zt.width,zt.height,Ce,Bt,zt.data):F.texSubImage3D(ke,ge,ze,ut,rn,Oe,xe,Ce,Bt,Fn,zt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ge,ze,ut,Oe,xe,Bt,Fn,zt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ge,ze,ut,zt.width,zt.height,Bt,zt.data):F.texSubImage2D(F.TEXTURE_2D,ge,ze,ut,Oe,xe,Bt,Fn,zt);pe.pixelStorei(F.UNPACK_ROW_LENGTH,qn),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ms),pe.pixelStorei(F.UNPACK_SKIP_ROWS,On),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,Ol),ge===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(ke),pe.unbindTexture()},this.initRenderTarget=function(b){$e.get(b).__webglFramebuffer===void 0&&nt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?nt.setTextureCube(b,0):b.isData3DTexture?nt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?nt.setTexture2DArray(b,0):nt.setTexture2D(b,0),pe.unbindTexture()},this.resetState=function(){te=0,X=0,ie=null,pe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var gi=Uint8Array,Ga=Uint16Array,hw=Int32Array,f0=new gi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),d0=new gi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),uw=new gi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),p0=function(n,e){for(var t=new Ga(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new hw(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},m0=p0(f0,2),g0=m0.b,fw=m0.r;g0[28]=258,fw[258]=28;var x0=p0(d0,0),dw=x0.b,lE=x0.r,dd=new Ga(32768);for(Et=0;Et<32768;++Et)Dr=(Et&43690)>>1|(Et&21845)<<1,Dr=(Dr&52428)>>2|(Dr&13107)<<2,Dr=(Dr&61680)>>4|(Dr&3855)<<4,dd[Et]=((Dr&65280)>>8|(Dr&255)<<8)>>1;var Dr,Et,Yo=(function(n,e,t){for(var i=n.length,r=0,s=new Ga(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new Ga(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Ga(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],f=e-n[r],u=a[n[r]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)o[dd[u]>>l]=c}else for(o=new Ga(i),r=0;r<i;++r)n[r]&&(o[r]=dd[a[n[r]-1]++]>>15-n[r]);return o}),Zo=new gi(288);for(Et=0;Et<144;++Et)Zo[Et]=8;var Et;for(Et=144;Et<256;++Et)Zo[Et]=9;var Et;for(Et=256;Et<280;++Et)Zo[Et]=7;var Et;for(Et=280;Et<288;++Et)Zo[Et]=8;var Et,v0=new gi(32);for(Et=0;Et<32;++Et)v0[Et]=5;var Et;var pw=Yo(Zo,9,1);var mw=Yo(v0,5,1),ud=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Wi=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},fd=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},gw=function(n){return(n+7)/8|0},xw=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new gi(n.subarray(e,t))};var vw=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],qi=function(n,e,t){var i=new Error(e||vw[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,qi),!t)throw i;return i},_w=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new gi(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new gi(r*3));var c=function(qe){var wt=t.length;if(qe>wt){var kt=new gi(Math.max(wt*2,qe));kt.set(t),t=kt}},f=e.f||0,u=e.p||0,h=e.b||0,m=e.l,v=e.d,w=e.m,x=e.n,p=r*8;do{if(!m){f=Wi(n,u,1);var S=Wi(n,u+1,3);if(u+=3,S)if(S==1)m=pw,v=mw,w=9,x=5;else if(S==2){var T=Wi(n,u,31)+257,g=Wi(n,u+10,15)+4,M=T+Wi(n,u+5,31)+1;u+=14;for(var B=new gi(M),D=new gi(19),O=0;O<g;++O)D[uw[O]]=Wi(n,u+O*3,7);u+=g*3;for(var Z=ud(D),z=(1<<Z)-1,q=Yo(D,Z,1),O=0;O<M;){var $=q[Wi(n,u,z)];u+=$&15;var P=$>>4;if(P<16)B[O++]=P;else{var te=0,X=0;for(P==16?(X=3+Wi(n,u,3),u+=2,te=B[O-1]):P==17?(X=3+Wi(n,u,7),u+=3):P==18&&(X=11+Wi(n,u,127),u+=7);X--;)B[O++]=te}}var ie=B.subarray(0,T),J=B.subarray(T);w=ud(ie),x=ud(J),m=Yo(ie,w,1),v=Yo(J,x,1)}else qi(1);else{var P=gw(u)+4,E=n[P-4]|n[P-3]<<8,I=P+E;if(I>r){l&&qi(0);break}o&&c(h+E),t.set(n.subarray(P,I),h),e.b=h+=E,e.p=u=I*8,e.f=f;continue}if(u>p){l&&qi(0);break}}o&&c(h+131072);for(var re=(1<<w)-1,Ee=(1<<x)-1,Le=u;;Le=u){var te=m[fd(n,u)&re],rt=te>>4;if(u+=te&15,u>p){l&&qi(0);break}if(te||qi(2),rt<256)t[h++]=rt;else if(rt==256){Le=u,m=null;break}else{var ee=rt-254;if(rt>264){var O=rt-257,_e=f0[O];ee=Wi(n,u,(1<<_e)-1)+g0[O],u+=_e}var Ne=v[fd(n,u)&Ee],He=Ne>>4;Ne||qi(3),u+=Ne&15;var J=dw[He];if(He>3){var _e=d0[He];J+=fd(n,u)&(1<<_e)-1,u+=_e}if(u>p){l&&qi(0);break}o&&c(h+131072);var we=h+ee;if(h<J){var tt=s-J,tn=Math.min(J,we);for(tt+h<0&&qi(3);h<tn;++h)t[h]=i[tt+h]}for(;h<we;++h)t[h]=t[h-J]}}e.l=m,e.p=Le,e.b=h,e.f=f,m&&(f=1,e.m=w,e.d=v,e.n=x)}while(!f);return h!=t.length&&a?xw(t,0,h):t.subarray(0,h)};var yw=new gi(0);var bw=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&qi(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},ww=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Lh(n,e){var t=bw(n);return t+8>n.length&&qi(6,"invalid gzip data"),_w(n.subarray(t,-8),{i:2},e&&e.out||new gi(ww(n)),e&&e.dictionary)}var Sw=typeof TextDecoder<"u"&&new TextDecoder,Mw=0;try{Sw.decode(yw,{stream:!0}),Mw=1}catch{}async function dr(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let c=await a.blob();return clearTimeout(r),c}let o=[],l=a.body.getReader();for(;;){let{done:c,value:f}=await l.read();if(c)break;s(),o.push(f)}return clearTimeout(r),new Blob(o,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(o=>setTimeout(o,500*t))}}}function Dh(n){let e=document.querySelector("#load");e.classList.remove("gone"),e.innerHTML=`<p>${n}</p>`,e.style.pointerEvents="auto",e.onclick=()=>location.reload()}ft.enabled=!1;var Nr=document.querySelector("canvas"),In=(()=>{try{return new Ch({canvas:Nr,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw Dh("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();In.outputColorSpace=Ps;var Rt=new bo,be=new Xn(66,.5,.012,60);be.rotation.order="YXZ";Rt.add(be);var xi=(n=0,e=0,t=0)=>new V(n,e,t),Pe={lamp:{value:xi()},corr:{value:xi()},moon:{value:xi()},tube:{value:xi()},spill:{value:xi()},amb:{value:xi()},lampAt:{value:xi(1.162,1.07,.292)},torchAt:{value:xi()},torchTo:{value:xi(0,0,-1)},torch:{value:0},time:{value:0},eye:{value:xi()},feet:{value:new V(-3,-3,0)},gap:{value:0},sil:{value:new V(9,0,.1)},glow:{value:xi(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},dawn:{value:0},away:{value:xi(1,1,0)},res:{value:new V(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},Uh=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare;
`,Fh=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.22,.86,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.052-.03*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,Oh=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
#ifdef MORPH
in vec3 pos2,nor2;uniform float blend;
#endif
#ifdef RAVI
uniform vec3 eyeMid,neck;
uniform mat3 faceAxes;
uniform vec4 expression,gesture;
uniform vec2 gaze,focus;
out vec3 features;
#endif
out vec3 P,N,O;out vec2 T;out vec4 S;
void main(){vec3 p=position,n=normal;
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
p+=upFace*front*corners*.004*expression.w;
#ifdef RAVI_SIT
// Lower the forearm from the elbow. Taper into the sleeve, leaving the thigh still.
float arm=smoothstep(.29,.355,p.z)*smoothstep(.31,.475,p.y)*smoothstep(.015,.17,p.x);
float angle=arm*gesture.x;
mat2 bend=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
vec2 elbow=vec2(.04,.36);
p.xy=elbow+bend*(p.xy-elbow);n.xy=bend*n.xy;
float weight=smoothstep(.51,.625,position.y)*(1.-smoothstep(.30,.335,position.z));
#elif defined(RAVI_FALLEN)
float weight=smoothstep(.59,.73,p.y)*(1.-smoothstep(.125,.23,p.x));
float handWeight=smoothstep(.20,.38,p.x)*smoothstep(.69,.86,p.y);
p+=handWeight*vec3(.021,.032,.012)*gesture.y;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,Tw=Uh+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Fh+`
#ifdef RAVI
in vec3 features;
uniform vec4 expression;
#endif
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
#ifdef RAVI
  // Soften the hard point light on skin. Retain darker eye sockets and lip edges.
  float cheek=length(features.xy*vec2(.96,.72));
  float face=smoothstep(-.05,.01,features.z)*(1.-smoothstep(.068,.1,cheek));
  vec2 socket=vec2(abs(features.x)-.029,features.y);
  float shade=1.-smoothstep(.007,.026,length(socket*vec2(.77,1.18)));
  float mouth=abs(features.y+.065+.005*expression.y-.002*expression.w*smoothstep(.005,.021,abs(features.x)));
  float lip=(1.-smoothstep(.001,.0035+.004*expression.y,mouth))*(1.-smoothstep(.012,.025,abs(features.x)));
  col*=1.-face*(.37*shade+.69*lip);
  col*=vec3(.87,.89,.92);
#ifdef RAVI_FALLEN
  col/=1.+col*vec3(1.5,1.85,2.);
#endif
  col+=vec3(.007,.009,.014)*(.4+.6*max(0.,n.y));
#endif
  // highlights
  float gl=1.-rough;float pw=exp2(2.+gl*8.);vec3 H=normalize(V+toL);float fr=.035+.55*pow(1.-max(0.,dot(bn,V)),5.);
  float k=gl*gl*(pw+2.)*.05;
#if defined(FIG) || defined(RAVI)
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
  o=vec4(grade(col*gain),1.);}`,Aw=Uh+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Fh+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,Ew=Uh+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+Fh+`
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
  o=vec4(grade(c),1.);}`,kh=n=>{let e={};for(let t in Pe)e[t]=Pe[t];return Object.assign(e,n)};function Jn({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:o,out:l=n==="C",hut:c=n==="D"||n==="Q",gain:f=1,probe:u=[.1,.1,.3]}){let h={};i&&(h.FLOOR=1),r&&(h.FIG=1),s&&(h.VCOL=1),a&&(h.PIC=1),o&&(h.MORPH=1),l&&(h.OUT=1),c&&(h.HUT=1),n==="Q"&&(h.HFIG=1);let m=n?Nh[n]:{};return new Pr({glslVersion:os,vertexShader:Oh,fragmentShader:Tw,defines:h,side:Zn,uniforms:kh({tCol:{value:e||m.col||null},tL1:{value:m.l1||null},tL2:{value:m.l2||null},live:{value:t},gain:{value:f},pic:{value:0},blend:{value:0},probe:{value:xi(...u)}})})}var Rw=()=>new Pr({glslVersion:os,vertexShader:Oh,fragmentShader:Aw,side:Zn,uniforms:kh({})}),Jo=n=>new Pr({glslVersion:os,vertexShader:Oh,fragmentShader:Ew,side:Zn,uniforms:kh({side:{value:n}})}),Bs=(n,e={},t={})=>new Pr({glslVersion:os,vertexShader:Oh,fragmentShader:Uh+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Fh+n,side:Zn,uniforms:kh(e),...t}),Nh={};function y0(n,e){return dr(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new Cn(t);return i.flipY=!1,i.colorSpace=Ri,i.anisotropy=4,i.needsUpdate=!0,i})}function b0(n){let e=new es(n);return e.colorSpace=Ri,e.anisotropy=8,e.minFilter=cr,e}function Cw(){let e=new Uint8Array(1048576),t=(()=>{let f=7;return()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296})(),i=f=>{let u=Float32Array.from({length:f*f},t);return(h,m,v=f)=>{h*=f,m*=v;let w=Math.floor(h),x=Math.floor(m),p=h-w,S=m-x;p=p*p*(3-2*p),S=S*S*(3-2*S);let P=(E,I)=>u[(E%f+f)%f+(I%v+v)%v*f];return(P(w,x)*(1-p)+P(w+1,x)*p)*(1-S)+(P(w,x+1)*(1-p)+P(w+1,x+1)*p)*S}},r=i(8),s=i(31),a=i(97),o=i(211),l=i(256);for(let f=0,u=0;f<512;f++)for(let h=0;h<512;h++,u+=4){let m=h/512,v=f/512,w=s(m,v)*.16+a(m,v)*.4+o(m,v)*.44;e[u]=255*Math.min(1,Math.max(0,.5+(w-.5)*1.5+(r(m,v)-.5)*.1));let x=Math.sin(h*Math.PI/2+(f>>1)%2*1.57)*.22+Math.sin(f*Math.PI/2)*.22;e[u+1]=255*Math.min(1,Math.max(0,.5+x+(a(m,v)-.5)*.5+(s(m,v)-.5)*.3)),e[u+2]=255*Math.min(1,Math.max(0,.5+(o(m,v)-.5)*.5+(l(m,v,16)-.5)*.4+(a(m,v)>.84?.3:0))),e[u+3]=255*Math.min(1,Math.max(0,.5+(l(m,v,8)-.5)*.9+(o(m,v,13)-.5)*.5))}let c=new Da(e,512,512,mi);return c.wrapS=c.wrapT=Ea,c.minFilter=cr,c.magFilter=Rn,c.generateMipmaps=!0,c.needsUpdate=!0,c}var he={},Ur={};function Ci(n,e,t,i,r){let s=new ar;return s.setAttribute("position",new Mn(n,3)),s.setAttribute("normal",e instanceof Int8Array?new Mn(e,4,!0):new Mn(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new Mn(t,2,!0):new Mn(t,2)),i&&s.setAttribute("prop",new Mn(i,4,!0)),s.setIndex(new Mn(r,1)),s}var w0=n=>n[0]===31&&n[1]===139?Lh(n):n;function S0(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let o=new Uint16Array(t,s+a.pos,a.nv*4),l=new Float32Array(a.nv*3);for(let u=0;u<a.nv;u++)for(let h=0;h<3;h++)l[u*3+h]=a.min[h]+o[u*4+h]/65535*a.ext[h];let c=Ci(l,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni)),f=new dt(c,e(a));f.name=a.name,f.position.set(...a.pivot),f.matrixAutoUpdate=!0,Rt.add(f),he[a.name]=f}return r}async function M0(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([dr(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp"].map(r=>y0(n+r,e))]);return Nh.D={col:i[0],l1:i[1],l2:i[2]},Nh.Q={col:i[3]},S0(w0(new Uint8Array(t)),r=>Jn({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}var _0={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function T0(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";Pe.tDet.value=Cw();let s=dr(r+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),w0(new Uint8Array(l)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([l,c,f])=>{let u=await y0(r+f,i);(Nh[l]||={})[c]=u}));let o=S0(await s,l=>l.name in _0?Bs(`void main(){o=vec4(grade(${_0[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?Bs("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):Rw():Jn({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)Ur[l]=o.pics[l]}function vn(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),l=new Uint8Array(r*4).fill(255),c=[];for(let f=0,u=0;f<=i;f++)for(let h=0;h<=t;h++,u++)s.set([(h/t-.5)*n,(.5-f/i)*e,0],u*3),a.set([0,0,1],u*3),o.set([h/t,1-f/i],u*2),f<i&&h<t&&c.push(u,u+t+1,u+1,u+1,u+t+1,u+t+2);return Ci(s,a,o,l,new Uint16Array(c))}function A0(n,e){let t=e.rot,i=new Ut().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var st={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function Ha(){let n=innerWidth,e=innerHeight;In.setPixelRatio(st.scale),In.setSize(n,e,!1),be.aspect=n/e,be.userData.wide=n>e,Pe.res.value.set(In.domElement.width,In.domElement.height,1),be.updateProjectionMatrix()}function E0(n){if(n>.2||st.lock)return;st.ms+=(n*1e3-st.ms)*.06,st.fps=1e3/st.ms;let e=st.half?36:21.5,t=Math.abs(st.ms-33.3)<1.6;if(st.ms>e){if(st.good=0,++st.bad<46)return;if(st.bad=0,t&&st.step?.at30){st.scale=st.step.scale,st.half=!0,st.step=null,Ha();return}st.scale>.95?(st.step={scale:st.scale,at30:t},st.scale=Math.max(.9,st.scale*.84),Ha()):st.half||(st.half=!0,st.ms=33)}else st.bad=0,!st.half&&st.ms<17.4&&st.scale<st.max&&++st.good>600&&(st.good=0,st.scale=Math.min(st.max,st.scale*1.1),Ha())}function R0(){Object.assign(st,{half:!1,bad:0,good:0,ms:16,step:null})}var{sin:pr,cos:vE,PI:Fr,abs:pd,min:C0,max:Bh,exp:zs,hypot:md,atan2:I0,asin:P0,sqrt:_E}=Math,lt=(n,e=0,t=1)=>Bh(e,C0(t,n)),St=n=>(n=lt(n),n*n*(3-2*n)),mr=(n,e,t)=>n+(e-n)*t,vt={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[.5,.5,.5],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},gd=n=>I0(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),xd=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return P0(e[1]/md(...e))},R={at:"cover",p:new V(...vt.cover.p),yaw:gd(vt.cover),pitch:xd(vt.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new V,lock:0,stepped:0},L0=(n,e)=>{let t=(n-e)%(2*Fr);return e+(t>Fr?t-2*Fr:t<-Fr?t+2*Fr:t)};function Vt(n,e){if(R.at===n&&R.t>=1)return R.ox*=.999,Promise.resolve(!0);R.glance=null;let t=vt[n],i=R.p.clone(),r=new V(...t.p),s=md(i.x-r.x,i.z-r.z),a=R.yaw+R.ox,o=L0(gd(t),a);if(R.from={a:i,b:r,yaw:a,pitch:R.pitch+R.oy,y1:o,p1:xd(t),mid:null,d:s,fov:R.fov,f1:t.fov||0},t.hut)t.mid&&(R.from.mid=new V(...t.mid));else if(i.z<-.3!=r.z<-.3)R.from.mid=new V(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let l=i.clone().lerp(r,.5);l.x=mr(l.x,.1,Bh(i.z,r.z)>1.9?.9:.25),l.y=Bh(i.y,r.y,1.5),R.from.mid=l}return R.dur=e||lt(.55+s*.62,.6,t.out?3.6:3),R.t=0,R.at=n,R.ox=R.oy=R.vx=R.vy=0,R.stepped=0,R.onArrive?.(!1),new Promise(l=>R.onArrive=l)}function vd(n,e){let t=1.55/innerHeight*1.25;R.vx=n*t,R.vy=e*t,R.ox+=R.vx,R.oy+=R.vy}function en(n,e,t,i=1){let[r,s,a]=vt[R.at].look,o=r<5,l=L0(I0(-(n-R.p.x),-(t-R.p.z)),R.yaw+R.ox)-R.yaw,c=P0(lt((e-R.p.y)/md(n-R.p.x,e-R.p.y,t-R.p.z),-1,1))-R.pitch;o&&(l=lt(l,-r*.8,r*.8),c=lt(c,-a*.8,s*.8)),R.glance={yaw:l,pitch:c,k:i,t:o?1.2:3}}function D0(n){let e=vt[R.at];if(R.phase+=n,R.t<1){let p=R.from;R.t=C0(1,R.t+n/R.dur);let S=St(R.t);if(p.mid){let E=1-S;R.p.set(0,0,0).addScaledVector(p.a,E*E).addScaledVector(p.mid,2*E*S).addScaledVector(p.b,S*S)}else R.p.lerpVectors(p.a,p.b,S);let P=St(R.t*(p.mid?1.05:1.25));if(R.yaw=mr(p.yaw,p.y1,P),R.pitch=mr(p.pitch,p.p1,St(R.t*1.1-.1))-(p.d>1?.1*pr(Fr*R.t):0),R.fov=mr(p.fov,p.f1,S),p.d>.8){let E=Bh(1,Math.round(p.d/.68)),I=R.t*E;R.bob=pr(Fr*(I%1))*.026*pr(Fr*lt(R.t*1.15)),Math.floor(I)>R.stepped&&(R.stepped=Math.floor(I),R.onStep?.())}if(R.t===1){let E=R.onArrive;R.onArrive=null,R.bob=0,E?.(!0)}}if(R.glance&&(R.glance.t-=n)<0&&(R.glance=null),R.glance&&!R.grab){let p=R.glance,S=1-zs(-n*2.6*p.k);R.ox+=(p.yaw-R.ox)*S,R.oy+=(p.pitch-R.oy)*S,pd(p.yaw-R.ox)<.03&&(R.glance=null)}if(R.grab)R.glance=null;else{R.ox+=R.vx*n*60*.9,R.oy+=R.vy*n*60*.9;let p=zs(-n*5.2);R.vx*=p,R.vy*=p}let[t,i,r]=e.look,s=1-zs(-n*9),a=t<5?-r:-r-R.pitch,o=t<5?i:i-R.pitch;if(t<5&&pd(R.ox)>t&&(R.ox=mr(R.ox,Math.sign(R.ox)*t,s)),R.oy>o&&(R.oy=mr(R.oy,o,s)),R.oy<a&&(R.oy=mr(R.oy,a,s)),t<5){let p=zs(-n*(R.grab?0:.9));R.ox*=p,R.oy*=p}let l=R.breath,c=R.phase,f=pr(c*1.45)*l,u=pr(c*.61+1)*.6+pr(c*.37)*.4;R.shake*=zs(-n*4.2),R.jolt*=zs(-n*7),R.roll+=(R.rollTo-R.roll)*(1-zs(-n*3));let h=R.shake,m=R.yaw+R.ox+.0065*u+h*.02*pr(c*47),v=R.pitch+R.oy+.0042*f+h*.024*pr(c*53)-R.jolt*.03;be.position.copy(R.p).add(R.extra),be.position.y+=.0042*f-R.bob+h*.006*pr(c*61),be.position.x+=.004*u+pr(Fr*R.stepped)*R.bob,be.rotation.set(v,m,R.roll+.004*u-R.vx*.22,"YXZ");let w=be.aspect>1,x=R.fov||(w?48:lt(66+(.46-be.aspect)*60,60,74));w&&R.fov&&(x=R.fov*.8),pd(be.fov-x)>.01&&(be.fov=x,be.updateProjectionMatrix()),be.updateMatrixWorld(),Pe.eye.value.copy(be.position)}function vi(n){let e=vt[n];R.at=n,R.t=1,R.p.set(...e.p),R.yaw=gd(e),R.pitch=xd(e),R.ox=R.oy=R.vx=R.vy=R.bob=0,R.fov=e.fov||0,R.roll=R.rollTo=0,R.glance=null,R.onArrive=null,R.extra.set(0,0,0)}var Dt={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new V(0,.4,1),q:new Wt,tips:{},tap:0},Xi,hs,ls;async function k0(){let n=new Uint8Array(await(await dr("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=Lh(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);ls=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=ls.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(ls.poses.length*i*6/4)*4+i*4,ls.tri*3),Xi={},hs={},ls.poses.forEach((l,c)=>{let f=new Int16Array(e,s+c*i*6,i*3),u=new Float32Array(i*3),h=new Float32Array(i*3);for(let m=0;m<i*3;m++)u[m]=f[m]/32767*ls.scale;for(let m=0;m<r.length;m+=3){let v=r[m]*3,w=r[m+1]*3,x=r[m+2]*3,p=u[w]-u[v],S=u[w+1]-u[v+1],P=u[w+2]-u[v+2],E=u[x]-u[v],I=u[x+1]-u[v+1],T=u[x+2]-u[v+2],g=S*T-P*I,M=P*E-p*T,B=p*I-S*E;for(let D of[v,w,x])h[D]+=g,h[D+1]+=M,h[D+2]+=B}for(let m=0;m<i*3;m+=3){let v=Math.hypot(h[m],h[m+1],h[m+2])||1;h[m]/=v,h[m+1]/=v,h[m+2]/=v}Xi[l]=u,hs[l]=h});let a=new Uint8Array(e,s+Math.ceil(ls.poses.length*i*6/4)*4,i*4);[a,r]=Iw(a,r),i=a.length/4;let o=Ci(Xi.relax.slice(),hs.relax.slice(),new Float32Array(i*2),a,r);Dt.mesh=new dt(o,Jn({vcol:!0,live:1,probe:[.12,.08,.3]})),Dt.mesh.frustumCulled=!1,Dt.mesh.visible=!1,Dt.tips=ls.tips,Rt.add(Dt.mesh)}function Iw(n,e){let t=n.length/4,i=Xi.relax,r=new Map,s=new Int32Array(t),a=new Map,o=[];for(let p=0;p<t;p++){let S=[0,1,2].map(P=>Math.round(i[p*3+P]*2e4)).join();r.has(S)||r.set(S,p),s[p]=r.get(S)}for(let p=0;p<e.length;p+=3)for(let S=0;S<3;S++){let P=e[p+S],E=e[p+(S+1)%3],I=s[P]<s[E]?s[P]+"_"+s[E]:s[E]+"_"+s[P];a.has(I)?a.set(I,null):a.set(I,[P,E])}let l=[...a.values()].filter(Boolean),c=Math.max(...l.map(([p])=>i[p*3+2]));l=l.filter(([p,S])=>i[p*3+2]>c-.05&&i[S*3+2]>c-.05);let f=[...new Set(l.flat())],u=new Map(f.map((p,S)=>[p,S])),h=f.length,m=[[.1,1.12],[.62,1.7]],v=t+h*m.length,w=[...e];l.forEach(([p,S])=>{let P=[p,S],E=I=>I;m.forEach((I,T)=>{let g=D=>t+T*h+u.get(D),M=T?t+(T-1)*h+u.get(p):p,B=T?t+(T-1)*h+u.get(S):S;w.push(B,M,g(p),B,g(p),g(S))})});for(let p in Xi){let S=new Float32Array(v*3),P=new Float32Array(v*3),E=[0,0,0];S.set(Xi[p]),P.set(hs[p]);for(let I of f)for(let T=0;T<3;T++)E[T]+=Xi[p][I*3+T]/h;m.forEach(([I,T],g)=>f.forEach((M,B)=>{let D=(t+g*h+B)*3;for(let O=0;O<3;O++)S[D+O]=E[O]+(Xi[p][M*3+O]-E[O])*(O<2?T:0)+(O===2?I:0),P[D+O]=hs[p][M*3+O]})),Xi[p]=S,hs[p]=P}let x=new Uint8Array(v*4);return x.set(n),m.forEach((p,S)=>f.forEach((P,E)=>x.set(n.subarray(P*4,P*4+4),(t+S*h+E)*4))),[x,new Uint16Array(w)]}var N0=new V,$o=new V,cs=new V,U0=new Ut,Vs=new V,F0=new V,zh=new Wt,O0=new V;function _n(n,e,t="i"){Dt.mesh&&(Dt.pose!==e&&(Pw(),Dt.pose=e,Dt.blend=0),Dt.target=n,Dt.tip=t,!Dt.on&&Dt.k<.02&&(Dt.k=0,Dt.fresh=!0),Dt.on=!0)}Dt.gripPose=()=>({p:Xi.grip,n:hs.grip});var Yi=()=>{Dt.on=!1},Vh,_d;function Pw(){let n=Dt.mesh.geometry;Vh=n.attributes.position.array.slice(),_d=n.attributes.normal.array.slice()}function B0(n){let e=Dt;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&Vh){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,o=a.attributes.position.array,l=a.attributes.normal.array,c=Xi[e.pose],f=hs[e.pose],u=e.blend*e.blend*(3-2*e.blend);for(let h=0;h<o.length;h++)o[h]=Vh[h]+(c[h]-Vh[h])*u,l[h]=_d[h]+(f[h]-_d[h])*u;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();Vs.copy(t.at),O0.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(be.matrixWorld),t.arm?cs.copy(t.arm):cs.copy(O0).sub(Vs),cs.normalize(),$o.copy(t.up||be.up),$o.addScaledVector(cs,-$o.dot(cs)).normalize(),N0.crossVectors($o,cs),U0.makeBasis(N0,$o,cs),zh.setFromRotationMatrix(U0);let i=e.tips[e.pose][e.tip];F0.set(i[0],i[1],i[2]).applyQuaternion(zh),Vs.sub(F0);let r=1-e.k;Vs.addScaledVector(cs,r*.34+e.tap*.035),Vs.y-=r*.16,e.fresh&&(e.pos.copy(Vs),e.q.copy(zh),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(Vs,s),e.q.slerp(zh,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var Lw={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},V0=[],G0=()=>Promise.all(["photo","photo_alone"].map(async(n,e)=>{V0[e]=await createImageBitmap(await dr(`assets/${n}.jpg`))})),H0=()=>Promise.all(Object.entries(Lw).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),z0=11,Xt=()=>(z0=Math.imul(z0,1664525)+1013904223>>>0)/4294967296,Xh="#1b2450";var Wh="#8c2420";function Wa(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=Xt()*n,c=Xt()*e,f=(.05+Xt()*.3)*n,u=s.createRadialGradient(l,c,0,l,c,f);u.addColorStop(0,`rgba(${Xt()<.5?"96,70,36":"225,215,185"},${.05*i})`),u.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=u,s.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)s.fillStyle=`rgba(80,55,30,${Xt()*.22})`,s.beginPath(),s.arc(Xt()*n,Xt()*e,Xt()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function Xe(n,e,t,i,r,s="lee",a=Xh,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(s==="form"?0:(Xt()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let l=0;for(let c of e.split(" "))n.globalAlpha=.82+Xt()*.18,n.fillText(c,l,(Xt()-.5)*r*.07),l+=n.measureText(c+" ").width}n.restore()}var Ii=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function qh(n,e,t,i,r=Xh,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(Xt()+.3)+(a/9%s-s/2)*2);n.stroke()}function Gs(n,e,t,i=1,r=Xh,s=1){n.save(),n.translate(e,t),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let a=Math.min(1,i*2.6),o=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*a,-2+20*a),o&&n.lineTo(-5+33*o,18-46*o),n.stroke(),n.restore()}var Pn=768,Ko=1040,bd=[Pn,Ko],Dw=["CHIN K. S.","GOH B. H.","HAFIZ B. RAHMAN","LEE W. M.","LIM T. K.","RAVI S/O CHANDRAN","TAN J. W.","WEE C. H."],Or=n=>330+n*62;function Qo(n,e,t=!0){let[i,r]=Wa(Pn,Ko);if(t)for(let s of[Pn*.3,Pn*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return Xe(r,n,56,122,40,"form","#22262c"),Xe(r,e,56,164,25,"form","#3b3f45"),Ii(r,50,182,Pn-50,182,4),[i,r]}function W0(n=[],e=!1){let[t,i]=Qo("STRENGTH STATE","BUNK 44    A COY    INF TRG DEPOT, P. TEKONG");return Xe(i,"DATE",56,232,24,"form","#3b3f45"),Xe(i,e?"29 Aug 96":"28 Aug 96",134,232,36),Xe(i,e?"FIRST PARADE":"LAST PARADE",400,232,24,"form","#3b3f45"),Xe(i,e?"0600 h":"2230 h",582,232,36),Xe(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),Xe(i,"PRESENT",596,282,23,"form","#3b3f45"),Dw.forEach((r,s)=>{Ii(i,50,Or(s)+18,Pn-50,Or(s)+18,1.5,"rgba(40,50,60,.35)"),Xe(i,s+1+"",66,Or(s),29,"form","#22262c"),Xe(i,"REC "+r,126,Or(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,Or(s)-32,40,40)}),Ii(i,50,840,Pn-50,840,4),Xe(i,"STRENGTH",56,898,28,"form","#22262c"),Xe(i,"PRESENT",300,898,28,"form","#22262c"),Xe(i,"ABSENT",540,898,28,"form","#22262c"),Xe(i,"8",212,902,50),Xe(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),Ii(i,250,984,Pn-60,984,1.5),Xe(i,"Lee W. M.",270,974,42),n.forEach((r,s)=>r&&Gs(i,650,Or(s)-12)),t}var wd=(n,e,t,i,r,s,a)=>e.forEach(o=>{if(o){let[l,...c]=Array.isArray(o)?o:[o];if(Xe(n,l,60,t,r,i,a),c[0]==="x"){n.font=`${r}px b${i}`;let f=n.measureText(l).width;qh(n,56,t-r*.28,f,a),qh(n,60,t-r*.18,f-10,a,3)}}t+=s});function Yh(n,e,t=!1,i=!1){let[r,s]=Qo("OCCURRENCES","28 AUG 96    DUTY RECRUIT: LEE W. M.");for(let c=0;c<12;c++)Ii(s,50,250+c*62,Pn-50,250+c*62,1.2,"rgba(60,80,110,.3)");let l=["2230  Last parade. 8 present.","2240  Lights out.",...{missed:["2315  Phone. Did not pick up."],cut:["2315  Phone. I hung up."],ravi:["2315  Ravi called."],soon:["2315  Ravi called. Asked if","I sent help. I said soon."],old:["2315  Phone. Ravi. \u201CI\u2019m still at","the range.\u201D I put it down."]}[e||(n==="range"?"missed":"old")].map(c=>t?c:[c,"x"])];return t||l.push("2316  Wrong number."),!t&&!i&&l.push("0000  All asleep.","0100  All asleep."),wd(s,l,244,"lee",37,62,Xh),r}function q0(){let[n,e]=Qo("OCCURRENCES","19 NOV 94    DUTY RECRUIT: YEO H. L.");for(let t=0;t<12;t++)Ii(e,50,250+t*62,Pn-50,250+t*62,1.2,"rgba(60,80,110,.3)");wd(e,["0205  Knocking. Third door only.","0206  Said he is Ahmad.","0207  Opened for him."],244,"yeo",27,62,"#1c1c28");for(let t=0;t<6;t++)Xe(e,"0600  Strength 8. Present 8.",60,244+62*(4+t),44,"faizal","#1c1c28",0);return Xe(e,"Ahmad was warded that night. \u2014 Sgt",120,950,40,"ravi",Wh,-.05),n}function X0(){let[n,e]=Qo("OCCURRENCES","03 MAR 95    DUTY RECRUIT: FAIZAL B. OSMAN");for(let t=0;t<12;t++)Ii(e,50,250+t*62,Pn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return wd(e,["0150  Phone. My buddy\u2019s voice.","0210  Knocking. The same voice.","0215  It only says what it has","          heard somebody say.","0230  Counted. Book 8, beds 7.","          I marked him present.","          He was not.","0240  Rubbed it out. Wrote 7.","0240  Knocking stopped.","","Whoever reads this, count."],244,"faizal",50,62,"#22222c"),n}function jo(n="OCCURRENCES",e="29 AUG 96    BUNK 44"){let[t,i]=Qo(n,e);for(let r=0;r<12;r++)Ii(i,50,250+r*62,Pn-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function Y0(){let[n,e]=Wa(Pn,Ko,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(Xt()*Pn,Xt()*Ko,1+Xt()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),Xe(e,"STRENGTH BOOK",208,630,44,"form","#22262c"),Xe(e,"A COY",160,700,27,"form","#3b3f45"),Xe(e,"P. TEKONG",430,700,27,"form","#3b3f45"),Xe(e,"From  Jan 94",160,768,40),Xe(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",Pn/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",Pn/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${Xt()*.7})`,e.beginPath(),e.ellipse(Xt()*Pn,Xt()*Ko*.5,Xt()*9,Xt()*3,Xt()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var Zi=(n,e,t,i,r=1)=>{let[s,a]=Wa(n,e,t,r);return i(a,n,e),s},yn={p_orders:n=>Zi(512,708,"#d2ccb8",(e,t)=>{Xe(e,"STANDING ORDERS",60,70,43,"form","#20242a"),Xe(e,"DUTY RECRUIT",130,112,34,"form","#20242a"),Ii(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Third door stays bolted","   after lights out.","3. Answer the phone by","   the third ring.","4. No names through a","   closed door.",n?"5. THE BEDS MUST AGREE":"5. THE BOOK MUST AGREE",n?"   WITH THE BOOK.":"   WITH THE BEDS."])Xe(e,r,36,i,31,"form","#262a30"),i+=53;Ii(e,86,i-40,470,i-40,4,Wh)}),p_card:()=>Zi(512,711,"#d8d2bd",(n,e)=>{Xe(n,"TELEPHONE",120,84,50,"form",Wh),Ii(n,30,112,e-30,112,4),[["COY OFFICE",2],["MEDICAL",4],["RANGE HUT",5],["GUARDROOM",9]].forEach(([t,i],r)=>{Xe(n,t,40,220+r*118,47,"form","#22262c"),Xe(n,i+"",418,226+r*118,72,"form","#22262c"),Ii(n,30,250+r*118,e-30,250+r*118,2)})}),p_calendar:()=>Zi(400,600,"#ddd6c2",(n,e)=>{n.fillStyle="#7d1f1b",n.fillRect(0,0,e,96),n.fillStyle="#e8dcbc",n.font="44px bform",n.textAlign="center",n.fillText("AUGUST 1996",e/2,66),n.fillStyle="#1d1d1d",n.font="250px bform",n.fillText("28",e/2,350),n.font="44px bform",n.fillText("WEDNESDAY",e/2,430),n.fillStyle=Wh,n.font="38px serif",n.fillText("\u4E03\u6708\u5341\u4E94",e/2,500),n.fillText("\u4E2D\u5143\u7BC0",e/2,552),n.textAlign="left"}),p_nameRavi:()=>Hh("REC RAVI"),p_nameLee:()=>Hh("REC LEE W M"),p_bunk1:()=>Hh("LEE"),p_bunk2:()=>Hh("RAVI"),p_torch:()=>Zi(384,82,"#b9ae8c",n=>Xe(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>Zi(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>Gh(44),p_out42:()=>Gh(42),p_out43:()=>Gh(43),p_out44:()=>Gh(44),p_str42:()=>yd(42,"7","1"),p_str43:()=>yd(43,"8","-"),p_str44:()=>yd(44,"8","-"),p_note:()=>Zi(512,512,"#d9cf6f",(n,e)=>{["Lee","If I\u2019m late on Sat,","pick up the cake.","Receipt in my wallet.","Don\u2019t let Amma pay","you back!"].forEach((t,i)=>Xe(n,t,40,78+i*74,i?53:62,"ravi","#1c2a5c")),Xe(n,"Ravi",350,494,46,"ravi","#1c2a5c")},.5),p_birthday:()=>Zi(360,504,"#d7b9a8",(n,e)=>{n.fillStyle="#8d2f42";for(let t=0;t<9;t++)n.beginPath(),n.ellipse(180+Math.cos(t*.7)*74,170+Math.sin(t*.7)*74,36,22,t*.7,0,7),n.fill();n.fillStyle="#d6a044",n.beginPath(),n.arc(180,170,40,0,7),n.fill(),Xe(n,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),Xe(n,"Amma",128,396,64,"ravi","#5b1f2c"),Xe(n,"Home on Sunday. I promise.",40,462,34,"ravi","#1c2a5c")},.5),p_cig:()=>Zi(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},Gh=n=>Zi(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),yd=(n,e,t)=>Zi(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["STRENGTH","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(s,34,l),i.fillRect(34,l+26,r-68,2),Xe(i,a,262,l+8,78,"lee","#e9e6da")}),t==="1"&&Xe(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(Xt()*r,100+Xt()*340),i.rotate(-.4+Xt()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),Hh=n=>Zi(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function Z0(){let[n,e]=Wa(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}function J0(){let[n,e]=Wa(512,512,"#141312",.3);e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.fillStyle="#17120e",e.textAlign="center",e.textBaseline="middle",e.font="58px bform";for(let t=0;t<10;t++){let i=us(t);e.fillText((t+1)%10,Math.cos(i)*172,-Math.sin(i)*172+4)}return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}var us=n=>(62+n*29.5)*Math.PI/180;function $0(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=us(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=us(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var Ji=n=>b0(n);function K0(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function Q0(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+Xt()*.3})`,e.fillRect(0,t,64,1);return n}function Zh(n){let[e,t]=Wa(360,522,"#e4dfd0",.4),i=V0[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),Xe(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var Rd={};yp(Rd,{V:()=>Ae,W:()=>_,book:()=>De,build:()=>Td,closeBook:()=>Ow,dialAt:()=>al,dialPoint:()=>Ed,fig:()=>Yt,flip:()=>zr,hitBox:()=>ms,holdPencil:()=>Js,onPlane:()=>ps,pagePoint:()=>Ya,pages:()=>ds,pic:()=>Ft,rayAt:()=>si,screen:()=>qw,track:()=>iu,update:()=>Ad});var{sin:Kt,cos:ii,PI:ri,abs:sl,min:qa,max:Br,exp:Vn,atan2:Nw,hypot:ng}=Math,Ae=(n,e,t)=>new V(n,e,t),_={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},Ft={},tl={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},De={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function Ln(n,e,t,i=1,r=!1){let s=Ur[n],a=new dt(vn(s.w,s.h),Jn({tex:Ji(e),pic:!0,live:i,probe:t,out:r}));return A0(a,s),n==="p_dial"&&a.translateZ(.0032),Rt.add(a),Ft[n]=a,a}var nu=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=Ji(e),this.mesh=new dt(vn(De.w*(i?1.04:1),De.h*(i?1.03:1),1,r),Jn({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(De.x,De.y+.013-t*.0012,De.z-De.h/2),this.mesh.frustumCulled=!1,Rt.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=De.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,o=De.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let c=0;c<=s;c++){let f=c/s,u=this.stiff?this.f*ri*.985:ri*.985*St(lt(this.f*1.7-.7*(1-f)))+l*f*f*3;for(let h=0;h<2;h++)e.position.setXYZ(c*2+h,h?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(c*2+h,0,ii(u),-Kt(u));i+=Kt(u)*a,r+=ii(u)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&De.top===this.i?1:0;t!==(this.l||0)&&(this.l=sl(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-Vn(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-Vn(-e*30)):sl(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-Vn(-e*7.5)),this.bend())}},Ya=(n,e,t=.002)=>Ae(De.x+(n-.5)*De.w,De.y+.013+t,De.z-De.h/2+e*De.h),tu,Zs,ig,rg,qs,fs,Jh,Md,Xs;function Uw(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,o,l,c=0)=>{e.beginPath(),e.ellipse(s,a,o,l,c,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,o=s?-1:1;r(a+3*o,76,31,50,.06*o),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,o])=>r(s,a,o,o*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function iu(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,o,l,c=.3],f)=>{let u=s===3?.2:.125,h=ii(l),m=Kt(l);for(let[v,w]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let x=v*u,p=w*c;e.push(a-x*h+p*m,.003+f*2e-5,o+x*m+p*h),t.push(0,1,0),i.push((s+.5+v*.98)/4,.5+w)}r.push(f*4,f*4+1,f*4+2,f*4,f*4+2,f*4+3)}),Xs.geometry.dispose(),Xs.geometry=Ci(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),Xs.visible=n.length>0}function Fw(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,o)=>{let l=e.createRadialGradient(r,s,0,r,s,a);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new dt(vn(.78,1.05),new Ds({map:new es(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-ri/2,i.visible=!1,Rt.add(i),i}function Td(){let n=new dt(vn(34,14),Jo(1));n.position.set(0,3,13),n.rotation.y=ri,Rt.add(n);let e=new dt(vn(150,40),Jo(-1));e.position.set(0,3,-7),Rt.add(e),Ln("p_orders",yn.p_orders(),[.35,.08,.4]),Ln("p_card",yn.p_card(),[.25,.05,.4]),Ln("p_calendar",yn.p_calendar(),[.3,.1,.4]),Ln("p_44",yn.p_44(),[.05,.15,.4]),Ln("p_nameRavi",yn.p_nameRavi(),[.12,.2,.4]),Ln("p_nameLee",yn.p_nameLee(),[.12,.2,.4]),Ln("p_bunk1",yn.p_bunk1(),[.05,.25,.4]),Ln("p_bunk2",yn.p_bunk2(),[.05,.25,.4]),Ln("p_torch",yn.p_torch(),[.2,.05,.4]),Ln("p_cig",yn.p_cig(),[.02,.1,.2]),Ln("p_clock",Z0(),[.6,.2,.5]),Ln("p_note",yn.p_note(),[.1,.1,.2]),Ln("p_birthday",yn.p_birthday(),[.02,.08,.15]),Ln("p_photo",Zh(),[.1,.1,.2]),Ur.p_bag&&(Ln("p_bag",yn.p_bag(),[.05,.15,.5]),he.kitbag.attach(Ft.p_bag),Ft.p_bag.rotateZ(ri),_.bagY=he.kitbag.position.y);let t=(h,m,v)=>{let w=vn(h,m);w.translate(0,m*.42,0);let x=new dt(w,Bs("void main(){o=vec4(grade(vec3(.004)),1.);}"));return x.position.set(.2,2.79,.0445+v),Rt.add(x),x};ig=t(.01,.058,0),rg=t(.007,.086,6e-4);let i=(h,m,v,w)=>{he[m].attach(h),h.position.set(v,w,-.0112),h.rotation.set(0,ri,0)};i(Ft.p_note,"lockRavi",-.155,.47),i(Ft.p_photo,"lockRavi",-.125,.28),he.lockRavi.attach(Ft.p_nameRavi),he.lockLee.attach(Ft.p_nameLee),Ft.p_nameRavi.position.set(-.138,.63,.0092),Ft.p_nameLee.position.set(-.138,.63,.0092),he.door.attach(he.bolt),he.door.attach(he.handle),he.door.attach(Ft.p_44),he.torch.attach(Ft.p_torch),_.boltX=he.bolt.position.x;let r=Ln("p_dial",J0(),[.2,.04,.4]);tu=new dt(vn(.114,.114),Jn({tex:Ji($0()),pic:!0,live:1,probe:[.2,.04,.4]})),tu.position.z=.0022,r.add(tu),Jh=new dt(vn(.03,.006),Jn({tex:Ji(K0()),pic:!0,live:1})),Jh.position.set(ii(-.24)*.048,Kt(-.24)*.048,.0034),Jh.rotation.z=-.24,r.add(Jh),Zs=new dt(zw(),Bs("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),Zs.frustumCulled=!1,Rt.add(Zs);let s=new dt(kw(De.w*1.04,.012,De.h*1.03),Jn({tex:Ji(Q0()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set(De.x,De.y+2e-4,De.z),Rt.add(s),De.board=s,qs=new Rr;let a=new dt(Bw(),Jn({vcol:!0,live:1}));qs.add(a),qs.visible=!1,Rt.add(qs);let o=Dt.mesh.geometry.clone(),l=Dt.gripPose(),c=o.attributes.position.array,f=o.attributes.normal.array;for(let h=0;h<c.length;h+=3)c[h]=-l.p[h],c[h+1]=l.p[h+1],c[h+2]=l.p[h+2],f[h]=-l.n[h],f[h+1]=l.n[h+1],f[h+2]=l.n[h+2];let u=o.index.array;for(let h=0;h<u.length;h+=3){let m=u[h];u[h]=u[h+1],u[h+1]=m}fs=new dt(o,Jn({vcol:!0,live:1,probe:[.11,.07,.24]})),fs.frustumCulled=!1,fs.visible=!1,Rt.add(fs);for(let h of[42,43,44])for(let m of["p_out","p_str"]){let v=Ln(m+h,yn[m+h](),h===44?[.3,.01,0]:h===43?[.01,.34,.01]:[0,.01,.34],1,!0);m+h==="p_out44"&&he.door.attach(v)}Xs=new dt(vn(.01,.01),new Ds({map:new es(Uw()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),Xs.frustumCulled=!1,Xs.visible=!1,Rt.add(Xs),he.strayboot.visible=!1,_.home={recv:{p:he.receiver.position.clone(),q:he.receiver.quaternion.clone()},torch:{p:he.torch.position.clone(),q:he.torch.quaternion.clone()}};for(let h of["ravishape","ravioff","fig_it","fig_ravi"])he[h].visible=!1;Md=Fw()}function ds(n){for(let e of De.sheets)Rt.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();De.top=0,De.sheets=[new nu(Y0(),0,!0),...n.map((e,t)=>new nu(e,t+1))],De.top=0}function zr(n){let e=De,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function Ow(){for(let n of De.sheets)n.to=0;De.top=0}function kw(n,e,t){let i=vn(1,1),r=[],s=[],a=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([c,f,u,h],m)=>{for(let[v,w]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c[0]+f[0]*v+u[0]*w,c[1]+f[1]*v+u[1]*w,c[2]+f[2]*v+u[2]*w),s.push(...h),a.push(v+.5,w+.5);o.push(m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3)}),Ci(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function Bw(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,o,l],c)=>{for(let f=0;f<s;f++){let u=f/s*2*ri;if(e.push(a*ii(u),o,a*Kt(u)),t.push(ii(u),0,Kt(u)),i.push(...l.map(h=>(h/255)**2*255),255),c){let h=(c-1)*s+f,m=(c-1)*s+(f+1)%s;r.push(h,h+s,m,m,h+s,m+s)}}}),Ci(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var Ws=300,$n=5;function zw(){let n=[];for(let e=0;e<Ws-1;e++)for(let t=0;t<$n;t++){let i=e*$n+t,r=e*$n+(t+1)%$n;n.push(i,i+$n,r,r,i+$n,r+$n)}return Ci(new Float32Array(Ws*$n*3),new Float32Array(Ws*$n*3),new Float32Array(Ws*$n*2),new Uint8Array(Ws*$n*4),new Uint16Array(n))}var $h=Ae(),Kh=Ae(),nl=Ae(),Qh=Ae(),j0=Ae(),il=Ae(),jh=Ae(),eu=Ae(),Sd=Ae(),Hs=Ae();function Vw(){$h.set(1.625+.235*St(_.recv),.778,.19+.05*_.recv),Kh.set(-.098,-.03,0).applyQuaternion(he.receiver.quaternion).add(he.receiver.position);let n=$h.distanceTo(Kh);nl.addVectors($h,Kh).multiplyScalar(.5),nl.y-=Br(.02,.42-n*.5),nl.z-=.02,nl.x-=.16-.26*_.recv;let e=Zs.geometry.attributes.position,t=Zs.geometry.attributes.normal,i=(a,o)=>o.set(0,0,0).addScaledVector($h,(1-a)*(1-a)).addScaledVector(nl,2*a*(1-a)).addScaledVector(Kh,a*a),r=.0068,s=40;for(let a=0;a<Ws;a++){let o=a/(Ws-1);i(o,Qh),i(qa(1,o+.01),j0),jh.subVectors(j0,i(Br(0,o-.01),il)).normalize(),eu.set(0,0,1).cross(jh).normalize(),Sd.crossVectors(jh,eu);let l=o*s*2*ri,c=r*St(o*14)*St((1-o)*14);Qh.y=Br(Qh.y,.7725),il.copy(Qh).addScaledVector(eu,ii(l)*c).addScaledVector(Sd,Kt(l)*c);for(let f=0;f<$n;f++){let u=f/$n*2*ri;Hs.set(0,0,0).addScaledVector(eu,ii(l)*ii(u)).addScaledVector(Sd,Kt(l)*ii(u)).addScaledVector(jh,Kt(u)),e.setXYZ(a*$n+f,il.x+Hs.x*.0021,il.y+Hs.y*.0021,il.z+Hs.z*.0021),t.setXYZ(a*$n+f,Hs.x,Hs.y,Hs.z)}}e.needsUpdate=t.needsUpdate=!0}var rl=new Wt,kr=Ae(),sg=new Ut,gr=Ae(),Ys=Ae(),Xa=Ae(),Gw=(n,e,t,i)=>(gr.copy(e).normalize(),Ys.copy(t).addScaledVector(gr,-t.dot(gr)).normalize(),Xa.crossVectors(gr,Ys),n.setFromRotationMatrix(sg.makeBasis(gr,Ys,Xa))),Yt={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},ni=0;function Ad(n,e){ni+=n,Pe.time.value=ni;for(let g in _.L)_.L[g]+=(_.T[g]-_.L[g])*(1-Vn(-n*(g==="spill"?9:5)));let t=_.L,i=1-.05*(Kt(ni*31)>.93?1:0)-.02*Kt(ni*7.3),r=_.flicker>0?Kt(ni*43)+Kt(ni*71)>.1?1:.12:1;_.flicker=Br(0,_.flicker-n),Pe.lamp.value.set(...tl.lamp).multiplyScalar(t.lamp*(1+.012*Kt(ni*13))*r),Pe.corr.value.set(...tl.corr).lerp(kr.set(1,.8,.58),_.dawn).multiplyScalar(t.corr*i*(_.corrF??1)*(_.dip>0?.03:1)),_.dip=Br(0,(_.dip||0)-n);let s=Pe.flash.value;Pe.moon.value.set(...tl.moon).lerp(kr.set(1,.93,.82),_.dawn).multiplyScalar(t.moon+s*(_.hut?.25:5)),Pe.tube.value.set(...tl.tube).multiplyScalar(t.tube*(_.tubeF??1)),Pe.spill.value.set(...tl.spill).multiplyScalar(t.spill*i),Pe.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(Pe.moon.value,.012),Pe.dawn.value=_.dawn,Pe.away.value.set(Br(0,t.corr)*i*(_.midF??1)*(_.dip>0?.03:1),Br(0,t.corr)*i*(_.farF??1)*(_.dip>0?.03:1),St(sl(_.door)/1.2)),Pe.gap.value=t.corr*.95*i*(1-St(_.door*3)),Pe.flash.value*=Vn(-n*7);let a=-Kt(be.rotation.y)*ii(be.rotation.x),o=-ii(be.rotation.y)*ii(be.rotation.x),l=1.35-be.position.x,c=.25-be.position.z,f=ng(l,c),u=St(((a*l+o*c)/f-.35)/.5)*St((3.2-f)/2)*qa(1,t.lamp);u=Br(u,St(-be.rotation.x*1.4-.5)*(f<1?1:0),qa(1,t.tube),qa(1,t.spill*1.4)*(R.at==="open"?.85:.7),_.torch&&_.torchOn?.55:0),be.position.z<-.1&&(u=.3+.55*qa(1,be.position.x>-3.6?_.corrF??1:be.position.x>-9?_.midF??1:_.farF??1));let h=_.hut?_.hut*_.expo:_.expo*mr(4.1,1,u)*(!_.torch&&["lockRavi","lockLee","low"].includes(R.at)?1.7:1);Pe.expo.value+=(h-Pe.expo.value)*(1-Vn(-n*(h<Pe.expo.value?4:1.3))),_.door+=(_.doorTo-_.door)*(1-Vn(-n*3.4)),_.rattle*=Vn(-n*7),he.door.material?.uniforms&&(he.door.material.uniforms.gain.value=mr(1,.26,St(sl(_.door)/1.2))),he.door.rotation.y=_.door+_.rattle*.012*Kt(ni*58),he.bolt.position.x=_.boltX+_.bolt*.083+_.rattle*.002*Kt(ni*77),he.bolt.rotation.x=-_.boltTurn||0,he.handle.rotation.z=-_.handle*.62-_.rattle*.03*Kt(ni*49);for(let g of["lockRavi","lockLee"])_[g]+=(_[g+"To"]-_[g])*(1-Vn(-n*5)),he[g].rotation.y=_[g];_.fanV+=(_.fan-_.fanV)*(1-Vn(-n*.7)),_.fanA=(_.fanA||0)+n*4.4*_.fanV,he.fan0.rotation.y=_.fanA,he.fan1.rotation.y=-_.fanA*.93+1;let m=_.home.recv,v=he.receiver;_.recv+=((_.held?1:0)-_.recv)*(1-Vn(-n*7));let w=St(_.recv),x=be.aspect>1,p=R.at==="dial"?.022:0;kr.set((x?.125:.07)+p,-.047-p,-.128).applyMatrix4(be.matrixWorld),Gw(rl,gr.set(-.2,-.62,-.74).transformDirection(be.matrixWorld).clone(),Ys.set(.85,-.42,.1).transformDirection(be.matrixWorld).clone()),v.position.lerpVectors(m.p,kr,w),v.position.y+=Kt(w*ri)*.05,v.quaternion.slerpQuaternions(m.q,rl,w),_.ring&&!_.held&&(v.position.y+=sl(Kt(ni*95))*.0016*_.ring,v.rotation.z+=Kt(ni*88)*.006*_.ring),v.material.uniforms.live.value=w,v.material.uniforms.probe.value.set(.15,.08,.3),(w>.002||_.ring||!Zs.done)&&(Vw(),Zs.done=w<=.002&&!_.ring),Ft.p_dial.material.uniforms.live.value=1,tu.rotation.z=-_.dial;for(let g of De.sheets)g.step(n);rg.rotation.z=-_.minutes/60*2*ri,ig.rotation.z=-_.minutes/720*2*ri;let S=he.torch,P=_.home.torch;_.torchK=(_.torchK||0)+((_.torch?1:0)-(_.torchK||0))*(1-Vn(-n*6));let E=St(_.torchK);_.low=(_.low||0)+((["desk","book","dial","gap"].includes(R.at)||_.stow?1:0)-(_.low||0))*(1-Vn(-n*5)),kr.set((x?-.21:-.098)-.06*_.low,-.158-.17*_.low+.01*Kt(ni*1.4),-.335).applyMatrix4(be.matrixWorld);let I=Ys.set(.02,.1,-1).transformDirection(be.matrixWorld).clone();if(_.aim||=I.clone(),_.aim.lerp(I,1-Vn(-n*9)).normalize(),Xa.copy(_.aim),gr.set(0,1,0).cross(Xa).normalize(),Ys.crossVectors(Xa,gr),rl.setFromRotationMatrix(sg.makeBasis(gr,Ys,Xa)),E>.001){let g=_.torchFix||=Ww();rl.multiply(g),S.position.lerpVectors(P.p,kr,E),S.quaternion.slerpQuaternions(P.q,rl,E)}S.material.uniforms.live.value=E,S.material.uniforms.probe.value.set(.04,.03,.12),Pe.torch.value+=((_.torch&&_.torchOn?1.25*(1-.75*_.low):0)*(_.torchF??1)-Pe.torch.value)*(1-Vn(-n*22)),_.torchSelf&&!_.torch?(Pe.torch.value+=(.9*(_.torchF??1)-Pe.torch.value)*(1-Vn(-n*30)),Pe.torchAt.value.set(1.93,.83,.6),Pe.torchTo.value.set(-.02,-.015,1).normalize()):(Pe.torchTo.value.copy(_.aim),Pe.torchAt.value.copy(kr.set(-.1,-.09,-.34).applyMatrix4(be.matrixWorld))),fs.visible=E>.5,fs.visible&&(fs.position.set((x?-.245:-.128)-.06*_.low,-.222-.17*_.low+.01*Kt(ni*1.4),-.215).applyMatrix4(be.matrixWorld),fs.quaternion.copy(be.quaternion).multiply(Hw));let T=Yt.it.on?Yt.it:Yt.ravi.on?Yt.ravi:null;Md.visible=!!T&&T.z>-2,T&&Md.position.set(T.x,.006,T.z+.27);for(let g in Yt){let M=Yt[g],B=he["fig_"+g];B.visible=M.on,M.on&&(B.position.set(M.x,M.y||0,M.z),B.rotation.set(M.rx||0,M.yaw,M.rz||0),B.material.uniforms.probe.value.set(M.lit??1.1,.06,M.warm||0),B.material.uniforms.gain.value=g==="it"?.07:.5)}}var Hw=new Wt().setFromAxisAngle(Ae(1,0,0),.38).multiply(new Wt().setFromAxisAngle(Ae(0,0,1),.95)).multiply(new Wt().setFromAxisAngle(Ae(0,1,0),-.22));function Ww(){return new Wt().setFromAxisAngle(Ae(0,1,0),34*ri/180).multiply(new Wt().setFromAxisAngle(Ae(1,0,0),ri/2)).invert()}function Js(n,e,t=!0){qs.visible=t,n&&(qs.position.copy(n),qs.quaternion.setFromUnitVectors(kr.set(0,1,0),gr.copy(e).normalize()))}var eg=new Lo,tg=new pt,FE=Ae();function si(n,e){return tg.set(n/innerWidth*2-1,1-e/innerHeight*2),eg.setFromCamera(tg,be),eg.ray}function ps(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,Ae()):null}function ms(n,[e,t,i,r,s,a]){let o=0,l=99;for(let[c,f,u,h]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let m=1/(f||1e-9),v=(u-h/2-c)*m,w=(u+h/2-c)*m;if(v>w&&([v,w]=[w,v]),o=Br(o,v),l=qa(l,w),o>l)return null}return o}function qw(n){let e=n.clone().project(be);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}function al(n,e,t=si(n,e)){let i=Ft.p_dial,r=Ae(0,0,1).applyQuaternion(i.quaternion),s=kr.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,Ae()),o=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:Nw(o.y,o.x),r:ng(o.x,o.y),p:a}}var Ed=(n,e)=>{let t=us(n)-e;return Ae(ii(t)*.0383,Kt(t)*.0383,.004).applyQuaternion(Ft.p_dial.quaternion).add(Ft.p_dial.position)};var Za=[],le={now:0},C=n=>new Promise(e=>Za.push({at:le.now+n,ok:e})),Ze=(n,e=1/0)=>new Promise(t=>Za.push({test:n,at:le.now+e,ok:t}));function ag(n){le.now+=n;let e=Za;Za=[];for(let t of e)t.test?.()?t.ok(!0):le.now>=t.at?t.ok(!1):Za.push(t)}var og=()=>{Za=[]};var ru=["present","comein","nobody","two","knuckles","heard","seven","eight","outside","first"],lg=new URLSearchParams(location.search),cg=lg.has("signal")?"bunk44-signal":lg.has("story")?"bunk44-story-1":"bunk44",Xw=()=>{try{return JSON.parse(localStorage.getItem(cg))||{}}catch{return{}}},Je=Object.assign({nights:0,found:[],captions:2,bright:1,sound:1,sway:1,resume:null,met:!1},Xw()),gs=()=>{try{localStorage.setItem(cg,JSON.stringify(Je))}catch{}},d={};function Cd(n){for(let e in d)delete d[e];Object.assign(d,{board:{42:0,43:0,44:0},chalk:{42:0,43:0,44:0},real:n,phase:"title",book:8,rub:0,corrected:!1,called:!1,opened:!1,ended:!1,found:new Set,read:new Set,knocks:[],digit:null,ringing:!1,pressing:!1,bolting:!1,bare:!1,shape:!1,boots:0,looks:0,listened:0,busy:!1,lifted:null,allowBolt:!1})}Cd("range");var hg={smoke:[0,.1,4.64],couldnt:[0,4.9,.74],promised:[0,5.8,1.94],scared:[0,7.9,6.1],present:[0,14.16,1.16],nobody:[0,15.48,1.64],twoam:[0,17.28,1],first:[0,18.44,1.56],second:[0,20.16,.9],ours:[0,21.22,1.52],wasravi:[0,22.9,.9],pulled:[0,23.96,2.44],secondlater:[0,26.56,2.76],truth:[0,29.48,1.64],found:[0,31.28,1.52],beside:[0,32.96,3.76],morning:[0,36.88,4.96],dawn:[0,42,3.4],knuckles:[0,45.56,1.14],cold:[0,46.86,1.14],slidback:[0,48.16,2.16],myown:[0,50.48,2.66],d_cold:[0,53.3,3.064],d_crawl:[0,56.524,2.12],d_hear:[0,58.804,1.882],d_its:[0,60.846,2.421],d_leave:[0,63.427,2.34],d_open:[0,65.927,1.623],d_sunday:[0,67.71,2.417],g_1:[0,70.287,.921],g_again:[0,71.368,.916],g_book:[0,72.444,4.096],g_go:[0,76.7,5.609],g_seven:[0,82.469,1.825],h_ans:[0,84.454,3.479],h_book:[0,88.093,7.155],h_can:[0,95.408,.784],h_come:[0,96.352,2.789],h_dont:[0,99.301,1.642],h_extra:[0,101.104,2.786],h_go:[0,104.05,3.33],h_knock:[0,107.54,6.431],h_last:[0,114.131,2.138],h_lee:[0,116.429,1.689],h_leg:[0,118.278,2.356],h_light:[0,120.794,1.594],h_miss:[0,122.548,2.17],h_phone:[0,124.878,4.774],h_prom:[0,129.812,1.105],h_run:[0,131.078,1.547],h_see:[0,132.785,1.39],h_seven:[0,134.335,3.546],h_sunday:[0,138.041,4.424],h_try:[0,142.626,.965],h_why:[0,143.75,2.297],p_follow:[0,146.207,3.892],p_hut:[0,150.259,4.312],p_lee:[0,154.731,2.09],p_nine:[0,156.981,3.209],p_said:[0,160.35,2.09],p_send:[0,162.6,1.258],p_still:[0,164.017,1.835],p_who:[0,166.012,3.256],p_you:[0,169.428,2.837],r_chin:[0,172.425,1.136],r_goh:[0,173.721,1.082],r_hafiz:[0,174.963,1.07],r_lim:[0,176.193,.883],r_tan:[0,177.237,.861],r_wee:[0,178.258,1.255],s_chin:[0,179.673,.49],s_goh:[0,180.323,.458],s_hafiz:[0,180.941,.745],s_lee:[0,181.845,.545],s_lim:[0,182.55,.51],s_out:[0,183.22,2.039],s_ravi:[0,185.419,.518],s_ravi2:[0,186.097,.665],s_seven:[0,186.922,.675],s_tan:[0,187.758,.419],s_wee:[0,188.337,.446],s_who:[0,188.942,.803],y_count:[0,189.905,3.361],y_door:[0,193.426,1.728],y_hello:[0,195.314,1.848],y_hold:[0,197.321,1.737],y_name:[0,199.218,4.908],y_ravi:[0,204.286,.662],y_soon:[0,205.108,1.544],y_voice:[0,206.812,1.48],y_where:[0,208.452,1.545],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6]};var Fe,Vr,cl,ll,Dd,xs,js,Ja,Id,ea={},au={},su=new Set,Tn={ready:!1,vol:1,muffle:0,inside:0},Pd={},ug=["voice","fx","rain","air","night","fan","dread","zinc"],Yw={rain(){$s("rain",.19,{at:[0,2,9]}),$s("rain",.11,{via:Dd,at:[0,1.5,-2.4],rate:.93})},night(){$s("night",.1,{at:[0,1.5,10]})},zinc(){$s("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){$s("air",.1,{})},fan(){$s("fan",.07,{at:[0,2.7,2.6]})},dread(){$s("dread",0,{},"dread")}},fg=n=>Promise.all(ug.map(e=>dr(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{Pd[e]=t,n?.(),dg(e)}).catch(()=>{Tn.missing=!0})));async function dg(n){let e=Pd[n];!Fe||!e||(Pd[n]=null,await new Promise(t=>{Fe.decodeAudioData(e,r=>{ea[n]=r,t()},t)?.catch?.(t)}),ea[n]&&Yw[n]?.())}async function ou(){if(Fe){Fe.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Fe=new(window.AudioContext||window.webkitAudioContext),Tn.ctx=Fe,Fe.resume();let n=Fe.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,Vr=Fe.createGain(),Vr.gain.value=0,Vr.gain.linearRampToValueAtTime(1,Fe.currentTime+1.2),Vr.connect(n);let e=Fe.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(Fe.destination),Tn.out=n,cl=Fe.createGain(),cl.connect(Vr),ll=Fe.createConvolver(),ll.buffer=Zw(1.25,3.1,3600);let t=Fe.createGain();t.gain.value=.55,ll.connect(t),t.connect(Vr),xs=Fe.createBiquadFilter(),xs.type="lowpass",xs.frequency.value=900,xs.Q.value=.3,js=Fe.createGain(),js.gain.value=.8,Dd=xs,xs.connect(js),js.connect(cl);let i=Fe.createGain();i.gain.value=.5,js.connect(i),i.connect(ll),Ja=Fe.createBiquadFilter(),Ja.type="highpass",Ja.frequency.value=420;let r=Fe.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=Fe.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=Fe.createWaveShaper();a.curve=Float32Array.from({length:1024},(l,c)=>Math.tanh((c/512-1)*2.6)*.7),Id=Fe.createGain();let o=Fe.createStereoPanner?Fe.createStereoPanner():Fe.createGain();o.pan&&(o.pan.value=.72),Ja.connect(r),r.connect(s),s.connect(a),a.connect(Id),Id.connect(o),o.connect(Vr),ug.forEach(dg),Tn.ready=!0}function Zw(n,e,t){let i=Fe.sampleRate*n|0,r=Fe.createBuffer(2,i,Fe.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let l=0;l<i;l++){let c=l/i,f=Math.exp(-2*Math.PI*(t*(1-.75*c))/Fe.sampleRate);o=o*f+(Math.random()*2-1)*(1-f),a[l]=o*Math.pow(1-c,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])a[l*(1+s*.13)*Fe.sampleRate|0]+=.22}return r}function pg(n,e=1.1,t=1.15){let i=Fe.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,mg(i,n),i}var mg=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function U(n,e={}){let t=hg[n],i=t?t[2]/(e.rate||1):0,r={len:i,stop(){},move(){},gain(){}};if(!Fe||!t||!ea[t[0]?"fx":"voice"])return r;let s=Fe.createBufferSource(),a=Fe.createGain(),o=a,l,c=Fe.currentTime+(e.delay||0)+.003;if(s.buffer=ea[t[0]?"fx":"voice"],s.playbackRate.value=e.rate||1,a.gain.value=e.g??1,s.connect(a),e.lp){let u=Fe.createBiquadFilter();u.type="lowpass",u.frequency.value=e.lp,a.connect(u),o=u}if(e.at&&(l=pg(e.at,e.ref,e.roll),o.connect(l),o=l),e.via==="phone")o.connect(Ja);else if(e.via==="out")o.connect(Dd);else{o.connect(cl);let u=e.wet??(e.via==="head"?0:.5);if(u){let h=Fe.createGain();h.gain.value=u,(e.at?l:o).connect(h),h.connect(ll)}}s.start(c,t[1],t[2]+.03);let f={len:i,stop(u=.08){try{a.gain.setTargetAtTime(0,Fe.currentTime,u/3),s.stop(Fe.currentTime+u)}catch{}},move(u){l&&mg(l,u)},gain(u,h=.1){a.gain.setTargetAtTime(u,Fe.currentTime,h)}};if(e.face&&s.buffer.copyFromChannel){let u=new Float32Array(960),h=s.buffer;f.energy=()=>{let m=Fe.currentTime-c;if(m<0||m>=i||!su.has(f))return 0;let v=Math.floor((t[1]+m)*h.sampleRate);if(v+u.length>h.length)return 0;h.copyFromChannel(u,0,v);let w=0;for(let x=0;x<u.length;x+=4)w+=u[x]**2;return Math.min(1,Math.sqrt(w/(u.length/4))*7)}}return su.add(f),s.onended=()=>{su.delete(f),s.disconnect(),a.disconnect(),l?.disconnect()},f}function $s(n,e,t,i){if(!ea[n])return;let r=Fe.createBufferSource(),s=Fe.createGain(),a=s;if(r.buffer=ea[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let l=pg(t.at,3,.8);s.connect(l),a=l}a.connect(t.via||cl),r.start(0,Math.random()*ea[n].duration);let o=i||n+(t.via?"Out":"");Ld[o]!=null&&(s.gain.value=e*Ld[o]),au[o]={v:s,g:e,s:r}}var Ld={zinc:0},Mt=(n,e,t=.8)=>{Ld[n]=e;let i=au[n];i&&i.v.gain.setTargetAtTime(e*i.g,Fe.currentTime,t)},cn=(n,e=1.6)=>{let t=au.dread;t&&t.v.gain.setTargetAtTime(n,Fe.currentTime,e)};function fn(n=0,e=.25,t=0){if(!Fe)return;let i=Fe.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=au[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var ol;function Nt(n){if(!Fe)return;if(ol){let c=ol;ol=null,c.g.gain.setTargetAtTime(0,Fe.currentTime,.01),setTimeout(()=>{c.o.stop(),c.n?.stop()},90)}if(!n)return;let e=Fe.createGain(),t=Fe.createOscillator();t.frequency.value=425;let i=Fe.currentTime,r=Fe.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(Ja),n==="ring"){r.gain.setValueAtTime(0,i);for(let c=0;c<12;c++)for(let[f,u]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+c*3+f),r.gain.setValueAtTime(0,i+.5+c*3+u)}if(n==="busy")for(let c=0;c<40;c++)r.gain.setValueAtTime(.055,i+c*1.5),r.gain.setValueAtTime(0,i+c*1.5+.75);t.start(),ol={g:e,o:t};let s=Fe.createBufferSource(),a=Fe.sampleRate*2,o=Fe.createBuffer(1,a,Fe.sampleRate),l=o.getChannelData(0);for(let c=0;c<a;c++)l[c]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=o,s.loop=!0,s.connect(e),s.start(),ol.n=s}var Ks=new V,Qs=new V;function gg(n){if(!Fe)return;let e=Fe.listener,t=be.position;Ks.set(0,0,-1).applyQuaternion(be.quaternion),Qs.set(0,1,0).applyQuaternion(be.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=Ks.x,e.forwardY.value=Ks.y,e.forwardZ.value=Ks.z,e.upX.value=Qs.x,e.upY.value=Qs.y,e.upZ.value=Qs.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(Ks.x,Ks.y,Ks.z,Qs.x,Qs.y,Qs.z));let i=850+1700*Tn.muffle+9e3*Tn.inside,r=1-Math.exp(-n*8);xs.frequency.value+=(i-xs.frequency.value)*r,js.gain.value+=(.8+.55*Tn.muffle+.3*Tn.inside-js.gain.value)*r}var lu=n=>{Fe&&(n?Fe.suspend():Fe.resume())},xg=()=>{for(let n of su)n.stop(.05);Nt(null)},cu=n=>{Tn.vol=n,Vr&&Vr.gain.setTargetAtTime(n,Fe.currentTime,.1)};var Ka=n=>document.querySelector(n),$a=Ka("#cap"),hu=Ka("#hint"),hl=Ka("#card"),ta=Ka("#mark"),na=Ka("#form"),_g=0,Ud=0;function Re(n,e="",t=2.6,i=1){if(Je.captions<i)return;if($a.innerHTML="",e){let s=document.createElement("b");s.textContent=e,$a.append(s)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",$a.append(r),$a.className="on",_g=le.now+t}async function Ct(n,e=4){Re(n,"",e-.25,0),await C(e)}function sn(n,e=6){hu.textContent=n,hu.className="on",Ud=le.now+e}var bn=()=>{Ud=0};async function ra(n,e,t=4.2){hl.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,hl.append(s)}hl.className="on",await C(t),hl.className="",await C(1.1)}var ai=null;function It(n,e=1.2){return ai={a:Pe.shut.value,b:n,t:0,d:e},C(e)}function yg(n){if(le.now>_g&&($a.className=""),le.now>Ud&&(hu.className=""),ai){ai.t=Math.min(1,ai.t+n/ai.d);let e=ai.t*ai.t*(3-2*ai.t);Pe.shut.value=ai.a+(ai.b-ai.a)*e,ai.t===1&&(ai=null)}}var bg=()=>{$a.className=hu.className=hl.className="",ai=null},vg=0,wg=n=>{clearTimeout(vg),ta.classList.remove("rest"),vg=setTimeout(()=>ta.classList.add("rest"),n)},vs=n=>{ta.hidden=!n,n&&wg(9e3)};addEventListener("pointerdown",n=>{!ta.hidden&&n.clientY<innerHeight*.16&&wg(4e3)},!0);var ia={on:!1},Fd={again(){}},Jw=[["Captions",()=>["off","voices","voices and sounds"][Je.captions],()=>{Je.captions=(Je.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((Je.bright-.75)/.25)]||"normal",()=>{Je.bright=Je.bright>=1.5?.75:Je.bright+.25}],["Sound",()=>["off","half","full"][Math.round(Je.sound*2)],()=>{Je.sound=Je.sound>=1?0:Je.sound+.5,cu(Je.sound)}],["Head movement",()=>Je.sway?"natural":"steady",()=>{Je.sway=Je.sway?0:1}]];function Sg(){let n=na.querySelector("ul");n.innerHTML="";for(let[e,t,i]of Jw){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),gs(),Sg()},r.append(s),n.append(r)}na.querySelector("#found").textContent=`Nights on record: ${Je.found.length} of ${ru.length}`}function Qa(n){ia.on!==n&&(ia.on=n,na.hidden=!n,lu(n),n&&Sg())}ta.onclick=()=>Qa(!0);na.querySelector("#back").onclick=()=>Qa(!1);na.querySelector("#again").onclick=()=>{Qa(!1),Fd.again()};na.addEventListener("click",n=>{n.target===na&&Qa(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!ta.hidden?Qa(!0):document.hidden?lu(!0):ia.on||lu(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&!ta.hidden&&Qa(!ia.on)});var Nd=/[?&]fps/.test(location.search)?Ka("#fps"):null;Nd&&(Nd.hidden=!1,setInterval(()=>{Nd.textContent=`${Math.round(st.fps)} fps  ${st.ms.toFixed(1)} ms  x${st.scale.toFixed(2)}${st.half?"  steady 30":""}`},400));var Jd={};yp(Jd,{FOOT:()=>Vd,SLEEPERS:()=>ro,addTargets:()=>Wd,bookPoint:()=>_l,boxAt:()=>qr,buzz:()=>at,cancel:()=>vu,coverAt:()=>Wr,down:()=>qd,drawRoll:()=>ys,hangUp:()=>Gn,holeMax:()=>xl,inspect:()=>ml,lift:()=>pl,move:()=>Xd,newRoll:()=>no,on:()=>Be,pen:()=>Ie,penHold:()=>io,penRest:()=>$i,pencilAt:()=>Dg,pick:()=>kg,putBack:()=>bl,resetTouch:()=>_u,rollPage:()=>Hn,stepTouch:()=>Zd,touch:()=>Li,up:()=>Yd,walk:()=>_i,writeTick:()=>yl});var{PI:$w,random:Mg}=Math,Gr={42:-12.5,43:-6.4,44:0},Hr=()=>!!vt[R.at].out,Pi=()=>_.doorTo>.5,ul=$w/2;function Kw(n,e){let t=[],i=0;for(let r=n+.5;r<e-.35;r+=.36)t.push([i%2,r,-1.16+(i++%2?.1:-.1),ul+(i%3-1)*.05]);return[...t,[0,e-.13,-.56,.05],[1,e-.34,-.54,-.06]]}function Qw(n,e){let t=[];for(let i=n+.4,r=0;i<e-.3;i+=.46,r++)t.push([0,i,-.86+.05*(r%2),ul+.12]),t.push([3,i+.16,-.62-.04*(r%3),ul-.06,.56]),r%3===1&&t.push([2,i+.3,-.66,ul-.5]);return[...t,[3,e,-.46,ul,.5],[0,e-.2,-.52,.5]]}function fl(n,e){let t=n==="it"?Kw:Qw,i=[-15.4,Gr[42],Gr[43],Gr[44]],r=[];for(let s=0;s<e;s++)r.push(...t(i[s],i[s+1]));iu(r),he.strayboot.visible=n==="ravi"&&e>1}async function sa(n,e=0){for(let t of[.2,1,.1,.7,.05,.5])_[n]=t,await C(.05+Mg()*.11);_[n]=e,Math.abs(R.p.z)>0&&U("buzz",{at:[n==="farF"?-12:-6.9,2.7,-1.7],via:"out",g:.7,ref:3})}function Tg(){_.farF=_.midF=1,_.dip=0,iu([]),he.strayboot.visible=!1;for(let n of[42,43,44])kd(n)}var Od=n=>Ft["p_str"+n].material.uniforms.tCol.value;function kd(n){let e=Od(n);e.image.getContext("2d").drawImage(yn["p_str"+n](),0,0),e.needsUpdate=!0,d.board[n]=0,d.chalk[n]=0}function Ag(n,e,t,i){let r=Od(n),s=r.image.getContext("2d"),a=e*360,o=t*460;return s.save(),s.translate(a,o),s.rotate(-.35+Mg()*.7),s.fillStyle="rgba(30,36,32,.42)",s.beginPath(),s.ellipse(0,0,34,17,0,0,7),s.fill(),s.fillStyle="rgba(205,205,195,.045)",s.fillRect(-46,-9,92,18),s.restore(),r.needsUpdate=!0,d.chalk[n]=Math.min(1,d.chalk[n]+i)}function Eg(n,e,t){let i=Od(n),r=i.image.getContext("2d");r.fillStyle="#171c19",r.fillRect(34,404,150,30),[250,354].forEach(s=>{for(let a=0;a<9;a++)r.fillStyle="rgba(30,36,32,.5)",r.beginPath(),r.ellipse(262+a*7,s-8+a*13%17,30,30,0,0,7),r.fill()}),r.fillStyle="#b8b296",r.fillRect(34,298,292,2),r.fillRect(34,402,292,2),Xe(r,e,262,280,78,"lee","#f1eee4"),Xe(r,t,262,384,78,"lee","#f1eee4"),i.needsUpdate=!0,d.board[n]=1}async function Rg(n){await C(1),U("sleep"+(n===42?0:2),{at:[Gr[n],1,.6],g:1.1,lp:900}),await C(.5),U("sleep1",{at:[Gr[n]+1,1,1.2],g:.8,lp:800}),Re(n===42?"(Breathing. Seven men, asleep.)":"(Breathing. Eight men, asleep.)","",3.4,2)}var{abs:Tt,min:_s,max:aa,exp:eo,hypot:to,PI:mu,floor:d3}=Math,Be={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},chalk(){},dust(){}},at=n=>{try{navigator.vibrate?.(n)}catch{}},Gd=Ae(0,1,0),Hd={sx:.2,sy:-.42,sz:-.3},Kn=0;function Li(n,e,t,i=.55,r=Gd){_n(()=>({at:n,up:r}),e,t),Kn=le.now+i}var Qn=(n=.12)=>{Kn=le.now+n};async function _i(n){let e=vt[R.at].out,t=vt[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(R.at)&&!await _i("d44")||n!=="open"&&!await _i("open"))||t&&!e&&!["door","open"].includes(R.at)&&!await _i("open"))return!1;_.held&&!["desk","dial"].includes(n)&&Gn(),d.lifted&&bl(),R.at!==n&&((vt[n].stand||vt[R.at].stand)&&U("cloth",{g:.25}),Yi(),Be.look(n));let i=await Vt(n);return i&&n==="book"&&R.at==="book"&&d.phase==="night"&&Be.page(De.top),i}var jw=n=>!n.at||n.at.includes(R.at)&&R.t>.8;function pl(){_.held||(_.held=!0,_.ring=0,U("pick",{at:[1.72,.9,.25],g:.8}),at(12),_n(()=>({at:Ae(.012,.012,.022).applyQuaternion(he.receiver.quaternion).add(he.receiver.position),up:Ae(1,.3,.55).transformDirection(be.matrixWorld)}),"grip","m"),Kn=1/0,Be.lift())}function Gn(){_.held&&(_.held=!1,Nt(null),U("clack",{at:[1.72,.85,.25],g:.7}),Qn(.4),Be.hang())}var vr=null,xl=n=>us(n)+.24;function eS(n,e){return vr={i:n,turn:0,full:!1,back:!1,last:0},Kn=1/0,_n(()=>({at:Ed(n,_.dial),up:Ae(0,1,.3),...Hd}),"point","i"),{move(t,i){let{a:r,r:s}=al(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));Lg(lt(vr.turn+a,0,xl(n)))}e=r},up(t){if(t.cancelled)vr.full=!1;else if(!t.moved){vr.auto=!0;return}vr.back=!0,Qn(.2)}}}function Lg(n){let e=vr;e.turn=n,_.dial=n,Tt(n-e.last)>.13&&(e.last=n,U("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>xl(e.i)-.07&&(e.full=!0,U("tap",{at:[1.71,.85,.33],g:.9}),at(10))}function tS(n){let e=vr;if(e&&(e.auto&&(Lg(_s(xl(e.i),e.turn+n*7)),e.full&&e.turn>=xl(e.i)-.001&&(e.auto=!1,e.back=!0,Qn(.1))),e.back&&(e.turn=aa(0,e.turn-n*5.6),_.dial=e.turn,Tt(e.turn-e.last)>.24&&(e.last=e.turn,U("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;vr=null,e.full&&Be.digit(t)}}var gu=bd[0],vl=bd[1],qr=n=>({x:650,y:Or(n)-12}),_l=n=>{let e=ps(n,1,De.y+.015);return e&&{u:(e.x-De.x)/De.w+.5,v:(e.z-De.z)/De.h+.5,p:e}},Hn={base:null,page:null,ticks:[],smudge:0,seven:0},nS=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function no(n,e=!1){let t=Hn;return t.base=W0([],e),t.total=n.every(i=>i),t.page=nS(t.base),t.ticks=n.slice(),t.smudge=t.seven=0,ys(),t.page}function ys(n=-1,e=1){let t=Hn,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),t.ticks.forEach((s,a)=>{if(s||a===n){let o=qr(a);Gs(i,o.x,o.y,a===n?e:1)}}),t.smudge&&!t.ticks[5]){let s=qr(5);Gs(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&Gs(i,s.x,s.y)}t.total&&(Xe(i,"8",440,904,54,"lee","#1b2450"),t.seven||Xe(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(qh(i,432,886,44,"#3a3836",5),Xe(i,"7",486,904,54,"lee","#3a3836"),Xe(i,"1",658,904,50,"lee","#3a3836"));let r=De.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var du=Ae(.8,.46,.6).normalize();function Dg(n,e,t=.002,i=!1){let r=Ya(n,e,t);return i?Js(r.clone().addScaledVector(du,.1695),du.clone().negate()):Js(r,du),r}var Ie={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function io(n=!0){Ie.on=n,n?(Ie.lay=!1,_n(()=>({at:Ie.p.clone().addScaledVector(du,Ie.rub?.07:.06),up:Ae(-.45,1,.25),...Hd}),"pinch","i"),Kn=1/0):Qn(0)}function $i(){Ie.on=!1,Ie.lay=!0,Qn(0)}var gl=null;function iS(){let n=d.phase==="night"&&!d.busy&&!d.corrected&&R.at==="book"&&R.t>=1&&De.top===1&&De.sheets[1]?.f<.05&&d.read.has("faizal")&&!oi?.h&&!Dn;if(n&&!Ie.on){let e=qr(5);Ie.offer=Ie.rub=!0,Ie.tu=e.x/gu+.02,Ie.tv=e.y/vl+.03,Ie.tup=.012,io()}else!n&&Ie.offer&&(Ie.offer=!1,oi?.h?d.rubbing||(Ie.on=Ie.rub=!1,Ie.lay=!0):(Ie.rub=!1,$i()))}function yl(n){gl={i:n,k:0},U("tick",{at:[1.46,.78,.45],g:.8})}function rS(n){Dn?.alone&&(R.at==="book"&&De.top===1?Ug(n):xu()),iS();let e=1-eo(-n*13);if(Ie.u+=(Ie.tu-Ie.u)*e,Ie.v+=(Ie.tv-Ie.v)*e,Ie.up+=(Ie.tup-Ie.up)*e,gl){let t=gl;t.k=_s(1,t.k+n*2.6);let i=qr(t.i),r=_s(1,t.k*2.6),s=aa(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),o=i.y-2+20*r-46*s;Ie.u=Ie.tu=a/gu,Ie.v=Ie.tv=o/vl,Ie.up=6e-4,Ie.tup=6e-4,ys(t.i,t.k),t.k===1&&(Hn.ticks[t.i]=1,ys(),gl=null,Ie.tup=.018)}if(Ie.on)Ie.p=Dg(Ie.u,Ie.v,Ie.up,Ie.rub);else if(Ie.lay){let t=De.sheets[De.top];t&&t.canvas===Hn.page&&t.f<.05?Js(Ya(.93,.86,.005),Ae(-.04,.012,-1)):Js(Ya(1.1,.86,-.012),Ae(.06,.01,-1))}else Js(null,Gd,!1)}var Dn=null;function sS(n){let e=n.x0,t=n.y0,i=le.now,r=0,s=null,a=qr(5),o={u:a.x/gu,v:a.y/vl};return Ie.offer=!1,Dn={at:{...o},home:o,begun:!1,sound:0,alone:!1},d.rubbing=Ie.rub=!0,io(),Ie.tup=.001,Ie.tu=o.u,Ie.tv=o.v,{step(l){!s&&(Dn?.begun||le.now-i>.4)&&Ug(l)},move(l,c){if(s)return s.move(l,c);if(!Dn)return;let f=_l(si(l,c)),u=to(l-e,c-t);if(e=l,t=c,r+=u,!f)return;let h=Tt(f.u-o.u)>.15||Tt(f.v-o.v)>.075;if(h&&!Dn.begun)return Dn=null,d.rubbing=Ie.rub=!1,$i(),s=Fg(n),s.move(l,c);Dn.at.u=lt(f.u,o.u-.05,o.u+.05),Dn.at.v=lt(f.v,o.v-.03,o.v+.03),!h&&(Dn.begun||r+(d.scrubs||0)>(Tt(l-n.x0)>Tt(c-n.y0)?12:42))&&Ng(_s(u,40)/700)},up(l){if(s)return s.up(l);Dn&&(Dn.begun||(d.scrubs=(d.scrubs||0)+r,U("tap",{at:[1.46,.78,.47],g:.3}),Be.dab()),d.rub>.5&&!d.corrected&&!l?.cancelled?Dn.alone=!0:xu())}}}function xu(){Dn=null,d.rubbing=Ie.rub=!1,d.corrected||$i()}function Ng(n){if(d.corrected||d.busy||d.phase!=="night")return;let e=Dn;e.begun||(e.begun=!0,Be.pull("rub")),d.rub=_s(d.rubMax??1,d.rub+n),Hn.ticks[5]=0,Hn.smudge=aa(.1,d.rub),ys(),le.now>e.sound&&(e.sound=le.now+.17,U("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),d.rub>=1&&(d.corrected=!0,xu(),Be.rubbed())}function Ug(n){let e=Dn;if(!e)return;if(d.busy||d.phase!=="night"){xu();return}let t=le.now*15;Ie.tu=e.at.u+.03*Math.sin(t),Ie.tv=e.at.v+.012*Math.sin(t+.5),Ng(n*(e.alone?.36:.27))}function Fg(n){let e=De,t=e.sheets.length-1,i=0,r=null;return{move(s,a){let o=(n.y0-a)/(innerHeight*.34);if(!i&&Tt(o)>.03){if(i=o>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,U("page",{at:[1.4,.78,.45],g:.55,rate:.95}),_n(()=>({at:Ya(.8,lt(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(mu*lt(r.f))),up:Ae(-.2,1,.2),...Hd}),"pinch","i"),Kn=1/0}r&&(r.to=i>0?lt(o):lt(1+o))},up(s){if(r){r.held=!1;let a=i>0?r.to:1-r.to;!s.cancelled&&a>.22?(zr(i),Be.page(e.top)):r.to=i>0?0:1,Qn(.1)}else if(!s.cancelled&&!s.moved&&!i){let a=_l(si(s.x,s.y));a&&a.v>.55&&e.top<t?(zr(1),U("page",{at:[1.4,.78,.45],g:.55}),Be.page(e.top)):a&&a.v<.2&&e.top>1&&(zr(-1),U("page",{at:[1.4,.78,.45],g:.55}),Be.page(e.top))}}}}var it=null,zd=new V,Cg=new Wt;function ml(n){let e=Ft[n];if(it)return;it={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},Rt.attach(e),it.p1=e.position.clone(),it.q1=e.quaternion.clone(),d.lifted=n,U("page",{g:.35,rate:1.25});let t=Ur[n].w,i=Ur[n].h,r=Math.tan(be.fov*mu/360);it.d=aa(t/(2*r*be.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),_n(()=>({at:Ae(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:Ae(.5,.45,.7).transformDirection(be.matrixWorld)}),"pinch","t"),Kn=1/0,Be.find(n)}function bl(){!it||!it.to||(it.to=0,Qn(.05),U("page",{g:.25,rate:1.1}))}function aS(n){if(!it)return;it.k+=(it.to-it.k)*(1-eo(-n*8));let e=St(it.k),t=it.m;zd.set(0,.012+.002*Math.sin(le.now*1.3),-it.d).applyMatrix4(be.matrixWorld),Cg.copy(be.quaternion),it.to||(it.parent.updateWorldMatrix(!0,!1),it.p1.copy(it.p0).applyMatrix4(it.parent.matrixWorld),it.parent.getWorldQuaternion(it.q1),it.q1.multiply(it.q0)),t.position.lerpVectors(it.p1,zd,e),t.quaternion.slerpQuaternions(it.q1,Cg,e),!it.to&&it.k<.02&&(it.parent.add(t),t.position.copy(it.p0),t.quaternion.copy(it.q0),t.material.uniforms.probe.value.copy(it.pr),it=null,d.lifted=null)}var oS=(n,e)=>{let t=ps(si(n,e),2,.006);return t?Ae(lt(t.x,-.4,.42),lt(t.y,.5,1.95),.004):Ae(0,1.3,.004)};function lS(n){let e=oS(n.x0,n.y0),t=le.now,i=!1,r=!1;return _n(()=>({at:e,up:Gd,sx:.22,sy:-.34}),"fist","k"),Kn=1/0,{step(){if(!i&&!r&&le.now-t>.34){i=!0,d.pressing=!0,vt.press.p[0]=lt(e.x+.14,-.26,.3),vt.press.at[0]=lt(e.x-.12,-.45,.3);let s=Ae(lt(e.x,-.36,.3),lt(e.y,1.12,1.42),.004);_n(()=>({at:s,up:Ae(0,.25,1),arm:Ae(.42,-.75,.55)}),"palm","p"),U("cloth",{g:.3}),Vt("press",.7),Be.press(!0)}},move(s,a,o,l){if(i)vd(o*.5,l*.5);else if(to(s-n.x0,a-n.y0)>22&&le.now-t<.3)return r=!0,Yi(),"look"},up(s){r=!0,i?(d.pressing=!1,Be.press(!1),Qn(.05),R.at==="press"&&Vt("door",.6)):R.at==="door"&&!s.cancelled&&(Dt.tap=1,U("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),_.rattle=aa(_.rattle,.12),at(14),Qn(.5),Be.knock(le.now))}}}var cS=()=>Ae(-.385+_.bolt*.083,1.15,.058),dl={at:[-.38,1.15,.05]};function hS(n){let e=ps(si(n.x0,n.y0),2,.05)?.x??0,t=_.bolt,i=_.bolt,r=_.bolt,s=0,a=_.bolt,o=le.now;d.bolting=!0,_n(()=>({at:cS(),up:Ae(.1,1,.25)}),"pinch","i"),Kn=1/0,U("bolt_move",{...dl,g:.35,rate:1.2});let l=f=>{let u=_.bolt;_.bolt=f,Tt(f-r)>.16&&(r=f,U("bolt_move",{...dl,g:.7,rate:.92+Math.random()*.16}),at(8)),(f===0&&u>0||f===1&&u<1)&&(U("bolt_clack",{...dl,g:1}),at(22))},c=!1;return{step(f){if(c||!d.siege||!_.bolt||i>.97||le.now-o<.15)return;let u=aa(0,_.bolt-.42*f);t-=_.bolt-u,l(u),a=u},move(f){Tt(f-n.x0)>6&&(c=!0);let u=ps(si(f,n.y0),2,.05);if(!u||!c)return;let h=t+(u.x-e)/.083*.82;!d.allowBolt&&h>.3&&(h=.3+(h-.3)*.16),h=lt(h,0,d.allowBolt?1:aa(.46,i)),s*(h-a)>0?a=h:Tt(h-a)>.07&&(s=Math.sign(h-a),a=h),l(h)},up(f){d.bolting=!1,Qn(.15),!d.allowBolt&&c&&_.bolt>i&&!f?.cancelled&&(U("rattle",{...dl,g:.6}),Be.locked("bolt"));let u=_.bolt,h=!d.allowBolt||f?.cancelled?u>.95&&d.allowBolt?1:0:u>.97?1:u<.1||s<=0?0:u>.4?1:0;h!==u&&(U("bolt_clack",{...dl,g:.9}),at(18)),_.bolt=h,h||(_.creep=0),h===1&&i<.97&&Be.unbolt()}}}function uS(n,e){let t=Ft["p_str"+n].position,i=t.z-.004,r,s,a=0,o=0,l=!1,c=(u,h)=>{let m=ps(si(u,h),2,i);m&&(r=Ae(lt(m.x,t.x-.16,t.x+.16),lt(m.y,t.y-.2,t.y+.12),i),s={u:.5-(r.x-t.x)/.36,v:.5-(r.y-t.y)/.46})},f=u=>{d.board[n]||!s||Tt(s.u-.79)>.16||Tt(s.v-.55)>.13||(le.now>a&&(a=le.now+.16,U("rub",{at:[t.x,t.y,i],g:.55,rate:1.15+Math.random()*.3})),!l&&d.chalk[n]<.01&&(l=!0,Be.dust(n)),Ag(n,s.u+Math.random()*.05-.025,s.v+Math.random()*.04-.02,u)>=1&&(d.board[n]=1,Qn(.6),Be.chalk(n)))};return c(e.x0,e.y0),_n(()=>({at:r,up:Ae(0,.8,.6)}),"point","i"),Kn=1/0,{step(u){f(u*.42)},move(u,h){let m=r;if(c(u,h),!r||!m)return;let v=m.distanceTo(r);o+=v,f(_s(v,.05)*1.5)},up(){Qn(.3)}}}function fS(){let n=le.now,e=_.bolt>.9&&d.allowBolt,t=!1,i=0;_n(()=>({at:Ae(-.33,.995-.03*_.handle,.05),up:Ae(0,.5,1)}),"grip","m"),Kn=1/0;let r=()=>{t||(t=!0,Be.open())};return{step(){t||(_.handle=_s(1,_.handle+.2),e?le.now-n>.3&&r():le.now>i&&(i=le.now+1.1,_.rattle=.7,U("rattle",{at:[-.35,1,.04],g:.7}),at([10,40,10]),Be.locked()))},move(){},up(s){Qn(.3),e&&!s.cancelled&&r()}}}var xr=null,Vd=.98;function Wr(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=Vd+(t-Vd)*n.scale.x,n.scale.y=1+.1*Math.sin(e*mu),n===he.ravicover&&dS(n.visible,e)}function dS(n,e){let t=he.kitbag;t.position.y=_.bagY-(n?.1*(1-St(lt(e*1.3))):0),n&&(t.visible=e>.08)}function pS(n){xr=null;let e=he.ravishape.visible?he.ravishape:he.ravicover,t=0,i=!1;_n(()=>({at:Ae(2.38-1.2*t,.9-.12*t,2.42),up:Ae(0,1,0)}),"grip","m"),Kn=1/0;let r=0;return{move(s,a){i||(t=lt(to(s-n.x0,a-n.y0)/(innerHeight*.24)),Tt(t-r)>.3&&(r=t,U("blanket",{at:[1.7,.8,2.5],g:.6})),Wr(e,St(t)*.9),t>=1&&(i=!0,Qn(.1),Wr(e,0),Be.pull(e===he.ravishape?"shape":"cover")))},up(s){i||(t<.3&&!s?.cancelled&&(t=.25,U("blanket",{at:[1.7,.8,2.5],g:.55}),Wr(e,St(t)*.9),at(9)),Qn(.1),xr={o:e,k:St(t)*.9})}}}var an=(...n)=>e=>ms(e,n),Bd=new Wt,uu=new V,fu=new V,ja=(n,e=.012)=>t=>{let i=Ft[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(Bd).invert(),uu.copy(t.origin).sub(zd.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(Bd),fu.copy(t.direction).applyQuaternion(Bd);let r=-uu.z/fu.z;if(!(r>0))return null;let s=uu.x+fu.x*r,a=uu.y+fu.y*r;return Tt(s)>=Ur[n].w/2+e||Tt(a)>=Ur[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},ro=[["L",2.55,0,"chin"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),mS=()=>d.phase!=="hut"&&d.phase!=="title"&&d.phase!=="roll"&&d.phase!=="last"&&d.phase!=="end",Pt=()=>mS()&&!d.busy,Og=()=>Pt()&&_.door<.15,Ig=()=>Og()||d.morning===1&&_.door<.15,pu=[{id:"watchPhone",when:()=>d.watch==="ring"||d.watch==="talk",hit:an(1.72,.87,.26,.36,.28,.34),tap:()=>{d.watch==="ring"?(d.watch="talk",pl()):(d.watch="",Gn())}},{id:"watchTap",when:()=>d.watch==="tap",hit:()=>.01,tap:()=>{d.signal.length>=3||(d.signal.push(le.now),Li(Ae(-.18,1.32,.055),"fist","k",.26),U("knock_me",{at:[-.18,1.32,.055],g:1}),at(14))}},{id:"title",when:()=>d.phase==="title",hit:()=>0,tap:()=>Be.title()},{id:"putback",when:()=>it&&it.to,hit:()=>0,tap:bl},{id:"endpage",when:()=>d.phase==="end",hit:an(1.4,.78,.475,.3,.04,.42),grab:n=>({move(){},up(){Be.page("end")}})},{id:"tick",when:()=>d.phase==="roll"||d.phase==="last"&&R.at==="book",at:["book"],hit:n=>{let e=_l(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*vl+12-Or(0))/62);return t<0||t>7||e.v<.26?null:(pu.row=t,.01)},tap:()=>Be.tick(pu.row)},{id:"rub",when:()=>d.phase==="night"&&Pt()&&!d.corrected&&De.sheets[De.top]?.canvas===Hn.page&&De.sheets[De.top].f<.05,at:["book"],hit:n=>{let e=_l(n),t=qr(5);return e&&Tt(e.u-t.x/gu)<.12&&Tt(e.v-t.y/vl)<.052?.01:null},grab:sS},{id:"page",when:()=>Pt()&&d.phase!=="last",at:["book"],hit:an(1.4,.78,.475,.26,.04,.36),grab:Fg},{id:"book",when:()=>Pt()&&R.at!=="book",hit:an(1.4,.78,.475,.26,.05,.36),go:"book"},{id:"dial",when:()=>Pt()&&!vr&&!(d.ringing&&!_.held),at:["dial"],hit:n=>{let{r:e}=al(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=al(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Tt(e.a-us(r));s=_s(s,Tt(s-2*mu)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(_.held||pl(),eS(t,e.a))}},{id:"phone",when:Pt,hit:an(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(_.held){Gn();return}if(R.at==="dial"||d.ringing&&R.at==="desk")pl();else{let n=d.ringing;await _i(n?"desk":"dial")&&(n||d.ringing)&&pl()}}},{id:"torch",when:()=>Pt()&&!_.torch,hit:an(1.94,.77,.48,.17,.12,.22),tap:async()=>{R.at!=="desk"&&R.at!=="dial"&&!await _i("desk")||(_.torch=!0,_.torchOn=!0,U("torch",{g:.7}),U("cloth",{g:.3}),at(12),Be.find("torch"))}},{id:"leaf",when:()=>Pt()&&_.doorTo>.5&&_.door>.7,at:["open","door"],hit:an(.43,1.03,.45,.12,2.02,.92),tap:()=>{Li(Ae(.4,1,.8),"palm","p",.5),Be.shut()}},{id:"out",when:()=>Pt()&&_.door>.7,at:["open","door"],hit:an(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>Pt()&&_.door>.7&&vt[R.at].out,hit:an(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,44].map(n=>({id:"chalk"+n,when:()=>Pt()&&d.phase==="night"&&!d.board[n],at:["d"+n],hit:ja("p_str"+n,.02),grab:e=>uS(n,e)})),{id:"count43",when:Pt,at:["d43"],hit:ja("p_str43",.02),tap:()=>{let n=Ft.p_str43.position;Li(Ae(n.x-.09,n.y-.04,n.z-.004),"point","i",.6),U("tap",{at:[n.x,n.y,n.z],g:.4}),Be.dust(43)}},...[42,43].map(n=>({id:"d"+n,when:()=>Pt()&&vt[R.at].out,hit:an(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(R.at!=="d"+n){_i("d"+n);return}let e=vt[R.at].at[0]+.5;Li(Ae(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)U("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});Be.other(n)}})),{id:"bolt",when:Ig,at:["door"],hit:n=>{let e=ms(n,[-.385+_.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:hS},{id:"handle",when:Ig,at:["door"],hit:n=>{let e=ms(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:fS},{id:"switch",when:Pt,at:["door","lockRavi","orders"],hit:an(-.66,1.32,.02,.13,.17,.06),tap:()=>{Li(Ae(-.65,1.32,.035),"point","i",.5),U("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),Be.switch()}},{id:"gap",when:Og,at:["door"],hit:an(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:Pt,at:["door"],hit:n=>_.door<.1?ms(n,[0,1.15,0,.92,1.8,.03]):null,grab:lS},{id:"knockout",when:()=>d.shutOut,hit:n=>ms(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=Ae(lt(si(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);Li(e,"fist","k",.5),U("knock_me",{at:[e.x,1.3,-.1],g:1}),_.rattle=.12,at(14),Be.knock(le.now)}},{id:"door",when:()=>Pt()&&R.at!=="door"&&!vt[R.at].out&&_.door<.7,hit:an(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>Pt()&&!["door","open"].includes(R.at)&&!vt[R.at].out&&_.door>.7,hit:an(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>Pt()&&!_.held,at:["desk","dial"],hit:ja("p_card",.012),tap:()=>ml("p_card")},{id:"lever",when:Pt,at:["desk","dial"],hit:an(1.575,1.66,.02,.12,.26,.08),tap:()=>{U("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),at(8),Be.lever()}},{id:"orders",when:Pt,hit:an(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_note","p_photo"].map(n=>({id:n,when:()=>Pt()&&Tt(_.lockRavi)>1,at:["lockRavi"],hit:ja(n,.026),tap:()=>ml(n)})),{id:"p_birthday",when:()=>Pt()&&Tt(_.lockRavi)>1,at:["lockRavi"],hit:ja("p_birthday",.03),tap:()=>ml("p_birthday")},{id:"p_cig",when:()=>Pt()&&Tt(_.lockLee)>1,at:["lockLee"],hit:ja("p_cig",.03),tap:()=>ml("p_cig")},{id:"boots",when:()=>Pt()&&Tt(_.lockLee)>1,at:["lockLee","low"],hit:an(-1.6,.2,.3,.5,.3,.5),tap:async()=>{R.at!=="low"&&!await _i("low")||(Li(Ae(-1.52,.2,.46),"point","i",.9),U("drip",{at:[-1.5,.2,.4],g:.8}),Be.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:Pt,hit:an(e,.97,.28,.58,1.85,.54),tap:async()=>{if(R.at!==n){let t=!["lockRavi","lockLee","low"].includes(R.at);if(!await _i(n))return;if(Tt(_[n+"To"])>1||t&&d.found.size<1){n==="lockRavi"&&Tt(_.lockRaviTo)>1&&en(-.76,1.27,.5,.9);return}}Tt(_[n+"To"])<1?gS(n,e):n==="lockRavi"&&(U("page",{g:.25}),en(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>Pt()&&!d.bare,at:["bed"],hit:an(1.95,.68,2.55,1.95,.6,1),grab:pS},{id:"bedRavi",when:Pt,hit:an(1.95,.62,2.55,1.95,.6,1),go:"bed"},...ro.map(n=>({id:"sleep",when:Pt,hit:an(...n.box),tap:async()=>{to(be.position.x-n.at[0],be.position.z-n.at[2])>2.9?await _i(n.at[2]>4?"aisle":"bed")&&en(...n.at):Be.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:Pt,hit:an(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],Wd=n=>pu.unshift(...n);function gS(n,e){let t=Tt(_[n+"To"])<1;_[n+"To"]=t?2.6*(_.lockSign||1):0,Li(Ae(e+.22,1.15,.56),"pinch","i",.5),U(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),at(12),t&&(Be.find(n),n==="lockRavi"&&en(-.76,1.27,.5,.9))}var xS=["door","lockRavi","lockLee","bed","aisle","window","desk"];function vS(n,e){let t=ps(si(n,e),1,0);if(t&&vt[R.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Tt(t.x)>2.9)return null;let i=null,r=9;for(let s of xS){let a=to(vt[s].p[0]-t.x,vt[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var _S=new Set(["in","chalk42","chalk44","count43","d42","d43","knockout","putback"]);function kg(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=si(n+r,e+s);for(let l of pu){if(d.phase==="night"&&vt[R.at].out&&!_S.has(l.id)||l.when&&!l.when()||l.at&&!jw(l))continue;let c=l.hit(o);c==null||c!==c||c+a<i&&(i=c+a,t=l)}if(t&&!r&&!s)break}return t}function Pg(n){_.held&&Gn(),_i(n)}var oi=null;function qd(n,e,t,i){if(Be.any(),oi){if(!i)return;vu(oi.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:le.now,moved:!1,h:null,target:null};if(oi=r,_.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(R.at)){r.target={tap(){_.torchOn=!_.torchOn,U("torch",{g:.6,rate:_.torchOn?1:.92}),at(8)}};return}r.target=kg(e,t),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function Xd(n,e,t){let i=oi;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,to(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&d.phase!=="title"&&(R.grab=!0,vd(r,s))}function Yd(n){let e=oi;if(!e||e.id!==n)return;if(oi=null,R.grab=!1,e.h){e.h.up(e);return}if(e.moved){let i=vt[R.at].up;i&&R.t>=1&&Pt()&&Tt(e.x-e.x0)>innerWidth*.3&&Tt(e.x-e.x0)>Tt(e.y-e.y0)*1.3&&Pg(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==R.at&&_i(t.go);else if(Pt()){let i=vS(e.x,e.y),r=vt[R.at].up;r?Pg(r):_.held?Gn():i&&i!==R.at&&_i(i)}}}var vu=n=>{if(oi&&(n==null||n===oi.id)){let e=oi;oi=null,R.grab=!1,e.cancelled=!0,e.h?.up(e)}};function Zd(n){oi?.h?.step?.(n),tS(n),rS(n),aS(n),_.handle>.01&&(_.handle*=eo(-n*5)),xr&&(xr.k*=eo(-n*7),Wr(xr.o,xr.k),xr.k<.01&&(Wr(xr.o,0),xr=null)),_.boltTurn=(_.boltTurn||0)+((d.bolting?.5:0)-(_.boltTurn||0))*(1-eo(-n*12)),Tn.muffle+=((d.pressing?1:R.at==="gap"?.7:R.at==="door"?.25:0)-Tn.muffle)*(1-eo(-n*6)),Tn.inside=St(Tt(_.door)/1.2),le.now>Kn&&(Yi(),Kn=1/0)}function _u(){oi=null,vr=null,gl=null,xr=null,Kn=0,Ie.on=Ie.lay=Ie.rub=Ie.offer=!1,Dn=null,_.dial=0,it&&(it.m.material.uniforms.probe.value.copy(it.pr),it.parent.add(it.m),it.m.position.copy(it.p0),it.m.quaternion.copy(it.q0),it=null),d.lifted=null,Yi(),_.held=!1}var{abs:oa,sign:Bg,max:yS,min:bS,exp:zg,random:wS,sin:SS}=Math,ve={on:!1,kind:"it",x:-14,tx:-14,speed:1.05,stride:0,foot:0,down:0,away:!1,near:0},so=()=>ve.kind==="ravi",Vg={it:.7,ravi:.46};function yu(n,e){Object.assign(ve,{on:!0,kind:n,x:e,tx:e,stride:0,foot:0,down:0,away:!1,near:0,face:void 0,z:void 0,inside:!1}),ve.speed=n==="it"?1.12:.52}var bs=()=>{ve.on=!1,Yt.it.on=Yt.ravi.on=!1,Pe.sil.value.y=0,Pe.feet.value.z=0},wl=async(n,e)=>{ve.tx=n,e&&(ve.speed=e),await Ze(()=>oa(ve.x-ve.tx)<.02)};function MS(){let n=[ve.x,.1,-1],e=ve.quiet?.35:.9;so()?ve.foot++%2?U("drag",{at:n,via:"out",g:e*.8,rate:.95+wS()*.1}):U("boot"+ve.foot%3,{at:n,via:"out",g:e*.7,rate:.92}):U("boot"+ve.foot++%3,{at:n,via:"out",g:e,rate:1})}function Gg(n){let e=ve,t=Pe.sil.value,i=Pe.feet.value;if(e.on){let r=e.tx-e.x;if(oa(r)>.02){let u=bS(oa(r),e.speed*n);e.x+=Bg(r)*u,e.stride+=u,e.stride>Vg[e.kind]&&(e.stride=0,MS())}else e.x=e.tx;let s=oa(r)>.02,a=so()?SS(e.stride/Vg.ravi*6.28)*.05:0;t.set(e.x+a,(e.down?0:.92)*St((9-oa(e.x))/4),.16);let o=s?.06:0,l=e.down?.26:.11;i.set(e.x-l+o,e.x+l-o,oa(e.x)<1.3?1:0);let c=Yt[e.kind],f=Yt[e.kind==="it"?"ravi":"it"];if(f.on=!1,c.lit=e.kind==="it"&&vt[R.at].out?.4:void 0,c.on=oa(e.x)<(vt[R.at].out?15:2)&&!e.inside&&!(e.down&&e.kind==="ravi"&&R.at!=="gap"),vt[R.at].out&&!so()&&s){let u=Math.floor(e.x/.8)*.8;u!==e.q&&(e.q=u,_.dip=.13)}else e.q=e.x;c.x=e.q+.02,c.z=e.z??(vt[R.at].out?-1.15:-.78)-(e.back||0)-(so()&&R.at==="gap"?.16:0),c.yaw=s?Bg(r)*1.57:e.face??(e.away?3.14:0),c.y=so()?-.03:0,c.rz=so()?R.at==="gap"?.28:.12:0}else t.y*=zg(-n*6),i.z*=zg(-n*8)}async function jn(n=[.55,.55],e={}){let t=n.length+1;e.silent||Re(e.text||["","(One knock.)","(Two knocks.)","(Three knocks.)","(Four knocks.)"][t]||`(${t} knocks.)`,"",2.4,2);for(let i=0;i<t;i++)U(e.sound||"knock"+i%3,{at:[ve.x+.05,e.low?.5:1.32,-.12],via:"out",g:e.g??1,rate:e.rate||1}),_.rattle=yS(_.rattle,.22*(e.g??1)),at(R.at==="press"||R.at==="door"?18:0),i<t-1&&await C(n[i])}function la(n=1){U("thump",{at:[ve.x,1.1,-.1],via:"out",g:n}),_.rattle=1.3*n,R.shake=R.at==="press"?.8*n:R.at==="door"?.4*n:.12,at([30,30,40])}var{sin:dn,cos:$d,exp:ca,random:bu,max:N3,min:U3,PI:Sl,abs:F3}=Math,ei=(n,e,t)=>new V(n,e,t),Hg=["lean","sit","fallen","slump"],k={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:ei(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:ei(4.42,-1.22,-1.46),beamAim:ei(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0},Ml={lean:ei(),sit:ei()},on={},wu=[],Tl=()=>k.ready||=M0().then(n=>(wu=n,TS(),k.ok=!0,!0)).catch(n=>(console.warn("hut",n),k.ready=null,!1));function Xr(n,e){return n.layers.set(1),n.frustumCulled=!1,Rt.add(n),on[e]=n,n}var ao=(n,e)=>Bs(n,e,{transparent:!0,depthWrite:!1,blending:No});function TS(){for(let o of wu)he[o].layers.set(1),he[o].visible=!0;Dt.mesh.layers.enable(1);for(let[o,l,c]of[[0,-26,0],[24,0,-Sl/2],[-24,0,Sl/2]]){let f=new dt(vn(90,40),Jo(-1));f.position.set(o,6,l),f.rotation.y=c,Xr(f,"sky"+c)}let n="uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}";for(let[o,l,c]of[[-1.92,.62,5],[-3.4,.72,16],[-6.2,.7,26]]){let f=new dt(vn(c,7),ao(o<-3?n.replace("i<3","i<2"):n,{dense:{value:l}}));f.position.set(0,2.6,o),Xr(f,"rain"+o)}let e=new dt(vn(9,7),ao(n.replace("i<3","i<2"),{dense:{value:.72}}));e.rotation.y=Sl/2,e.position.set(7.5,2.4,-2),Xr(e,"rainside");let t=qg([[0,0,0],[0,.042,0]],.0011,[196,158,104]);Xr(t,"stick");let i=qg([[0,.04,0],[0,.0455,0]],.0019,[120,26,16]);t.add(i),i.layers.set(1),Xr(new dt(vn(.13,.17),ao("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),Xr(new dt(vn(.05,.05),ao("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new dt(ES(.053,.015,.036),Jn({tex:Ji(AS()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,Xr(r,"box");let s=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[o,l,c,f]of s){let u=new dt(vn(2.6*f,2.6*f),ao("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));u.position.set(o,l,c),Xr(u,"camp"+o).face=!0}let a=new dt(vn(.07,.07),ao("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));a.position.set(-.35,.578,.52),a.rotation.x=-Sl/2,Xr(a,"lens");for(let o of["lean","sit"]){let l=he["ravi_"+o];l.userData.q=l.quaternion.clone(),l.userData.y=l.position.y}he.extra.userData.far=he.extra.position.clone(),he.extra.material.defines.RANGE_VISITOR=1;for(let[o,[l,c,f,u]]of Object.entries(Kd)){let h=he["ravi_"+o].material;h.defines.RAVI=h.defines["RAVI_"+o.toUpperCase()]=1;let m=ei(...f).normalize(),v=ei(...u).cross(m).normalize(),w=m.clone().cross(v),x=new et().set(m.x,v.x,w.x,m.y,v.y,w.y,m.z,v.z,w.z);Object.assign(h.uniforms,{eyeMid:{value:ei(...l)},neck:{value:ei(...c)},faceAxes:{value:x},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}Ml.lean.set(...Wg.lean),Ml.sit.set(...Wg.sit)}var Kd={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.2779,.56445,.3251],[.192,.505,.203],[.728,-.067,-.683],[.46,-.75,.48]],fallen:[[.036,.812,.0078],[.017,.677,.005],[-.047,.1,-.994],[.88,.47,0]]},Wg={lean:[.31,.895,.23],sit:[.3,.99,.31]};function AS(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function ES(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],o=[];return i.forEach(([l,c,f,u,h,m,v,w,x],p)=>{let S=ei(u,h,m).cross(ei(v,w,x)).normalize(),P=p===2||p===3;for(let[E,I]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(l+u*E+v*I,c+h*E+w*I,f+m*E+x*I),s.push(S.x,S.y,S.z),a.push(P?E+.5:.5+E*.02,P?I+.5:.06);o.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}),Ci(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function qg([n,e],t,i){let r=[],s=[],a=[],o=[],l=6;for(let[c,f]of[[n[1],0],[e[1],l]])for(let u=0;u<l;u++){let h=u/l*2*Sl;if(r.push($d(h)*t,c,dn(h)*t),s.push($d(h),0,dn(h)),a.push(...i.map(m=>(m/255)**2*255),255),!f){let m=(u+1)%l;o.push(u,u+l,m,m,u+l,m+l)}}return new dt(Ci(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(a),new Uint16Array(o)),Jn({vcol:!0,live:1}))}function oo(n){k.on=n,_.hut=n?k.expo:0,be.layers.set(n?1:0),be.far=60,Pe.bare.value=n?1:0,Pe.lampAt.value.set(1.162,1.07,.292),Dt.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Yt.it.on=Yt.ravi.on=!1,Pe.gap.value=0)}function _r(n){if(k.pose=n,k.voice=null,k.glance=k.nod=k.tilt=k.brow=k.smile=k.clasp=0,k.arm=-.12,k.blinkAt=Qt+1.35,k.shiftAt=Qt+.6,k.eyeX=k.eyeY=0,Kd[n]){let e=he["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture"])e[t].value.fill(0)}}function RS(n){let e=he["ravi_"+k.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=k.pose==="fallen",o=k.pose==="sit",l=Qt-k.blinkAt;i[0]=St(l/.065)*(1-St((l-.075)/.115)),l>.19&&(k.blinkAt=Qt+(a?1.2:2.4)+bu()*2.6),Qt>=k.shiftAt&&(k.shiftAt=Qt+.55+bu()*1.8,k.eyeX=(bu()-.5)*.003,k.eyeY=(bu()-.7)*.002);let c=1-ca(-n*4.6),f=1-ca(-n*21),u=k.voice?.energy?.()||0;if(i[1]+=(u-i[1])*(1-ca(-n*(u>i[1]?32:16))),i[2]+=(k.brow+.32*u-i[2])*c,i[3]+=(k.smile-i[3])*c,s[0]+=(k.eyeX+lt(k.glance-t[0],-.4,.4)*.007-s[0])*f,s[1]+=(k.eyeY-.008*k.nod-s[1])*f,t[0]+=(k.glance+.02*dn(Qt*1.6)-t[0])*c,t[1]+=(k.nod+.017*dn(Qt*2.3)+.044*i[1]-t[1])*c,r[0]+=(k.arm+.035*dn(Qt*1.9)-r[0])*(1-ca(-n*3.2)),r[1]+=((k.clasp?.05:.52+.27*dn(Qt*4.3))-r[1])*c,r[2]+=(k.tilt+(a?.013:.009)*dn(Qt*1.23)-r[2])*c,o){let h=$d(r[0]),m=dn(r[0]);Ml.sit.set(.04+h*.297-m*.261,.36+m*.297+h*.261,.432),Ml.sit.applyQuaternion(he.ravi_sit.quaternion).add(he.ravi_sit.position)}}var CS=ei(0,1,0),Yg=ei(),Xg=ei(),IS=new Wt,Qt=0,Al=(n,e,t)=>Yg.set(n,e,t).applyMatrix4(be.matrixWorld).clone();function Zg(n){if(!k.on)return;Qt+=n;for(let i of Hg){let r=he["ravi_"+i];if(r.visible=k.pose===i,r.visible&&r.userData.q){let s=.006*dn(Qt*1.3)+.003*dn(Qt*.53);r.rotation.set(s,0,.5*s),r.position.y=r.userData.y+.002*dn(Qt*1.3)}if(i==="fallen"&&r.visible){let s=.01*dn(Qt*2.1)+.006*dn(Qt*5.3);r.rotation.set(s,.5*s,s)}}Kd[k.pose]&&RS(n),k.near?he.extra.position.set(-.18,-.12,-5.4):he.extra.position.copy(he.extra.userData.far),he.extra.visible=k.extra,he.hutphone.visible=k.handset,he.morningphone.visible=!k.handset,he.huttorch.visible=k.torch,on.lens.visible=k.torch;for(let i in on)i.startsWith("rain")&&(on[i].visible=k.rain>.02);for(let i in on)on[i].face&&(on[i].quaternion.copy(be.quaternion),on[i].visible=!k.morning);k.flame+=(k.flameTo-k.flame)*(1-ca(-n*(k.flameTo>k.flame?16:9)));let e=k.flame*(.9+.07*dn(Qt*19)+.05*dn(Qt*31+1)+.03*dn(Qt*47));_.L.lamp=_.T.lamp=0,Pe.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),Pe.lampAt.value.copy(k.at).add(Yg.set(.002*dn(Qt*23),.022,.002*dn(Qt*17))),on.stick.visible=k.stick>0,on.stick.visible&&(on.stick.position.copy(k.base||=ei(1,1,.5)),on.stick.quaternion.setFromUnitVectors(CS,Xg.copy(k.at).sub(k.base).normalize())),on.flame.visible=k.flame>.02,on.flame.position.copy(k.at).y+=.021,on.flame.quaternion.copy(be.quaternion),on.box.visible=k.box,k.box&&(on.box.position.copy(Al(-.068,-.145-.2*(1-St(k.boxK??1)),-.44)),on.box.quaternion.copy(be.quaternion).multiply(IS.setFromAxisAngle(Xg.set(1,.25,.1).normalize(),.75)));let t=Ml[k.pose];k.ember+=(k.emberTo-k.ember)*(1-ca(-n*2.4)),on.ember.visible=!!t&&k.ember>.02,t&&(on.ember.position.copy(t),on.ember.quaternion.copy(be.quaternion),on.ember.material.uniforms.k.value=k.ember*(.8+.2*dn(Qt*9))),k.beam+=(k.beamTo-k.beam)*(1-ca(-n*6)),Pe.torch.value=(k.pose==="fallen"?.52:1)*k.beam*(.94+.06*dn(Qt*27)),Pe.torchAt.value.copy(k.beamAt),Pe.torchTo.value.copy(k.beamAim).sub(k.beamAt).normalize();for(let i of Hg)he["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);Pe.amb.value.multiplyScalar(1.4),_.hut=k.expo,Pe.gap.value=0}var Qd=()=>{let n=be.layers.mask,e={};be.layers.set(1);for(let t of wu)e[t]=he[t].visible,he[t].visible=!0;In.compile(Rt,be),In.render(Rt,be);for(let t of wu)he[t].visible=e[t];be.layers.mask=n};var{random:tp,hypot:J3,min:$3,max:Jg,PI:PS,sin:LS}=Math,Tu=[.2,1,.15],Su=[.8,.45,-.06],ep=[11,1.5,-6],ue={},Ru;ue.hold=()=>Kg();var $g=n=>{Ru=n};async function wn(n,e=.5,t={}){let i=await Ru(n,"Ravi",{at:ue.voice||Tu,g:2.1,wet:.15,ref:1.2,face:!!k.pose,...t},e);return k.voice=i,await C(i.len+e),k.voice=null,!0}var El=async(n,e=.4)=>{let t=await Ru(n,"You",{via:"head",g:1},e);await C(t.len+e)},Au=(n,e=!0)=>{Pe.flash.value=n,C(.1).then(()=>{Pe.flash.value=n*.75}),C(.22).then(()=>{Pe.flash.value=Jg(Pe.flash.value,n*.9)}),e&&U("thunder"+(tp()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},DS=n=>{Object.assign(_.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},jd=()=>Al(-.068+.03*ue.k,-.132+.007*ue.k,-.43);function Kg(){let n=()=>(ue.lit?Ae(-.42,.9,-.05):Ae(-.92,.34,-.12)).normalize().transformDirection(be.matrixWorld);k.stick=1,_n(()=>{let e=k.at.clone().addScaledVector(n(),-.046);return k.base=e,{at:e,up:ue.lit?Ae(.75,.55,.35).transformDirection(be.matrixWorld):Ae(-.3,1,.2),sx:ue.lit?.44:.3,sy:ue.lit?-.56:-.46,sz:ue.lit?-.12:-.02}},"pinch","i")}var NS=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!ue.strike||(i=Jg(i,Math.hypot(s-n.x0,a-n.y0)/e),ue.k=.8-1.65*lt(i),!r&&i>.18&&(r=!0,U("strike",{at:[.95,.95,.45],g:1,rate:.95+tp()*.1}),at(10)),i>=1&&(t=!0,ue.struck=!0))},up(s){t||!ue.strike||(ue.k=.8,!(s?.cancelled||!r)&&(ue.tries++,k.flame=.95,at(12),sn("Swipe across the box",3)))}}};Wd([{id:"strike",when:()=>k.on&&ue.strike,hit:()=>.001,grab:NS},{id:"crate",when:()=>k.on&&ue.knock,hit:()=>.001,tap:n=>{ue.taps.push(le.now);let e=si(n.x0,n.y0),t=(Su[1]-e.origin.y)/e.direction.y,i=t>0?e.at(t,Ae()):Ae(...Su);Li(Ae(lt(i.x,.62,.98),Su[1],lt(i.z,-.16,.08)),"fist","k",.5),U("knock1",{at:Su,g:1.2,rate:1.15}),at(14)}},{id:"run",when:()=>k.on&&ue.run,hit:()=>.001,tap:()=>{ue.gone=!0}},{id:"hold",when:()=>k.on&&ue.reach,hit:()=>.001,grab:()=>(ue.holding=!0,U("grip",{at:[4.4,-.4,-1.8],g:1}),at([18,30,18]),{move(){},up(){ue.holding=!1}})},{id:"receiver",when:()=>k.on&&ue.receiver,hit:()=>.001,tap:()=>{ue.lifted=!0}}]);async function Cu(){for(let o in ue)delete ue[o];Object.assign(ue,{k:.8,tries:0,taps:[]}),d.phase="hut";let n=Tl(),e=!1;if(await ra("2150","Pulau Tekong, August 1996. The range, out of bounds.",3.6),n.then(o=>{e=o?"yes":"no"}),await Ze(()=>e,14),e!=="yes")return;Qd(),oo(!0),Object.assign(k,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),_r("lean"),DS({moon:.3,spill:.22}),Object.assign(_.L,_.T),vi("hut"),Mt("fan",0,.1),Mt("zinc",1,1.2),Mt("rain",.7,1),Mt("rainOut",0,.1),Mt("night",.8,1),R.onStep=()=>k.on&&U("mud"+(ue.step=((ue.step||0)+1)%3),{at:[R.p.x,.05,R.p.z],g:.9}),await It(0,1.8),await C(.5),await wn("h_lee",.5),Au(.22),await C(.5),await wn("h_light",.3),k.box=!0;for(let o=0;o<=12;o++)k.boxK=o/12,await C(.03);k.at.copy(jd()),ue.lit=!1,Kg(),ue.strike=!0;let t=le.now,i=!1;for(;!ue.struck&&le.now-t<24;)k.at.copy(jd()),!i&&le.now-t>1.6&&!ue.tries&&(i=!0,sn("Swipe across the box",9)),await Ze(()=>ue.struck,.001);ue.strike=!1,bn(),U("flare",{at:[.9,1,.45],g:1.1}),at([10,20,30]),k.flame=1.6,k.flameTo=1,ue.lit=!0,k.expo=2;let r=jd(),s=Ae(.375,.925,.285);await C(.45);for(let o=1;o<=40;o++)k.at.lerpVectors(r,s,St(o/40)).y+=.05*LS(o/40*PS),o===8&&(k.box=!1),await C(.028);await C(.35),k.emberTo=1,U("puff",{at:Tu,g:.5,rate:1.5}),await C(1.1),k.emberTo=.5;let a=Ae(.6,1,.33);for(let o=1;o<=24;o++)k.at.lerpVectors(s,a,St(o/24)),await C(.03);U("puff",{at:Tu,g:.8}),await wn("h_last",.9),k.flameTo=.55,await C(.7),k.flame=0,k.flameTo=0,U("fizz",{at:[.6,1,.3],g:.8}),k.stick=0,Yi(),await C(.35),_r(""),await C(.75),_r("sit"),k.expo=2.5,U("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])_.tubeF=o,_.L.tube=_.T.tube=1,await C(.07);U("tap",{at:[-.3,.6,.5],g:.9}),await C(.4),_.tubeF=1,await C(1),OS(),await Ct("I\u2019d asked why we had to come all this way for a smoke. Ravi knew the place.",4.9),k.smile=0,k.tilt=.035,k.arm=-.22,k.brow=.6,k.glance=-.42,await wn("h_seven",.2,{delay:.2}),R.grab||en(-4.6,.75,-8.6,.7),await C(.9),Au(1),await C(2.6),k.arm=-.55,k.brow=0,k.glance=.38,await wn("h_phone",.4),R.grab||en(.55,1.3,1.5,.8),await C(2.4),k.glance=0,Eu(),await C(.6),await Ct("I told him one day he\u2019d get us confined for the weekend.",3),k.smile=.95,k.tilt=-.075,k.arm=-.52,await wn("h_sunday",1.1),k.glance=-.22,k.arm=-.68,await Ct("He\u2019d been putting aside two dollars a day for a cake.",4.2),k.tilt=.04,k.glance=0,k.smile=.52,await Ct("I asked what kind. He said, \u201CThe one with the whole tin of peaches on top.\u201D",5.6),U("puff",{at:Tu,g:.35}),k.arm=-.12,k.emberTo=1,await Ct("He\u2019d counted me in for Sunday lunch. His mum always did.",4.4),k.emberTo=.45,await US(),k.brow=.9,k.tilt=.045,await wn("h_ans",.7),await El("h_can",.7),await Ct("\u201CWait. If I hear someone outside, how do I know it\u2019s you?\u201D",4.2),k.tilt=-.08,k.brow=-.55,k.arm=-.36,await wn("h_knock",.3),en(.62,.55,0,.9),await C(.3),await wn("h_try",.1),k.nod=.2,k.arm=-.67,await kS(),k.nod=0,k.smile=.75,k.tilt=.055,Eu(),await wn("h_see",1.2),await FS(),k.arm=-.56,k.tilt=-.06,await wn("h_book",1),await Ct("\u201CThen I\u2019m leaving your box blank.\u201D",2.8),await BS()}async function US(){ue.listening=!0,k.smile=0,k.arm=-.7,k.brow=-.8,k.glance=.65,U("mud0",{at:[6,0,-4],g:1.4,ref:4}),await C(.65),U("torch",{at:[-.3,.6,.5],g:.8}),_.tubeF=.025,k.emberTo=.03,R.grab||en(4,1.1,-5,1.3),_.T.spill=1,await Ct("A torch swept across the gate. Sergeant was doing his rounds.",4.2),_.T.spill=.22;for(let n=0;n<5;n++)U("mud"+n%3,{at:[6+n,0,-4-n],g:1.4-.22*n,ref:4}),await C(.55);Eu(),k.glance=0,_.tubeF=.7,ue.listening=!1,await Ct("So much for Sunday lunch if he caught us.",4.7),await Ct("We\u2019d go back separately. I was on duty, so I had to get back for roll call.",4.3),await Ct("Ravi would wait here. After lights out I\u2019d have to let him in.",4.8)}var Eu=()=>{R.grab||en(-.02,.86,-.33,.8)};async function FS(){let n=ue.taps.length===3,e=n?[ue.taps[1]-ue.taps[0],ue.taps[2]-ue.taps[1]]:[.4,.4];ue.listening=!0,Mt("zinc",.24,.3),Mt("rain",.18,.3),await C(.55);let t=[-1.55,1.3,-11.75];for(let i=0;i<3;i++)U("knock1",{at:t,g:.94,ref:9,rate:1.15,lp:2200}),i||(k.glance=-.52,k.arm=-.18,k.brow=-.85,k.tilt=0,Re(n?"(My three knocks. Out on the range.)":"(Three knocks from the range.)","",2.3,2)),i<2&&await C(lt(e[i],.14,.9));await C(1.1),await Ct("I started to get up. Ravi was counting the targets again.",4),await wn("h_why",.45),await El("h_miss",.5),await wn("h_extra",.35),R.grab||en(...t,1.1),await C(1.1),_.tubeF=.04,k.extra=!0,Au(1),await C(.65),k.extra=!1,await C(.68),k.near=!0,k.extra=!0,Au(.84,!1),await C(.64),k.extra=k.near=!1,_.tubeF=1,Mt("zinc",1,.65),Mt("rain",.7,.65),ue.listening=!1,await C(.65),k.glance=0,Eu()}async function OS(){for(;k.on&&k.pose==="sit"&&_.T.tube&&(await C(5+tp()*6),!!_.T.tube);)ue.listening||(_.tubeF=.25,await C(.07),_.tubeF=1,await C(.09),_.tubeF=.5,await C(.05),_.tubeF=1)}async function kS(){let n=0;for(let e=0;e<4;e++){ue.taps=[],ue.knock=!0;let t=le.now;if(e||C(3.5).then(()=>{ue.knock&&!ue.taps.length&&sn("Knock on the crate",8)}),await Ze(()=>ue.taps.length&&le.now-ue.taps[ue.taps.length-1]>.95,11),ue.knock=!1,bn(),ue.taps.length===3||e===3)break;n++;for(let i=0;i<3;i++)U("knock1",{at:[.1,.4,.1],g:1,rate:1.05}),await C(.4);if(Re("(He knocks. One, two, three.)","",2.4,2),!ue.taps.length&&n>1)break;await C(.7)}await C(.25);for(let e=0;e<2;e++)U("knock2",{at:[.1,.4,.1],g:1.1,rate:1.05}),await C(.36);Re("(Ravi knocks twice.)","",2,2),await C(.7)}async function BS(){U("whistle",{at:ep,g:1.3,ref:4}),Re("(A whistle.)","",2,2),await C(.6);let n=Ru("s_who","Sergeant",{at:ep,g:2.6,ref:4,wet:.5},.1);_.T.spill=1,R.grab||en(4,1.1,-5,1.6),await n,await C(.7),_.T.tube=0,_.tubeF=0,U("torch",{at:[-.3,.6,.5],g:.9}),k.emberTo=k.ember=0,k.torch=!1,_r(""),ue.run=!0,wn("h_run",.1,{at:[1.2,1.4,-1.4]}),sn("Run",6),await Ze(()=>ue.gone,5),ue.run=!1,bn(),cn(.25,.5),R.breath=3,k.expo=3,await Vt("hutout",.95),Mt("zinc",.35,.6),Mt("rain",1.6,.4),at(10),await Vt("plank",1.25),U("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),Vt("across",.9),await C(.35),Re("(The plank. Something heavy, behind you.)","",2.6,2),R.shake=.5,at([30,40,60]),await Ze(()=>R.t>=1,2),await C(.5),_r("fallen"),k.brow=-.9,k.tilt=-.12,ue.voice=[4.1,-.8,-1.8],await El("y_ravi",.1),k.beamTo=1.5,_.T.spill=.5,await Vt("edge",1.7),cn(0,1),await C(.4),await wn("h_leg",.6),await zS()}async function zS(){let n=le.now,e=!1;ue.reach=!0;let t=0,i=0,r=!1,s=le.now,a=[()=>wn("h_go",.5),()=>wn("h_come",.4),()=>El("h_prom",.9)],o=!1,l=!1,c=()=>_n(()=>({at:Ae(...Mu),up:Ae(.2,1,.2),sx:.16,sy:-.1,sz:-.12}),"grip","m"),f=()=>_n(()=>({at:Ae(Mu[0]+.17,Mu[1]+.17,Mu[2]+.03),up:Ae(0,1,0),sx:.18,sy:-.16,sz:-.1}),"palm","p");for(C(.9).then(()=>{ue.reach&&!ue.holding&&f()});;){await C(.05);let u=le.now-n,h=!r&&!ue.holding&&u>20;if(!r&&!ue.holding&&t&&!o&&i<3&&u>2&&!e&&(e=!0,sn("Hold on until he finishes",6),at([12,70,12])),!!ue.holding!==r)if(r=!!ue.holding,k.clasp=r,k.tilt=r?-.035:-.12,k.brow=r?.65:-.9,r)bn(),t++,R.shake=.12,c();else{if(i>=3&&!o)break;n=le.now,e=!1,f(),o||(o=!0,wn("h_dont",.3).then(()=>{o=!1}))}if(!r&&!o&&!t&&le.now-s>2.6&&!l&&(l=!0,sn("Hold his hand",9)),(r||h)&&!o&&i<3&&(o=!0,a[i++]().then(()=>{o=!1})),i>=3&&!o){if(h||!r)break;if(!ue.whistled)ue.whistled=le.now,U("whistle",{at:ep,g:.8,ref:4}),Re("(Last parade.)","",2.4,2);else if(le.now-ue.whistled>3.4&&!ue.tipped)ue.tipped=!0,sn("Let go",9);else if(le.now-ue.whistled>26)break}}ue.reach=!1,bn(),Yi(),at(24),U("grip",{at:[4.4,-.4,-1.8],g:.5,rate:.8}),await C(.5),U("torch",{at:[4.6,-.6,-1.7],g:.6}),k.beamTo=0,R.oy+=.1,await C(.7),Vt("across",1.1),wn("h_dont",.2,{g:1.6}),await C(1),await It(1,.9);for(let u=0;u<6;u++)U("mud"+u%3,{via:"head",g:.7-u*.07}),await C(.27);np(),await C(.5),await ra("2230","I had the whole walk back to work out what to tell Sergeant.",4),await Ct("Then I thought of his mum waiting for him on Sunday.",3.8),await Ct("I\u2019d get him back myself. As soon as Sergeant left.",3.6)}var Mu=[4.39,-.36,-1.67],Qg=()=>{k.on&&np()};function np(){oo(!1),R.onStep=null,R.breath=1,Nt(null),Yi(),k.stick=0,k.box=!1,k.beam=k.beamTo=0,_.tubeF=1,_r(""),Mt("zinc",0,.4),Mt("rain",1,.6),Mt("rainOut",1,.4),Mt("night",1,.6),Mt("fan",1,.6),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(_.L,_.T)}async function Iu(){if(!k.ok&&!await Promise.race([Tl(),C(8)]))return;for(let t in ue)delete ue[t];let n=d.phase;d.phase="hut",Qd(),oo(!0),Object.assign(k,{extra:!1,near:!1,box:!1,flame:0,flameTo:0,stick:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:0,handset:!1,torch:!1,morning:!0,expo:2.2}),_r("slump"),_.dawn=1,Object.assign(_.T,{lamp:0,corr:0,moon:1.5,tube:0,spill:0,amb:2}),Object.assign(_.L,_.T),Mt("fan",0,.1),Mt("rain",.08,.4),Mt("rainOut",0,.1),Mt("zinc",0,.1),Mt("night",.5,.5),R.onStep=()=>k.on&&U("mud"+(ue.step=((ue.step||0)+1)%3),{at:[R.p.x,.05,R.p.z],g:.5}),vi("back"),U("koel",{at:[6,5,-14],g:.5,ref:5}),await It(0,2.4),await C(1.4),await Vt("found",3.4),await C(1.2),ue.receiver=!0;let e=le.now;U("crackle",{at:[.45,.2,1],g:.5}),C(5).then(()=>{ue.receiver&&!ue.lifted&&sn("The receiver is still in his hand",7)}),await Ze(()=>ue.lifted,13),ue.receiver=!1,bn(),Li(Ae(.47,.24,.98),"grip","m",3.4,Ae(0,1,.3)),U("cloth",{g:.4}),await C(1.1),U("crackle",{via:"phone",g:.4}),await C(.8),U("present",{via:"phone",g:1.1}),Re("Present, Sergeant.","Phone, in your voice",2.8),await C(2.6),Nt("tone"),await C(1.3),Nt(null),await It(1,1.8),np(),d.phase=n}async function Pu(){if(!k.ok)return;let n=he.ravi_slump,e=n.position.clone(),t=n.rotation.y,i=d.phase;n.position.set(-.36,0,-.44),n.rotation.y=-1.95,n.layers.enable(0),n.visible=!0,Pe.bare.value=0,d.phase="hut",d.allowBolt=!0,d.morning=1,vi("door"),fn(.35,1),U("koel",{at:[-3,5,-14],g:.5,ref:5}),await It(0,2.6),await C(.8),U("knock2",{at:[0,.25,-.1],via:"out",g:.8,rate:.8}),Re("(One knock. Low down, and slow.)","",3,2);let r=le.now;C(4).then(()=>{d.morning===1&&_.bolt<.5&&sn("Draw the bolt",8)}),await Ze(()=>d.morning===2||_.bolt>=1||le.now-r>16,17),bn(),_.bolt<1?(_.bolt=1,U("bolt_clack",{at:[-.38,1.15,.02],g:1})):await C(.5),d.morning=2,Vt("open",.9),_.doorTo=1.45,U("door_open",{at:[.1,1,0],g:.9}),await C(.8),en(-.12,.42,-.42,.9),await C(1.9),Vt("sill",1.9),await C(2.2),await El("y_ravi",.6);for(let s=0;s<2;s++)U("knock2",{at:[-.1,.05,-.4],g:.8,rate:.85}),at(12),await C(.75);Re("(His knuckles, on the floor. Twice.)","",3.2,2),await C(3.6),await It(1,1.8),n.layers.disable(0),n.position.copy(e),n.rotation.y=t,n.visible=!1,d.morning=0,d.phase=i,_.doorTo=_.door=0,_.bolt=0}var jg={h_lee:"Lee. Hey, Lee.",h_light:"You got light or not?",h_last:"Last two sticks. One for you.",h_sunday:"This Sunday I\u2019m going home. My mother\u2019s birthday. I promised already.",h_knock:"Next time you\u2019re not sure who is outside, knock three times. I\u2019ll knock back two. If there\u2019s no two, it\u2019s not me.",h_try:"Go on, try.",h_see:"See? That\u2019s me.",h_seven:"See the targets? Seven of them. I painted all today.",h_phone:"You see that phone? It rings in our bunk. Last week I scared Hafiz with it.",h_why:"You know why they count us every night?",h_miss:"In case somebody is missing.",h_extra:"No. In case there is one extra.",h_book:"They say if you write eight, there must be eight. If one is missing, something else will come and sleep in his bed.",h_ans:"If I\u2019m late for the count, you say present for me. Can?",h_can:"Can.",s_who:"Who is there?",h_run:"Run! Run!",h_leg:"My leg. Lee, my leg!",h_go:"Just go. Take the torch. They\u2019re counting soon.",h_come:"But you must come back for me. Promise.",h_prom:"I\u2019ll come back.",h_dont:"Don\u2019t leave me here!",y_hello:"Hello? Bunk 44.",p_lee:"Lee? Lee, is that you?",y_where:"Ravi? Where are you?",p_hut:"At the range hut. I crawled to the phone. Lee, I can\u2019t walk.",p_said:"You said you would come back.",y_count:"I said present for you. The book says eight.",p_who:"Eight? But I\u2019m here. So who is number eight?",p_follow:"Lee. Something was here just now. It went your way.",y_door:"Then who is at the door?",p_you:"That was your voice. Lee, don\u2019t open.",y_voice:"That\u2019s my voice.",p_still:"Lee? You still there?",p_nine:"Dial nine. Tell them the truth. Please.",p_send:"Did you send somebody?",y_soon:"Soon. I promise.",d_its:"Lee. It\u2019s me. It\u2019s Ravi.",d_open:"Open, lah. Please.",d_crawl:"I crawled all the way back.",d_sunday:"Sunday, Lee. I promised her.",d_hear:"Did you hear me knocking?",d_leave:"Please don\u2019t leave me outside again.",d_cold:"Lee, I\u2019m so cold. I can\u2019t stand already.",y_name:"Ravi. He fell at the range. He is in the hut. He can\u2019t walk.",y_hold:"I\u2019m holding the door shut.",y_ravi:"Ravi?",smoke:"Ravi and I sneaked out for a smoke. He fell by the firing range.",couldnt:"Couldn\u2019t walk.",promised:"I promised I\u2019d get help.",scared:"But at roll call I was scared we\u2019d both get charged. So when Sergeant called Ravi\u2019s name\u2026",present:"Present, Sergeant.",nobody:"Nobody went looking.",twoam:"At two in the morning\u2026",first:"Someone tried the first door.",second:"Then the second.",ours:"Ours was the third.",wasravi:"It was Ravi.",pulled:"I pulled him inside. He started crying.",secondlater:"A second later\u2026 so did the phone.",truth:"This time, I told the truth.",found:"They found Ravi at the range.",beside:"He was beside me when the knocking started again.",morning:"At morning roll call, the thing I let in\u2026 answered for me.",dawn:"At dawn, I found Ravi sitting against the door.",knuckles:"His knuckles were split.",cold:"His hand was cold.",slidback:"The bolt slid back behind me.",myown:"My own voice said, \u201CCome in, Ravi.\u201D",s_lee:"Lee!",s_lim:"Lim!",s_ravi:"Ravi!",s_ravi2:"Ravi?",s_tan:"Tan!",s_wee:"Wee!",s_chin:"Chin!",s_goh:"Goh!",s_hafiz:"Hafiz!",s_out:"Eight. All present. Lights out.",s_seven:"Seven.",r_chin:"Present, Sergeant!",r_goh:"Present, Sergeant!",r_hafiz:"Present, Sergeant!",r_lim:"Present, Sergeant!",r_tan:"Present, Sergeant.",r_wee:"Present, Sergeant!",g_1:"Guardroom.",g_book:"Bunk 44? Your book says eight, all present. Go back to sleep.",g_again:"Say again?",g_seven:"Seven? Who is missing?",g_go:"Range hut. Okay. We are sending a party now. Stay inside. Don\u2019t open that door."};var{random:Un,abs:ua,max:Lu,min:Cl,sin:ex,floor:dR,PI:VS}=Math,ti=[1.95,.75,2.55],Du=[1.72,.88,.24];var Ki=0,ux=[];async function wr(n,e,t,i=.3){for(;le.now<Ki;)await Ze(()=>le.now>=Ki);let r=U(n,t),s=r.len||1.5;return Ki=le.now+s+i,Re(jg[n],e,s+.7),ux.push(n),r}$g(wr);var ln=async(n,e)=>{let t=await wr(n,"",{via:"head",g:.95},e);await C(t.len+(e??.3))},co=async(n,e)=>{let t=await wr(n,"You",{via:"head",g:1,wet:.35},e);await C(t.len+(e??.3))},Di=async(n,e=[.4,1.65,4.2],t=.2)=>{let i=await wr(n,"Sergeant",{at:e,g:2.3,wet:.8},t);await C(i.len+t)};async function Ot(n,e=.5,t={}){if(!_.held)return!1;let i=await wr(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!_.held)return i.stop(),!1;let r=await Ze(()=>!_.held,i.len+e);return r&&(i.stop(),Ki=le.now),!r}var yr=async(n,e=.4)=>_.held?(await co(n,e),_.held):!1;async function GS(){for(;;)d.ringing&&!_.held?(U("ring",{at:Du,g:.85,wet:.6}),Re("(The duty phone.)","",2,2),_.ring=1,await Ze(()=>_.held,1.65),_.ring=0,await Ze(()=>_.held,1.2)):(_.ring=0,await C(.15))}async function Nu(n,e,t){for(await C(Un()*3);;)if(t()){let i=U("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});d.breaths.push(i),await C(i.len+.3+Un()*1.4)}else await C(.4)}var ip=()=>{for(let n of d.breaths)n.stop(.25);d.breaths=[]};async function HS(){for(;;)await C(7),d.phase!=="title"&&d.phase!=="roll"&&(_.minutes++,d.breaths.length>20&&d.breaths.splice(0,10))}async function WS(){for(;;)await C(24+Un()*38),d.phase==="night"&&!d.still&&Pl(Un()<.5?.5:.9)}function Pl(n=1){Pe.flash.value=n,Wn(.11,()=>{Pe.flash.value=n*.8}),U("thunder"+(Un()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6})}var Wn=async(n,e)=>{await C(n),e()};function qS(){Qg(),xg(),og(),bg(),_u(),bs(),Ki=0,ux=[],Object.assign(_,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0}),Tg(),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(ve,{z:void 0,back:0,quiet:!1,inside:!1}),Yt.ravi.warm=0,Ll("cover"),Pe.sat.value=1,Pe.shut.value=0,Ft.p_photo.material.uniforms.tCol.value=fx()[0],sp(0),d.breaths=[],cn(0),fn(1,.5)}var XS,tx,fx=()=>XS||=[Ft.p_photo.material.uniforms.tCol.value,Ji(Zh(!0))],sp=n=>{tx||=[Ft.p_orders.material.uniforms.tCol.value,Ji(yn.p_orders(!0))],Ft.p_orders.material.uniforms.tCol.value=tx[n]};function Ll(n){he.ravicover.visible=n==="cover",he.ravioff.visible=n==="bare",he.kitbag.visible=n!=="shape",he.ravishape.visible=n==="shape",Wr(he.ravicover,0),Wr(he.ravishape,0)}function Dl(){qS();let n=Je.resume;Cd(n?.real||(Je.nights===0?"range":Je.nights===1?"door":Un()<.5?"range":"door")),d.breaths=[],d.phase="title",vs(!1),ds([no(Je.nights?[1,1,1,1,1,0,1,1]:[1,1,0,0,0,0,0,0]),jo()[0]]),vi("cover"),Ie.on=Ie.lay=!1,sn("Open the strength book",9999),(async()=>{for(;d.phase==="title";)await C(4+Un()*5),d.phase==="title"&&(_.flicker=.12+Un()*.3)})()}var dx=async()=>{},px=n=>{dx=n};Be.title=async()=>{if(!(d.phase!=="title"||d.opening)){if(d.opening=!0,bn(),dx(),Ze(()=>Tn.missing,40).then(n=>n&&sn("Some sounds could not load. Captions are on.",6)),U("cover",{at:[1.4,.78,.5],g:.9}),at(14),zr(1),vs(!0),YS(),Je.resume){await C(1),await It(1,.8),await ra("0158","I will tell it again from here.",3),mx();return}Je.met||(d.eve=!0,await C(1.1),await It(1,.9),await Cu(),d.phase="roll",ds([no(Je.nights?[1,1,1,1,1,0,1,1]:[1,1,0,0,0,0,0,0]),jo()[0]]),De.sheets[0].f=De.sheets[0].to=1,De.sheets[0].bend(),De.top=1,vi("cover"),It(0,1.6)),ZS()}};function YS(){GS(),HS(),WS()}Fd.again=()=>{Je.resume=null,gs(),Dl()};var nx=["Each time I tell it, he is somewhere else.","I was awake. I heard everything.","Some nights I open the door.","Some nights I pick up the phone.","Eight beds. I still count."],Uu=n=>{let e=qr(n);Ie.tu=(e.x+4)/768,Ie.tv=(e.y+2)/1040,Ie.tup=.016};async function Rl(n,e){d.expect=n,Uu(n);let t=0;for(;!Hn.ticks[n]&&t<e&&!await Ze(()=>d.done===n,1.7);)t+=1.7,Ie.up=.001,U("tap",{at:[1.46,.78,.45],g:.3,rate:1.7});d.expect=-1,d.done!==n&&(n===5&&Re("(Your hand does it anyway.)","",2.8,2),yl(n)),await Ze(()=>Hn.ticks[n]),d.done=-1}Be.tick=n=>{d.expect>=0&&(d.phase==="last"?n===d.expect:ua(n-d.expect)<=1)?(d.done=d.expect,d.expect=-1,yl(d.done),at(10)):Ie.on&&(Ie.up=.001,U("tap",{at:[1.46,.78,.45],g:.25,rate:1.5}))};async function ZS(){d.phase="roll",d.expect=d.done=-1,Vt("book",1.7),U("buzz",{at:[0,3,3.7],g:.4}),_.tubeF=.3,_.T.tube=.95,await C(.18),_.tubeF=1.1,await C(.09),_.tubeF=.2,await C(.16),_.tubeF=1,await C(1),Uu(2),Ie.u=.95,Ie.v=.7,io(),await C(.25);let n=r=>wr(r,"",{at:ro.find(s=>s.n===r.slice(2)).at.map((s,a)=>a===1?1.5:a===0?s*.5:s),g:2,wet:.7},.05),e=!Je.nights;e&&(Di("s_hafiz"),await C(.75),await n("r_hafiz"),await C(.25),yl(2),await C(1),Di("s_lee"),await C(.65),co("present",.05),Wn(1.6,()=>{Hn.ticks[3]||sn("Tick the box",5)}),await C(.5),await Rl(3,14),bn(),await C(.35),Di("s_lim"),await C(.6),await n("r_lim"),await Rl(4,9)),await C(.4);let t=Di("s_ravi"),i=()=>d.done===5;if(await C(.6),Uu(5),d.done=-1,d.expect=5,await t,Mt("fan",.3,.6),!await Ze(i,2.6))for(let r=0;r<3&&!i();r++)U("boot"+r,{at:[.35,.1,4-r*.7],g:.8}),await Ze(i,.62);i()||await Di("s_ravi2",[.4,1.65,2.2]),i()||await Rl(5,7),d.expect=-1,await Ze(()=>Hn.ticks[5]),d.done=-1,await C(.55),await co("present",.5),Mt("fan",1),Pl(.25),await C(.8),e&&(Di("s_tan"),await C(.55),await n("r_tan"),await Rl(6,9),await C(.25),Di("s_wee"),await C(.55),await n("r_wee"),await Rl(7,9)),await C(.4),$i(),await Di("s_out"),U("clack",{at:[-.6,1.3,.1],g:1}),_.T.tube=0,_.tubeF=0;for(let r=e?0:2;r<4;r++)U("boot"+r%3,{at:[.2,.1,1.5-r*.8],g:.7-r*.12}),await C(.55);U("door_open",{at:[0,1,0],g:.5,rate:1.15}),await C(.5),await It(1,e?1.6:.9),U("latch",{at:[0,1,0],g:.6}),fn(.25,.8),await C(.6),(e||d.eve)&&await JS(),await ra("BUNK 44",Je.nights?nx[Cl(Je.nights,nx.length)-1]:"0158  \xB7  Pulau Tekong",e?3.4:2.6),mx()}async function JS(){_.minutes=1360,vi("desk"),fn(.85,1),await It(0,1.5),await ln("promised",.5),await Vt("dial",1.3),await Ct("Nine for the guardroom. I had my finger in the dial.",4),U("boot1",{at:[0,.1,-.45],g:.94}),await C(.8),U("boot2",{at:[0,.1,-.12],g:.9}),await Ct("Sergeant was still outside. I waited for him to go.",4);for(let t=0;t<5;t++)U("boot"+t%3,{at:[-t*1.3,.1,-1],g:.7-t*.11}),await C(.52);await It(1,1.2),await ra("2315","He\u2019d been gone half an hour. I was still sitting there.",4),_.minutes=1395,await It(0,1.3),d.watch="ring",d.ringing=!0,Wn(3,()=>{d.watch==="ring"&&sn("Pick up the phone",7)});let n=await Ze(()=>d.watch!=="ring",12);d.ringing=!1,bn(),d.entry=n?"cut":"missed",_.held&&(Nt("open"),await C(.5),await Ot("p_lee",.6)&&(d.entry="ravi",await Ot("p_send",1.2)&&await yr("y_soon",.8)&&(d.entry="soon",await Ot("p_still",.5))),_.held&&(U("crackle",{via:"phone",g:.55}),await C(.8),Gn())),d.watch="",await Vt("book",1.2),ds([Yh(d.real,d.entry,!0)]);let e=De.sheets[0];e.f=e.to=De.top=1,e.bend(),U("write",{at:[1.4,.78,.5],g:.65}),await Ct("The duty officer would read this in the morning.",3.6);for(let t=0;t<3;t++)U("write",{at:[1.4,.78,.5],rate:1.4,g:.8}),await C(.26);if(De.sheets[1].tex.image=Yh(d.real,d.entry,!1,!0),De.sheets[1].tex.needsUpdate=!0,await Ct("\u201CWrong number.\u201D That was the second lie.",3.6),U("rattle",{at:[-.3,1,-.1],via:"out",g:.8}),_.rattle=.4,await C(.6),await Vt("door",2),await Ct("Someone tried the handle. I put my hand on the bolt.",3.6),await Ct("What if he\u2019d made it back after all?",2.8),d.signal=[],d.watch="tap",sn("Knock three times",7),await Ze(()=>d.signal.length===3,9),d.watch="",bn(),await C(1.8),d.signal.length===3){U("bed2",{at:ti,g:1.3}),R.grab||en(...ti,1.3),await C(2);for(let t=0;t<3;t++)U("knock_me",{at:ti,g:1.8,ref:2}),t<2&&await C(lt(d.signal[t+1]-d.signal[t],.12,1.2));await Ct("Three knocks. From his bed, behind me.",3.2),await Ct("Ravi would have given me two.",3)}else await Ct("I kept the bolt shut. Whoever it was let go of the handle.",4.2);await It(1,1.3),fn(.25,.6),d.eve&&(Je.met=!0)}async function mx(){d.phase="night",d.entry||=Je.resume?.entry,Je.resume={real:d.real,entry:d.entry},gs(),_.minutes=118,_.tubeF=1,Pe.sat.value=.9,Pe.hut.value=d.real==="range"?1:0,Pe.hutman.value=d.real==="range"?.6:0,ds([no([1,1,1,1,1,1,1,1]),Yh(d.real,d.entry),X0(),q0()]);let n=De.sheets[0];n.f=n.to=1,n.bend(),De.top=1;for(let t of De.sheets)t.bend();$i(),vi("desk"),R.oy=-.06,fn(1,1.6),ro.forEach((t,i)=>{i!==1&&i!==4&&Nu(t.at,i%3,()=>d.breath)}),Nu(ti,1,()=>d.breath&&d.bedBreath),d.breath=!0;let e=!Je.nights;await C(e?.4:.3),await It(0,e?2:1.2),await C(e?.7:.4),d.ringing=!0,d.call=$S,Je.nights||Wn(7,()=>{!_.held&&d.ringing&&sn("Lift the receiver",8)})}var gx=async n=>{d.talking=!0,await n(),d.talking=d.out=!1;let e=d.wish;d.wish=null,e!=null&&_.held&&Be.digit(e)};Be.lift=()=>{if(bn(),d.ringing){d.ringing=!1;let n=d.call;d.call=null,n&&gx(n)}else Nt("tone"),d.tone=!0};Be.hang=()=>{if(d.tone=!1,d.recall){let n=d.recall;d.recall=null,n()}};async function $S(){if(Nt("open"),await C(.6),await yr("y_hello",.5)&&await Ot("p_lee",.35)&&await yr("y_where",.4)&&await Ot("p_hut",.7)&&await Ot("p_said",.9)&&await yr("y_count",.9)&&await Ot("p_who",.3),_.held&&(U("crackle",{via:"phone",g:.5}),await C(.9),Nt("tone")),xx(),d.bedBreath=!0,U("bed2",{at:ti,g:1}),Re("(A bed creaks behind you.)","",2.4,2),await Ze(()=>!_.held,4),_.held&&Gn(),await C(.5),co("y_ravi"),await C(.4),R.at==="desk"&&en(1.95,.7,2.55,.8),!Je.nights){let n=le.now;Wn(3.5,()=>{R.at==="desk"&&!(d.lastTouch>n)&&sn("Drag to look around. Touch what you want to reach.",9)})}ap()}async function xx(){if(!_.torch){_.torchSelf=!0,U("torch",{at:[1.9,.8,.48],g:.5});for(let n=0;n<9;n++)_.torchF=Un()<.5?.15:1,await C(.05+Un()*.12);for(_.torchF=.85;!_.torch&&(await C(4+Un()*5),!_.torch);)_.torchF=.1,await C(.08),_.torchF=.85;_.torchSelf=!1,_.torchF=1}}var vx=async()=>{if(!d.remembered){if(d.remembered=!0,d.entry){await ln("nobody",.6);return}d.eve||(await ln("smoke"),await ln("couldnt",.5)),await ln("promised")}};Be.find=async n=>{let e=!d.found.has(n);d.found.add(n),e&&(n==="boots"&&(await C(.6),vx()),n==="p_birthday"&&!d.siege&&(await C(.55),d.lifted===n&&le.now>=Ki&&await Ct("He\u2019d borrowed my blue pen for that last line. I\u2019d been looking for it all day.",5)))};Be.pull=n=>{if(n==="rub"){d.confessing||(d.confessing=!0,d.rubMax=.3,d.t0||(d.ringing=!1,d.call=null,xx(),d.bedBreath=!0,ap()),cM());return}bn(),d.bare=!0,Ll("bare"),U("blanket",{at:[1.7,.7,2.5],g:.9}),n==="cover"&&(d.found.add("bed"),d.bedBreath=!1,ip(),d.breath=!1,fn(.35,.1,3),Re("(The breathing stops.)","",3,2),cn(.35,.4),Wn(5,()=>{d.breath=!d.still,cn(.1)})),n==="shape"&&(d.shape=!1,d.bedBreath=!1,ip(),U("present",{at:ti,g:.5,rate:.94,lp:1500}),Re("Present, Sergeant.","Under the blanket",2.6),fn(.2,.08,3),R.shake=.5,at([20,30,60]),cn(.8,.1),Wn(2.5,()=>cn(.3)))};Be.murmur=n=>{(n.t||0)>le.now||(n.t=le.now+9,U("blanket",{at:n.at,g:.3}),Wn(.5,()=>{U("r_"+n.n,{at:n.at,g:.42,lp:1300,rate:.88}),Re("Present, Sergeant\u2026","Asleep",2.2)}))};Be.switch=async()=>{_.T.tube=.35,_.tubeF=1,U("buzz",{at:[0,3,3.7],g:.5}),await C(.12),_.tubeF=.1,await C(.2),_.tubeF=1.2,await C(.1),_.tubeF=0,_.T.tube=0,U("ping",{at:[0,3,3.7],g:.3})};Be.page=n=>{if(n==="end"){d.turnable&&(d.turnable=!1,mM());return}let e=["","roll","tonight","faizal","yeo"][n];e&&d.read.add(e),n===1&&!Je.nights&&d.read.has("faizal")&&!d.rubTip&&(d.rubTip=!0,Wn(5,()=>{R.at==="book"&&De.top===1&&!d.confessing&&sn("Rub it out",6)}))};Be.any=()=>{d.lastTouch=le.now};async function ap(){if(d.t0)return;d.t0=le.now,d.lastTouch=le.now,d.allowBolt=!0;let n=!Je.nights,e=()=>le.now-d.t0,t=()=>d.siege||d.found.size>=(n?9:6)&&e()>(n?110:45)||d.corrected&&e()>30,i=async r=>{let s=le.now,a=()=>t()||d.ear>s+6&&le.now-d.ear>1.6&&d.pressing;await Ze(a,n?r:r*.64),await Ze(()=>a()||le.now-(d.foundAt||0)>11,n?26:12)};KS(),d.real==="range"&&Wn(16+Un()*10,QS),await i(28),!d.corrected&&!d.siege&&(await ix(42,["twoam","first"]),d.entry&&!d.siege&&!d.corrected&&!_.held&&!d.busy&&!d.board[42]&&(await Ct("Bunk 42 had a man in hospital. They\u2019d marked him absent.",4.6),!d.siege&&!d.corrected&&!_.held&&!d.busy&&!d.board[42]&&await Ct("Seven inside. Seven on the board. The footsteps moved on.",4))),await i(27),!d.corrected&&!d.siege&&(await ix(43,["second"]),await C(2.5),d.entry&&!d.siege&&!d.corrected&&!_.held&&!d.busy&&(await Ct("All eight in Bunk 43 had booked in together. I\u2019d seen them at the jetty.",5),!d.siege&&!d.corrected&&!_.held&&!d.busy&&await Ct(d.board[44]?"I\u2019d fixed the board outside. My tick was still in the book.":"Only our book had a man in it who wasn\u2019t in bed.",4)),!d.siege&&!_.held&&!d.corrected&&await vx()),await i(n?24:28),await Ze(()=>!d.peek),!(d.corrected&&d.real==="range")&&_x()}async function KS(){let n=le.now,e=0,t=new Set,i=(r,s,a)=>{le.now-d.lastTouch>3&&!d.lifted&&R.at==="desk"&&en(r,s,a,.7)};for(;!d.siege&&!d.corrected&&d.phase==="night";)if(await C(1.5),d.found.size!==e&&(e=d.found.size,n=d.foundAt=le.now),!(le.now-n<15||le.now<Ki||_.held))if(n=le.now,!d.found.has("bed")&&!t.has("bed"))t.add("bed"),U("bed2",{at:ti,g:.9}),Re("(Ravi\u2019s bed creaks.)","",2.6,2),i(1.95,.7,2.55);else if(!d.found.has("lockRavi")&&!t.has("r"))t.add("r"),U("locker_open",{at:[-1,1.2,.5],g:.5,rate:.85}),_.lockRaviTo||(_.lockRaviTo=.42),Re("(A locker door swings.)","",2.6,2),i(-.95,1.2,.5);else if(!d.found.has("boots")&&!t.has("l")){t.add("l"),_.lockLeeTo||(_.lockLeeTo=.38),Re("(Dripping, inside your own locker.)","",3,2),i(-1.55,.9,.5);for(let r=0;r<4;r++)U("drip",{at:[-1.5,.3,.4],g:1.1}),await C(.9)}else if(!d.found.has("hall")&&!t.has("o")){t.add("o"),Re("(Water dripping, out in the corridor.)","",3,2);for(let r=0;r<4;r++)U("drip",{at:[-.4,.1,-1],via:"out",g:2}),await C(.8)}else t.has("p")||(t.add("p"),R.at!=="book"&&Il())}async function ix(n,e){let t=Gr[n],i=n===42?"farF":"midF",r=()=>R.at==="d42"||n===43&&R.at==="d43",s=d.real==="range";if(r()){U("buzz",{at:[t,2.7,-1.7],g:.8}),_[i]=.4,Re(s?"(Boots, on the stairs behind you.)":"(Something on the stairs. Dragging.)","",3.4,2);for(let a=0;a<9&&r();a++)U(s||a%2?"boot"+a%3:"drag",{at:[-15.8-(9-a)*.25,-.6,-1.1],g:.5+a*.09}),await Ze(()=>!r(),s?.62:.95);if(r()&&s){ve.on=!0,ve.x=ve.tx=R.p.x-1,Mx();return}if(r()){d.siege=!0,_[i]=.85,yu("ravi",R.p.x-1),ve.tx=ve.x,Nl();return}}await sa(i),U("rattle",{at:[t,1,-.8],via:"out",g:1.6,ref:2.4}),Re("(Far down the corridor, a door handle.)","",2.6,2),await C(1.4),U("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await C(.5),U("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await C(1.1),fl(s?"it":"ravi",n-41);for(let a of e)await ln(a);_[i]=.3,await C(.12),_[i]=.02,await C(.2),_[i]=.5}async function QS(){d.phase!=="night"||ve.on||(Yt.it.on=!0,Object.assign(Yt.it,{x:-.95,z:8.6,y:-.12,yaw:VS,lit:0}),Pl(1),await C(.42),ve.on||(Yt.it.on=!1),Yt.it.y=0,delete Yt.it.lit)}var br=Symbol("cut"),_t=()=>d.phase!=="siege"&&d.phase!=="night"||d.opened||d.ended||d.corrected&&d.real==="range";async function Ge(n){if(await Ze(_t,n)||_t())throw br}async function Nn(n,e=1,t=.3){if(_t())throw br;let i=await wr(n,"Door",{at:[ve.x,ve.down?.6:1.5,-.22],via:"out",g:2.1*e},t);if(await Ze(_t,i.len+t))throw i.stop(.05),br}var jS=n=>(...e)=>n(...e).catch(t=>{if(t!==br)throw t}),_x=jS(async()=>{if(d.siege)return;d.siege=!0,d.allowBolt=!1;let n=d.real==="range";if(d.breath=!1,ip(),_.fan=0,Mt("fan",0,1.2),Mt("night",.1,.8),Mt("rain",.55,1),cn(.18,3),d.still=!0,await Ge(d.hurry?.8:2.2),n&&d.board[42]&&!d.hurry){await eM();return}let e=Hr()||Pi();if(e){(!Hr()||!n)&&sa("farF"),Re(n?"(Boots on the stairs.)":"(Something on the stairs. Dragging.)","",3,2);for(let t=0;t<5;t++)U(n||t%2?"boot"+t%3:"drag",{at:[-16.4+t*.2,-.5,-1.1],via:"out",g:.7+t*.12}),await Ge(n?.62:.9);(!Hr()||!n)&&sa("midF"),await Ge(.6),e=Hr()||Pi()}else _.farF=_.midF=0;if(yu(n?"it":"ravi",e?n?-13.6:-7.6:n?d.hurry?-4.4:-7:-4.2),Re(n?"(Boots in the corridor.)":"(One boot. Something dragging.)","",3,2),fl(n?"it":"ravi",2),await wl(n&&!d.hurry&&!e?3.4:n?-.02:.03,n&&(d.hurry||e)?1.35:0),_t())throw br;if(fl(n?"it":"ravi",3),n&&d.board[44]&&!d.hurry){ve.quiet=!0,await Ge(1.2);for(let t=0;t<4;t++)U("write",{at:[-.84,1.4,-.25],via:Pi()?void 0:"out",g:2.2,rate:.6+t*.03}),t===1&&Re("(Chalk, on the board outside.)","",3,2),await Ge(.55);kd(44),await Ge(1)}if(Pi()&&(d.atDoor=!0,await Ge(.5),Pi())){n?Fu():Nl();return}if(n&&ve.x>.5&&(d.hurry||await Ge(1.8),Re("(The boots come back.)","",2.4,2),await wl(-.02,d.hurry?1.5:.95)),n&&_.bolt>.5&&(await Ge(1.4),_.handle=1,U("rattle",{at:[-.35,1,-.05],via:"out",g:.9}),Re("(The handle. The bolt is open.)","",3,2),await Ge(d.hurry?4.5:3.2),_.bolt>.5)){_.bolt=1,Fu();return}return tM(),R.at!=="orders"&&sp(1),await Ge(d.hurry?.5:1.6),d.allowBolt=!0,d.atDoor=!0,Je.nights||Wn(26,()=>{!d.touchedDoor&&!_t()&&sn("Knock. Or hold your hand against the door and listen.",7)}),n?nM():iM()});async function eM(){let n=Hr()||Pi(),e=Gr[42];Re("(Boots on the stairs.)","",3,2);for(let t=0;t<6;t++)U("boot"+t%3,{at:[-16.4+t*.3,-.5+t*.08,-1.1],via:"out",g:.8+t*.14}),await Ge(.62);n?(yu("it",-14.4),await wl(e-.05,1.1),await Ge(2.6)):(sa("farF"),await Ge(1.4)),d.busy=d.opened=!0,vs(!1),bn(),_.creep=0,d.ringing=!1,_.held&&Gn(),U("rattle",{at:[e,1,-.2],via:"out",g:1.6,ref:3}),Re("(The first door. The handle.)","",2.8,2),await C(1.7),U("door_open",{at:[e,1,-.2],via:"out",g:2,ref:3}),Re("(It opens.)","",2.2,2),await C(1.2),n&&(_.farF=.02,_.dip=.3,await C(.3),_.dip=0,bs(),_.farF=.5),fl("it",1),await C(1),await wr("present","Bunk 42",{at:[e,1.5,.4],via:"out",g:2.4,ref:3},.3).then(t=>C(t.len+.6)),U("bed",{at:[e+1,.7,2],via:"out",g:2.4,ref:3}),Re("(Somebody gets into bed.)","",2.6,2),await C(2.6),U("door_open",{at:[e,1,-.2],via:"out",g:1.4,rate:1.25,ref:3}),await C(1),fn(1,2),_.fan=1,d.breath=!0,Re("(Quiet. Eight of them, breathing.)","",3,2),await C(3.4),await ln("first",.6),U("ring",{at:Du,g:.8}),await C(1.4),await It(1,2.4),U("ring",{at:Du,g:.45}),await C(1.6),ws("first",["nobody"])}async function tM(){for(let n=0;n<7;n++)_.corrF=.25+Un()*.6,await C(.05+Un()*.09);_.corrF=.82}var lo=(n,e=9)=>{_.held?d.recall=()=>Wn(2,()=>{d.called||d.busy||(d.ringing=!0,d.call=n)}):(d.ringing=!0,d.call=n)};function ha(n,e=1){if(d.pressing){la(.7);return}let t=Lu(.3,1-_.bolt);_.creep=t/n,_.creepCap=Lu(e,_.bolt),_.creepWarn=1-t*.4,Re("(The bolt is sliding open.)","",3.4,2)}async function nM(){if(d.hurry?(await jn([.5,.5],{g:1.15}),await Ge(.5),await Nn("p_lee",1.1,.1),d.spoke=!0,await Ge(.8),ha(15,.8),await Ge(3),await Nn("p_said",1.1),await Ge(9),d.hurry=!1):(await jn([.62,.62]),await Ge(2.6),await ln("ours"),await Ge(1.2),await Nn("p_lee"),d.spoke=!0,await Ge(3.2),await Nn("p_hut"),await Ge(6),ha(12,.55),await Ge(11)),_.bolt>.3&&(la(1),await Ge(2.4)),await jn([.62,.62]),await Ge(3),lo(rx),await Ze(()=>_t()||!d.ringing,24),_t())throw br;if(d.ringing&&(d.ringing=!1,d.missed=!0),await Ge(12),Il(),await Ge(7),la(.8),await Ge(2),await Nn(d.pressed?"y_hold":"p_said",1.05),await Ge(4),ha(9.5),await Ge(13),d.missed){if(lo(rx),await Ze(()=>_t()||!d.ringing,22),_t())throw br;d.ringing=!1}if(bx(),await Ge(19),await jn([.62,.62]),await Ge(1.4),await Nn("present",1),await Ge(8),ha(8.2),await Ge(12),lo(yx),await Ze(()=>_t()||!d.ringing,24),_t())throw br;d.ringing=!1,await Ge(16),Il(!0),await Ge(10),la(1),await Ge(1.5),await Nn(d.copied?"y_door":"y_where",.9),await Ge(5),ha(7.6),await Ge(14),await jn([.62,.62,.62,.62],{g:1.1}),await Ge(12),await Nn("p_said",.8),await Ge(8),ha(7),await Ge(16),await lp("nobody",["nobody"])}async function rx(){if(Nt("open"),await C(.7),!(!await Ot("p_still",.5)||!await Ot("p_follow",.5)||!await yr("y_door",.6))){if(ve.on&&!_t()){let n=await wr("y_door","Door, in your voice",{at:[ve.x,1.5,-.22],via:"out",g:2.3},.6);if(await C(n.len+.5),d.copied=!0,!await yr("y_voice",.4)||!await Ot("p_you",.7))return}U("crackle",{via:"phone",g:.6}),await C(.8),_.held&&Nt("tone"),_t()||ha(9)}}async function yx(){Nt("open"),await C(.6),await Ot(d.corrected?"p_send":"p_still",.7)&&(d.corrected?await yr("y_soon",.8):await Ot("p_nine",.6),_.held&&Nt("tone"))}async function iM(){if(await jn([.9,1.15],{g:.7,low:!0}),await Ge(2.4),await ln("ours"),await Nn("d_its",.9),await Ge(1.6),await Nn("d_open",.85),await Ge(8),await jn([.95,1.2],{g:.6,low:!0}),await Ge(5),await Nn("d_crawl",.9),d.saidCrawl=!0,await Ge(9),lo(sx),await Ze(()=>_t()||!d.ringing,26),_t())throw br;if(d.ringing&&(d.ringing=!1,d.missed=!0),await Ge(12),await Nn("d_sunday",.85),await Ge(9),Il(),await Ge(5),await jn([1,1.35],{g:.5,low:!0}),await Ge(10),!d.corrected&&d.missed){if(lo(sx),await Ze(()=>_t()||!d.ringing,20),_t())throw br;d.ringing=!1}await Nn("d_cold",.8),ve.down=1,U("thump",{at:[0,.4,-.1],via:"out",g:.5}),_.rattle=.5,Re("(Something slides down the door.)","",3,2),await Ge(6),d.asked||await Nn("d_hear",.75),await Ge(11),d.corrected||bx(),await Ge(18),await Nn("d_leave",.7),await Ge(12),await jn([1.2,1.7],{g:.32,low:!0}),await Ge(15),d.called&&await Ge(18),await jn([1.6],{g:.2,low:!0}),await Ge(12),d.lost=!0,await lp(d.called?"heard":"knuckles",d.called?[]:["dawn","knuckles","cold"])}async function sx(){let n={who:"Phone, in your voice"};Nt("open"),await C(.6),!(!await Ot("y_hello",.5,n)||!await Ot("p_lee",.35)||!await Ot("y_where",.4,n)||!await Ot("p_hut",1.1)||!await Ot("d_open",.8)||!await yr("y_door",.8))&&await Ot("y_door",.7,n)&&(d.copied=!0,await yr("y_voice",.8)&&(fn(.2,.1,4),await Ot("present",.6,{g:1.2})&&(U("crackle",{via:"phone",g:.8}),await C(.8),_.held&&Nt("tone"))))}var ax=0;Be.knock=async n=>{if(d.shutOut){d.outs=(d.outs||0)+1;return}d.knocks.push(n),d.touchedDoor=!0;let e=++ax;if(await C(1.05),e!==ax)return;let t=d.knocks;if(d.knocks=[],!ve.on||!d.atDoor||_t()||ua(ve.x)>.6)return;let i=t.slice(1).map((r,s)=>lt(r-t[s],.12,1.2));if(le.now<Ki&&await Ze(()=>le.now>=Ki),d.real==="range")await jn(i,{sound:"knock_me",g:1.15,text:t.length===3?"(The same three knocks.)":"(The same knock.)"}),d.echoed=(d.echoed||0)+1,d.echoed===3&&(await C(2.4),_t()||la(.9));else{if(d.lost)return;await C(.35),t.length===3?(await jn([.42],{low:!0,g:.75,text:"(Two knocks back.)"}),d.finished=!0):(await jn([],{low:!0,g:.5,text:"(One knock. Then he waits.)"}),await C(.8),!_t()&&!d.asked&&(d.asked=!0,Nn("d_hear",.8).catch(()=>0)))}};Be.press=n=>{d.touchedDoor=!0,n&&(d.ear=le.now,!ve.on&&d.phase==="night"&&!(le.now<d.earSaid)&&Wn(.9,()=>{d.pressing&&!ve.on&&le.now>Ki&&(d.earSaid=le.now+9,Re(d.corrected?"(Rain. Nobody.)":ox[Cl(d.ears=(d.ears||0)+1,ox.length)-1],"",3,2))}),d.siege&&!_t()&&rM())};var ox=["(Rain on the parade square. Nobody at our door yet.)","(Rain in the monsoon drain.)","(Your own breath on the wood.)"];async function rM(){let n=++d.listened;if(await C(1.5),!d.pressing||_t()||n!==d.listened||(d.atDoor||(await Ze(()=>!d.pressing||_t()||d.atDoor),await C(2)),!d.pressing||_t()||n!==d.listened)||!d.pressed&&(d.pressed=!0,d.real==="range"&&(await co("y_hold",.8),!d.pressing||_t())))return;let e=d.real==="range",t=[ve.x,ve.down?.6:1.42,-.1],i;e?(i=U("sleep1",{at:t,via:"out",g:1.5,rate:.8}),Re("(Slow breathing, right against the wood.)","",3,2)):(i=U("gasp",{at:t,via:"out",g:1.2}),Re("(Short, shaking breaths.)","",3,2)),await Ze(()=>!d.pressing||_t(),4.2),i.stop(.2),!(!d.pressing||_t()||!e)&&(await C(1.6),d.pressing&&!_t()&&le.now>Ki&&Nn(d.pressed&&n>1?"y_hold":"p_lee",.7).catch(()=>0))}Be.look=n=>{vt[n].out&&d.found.add(n==="d44"?"hall":n),n==="gap"&&(d.looks++,ve.on&&d.real==="range"&&(ve.away=d.looks===2,ve.back=d.looks===1?0:d.looks===2?.25:-.42),ve.on&&d.looks===3&&U("heart",{via:"head",g:.5}))};function Il(n){if(_.held){Ze(()=>!_.held).then(()=>Il(n));return}if(d.corrected||R.at==="book"||!n&&d.read.has("faizal"))return;let e=n?1:3;for(_.flicker=.7,U("page",{at:[1.4,.8,.45],g:.9}),Re("(A page turns on the desk.)","",2.6,2);De.top<e&&zr(1););for(;De.top>e&&zr(-1););R.at==="desk"&&en(1.4,.78,.45)}async function bx(){if(_t())return;let n=d.bare&&!["bed","aisle"].includes(R.at);Mt("rain",.25,.5);for(let e of["chin","goh","hafiz","lim"]){let t=ro.find(i=>i.n===e);if(U("r_"+e,{at:t.at,g:.34,lp:1100,rate:.85}),e==="chin"&&Re("Present, Sergeant\u2026 Present, Sergeant\u2026","Asleep",4),await C(1.25),_t())return}if(await C(.9),U("present",{at:ti,g:.85,lp:2200,rate:.97}),Re("Present, Sergeant.",d.bare?"Ravi\u2019s empty bed":"Ravi\u2019s bed",3),n&&(Ll("shape"),d.shape=!0,d.bare=!1,d.bedBreath=!0,Nu(ti,1,()=>d.shape)),cn(.45,.5),await C(3.5),cn(.2),Mt("rain",.55,1.5),Ft.p_photo.material.uniforms.tCol.value=fx()[1],await C(5),d.phase==="night"&&!_t()&&R.at!=="lockRavi"){U("locker_open",{at:[-1,1.2,.5],g:.55,rate:.8});let e=ua(_.lockRaviTo)>1;_.lockRaviTo=2.6,Re(e?"(Something shifts in Ravi\u2019s locker.)":"(Ravi\u2019s locker swings open.)","",3,2)}}Be.unbolt=async()=>{d.atDoor&&(at(30),(d.real==="door"&&!d.corrected||d.real==="door"&&ve.on)&&(_.handle=1,U("drag",{at:[0,.5,-.2],via:"out",g:.9}),Re("(He pulls himself up by the handle.)","",2.6,2)),!(d.corrected&&d.real==="range")&&(d.real==="range"?(await C(1.3),_.bolt>.9&&!_t()&&Fu()):(await C(2.6),_.bolt>.9&&!_t()&&Nl())))};Be.open=()=>{if(d.morning){d.morning=2;return}if(!d.opened){if(!d.siege||d.corrected&&d.real==="range"){sM();return}d.real==="range"?Fu():Nl()}};async function sM(){Pi()||d.busy||(_.held&&Gn(),U("latch",{at:[-.3,1,0],g:.8}),U("door_open",{at:[0,1,0],g:.8}),_.doorTo=1.5,_.T.spill=.9,Vt("open",1),await C(1.7),Pi()&&!ve.on&&Re("(Rain. Nobody.)","",2.4,2))}Be.shut=async()=>{Pi()&&(_.doorTo=0,_.T.spill=0,U("door_open",{at:[0,1,0],g:.6,rate:1.25}),await C(.75),U("latch",{at:[0,1,0],g:1}),at(18),!Hr()&&!d.opened&&R.at==="open"&&Vt("door",.7),await C(2.2),_.bolt>.5&&!Pi()&&!d.opened&&!d.boltTold&&(d.boltTold=!0,Re("(The bolt is still back.)","",2.6,2)))};Be.other=n=>{d.found.add("d"+n),Rg(n)};var aM={42:"(Chalk. It comes off on your finger.)",43:"(Eight. All in.)",44:"(Your own handwriting. It comes off on your finger.)"};Be.dust=n=>Re(aM[n],"",2.8,2);Be.chalk=async n=>{let[e,t]=n===42?["8","-"]:["7","1"];await C(.5);for(let i=0;i<2;i++)U("write",{at:[Gr[n]-.84,1.45,-.2],g:1,rate:.72}),await C(.32);Eg(n,e,t),d.found.add("chalk"+n),d.foundAt=le.now,Re(n===42?"(Bunk 42. Present, eight.)":"(Bunk 44. Present, seven.)","",3,2),await C(1.6),!(d.real!=="range"||d.siege)&&(fn(.3,.3,2.5),cn(.25,.5),Wn(4,()=>d.siege||cn(.1)))};Be.lever=()=>Re("(Rusted open.)","",2,2);Be.dab=()=>{d.confessing||sn("Rub it out",4)};Be.locked=n=>{if(n==="bolt"){d.talking||Re(d.siege?"(Footsteps outside. I hold the bolt shut.)":"(The phone. I should get that first.)","",2);return}Re(_.bolt>.5?"(Your hand will not turn it.)":"(The bolt is across.)","",2,2)};function op(){d.opened=!0,vs(!1),d.lifted&&bl(),d.busy=!0,d.ringing=!1,_.creep=0,bn(),_.held&&Gn(),Pi()||(U("latch",{at:[-.3,1,0],g:1}),U("door_open",{at:[0,1,0],g:1})),fn(.25,.2)}async function Fu(){d.opened||d.busy||(op(),["door","open"].includes(R.at)||Vt("open",1.1),await C(.35),ve.inside=!0,_.doorTo=1.5,_.T.spill=.7,_.T.lamp=.35,_.corrF=.7,cn(.4,.8),await C(1.5),U("drip",{at:[0,.1,-.6],g:.8}),Re("(Nobody.)","",1.6,2),await C(1.7),await wx(),await C(.5),U("present",{at:[0,1.5,-.5],g:1.35,wet:.6}),Re("Present, Sergeant.","You",2.6),await C(1.7),await Sx(),ws("present",["morning"]))}async function wx(){U("buzz",{at:[0,2.7,-1.7],g:.7}),_.corrF=.02,_.T.spill=.1,_.torch&&(_.torchF=0),await C(.32),ve.away=ve.inside=!1,ve.back=0,ve.x=ve.tx=-.02,_.T.spill=.5,cn(.8,.1),at([20,30,60]),oM()}async function oM(){let n=-1.02;ve.z=n;for(let e=0;e<26&&d.phase!=="end";e++)e%6===5&&(_.corrF=.02,U("buzz",{at:[0,2.7,-1.7],g:.5}),await C(.13),ve.z=n=Math.min(-.4,n+.16),await C(.09)),_.corrF=.5+Un()*.12,await C(.1+Un()*.12)}async function Sx(){_.corrF=.2;for(let n=0;n<2;n++)U("boot"+n,{at:[0,.1,-.4+n*.5],g:1.2}),await C(.5);It(1,.75);for(let n=0,e=ve.z??-.6;n<40;n++)ve.z=e+n*.03,await C(.02);ve.z=void 0,bs(),_.corrF=1,_.torchF=1,Re("(Boots. Past you, and on.)","",2,2);for(let n=0;n<4;n++)U("boot"+n%3,{at:[.2+n*.32,.1,.6+n*.55],g:1.1-n*.1}),await C(.52);U("bed",{at:ti,g:1}),Re("(Ravi\u2019s bed takes a weight.)","",1.9,2),await C(1.7),U("sleep1",{at:ti,g:.9}),await C(1.5)}async function lM(){d.opened||d.busy||(op(),_.corrF=.03,await C(.2),_.doorTo=1.5,_.T.spill=.06,R.at==="low"?Vt("lockLee",.6).then(()=>en(0,1.4,-.5,1.6)):["door","lockRavi","lockLee","bed","aisle","window"].includes(R.at)?en(0,1.4,-.5,1.6):Vt("away",1.7),ve.inside=!0,cn(.4,.5),_.corrF=.5,await ln("slidback",.8),await wx(),await ln("myown",.1),await Sx(),ws("comein",[]))}async function Nl(){if(d.opened||d.busy)return;op();let n=Hr();!n&&!["door","open"].includes(R.at)&&Vt("open",1.1),await C(.4),ve.down=0,Yt.ravi.warm=.34,_.corrF=.5,_.doorTo=1.5,_.T.spill=.6,n&&(ve.tx=ve.x,ve.face=1.4,ua(R.p.x-ve.x)>3&&(Vt("d44",lt(ua(R.p.x)*.28,1,3.4)),await Ze(()=>R.t>=1,4)),ve.face=R.p.x>ve.x?1.4:-1.4);let e=n&&ua(R.p.x-ve.x)<1.3,[t,i]=n?[ve.x,-1.15]:[0,-.72];if(await C(.7),en(t-.12,.42,e?i+.2:i,1.7),await C(1.5),en(t+(n?0:.1),e?1.42:1.32,e?i+.26:i,1.5),await C(.8),await ln("wasravi",.1),It(1,1.1),await C(.7),U("blanket",{at:[0,.6,.2],g:.8}),U("drag",{at:[0,.1,.3],g:.8}),ln("pulled",.5),await C(1.4),U("door_open",{at:[0,1,0],g:.7,rate:1.2}),bs(),_.doorTo=0,_.T.spill=0,await C(1.8),U("bolt_clack",{at:[-.38,1.1,.05],g:1}),_.bolt=0,_.T.lamp=1.5,await C(1),d.corrected){d.busy=!1,Ax();return}U("ring",{at:Du,g:.6}),await ln("secondlater",.6),ws("two",[])}async function Mx(){if(d.opened||d.busy)return;d.opened=d.busy=d.siege=!0,vs(!1),bn(),_.creep=0,d.ringing=!1,_.held&&Gn();let n=ve.x;U("buzz",{at:[n,2.7,-1.7],g:.9}),_.corrF=_.midF=_.farF=.02,ve.inside=!0,fn(.3,.1),at([20,30,60]),cn(.7,.2),R.shake=.5,await C(.5),Re("(Boots. Past you, and in.)","",2.4,2);for(let i=0,r=Cl(n,R.p.x-.6);i<5;i++)U("boot"+i%3,{at:[r+(0-r)*i/4,.1,i<4?-.95:.5],g:1.15}),await C(.5);_.doorTo=0,_.T.spill=0,U("door_open",{at:[0,1,-.1],g:1,rate:1.3}),await C(.55),U("latch",{at:[0,1,-.1],g:1.3}),R.shake=.4,bs(),Vt("shut",Lu(1,Cl(3.2,ua(R.p.x)*.3))),await C(.7),U("bolt_move",{at:[-.38,1.15,0],via:"out",g:1.6}),await C(.35),U("bolt_clack",{at:[-.38,1.15,0],via:"out",g:2}),Re("(The bolt, from the inside.)","",2.8,2),_.bolt=0,at(30),cn(.15,1),await Ze(()=>R.t>=1,4);for(let i of[.3,.05,.5,.1,.62])_.corrF=i,await C(.09);fn(1,2),d.knocks=[],d.shutOut=!0;let e=async i=>{let r=d.outs||0;if(await Ze(()=>(d.outs||0)>r,i),(d.outs||0)===r){Re("(Your hand does it anyway.)","",2.2,2);for(let s=0;s<3;s++)U("knock_me",{at:[0,1.3,-.1],g:1}),_.rattle=.12,at(14),await C(.42)}await C(1.5)},t=async(i,r,s="Inside")=>{let a=await wr(i,s,{at:[.1,1.5,r],via:"out",g:2.1},.3);await C(a.len+.4)};await e(7),await t("y_ravi",.4,"Your voice, inside"),await e(6),await t("present",.5,"Your voice, inside"),await C(.9);for(let i=0;i<4;i++)U("boot"+i%3,{at:[.4+i*.4,.1,.8+i*.5],via:"out",g:1.2}),await C(.5);U("bed",{at:ti,via:"out",g:2}),Re("(Somebody gets into bed.)","",2.6,2),await C(2.2),_.corrF=.05,await C(.1),_.corrF=.4,await C(.12),d.shutOut=!1,await It(1,.5),_.corrF=1,await ln("ours",.8),ws("outside",["nobody"])}async function cM(){let n=le.now,e=d.real==="range"&&!d.atDoor;e&&(d.hurry=!0,_x()),Ze(()=>(d.rubMax=lt(.3+(le.now-n)/6,0,e&&!d.spoke?.82:.96),d.rubMax>=.96)),await ln("scared",.25),await ln("present",.4),e&&await Ze(()=>d.spoke,16),d.rubMax=1}Be.rubbed=async()=>{if(d.corrected=!0,_.creep=0,Ie.rub=!1,sp(0),await C(.25),U("write",{at:[1.44,.78,.52],g:.9}),Ie.tu=502/768,Ie.tv=890/1040,Ie.tup=.001,await C(.45),Hn.seven=1,ys(),at(18),await C(.6),$i(),d.ringing=!1,d.still=!1,d.t0||ap(),d.real==="range"&&(fn(0,.05),cn(0,.2),Re("(Everything stops.)","",2.4,2),_.corrF=1,ve.creep=0),await C(2),await ln("nobody",.5),d.real==="range"){if(fn(1,1.4),_.fan=1,d.breath=!0,ve.on&&(ve.away=!0,wl(15,1).then(bs),Re("(The boots go away.)","",3,2)),await C(7),!d.called){lo(yx);for(let n=0;!d.called&&(n<75||_.held&&n<150);n+=.5)await C(.5)}if(!d.called){lp("nobody",["nobody"]);return}}};Be.digit=async n=>{if(_.held){if(d.talking){d.wish=n;return}Nt(null),d.tone=!1,d.out=!0,gx(async()=>{if(await C(.35),!!_.held){if(n===9)return uM();if(n===5)return hM();if(n===2||n===4){Nt("ring"),Re("(It rings. Nobody picks up.)","",3,2);return}Nt("busy"),Re("(Engaged.)","",2,2)}})}};var Tx=()=>!_.held||d.wish!=null;async function hM(){if(Nt("ring"),Re("(It rings.)","",2.4,2),!await Ze(Tx,d.real==="range"?4.6:11)){if(d.real!=="range"){U("crackle",{via:"phone",g:.5}),Nt("tone"),Re("(Nobody picks up.)","",3,2);return}Nt("open"),await C(.8),await Ot("p_lee",.7)&&(d.found.add("hut"),d.siege&&!d.corrected?await Ot("p_follow",.6):await Ot(d.corrected?"p_send":"p_nine",.6),_.held&&(U("crackle",{via:"phone",g:.5}),await C(.7),Nt("tone")))}}async function uM(){if(Nt("ring"),Re("(It rings.)","",2.4,2),!await Ze(Tx,3.4)&&(Nt("open"),await C(.4),!!await Ot("g_1",.7))){if(!d.corrected){if(d.told&&!await Ot("g_again",.5))return;d.told=!0,await C(.6),await Ot("g_book",.4),_.held&&Nt("tone");return}if(d.called){await Ot("g_again",.4),_.held&&Nt("tone");return}await ln("truth",.4),await Ot("g_seven",.6)&&await yr("y_name",.5)&&await Ot("g_go",.5)&&(d.called=!0,_.held&&Nt("tone"),d.real==="range"&&(await Ze(()=>!_.held,5),_.held&&Gn(),d.busy=!0,await C(1.5),await It(1,1.8),_.fan=1,await C(.8),d.busy=!1,Ax("found")))}}function rp(){_.dawn=1,Object.assign(_.T,{lamp:0,corr:2.1,moon:2.3,tube:.1,spill:0,amb:2}),Object.assign(_.L,_.T),_.doorTo=_.door=0,_.fan=1,_.bolt=0,_.minutes=360,_.creep=0,d.still=!1,d.siege=!1,d.ringing=!1,Pe.hut.value=0,_.torch=!1,bs(),fn(.35,1),Mt("night",.3),cn(0)}async function lp(n,e){d.opened||d.ended||(d.busy=!0,d.ringing=!1,_.held&&Gn(),await It(1,2.2),await C(1),ws(n,e))}async function fM(){Re("(I tap the desk three times.)","",1.7);for(let n=0;n<3;n++)U("tap",{at:[1.3,.77,.5],g:1.1,rate:.7}),at(12),await C(.42);await C(.6),U("blanket",{at:ti,g:.45}),Re("(Two knocks from Ravi\u2019s bunk. Just like he promised.)","",3);for(let n=0;n<2;n++)U("knock2",{at:ti,g:.95,rate:1.05}),await C(.36);await C(2.4)}async function Ax(n){_.held&&Gn(),Pe.shut.value<.9&&await It(1,1),rp(),d.phase="last",d.done=d.expect=-1,d.bare=!0,Ll("shape"),d.shape=!1,d.breath=!0,Nu(ti,1,()=>d.phase==="last"),ds([no([1,1,1,1,1,0,1,1],!0),jo()[0]]);let e=De.sheets[0];e.f=e.to=1,e.bend(),De.top=1,$i(),vi("book"),U("koel",{at:[2,4,14],g:.5,ref:5}),await C(1),n&&await ln(n,.4),await It(0,2.6),await C(1.2);let t=[.3,1.65,3.6];if(await Di("s_lee",t),await co("present",.5),await fM(),await Di("s_ravi",t),d.expect=5,io(),Uu(5),await Ze(()=>d.done===5,9)||(await Di("s_ravi2",t),await Ze(()=>d.done===5,11)))return lx();d.expect=-1,$i(),await Di("s_seven",t),await C(2.2),fn(.05,.1),ve.x=0,await jn([.62,.62],{g:1.1}),await C(.8),await ln("beside",.6),await It(1,1.2),ws("seven",[])}async function lx(){await Ze(()=>Hn.ticks[5]),await C(.4),Ie.tu=440/768,Ie.tv=890/1040,Ie.tup=.001,U("write",{at:[1.44,.78,.52],g:.8}),await C(.4),Hn.total=!0,ys(),await C(1),$i(),await C(1.2),await It(1,1.4),ws("eight",["truth"])}var dM={present:["All present",["0252  Opened for him.","0600  Strength 8. Present 8.","Nobody asked who answered."]],comein:["Come in, Ravi",["0247  Bolt open. Not by me.","0600  Strength 8. Present 8.","I still hear myself say it."]],nobody:["Nobody went looking",["0600  Knocking stopped.","0640  Found him at the range.","The receiver was in his hand."]],two:["Two of us",["0251  Opened. It was Ravi.","0252  Phone. Also crying.","We don\u2019t pick up any more."]],knuckles:["Split knuckles",["0600  Opened the door.","He had knocked for three hours.","I wrote \u201CAll asleep\u201D."]],heard:["Did you hear me knock?",["0410  Party found him. Our door.","He asked if I heard him knock.","I said no."]],seven:["Strength seven",["0600  Strength 7. Beds 8.","0601  Knocking. Third door only.","I never wrote him back in."]],outside:["Third door",["0249  Bolted, from inside.","0600  Strength 8. Present 8.","I heard myself answer."]],first:["First door",["0249  Bunk 42. Their door, not ours.","0600  Bunk 42. Present 8.","Theirs is still in hospital."]],eight:["Eight",["0600  Strength 8. Present 8.","Confined two weeks. Both of us.","He finished the knock."]]},pM=["nobody","first","present"];async function ws(n,e){if(d.ended)return;d.ended=!0,d.busy=!0,d.phase="end",Je.resume=null,Je.nights++,Je.found.includes(n)||Je.found.push(n),gs(),vs(!1),Pe.shut.value<.9&&await It(1,1),d.real==="range"&&!d.called&&pM.includes(n)&&await Iu(),n==="knuckles"&&(rp(),await Pu()),rp(),d.breath=!1,Ll(n==="eight"||n==="two"?"shape":d.bare?"bare":"cover");let[t,i]=jo("OCCURRENCES","29 AUG 96    DUTY RECRUIT: LEE W. M.");ds([t]);let r=De.sheets[0];r.f=r.to=1,r.bend(),De.top=1;let s=De.sheets[1];s.bend(),_u(),vi("book"),d.phase="end",Wn(3.2,()=>vs(!0)),n!=="eight"&&U("koel",{at:[2,4,14],g:.4,ref:5,delay:1.5}),await C(.6),It(0,2.4),await C(1.4);let[a,o]=dM[n],l=(async()=>{for(let c of e)await ln(c,.5)})();for(let c=0;c<o.length;c++){let f=60;for(let u of o[c].split(new RegExp("(?<=\\S)\\s+(?=\\S)")))i.font="40px blee",Xe(i,u,f,306+c*62,40,"lee","#1b2450"),f+=i.measureText(u+(/^\d{4}$/.test(u)?"  ":" ")).width,s.tex.needsUpdate=!0,U("write",{at:[1.4,.78,.45],g:.35,rate:.9+Un()*.3}),await C(.2+u.length*.025);await C(.5)}if(await l,d.entry){let c={eight:["On Sunday his mum came to the camp gate with a cake.","He picked the peaches off my slice. Just like he always did."],seven:["On Sunday I took the cake over myself.","\u201CWhere\u2019s Ravi?\u201D she asked. He was standing beside me."],two:["On Sunday we ate in her kitchen. The phone rang all through lunch.","When she got up, we both grabbed her wrist."],heard:["His mum asked me how long he\u2019d been outside.","I showed her the book. I kept my thumb over 2315."],knuckles:["On Sunday his mum had to feed him his cake.","Both hands were bandaged. He told her he\u2019d fallen."],nobody:["I took the birthday card home to his mum.","She asked me when he\u2019d last called. I knew the exact minute."],first:["On Sunday a mother rang from the hospital asking for Bunk 42.","She wanted to know who was sleeping in her son\u2019s bed."],outside:["On Sunday I rang his mum from the payphone at the jetty.","I could hear myself laughing in her kitchen."],present:["On Sunday his mum laid out three plates.","Through the kitchen window I watched the two of us eat."],comein:["On Sunday I heard three taps on her gate.","I was halfway through the second knock before I realised who I was answering."]};for(let f of c[n])await Ct(f,Math.max(3.8,f.length/15))}await C(.5),U("clack",{at:[1.4,.78,.5],g:.5}),at(14),i.textAlign="center",Xe(i,a,384,660,a.length>18?48:60,"form","#7a2320"),i.textAlign="left",Xe(i,"NIGHTS ON RECORD",56,800,24,"form","#3b3f45"),ru.forEach((c,f)=>{let u=78+f*68;i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(u-20,830,40,40),Je.found.includes(c)&&Gs(i,u,850)}),s.tex.needsUpdate=!0,Xe(i,"P.T.O.",640,985,30,"form","#3b3f45"),s.tex.needsUpdate=!0,await C(1),d.turnable=!0,Wn(7,()=>{d.turnable&&sn("Turn the page",9999)})}async function mM(){U("page",{g:.7}),bn(),await It(1,.8),Dl(),Pe.shut.value=1,It(0,1.2)}var cx=0,hx=!1;function Ex(n){if(_.creep&&!d.opened)if(d.bolting)_.bolt<.02&&(_.creep=0);else if(d.pressing)d.held=(d.held||0)+n,d.held>2.4&&(d.held=0,_.creep=0,la(.9));else{let t=ex(le.now*5.1)+ex(le.now*8.3)>-.5?1.45:.1;R.at==="book"&&!d.confessing&&(t*=.5),_.bolt=Cl(1,_.bolt+_.creep*t*n),_.bolt>_.creepWarn&&(_.creepWarn=2,Re("(The bolt is nearly out.)","",3,2),U("bolt_clack",{at:[-.38,1.15,.02],g:.7,rate:.8,ref:1.8}),at(20)),le.now>cx&&(cx=le.now+1.6,U("bolt_creep",{at:[-.38,1.15,.02],g:1.1,ref:1.8})),_.creepCap<1&&_.bolt>=_.creepCap&&(_.creep=0,U("bolt_clack",{at:[-.38,1.15,.02],g:.8,ref:1.8})),_.bolt>=1&&(_.creep=0,U("bolt_clack",{at:[-.38,1.15,.02],g:1.2,ref:2}),lM())}d.siege&&d.pressing&&!d.bolting&&!d.opened&&_.bolt>0&&_.bolt<1&&(_.bolt=Lu(0,_.bolt-.15*n),_.bolt||(_.creep=0,U("bolt_clack",{at:[-.38,1.15,.02],g:.9,ref:1.8}),at(22)));let e=Hr()&&R.t>.5;e!==hx&&(hx=e,Mt("rainOut",e?3:1,.5)),e&&ve.on&&d.siege&&!d.opened&&!d.busy&&!(d.corrected&&d.real==="range")&&ve.x>R.p.x-(d.real==="range"?1.1:1.6)&&ve.x<R.p.x+1.2&&(d.real==="range"?Mx():Nl()),ve.on&&d.siege&&d.real==="range"&&!d.busy&&!d.corrected&&(ve.x>-10.4&&ve.x<-6&&_.farF>.9&&sa("farF"),ve.x>-5&&ve.x<0&&_.midF>.9&&sa("midF")),(d.phase==="night"||d.phase==="siege")&&(_.T.amb=["low","lockLee","lockRavi"].includes(R.at)?R.at==="low"?3.4:2.2:1),R.breath+=((d.pressing?.35:d.siege?1.9:1)*(Je.sway?1:.15)-R.breath)*.02}var Rx=n=>document.querySelector(n);function Ul(n){ag(n),Ex(n),Gg(n),Zd(n),_.expo=Je.bright,D0(n),Ad(n),Zg(n),B0(n),yg(n),gg(n)}var Ou=0;function Cx(n){if(requestAnimationFrame(Cx),window.HOLD){Ou=n;return}let e=(n-Ou)/1e3;st.half&&e<.0265||(Ou=n,!ia.on&&(Ul(Math.min(.05,e)),In.render(Rt,be),E0(e)))}function gM(){Nr.addEventListener("pointerdown",n=>{n.preventDefault();try{Nr.setPointerCapture(n.pointerId)}catch{}ou(),qd(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),Nr.addEventListener("pointermove",n=>Xd(n.pointerId,n.clientX,n.clientY)),Nr.addEventListener("pointerup",n=>Yd(n.pointerId)),Nr.addEventListener("pointercancel",n=>vu(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>Tn.ctx&&ou(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||R0());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])Nr.addEventListener(n,e=>e.preventDefault(),{passive:!1})}async function xM(){let n=Rx("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!In.getContext())throw Error("webgl");fg(),await Promise.all([T0(i=>t(i*.95)),k0(),H0(),G0()]),Td(),addEventListener("resize",()=>{Ha(),ia.on&&In.render(Rt,be)}),Ha(),px(async()=>{await ou(),cu(Je.sound)}),Dl(),Ul(1/60),In.compile(Rt,be);for(let i in he)he[i].userData.v=he[i].visible,he[i].visible=!0;In.render(Rt,be);for(let i in he)he[i].visible=he[i].userData.v;Ul(1/60),In.render(Rt,be),t(1),gM(),Nr.addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()}),Rx("#load").classList.add("gone"),requestAnimationFrame(i=>{Ou=i,Cx(i)}),Tl()}catch(i){console.error(i),Dh("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={H:k,E:ue,hut:{show:oo,pose:_r,chest:Al,doorstep:Pu,found:Iu,evening:Cu},reach:_n,drop:Yi,G:d,W:_,U:Pe,V:ve,rig:R,reset:vi,ST:vt,world:Rd,obj:he,hand:Dt,cam:be,perf:st,clock:le,touch:Jd,saved:Je,save:gs,play:U,A:Tn,fig:Yt,lightning:Pl,frame:Ul,title:Dl,gl:In,scene:Rt,async run(n,e=1/30){for(let t=0;t<n;t+=e)Ul(e),await 0,await 0,await 0,await 0},draw:()=>In.render(Rt,be)});xM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
