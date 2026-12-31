(()=>{var pb=Object.defineProperty;var S1=(n,e)=>{for(var t in e)pb(n,t,{get:e[t],enumerable:!0})};var K1=0,xm=1,$1=2;var Zc=1,j1=2,kl=3,Ea=0,Li=1,_i=2,xo=0,Dl=1,ms=2,vm=3,ym=4,Q1=5;var vo=100,ex=101,tx=102,nx=103,ix=104,rx=200,sx=201,ax=202,ox=203,_m=204,bm=205,lx=206,cx=207,hx=208,ux=209,fx=210,dx=211,px=212,mx=213,gx=214,Hu=0,Ml=1,Gu=2,Tl=3,Wu=4,qu=5,Xu=6,Yu=7,wm=0,xx=1,vx=2,gs=0,Sm=1,Mm=2,Tm=3,Am=4,Em=5,Rm=6,Cm=7;var Im=300,Ws=301,Ra=302,Jc=303,Kc=304,uo=1e3,os=1001,Zu=1002,vn=1003,xf=1004;var Pm=1005;var oi=1006,yx=1007;var xs=1008;var ji=1009,Lm=1010,km=1011,Nl=1012,vf=1013,Gr=1014,xr=1015,Wr=1016,yf=1017,_f=1018,yo=1020,Dm=35902,Nm=35899,Um=1021,Fm=1022,Qi=1023,cs=1026,vs=1027,Om=1028,bf=1029,Ca=1030,wf=1031;var Sf=1033,$c=33776,jc=33777,Qc=33778,eh=33779,Mf=35840,Tf=35841,Af=35842,Ef=35843,Rf=36196,Cf=37492,If=37496,Pf=37488,Lf=37489,th=37490,kf=37491,Df=37808,Nf=37809,Uf=37810,Ff=37811,Of=37812,zf=37813,Bf=37814,Vf=37815,Hf=37816,Gf=37817,Wf=37818,qf=37819,Xf=37820,Yf=37821,Zf=36492,Jf=36494,Kf=36495,$f=36283,jf=36284,nh=36285,Qf=36286;var Ic=2300,Ju=2301,Bu=2302,hm=2303,um=2400,fm=2401,dm=2402;var _x=3200;var zm=0,bx=1,vr="",Ji="srgb",fo="srgb-linear",Pc="linear",jt="srgb";var Vu=7680;var wx=519,Sx=512,Mx=513,Tx=514,Bm=515,Ax=516,Ex=517,Vm=518,Hm=519,Rx=35044;var qs="300 es",mr=2e3,Lc=2001;function mb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var gb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gb.Float16Array=Float16Array);function xb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function kc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cx(){let n=kc("canvas");return n.style.display="block",n}var M1={},Al=null;function Gm(...n){let e="THREE."+n.shift();Al?Al("log",e,...n):console.log(e,...n)}function Ix(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ft(...n){n=Ix(n);let e="THREE."+n.shift();if(Al)Al("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function st(...n){n=Ix(n);let e="THREE."+n.shift();if(Al)Al("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ls(...n){let e=n.join(" ");e in M1||(M1[e]=!0,ft(...n))}function Px(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Lx={[Hu]:Hu,[Gu]:Xu,[Wu]:Wu,[Tl]:qu,[Ml]:Ml,[Xu]:Gu,[Yu]:Yu,[qu]:Tl},hs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vp=Math.PI/180,Ku=180/Math.PI;function ih(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xi[n&255]+xi[n>>8&255]+xi[n>>16&255]+xi[n>>24&255]+"-"+xi[e&255]+xi[e>>8&255]+"-"+xi[e>>16&15|64]+xi[e>>24&255]+"-"+xi[t&63|128]+xi[t>>8&255]+"-"+xi[t>>16&255]+xi[t>>24&255]+xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]).toLowerCase()}function Bt(n,e,t){return Math.max(e,Math.min(t,n))}function vb(n,e){return(n%e+e)%e}function Hp(n,e,t){return(1-t)*n+t*e}function ed(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Wm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function _b(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Jm=class Jm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jm.prototype.isVector2=!0;var At=Jm,Nt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[a+0],d=s[a+1],p=s[a+2],v=s[a+3];if(f!==v||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*v;m<0&&(h=-h,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),I=Math.sin(S);g=Math.sin(g*S)/I,o=Math.sin(o*S)/I,l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+v*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+v*o;let S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[a],h=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-o*d,e[t+2]=c*p+u*d+o*h-l*f,e[t+3]=u*p-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(s/2),h=l(i/2),d=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Km=class Km{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(T1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(T1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gp.copy(this).projectOnVector(e),this.sub(Gp)}reflect(e){return this.sub(Gp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Km.prototype.isVector3=!0;var V=Km,Gp=new V,T1=new Nt,$m=class $m{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],v=r[0],m=r[3],g=r[6],S=r[1],I=r[4],_=r[7],C=r[2],R=r[5],x=r[8];return s[0]=a*v+o*S+l*C,s[3]=a*m+o*I+l*R,s[6]=a*g+o*_+l*x,s[1]=c*v+u*S+f*C,s[4]=c*m+u*I+f*R,s[7]=c*g+u*_+f*x,s[2]=h*v+d*S+p*C,s[5]=h*m+d*I+p*R,s[8]=h*g+d*_+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*s,d=c*s-a*l,p=t*f+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=h*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wp.makeScale(e,t)),this}rotate(e){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wp.makeRotation(-e)),this}translate(e,t){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$m.prototype.isMatrix3=!0;var dt=$m,Wp=new dt,A1=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),E1=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bb(){let n={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===jt&&(r.r=Hs(r.r),r.g=Hs(r.g),r.b=Hs(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(r.r=Sl(r.r),r.g=Sl(r.g),r.b=Sl(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vr?Pc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fo]:{primaries:e,whitePoint:i,transfer:Pc,toXYZ:A1,fromXYZ:E1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ji},outputColorSpaceConfig:{drawingBufferColorSpace:Ji}},[Ji]:{primaries:e,whitePoint:i,transfer:jt,toXYZ:A1,fromXYZ:E1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ji}}}),n}var Dt=bb();function Hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hl,$u=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hl===void 0&&(hl=kc("canvas")),hl.width=e.width,hl.height=e.height;let r=hl.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=hl}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Hs(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hs(t[i]/255)*255):t[i]=Hs(t[i]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wb=0,El=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wb++}),this.uuid=ih(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(qp(r[a].image)):s.push(qp(r[a]))}else s=qp(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function qp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$u.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var Sb=0,Xp=new V,li=class n extends hs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=os,r=os,s=oi,a=xs,o=Qi,l=ji,c=n.DEFAULT_ANISOTROPY,u=vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=ih(),this.name="",this.source=new El(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xp).x}get height(){return this.source.getSize(Xp).y}get depth(){return this.source.getSize(Xp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Im)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case uo:e.x=e.x-Math.floor(e.x);break;case os:e.x=e.x<0?0:1;break;case Zu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case uo:e.y=e.y-Math.floor(e.y);break;case os:e.y=e.y<0?0:1;break;case Zu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=Im;li.DEFAULT_ANISOTROPY=1;var jm=class jm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Bt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,_=(d+1)/2,C=(g+1)/2,R=(u+h)/4,x=(f+v)/4,E=(p+m)/4;return I>_&&I>C?I<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(I),r=R/i,s=x/i):_>C?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=R/r,s=E/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=x/s,r=E/s),this.set(i,r,s,t),this}let S=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(f-v)/S,this.z=(h-u)/S,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this.w=Bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this.w=Bt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jm.prototype.isVector4=!0;var hn=jm,ju=class extends hs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new hn(0,0,e,t),this.scissorTest=!1,this.viewport=new hn(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new li({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new El(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ki=class extends ju{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Dc=class extends li{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qu=class extends li{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gf=class gf{constructor(e,t,i,r,s,a,o,l,c,u,f,h,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,f,h,d,p,v,m)}set(e,t,i,r,s,a,o,l,c,u,f,h,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gf().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ul.setFromMatrixColumn(e,0).length(),s=1/ul.setFromMatrixColumn(e,1).length(),a=1/ul.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=a*u,d=a*f,p=o*u,v=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h-v*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=o*u,v=o*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*u,t[4]=v-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-v*f}else if(e.order==="XZY"){let h=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mb,e,Tb)}lookAt(e,t,i){let r=this.elements;return Yi.subVectors(e,t),Yi.lengthSq()===0&&(Yi.z=1),Yi.normalize(),va.crossVectors(i,Yi),va.lengthSq()===0&&(Math.abs(i.z)===1?Yi.x+=1e-4:Yi.z+=1e-4,Yi.normalize(),va.crossVectors(i,Yi)),va.normalize(),mu.crossVectors(Yi,va),r[0]=va.x,r[4]=mu.x,r[8]=Yi.x,r[1]=va.y,r[5]=mu.y,r[9]=Yi.y,r[2]=va.z,r[6]=mu.z,r[10]=Yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],v=i[6],m=i[10],g=i[14],S=i[3],I=i[7],_=i[11],C=i[15],R=r[0],x=r[4],E=r[8],F=r[12],k=r[1],O=r[5],Y=r[9],P=r[13],z=r[2],G=r[6],$=r[10],Z=r[14],re=r[3],X=r[7],oe=r[11],_e=r[15];return s[0]=a*R+o*k+l*z+c*re,s[4]=a*x+o*O+l*G+c*X,s[8]=a*E+o*Y+l*$+c*oe,s[12]=a*F+o*P+l*Z+c*_e,s[1]=u*R+f*k+h*z+d*re,s[5]=u*x+f*O+h*G+d*X,s[9]=u*E+f*Y+h*$+d*oe,s[13]=u*F+f*P+h*Z+d*_e,s[2]=p*R+v*k+m*z+g*re,s[6]=p*x+v*O+m*G+g*X,s[10]=p*E+v*Y+m*$+g*oe,s[14]=p*F+v*P+m*Z+g*_e,s[3]=S*R+I*k+_*z+C*re,s[7]=S*x+I*O+_*G+C*X,s[11]=S*E+I*Y+_*$+C*oe,s[15]=S*F+I*P+_*Z+C*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],S=l*d-c*h,I=o*d-c*f,_=o*h-l*f,C=a*d-c*u,R=a*h-l*u,x=a*f-o*u;return t*(v*S-m*I+g*_)-i*(p*S-m*C+g*R)+r*(p*I-v*C+g*x)-s*(p*_-v*R+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],S=t*o-i*a,I=t*l-r*a,_=t*c-s*a,C=i*l-r*o,R=i*c-s*o,x=r*c-s*l,E=u*v-f*p,F=u*m-h*p,k=u*g-d*p,O=f*m-h*v,Y=f*g-d*v,P=h*g-d*m,z=S*P-I*Y+_*O+C*k-R*F+x*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/z;return e[0]=(o*P-l*Y+c*O)*G,e[1]=(r*Y-i*P-s*O)*G,e[2]=(v*x-m*R+g*C)*G,e[3]=(h*R-f*x-d*C)*G,e[4]=(l*k-a*P-c*F)*G,e[5]=(t*P-r*k+s*F)*G,e[6]=(m*_-p*x-g*I)*G,e[7]=(u*x-h*_+d*I)*G,e[8]=(a*Y-o*k+c*E)*G,e[9]=(i*k-t*Y-s*E)*G,e[10]=(p*R-v*_+g*S)*G,e[11]=(f*_-u*R-d*S)*G,e[12]=(o*F-a*O-l*E)*G,e[13]=(t*O-i*F+r*E)*G,e[14]=(v*I-p*C-m*S)*G,e[15]=(u*C-f*I+h*S)*G,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,h=s*c,d=s*u,p=s*f,v=a*u,m=a*f,g=o*f,S=l*c,I=l*u,_=l*f,C=i.x,R=i.y,x=i.z;return r[0]=(1-(v+g))*C,r[1]=(d+_)*C,r[2]=(p-I)*C,r[3]=0,r[4]=(d-_)*R,r[5]=(1-(h+g))*R,r[6]=(m+S)*R,r[7]=0,r[8]=(p+I)*x,r[9]=(m-S)*x,r[10]=(1-(h+v))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ul.set(r[0],r[1],r[2]).length(),o=ul.set(r[4],r[5],r[6]).length(),l=ul.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Or.copy(this);let c=1/a,u=1/o,f=1/l;return Or.elements[0]*=c,Or.elements[1]*=c,Or.elements[2]*=c,Or.elements[4]*=u,Or.elements[5]*=u,Or.elements[6]*=u,Or.elements[8]*=f,Or.elements[9]*=f,Or.elements[10]*=f,t.setFromRotationMatrix(Or),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=mr,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),p,v;if(l)p=s/(a-s),v=a*s/(a-s);else if(o===mr)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Lc)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=mr,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r),p,v;if(l)p=1/(a-s),v=a/(a-s);else if(o===mr)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===Lc)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};gf.prototype.isMatrix4=!0;var Et=gf,ul=new V,Or=new Et,Mb=new V(0,0,0),Tb=new V(1,1,1),va=new V,mu=new V,Yi=new V,R1=new Et,C1=new Nt,gr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return R1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(R1,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return C1.setFromEuler(this),this.setFromQuaternion(C1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gr.DEFAULT_ORDER="XYZ";var us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ab=0,I1=new V,fl=new Nt,Fs=new Et,gu=new V,Ac=new V,Eb=new V,Rb=new Nt,P1=new V(1,0,0),L1=new V(0,1,0),k1=new V(0,0,1),D1={type:"added"},Cb={type:"removed"},dl={type:"childadded",child:null},Yp={type:"childremoved",child:null},Zp=!0,Jp=!0,fs=class n extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=ih(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new gr,i=new Nt,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new dt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Zp,this.matrixWorldAutoUpdate=Jp,this.matrixWorldNeedsUpdate=!1,this.layers=new us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fl.setFromAxisAngle(e,t),this.quaternion.multiply(fl),this}rotateOnWorldAxis(e,t){return fl.setFromAxisAngle(e,t),this.quaternion.premultiply(fl),this}rotateX(e){return this.rotateOnAxis(P1,e)}rotateY(e){return this.rotateOnAxis(L1,e)}rotateZ(e){return this.rotateOnAxis(k1,e)}translateOnAxis(e,t){return I1.copy(e).applyQuaternion(this.quaternion),this.position.add(I1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(P1,e)}translateY(e){return this.translateOnAxis(L1,e)}translateZ(e){return this.translateOnAxis(k1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?gu.copy(e):gu.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ac.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt(Ac,gu,this.up):Fs.lookAt(gu,Ac,this.up),this.quaternion.setFromRotationMatrix(Fs),r&&(Fs.extractRotation(r.matrixWorld),fl.setFromRotationMatrix(Fs),this.quaternion.premultiply(fl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(D1),dl.child=e,this.dispatchEvent(dl),dl.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cb),Yp.child=e,this.dispatchEvent(Yp),Yp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(D1),dl.child=e,this.dispatchEvent(dl),dl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ac,e,Eb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ac,Rb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ls('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ls('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ls('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ls('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jp=e}};fs.DEFAULT_UP=new V(0,1,0);var cn=class extends fs{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ib={type:"move"},Rl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ib)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new cn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},kx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zr={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Kp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ji){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Dt.workingColorSpace){if(e=vb(e,1),t=Bt(t,0,1),i=Bt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Kp(a,s,e+1/3),this.g=Kp(a,s,e),this.b=Kp(a,s,e-1/3)}return Dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ji){function i(s){s!==void 0&&parseFloat(s)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ji){let i=kx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}copyLinearToSRGB(e){return this.r=Sl(e.r),this.g=Sl(e.g),this.b=Sl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ji){return Dt.workingToColorSpace(vi.copy(this),e),Math.round(Bt(vi.r*255,0,255))*65536+Math.round(Bt(vi.g*255,0,255))*256+Math.round(Bt(vi.b*255,0,255))}getHexString(e=Ji){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(vi.copy(this),t);let i=vi.r,r=vi.g,s=vi.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(vi.copy(this),t),e.r=vi.r,e.g=vi.g,e.b=vi.b,e}getStyle(e=Ji){Dt.workingToColorSpace(vi.copy(this),e);let t=vi.r,i=vi.g,r=vi.b;return e!==Ji?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(zr),this.setHSL(zr.h+e,zr.s+t,zr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zr),e.getHSL(ao),zr.s===0&&(zr.h=ao.h),ao.s===0&&(ao.h=zr.h);let i=Hp(zr.h,ao.h,t),r=Hp(zr.s,ao.s,t),s=Hp(zr.l,ao.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new Xt;Xt.NAMES=kx;var Nc=class extends fs{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Br=new V,Os=new V,$p=new V,zs=new V,pl=new V,ml=new V,N1=new V,jp=new V,Qp=new V,em=new V,tm=new hn,nm=new hn,im=new hn,Uc=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Br.subVectors(e,t),r.cross(Br);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Br.subVectors(r,t),Os.subVectors(i,t),$p.subVectors(e,t);let a=Br.dot(Br),o=Br.dot(Os),l=Br.dot($p),c=Os.dot(Os),u=Os.dot($p),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,zs)===null?!1:zs.x>=0&&zs.y>=0&&zs.x+zs.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,zs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,zs.x),l.addScaledVector(a,zs.y),l.addScaledVector(o,zs.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return tm.setScalar(0),nm.setScalar(0),im.setScalar(0),tm.fromBufferAttribute(e,t),nm.fromBufferAttribute(e,i),im.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(tm,s.x),a.addScaledVector(nm,s.y),a.addScaledVector(im,s.z),a}static isFrontFacing(e,t,i,r){return Br.subVectors(i,t),Os.subVectors(e,t),Br.cross(Os).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Br.subVectors(this.c,this.b),Os.subVectors(this.a,this.b),Br.cross(Os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;pl.subVectors(r,i),ml.subVectors(s,i),jp.subVectors(e,i);let l=pl.dot(jp),c=ml.dot(jp);if(l<=0&&c<=0)return t.copy(i);Qp.subVectors(e,r);let u=pl.dot(Qp),f=ml.dot(Qp);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(pl,a);em.subVectors(e,s);let d=pl.dot(em),p=ml.dot(em);if(p>=0&&d<=p)return t.copy(s);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(ml,o);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return N1.subVectors(s,r),o=(f-u)/(f-u+(d-p)),t.copy(r).addScaledVector(N1,o);let g=1/(m+v+h);return a=v*g,o=h*g,t.copy(i).addScaledVector(pl,a).addScaledVector(ml,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wa=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vr):Vr.fromBufferAttribute(s,a),Vr.applyMatrix4(e.matrixWorld),this.expandByPoint(Vr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xu.copy(i.boundingBox)),xu.applyMatrix4(e.matrixWorld),this.union(xu)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Vr),Vr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ec),vu.subVectors(this.max,Ec),gl.subVectors(e.a,Ec),xl.subVectors(e.b,Ec),vl.subVectors(e.c,Ec),!rm(Pb,gl,xl,vl,vu)))return!1;ya.subVectors(xl,gl),_a.subVectors(vl,xl),oo.subVectors(gl,vl);let t=[0,-ya.z,ya.y,0,-_a.z,_a.y,0,-oo.z,oo.y,ya.z,0,-ya.x,_a.z,0,-_a.x,oo.z,0,-oo.x,-ya.y,ya.x,0,-_a.y,_a.x,0,-oo.y,oo.x,0];return rm(t,gl,xl,vl,vu)?(yu.crossVectors(ya,_a),t=[yu.x,yu.y,yu.z],rm(t,gl,xl,vl,vu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bs=[new V,new V,new V,new V,new V,new V,new V,new V],Vr=new V,xu=new wa,gl=new V,xl=new V,vl=new V,ya=new V,_a=new V,oo=new V,Ec=new V,vu=new V,yu=new V,lo=new V,Pb=[1,0,0,0,1,0,0,0,1];function rm(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){lo.fromArray(n,s);let o=r.x*Math.abs(lo.x)+r.y*Math.abs(lo.y)+r.z*Math.abs(lo.z),l=e.dot(lo),c=t.dot(lo),u=i.dot(lo);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Fn=new V,_u=new At,Lb=0,Wt=class extends hs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rx,this.updateRanges=[],this.gpuType=xr,this.version=0,this._normalizationScale=e!==void 0?Wm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_u.fromBufferAttribute(this,t),_u.applyMatrix3(e),this.setXY(t,_u.x,_u.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix3(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yb(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_b(e,this.array)}};var Fc=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Oc=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pi=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},kb=new wa,Rc=new V,sm=new V,Cl=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):kb.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rc.subVectors(e,this.center);let t=Rc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Rc,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rc.copy(e.center).add(sm)),this.expandByPoint(Rc.copy(e.center).sub(sm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Db=0,pr=new Et,am=new fs,yl=new V,Zi=new wa,Cc=new wa,ss=new V,bu=new V,wu=new V,yi=class n extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=ih(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mb(e)?Oc:Fc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new dt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pr.makeRotationFromQuaternion(e),this.applyMatrix4(pr),this}rotateX(e){return pr.makeRotationX(e),this.applyMatrix4(pr),this}rotateY(e){return pr.makeRotationY(e),this.applyMatrix4(pr),this}rotateZ(e){return pr.makeRotationZ(e),this.applyMatrix4(pr),this}translate(e,t,i){return pr.makeTranslation(e,t,i),this.applyMatrix4(pr),this}scale(e,t,i){return pr.makeScale(e,t,i),this.applyMatrix4(pr),this}lookAt(e){return am.lookAt(e),am.updateMatrix(),this.applyMatrix4(am.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yl).negate(),this.translate(yl.x,yl.y,yl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pi(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Zi.setFromBufferAttribute(s),this.morphTargetsRelative?(bu.addVectors(this.boundingBox.min,Zi.min),wu.addVectors(this.boundingBox.max,Zi.max),this.boundingBox.expandByPoint(bu),this.boundingBox.expandByPoint(wu)):(this.boundingBox.expandByPoint(Zi.min),this.boundingBox.expandByPoint(Zi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Zi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Cc.setFromBufferAttribute(o),this.morphTargetsRelative?(bu.addVectors(Zi.min,Cc.min),wu.addVectors(Zi.max,Cc.max),Zi.expandByPoint(bu),Zi.expandByPoint(wu)):(Zi.expandByPoint(Cc.min),Zi.expandByPoint(Cc.max))}Zi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)ss.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ss));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ss.fromBufferAttribute(o,c),l&&(yl.fromBufferAttribute(e,c),ss.add(yl)),r=Math.max(r,i.distanceToSquared(ss))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Wt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new V,l[F]=new V;let u=new V,f=new V,h=new V,d=new At,p=new At,v=new At,m=new V,g=new V;function S(F,k,O){c[F]=c[k]=c[O]=1,u.fromBufferAttribute(i,F),f.fromBufferAttribute(i,k),h.fromBufferAttribute(i,O),d.fromBufferAttribute(s,F),p.fromBufferAttribute(s,k),v.fromBufferAttribute(s,O),f.sub(u),h.sub(u),p.sub(d),v.sub(d);let Y=1/(p.x*v.y-v.x*p.y);isFinite(Y)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(Y),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(Y),o[F].add(m),o[k].add(m),o[O].add(m),l[F].add(g),l[k].add(g),l[O].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let F=0,k=I.length;F<k;++F){let O=I[F],Y=O.start,P=O.count;for(let z=Y,G=Math.min(e.count,Y+P);z<G;z+=3)S(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new V,C=new V,R=new V,x=new V;function E(F){R.fromBufferAttribute(r,F),x.copy(R);let k=o[F];_.copy(k),_.sub(R.multiplyScalar(R.dot(k))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),C.crossVectors(x,k);let Y=C.dot(l[F])<0?-1:1;a.setXYZW(F,_.x,_.y,_.z,Y)}for(let F=0,k=i.count;F<k;++F)c[F]&&E(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,u=new V,f=new V;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ss.fromBufferAttribute(e,t),ss.normalize(),e.setXYZ(t,ss.x,ss.y,ss.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new Wt(h,u,f)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var om=new V,Nb=new V,Ub=new dt,Hr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=om.subVectors(i,t).cross(Nb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(om),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ub.getNormalMatrix(e),r=this.coplanarPoint(om).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fb=0,po=class extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fb++}),this.uuid=ih(),this.name="",this.type="Material",this.blending=Dl,this.side=Ea,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_m,this.blendDst=bm,this.blendEquation=vo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vu,this.stencilZFail=Vu,this.stencilZPass=Vu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new At().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vs=new V,lm=new V,Su=new V,Mu=new V,zc=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vs.copy(this.origin).addScaledVector(this.direction,t),Vs.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){lm.copy(e).add(t).multiplyScalar(.5),Su.copy(t).sub(e).normalize(),Mu.copy(this.origin).sub(lm);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Su),o=Mu.dot(this.direction),l=-Mu.dot(Su),c=Mu.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=s*u,f>=0)if(h>=-p)if(h<=p){let v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(lm).addScaledVector(Su,h),d}intersectSphere(e,t){if(e.radius<0)return null;Vs.subVectors(e.center,this.origin);let i=Vs.dot(this.direction),r=Vs.dot(Vs)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Vs)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=i.x-a.x,S=i.y-a.y,I=i.z-a.z,_=Math.abs(l),C=Math.abs(c),R=Math.abs(u),x,E,F,k,O,Y,P,z,G,$,Z,re;if(_>=C&&_>=R?(F=l,Y=f,G=p,re=g,l>=0?(x=c,E=u,k=h,O=d,P=v,z=m,$=S,Z=I):(x=u,E=c,k=d,O=h,P=m,z=v,$=I,Z=S)):C>=R?(F=c,Y=h,G=v,re=S,c>=0?(x=u,E=l,k=d,O=f,P=m,z=p,$=I,Z=g):(x=l,E=u,k=f,O=d,P=p,z=m,$=g,Z=I)):(F=u,Y=d,G=m,re=I,u>=0?(x=l,E=c,k=f,O=h,P=p,z=v,$=g,Z=S):(x=c,E=l,k=h,O=f,P=v,z=p,$=S,Z=g)),F===0)return null;let X=x/F,oe=E/F,_e=1/F,Ie=k-X*Y,ht=O-oe*Y,ne=P-X*G,be=z-oe*G,Be=$-X*re,ke=Z-oe*re,xe=Be*be-ke*ne,rt=Ie*ke-ht*Be,wn=ne*ht-be*Ie;if(r){if(xe<0||rt<0||wn<0)return null}else if((xe<0||rt<0||wn<0)&&(xe>0||rt>0||wn>0))return null;let it=xe+rt+wn;if(it===0)return null;let Yt=_e*(xe*Y+rt*G+wn*re);return(it>0?Yt<0:Yt>0)?null:this.at(Yt/it,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mo=class extends po{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=wm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},U1=new Et,co=new zc,Tu=new Cl,F1=new V,Au=new V,Eu=new V,Ru=new V,O1=new V,z1=new V,B1=new V,Cu=new At,Iu=new At,Pu=new At,cm=new hn,Lu=new hn,V1=new V,ku=new V,He=class extends fs{constructor(e=new yi,t=new mo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){Lu.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(cm.fromBufferAttribute(a[c],t),o?Lu.addScaledVector(cm,f):Lu.addScaledVector(cm.sub(i),f))}i.add(Lu)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tu.copy(i.boundingSphere),Tu.applyMatrix4(s),co.copy(e.ray).recast(e.near),!(Tu.containsPoint(co.origin)===!1&&(co.intersectSphere(Tu,F1)===null||co.origin.distanceToSquared(F1)>(e.far-e.near)**2))&&(U1.copy(s).invert(),co.copy(e.ray).applyMatrix4(U1),!(i.boundingBox!==null&&co.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,co)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],S=Math.max(m.start,d.start),I=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=S,C=I;_<C;_+=3){let R=o.getX(_),x=o.getX(_+1),E=o.getX(_+2);r=Du(this,g,e,i,c,u,f,R,x,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let S=o.getX(m),I=o.getX(m+1),_=o.getX(m+2);r=Du(this,a,e,i,c,u,f,S,I,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],S=Math.max(m.start,d.start),I=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=S,C=I;_<C;_+=3){let R=_,x=_+1,E=_+2;r=Du(this,g,e,i,c,u,f,R,x,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let S=m,I=m+1,_=m+2;r=Du(this,a,e,i,c,u,f,S,I,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Ob(n,e,t,i,r,s,a,o){let l;if(e.side===Li?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ea,o),l===null)return null;ku.copy(o),ku.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ku);return c<t.near||c>t.far?null:{distance:c,point:ku.clone(),object:n}}function Du(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,Au),n.getVertexAttribute("position",l,Eu),n.getVertexAttribute("position",c,Ru);let u=Ob(n,e,t,i,Au,Eu,Ru,V1);if(u){let f=new V;Uc.getBarycoord(V1,Au,Eu,Ru,f),r&&(n.getVertexAttribute("uv",o,Cu),n.getVertexAttribute("uv",l,Iu),n.getVertexAttribute("uv",c,Pu),u.uv=new At().addScaledVector(Cu,f.x).addScaledVector(Iu,f.y).addScaledVector(Pu,f.z)),s&&(n.getVertexAttribute("uv1",o,Cu),n.getVertexAttribute("uv1",l,Iu),n.getVertexAttribute("uv1",c,Pu),u.uv1=new At().addScaledVector(Cu,f.x).addScaledVector(Iu,f.y).addScaledVector(Pu,f.z)),a&&(n.getVertexAttribute("normal",o,O1),n.getVertexAttribute("normal",l,z1),n.getVertexAttribute("normal",c,B1),u.normal=new V().addScaledVector(O1,f.x).addScaledVector(z1,f.y).addScaledVector(B1,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new V,materialIndex:0};Uc.getNormal(Au,Eu,Ru,h.normal),u.face=h,u.barycoord=f}return u}var Il=class extends li{constructor(e=null,t=1,i=1,r,s,a,o,l,c=vn,u=vn,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ho=new Cl,zb=new At(.5,.5),Nu=new V,go=class{constructor(e=new Hr,t=new Hr,i=new Hr,r=new Hr,s=new Hr,a=new Hr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mr,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],p=s[8],v=s[9],m=s[10],g=s[11],S=s[12],I=s[13],_=s[14],C=s[15];if(r[0].setComponents(c-a,d-u,g-p,C-S).normalize(),r[1].setComponents(c+a,d+u,g+p,C+S).normalize(),r[2].setComponents(c+o,d+f,g+v,C+I).normalize(),r[3].setComponents(c-o,d-f,g-v,C-I).normalize(),i)r[4].setComponents(l,h,m,_).normalize(),r[5].setComponents(c-l,d-h,g-m,C-_).normalize();else if(r[4].setComponents(c-l,d-h,g-m,C-_).normalize(),t===mr)r[5].setComponents(c+l,d+h,g+m,C+_).normalize();else if(t===Lc)r[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ho.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ho.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ho)}intersectsSprite(e){ho.center.set(0,0,0);let t=zb.distanceTo(e.center);return ho.radius=.7071067811865476+t,ho.applyMatrix4(e.matrixWorld),this.intersectsSphere(ho)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Nu.x=r.normal.x>0?e.max.x:e.min.x,Nu.y=r.normal.y>0?e.max.y:e.min.y,Nu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Nu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},H1=new Et,ef=class n{constructor(){this.coordinateSystem=mr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];H1.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new go),i[r].setFromProjectionMatrix(H1,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new go),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Bc=class extends li{constructor(e=[],t=Ws,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sa=class extends li{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gs=class extends li{constructor(e,t,i=Gr,r,s,a,o=vn,l=vn,c,u=cs,f=1){if(u!==cs&&u!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new El(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vc=class extends Gs{constructor(e,t=Gr,i=Ws,r,s,a=vn,o=vn,l,c=cs){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hc=class extends li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pl=class n extends yi{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Pi(c,3)),this.setAttribute("normal",new Pi(u,3)),this.setAttribute("uv",new Pi(f,2));function p(v,m,g,S,I,_,C,R,x,E,F){let k=_/x,O=C/E,Y=_/2,P=C/2,z=R/2,G=x+1,$=E+1,Z=0,re=0,X=new V;for(let oe=0;oe<$;oe++){let _e=oe*O-P;for(let Ie=0;Ie<G;Ie++){let ht=Ie*k-Y;X[v]=ht*S,X[m]=_e*I,X[g]=z,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[g]=R>0?1:-1,u.push(X.x,X.y,X.z),f.push(Ie/x),f.push(1-oe/E),Z+=1}}for(let oe=0;oe<E;oe++)for(let _e=0;_e<x;_e++){let Ie=h+_e+G*oe,ht=h+_e+G*(oe+1),ne=h+(_e+1)+G*(oe+1),be=h+(_e+1)+G*oe;l.push(Ie,ht,be),l.push(ht,ne,be),re+=6}o.addGroup(d,re,F),d+=re,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gc=class n extends yi{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],d=[],p=0,v=[],m=i/2,g=0;S(),a===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(u),this.setAttribute("position",new Pi(f,3)),this.setAttribute("normal",new Pi(h,3)),this.setAttribute("uv",new Pi(d,2));function S(){let _=new V,C=new V,R=0,x=(t-e)/i;for(let E=0;E<=s;E++){let F=[],k=E/s,O=k*(t-e)+e;for(let Y=0;Y<=r;Y++){let P=Y/r,z=P*l+o,G=Math.sin(z),$=Math.cos(z);C.x=O*G,C.y=-k*i+m,C.z=O*$,f.push(C.x,C.y,C.z),_.set(G,x,$).normalize(),h.push(_.x,_.y,_.z),d.push(P,1-k),F.push(p++)}v.push(F)}for(let E=0;E<r;E++)for(let F=0;F<s;F++){let k=v[F][E],O=v[F+1][E],Y=v[F+1][E+1],P=v[F][E+1];(e>0||F!==0)&&(u.push(k,O,P),R+=3),(t>0||F!==s-1)&&(u.push(O,Y,P),R+=3)}c.addGroup(g,R,0),g+=R}function I(_){let C=p,R=new At,x=new V,E=0,F=_===!0?e:t,k=_===!0?1:-1;for(let Y=1;Y<=r;Y++)f.push(0,m*k,0),h.push(0,k,0),d.push(.5,.5),p++;let O=p;for(let Y=0;Y<=r;Y++){let z=Y/r*l+o,G=Math.cos(z),$=Math.sin(z);x.x=F*$,x.y=m*k,x.z=F*G,f.push(x.x,x.y,x.z),h.push(0,k,0),R.x=G*.5+.5,R.y=$*.5*k+.5,d.push(R.x,R.y),p++}for(let Y=0;Y<r;Y++){let P=C+Y,z=O+Y;_===!0?u.push(z,z+1,P):u.push(z+1,z,P),E+=3}c.addGroup(g,E,_===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Wc=class n extends yi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let S=g*h-a;for(let I=0;I<c;I++){let _=I*f-s;p.push(_,-S,0),v.push(0,0,1),m.push(I/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let I=S+c*g,_=S+c*(g+1),C=S+1+c*(g+1),R=S+1+c*g;d.push(I,_,R),d.push(_,C,R)}this.setIndex(d),this.setAttribute("position",new Pi(p,3)),this.setAttribute("normal",new Pi(v,3)),this.setAttribute("uv",new Pi(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function _o(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(G1(r))r.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(G1(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function bi(n){let e={};for(let t=0;t<n.length;t++){let i=_o(n[t]);for(let r in i)e[r]=i[r]}return e}function G1(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Bb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var Dx={clone:_o,merge:bi},Vb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ds=class extends po{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vb,this.fragmentShader=Hb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=Bb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(r.value);break;case"v2":this.uniforms[i].value=new At().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new hn().fromArray(r.value);break;case"m3":this.uniforms[i].value=new dt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ps=class extends ds{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var tf=class extends po{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_x,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nf=class extends po{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _l(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Uu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ma=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rf=class extends Ma{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:um,endingEnd:um}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case fm:s=e,o=2*t-i;break;case dm:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fm:a=e,l=2*i-t;break;case dm:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),v=p*p,m=v*p,g=-h*m+2*h*v-h*p,S=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,I=(-1-d)*m+(1.5+d)*v+.5*p,_=d*m-d*v;for(let C=0;C!==o;++C)s[C]=g*a[u+C]+S*a[c+C]+I*a[l+C]+_*a[f+C];return s}},sf=class extends Ma{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),f=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*f+a[l+h]*u;return s}},af=class extends Ma{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},of=class extends Ma{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-t)/(r-t),v=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*v+a[l+m]*p;return s}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*h+p*2,S=f[g],I=f[g+1],_=e*h+p*2,C=u[_],R=u[_+1],x=Wb(i,t,S,C,r);s[p]=Nx(x,v,I,R,m)}return s}};function Nx(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function Gb(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function Wb(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=Nx(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=Gb(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var $i=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_l(t,this.TimeBufferType),this.values=_l(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_l(e.times,Array),values:_l(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Uu(e.settings)&&(i.settings={inTangents:_l(e.settings.inTangents,Array),outTangents:_l(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new of(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ic:t=this.InterpolantFactoryMethodDiscrete;break;case Ju:t=this.InterpolantFactoryMethodLinear;break;case Bu:t=this.InterpolantFactoryMethodSmooth;break;case hm:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ft("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ic;case this.InterpolantFactoryMethodLinear:return Ju;case this.InterpolantFactoryMethodSmooth:return Bu;case this.InterpolantFactoryMethodBezier:return hm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Uu(this.settings)&&(W1(this.settings.inTangents,e),W1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Uu(this.settings)&&(q1(this.settings.inTangents,e),q1(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){st("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&xb(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Bu,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let v=t[f+p];if(v!==t[h+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Uu(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function W1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function q1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}$i.prototype.ValueTypeName="";$i.prototype.TimeBufferType=Float32Array;$i.prototype.ValueBufferType=Float32Array;$i.prototype.DefaultInterpolation=Ju;var Ta=class extends $i{constructor(e,t,i){super(e,t,i)}};Ta.prototype.ValueTypeName="bool";Ta.prototype.ValueBufferType=Array;Ta.prototype.DefaultInterpolation=Ic;Ta.prototype.InterpolantFactoryMethodLinear=void 0;Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var lf=class extends $i{constructor(e,t,i,r){super(e,t,i,r)}};lf.prototype.ValueTypeName="color";var cf=class extends $i{constructor(e,t,i,r){super(e,t,i,r)}};cf.prototype.ValueTypeName="number";var hf=class extends Ma{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Nt.slerpFlat(s,0,a,c-o,a,c,l);return s}},qc=class extends $i{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new hf(this.times,this.values,this.getValueSize(),e)}};qc.prototype.ValueTypeName="quaternion";qc.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends $i{constructor(e,t,i){super(e,t,i)}};Aa.prototype.ValueTypeName="string";Aa.prototype.ValueBufferType=Array;Aa.prototype.DefaultInterpolation=Ic;Aa.prototype.InterpolantFactoryMethodLinear=void 0;Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends $i{constructor(e,t,i,r){super(e,t,i,r)}};uf.prototype.ValueTypeName="vector";var ff=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ux=new ff,df=class{constructor(e){this.manager=e!==void 0?e:Ux,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};df.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fu=new V,Ou=new Nt,as=new V,Xc=class extends fs{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=mr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fu,Ou,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fu,Ou,as.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Fu,Ou,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fu,Ou,as.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ba=new V,X1=new At,Y1=new At,Ii=class extends Xc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ku*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ku*2*Math.atan(Math.tan(Vp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ba.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ba.x,ba.y).multiplyScalar(-e/ba.z),ba.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ba.x,ba.y).multiplyScalar(-e/ba.z)}getViewSize(e,t){return this.getViewBounds(e,X1,Y1),t.subVectors(Y1,X1)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vp*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pf=class extends Xc{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var bl=-90,wl=1,Ll=class extends fs{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ii(bl,wl,e,t);r.layers=this.layers,this.add(r);let s=new Ii(bl,wl,e,t);s.layers=this.layers,this.add(s);let a=new Ii(bl,wl,e,t);a.layers=this.layers,this.add(a);let o=new Ii(bl,wl,e,t);o.layers=this.layers,this.add(o);let l=new Ii(bl,wl,e,t);l.layers=this.layers,this.add(l);let c=new Ii(bl,wl,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===mr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},mf=class extends Ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xm="\\[\\]\\.:\\/",qb=new RegExp("["+Xm+"]","g"),Ym="[^"+Xm+"]",Xb="[^"+Xm.replace("\\.","")+"]",Yb=/((?:WC+[\/:])*)/.source.replace("WC",Ym),Zb=/(WCOD+)?/.source.replace("WCOD",Xb),Jb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ym),Kb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ym),$b=new RegExp("^"+Yb+Zb+Jb+Kb+"$"),jb=["material","materials","bones","map"],zu=["__proto__","constructor","prototype"],pm=class{constructor(e,t,i){let r=i||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ln=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qb,"")}static parseTrackName(e){let t=$b.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);jb.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(zu.includes(i)||zu.includes(t.objectIndex)||zu.includes(r)||zu.includes(s)){st("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){st("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=pm;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yR=new Float32Array(1);var Z1=new Et,Yc=class{constructor(e,t,i=0,r=1/0){this.ray=new zc(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Z1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Z1),this}intersectObject(e,t=!0,i=[]){return mm(e,this,i,t),i.sort(J1),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)mm(e[r],this,i,t);return i.sort(J1),i}};function J1(n,e){return n.distance-e.distance}function mm(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)mm(s[a],e,t,!0)}}var Qm=class Qm{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Qm.prototype.isMatrix2=!0;var gm=Qm;function Zm(n,e,t,i){let r=Qb(i);switch(t){case Um:return n*e;case Om:return n*e/r.components*r.byteLength;case bf:return n*e/r.components*r.byteLength;case Ca:return n*e*2/r.components*r.byteLength;case wf:return n*e*2/r.components*r.byteLength;case Fm:return n*e*3/r.components*r.byteLength;case Qi:return n*e*4/r.components*r.byteLength;case Sf:return n*e*4/r.components*r.byteLength;case $c:case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qc:case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tf:case Ef:return Math.max(n,16)*Math.max(e,8)/4;case Mf:case Af:return Math.max(n,8)*Math.max(e,8)/2;case Rf:case Cf:case Pf:case Lf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case If:case th:case kf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Df:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Uf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ff:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Of:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case qf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zf:case Jf:case Kf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $f:case jf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case nh:case Qf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qb(n){switch(n){case ji:case Lm:return{byteLength:1,components:1};case Nl:case km:case Wr:return{byteLength:2,components:1};case yf:case _f:return{byteLength:2,components:4};case Gr:case vf:case xr:return{byteLength:4,components:1};case Dm:case Nm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rv(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function tw(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let p=1;p<h.length;p++){let v=h[d],m=h[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,v=h.length;p<v;p++){let m=h[p];n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var nw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iw=`#ifdef USE_ALPHAHASH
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
#endif`,rw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ow=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lw=`#ifdef USE_AOMAP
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
#endif`,cw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hw=`#ifdef USE_BATCHING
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
#endif`,uw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mw=`#ifdef USE_IRIDESCENCE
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
#endif`,gw=`#ifdef USE_BUMPMAP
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
#endif`,xw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_w=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ww=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tw=`#define PI 3.141592653589793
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
} // validated`,Aw=`vec3 transformedNormal = objectNormal;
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
#endif`,Ew=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kw=`#ifdef USE_ENVMAP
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
#endif`,Dw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nw=`#ifdef USE_ENVMAP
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
#endif`,Uw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fw=`#ifdef USE_ENVMAP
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
#endif`,Ow=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hw=`#ifdef USE_GRADIENTMAP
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
}`,Gw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ww=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yw=`#ifdef USE_ANISOTROPY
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
#endif`,Zw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$w=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jw=`PhysicalMaterial material;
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
#endif`,Qw=`uniform sampler2D dfgLUT;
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
}`,eS=`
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
#endif`,tS=`#if defined( RE_IndirectDiffuse )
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
#endif`,nS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uS=`#if defined( USE_POINTS_UV )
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
#endif`,fS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mS=`#if defined( USE_MORPHCOLORS )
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
#endif`,gS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xS=`#ifdef USE_MORPHTARGETS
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
#endif`,vS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_S=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,MS=`#ifdef USE_NORMALMAP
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
#endif`,TS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,AS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ES=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,RS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,IS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,PS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,LS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,NS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,US=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,BS=`float getShadowMask() {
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
}`,VS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,HS=`#ifdef USE_SKINNING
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
#endif`,GS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WS=`#ifdef USE_SKINNING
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
#endif`,qS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,XS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,YS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ZS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,JS=`#ifdef USE_TRANSMISSION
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
#endif`,KS=`#ifdef USE_TRANSMISSION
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
#endif`,$S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nM=`uniform sampler2D t2D;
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
}`,iM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rM=`uniform float backgroundBlurriness;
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
}`,sM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oM=`#include <common>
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
}`,lM=`#if DEPTH_PACKING == 3200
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
}`,cM=`#define DISTANCE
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
}`,hM=`#define DISTANCE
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
}`,uM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dM=`uniform float scale;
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
}`,pM=`uniform vec3 diffuse;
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
}`,mM=`#include <common>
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
}`,gM=`uniform vec3 diffuse;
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
}`,xM=`#define LAMBERT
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
}`,vM=`#define LAMBERT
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
}`,yM=`#define MATCAP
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
}`,_M=`#define MATCAP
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
}`,bM=`#define NORMAL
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
}`,wM=`#define NORMAL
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
}`,SM=`#define PHONG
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
}`,MM=`#define PHONG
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
}`,TM=`#define STANDARD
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
}`,AM=`#define STANDARD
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
}`,EM=`#define TOON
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
}`,RM=`#define TOON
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
}`,CM=`uniform float size;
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
}`,IM=`uniform vec3 diffuse;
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
}`,PM=`#include <common>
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
}`,LM=`uniform vec3 color;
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
}`,kM=`uniform float rotation;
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
}`,DM=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:nw,alphahash_pars_fragment:iw,alphamap_fragment:rw,alphamap_pars_fragment:sw,alphatest_fragment:aw,alphatest_pars_fragment:ow,aomap_fragment:lw,aomap_pars_fragment:cw,batching_pars_vertex:hw,batching_vertex:uw,begin_vertex:fw,beginnormal_vertex:dw,bsdfs:pw,iridescence_fragment:mw,bumpmap_pars_fragment:gw,clipping_planes_fragment:xw,clipping_planes_pars_fragment:vw,clipping_planes_pars_vertex:yw,clipping_planes_vertex:_w,color_fragment:bw,color_pars_fragment:ww,color_pars_vertex:Sw,color_vertex:Mw,common:Tw,defaultnormal_vertex:Aw,displacementmap_pars_vertex:Ew,displacementmap_vertex:Rw,emissivemap_fragment:Cw,emissivemap_pars_fragment:Iw,colorspace_fragment:Pw,colorspace_pars_fragment:Lw,envmap_fragment:kw,envmap_common_pars_fragment:Dw,envmap_pars_fragment:Nw,envmap_pars_vertex:Uw,envmap_physical_pars_fragment:Yw,envmap_vertex:Fw,fog_vertex:Ow,fog_pars_vertex:zw,fog_fragment:Bw,fog_pars_fragment:Vw,gradientmap_pars_fragment:Hw,lightmap_pars_fragment:Gw,lights_lambert_fragment:Ww,lights_lambert_pars_fragment:qw,lights_pars_begin:Xw,lights_toon_fragment:Zw,lights_toon_pars_fragment:Jw,lights_phong_fragment:Kw,lights_phong_pars_fragment:$w,lights_physical_fragment:jw,lights_physical_pars_fragment:Qw,lights_fragment_begin:eS,lights_fragment_maps:tS,lights_fragment_end:nS,lightprobes_pars_fragment:iS,logdepthbuf_fragment:rS,logdepthbuf_pars_fragment:sS,logdepthbuf_pars_vertex:aS,logdepthbuf_vertex:oS,map_fragment:lS,map_pars_fragment:cS,map_particle_fragment:hS,map_particle_pars_fragment:uS,metalnessmap_fragment:fS,metalnessmap_pars_fragment:dS,morphinstance_vertex:pS,morphcolor_vertex:mS,morphnormal_vertex:gS,morphtarget_pars_vertex:xS,morphtarget_vertex:vS,normal_fragment_begin:yS,normal_fragment_maps:_S,normal_pars_fragment:bS,normal_pars_vertex:wS,normal_vertex:SS,normalmap_pars_fragment:MS,clearcoat_normal_fragment_begin:TS,clearcoat_normal_fragment_maps:AS,clearcoat_pars_fragment:ES,iridescence_pars_fragment:RS,opaque_fragment:CS,packing:IS,premultiplied_alpha_fragment:PS,project_vertex:LS,dithering_fragment:kS,dithering_pars_fragment:DS,roughnessmap_fragment:NS,roughnessmap_pars_fragment:US,shadowmap_pars_fragment:FS,shadowmap_pars_vertex:OS,shadowmap_vertex:zS,shadowmask_pars_fragment:BS,skinbase_vertex:VS,skinning_pars_vertex:HS,skinning_vertex:GS,skinnormal_vertex:WS,specularmap_fragment:qS,specularmap_pars_fragment:XS,tonemapping_fragment:YS,tonemapping_pars_fragment:ZS,transmission_fragment:JS,transmission_pars_fragment:KS,uv_pars_fragment:$S,uv_pars_vertex:jS,uv_vertex:QS,worldpos_vertex:eM,background_vert:tM,background_frag:nM,backgroundCube_vert:iM,backgroundCube_frag:rM,cube_vert:sM,cube_frag:aM,depth_vert:oM,depth_frag:lM,distance_vert:cM,distance_frag:hM,equirect_vert:uM,equirect_frag:fM,linedashed_vert:dM,linedashed_frag:pM,meshbasic_vert:mM,meshbasic_frag:gM,meshlambert_vert:xM,meshlambert_frag:vM,meshmatcap_vert:yM,meshmatcap_frag:_M,meshnormal_vert:bM,meshnormal_frag:wM,meshphong_vert:SM,meshphong_frag:MM,meshphysical_vert:TM,meshphysical_frag:AM,meshtoon_vert:EM,meshtoon_frag:RM,points_vert:CM,points_frag:IM,shadow_vert:PM,shadow_frag:LM,sprite_vert:kM,sprite_frag:DM},ah=class extends Ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Bc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pl(5,5,5),s=new ds({name:"CubemapFromEquirect",uniforms:_o(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Li,blending:xo});s.uniforms.tEquirect.value=t;let a=new He(r,s),o=t.minFilter;return t.minFilter===xs&&(t.minFilter=oi),new Ll(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},id=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ll(1,10,null),this._boxMesh=new He(new Pl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ws||e.mapping===Ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ox(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ox(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rd(n,e,t){return new ah(n,{minFilter:xs,generateMipmaps:e,type:Wr,colorSpace:fo,depthBuffer:t})}function Fl(n,e,t){return new ds({name:n,uniforms:e,vertexShader:Rt.cube_vert,fragmentShader:t,side:Li,blending:xo,depthTest:!1,depthWrite:!1})}function Fx(n){return Fl(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ox(n){return Fl(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var NM=256,zx=256,UM=512,n0=class{constructor(e){this._cubeMapGenerator=new id(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(ed(6/s),16),NM),o=Math.min(2*a,zx),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=rd(a,!1,!1),i.texture.minFilter=oi);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=FM());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Ws||e.mapping===Ra?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(ed(r),zx),UM);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rd(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function FM(){return Fl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Fe={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},_s={basic:{uniforms:bi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:bi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:bi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:bi([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:bi([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:bi([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:bi([Fe.points,Fe.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:bi([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:bi([Fe.common,Fe.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:bi([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:bi([Fe.sprite,Fe.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:bi([Fe.common,Fe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:bi([Fe.lights,Fe.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};_s.physical={uniforms:bi([_s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var td={r:0,b:0,g:0},OM=new Et,sv=new dt;sv.set(-1,0,0,0,1,0,0,0,1);function zM(n,e,t,i,r,s){let a=new Xt(0),o=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function v(C){let R=C.isScene===!0?C.background:null;if(R&&R.isTexture){let x=R.mapping;(x===Ws||x===Ra||x===Jc||x===Kc)&&C.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=m(C):R=e.get(R)}return R}function m(C){let R=C.background,x=d.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(C,x));let E=C.backgroundBlurriness;if(x.texture!==R||x.version!==R.pmremVersion||x.blurriness!==E){let F=R.image;if(!(F&&(R.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;p===null&&(p=new n0(n)),x.renderTarget=p.fromTexture(R,E,x.renderTarget),x.texture!==R&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),R.addEventListener("dispose",x.onTextureDispose),x.texture=R),x.version=R.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function g(C){let R=!1,x=v(C);x===null?I(a,o):x&&x.isColor&&(I(x,1),R=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(C,R){let x=v(R);x&&x.isCubeTexture?(c===void 0&&(c=new He(new Pl(1,1,1),new ds({name:"BackgroundCubeMaterial",uniforms:_o(_s.backgroundCube.uniforms),vertexShader:_s.backgroundCube.vertexShader,fragmentShader:_s.backgroundCube.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,F,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(OM.makeRotationFromEuler(R.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sv),c.material.toneMapped=Dt.getTransfer(x.colorSpace)!==jt,(u!==x||f!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new He(new Wc(2,2),new ds({name:"BackgroundMaterial",uniforms:_o(_s.background.uniforms),vertexShader:_s.background.vertexShader,fragmentShader:_s.background.fragmentShader,side:Ea,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Dt.getTransfer(x.colorSpace)!==jt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function I(C,R){C.getRGB(td,qm(n)),t.buffers.color.setClear(td.r,td.g,td.b,R,s)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(C,R=1){a.set(C),o=R,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,I(a,o)},render:g,addToRenderList:S,dispose:_}}function BM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,a=!1;function o(O,Y,P,z,G){let $=!1,Z=f(O,z,P,Y);s!==Z&&(s=Z,c(s.object)),$=d(O,z,P,G),$&&p(O,z,P,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,_(O,Y,P,z),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function u(O){return n.deleteVertexArray(O)}function f(O,Y,P,z){let G=z.wireframe===!0,$=i[Y.id];$===void 0&&($={},i[Y.id]=$);let Z=O.isInstancedMesh===!0?O.id:0,re=$[Z];re===void 0&&(re={},$[Z]=re);let X=re[P.id];X===void 0&&(X={},re[P.id]=X);let oe=X[G];return oe===void 0&&(oe=h(l()),X[G]=oe),oe}function h(O){let Y=[],P=[],z=[];for(let G=0;G<t;G++)Y[G]=0,P[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:P,attributeDivisors:z,object:O,attributes:{},index:null}}function d(O,Y,P,z){let G=s.attributes,$=Y.attributes,Z=0,re=P.getAttributes();for(let X in re)if(re[X].location>=0){let _e=G[X],Ie=$[X];if(Ie===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(Ie=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(Ie=O.instanceColor)),_e===void 0||_e.attribute!==Ie||Ie&&_e.data!==Ie.data)return!0;Z++}return s.attributesNum!==Z||s.index!==z}function p(O,Y,P,z){let G={},$=Y.attributes,Z=0,re=P.getAttributes();for(let X in re)if(re[X].location>=0){let _e=$[X];_e===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(_e=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(_e=O.instanceColor));let Ie={};Ie.attribute=_e,_e&&_e.data&&(Ie.data=_e.data),G[X]=Ie,Z++}s.attributes=G,s.attributesNum=Z,s.index=z}function v(){let O=s.newAttributes;for(let Y=0,P=O.length;Y<P;Y++)O[Y]=0}function m(O){g(O,0)}function g(O,Y){let P=s.newAttributes,z=s.enabledAttributes,G=s.attributeDivisors;P[O]=1,z[O]===0&&(n.enableVertexAttribArray(O),z[O]=1),G[O]!==Y&&(n.vertexAttribDivisor(O,Y),G[O]=Y)}function S(){let O=s.newAttributes,Y=s.enabledAttributes;for(let P=0,z=Y.length;P<z;P++)Y[P]!==O[P]&&(n.disableVertexAttribArray(P),Y[P]=0)}function I(O,Y,P,z,G,$,Z){Z===!0?n.vertexAttribIPointer(O,Y,P,G,$):n.vertexAttribPointer(O,Y,P,z,G,$)}function _(O,Y,P,z){v();let G=z.attributes,$=P.getAttributes(),Z=Y.defaultAttributeValues;for(let re in $){let X=$[re];if(X.location>=0){let oe=G[re];if(oe===void 0&&(re==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),re==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor)),oe!==void 0){let _e=oe.normalized,Ie=oe.itemSize,ht=e.get(oe);if(ht===void 0)continue;let ne=ht.buffer,be=ht.type,Be=ht.bytesPerElement,ke=be===n.INT||be===n.UNSIGNED_INT||oe.gpuType===vf;if(oe.isInterleavedBufferAttribute){let xe=oe.data,rt=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,wn=oe.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let it=0;it<X.locationSize;it++)g(X.location+it,xe.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let it=0;it<X.locationSize;it++)m(X.location+it);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let it=0;it<X.locationSize;it++)I(X.location+it,Ie/X.locationSize,be,_e,rt*Be,(wn+Ie/X.locationSize*it)*Be,ke)}else{if(oe.isInstancedBufferAttribute){for(let xe=0;xe<X.locationSize;xe++)g(X.location+xe,oe.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let xe=0;xe<X.locationSize;xe++)m(X.location+xe);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let xe=0;xe<X.locationSize;xe++)I(X.location+xe,Ie/X.locationSize,be,_e,Ie*Be,Ie/X.locationSize*xe*Be,ke)}}else if(Z!==void 0){let _e=Z[re];if(_e!==void 0)switch(_e.length){case 2:n.vertexAttrib2fv(X.location,_e);break;case 3:n.vertexAttrib3fv(X.location,_e);break;case 4:n.vertexAttrib4fv(X.location,_e);break;default:n.vertexAttrib1fv(X.location,_e)}}}}S()}function C(){F();for(let O in i){let Y=i[O];for(let P in Y){let z=Y[P];for(let G in z){let $=z[G];for(let Z in $)u($[Z].object),delete $[Z];delete z[G]}}delete i[O]}}function R(O){if(i[O.id]===void 0)return;let Y=i[O.id];for(let P in Y){let z=Y[P];for(let G in z){let $=z[G];for(let Z in $)u($[Z].object),delete $[Z];delete z[G]}}delete i[O.id]}function x(O){for(let Y in i){let P=i[Y];for(let z in P){let G=P[z];if(G[O.id]===void 0)continue;let $=G[O.id];for(let Z in $)u($[Z].object),delete $[Z];delete G[O.id]}}}function E(O){for(let Y in i){let P=i[Y],z=O.isInstancedMesh===!0?O.id:0,G=P[z];if(G!==void 0){for(let $ in G){let Z=G[$];for(let re in Z)u(Z[re].object),delete Z[re];delete G[$]}delete P[z],Object.keys(P).length===0&&delete i[Y]}}}function F(){k(),a=!0,s!==r&&(s=r,c(s.object))}function k(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:F,resetDefaultState:k,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function VM(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function HM(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Qi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===Wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ji&&x!==xr&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ft("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:_,maxSamples:C,samples:R}}function GM(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Hr,o=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let S=s?0:i,I=S*4,_=g.clippingState||null;l.value=_,_=u(p,h,I,d);for(let C=0;C!==I;++C)_[C]=t[C];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let I=0,_=d;I!==v;++I,_+=4)a.copy(f[I]).applyMatrix4(S,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Bx=256,WM=3,qM=20,av=256,ov=16,XM=3,YM=new V,ZM=new Xt,sd=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new id(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=YM}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(ZM));let m=new Ll(i,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bx,ed(e))}_fromTexture(e,t){e.mapping===Ws||e.mapping===Ra?this._setSize(e.image.length===0?Bx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=rd(e,!1,!1),i=Math.log2(e)-WM;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=JM(),this._integrationMaterial=KM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ov);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-XM)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(av*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$M());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function JM(){return Fl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${av}u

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
	`)}function KM(){return Fl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ov}},`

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
	`)}function $M(){return Fl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qM}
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
	`)}function jM(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Jc||d===Kc)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new ah(p.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Jc||d===Kc,v=d===Ws||d===Ra;if(p||v){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new sd(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let S=h.image;return p&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new sd(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===Jc?h.mapping=Ws:d===Kc&&(h.mapping=Ra),h}function l(h){let d=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function QM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ls("WebGLRenderer: "+i+" extension not supported."),r}}}function e3(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let v=s.get(p);v&&(e.remove(v),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function f(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=v!==null?v.count:m.count-1,I=m.count>=65535?Oc:Fc,_=new I(Math.ceil(S/3)*6,1),C=_.array;if(v!==null){let x=v.array;g=v.version;for(let E=0,F=0;E<S;E+=3){let k=x[E+0],O=x[E+1],Y=x[E+2];C[F++]=k,C[F++]=O,C[F++]=O,C[F++]=Y,C[F++]=Y,C[F++]=k}}else{g=m.version;for(let x=0,E=0;x<S;x+=3){let F=x+0,k=x+1,O=x+2;C[E++]=F,C[E++]=k,C[E++]=k,C[E++]=O,C[E++]=O,C[E++]=F}}_.version=g;let R=s.get(p);R&&e.remove(R),s.set(p,_)}function h(p){let v=s.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in r){let v=r[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function t3(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*a),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,f*a,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m];t.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function n3(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function i3(n,e,t){let i=new WeakMap,r=new hn;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let F=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],I=0;d===!0&&(I=1),p===!0&&(I=2),v===!0&&(I=3);let _=o.attributes.position.count*I,C=1;_>e.maxTextureSize&&(C=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let R=new Float32Array(_*C*4*f),x=new Dc(R,_,C,f);x.type=xr,x.needsUpdate=!0;let E=I*4;for(let k=0;k<f;k++){let O=m[k],Y=g[k],P=S[k],z=_*C*4*k;for(let G=0;G<O.count;G++){let $=G*E;d===!0&&(r.fromBufferAttribute(O,G),R[z+$+0]=r.x,R[z+$+1]=r.y,R[z+$+2]=r.z,R[z+$+3]=0),p===!0&&(r.fromBufferAttribute(Y,G),R[z+$+4]=r.x,R[z+$+5]=r.y,R[z+$+6]=r.z,R[z+$+7]=0),v===!0&&(r.fromBufferAttribute(P,G),R[z+$+8]=r.x,R[z+$+9]=r.y,R[z+$+10]=r.z,R[z+$+11]=P.itemSize===4?r.w:1)}}h={count:f,texture:x,size:new At(_,C)},i.set(o,h),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function r3(n,e,t,i,r){let s=new WeakMap;function a(c){let u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var s3={[Sm]:"LINEAR_TONE_MAPPING",[Mm]:"REINHARD_TONE_MAPPING",[Tm]:"CINEON_TONE_MAPPING",[Am]:"ACES_FILMIC_TONE_MAPPING",[Rm]:"AGX_TONE_MAPPING",[Cm]:"NEUTRAL_TONE_MAPPING",[Em]:"CUSTOM_TONE_MAPPING"};function a3(n,e,t,i,r,s){let a=new Ki(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new yi;u.setAttribute("position",new Pi([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pi([0,2,0,0,2,0],2));let f=new ps({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new He(u,f),d=new pf(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,S=null,I=[],_=!1,C=performance.now();this.setSize=function(R,x){a.setSize(R,x),o!==null&&o.setSize(R,x),l!==null&&l.setSize(R,x);for(let E=0;E<I.length;E++){let F=I[E];F.setSize&&F.setSize(R,x)}},this.setEffects=function(R){I=R,_=I.length>0&&I[0].isRenderPass===!0;let x=a.width,E=a.height;I.length>0&&o===null&&(o=new Ki(x,E,{type:Wr,depthBuffer:!1,stencilBuffer:!1}),l=new Ki(x,E,{type:Wr,depthBuffer:!1,stencilBuffer:!1}));let F=r===!0&&I.some(k=>k.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new Gs(x,E),s===!0&&(c.format=vs,c.type=yo)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let k=0;k<I.length;k++){let O=I[k];O.setSize&&O.setSize(x,E),F&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(R,x){if(m||R.toneMapping===gs&&I.length===0)return!1;if(S=x,x!==null){let E=x.width,F=x.height;(a.width!==E||a.height!==F)&&this.setSize(E,F)}return _===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=gs,!0},this.hasRenderPass=function(){return _},this.end=function(R){R.toneMapping=g,m=!0;let x=performance.now(),E=(x-C)/1e3;C=x;let F=a,k=o;for(let O=0;O<I.length;O++){let Y=I[O];Y.enabled!==!1&&(Y.render(R,k,F,E),Y.needsSwap!==!1&&(F=k,k=k===o?l:o))}if(p!==R.outputColorSpace||v!==R.toneMapping){p=R.outputColorSpace,v=R.toneMapping,f.defines={},Dt.getTransfer(p)===jt&&(f.defines.SRGB_TRANSFER="");let O=s3[v];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=F.texture,R.setRenderTarget(S),R.render(h,d),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var lv=new li,cv=new Gs(1,1),hv=new Vc(1),uv=new Dc,fv=new Qu,dv=new Bc,Vx=[],Hx=[],Gx=new Float32Array(16),Wx=new Float32Array(9),qx=new Float32Array(4);function Ol(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Vx[r];if(s===void 0&&(s=new Float32Array(r),Vx[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function qn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function od(n,e){let t=Hx[e];t===void 0&&(t=new Int32Array(e),Hx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function o3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function l3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qn(t,e))return;n.uniform2fv(this.addr,e),Xn(t,e)}}function c3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qn(t,e))return;n.uniform3fv(this.addr,e),Xn(t,e)}}function h3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qn(t,e))return;n.uniform4fv(this.addr,e),Xn(t,e)}}function u3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xn(t,e)}else{if(qn(t,i))return;qx.set(i),n.uniformMatrix2fv(this.addr,!1,qx),Xn(t,i)}}function f3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xn(t,e)}else{if(qn(t,i))return;Wx.set(i),n.uniformMatrix3fv(this.addr,!1,Wx),Xn(t,i)}}function d3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xn(t,e)}else{if(qn(t,i))return;Gx.set(i),n.uniformMatrix4fv(this.addr,!1,Gx),Xn(t,i)}}function p3(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function m3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qn(t,e))return;n.uniform2iv(this.addr,e),Xn(t,e)}}function g3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qn(t,e))return;n.uniform3iv(this.addr,e),Xn(t,e)}}function x3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qn(t,e))return;n.uniform4iv(this.addr,e),Xn(t,e)}}function v3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function y3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qn(t,e))return;n.uniform2uiv(this.addr,e),Xn(t,e)}}function _3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qn(t,e))return;n.uniform3uiv(this.addr,e),Xn(t,e)}}function b3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qn(t,e))return;n.uniform4uiv(this.addr,e),Xn(t,e)}}function ld(n){return n.version===0&&(n.compareFunction=Hm,n.needsUpdate=!0),n}function w3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=ld(cv):s=lv,t.setTexture2D(e||s,r)}function S3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||fv,r)}function M3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=ld(hv):s=dv,t.setTextureCube(e||s,r)}function T3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||uv,r)}function A3(n){switch(n){case 5126:return o3;case 35664:return l3;case 35665:return c3;case 35666:return h3;case 35674:return u3;case 35675:return f3;case 35676:return d3;case 5124:case 35670:return p3;case 35667:case 35671:return m3;case 35668:case 35672:return g3;case 35669:case 35673:return x3;case 5125:return v3;case 36294:return y3;case 36295:return _3;case 36296:return b3;case 35678:case 36198:case 36298:case 36306:case 35682:return w3;case 35679:case 36299:case 36307:return S3;case 35680:case 36300:case 36308:case 36293:return M3;case 36289:case 36303:case 36311:case 36292:return T3}}function E3(n,e){n.uniform1fv(this.addr,e)}function R3(n,e){let t=Ol(e,this.size,2);n.uniform2fv(this.addr,t)}function C3(n,e){let t=Ol(e,this.size,3);n.uniform3fv(this.addr,t)}function I3(n,e){let t=Ol(e,this.size,4);n.uniform4fv(this.addr,t)}function P3(n,e){let t=Ol(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function L3(n,e){let t=Ol(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function k3(n,e){let t=Ol(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function D3(n,e){n.uniform1iv(this.addr,e)}function N3(n,e){n.uniform2iv(this.addr,e)}function U3(n,e){n.uniform3iv(this.addr,e)}function F3(n,e){n.uniform4iv(this.addr,e)}function O3(n,e){n.uniform1uiv(this.addr,e)}function z3(n,e){n.uniform2uiv(this.addr,e)}function B3(n,e){n.uniform3uiv(this.addr,e)}function V3(n,e){n.uniform4uiv(this.addr,e)}function H3(n,e,t){let i=this.cache,r=e.length,s=od(t,r);qn(i,s)||(n.uniform1iv(this.addr,s),Xn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=ld(cv):a=lv;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function G3(n,e,t){let i=this.cache,r=e.length,s=od(t,r);qn(i,s)||(n.uniform1iv(this.addr,s),Xn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||fv,s[a])}function W3(n,e,t){let i=this.cache,r=e.length,s=od(t,r);qn(i,s)||(n.uniform1iv(this.addr,s),Xn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ld(hv):a=dv;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function q3(n,e,t){let i=this.cache,r=e.length,s=od(t,r);qn(i,s)||(n.uniform1iv(this.addr,s),Xn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||uv,s[a])}function X3(n){switch(n){case 5126:return E3;case 35664:return R3;case 35665:return C3;case 35666:return I3;case 35674:return P3;case 35675:return L3;case 35676:return k3;case 5124:case 35670:return D3;case 35667:case 35671:return N3;case 35668:case 35672:return U3;case 35669:case 35673:return F3;case 5125:return O3;case 36294:return z3;case 36295:return B3;case 36296:return V3;case 35678:case 36198:case 36298:case 36306:case 35682:return H3;case 35679:case 36299:case 36307:return G3;case 35680:case 36300:case 36308:case 36293:return W3;case 36289:case 36303:case 36311:case 36292:return q3}}var i0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=A3(t.type)}},r0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X3(t.type)}},s0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},e0=/(\w+)(\])?(\[|\.)?/g;function Xx(n,e){n.seq.push(e),n.map[e.id]=e}function Y3(n,e,t){let i=n.name,r=i.length;for(e0.lastIndex=0;;){let s=e0.exec(i),a=e0.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Xx(t,c===void 0?new i0(o,n,e):new r0(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new s0(o),Xx(t,f)),t=f}}}var Ul=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Y3(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Yx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Z3=37297,J3=0;function K3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Zx=new dt;function $3(n){Dt._getMatrix(Zx,Dt.workingColorSpace,n);let e=`mat3( ${Zx.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(n)){case Pc:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+K3(n.getShaderSource(e),o)}else return s}function j3(n,e){let t=$3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Q3={[Sm]:"Linear",[Mm]:"Reinhard",[Tm]:"Cineon",[Am]:"ACESFilmic",[Rm]:"AgX",[Cm]:"Neutral",[Em]:"Custom"};function eT(n,e){let t=Q3[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nd=new V;function tT(){Dt.getLuminanceCoefficients(nd);let n=nd.x.toFixed(4),e=nd.y.toFixed(4),t=nd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sh).join(`
`)}function iT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function sh(n){return n!==""}function Kx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $x(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sT=/^[ \t]*#include +<([\w\d./]+)>/gm;function a0(n){return n.replace(sT,aT)}function aT(n,e){let t=Rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return a0(t)}var oT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jx(n){return n.replace(oT,lT)}function lT(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var cT={[Zc]:"SHADOWMAP_TYPE_PCF",[kl]:"SHADOWMAP_TYPE_VSM"};function hT(n){return cT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uT={[Ra]:"ENVMAP_MODE_REFRACTION"};function fT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":uT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dT={[wm]:"ENVMAP_BLENDING_MULTIPLY",[xx]:"ENVMAP_BLENDING_MIX",[vx]:"ENVMAP_BLENDING_ADD"};function pT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dT[n.combine]||"ENVMAP_BLENDING_NONE"}function mT(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=hT(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=fT(t),f=pT(t),h=nT(t),d=iT(s),p=r.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sh).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sh).join(`
`),m.length>0&&(m+=`
`)):(v=[Qx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sh).join(`
`),m=[Qx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gs?"#define TONE_MAPPING":"",t.toneMapping!==gs?Rt.tonemapping_pars_fragment:"",t.toneMapping!==gs?eT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,j3("linearToOutputTexel",t.outputColorSpace),tT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sh).join(`
`)),a=a0(a),a=Kx(a,t),a=$x(a,t),o=a0(o),o=Kx(o,t),o=$x(o,t),a=jx(a),o=jx(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===qs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+v+a,I=g+m+o,_=Yx(r,r.VERTEX_SHADER,S),C=Yx(r,r.FRAGMENT_SHADER,I);r.attachShader(p,_),r.attachShader(p,C),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function R(k){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(p)||"",Y=r.getShaderInfoLog(_)||"",P=r.getShaderInfoLog(C)||"",z=O.trim(),G=Y.trim(),$=P.trim(),Z=!0,re=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,_,C);else{let X=Jx(r,_,"vertex"),oe=Jx(r,C,"fragment");st("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+z+`
`+X+`
`+oe)}else z!==""?ft("WebGLProgram: Program Info Log:",z):(G===""||$==="")&&(re=!1);re&&(k.diagnostics={runnable:Z,programLog:z,vertexShader:{log:G,prefix:v},fragmentShader:{log:$,prefix:m}})}r.deleteShader(_),r.deleteShader(C),x=new Ul(r,p),E=rT(r,p)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(p,Z3)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J3++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=C,this}var gT=0,o0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new l0(e),t.set(e,i)),i}},l0=class{constructor(e){this.id=gT++,this.code=e,this.usedTimes=0}};function xT(n){return n===Ca||n===th||n===nh}function vT(n,e,t,i,r,s){let a=new us,o=new o0,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,F,k,O,Y){let P=k.fog,z=O.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?k.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=e.get(x.envMap||G,$),re=h[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&ft("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let oe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,_e=oe!==void 0?oe.length:0,Ie=0;z.morphAttributes.position!==void 0&&(Ie=1),z.morphAttributes.normal!==void 0&&(Ie=2),z.morphAttributes.color!==void 0&&(Ie=3);let ht,ne,be,Be;if(re){let Ne=_s[re];ht=Ne.vertexShader,ne=Ne.fragmentShader}else{ht=x.vertexShader,ne=x.fragmentShader;let Ne=o.getVertexShaderStage(x),Tt=o.getFragmentShaderStage(x);o.update(x,Ne,Tt),be=Ne.id,Be=Tt.id}let ke=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),rt=O.isInstancedMesh===!0,wn=O.isBatchedMesh===!0,it=!!x.map,Yt=!!x.matcap,tn=!!Z,Ot=tn&&Z.isPMREMTexture===!0,si=!!x.aoMap,Sn=!!x.lightMap,hr=!!x.bumpMap&&x.wireframe===!1,dn=!!x.normalMap,Nr=!!x.displacementMap,ai=!!x.emissiveMap,Xi=!!x.metalnessMap,ur=!!x.roughnessMap,fr=x.anisotropy>0,H=x.clearcoat>0,dr=x.diffuseRoughness>0,pn=x.dispersion>0,mn=x.retroreflectivity>0,Te=x.iridescence>0,Gn=x.sheen>0,ot=x.transmission>0,yt=fr&&!!x.anisotropyMap,L=H&&!!x.clearcoatMap,M=H&&!!x.clearcoatNormalMap,J=H&&!!x.clearcoatRoughnessMap,ue=dr&&!!x.diffuseRoughnessMap,le=Te&&!!x.iridescenceMap,we=Te&&!!x.iridescenceThicknessMap,Ae=Gn&&!!x.sheenColorMap,se=Gn&&!!x.sheenRoughnessMap,ae=!!x.specularMap,Se=!!x.specularColorMap,qe=!!x.specularIntensityMap,U=ot&&!!x.transmissionMap,ie=ot&&!!x.thicknessMap,fe=!!x.gradientMap,ve=!!x.alphaMap,Pe=x.alphaTest>0,De=!!x.alphaHash,lt=!!x.extensions,de=gs;x.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(de=n.toneMapping);let St=Ot?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,je={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:ht,fragmentShader:ne,defines:x.defines,customVertexShaderID:be,customFragmentShaderID:Be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:wn,batchingColor:wn&&O._colorsTexture!==null,instancing:rt,instancingColor:rt&&O.instanceColor!==null,instancingMorph:rt&&O.morphTexture!==null,outputColorSpace:ke===null?n.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:it,matcap:Yt,envMap:tn,envMapMode:tn&&Z.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?St.length-1:null,envMapSize:Ot?St[0].width:null,aoMap:si,lightMap:Sn,bumpMap:hr,normalMap:dn,displacementMap:Nr,emissiveMap:ai,normalMapObjectSpace:dn&&x.normalMapType===bx,normalMapTangentSpace:dn&&x.normalMapType===zm,packedNormalMap:dn&&x.normalMapType===zm&&xT(x.normalMap.format),metalnessMap:Xi,roughnessMap:ur,anisotropy:fr,anisotropyMap:yt,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:J,diffuseRoughness:dr,diffuseRoughnessMap:ue,dispersion:pn,retroreflection:mn,iridescence:Te,iridescenceMap:le,iridescenceThicknessMap:we,sheen:Gn,sheenColorMap:Ae,sheenRoughnessMap:se,specularMap:ae,specularColorMap:Se,specularIntensityMap:qe,transmission:ot,transmissionMap:U,thicknessMap:ie,gradientMap:fe,opaque:x.transparent===!1&&x.blending===Dl&&x.alphaToCoverage===!1,alphaMap:ve,alphaTest:Pe,alphaHash:De,combine:x.combine,mapUv:it&&d(x.map.channel),aoMapUv:si&&d(x.aoMap.channel),lightMapUv:Sn&&d(x.lightMap.channel),bumpMapUv:hr&&d(x.bumpMap.channel),normalMapUv:dn&&d(x.normalMap.channel),displacementMapUv:Nr&&d(x.displacementMap.channel),emissiveMapUv:ai&&d(x.emissiveMap.channel),metalnessMapUv:Xi&&d(x.metalnessMap.channel),roughnessMapUv:ur&&d(x.roughnessMap.channel),anisotropyMapUv:yt&&d(x.anisotropyMap.channel),clearcoatMapUv:L&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:se&&d(x.sheenRoughnessMap.channel),specularMapUv:ae&&d(x.specularMap.channel),specularColorMapUv:Se&&d(x.specularColorMap.channel),specularIntensityMapUv:qe&&d(x.specularIntensityMap.channel),transmissionMapUv:U&&d(x.transmissionMap.channel),thicknessMapUv:ie&&d(x.thicknessMap.channel),alphaMapUv:ve&&d(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(dn||fr),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(it||ve),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&dn===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ie,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:it&&x.map.isVideoTexture===!0&&Dt.getTransfer(x.map.colorSpace)===jt,decodeVideoTextureEmissive:ai&&x.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(x.emissiveMap.colorSpace)===jt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_i,flipSided:x.side===Li,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:lt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&x.extensions.multiDraw===!0||wn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)E.push(F),E.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let E=h[x.type],F;if(E){let k=_s[E];F=Dx.clone(k.uniforms)}else F=x.uniforms;return F}function I(x,E){let F=u.get(E);return F!==void 0?++F.usedTimes:(F=new mT(n,E,x,r),c.push(F),u.set(E,F)),F}function _(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function R(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:S,acquireProgram:I,releaseProgram:_,releaseShaderCache:C,programs:c,dispose:R}}function yT(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function _T(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function tv(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,v,m,g){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},n[e]=S):(S.id=h.id,S.object=h,S.geometry=d,S.material=p,S.materialVariant=a(h),S.groupOrder=v,S.renderOrder=h.renderOrder,S.z=m,S.group=g),e++,S}function l(h,d,p,v,m,g,S){S.reversedDepth===!0&&(m=-m);let I=o(h,d,p,v,m,g);p.transmission>0?i.push(I):p.transparent===!0?r.push(I):t.push(I)}function c(h,d,p,v,m,g){let S=o(h,d,p,v,m,g);p.transmission>0?i.unshift(S):p.transparent===!0?r.unshift(S):t.unshift(S)}function u(h,d){t.length>1&&t.sort(h||_T),i.length>1&&i.sort(d||ev),r.length>1&&r.sort(d||ev)}function f(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function bT(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new tv,n.set(i,[a])):r>=s.length?(a=new tv,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function wT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Xt};break;case"SpotLight":t={position:new V,direction:new V,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":t={color:new Xt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function ST(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var MT=0;function TT(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function AT(n){let e=new wT,t=ST(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new Et,a=new Et;function o(c){let u=0,f=0,h=0,d=0,p=0,v=0,m=0,g=0,S=0,I=0,_=0,C=0,R=0,x=0,E=0,F=0;c.sort(TT);for(let O=0,Y=c.length;O<Y;O++){let P=c[O],z=P.color,G=P.intensity,$=P.distance,Z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ca?Z=P.shadow.map.texture:Z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=z.r*G,f+=z.g*G,h+=z.b*G;else if(P.isSunLight){let re=e.get(P);if(re.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,oe=t.get(P);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=oe,i.sunShadowMap[p]=Z;let _e=X.getViewportCount();for(let Ie=0;Ie<_e;Ie++)i.sunShadowMatrix[v+Ie]=X.getMatrix(Ie),i.sunShadowCascade[v+Ie]=X._cascadeData[Ie];v+=_e,p++}i.sun[d]=re,d++}else if(P.isDirectionalLight){let re=e.get(P);if(re.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,oe=t.get(P);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize=X.mapSize,i.directionalShadow[m]=oe,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=P.shadow.matrix,C++}i.directional[m]=re,m++}else if(P.isSpotLight){let re=e.get(P);re.position.setFromMatrixPosition(P.matrixWorld),re.color.copy(z).multiplyScalar(G),re.distance=$,re.coneCos=Math.cos(P.angle),re.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),re.decay=P.decay,i.spot[S]=re;let X=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,X.updateMatrices(P),P.castShadow&&F++),i.spotLightMatrix[S]=X.matrix,P.castShadow){let oe=t.get(P);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize=X.mapSize,i.spotShadow[S]=oe,i.spotShadowMap[S]=Z,x++}S++}else if(P.isRectAreaLight){let re=e.get(P);re.color.copy(z).multiplyScalar(G),re.halfWidth.set(P.width*.5,0,0),re.halfHeight.set(0,P.height*.5,0),i.rectArea[I]=re,I++}else if(P.isPointLight){let re=e.get(P);if(re.color.copy(P.color).multiplyScalar(P.intensity),re.distance=P.distance,re.decay=P.decay,P.castShadow){let X=P.shadow,oe=t.get(P);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize=X.mapSize,oe.shadowCameraNear=X.camera.near,oe.shadowCameraFar=X.camera.far,i.pointShadow[g]=oe,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=P.shadow.matrix,R++}i.point[g]=re,g++}else if(P.isHemisphereLight){let re=e.get(P);re.skyColor.copy(P.color).multiplyScalar(G),re.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[_]=re,_++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let k=i.hash;(k.sunLength!==d||k.directionalLength!==m||k.pointLength!==g||k.spotLength!==S||k.rectAreaLength!==I||k.hemiLength!==_||k.numSunShadows!==p||k.numDirectionalShadows!==C||k.numPointShadows!==R||k.numSpotShadows!==x||k.numSpotMaps!==E)&&(i.sun.length=d,i.directional.length=m,i.spot.length=S,i.rectArea.length=I,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-F,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=F,k.sunLength=d,k.directionalLength=m,k.pointLength=g,k.spotLength=S,k.rectAreaLength=I,k.hemiLength=_,k.numSunShadows=p,k.numDirectionalShadows=C,k.numPointShadows=R,k.numSpotShadows=x,k.numSpotMaps=E,i.version=MT++)}function l(c,u){let f=0,h=0,d=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let _=c[S];if(_.isSunLight){let C=i.sun[f];C.direction.setFromMatrixPosition(_.matrixWorld),C.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(g),h++}else if(_.isSpotLight){let C=i.spot[p];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let C=i.rectArea[v];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),C.halfWidth.set(_.width*.5,0,0),C.halfHeight.set(0,_.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let C=i.point[d];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(_.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function nv(n){let e=new AT(n),t=[],i=[],r=[];function s(f){u.camera=f,t.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ET(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new nv(n),e.set(r,[o])):s>=a.length?(o=new nv(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var RT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CT=`uniform sampler2D shadow_pass;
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
}`,IT=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],PT=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],iv=new Et,rh=new V,t0=new V;function LT(n,e,t){let i=new go,r=new At,s=new At,a=new hn,o=new tf,l=new nf,c={},u=t.maxTextureSize,f={[Ea]:Li,[Li]:Ea,[_i]:_i},h=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:RT,fragmentShader:CT}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new yi;p.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new He(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zc;let g=this.type;this.render=function(R,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===j1&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zc);let F=n.getRenderTarget(),k=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(xo),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(G=>G.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,G=R.length;z<G;z++){let $=R[z],Z=$.shadow;if(Z===void 0){ft("WebGLShadowMap:",$,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let re=Z.getFrameExtents();r.multiply(re),s.copy(Z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/re.x),r.x=s.x*re.x,Z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/re.y),r.y=s.y*re.y,Z.mapSize.y=s.y));let X=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=X,Z.map===null||P===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===kl){if($.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Ki(r.x,r.y,{format:Ca,type:Wr,minFilter:oi,magFilter:oi,generateMipmaps:!1}),Z.map.texture.name=$.name+".shadowMap",Z.map.depthTexture=new Gs(r.x,r.y,xr),Z.map.depthTexture.name=$.name+".shadowMapDepth",Z.map.depthTexture.format=cs,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=vn,Z.map.depthTexture.magFilter=vn}else $.isPointLight?(Z.map=new ah(r.x),Z.map.depthTexture=new Vc(r.x,Gr)):(Z.map=new Ki(r.x,r.y),Z.map.depthTexture=new Gs(r.x,r.y,Gr)),Z.map.depthTexture.name=$.name+".shadowMap",Z.map.depthTexture.format=cs,this.type===Zc?(Z.map.depthTexture.compareFunction=X?Vm:Bm,Z.map.depthTexture.minFilter=oi,Z.map.depthTexture.magFilter=oi):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=vn,Z.map.depthTexture.magFilter=vn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==r.x||Z.map.height!==r.y)&&Z.map.setSize(r.x,r.y);let oe=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();$.isPointLight!==!0&&Z.updateMatrices($,E);let _e=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:E.layers;for(let Ie=0;Ie<oe;Ie++){let ht=Z.getCamera(Ie);if($.isPointLight){let ne=Z.camera,be=Z.matrix,Be=$.distance||ne.far;Be!==ne.far&&(ne.far=Be,ne.updateProjectionMatrix()),rh.setFromMatrixPosition($.matrixWorld),ne.position.copy(rh),t0.copy(ne.position),t0.add(IT[Ie]),ne.up.copy(PT[Ie]),ne.lookAt(t0),ne.updateMatrixWorld(),be.makeTranslation(-rh.x,-rh.y,-rh.z),iv.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(iv,ne.coordinateSystem,ne.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,Ie),n.clear();else{Ie===0&&(n.setRenderTarget(Z.map),n.clear());let ne=Z.getViewport(Ie);a.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),Y.viewport(a)}i=Z.getFrustum(Ie),_(x,E,ht,$,_e,this.type)}Z.isPointLightShadow!==!0&&this.type===kl&&S(Z,E),Z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(F,k,O)};function S(R,x){let E=e.update(v);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new Ki(r.x,r.y,{format:Ca,type:Wr}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),h.uniforms.shadow_pass.value=R.map.depthTexture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(x,null,E,h,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(x,null,E,d,v,null)}function I(R,x,E,F){let k=null,O=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)k=O;else if(k=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let Y=k.uuid,P=x.uuid,z=c[Y];z===void 0&&(z={},c[Y]=z);let G=z[P];G===void 0&&(G=k.clone(),z[P]=G,x.addEventListener("dispose",C)),k=G}if(k.visible=x.visible,k.wireframe=x.wireframe,F===kl?k.side=x.shadowSide!==null?x.shadowSide:x.side:k.side=x.shadowSide!==null?x.shadowSide:f[x.side],k.alphaMap=x.alphaMap,k.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,k.map=x.map,k.clipShadows=x.clipShadows,k.clippingPlanes=x.clippingPlanes,k.clipIntersection=x.clipIntersection,k.displacementMap=x.displacementMap,k.displacementScale=x.displacementScale,k.displacementBias=x.displacementBias,k.wireframeLinewidth=x.wireframeLinewidth,k.linewidth=x.linewidth,E.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let Y=n.properties.get(k);Y.light=E}return k}function _(R,x,E,F,k,O){if(R.visible===!1)return;if(R.layers.test(k)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&O===kl)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);let z=e.update(R),G=R.material;if(Array.isArray(G)){let $=z.groups;for(let Z=0,re=$.length;Z<re;Z++){let X=$[Z],oe=G[X.materialIndex];if(oe&&oe.visible){let _e=I(R,oe,F,O);R.onBeforeShadow(n,R,x,E,z,_e,X),n.renderBufferDirect(E,null,z,_e,R,X),R.onAfterShadow(n,R,x,E,z,_e,X)}}}else if(G.visible){let $=I(R,G,F,O);R.onBeforeShadow(n,R,x,E,z,$,null),n.renderBufferDirect(E,null,z,$,R,null),R.onAfterShadow(n,R,x,E,z,$,null)}}let P=R.children;for(let z=0,G=P.length;z<G;z++)_(P[z],x,E,F,k,O)}function C(R){R.target.removeEventListener("dispose",C);for(let E in c){let F=c[E],k=R.target.uuid;k in F&&(F[k].dispose(),delete F[k])}}}function kT(n,e){function t(){let U=!1,ie=new hn,fe=null,ve=new hn(0,0,0,0);return{setMask:function(Pe){fe!==Pe&&!U&&(n.colorMask(Pe,Pe,Pe,Pe),fe=Pe)},setLocked:function(Pe){U=Pe},setClear:function(Pe,De,lt,de,St){St===!0&&(Pe*=de,De*=de,lt*=de),ie.set(Pe,De,lt,de),ve.equals(ie)===!1&&(n.clearColor(Pe,De,lt,de),ve.copy(ie))},reset:function(){U=!1,fe=null,ve.set(-1,0,0,0)}}}function i(){let U=!1,ie=!1,fe=null,ve=null,Pe=null;return{setReversed:function(De){if(ie!==De){let lt=e.get("EXT_clip_control");De?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),ie=De;let de=Pe;Pe=null,this.setClear(de)}},getReversed:function(){return ie},setTest:function(De){De?xe(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(De){fe!==De&&!U&&(n.depthMask(De),fe=De)},setFunc:function(De){if(ie&&(De=Lx[De]),ve!==De){switch(De){case Hu:n.depthFunc(n.NEVER);break;case Ml:n.depthFunc(n.ALWAYS);break;case Gu:n.depthFunc(n.LESS);break;case Tl:n.depthFunc(n.LEQUAL);break;case Wu:n.depthFunc(n.EQUAL);break;case qu:n.depthFunc(n.GEQUAL);break;case Xu:n.depthFunc(n.GREATER);break;case Yu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=De}},setLocked:function(De){U=De},setClear:function(De){Pe!==De&&(Pe=De,ie&&(De=1-De),n.clearDepth(De))},reset:function(){U=!1,fe=null,ve=null,Pe=null,ie=!1}}}function r(){let U=!1,ie=null,fe=null,ve=null,Pe=null,De=null,lt=null,de=null,St=null;return{setTest:function(je){U||(je?xe(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(je){ie!==je&&!U&&(n.stencilMask(je),ie=je)},setFunc:function(je,Ne,Tt){(fe!==je||ve!==Ne||Pe!==Tt)&&(n.stencilFunc(je,Ne,Tt),fe=je,ve=Ne,Pe=Tt)},setOp:function(je,Ne,Tt){(De!==je||lt!==Ne||de!==Tt)&&(n.stencilOp(je,Ne,Tt),De=je,lt=Ne,de=Tt)},setLocked:function(je){U=je},setClear:function(je){St!==je&&(n.clearStencil(je),St=je)},reset:function(){U=!1,ie=null,fe=null,ve=null,Pe=null,De=null,lt=null,de=null,St=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],v=null,m=!1,g=null,S=null,I=null,_=null,C=null,R=null,x=null,E=new Xt(0,0,0),F=0,k=!1,O=null,Y=null,P=null,z=null,G=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,re=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(X)[1]),Z=re>=1):X.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Z=re>=2);let oe=null,_e={},Ie=n.getParameter(n.SCISSOR_BOX),ht=n.getParameter(n.VIEWPORT),ne=new hn().fromArray(Ie),be=new hn().fromArray(ht);function Be(U,ie,fe,ve){let Pe=new Uint8Array(4),De=n.createTexture();n.bindTexture(U,De),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<fe;lt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(ie+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return De}let ke={};ke[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(n.DEPTH_TEST),a.setFunc(Tl),dn(!1),Nr(xm),xe(n.CULL_FACE),Sn(xo);function xe(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function rt(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function wn(U,ie){return U===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ie&&h[n.READ_FRAMEBUFFER]===ie?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ie),h[n.DRAW_FRAMEBUFFER]=ie,h[n.READ_FRAMEBUFFER]=ie,!0):h[U]===ie?!1:(n.bindFramebuffer(U,ie),h[U]=ie,!0)}function it(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),h[U]||null}function Yt(U,ie){let fe=p,ve=!1;if(U){fe=d.get(ie),fe===void 0&&(fe=[],d.set(ie,fe));let Pe=U.textures;if(fe.length!==Pe.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let De=0,lt=Pe.length;De<lt;De++)fe[De]=n.COLOR_ATTACHMENT0+De;fe.length=Pe.length,ve=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,ve=!0);ve&&n.drawBuffers(fe)}function tn(U){return v!==U?(n.useProgram(U),v=U,!0):!1}let Ot={[vo]:n.FUNC_ADD,[ex]:n.FUNC_SUBTRACT,[tx]:n.FUNC_REVERSE_SUBTRACT};Ot[nx]=n.MIN,Ot[ix]=n.MAX;let si={[rx]:n.ZERO,[sx]:n.ONE,[ax]:n.SRC_COLOR,[_m]:n.SRC_ALPHA,[fx]:n.SRC_ALPHA_SATURATE,[hx]:n.DST_COLOR,[lx]:n.DST_ALPHA,[ox]:n.ONE_MINUS_SRC_COLOR,[bm]:n.ONE_MINUS_SRC_ALPHA,[ux]:n.ONE_MINUS_DST_COLOR,[cx]:n.ONE_MINUS_DST_ALPHA,[dx]:n.CONSTANT_COLOR,[px]:n.ONE_MINUS_CONSTANT_COLOR,[mx]:n.CONSTANT_ALPHA,[gx]:n.ONE_MINUS_CONSTANT_ALPHA};function Sn(U,ie,fe,ve,Pe,De,lt,de,St,je){if(U===xo){m===!0&&(rt(n.BLEND),m=!1);return}if(m===!1&&(xe(n.BLEND),m=!0),U!==Q1){if(U!==g||je!==k){if((S!==vo||C!==vo)&&(n.blendEquation(n.FUNC_ADD),S=vo,C=vo),je)switch(U){case Dl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ms:n.blendFunc(n.ONE,n.ONE);break;case vm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ym:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:st("WebGLState: Invalid blending: ",U);break}else switch(U){case Dl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vm:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ym:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",U);break}I=null,_=null,R=null,x=null,E.set(0,0,0),F=0,g=U,k=je}return}Pe=Pe||ie,De=De||fe,lt=lt||ve,(ie!==S||Pe!==C)&&(n.blendEquationSeparate(Ot[ie],Ot[Pe]),S=ie,C=Pe),(fe!==I||ve!==_||De!==R||lt!==x)&&(n.blendFuncSeparate(si[fe],si[ve],si[De],si[lt]),I=fe,_=ve,R=De,x=lt),(de.equals(E)===!1||St!==F)&&(n.blendColor(de.r,de.g,de.b,St),E.copy(de),F=St),g=U,k=!1}function hr(U,ie){U.side===_i?rt(n.CULL_FACE):xe(n.CULL_FACE);let fe=U.side===Li;ie&&(fe=!fe),dn(fe),U.blending===Dl&&U.transparent===!1?Sn(xo):Sn(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let ve=U.stencilWrite;o.setTest(ve),ve&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Xi(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dn(U){O!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),O=U)}function Nr(U){U!==K1?(xe(n.CULL_FACE),U!==Y&&(U===xm?n.cullFace(n.BACK):U===$1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),Y=U}function ai(U){U!==P&&(Z&&n.lineWidth(U),P=U)}function Xi(U,ie,fe){U?(xe(n.POLYGON_OFFSET_FILL),(z!==ie||G!==fe)&&(z=ie,G=fe,a.getReversed()&&(ie=-ie,fe=-fe),n.polygonOffset(ie,fe))):rt(n.POLYGON_OFFSET_FILL)}function ur(U){U?xe(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function fr(U){U===void 0&&(U=n.TEXTURE0+$-1),oe!==U&&(n.activeTexture(U),oe=U)}function H(U,ie,fe){fe===void 0&&(oe===null?fe=n.TEXTURE0+$-1:fe=oe);let ve=_e[fe];ve===void 0&&(ve={type:void 0,texture:void 0},_e[fe]=ve),(ve.type!==U||ve.texture!==ie)&&(oe!==fe&&(n.activeTexture(fe),oe=fe),n.bindTexture(U,ie||ke[U]),ve.type=U,ve.texture=ie)}function dr(){let U=_e[oe];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pn(){try{n.compressedTexImage2D(...arguments)}catch(U){st("WebGLState:",U)}}function mn(){try{n.compressedTexImage3D(...arguments)}catch(U){st("WebGLState:",U)}}function Te(){try{n.texSubImage2D(...arguments)}catch(U){st("WebGLState:",U)}}function Gn(){try{n.texSubImage3D(...arguments)}catch(U){st("WebGLState:",U)}}function ot(){try{n.compressedTexSubImage2D(...arguments)}catch(U){st("WebGLState:",U)}}function yt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){st("WebGLState:",U)}}function L(){try{n.texStorage2D(...arguments)}catch(U){st("WebGLState:",U)}}function M(){try{n.texStorage3D(...arguments)}catch(U){st("WebGLState:",U)}}function J(){try{n.texImage2D(...arguments)}catch(U){st("WebGLState:",U)}}function ue(){try{n.texImage3D(...arguments)}catch(U){st("WebGLState:",U)}}function le(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function we(U,ie){f[U]!==ie&&(n.pixelStorei(U,ie),f[U]=ie)}function Ae(U){ne.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ne.copy(U))}function se(U){be.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),be.copy(U))}function ae(U,ie){let fe=c.get(ie);fe===void 0&&(fe=new WeakMap,c.set(ie,fe));let ve=fe.get(U);ve===void 0&&(ve=n.getUniformBlockIndex(ie,U.name),n.uniformBlockBinding(ie,ve,ve),fe.set(U,ve))}function Se(U,ie,fe){let Pe=c.get(ie).get(U);l[Pe]!==fe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Pe,fe),l[Pe]=fe)}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},oe=null,_e={},h={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,S=null,I=null,_=null,C=null,R=null,x=null,E=new Xt(0,0,0),F=0,k=!1,O=null,Y=null,P=null,z=null,G=null,ne.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:xe,disable:rt,bindFramebuffer:wn,getBoundFramebuffer:it,drawBuffers:Yt,useProgram:tn,setBlending:Sn,setMaterial:hr,setFlipSided:dn,setCullFace:Nr,setLineWidth:ai,setPolygonOffset:Xi,setScissorTest:ur,activeTexture:fr,bindTexture:H,unbindTexture:dr,compressedTexImage2D:pn,compressedTexImage3D:mn,texImage2D:J,texImage3D:ue,pixelStorei:we,getParameter:le,updateUBOMapping:ae,uniformBlockBinding:Se,texStorage2D:L,texStorage3D:M,texSubImage2D:Te,texSubImage3D:Gn,compressedTexSubImage2D:ot,compressedTexSubImage3D:yt,scissor:Ae,viewport:se,reset:qe}}function DT(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,v=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,M){return m?new OffscreenCanvas(L,M):kc("canvas")}function S(L,M,J){let ue=1,le=yt(L);if((le.width>J||le.height>J)&&(ue=J/Math.max(le.width,le.height)),ue<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let we=Math.floor(ue*le.width),Ae=Math.floor(ue*le.height);h===void 0&&(h=g(we,Ae));let se=M?g(we,Ae):h;return se.width=we,se.height=Ae,se.getContext("2d").drawImage(L,0,0,we,Ae),ft("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+we+"x"+Ae+")."),se}else return"data"in L&&ft("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function I(L){return L.type===xr&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){n.generateMipmap(L)}function C(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(L,M,J,ue,le,we=!1){if(L!==null){if(n[L]!==void 0)return n[L];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ae;ue&&(Ae=e.get("EXT_texture_norm16"),Ae||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=M;if(M===n.RED&&(J===n.FLOAT&&(se=n.R32F),J===n.HALF_FLOAT&&(se=n.R16F),J===n.UNSIGNED_BYTE&&(se=n.R8),J===n.UNSIGNED_SHORT&&Ae&&(se=Ae.R16_EXT),J===n.SHORT&&Ae&&(se=Ae.R16_SNORM_EXT)),M===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.R8UI),J===n.UNSIGNED_SHORT&&(se=n.R16UI),J===n.UNSIGNED_INT&&(se=n.R32UI),J===n.BYTE&&(se=n.R8I),J===n.SHORT&&(se=n.R16I),J===n.INT&&(se=n.R32I)),M===n.RG&&(J===n.FLOAT&&(se=n.RG32F),J===n.HALF_FLOAT&&(se=n.RG16F),J===n.UNSIGNED_BYTE&&(se=n.RG8),J===n.UNSIGNED_SHORT&&Ae&&(se=Ae.RG16_EXT),J===n.SHORT&&Ae&&(se=Ae.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RG8UI),J===n.UNSIGNED_SHORT&&(se=n.RG16UI),J===n.UNSIGNED_INT&&(se=n.RG32UI),J===n.BYTE&&(se=n.RG8I),J===n.SHORT&&(se=n.RG16I),J===n.INT&&(se=n.RG32I)),M===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RGB8UI),J===n.UNSIGNED_SHORT&&(se=n.RGB16UI),J===n.UNSIGNED_INT&&(se=n.RGB32UI),J===n.BYTE&&(se=n.RGB8I),J===n.SHORT&&(se=n.RGB16I),J===n.INT&&(se=n.RGB32I)),M===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),J===n.UNSIGNED_INT&&(se=n.RGBA32UI),J===n.BYTE&&(se=n.RGBA8I),J===n.SHORT&&(se=n.RGBA16I),J===n.INT&&(se=n.RGBA32I)),M===n.RGB&&(J===n.UNSIGNED_SHORT&&Ae&&(se=Ae.RGB16_EXT),J===n.SHORT&&Ae&&(se=Ae.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),M===n.RGBA){let ae=we?Pc:Dt.getTransfer(le);J===n.FLOAT&&(se=n.RGBA32F),J===n.HALF_FLOAT&&(se=n.RGBA16F),J===n.UNSIGNED_BYTE&&(se=ae===jt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Ae&&(se=Ae.RGBA16_EXT),J===n.SHORT&&Ae&&(se=Ae.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(L,M){let J;return L?M===null||M===Gr||M===yo?J=n.DEPTH24_STENCIL8:M===xr?J=n.DEPTH32F_STENCIL8:M===Nl&&(J=n.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Gr||M===yo?J=n.DEPTH_COMPONENT24:M===xr?J=n.DEPTH_COMPONENT32F:M===Nl&&(J=n.DEPTH_COMPONENT16),J}function E(L,M){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==vn&&L.minFilter!==oi?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function F(L){let M=new WeakRef(L);i.get(L).__ref=M,p.add(M),v.register(L,M,M)}function k(L){let M=i.get(L).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function O(L){P(L.target)}function Y(L){z(L.target)}function P(L){L.removeEventListener("dispose",O),k(L),$(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&f.delete(L)}function z(L){L.removeEventListener("dispose",Y),k(L),re(L)}function G(){for(let L of p){let M=L.deref();M!==void 0&&(M.isRenderTarget===!0?z(M):P(M))}p.clear(),f.clear()}function $(L){let M=i.get(L);if(M.__webglInit===void 0)return;let J=L.source,ue=d.get(J);if(ue){let le=ue[M.__cacheKey];le.usedTimes--,le.usedTimes===0&&Z(L),Object.keys(ue).length===0&&d.delete(J)}i.remove(L)}function Z(L){let M=i.get(L);n.deleteTexture(M.__webglTexture);let J=L.source,ue=d.get(J);delete ue[M.__cacheKey],a.memory.textures--}function re(L){let M=i.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();let J=L.depthTexture;if(J&&J.renderTarget===L&&P(J),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(M.__webglFramebuffer[le]))for(let we=0;we<M.__webglFramebuffer[le].length;we++)n.deleteFramebuffer(M.__webglFramebuffer[le][we]);else n.deleteFramebuffer(M.__webglFramebuffer[le]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[le])}else{if(Array.isArray(M.__webglFramebuffer))for(let le=0;le<M.__webglFramebuffer.length;le++)n.deleteFramebuffer(M.__webglFramebuffer[le]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let le=0;le<M.__webglColorRenderbuffer.length;le++)M.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[le]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ue=L.textures;for(let le=0,we=ue.length;le<we;le++){let Ae=i.get(ue[le]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),a.memory.textures--),i.remove(ue[le])}i.remove(L)}let X=0;function oe(){X=0}function _e(){return X}function Ie(L){X=L}function ht(){let L=X;return L>=r.maxTextures&&ft("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,L}function ne(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function be(L,M){let J=i.get(L);if(L.isVideoTexture&&Gn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){let ue=L.image;if(ue===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Sn(J,L,M);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+M)}function Be(L,M){let J=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){Sn(J,L,M);return}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+M)}function ke(L,M){let J=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){Sn(J,L,M);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+M)}function xe(L,M){let J=i.get(L);if(L.version>0&&J.__version!==L.version){hr(J,L,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+M)}let rt={[uo]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[Zu]:n.MIRRORED_REPEAT},wn={[vn]:n.NEAREST,[xf]:n.NEAREST_MIPMAP_NEAREST,[Pm]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[yx]:n.LINEAR_MIPMAP_NEAREST,[xs]:n.LINEAR_MIPMAP_LINEAR},it={[Sx]:n.NEVER,[Hm]:n.ALWAYS,[Mx]:n.LESS,[Bm]:n.LEQUAL,[Tx]:n.EQUAL,[Vm]:n.GEQUAL,[Ax]:n.GREATER,[Ex]:n.NOTEQUAL};function Yt(L,M){let J=M.magFilter,ue=M.minFilter;if(M.type===xr&&M.format!==cs&&M.format!==vs&&e.has("OES_texture_float_linear")===!1&&((J!==vn||ue!==vn&&ue!==xf)&&ls("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=vn,ue=ue!==vn&&ue!==oi&&M.mipmaps.length>0?xf:vn),n.texParameteri(L,n.TEXTURE_WRAP_S,rt[M.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,rt[M.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,rt[M.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,wn[J]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,wn[ue]),M.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,it[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===vn||M.minFilter!==Pm&&M.minFilter!==xs||M.type===xr&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function tn(L,M){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",O),F(M));let ue=M.source,le=d.get(ue);le===void 0&&(le={},d.set(ue,le));let we=ne(M);if(we!==L.__cacheKey){le[we]===void 0&&(le[we]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),le[we].usedTimes++;let Ae=le[L.__cacheKey];Ae!==void 0&&(le[L.__cacheKey].usedTimes--,Ae.usedTimes===0&&Z(M)),L.__cacheKey=we,L.__webglTexture=le[we].texture}return J}function Ot(L,M,J){return Math.floor(Math.floor(L/J)/M)}function si(L,M,J,ue){let we=L.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,J,ue,M.data);else{we.sort((qe,U)=>qe.start-U.start);let Ae=0;for(let qe=1;qe<we.length;qe++){let U=we[Ae],ie=we[qe],fe=U.start+U.count,ve=Ot(ie.start,M.width,4),Pe=Ot(U.start,M.width,4);ie.start<=fe+1&&ve===Pe&&Ot(ie.start+ie.count-1,M.width,4)===ve?U.count=Math.max(U.count,ie.start+ie.count-U.start):(++Ae,we[Ae]=ie)}we.length=Ae+1;let se=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),Se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let qe=0,U=we.length;qe<U;qe++){let ie=we[qe],fe=Math.floor(ie.start/4),ve=Math.ceil(ie.count/4),Pe=fe%M.width,De=Math.floor(fe/M.width),lt=ve,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,De),t.texSubImage2D(n.TEXTURE_2D,0,Pe,De,lt,de,J,ue,M.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function Sn(L,M,J){let ue=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ue=n.TEXTURE_3D);let le=tn(L,M),we=M.source;t.bindTexture(ue,L.__webglTexture,n.TEXTURE0+J);let Ae=i.get(we);if(we.version!==Ae.__version||le===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let de=Dt.getPrimaries(Dt.workingColorSpace),St=M.colorSpace===vr?null:Dt.getPrimaries(M.colorSpace),je=M.colorSpace===vr||de===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let ae=S(M.image,!1,r.maxTextureSize);ae=ot(M,ae);let Se=s.convert(M.format,M.colorSpace),qe=s.convert(M.type),U=R(M.internalFormat,Se,qe,M.normalized,M.colorSpace,M.isVideoTexture);Yt(ue,M);let ie,fe=M.mipmaps,ve=M.isVideoTexture!==!0,Pe=Ae.__version===void 0||le===!0,De=we.dataReady,lt=E(M,ae);if(M.isDepthTexture)U=x(M.format===vs,M.type),Pe&&(ve?t.texStorage2D(n.TEXTURE_2D,1,U,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,U,ae.width,ae.height,0,Se,qe,null));else if(M.isDataTexture)if(fe.length>0){ve&&Pe&&t.texStorage2D(n.TEXTURE_2D,lt,U,fe[0].width,fe[0].height);for(let de=0,St=fe.length;de<St;de++)ie=fe[de],ve?De&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ie.width,ie.height,Se,qe,ie.data):t.texImage2D(n.TEXTURE_2D,de,U,ie.width,ie.height,0,Se,qe,ie.data);M.generateMipmaps=!1}else ve?(Pe&&t.texStorage2D(n.TEXTURE_2D,lt,U,ae.width,ae.height),De&&si(M,ae,Se,qe)):t.texImage2D(n.TEXTURE_2D,0,U,ae.width,ae.height,0,Se,qe,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ve&&Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,U,fe[0].width,fe[0].height,ae.depth);for(let de=0,St=fe.length;de<St;de++)if(ie=fe[de],M.format!==Qi)if(Se!==null)if(ve){if(De)if(M.layerUpdates.size>0){let je=Zm(ie.width,ie.height,M.format,M.type);for(let Ne of M.layerUpdates){let Tt=ie.data.subarray(Ne*je/ie.data.BYTES_PER_ELEMENT,(Ne+1)*je/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ne,ie.width,ie.height,1,Se,Tt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ie.width,ie.height,ae.depth,Se,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,U,ie.width,ie.height,ae.depth,0,ie.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?De&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ie.width,ie.height,ae.depth,Se,qe,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,U,ie.width,ie.height,ae.depth,0,Se,qe,ie.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ve&&Pe&&t.texStorage2D(n.TEXTURE_2D,lt,U,fe[0].width,fe[0].height);for(let de=0,St=fe.length;de<St;de++)ie=fe[de],M.format!==Qi?Se!==null?ve?De&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,ie.width,ie.height,Se,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,de,U,ie.width,ie.height,0,ie.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?De&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ie.width,ie.height,Se,qe,ie.data):t.texImage2D(n.TEXTURE_2D,de,U,ie.width,ie.height,0,Se,qe,ie.data)}else if(M.isDataArrayTexture)if(ve){if(Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,U,ae.width,ae.height,ae.depth),De)if(M.layerUpdates.size>0){let de=Zm(ae.width,ae.height,M.format,M.type);for(let St of M.layerUpdates){let je=ae.data.subarray(St*de/ae.data.BYTES_PER_ELEMENT,(St+1)*de/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,St,ae.width,ae.height,1,Se,qe,je)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,qe,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,ae.width,ae.height,ae.depth,0,Se,qe,ae.data);else if(M.isData3DTexture)ve?(Pe&&t.texStorage3D(n.TEXTURE_3D,lt,U,ae.width,ae.height,ae.depth),De&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,qe,ae.data)):t.texImage3D(n.TEXTURE_3D,0,U,ae.width,ae.height,ae.depth,0,Se,qe,ae.data);else if(M.isFramebufferTexture){if(Pe)if(ve)t.texStorage2D(n.TEXTURE_2D,lt,U,ae.width,ae.height);else{let de=ae.width,St=ae.height;for(let je=0;je<lt;je++)t.texImage2D(n.TEXTURE_2D,je,U,de,St,0,Se,qe,null),de>>=1,St>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let de=n.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==de){de.appendChild(ae),f.add(M),de.onpaint=Tt=>{let Un=Tt.changedElements;for(let Ur of f)Un.includes(Ur.image)&&(Ur.needsUpdate=!0)},de.requestPaint();return}let St;try{St=de.getElementImageDefaultSize(ae)}catch(Tt){if(Tt.name!=="InvalidStateError")throw Tt;de.requestPaint();return}let je=Math.ceil(St.width),Ne=Math.ceil(St.height);if(je===0||Ne===0)return;(Pe||L.__width!==je||L.__height!==Ne)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,je,Ne,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=je,L.__height=Ne),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ae,{width:je,height:Ne}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ve&&Pe){let de=yt(fe[0]);t.texStorage2D(n.TEXTURE_2D,lt,U,de.width,de.height)}for(let de=0,St=fe.length;de<St;de++)ie=fe[de],ve?De&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Se,qe,ie):t.texImage2D(n.TEXTURE_2D,de,U,Se,qe,ie);M.generateMipmaps=!1}else if(ve){if(Pe){let de=yt(ae);t.texStorage2D(n.TEXTURE_2D,lt,U,de.width,de.height)}De&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,qe,ae)}else t.texImage2D(n.TEXTURE_2D,0,U,Se,qe,ae);I(M)&&M.mipmapsAutoUpdate===!0&&_(ue),Ae.__version=we.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function hr(L,M,J){if(M.image.length!==6)return;let ue=tn(L,M),le=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+J);let we=i.get(le);if(le.version!==we.__version||ue===!0){t.activeTexture(n.TEXTURE0+J);let Ae=Dt.getPrimaries(Dt.workingColorSpace),se=M.colorSpace===vr?null:Dt.getPrimaries(M.colorSpace),ae=M.colorSpace===vr||Ae===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Se=M.isCompressedTexture||M.image[0].isCompressedTexture,qe=M.image[0]&&M.image[0].isDataTexture,U=[];for(let Ne=0;Ne<6;Ne++)!Se&&!qe?U[Ne]=S(M.image[Ne],!0,r.maxCubemapSize):U[Ne]=qe?M.image[Ne].image:M.image[Ne],U[Ne]=ot(M,U[Ne]);let ie=U[0],fe=s.convert(M.format,M.colorSpace),ve=s.convert(M.type),Pe=R(M.internalFormat,fe,ve,M.normalized,M.colorSpace),De=M.isVideoTexture!==!0,lt=we.__version===void 0||ue===!0,de=le.dataReady,St=E(M,ie);Yt(n.TEXTURE_CUBE_MAP,M);let je;if(M.isDepthTexture){if(Pe=x(M.format===vs,M.type),lt)if(De)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Pe,ie.width,ie.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,ie.width,ie.height,0,fe,ve,null)}else if(Se){De&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Pe,ie.width,ie.height);for(let Ne=0;Ne<6;Ne++){je=U[Ne].mipmaps;for(let Tt=0;Tt<je.length;Tt++){let Un=je[Tt];M.format!==Qi?fe!==null?De?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt,0,0,Un.width,Un.height,fe,Un.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt,Pe,Un.width,Un.height,0,Un.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt,0,0,Un.width,Un.height,fe,ve,Un.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt,Pe,Un.width,Un.height,0,fe,ve,Un.data)}}}else{if(je=M.mipmaps,De&&lt){je.length>0&&St++;let Ne=yt(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Pe,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(qe){De?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,U[Ne].width,U[Ne].height,fe,ve,U[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,U[Ne].width,U[Ne].height,0,fe,ve,U[Ne].data);for(let Tt=0;Tt<je.length;Tt++){let Ur=je[Tt].image[Ne].image;De?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt+1,0,0,Ur.width,Ur.height,fe,ve,Ur.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt+1,Pe,Ur.width,Ur.height,0,fe,ve,Ur.data)}}else{De?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,fe,ve,U[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,fe,ve,U[Ne]);for(let Tt=0;Tt<je.length;Tt++){let Un=je[Tt];De?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt+1,0,0,fe,ve,Un.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt+1,Pe,fe,ve,Un.image[Ne])}}}I(M)&&M.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),we.__version=le.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function dn(L,M,J,ue,le,we){let Ae=s.convert(J.format,J.colorSpace),se=s.convert(J.type),ae=R(J.internalFormat,Ae,se,J.normalized,J.colorSpace),Se=i.get(M),qe=i.get(J);if(qe.__renderTarget=M,!Se.__hasExternalTextures){let U=Math.max(1,M.width>>we),ie=Math.max(1,M.height>>we);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,we,ae,U,ie,M.depth,0,Ae,se,null):t.texImage2D(le,we,ae,U,ie,0,Ae,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Te(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,le,qe.__webglTexture,0,mn(M)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,le,qe.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Nr(L,M,J){if(n.bindRenderbuffer(n.RENDERBUFFER,L),M.depthBuffer){let ue=M.depthTexture,le=ue&&ue.isDepthTexture?ue.type:null,we=x(M.stencilBuffer,le),Ae=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mn(M),we,M.width,M.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,mn(M),we,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,we,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,L)}else{let ue=M.textures;for(let le=0;le<ue.length;le++){let we=ue[le],Ae=s.convert(we.format,we.colorSpace),se=s.convert(we.type),ae=R(we.internalFormat,Ae,se,we.normalized,we.colorSpace);Te(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mn(M),ae,M.width,M.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,mn(M),ae,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ae,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ai(L,M,J){let ue=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(M.depthTexture);le.__renderTarget=M;let we=ue?M.depthTexture.image[0]:M.depthTexture.image;(!le.__webglTexture||we.width!==M.width||we.height!==M.height)&&(we.width=M.width,we.height=M.height,M.depthTexture.needsUpdate=!0),ue?xe(M.depthTexture,0):be(M.depthTexture,0);let Ae=le.__webglTexture,se=mn(M),ae=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,Se=M.depthTexture.format===vs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===cs)Te(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,ae,Ae,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Se,ae,Ae,0);else if(M.depthTexture.format===vs)Te(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,ae,Ae,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Se,ae,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xi(L){let M=i.get(L),J=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let ue=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ue){let le=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ue.removeEventListener("dispose",le)};ue.addEventListener("dispose",le),M.__depthDisposeCallback=le}M.__boundDepthTexture=ue}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(J)for(let ue=0;ue<6;ue++)ai(M.__webglFramebuffer[ue],L,ue);else L.texture.mipmaps.length>0?ai(M.__webglFramebuffer[0],L,0):ai(M.__webglFramebuffer,L,0);else if(J){M.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ue]),M.__webglDepthbuffer[ue]===void 0)M.__webglDepthbuffer[ue]=n.createRenderbuffer(),Nr(M.__webglDepthbuffer[ue],L,!1);else{let le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,we)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Nr(M.__webglDepthbuffer,L,!1);else{let le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ur(L,M,J){let ue=i.get(L);M!==void 0&&dn(ue.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Xi(L)}function fr(L){let M=L.texture,J=i.get(L),ue=i.get(M);L.addEventListener("dispose",Y),F(L);let le=L.textures,we=L.isWebGLCubeRenderTarget===!0,Ae=le.length>1;if(Ae||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=M.version,a.memory.textures++),we){J.__webglFramebuffer=[];for(let se=0;se<6;se++)if(M.mipmaps.length>0){J.__webglFramebuffer[se]=[];for(let ae=0;ae<M.mipmaps.length;ae++)J.__webglFramebuffer[se][ae]=n.createFramebuffer()}else J.__webglFramebuffer[se]=n.createFramebuffer()}else{if(M.mipmaps.length>0){J.__webglFramebuffer=[];for(let se=0;se<M.mipmaps.length;se++)J.__webglFramebuffer[se]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let se=0,ae=le.length;se<ae;se++){let Se=i.get(le[se]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Te(L)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let se=0;se<le.length;se++){let ae=le[se];J.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[se]);let Se=s.convert(ae.format,ae.colorSpace),qe=s.convert(ae.type),U=R(ae.internalFormat,Se,qe,ae.normalized,ae.colorSpace,L.isXRRenderTarget===!0),ie=mn(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,U,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,J.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Nr(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Yt(n.TEXTURE_CUBE_MAP,M);for(let se=0;se<6;se++)if(M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)dn(J.__webglFramebuffer[se][ae],L,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else dn(J.__webglFramebuffer[se],L,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);I(M)?_(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let se=0,ae=le.length;se<ae;se++){let Se=le[se],qe=i.get(Se),U=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,qe.__webglTexture),Yt(U,Se),dn(J.__webglFramebuffer,L,Se,n.COLOR_ATTACHMENT0+se,U,0),I(Se)&&_(U)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(se=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,ue.__webglTexture),Yt(se,M),M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)dn(J.__webglFramebuffer[ae],L,M,n.COLOR_ATTACHMENT0,se,ae);else dn(J.__webglFramebuffer,L,M,n.COLOR_ATTACHMENT0,se,0);I(M)?_(se):M.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Xi(L)}function H(L){let M=L.textures;for(let J=0,ue=M.length;J<ue;J++){let le=M[J];if(I(le)&&le.mipmapsAutoUpdate===!0){let we=C(L),Ae=i.get(le).__webglTexture;t.bindTexture(we,Ae),_(we),t.unbindTexture()}}}let dr=[];function pn(L){if(L.samples>0){if(Te(L)===!1){let M=L.textures,J=L.width,ue=L.height,le=n.COLOR_BUFFER_BIT,we=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(L),se=M.length>1;if(se)for(let Se=0;Se<M.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Se=0;Se<M.length;Se++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);let qe=i.get(M[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qe,0)}n.blitFramebuffer(0,0,J,ue,0,0,J,ue,le,n.NEAREST),l===!0&&(dr.length=0,dr.push(n.COLOR_ATTACHMENT0+Se),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&dr.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dr))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let Se=0;Se<M.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);let qe=i.get(M[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let M=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function mn(L){return Math.min(r.maxSamples,L.samples)}function Te(L){let M=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Gn(L){let M=a.render.frame;u.get(L)!==M&&(u.set(L,M),L.update())}function ot(L,M){let J=L.colorSpace,ue=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==fo&&J!==vr&&(Dt.getTransfer(J)===jt?(ue!==Qi||le!==ji)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",J)),M}function yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ht,this.resetTextureUnits=oe,this.getTextureUnits=_e,this.setTextureUnits=Ie,this.setTexture2D=be,this.setTexture2DArray=Be,this.setTexture3D=ke,this.setTextureCube=xe,this.rebindTextures=ur,this.setupRenderTarget=fr,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=pn,this.setupDepthRenderbuffer=Xi,this.setupFrameBufferTexture=dn,this.useMultisampledRTT=Te,this.dispose=G}function NT(n,e){function t(i,r=vr){let s,a=Dt.getTransfer(r);if(i===ji)return n.UNSIGNED_BYTE;if(i===yf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_f)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lm)return n.BYTE;if(i===km)return n.SHORT;if(i===Nl)return n.UNSIGNED_SHORT;if(i===vf)return n.INT;if(i===Gr)return n.UNSIGNED_INT;if(i===xr)return n.FLOAT;if(i===Wr)return n.HALF_FLOAT;if(i===Um)return n.ALPHA;if(i===Fm)return n.RGB;if(i===Qi)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===Om)return n.RED;if(i===bf)return n.RED_INTEGER;if(i===Ca)return n.RG;if(i===wf)return n.RG_INTEGER;if(i===Sf)return n.RGBA_INTEGER;if(i===$c||i===jc||i===Qc||i===eh)if(a===jt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$c)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$c)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eh)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mf||i===Tf||i===Af||i===Ef)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Mf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Af)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ef)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rf||i===Cf||i===If||i===Pf||i===Lf||i===th||i===kf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Rf||i===Cf)return a===jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===If)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pf)return s.COMPRESSED_R11_EAC;if(i===Lf)return s.COMPRESSED_SIGNED_R11_EAC;if(i===th)return s.COMPRESSED_RG11_EAC;if(i===kf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Df||i===Nf||i===Uf||i===Ff||i===Of||i===zf||i===Bf||i===Vf||i===Hf||i===Gf||i===Wf||i===qf||i===Xf||i===Yf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Df)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ff)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Of)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zf||i===Jf||i===Kf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Zf)return a===jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$f||i===jf||i===nh||i===Qf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===$f)return s.COMPRESSED_RED_RGTC1_EXT;if(i===jf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var UT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FT=`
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

}`,c0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Hc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ds({vertexShader:UT,fragmentShader:FT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Wc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},h0=class extends hs{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new c0,g={},S=t.getContextAttributes(),I=null,_=null,C=[],R=[],x=new At,E=null,F=null,k=new Ii;k.viewport=new hn;let O=new Ii;O.viewport=new hn;let Y=[k,O],P=new mf,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let be=C[ne];return be===void 0&&(be=new Rl,C[ne]=be),be.getTargetRaySpace()},this.getControllerGrip=function(ne){let be=C[ne];return be===void 0&&(be=new Rl,C[ne]=be),be.getGripSpace()},this.getHand=function(ne){let be=C[ne];return be===void 0&&(be=new Rl,C[ne]=be),be.getHandSpace()};function $(ne){let be=R.indexOf(ne.inputSource);if(be===-1)return;let Be=C[be];Be!==void 0&&(Be.update(ne.inputSource,ne.frame,c||a),Be.dispatchEvent({type:ne.type,data:ne.inputSource}))}function Z(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",re);for(let ne=0;ne<C.length;ne++){let be=R[ne];be!==null&&(R[ne]=null,C[ne].disconnect(be))}z=null,G=null,m.reset();for(let ne in g)delete g[ne];if(e.setRenderTarget(I),d=null,h=null,f=null,r=null,_=null,ht.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),F!==null){let ne=F.camera;ne.fov=F.fov,ne.zoom=F.zoom,ne.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(I=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",re),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,ke=null,xe=null;S.depth&&(xe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=S.stencil?vs:cs,ke=S.stencil?yo:Gr);let rt={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(rt),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Ki(h.textureWidth,h.textureHeight,{format:Qi,type:ji,depthTexture:new Gs(h.textureWidth,h.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Be={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Be),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ki(d.framebufferWidth,d.framebufferHeight,{format:Qi,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ht.setContext(r),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(ne){for(let be=0;be<ne.removed.length;be++){let Be=ne.removed[be],ke=R.indexOf(Be);ke>=0&&(R[ke]=null,C[ke].disconnect(Be))}for(let be=0;be<ne.added.length;be++){let Be=ne.added[be],ke=R.indexOf(Be);if(ke===-1){for(let rt=0;rt<C.length;rt++)if(rt>=R.length){R.push(Be),ke=rt;break}else if(R[rt]===null){R[rt]=Be,ke=rt;break}if(ke===-1)break}let xe=C[ke];xe&&xe.connect(Be)}}function X(ne,be){be===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(be.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let be=ne.near,Be=ne.far;m.texture!==null&&(m.depthNear>0&&(be=m.depthNear),m.depthFar>0&&(Be=m.depthFar)),P.near=O.near=k.near=be,P.far=O.far=k.far=Be,(z!==P.near||G!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,G=P.far),P.layers.mask=ne.layers.mask|6,k.layers.mask=P.layers.mask&-5,O.layers.mask=P.layers.mask&-3;let ke=ne.parent,xe=P.cameras;X(P,ke);for(let rt=0;rt<xe.length;rt++)X(xe[rt],ke);P.projectionMatrix.copy(k.projectionMatrix),P.projectionMatrixInverse.copy(k.projectionMatrixInverse),F===null&&ne.isPerspectiveCamera&&(F={camera:ne,fov:ne.fov,zoom:ne.zoom}),oe(ne,P,ke)};function oe(ne,be,Be){Be===null?ne.matrix.copy(be.matrixWorld):(ne.matrix.copy(Be.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(be.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(be.projectionMatrix),ne.projectionMatrixInverse.copy(be.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Ku*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ne){l=ne,h!==null&&(h.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(ne){return g[ne]};let _e=null;function Ie(ne,be){if(u=be.getViewerPose(c||a),p=be,u!==null){let Be=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ke=!1;Be.length!==P.cameras.length&&(P.cameras.length=0,ke=!0);for(let it=0;it<Be.length;it++){let Yt=Be[it],tn=null;if(d!==null)tn=d.getViewport(Yt);else{let si=f.getViewSubImage(h,Yt);tn=si.viewport,it===0&&(e.setRenderTargetTextures(_,si.colorTexture,si.depthStencilTexture),e.setRenderTarget(_))}let Ot=Y[it];Ot===void 0&&(Ot=new Ii,Ot.layers.enable(it),Ot.viewport=new hn,Y[it]=Ot),Ot.matrix.fromArray(Yt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Yt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(tn.x,tn.y,tn.width,tn.height),it===0&&(P.matrix.copy(Ot.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ke===!0&&P.cameras.push(Ot)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let it=f.getDepthInformation(Be[0]);it&&it.isValid&&it.texture&&m.init(it,r.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let it=0;it<Be.length;it++){let Yt=Be[it].camera;if(Yt){let tn=g[Yt];tn||(tn=new Hc,g[Yt]=tn);let Ot=f.getCameraImage(Yt);tn.sourceTexture=Ot}}}}for(let Be=0;Be<C.length;Be++){let ke=R[Be],xe=C[Be];ke!==null&&xe!==void 0&&xe.update(ke,be,c||a)}_e&&_e(ne,be),be.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:be}),p=null}let ht=new rv;ht.setAnimationLoop(Ie),this.setAnimationLoop=function(ne){_e=ne},this.dispose=function(){}}},OT=new Et,pv=new dt;pv.set(-1,0,0,0,1,0,0,0,1);function zT(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,qm(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,S,I,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,I):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Li&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Li&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),I=S.envMap,_=S.envMapRotation;I&&(m.envMap.value=I,m.envMapRotation.value.setFromMatrix4(OT.makeRotationFromEuler(_)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pv),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,I){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=I*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Li&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function BT(n,e,t,i){let r={},s={};function a(S,I){let _=I.program;i.uniformBlockBinding(S,_,r[S.id])}function o(S,I){let _=r[S.id];_===void 0&&(p(S),_=l(S),r[S.id]=_,S.addEventListener("dispose",m));let C=I.program;i.updateUBOMapping(S,C);let R=e.render.frame;s[S.id]!==R&&(c(S),s[S.id]=R)}function l(S){let I=n.createBuffer(),_=S.__size,C=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,_,C),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function c(S){let I=r[S.id],_=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let R=0,x=_.length;R<x;R++){let E=_[R];if(Array.isArray(E))for(let F=0,k=E.length;F<k;F++)u(E[F],R,F,C);else u(E,R,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,I,_,C){if(h(S,I,_,C)===!0){let R=S.__offset,x=S.value;if(Array.isArray(x)){let E=0;for(let F=0;F<x.length;F++){let k=x[F],O=v(k,!0);f(k,S.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,S.__data)}}function f(S,I,_){typeof S=="number"||typeof S=="boolean"?I[_]=S:S.isMatrix3?(I[_]=S.elements[0],I[_+1]=S.elements[1],I[_+2]=S.elements[2],I[_+3]=0,I[_+4]=S.elements[3],I[_+5]=S.elements[4],I[_+6]=S.elements[5],I[_+7]=0,I[_+8]=S.elements[6],I[_+9]=S.elements[7],I[_+10]=S.elements[8],I[_+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-_),_):S.toArray(I,_)}function h(S,I,_,C){let R=S.value,x=I+"_"+_;if(Array.isArray(R)){C[x]===void 0&&(C[x]=[]);let E=C[x],F=!1;for(let k=0;k<R.length;k++)d(R[k],E,k)===!0&&(F=!0);return F}return d(R,C,x)}function d(S,I,_){if(I[_]===void 0)return typeof S=="number"||typeof S=="boolean"?I[_]=S:ArrayBuffer.isView(S)?I[_]=S.slice():I[_]=S.clone(),!0;{let C=I[_];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return I[_]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function p(S){let I=S.uniforms,_=0,C=16;for(let x=0,E=I.length;x<E;x++){let F=Array.isArray(I[x])?I[x]:[I[x]];for(let k=0,O=F.length;k<O;k++){let Y=F[k],P=Array.isArray(Y.value)?Y.value:[Y.value],z=Array.isArray(I[x])||Array.isArray(Y.value),G=_;for(let Z=0,re=P.length;Z<re;Z++){let X=P[Z],oe=v(X,z),_e=_%C,Ie=_e%oe.boundary,ht=_e+Ie;_+=Ie,ht!==0&&C-ht<oe.storage&&(_+=C-ht),Z===0&&(G=_),_+=oe.storage}let $=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new $((_-G)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=G}}let R=_%C;return R>0&&(_+=C-R),S.__size=_,S.__cache={},this}function v(S,I){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=16,_.storage=48):S.isMatrix4?(_.boundary=16,_.storage=64):S.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(_.boundary=16,_.storage=S.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(S){let I=S.target;I.removeEventListener("dispose",m),n.deleteBuffer(r[I.id]),delete r[I.id],delete s[I.id]}function g(){for(let S in r)n.deleteBuffer(r[S]);r={},s={}}return{bind:a,update:o,dispose:g}}var VT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;function HT(){return ys===null&&(ys=new Il(VT,16,16,Ca,Wr),ys.name="DFG_LUT",ys.minFilter=oi,ys.magFilter=oi,ys.wrapS=os,ys.wrapT=os,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var ad=class{constructor(e={}){let{canvas:t=Cx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ji}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=d,m=new Set([Sf,wf,bf]),g=new Set([ji,Gr,Nl,yo,yf,_f]),S=new Uint32Array(4),I=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,R=null,x=[],E=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,O=!1,Y=null,P=null,z=null,G=null;this._outputColorSpace=Ji;let $=0,Z=0,re=null,X=-1,oe=null,_e=new hn,Ie=new hn,ht=null,ne=new Xt(0),be=0,Be=t.width,ke=t.height,xe=1,rt=null,wn=null,it=new hn(0,0,Be,ke),Yt=new hn(0,0,Be,ke),tn=!1,Ot=new go,si=new ef,Sn=!1,hr=!1,dn=new Et,Nr=new V,ai=new hn,Xi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ur=!1;function fr(){return re===null?xe:1}let H=i;function dr(A,B){return t.getContext(A,B)}let pn,mn,Te,Gn,ot,yt,L,M,J,ue,le,we,Ae,se,ae,Se,qe,U,ie,fe,ve,Pe,De;try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",St,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),H===null){let B="webgl2";if(H=dr(B,A),H===null)throw dr(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(A){throw t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),st("WebGLRenderer: "+A.message),A}function lt(){pn=new QM(H),pn.init(),ve=new NT(H,pn),mn=new HM(H,pn,e,ve),Te=new kT(H,pn),mn.reversedDepthBuffer&&h&&Te.buffers.depth.setReversed(!0),P=H.createFramebuffer(),z=H.createFramebuffer(),G=H.createFramebuffer(),Gn=new n3(H),ot=new yT,yt=new DT(H,pn,Te,ot,mn,ve,Gn),L=new jM(k),M=new tw(H),Pe=new BM(H,M),J=new e3(H,M,Gn,Pe),ue=new r3(H,J,M,Pe,Gn),U=new i3(H,mn,yt),ae=new GM(ot),le=new vT(k,L,pn,mn,Pe,ae),we=new zT(k,ot),Ae=new bT,se=new ET(pn),qe=new zM(k,L,Te,ue,p,l),Se=new LT(k,ue,mn),De=new BT(H,Gn,mn,Te),ie=new VM(H,pn,Gn),fe=new t3(H,pn,Gn),Gn.programs=le.programs,k.capabilities=mn,k.extensions=pn,k.properties=ot,k.renderLists=Ae,k.shadowMap=Se,k.state=Te,k.info=Gn}v!==ji&&(F=new a3(v,t.width,t.height,o,r,s));let de=new h0(k,H);this.xr=de,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=pn.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pn.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(A){A===void 0||A===xe||(xe=A,this.setSize(Be,ke,!1))},this.getSize=function(A){return A.set(Be,ke)},this.setSize=function(A,B,Q=!0){if(de.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=A,ke=B,t.width=Math.floor(A*xe),t.height=Math.floor(B*xe),Q===!0&&(t.style.width=A+"px",t.style.height=B+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Be*xe,ke*xe).floor()},this.setDrawingBufferSize=function(A,B,Q){Be=A,ke=B,xe=Q,t.width=Math.floor(A*Q),t.height=Math.floor(B*Q),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(v===ji){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(_e)},this.getViewport=function(A){return A.copy(it)},this.setViewport=function(A,B,Q,K){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,B,Q,K),Te.viewport(_e.copy(it).multiplyScalar(fr()).round())},this.getScissor=function(A){return A.copy(Yt)},this.setScissor=function(A,B,Q,K){A.isVector4?Yt.set(A.x,A.y,A.z,A.w):Yt.set(A,B,Q,K),Te.scissor(Ie.copy(Yt).multiplyScalar(fr()).round())},this.getScissorTest=function(){return tn},this.setScissorTest=function(A){Te.setScissorTest(tn=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){wn=A},this.getClearColor=function(A){return A.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Q=!0){let K=0;if(A){let j=!1;if(re!==null){let Ee=re.texture.format;j=m.has(Ee)}if(j){let Ee=re.texture.type,Xe=g.has(Ee),Re=qe.getClearColor(),ze=qe.getClearAlpha(),tt=Re.r,ut=Re.g,zt=Re.b;Xe?(S[0]=tt,S[1]=ut,S[2]=zt,S[3]=ze,H.clearBufferuiv(H.COLOR,0,S)):(I[0]=tt,I[1]=ut,I[2]=zt,I[3]=ze,H.clearBufferiv(H.COLOR,0,I))}else K|=H.COLOR_BUFFER_BIT}B&&(K|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&H.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),Y=A},this.dispose=function(){t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),F!==null&&F.dispose(),qe.dispose(),Ae.dispose(),se.dispose(),yt.dispose(),ot.dispose(),L.dispose(),ue.dispose(),J.dispose(),Pe.dispose(),De.dispose(),le.dispose(),de.dispose(),de.removeEventListener("sessionstart",d1),de.removeEventListener("sessionend",p1),io.stop()};function St(A){A.preventDefault(),Gm("WebGLRenderer: Context Lost."),O=!0}function je(){Gm("WebGLRenderer: Context Restored."),O=!1;let A=Gn.autoReset,B=Se.enabled,Q=Se.autoUpdate,K=Se.needsUpdate,j=Se.type;lt(),Gn.autoReset=A,Se.enabled=B,Se.autoUpdate=Q,Se.needsUpdate=K,Se.type=j}function Ne(A){st("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Tt(A){let B=A.target;B.removeEventListener("dispose",Tt),Un(B)}function Un(A){Ur(A),ot.remove(A)}function Ur(A){let B=ot.get(A).programs;B!==void 0&&(B.forEach(function(Q){le.releaseProgram(Q)}),(A.isShaderMaterial||A.isNodeMaterial)&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Q,K,j,Ee){B===null&&(B=Xi);let Xe=j.isMesh&&j.matrixWorld.determinantAffine()<0,Re=ub(A,B,Q,K,j);Te.setMaterial(K,Xe);let ze=Q.index,tt=1;if(K.wireframe===!0){if(ze=J.getWireframeAttribute(Q),ze===void 0)return;tt=2}let ut=Q.drawRange,zt=Q.attributes.position,Ke=ut.start*tt,kt=(ut.start+ut.count)*tt;Ee!==null&&(Ke=Math.max(Ke,Ee.start*tt),kt=Math.min(kt,(Ee.start+Ee.count)*tt)),ze!==null?(Ke=Math.max(Ke,0),kt=Math.min(kt,ze.count)):zt!=null&&(Ke=Math.max(Ke,0),kt=Math.min(kt,zt.count));let Mn=kt-Ke;if(Mn<0||Mn===1/0)return;Pe.setup(j,K,Re,Q,ze);let sn,nn=ie;if(ze!==null&&(sn=M.get(ze),nn=fe,nn.setIndex(sn)),j.isMesh)K.wireframe===!0?(Te.setLineWidth(K.wireframeLinewidth*fr()),nn.setMode(H.LINES)):nn.setMode(H.TRIANGLES);else if(j.isLine){let mi=K.linewidth;mi===void 0&&(mi=1),Te.setLineWidth(mi*fr()),j.isLineSegments?nn.setMode(H.LINES):j.isLineLoop?nn.setMode(H.LINE_LOOP):nn.setMode(H.LINE_STRIP)}else j.isPoints?nn.setMode(H.POINTS):j.isSprite&&nn.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(pn.get("WEBGL_multi_draw"))nn.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let mi=j._multiDrawStarts,Ye=j._multiDrawCounts,Ci=j._multiDrawCount,Zt=ze?M.get(ze).bytesPerElement:1,ro=ot.get(K).currentProgram.getUniforms();for(let gi=0;gi<Ci;gi++)ro.setValue(H,"_gl_DrawID",gi),nn.render(mi[gi]/Zt,Ye[gi])}else if(j.isInstancedMesh)nn.renderInstances(Ke,Mn,j.count);else if(Q.isInstancedBufferGeometry){let mi=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ye=Math.min(Q.instanceCount,mi);nn.renderInstances(Ke,Mn,Ye)}else nn.render(Ke,Mn)};function f1(A,B,Q,K){Y!==null&&A.isNodeMaterial&&Y.setObject(K,A),Sn===!0&&ae.setState(A,Q,!1),A.transparent===!0&&A.side===_i&&A.forceSinglePass===!1?(A.side=Li,A.needsUpdate=!0,Tc(A,B,K),A.side=Ea,A.needsUpdate=!0,Tc(A,B,K),A.side=_i):Tc(A,B,K)}this.compile=function(A,B,Q=null){Q===null&&(Q=A),Y!==null&&Y.renderStart(A,B,Q),R=se.get(Q),R.init(B),E.push(R),Q.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(R.pushLight(j),j.castShadow&&R.pushShadow(j))}),A!==Q&&A.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(R.pushLight(j),j.castShadow&&R.pushShadow(j))}),R.setupLights(),Y!==null&&Y.updateLights(R.state.lightsArray),hr=this.localClippingEnabled,Sn=ae.init(this.clippingPlanes,hr),Sn===!0&&ae.setGlobalState(this.clippingPlanes,B),Y!==null&&Se.render(R.state.shadowsArray,Q,B);let K=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ee=j.material;if(Ee)if(Array.isArray(Ee))for(let Xe=0;Xe<Ee.length;Xe++){let Re=Ee[Xe];f1(Re,Q,B,j),K.add(Re)}else f1(Ee,Q,B,j),K.add(Ee)}),R=E.pop(),Y!==null&&Y.renderEnd(),K},this.compileAsync=function(A,B,Q=null){let K=this.compile(A,B,Q);return new Promise(j=>{function Ee(){if(K.forEach(function(Xe){let ze=ot.get(Xe).currentProgram;(ze===void 0||ze.isReady())&&K.delete(Xe)}),K.size===0){j(A);return}setTimeout(Ee,10)}pn.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let zp=null;function cb(A){zp&&zp(A)}function d1(){io.stop()}function p1(){io.start()}let io=new rv;io.setAnimationLoop(cb),typeof self<"u"&&io.setContext(self),this.setAnimationLoop=function(A){zp=A,de.setAnimationLoop(A),A===null?io.stop():io.start()},de.addEventListener("sessionstart",d1),de.addEventListener("sessionend",p1),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;Y!==null&&Y.renderStart(A,B);let Q=de.enabled===!0&&de.isPresenting===!0,K=F!==null&&(re===null||Q)&&F.begin(k,re);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(B),B=de.getCamera()),A.isScene===!0&&A.onBeforeRender(k,A,B,re),R=se.get(A,E.length),R.init(B),R.state.textureUnits=yt.getTextureUnits(),E.push(R),dn.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?si.setFromArrayCamera(B):Ot.setFromProjectionMatrix(dn,mr,B.reversedDepth),hr=this.localClippingEnabled,Sn=ae.init(this.clippingPlanes,hr),C=Ae.get(A,x.length),C.init(),x.push(C),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Xe=k.xr.getDepthSensingMesh();Xe!==null&&Bp(Xe,B,-1/0,k.sortObjects)}Bp(A,B,0,k.sortObjects),C.finish(),Y!==null&&Y.updateLights(R.state.lightsArray),k.sortObjects===!0&&C.sort(rt,wn),ur=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ur&&qe.addToRenderList(C,A),this.info.autoReset===!0&&this.info.reset(),Sn===!0&&ae.beginShadows();let j=R.state.shadowsArray;if(Se.render(j,A,B),Sn===!0&&ae.endShadows(),(K&&F.hasRenderPass())===!1){let Xe=C.opaque,Re=C.transmissive;if(R.setupLights(),B.isArrayCamera){let ze=B.cameras;if(Re.length>0)for(let tt=0,ut=ze.length;tt<ut;tt++){let zt=ze[tt];g1(Xe,Re,A,zt)}ur&&qe.render(A);for(let tt=0,ut=ze.length;tt<ut;tt++){let zt=ze[tt];m1(C,A,zt,zt.viewport)}}else Re.length>0&&g1(Xe,Re,A,B),ur&&qe.render(A),m1(C,A,B)}re!==null&&Z===0&&(yt.updateMultisampleRenderTarget(re),yt.updateRenderTargetMipmap(re)),K&&F.end(k),A.isScene===!0&&A.onAfterRender(k,A,B),Pe.resetDefaultState(),X=-1,oe=null,E.pop(),E.length>0?(R=E[E.length-1],yt.setTextureUnits(R.state.textureUnits),Sn===!0&&ae.setGlobalState(k.clippingPlanes,R.state.camera)):R=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,Y!==null&&Y.renderEnd()};function Bp(A,B,Q,K){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)R.pushLight(A),A.castShadow&&R.pushShadow(A);else if(A.isSprite){let Xe=B.isArrayCamera?si:Ot;if(!A.frustumCulled||A.intersectsFrustum(Xe)){K&&ai.setFromMatrixPosition(A.matrixWorld).applyMatrix4(dn);let Re=ue.update(A),ze=A.material;ze.visible&&C.push(A,Re,ze,Q,ai.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Xe=B.isArrayCamera?si:Ot;if(!A.frustumCulled||A.intersectsFrustum(Xe)){let Re=ue.update(A),ze=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ai.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ai.copy(Re.boundingSphere.center)),ai.applyMatrix4(A.matrixWorld).applyMatrix4(dn)),Array.isArray(ze)){let tt=Re.groups;for(let ut=0,zt=tt.length;ut<zt;ut++){let Ke=tt[ut],kt=ze[Ke.materialIndex];kt&&kt.visible&&C.push(A,Re,kt,Q,ai.z,Ke,B)}}else ze.visible&&C.push(A,Re,ze,Q,ai.z,null,B)}}}let Ee=A.children;for(let Xe=0,Re=Ee.length;Xe<Re;Xe++)Bp(Ee[Xe],B,Q,K)}function m1(A,B,Q,K){let{opaque:j,transmissive:Ee,transparent:Xe}=A;R.setupLightsView(Q),Sn===!0&&ae.setGlobalState(k.clippingPlanes,Q),K&&Te.viewport(_e.copy(K)),j.length>0&&du(j,B,Q),Ee.length>0&&du(Ee,B,Q),Xe.length>0&&du(Xe,B,Q),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function g1(A,B,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[K.id]===void 0){let Ke=pn.has("EXT_color_buffer_half_float")||pn.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[K.id]=new Ki(1,1,{generateMipmaps:!0,type:Ke?Wr:ji,minFilter:xs,samples:Math.max(4,mn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let Ee=R.state.transmissionRenderTarget[K.id],Xe=K.viewport||_e;Ee.setSize(Xe.z*k.transmissionResolutionScale,Xe.w*k.transmissionResolutionScale);let Re=k.getRenderTarget(),ze=k.getActiveCubeFace(),tt=k.getActiveMipmapLevel();k.setRenderTarget(Ee),k.getClearColor(ne),be=k.getClearAlpha(),be<1&&k.setClearColor(16777215,.5),k.clear(),ur&&qe.render(Q);let ut=k.toneMapping;k.toneMapping=gs;let zt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),R.setupLightsView(K),Sn===!0&&ae.setGlobalState(k.clippingPlanes,K),du(A,Q,K),yt.updateMultisampleRenderTarget(Ee),yt.updateRenderTargetMipmap(Ee),pn.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let kt=0,Mn=B.length;kt<Mn;kt++){let sn=B[kt],{object:nn,geometry:mi,material:Ye,group:Ci}=sn;if(Ye.side===_i&&nn.layers.test(K.layers)){let Zt=Ye.side;Ye.side=Li,Ye.needsUpdate=!0,x1(nn,Q,K,mi,Ye,Ci),Ye.side=Zt,Ye.needsUpdate=!0,Ke=!0}}Ke===!0&&(yt.updateMultisampleRenderTarget(Ee),yt.updateRenderTargetMipmap(Ee))}k.setRenderTarget(Re,ze,tt),k.setClearColor(ne,be),zt!==void 0&&(K.viewport=zt),k.toneMapping=ut}function du(A,B,Q){let K=B.isScene===!0?B.overrideMaterial:null;for(let j=0,Ee=A.length;j<Ee;j++){let Xe=A[j],{object:Re,geometry:ze,group:tt}=Xe,ut=Xe.material;ut.allowOverride===!0&&K!==null&&(ut=K),Re.layers.test(Q.layers)&&x1(Re,B,Q,ze,ut,tt)}}function x1(A,B,Q,K,j,Ee){Y!==null&&j.isNodeMaterial&&Y.setObject(A,j),A.onBeforeRender(k,B,Q,K,j,Ee),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(k,B,Q,K,A,Ee),j.transparent===!0&&j.side===_i&&j.forceSinglePass===!1?(j.side=Li,j.needsUpdate=!0,k.renderBufferDirect(Q,B,K,j,A,Ee),j.side=Ea,j.needsUpdate=!0,k.renderBufferDirect(Q,B,K,j,A,Ee),j.side=_i):k.renderBufferDirect(Q,B,K,j,A,Ee),A.onAfterRender(k,B,Q,K,j,Ee)}function v1(A){let B=0;for(let Q of A)Q.texture!==null&&B++;return B}function Tc(A,B,Q){B.isScene!==!0&&(B=Xi);let K=ot.get(A),j=R.state.lights,Ee=R.state.shadowsArray,Xe=j.state.version,Re=le.getParameters(A,j.state,Ee,B,Q,R.state.lightProbeGridArray),ze=le.getProgramCacheKey(Re),tt=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,K.fog=B.fog;let ut=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=L.get(A.envMap||K.environment,ut),K.envMapRotation=K.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,tt===void 0&&(A.addEventListener("dispose",Tt),tt=new Map,K.programs=tt,K.programVariants=new Map);let zt=tt.get(ze);if(zt!==void 0){if(K.currentProgram===zt&&K.lightsStateVersion===Xe)return _1(A,Re),zt}else Re.uniforms=le.getUniforms(A),Y!==null&&A.isNodeMaterial&&Y.build(A,Q,Re),A.onBeforeCompile(Re,k),zt=le.acquireProgram(Re,ze),tt.set(ze,zt),K.uniforms=Re.uniforms;let Ke=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ke.clippingPlanes=ae.uniform),_1(A,Re),K.needsLights=db(A),K.lightsStateVersion=Xe,K.needsLights&&(Ke.ambientLightColor.value=j.state.ambient,Ke.sunLights.value=j.state.sun,Ke.sunLightShadows.value=j.state.sunShadow,Ke.directionalLights.value=j.state.directional,Ke.directionalLightShadows.value=j.state.directionalShadow,Ke.spotLights.value=j.state.spot,Ke.spotLightShadows.value=j.state.spotShadow,Ke.rectAreaLights.value=j.state.rectArea,Ke.ltc_1.value=j.state.rectAreaLTC1,Ke.ltc_2.value=j.state.rectAreaLTC2,Ke.pointLights.value=j.state.point,Ke.pointLightShadows.value=j.state.pointShadow,Ke.hemisphereLights.value=j.state.hemi,Ke.sunShadowMatrix.value=j.state.sunShadowMatrix,Ke.sunShadowCascade.value=j.state.sunShadowCascade,Ke.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ke.spotLightMatrix.value=j.state.spotLightMatrix,Ke.spotLightMap.value=j.state.spotLightMap,Ke.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=v1(R.state.lightProbeGridArray),K.currentProgram=zt,K.uniformsList=null,zt}function hb(A,B,Q,K,j){let Ee=ot.get(A),Xe=Ee.currentProgram.id+","+K+","+j,Re=Ee.programVariants.get(Xe);return Re===void 0?(Re=Tc(A,B,Q),Ee.programVariants.set(Xe,Re)):(Ee.currentProgram=Re,Ee.uniformsList=null,Ee.outputColorSpace=K,Ee.toneMapping=j),Re}function y1(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Ul.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function _1(A,B){let Q=ot.get(A);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function ub(A,B,Q,K,j){B.isScene!==!0&&(B=Xi),yt.resetTextureUnits();let Ee=B.fog,Xe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?B.environment:null,Re=re===null?k.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Dt.workingColorSpace,ze=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,tt=L.get(K.envMap||Xe,ze),ut=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,zt=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ke=!!Q.morphAttributes.position,kt=!!Q.morphAttributes.normal,Mn=!!Q.morphAttributes.color,sn=gs;K.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(sn=k.toneMapping);let nn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,mi=nn!==void 0?nn.length:0,Ye=ot.get(K),Ci=R.state.lights;if(Sn===!0&&(hr===!0||A!==oe)){let on=A===oe&&K.id===X;ae.setState(K,A,on)}let Zt=!1,ro=!1;K.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Ci.state.version||j.isBatchedMesh&&Ye.batching===!1||!j.isBatchedMesh&&Ye.batching===!0||j.isBatchedMesh&&Ye.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ye.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ye.instancing===!1||!j.isInstancedMesh&&Ye.instancing===!0||j.isSkinnedMesh&&Ye.skinning===!1||!j.isSkinnedMesh&&Ye.skinning===!0||j.isInstancedMesh&&Ye.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ye.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ye.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ye.instancingMorph===!1&&j.morphTexture!==null||Ye.envMap!==tt||K.fog===!0&&Ye.fog!==Ee||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ae.numPlanes||Ye.numIntersection!==ae.numIntersection)||Ye.vertexAlphas!==ut||Ye.vertexTangents!==zt||Ye.morphTargets!==Ke||Ye.morphNormals!==kt||Ye.morphColors!==Mn||Ye.morphTargetsCount!==mi||Ye.numLightProbeGrids!==v1(R.state.lightProbeGridArray)?Zt=!0:(Ye.outputColorSpace!==Re||Ye.toneMapping!==sn)&&(ro=!0):(Zt=!0,Ye.__version=K.version);let gi=Ye.currentProgram;(Zt===!0||ro===!0)&&(gi=ro===!0?hb(K,B,j,Re,sn):Tc(K,B,j),Y&&K.isNodeMaterial&&Y.onUpdateProgram(K,gi,Ye));let pu=!1,xa=!1,so=!1,qt=gi.getUniforms(),jn=Ye.uniforms;if(Te.useProgram(gi.program)&&(pu=!0,xa=!0,so=!0),K.id!==X&&(X=K.id,xa=!0),pu||oe!==A){Te.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),qt.setValue(H,"projectionMatrix",A.projectionMatrix),qt.setValue(H,"viewMatrix",A.matrixWorldInverse);let Wn=qt.map.cameraPosition;Wn!==void 0&&Wn.setValue(H,Nr.setFromMatrixPosition(A.matrixWorld)),mn.logarithmicDepthBuffer&&qt.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&qt.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),oe!==A&&(oe=A,xa=!0,so=!0)}if(Ye.needsLights&&(Ci.state.sunShadowMap.length>0&&qt.setValue(H,"sunShadowMap",Ci.state.sunShadowMap,yt),Ci.state.directionalShadowMap.length>0&&qt.setValue(H,"directionalShadowMap",Ci.state.directionalShadowMap,yt),Ci.state.spotShadowMap.length>0&&qt.setValue(H,"spotShadowMap",Ci.state.spotShadowMap,yt),Ci.state.pointShadowMap.length>0&&qt.setValue(H,"pointShadowMap",Ci.state.pointShadowMap,yt)),j.isSkinnedMesh){qt.setOptional(H,j,"bindMatrix"),qt.setOptional(H,j,"bindMatrixInverse");let on=j.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),qt.setValue(H,"boneTexture",on.boneTexture,yt))}j.isBatchedMesh&&(qt.setOptional(H,j,"batchingTexture"),qt.setValue(H,"batchingTexture",j._matricesTexture,yt),qt.setOptional(H,j,"batchingIdTexture"),qt.setValue(H,"batchingIdTexture",j._indirectTexture,yt),qt.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&qt.setValue(H,"batchingColorTexture",j._colorsTexture,yt));let Fr=Q.morphAttributes;if((Fr.position!==void 0||Fr.normal!==void 0||Fr.color!==void 0)&&U.update(j,Q,gi),(xa||Ye.receiveShadow!==j.receiveShadow)&&(Ye.receiveShadow=j.receiveShadow,qt.setValue(H,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&B.environment!==null&&(jn.envMapIntensity.value=B.environmentIntensity),jn.dfgLUT!==void 0&&(jn.dfgLUT.value=HT()),xa){if(qt.setValue(H,"toneMappingExposure",k.toneMappingExposure),Ye.needsLights&&fb(jn,so),Ee&&K.fog===!0&&we.refreshFogUniforms(jn,Ee),we.refreshMaterialUniforms(jn,K,xe,ke,R.state.transmissionRenderTarget[A.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let on=_,Wn=0;for(let rs of R.state.lightProbeGridArray)rs.texture!==null&&(on.textures[Wn]=rs.texture,on.min[Wn]=rs.boundingBox.min,on.max[Wn]=rs.boundingBox.max,on.resolution[Wn]=rs.resolution,on.intensity[Wn]=rs.intensity,Wn++);for(let rs in on)on[rs].length=Wn;jn.probesSH.value=on.textures,jn.probesMin.value=on.min,jn.probesMax.value=on.max,jn.probesResolution.value=on.resolution,jn.probesIntensity.value=on.intensity}Ul.upload(H,y1(Ye),jn,yt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ul.upload(H,y1(Ye),jn,yt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&qt.setValue(H,"center",j.center),qt.setValue(H,"modelViewMatrix",j.modelViewMatrix),qt.setValue(H,"normalMatrix",j.normalMatrix),qt.setValue(H,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let on=K.uniformsGroups;for(let Wn=0,rs=on.length;Wn<rs;Wn++){let w1=on[Wn];De.update(w1,gi),De.bind(w1,gi)}}return gi}function fb(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function db(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(A,B,Q){let K=ot.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ot.get(A.texture).__webglTexture=B,ot.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let Q=ot.get(A);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Q=0){re=A,$=B,Z=Q;let K=null,j=!1,Ee=!1;if(A){let Re=ot.get(A);if(Re.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(H.FRAMEBUFFER,Re.__webglFramebuffer),_e.copy(A.viewport),Ie.copy(A.scissor),ht=A.scissorTest,Te.viewport(_e),Te.scissor(Ie),Te.setScissorTest(ht),X=-1;return}else if(Re.__webglFramebuffer===void 0)yt.setupRenderTarget(A);else if(Re.__hasExternalTextures)yt.rebindTextures(A,ot.get(A.texture).__webglTexture,ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ut=A.depthTexture;if(Re.__boundDepthTexture!==ut){if(ut!==null&&ot.has(ut)&&(A.width!==ut.image.width||A.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(A)}}let ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ee=!0);let tt=ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(tt[B])?K=tt[B][Q]:K=tt[B],j=!0):A.samples>0&&yt.useMultisampledRTT(A)===!1?K=ot.get(A).__webglMultisampledFramebuffer:Array.isArray(tt)?K=tt[Q]:K=tt,_e.copy(A.viewport),Ie.copy(A.scissor),ht=A.scissorTest}else _e.copy(it).multiplyScalar(xe).round(),Ie.copy(Yt).multiplyScalar(xe).round(),ht=tn;if(Q!==0&&(K=P),Te.bindFramebuffer(H.FRAMEBUFFER,K)&&Te.drawBuffers(A,K),Te.viewport(_e),Te.scissor(Ie),Te.setScissorTest(ht),j){let Re=ot.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,Re.__webglTexture,Q)}else if(Ee){let Re=B;for(let ze=0;ze<A.textures.length;ze++){let tt=ot.get(A.textures[ze]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ze,tt.__webglTexture,Q,Re)}}else if(A!==null&&Q!==0){let Re=ot.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Re.__webglTexture,Q)}X=-1};function b1(A){let B=ot.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=mn.textureFormatReadable(A.format),B.__typeReadable=mn.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Q,K,j,Ee,Xe,Re=0){if(!(A&&A.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe]),Array.isArray(ze)&&(ze=ze[0]),ze){let tt=Te.getBoundFramebuffer(H.READ_FRAMEBUFFER);Te.bindFramebuffer(H.READ_FRAMEBUFFER,ze);try{let ut=A.textures[Re],zt=ut.format,Ke=ut.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Re);let kt=b1(ut);if(kt.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-K&&Q>=0&&Q<=A.height-j&&H.readPixels(B,Q,K,j,ve.convert(zt),ve.convert(Ke),Ee)}finally{Te.bindFramebuffer(H.READ_FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(A,B,Q,K,j,Ee,Xe,Re=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe]),Array.isArray(ze)&&(ze=ze[0]),ze)if(B>=0&&B<=A.width-K&&Q>=0&&Q<=A.height-j){let tt=Te.getBoundFramebuffer(H.READ_FRAMEBUFFER);Te.bindFramebuffer(H.READ_FRAMEBUFFER,ze);let ut=A.textures[Re],zt=ut.format,Ke=ut.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Re);let kt=b1(ut);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Mn),H.bufferData(H.PIXEL_PACK_BUFFER,Ee.byteLength,H.STREAM_READ),H.readPixels(B,Q,K,j,ve.convert(zt),ve.convert(Ke),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(H.READ_FRAMEBUFFER,tt);let sn=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Px(H,sn,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Mn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ee),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Mn),H.deleteSync(sn),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Q=0){let K=Math.pow(2,-Q),j=Math.floor(A.image.width*K),Ee=Math.floor(A.image.height*K),Xe=B!==null?B.x:0,Re=B!==null?B.y:0;yt.setTexture2D(A,0),Te.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Q,0,0,Xe,Re,j,Ee),Te.unbindTexture()},this.copyTextureToTexture=function(A,B,Q=null,K=null,j=0,Ee=0){let Xe,Re,ze,tt,ut,zt,Ke,kt,Mn,sn=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(Q!==null)Xe=Q.max.x-Q.min.x,Re=Q.max.y-Q.min.y,ze=Q.isBox3?Q.max.z-Q.min.z:1,tt=Q.min.x,ut=Q.min.y,zt=Q.isBox3?Q.min.z:0;else{let qt=Math.pow(2,-j);Xe=Math.floor(A.width*qt),Re=Math.floor(A.height*qt),A.isDataArrayTexture?ze=sn.depth:A.isData3DTexture?ze=Math.floor(sn.depth*qt):ze=1,tt=0,ut=0,zt=0}K!==null?(Ke=K.x,kt=K.y,Mn=K.z):(Ke=0,kt=0,Mn=0);let nn=ve.convert(B.format),mi=ve.convert(B.type),Ye;B.isData3DTexture?(yt.setTexture3D(B,0),Ye=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(yt.setTexture2DArray(B,0),Ye=H.TEXTURE_2D_ARRAY):(yt.setTexture2D(B,0),Ye=H.TEXTURE_2D),Te.activeTexture(H.TEXTURE0),Te.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),Te.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Te.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let Ci=Te.getParameter(H.UNPACK_ROW_LENGTH),Zt=Te.getParameter(H.UNPACK_IMAGE_HEIGHT),ro=Te.getParameter(H.UNPACK_SKIP_PIXELS),gi=Te.getParameter(H.UNPACK_SKIP_ROWS),pu=Te.getParameter(H.UNPACK_SKIP_IMAGES);Te.pixelStorei(H.UNPACK_ROW_LENGTH,sn.width),Te.pixelStorei(H.UNPACK_IMAGE_HEIGHT,sn.height),Te.pixelStorei(H.UNPACK_SKIP_PIXELS,tt),Te.pixelStorei(H.UNPACK_SKIP_ROWS,ut),Te.pixelStorei(H.UNPACK_SKIP_IMAGES,zt);let xa=A.isDataArrayTexture||A.isData3DTexture,so=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let qt=ot.get(A),jn=ot.get(B),Fr=ot.get(qt.__renderTarget),on=ot.get(jn.__renderTarget);Te.bindFramebuffer(H.READ_FRAMEBUFFER,Fr.__webglFramebuffer),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let Wn=0;Wn<ze;Wn++)xa&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ot.get(A).__webglTexture,j,zt+Wn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ot.get(B).__webglTexture,Ee,Mn+Wn)),H.blitFramebuffer(tt,ut,tt+Xe,ut+Re,Ke,kt,Ke+Xe,kt+Re,H.DEPTH_BUFFER_BIT,H.NEAREST);Te.bindFramebuffer(H.READ_FRAMEBUFFER,null),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||ot.has(A)){let qt=ot.get(A),jn=ot.get(B);Te.bindFramebuffer(H.READ_FRAMEBUFFER,z),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,G);for(let Fr=0;Fr<ze;Fr++)xa?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.__webglTexture,j,zt+Fr):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,qt.__webglTexture,j),so?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,jn.__webglTexture,Ee,Mn+Fr):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,jn.__webglTexture,Ee),j!==0?H.blitFramebuffer(tt,ut,tt+Xe,ut+Re,Ke,kt,Ke+Xe,kt+Re,H.COLOR_BUFFER_BIT,H.NEAREST):so?H.copyTexSubImage3D(Ye,Ee,Ke,kt,Mn+Fr,tt,ut,Xe,Re):H.copyTexSubImage2D(Ye,Ee,Ke,kt,tt,ut,Xe,Re);Te.bindFramebuffer(H.READ_FRAMEBUFFER,null),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else so?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Ye,Ee,Ke,kt,Mn,Xe,Re,ze,nn,mi,sn.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Ye,Ee,Ke,kt,Mn,sn.width,sn.height,ze,nn,sn.data):H.texSubImage3D(Ye,Ee,Ke,kt,Mn,Xe,Re,ze,nn,mi,sn):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ee,Ke,kt,Xe,Re,nn,mi,sn.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ee,Ke,kt,sn.width,sn.height,nn,sn.data):H.texSubImage2D(H.TEXTURE_2D,Ee,Ke,kt,Xe,Re,nn,mi,sn);Te.pixelStorei(H.UNPACK_ROW_LENGTH,Ci),Te.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Zt),Te.pixelStorei(H.UNPACK_SKIP_PIXELS,ro),Te.pixelStorei(H.UNPACK_SKIP_ROWS,gi),Te.pixelStorei(H.UNPACK_SKIP_IMAGES,pu),Ee===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Ye),Te.unbindTexture()},this.initRenderTarget=function(A){ot.get(A).__webglFramebuffer===void 0&&yt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?yt.setTextureCube(A,0):A.isData3DTexture?yt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?yt.setTexture2DArray(A,0):yt.setTexture2D(A,0),Te.unbindTexture()},this.resetState=function(){$=0,Z=0,re=null,Te.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var er=Uint8Array,zl=Uint16Array,GT=Int32Array,mv=new er([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),gv=new er([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),WT=new er([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),xv=function(n,e){for(var t=new zl(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new GT(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},vv=xv(mv,2),yv=vv.b,qT=vv.r;yv[28]=258,qT[258]=28;var _v=xv(gv,0),XT=_v.b,oP=_v.r,d0=new zl(32768);for(Jt=0;Jt<32768;++Jt)Xs=(Jt&43690)>>1|(Jt&21845)<<1,Xs=(Xs&52428)>>2|(Xs&13107)<<2,Xs=(Xs&61680)>>4|(Xs&3855)<<4,d0[Jt]=((Xs&65280)>>8|(Xs&255)<<8)>>1;var Xs,Jt,oh=(function(n,e,t){for(var i=n.length,r=0,s=new zl(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new zl(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new zl(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=e-n[r],f=a[n[r]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[d0[f]>>l]=c}else for(o=new zl(i),r=0;r<i;++r)n[r]&&(o[r]=d0[a[n[r]-1]++]>>15-n[r]);return o}),lh=new er(288);for(Jt=0;Jt<144;++Jt)lh[Jt]=8;var Jt;for(Jt=144;Jt<256;++Jt)lh[Jt]=9;var Jt;for(Jt=256;Jt<280;++Jt)lh[Jt]=7;var Jt;for(Jt=280;Jt<288;++Jt)lh[Jt]=8;var Jt,bv=new er(32);for(Jt=0;Jt<32;++Jt)bv[Jt]=5;var Jt;var YT=oh(lh,9,1);var ZT=oh(bv,5,1),u0=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},qr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},f0=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},JT=function(n){return(n+7)/8|0},KT=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new er(n.subarray(e,t))};var $T=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Xr=function(n,e,t){var i=new Error(e||$T[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Xr),!t)throw i;return i},jT=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new er(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new er(r*3));var c=function(it){var Yt=t.length;if(it>Yt){var tn=new er(Math.max(Yt*2,it));tn.set(t),t=tn}},u=e.f||0,f=e.p||0,h=e.b||0,d=e.l,p=e.d,v=e.m,m=e.n,g=r*8;do{if(!d){u=qr(n,f,1);var S=qr(n,f+1,3);if(f+=3,S)if(S==1)d=YT,p=ZT,v=9,m=5;else if(S==2){var R=qr(n,f,31)+257,x=qr(n,f+10,15)+4,E=R+qr(n,f+5,31)+1;f+=14;for(var F=new er(E),k=new er(19),O=0;O<x;++O)k[WT[O]]=qr(n,f+O*3,7);f+=x*3;for(var Y=u0(k),P=(1<<Y)-1,z=oh(k,Y,1),O=0;O<E;){var G=z[qr(n,f,P)];f+=G&15;var I=G>>4;if(I<16)F[O++]=I;else{var $=0,Z=0;for(I==16?(Z=3+qr(n,f,3),f+=2,$=F[O-1]):I==17?(Z=3+qr(n,f,7),f+=3):I==18&&(Z=11+qr(n,f,127),f+=7);Z--;)F[O++]=$}}var re=F.subarray(0,R),X=F.subarray(R);v=u0(re),m=u0(X),d=oh(re,v,1),p=oh(X,m,1)}else Xr(1);else{var I=JT(f)+4,_=n[I-4]|n[I-3]<<8,C=I+_;if(C>r){l&&Xr(0);break}o&&c(h+_),t.set(n.subarray(I,C),h),e.b=h+=_,e.p=f=C*8,e.f=u;continue}if(f>g){l&&Xr(0);break}}o&&c(h+131072);for(var oe=(1<<v)-1,_e=(1<<m)-1,Ie=f;;Ie=f){var $=d[f0(n,f)&oe],ht=$>>4;if(f+=$&15,f>g){l&&Xr(0);break}if($||Xr(2),ht<256)t[h++]=ht;else if(ht==256){Ie=f,d=null;break}else{var ne=ht-254;if(ht>264){var O=ht-257,be=mv[O];ne=qr(n,f,(1<<be)-1)+yv[O],f+=be}var Be=p[f0(n,f)&_e],ke=Be>>4;Be||Xr(3),f+=Be&15;var X=XT[ke];if(ke>3){var be=gv[ke];X+=f0(n,f)&(1<<be)-1,f+=be}if(f>g){l&&Xr(0);break}o&&c(h+131072);var xe=h+ne;if(h<X){var rt=s-X,wn=Math.min(X,xe);for(rt+h<0&&Xr(3);h<wn;++h)t[h]=i[rt+h]}for(;h<xe;++h)t[h]=t[h-X]}}e.l=d,e.p=Ie,e.b=h,e.f=u,d&&(u=1,e.m=v,e.d=p,e.n=m)}while(!u);return h!=t.length&&a?KT(t,0,h):t.subarray(0,h)};var QT=new er(0);var eA=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Xr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},tA=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function cd(n,e){var t=eA(n);return t+8>n.length&&Xr(6,"invalid gzip data"),jT(n.subarray(t,-8),{i:2},e&&e.out||new er(tA(n)),e&&e.dictionary)}var nA=typeof TextDecoder<"u"&&new TextDecoder,iA=0;try{nA.decode(QT,{stream:!0}),iA=1}catch{}var rA="?v=a3fb0caf23";async function yr(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n+rA,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let c=await a.blob();return clearTimeout(r),c}let o=[],l=a.body.getReader();for(;;){let{done:c,value:u}=await l.read();if(c)break;s(),o.push(u)}return clearTimeout(r),new Blob(o,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(o=>setTimeout(o,500*t))}}}function ch(n,e=()=>location.reload()){let t=document.querySelector("#load");t.classList.remove("gone"),t.innerHTML=`<p>${n}</p>`,t.style.pointerEvents="auto",t.onclick=e}Dt.enabled=!1;var Ys=document.querySelector("canvas"),Pn=(()=>{try{return new ad({canvas:Ys,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw ch("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();Pn.outputColorSpace=fo;var Ze=new Nc,ee=new Ii(66,.5,.012,60);ee.rotation.order="YXZ";Ze.add(ee);var gn=(n=0,e=0,t=0)=>new V(n,e,t),Ue={lamp:{value:gn()},corr:{value:gn()},moon:{value:gn()},tube:{value:gn()},spill:{value:gn()},amb:{value:gn()},lampAt:{value:gn(1.162,1.07,.292)},torchAt:{value:gn()},torchTo:{value:gn(0,0,-1)},torch:{value:0},medicAt:{value:gn()},medicTo:{value:gn(0,0,-1)},medic:{value:0},time:{value:0},eye:{value:gn()},feet:{value:new V(-3,-3,0)},gap:{value:0},sil:{value:new V(9,0,.1)},glow:{value:gn(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},own:{value:0},dawn:{value:0},away:{value:gn(1,1,0)},res:{value:new V(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},hd=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform vec3 medicAt,medicTo;uniform float medic;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare,own;
`,ud=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.22,.86,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.052-.03*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,fd=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,sA=`precision highp float;in vec3 position,normal;in vec2 uv,ao;in vec4 skinIndex,skinWeight,eyes;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform mat4 bones[37];uniform vec3 look;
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
N=mat3(modelMatrix)*(mat3(b)*n);T=uv;S=vec4(.8,.1,0.,1.);AO=ao;EY=eyes;gl_Position=projectionMatrix*viewMatrix*q;}`,Sv=`
float roadNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  vec4 t=fract(sin(dot(i,vec2(13.7,51.3))+vec4(0.,13.7,51.3,65.))*43513.);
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
}`,Mv=hd+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+ud+Sv+`
#ifdef REAL
uniform sampler2D tNor,tGrain;
float hash1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash1(i),hash1(i+vec2(1.,0.)),f.x),mix(hash1(i+vec2(0.,1.)),hash1(i+1.),f.x),f.y);}
// one drop at a time in every hand's breadth of water: a ring that opens and is gone
vec2 ripple(vec2 p,float k){vec2 i=floor(p*k),f=fract(p*k)-.5;float s=hash1(i),t=fract(time*(.9+s*.5)+s*7.);vec2 c=vec2(hash1(i+3.1+floor(time*(.9+s*.5)+s*7.)),hash1(i+9.7+floor(time*(.9+s*.5)+s*7.)))*.4-.2;vec2 d=f-c;float l=length(d),w=(l-t*.30)*42.;return d/max(l,.01)*sin(w)*exp(-w*w*.10)*(1.-t);}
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
#ifdef FOLK
in vec4 EY;in vec2 AO;in vec3 R;
uniform sampler2D tNor;uniform vec3 tone;uniform vec2 aim;uniform float soaked,bump,lidded;uniform vec3 shorn,tan_;
float hash2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85);}
#define BOOT .302
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash2(i),hash2(i+vec2(1.,0.)),f.x),mix(hash2(i+vec2(0.,1.)),hash2(i+1.),f.x),f.y);}
// Where the hair stops: low in front of the ears, over them, and down to the nape. p: his head at rest.
float scalp(vec3 p){float z=p.z,ax=abs(p.x);float f=mix(1.612,1.640,smoothstep(-.050,-.018,z));f=mix(f,1.650,smoothstep(-.010,.012,z));f=mix(f,1.692,smoothstep(.018,.034,z));f=mix(f,1.670,smoothstep(.060,.070,z));f=mix(f,1.712,smoothstep(.078,.096,z));f=mix(f,1.733-.08*max(0.,ax-.030),smoothstep(.100,.126,z));return p.y-f+.007*(nz(p.xy*240.+p.z*190.)-.5)+.007*(nz(p.zy*620.+p.x*500.)-.5);}
#ifdef SHELL
uniform float shell;
#endif
// an eye is drawn, not modelled: the ball turns, the lids and the light stay where they are
vec3 eyeball(vec2 p,out float spark){
  float r=length(p),px=max(fwidth(r),.004);vec2 q=p+aim;float a=atan(p.y,p.x);const float RI=.455,PU=.21;
  float veins=smoothstep(.52,.78,nz(vec2(a*5.5,r*5.))*.6+nz(vec2(a*17.+3.2*r,r*11.))*.5)*smoothstep(.40,.95,r);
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
float skin=0.,ball=0.,spark=0.;
#ifdef FOLK
  vec3 tn=texture(tNor,T).rgb;vec3 tc=texture(tCol,T).rgb,alb;float rough,det,kind;
  {vec3 q0=cross(dFdy(P),n),q1=cross(n,dFdx(P));vec2 s0=dFdx(T),s1=dFdy(T);vec3 tg=q0*s0.x+q1*s1.x,bt=q0*s0.y+q1*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float k=dm==0.?0.:inversesqrt(dm);vec2 m=(tn.xy*2.-1.)*bump;
   if(EY.z<.5)n=normalize(tg*(m.x*k)-bt*(m.y*k)+n*sqrt(max(.1,1.-dot(m,m))));}
#ifdef HEAD_
  float gum=step(.1,EY.w)*step(EY.w,.24),crop=step(.24,EY.w);ball=step(.5,EY.z);skin=1.-ball-gum;alb=tc*tc;{float hair=max(crop,1.-smoothstep(.10,.42,dot(tc*tc,vec3(.4,.4,.2))/dot(tone*tone,vec3(.4,.4,.2))));alb=mix(alb,min(alb,shorn),crop);alb*=mix(vec3(1.),tan_,skin*(1.-hair));rough=mix(mix(.60,.44,soaked),.86,hair*(1.-ball)*(1.-gum));n=normalize(mix(n,normalize(N)*(gl_FrontFacing||crop>.5?1.:-1.),crop>.5?1.:max(.35,hair*.8)*(1.-ball)));}det=.10;kind=0.;
  {float hs=scalp(R),hm=smoothstep(-.004,.006,hs)*(1.-gum)*(1.-ball)*step(1.55,R.y);
#ifdef SHELL
   vec3 hc=R*vec3(620.,620.,620.)+vec3(nz(R.xy*90.),nz(R.yz*90.),nz(R.zx*90.))*2.4;vec3 hi=floor(hc);float len=(.35+.65*hash2(hi.xy+hi.z*17.3))*smoothstep(-.003,.022,hs);if(ball+gum>.5||len<shell||hs<-.003)discard;alb=shorn*(.30+1.05*shell)*(.7+.6*hash2(hi.zy+hi.x*3.7));rough=.62;det=0.;skin=0.;n=normalize(normalize(N)+(fract(vec3(hash2(hi.xy),hash2(hi.yz),hash2(hi.zx)))-.5)*.9);
#else
   vec3 bare=max(alb,tone*tone*tan_*.80);alb=mix(mix(alb,bare,max(step(.001,R.y-1.62)*crop,smoothstep(.040,.052,abs(R.x))*smoothstep(1.655,1.675,R.y)*smoothstep(.070,.084,R.z)*smoothstep(.135,.115,R.z))),shorn*.55,hm*.94);rough=mix(rough,.85,hm);skin*=1.-hm*.9;
   // pores, and the grease on a forehead and a nose in the wet
   float po=nz(R.xy*900.+R.z*700.),pq=nz(R.zy*520.+R.x*430.);alb*=1.+(po-.5)*.16*skin;rough=mix(rough,mix(.46,.34,soaked)+.22*pq,skin*.8);n=normalize(n+(vec3(po,pq,nz(R.xz*760.))-.5)*.085*skin);
   alb=mix(vec3(dot(alb,vec3(.3,.55,.15))),alb,mix(1.,.86,skin));
#endif
  }
  if(ball>.5){alb=eyeball(EY.xy*1.5,spark);rough=.25;det=0.;}
#else
  skin=smoothstep(.2,.4,tn.b)*smoothstep(.8,.6,tn.b);float hem=R.y-BOOT-.006*sin(atan(R.z-.01,abs(R.x)-.10)*5.)*step(R.y,.45),boot=max(smoothstep(.75,.95,tn.b)*step(R.y,BOOT+.03),smoothstep(.0015,-.0015,hem));alb=mix(tc*tc,tc*tc*4.*tone*tone*tan_,skin);kind=1.-skin-boot;kind=kind>.5?1.:0.;det=mix(1.,.10,max(skin,boot));rough=mix(mix(.92,.80,soaked),mix(.58,.44,soaked),max(skin,boot));
  {float low=smoothstep(.0015,-.0015,hem);alb=mix(alb,vec3(.0125,.012,.0115)*(.75+.6*nz(R.xy*70.)),low*step(.5,1.-skin));alb*=1.-.62*exp(-max(0.,hem)*70.)*(1.-low);if(R.y>.6)alb*=1.;}   // trousers bloused over the boots, with their own shadow
  alb*=mix(1.,.62,soaked*(1.-skin));alb*=mix(1.,.82,kind);
  if(skin>.3){float po=nz(R.xy*620.+R.z*500.),pq=nz(R.zy*150.+R.x*130.);alb=mix(vec3(dot(alb,vec3(.3,.55,.15))),alb,.84)*(.90+.20*pq)*(.94+.12*po);rough=mix(.52,.40,soaked)+.24*pq;n=normalize(n+(vec3(po,pq,nz(R.xz*540.))-.5)*.10);}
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
  if(kind>2.5&&kind<3.5)h=mix(h,texture(tGrain,uvd*1.1).r,.55);else if(kind>3.5)h=kind<4.5?texture(tGrain,O.xz*.95).g:texture(tGrain,O.xz*1.35).b;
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
  float tint=texture(tDet,grain*1.6).r-.5;
  alb*=vec3(1.05,1.,.95)+vec3(.24,.39,.43)*tint+.18*(pores.r-.5);
  rough=.59+.18*pores.b;det=.065;h=pores.r;
#endif
  float near=smoothstep(7.,1.,dist)*smoothstep(.07,.36,dist);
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
      float gravel=texture(tGrain,P.xz*3.7).g;
      alb*=mix(.65,1.42,gravel)*(1.-.32*rut);
      pud=max(pud,rut*smoothstep(.36,.55,lo+.11*(gravel-.5)));
    }
    vec2 rp=ripple(P.xz,7.)+ripple(P.xz+4.3,11.)*.7;alb*=mix(1.,.30,pud)*mix(1.,.62,smoothstep(.42,.62,lo)*step(3.5,kind));rough=mix(rough,.10,pud);bn=normalize(mix(bn,normalize(vec3(rp.x*.16,1.,rp.y*.16)),pud));}
#endif
#ifdef REAL
  // the drain in flood: brown water going past fast, with whatever it has picked up
  if(P.y<-1.34&&N0.y>.8){vec2 w=vec2(P.x*3.2,P.z*1.3-time*2.6);float e=.04,a0=vn(w)+.5*vn(w*2.7+vec2(0.,-time*1.9))+.25*vn(w*6.1),a1=vn(w+vec2(e,0.))+.5*vn((w+vec2(e,0.))*2.7+vec2(0.,-time*1.9))+.25*vn((w+vec2(e,0.))*6.1),a2=vn(w+vec2(0.,e))+.5*vn((w+vec2(0.,e))*2.7+vec2(0.,-time*1.9))+.25*vn((w+vec2(0.,e))*6.1);
    bn=normalize(vec3((a0-a1)*5.,1.,(a0-a2)*3.));float foam=smoothstep(1.16,1.42,a0+.18*vn(w*17.));alb=mix(vec3(.050,.036,.022),vec3(.30,.27,.21),foam);rough=mix(.10,.8,foam);pud=1.-foam;det=0.;}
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
  float cave=mix(tn.b,1.,ball);l1*=cave;l2*=cave;ao*=cave;front*=cave;
#endif
#endif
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
  spot*=own>.5?.55:.30;irr*=.72;
#endif
#ifdef HUT
  // your own torch falls off slower, or the rain would eat it before the hut
  if(own>.5) spot*=(1.+d2*.075)*mix(.30,1.,smoothstep(.945,.99,c)); else if(torchAt.y>.9) spot*=mix(.025,14.*smoothstep(.993,.999,c),smoothstep(3.,7.,-P.z));
#endif
  
#ifdef FOLK
  spot*=front;
#endif
  irr+=vec3(1.,.86,.62)*spot*lam(dot(bn,L),skin)/(d2*.55+.35);
#ifdef HUT
  // the medic's lamp, colder than yours
  if(medic>.004){vec3 M=medicAt-P;float m2=dot(M,M);M*=inversesqrt(m2);float mc=dot(-M,medicTo);
    irr+=vec3(.74,.88,1.)*medic*(smoothstep(.955,.988,mc)+.07*smoothstep(.75,.96,mc))*lam(dot(bn,M),skin)/(m2*.30+.35);}
#endif
  vec3 col=alb*irr;
#ifdef FOLK
  col+=spark*ball*vec3(.80,.92,.88)*(.004+.45*(1.-exp(-dot(irr,vec3(.333))*2.2)))*lidded;
#endif
#ifdef RANGE_VISITOR
  float rim=pow(1.-clamp(dot(n,V),0.,1.),2.);
  col=min(col*.095,vec3(.018,.023,.028))+flash*vec3(.55,.72,1.)*(.004+.105*rim);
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
  o=vec4(grade(col*gain),1.);}`,aA=hd+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+ud+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,oA=hd+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+ud+Sv+`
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
  else if(side < -1.5){
    // Distant canopy, then broken crowns with gaps below the branches.
    float angle=atan(d.x,d.z);
    vec2 q=vec2(angle*9.,el);
    float leaf=ns(q*15.)*.32+ns(q*38.)*.15;
    float farEdge=.62+.85*n1(q.x*1.3)+leaf;
    vec3 fog=vec3(.006,.010,.016)+flash*vec3(.14,.17,.22);
    c=mix(c*.63,fog,1.-smoothstep(farEdge-.06,farEdge+.06,el));
    float tree=q.x*.81+.14*sin(q.x*1.71);
    float cell=floor(tree),seed=h(cell);
    float trunk=abs(fract(tree)-.28-.44*seed-.047*el*sin(cell));
    float height=.58+seed*1.48;
    float crown=length(vec2(trunk,(el-height)*.71))-.16-.19*h(cell+14.)-leaf;
    float mask=max(1.-smoothstep(-.02,.02,crown),(1.-smoothstep(.023,.045,trunk))*step(el,height));
    c=mix(c,fog*(.21+.28*leaf),max(mask,1.-smoothstep(.0,.38,el-leaf)));
    // Past the end of the baked ground, continue the road to the mist.
    if(eye.x>6. && d.y<-.015 && d.x>0.){
      c=roadSurface(d,c);
    }
  }
  else c=mix(c*.5,vec3(.006,.009,.010),smoothstep(t1+.5,t1+.3,el))+corr*.004;
  float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.7;vec2 r=vec2(az*k*7.+el*.35*k,el*.9*k+time*(9.+3.*float(i)));vec2 id=floor(vec2(r.x*2.4,r.y*.55+h(floor(r.x*2.4))*9.));float x=abs(fract(r.x*2.4)-.5);a+=step(.86,h(id.x*3.+id.y*17.+float(i)))*smoothstep(.10,.0,x)*(.5+.5*fract(r.y*.55));}
  a*=step(-1.5,side);   // out at the hut the rain is hung nearer than the sky
  c+=a*(vec3(.02,.026,.034)*(moon.b*.4+.1)+corr*(side>0.?0.:.018)+vec3(.12,.15,.2)*flash);
  o=vec4(grade(c),1.);}`,uh=n=>{let e={};for(let t in Ue)e[t]=Ue[t];return Object.assign(e,n)};function yn({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:o,out:l=n==="C",hut:c="DEGQ".includes(n||"-"),gain:u=1,probe:f=[.1,.1,.3]}){let h={};["A","B","C"].includes(n)&&(h.ROOM=1),i&&(h.FLOOR=1),r&&(h.FIG=1),s&&(h.VCOL=1),a&&(h.PIC=1),o&&(h.MORPH=1),l&&(h.OUT=1),c&&(h.HUT=1),n==="Q"&&(h.HFIG=1),(n==="D"||n==="E")&&(h.REAL=1),n==="G"&&(h.BLADE=1);let d=hh[n]||{};return new ps({glslVersion:qs,vertexShader:fd,fragmentShader:Mv,defines:h,side:_i,uniforms:uh({tCol:{value:e||d.col||null},tNor:{value:d.nor||null},tGrain:{value:d.grain||null},tL1:{value:d.l1||null},tL2:{value:d.l2||null},live:{value:t},gain:{value:u},pic:{value:0},blend:{value:0},probe:{value:gn(...f)}})})}function Tv({tex:n,nor:e,head:t,hut:i,bones:r,tone:s,look:a,grin:o=0}){let l={FOLK:1};return t&&(l.HEAD_=1),i&&(l.HUT=l.HFIG=1),new ps({glslVersion:qs,vertexShader:sA,fragmentShader:Mv,defines:l,side:_i,uniforms:uh({tCol:{value:n},tNor:{value:e},tL1:{value:null},tL2:{value:null},live:{value:1},gain:{value:1},pic:{value:0},probe:{value:gn(.1,.1,.42)},bones:{value:r},tone:{value:s},look:{value:a},aim:{value:new At},grin:{value:o},soaked:{value:0},bump:{value:1},lidded:{value:1},shorn:{value:s.x>.55?gn(.105,.074,.055):gn(.026,.02,.016)},tan_:{value:s.x>.55?gn(1,1,1):gn(.74,.7,.68)}})})}function Av(n,e){let t=n.clone();return t.uniforms={...n.uniforms,shell:{value:e}},t.defines={...n.defines,SHELL:1},t}var Ev=n=>p0(n),lA=()=>new ps({glslVersion:qs,vertexShader:fd,fragmentShader:aA,side:_i,uniforms:uh({})}),fh=n=>new ps({glslVersion:qs,vertexShader:fd,fragmentShader:oA,side:_i,uniforms:uh({side:{value:n}})}),Tn=(n,e={},t={})=>new ps({glslVersion:qs,vertexShader:fd,fragmentShader:hd+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+ud+n,side:_i,uniforms:uh(e),...t}),hh={};function bo(n,e){return yr(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new li(t);return i.flipY=!1,i.colorSpace=vr,i.anisotropy=4,i.needsUpdate=!0,i})}function Rv(n){let e=new Sa(n);return e.colorSpace=vr,e.anisotropy=8,e.minFilter=xs,e}function cA(){let e=new Uint8Array(1048576),t=(()=>{let u=7;return()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296})(),i=u=>{let f=Float32Array.from({length:u*u},t);return(h,d,p=u)=>{h*=u,d*=p;let v=Math.floor(h),m=Math.floor(d),g=h-v,S=d-m;g=g*g*(3-2*g),S=S*S*(3-2*S);let I=(_,C)=>f[(_%u+u)%u+(C%p+p)%p*u];return(I(v,m)*(1-g)+I(v+1,m)*g)*(1-S)+(I(v,m+1)*(1-g)+I(v+1,m+1)*g)*S}},r=i(8),s=i(31),a=i(97),o=i(211),l=i(256);for(let u=0,f=0;u<512;u++)for(let h=0;h<512;h++,f+=4){let d=h/512,p=u/512,v=s(d,p)*.16+a(d,p)*.4+o(d,p)*.44;e[f]=255*Math.min(1,Math.max(0,.5+(v-.5)*1.5+(r(d,p)-.5)*.1));let m=Math.sin(h*Math.PI/2+(u>>1)%2*1.57)*.22+Math.sin(u*Math.PI/2)*.22;e[f+1]=255*Math.min(1,Math.max(0,.5+m+(a(d,p)-.5)*.5+(s(d,p)-.5)*.3)),e[f+2]=255*Math.min(1,Math.max(0,.5+(o(d,p)-.5)*.5+(l(d,p,16)-.5)*.4+(a(d,p)>.84?.3:0))),e[f+3]=255*Math.min(1,Math.max(0,.5+(l(d,p,8)-.5)*.9+(o(d,p,13)-.5)*.5))}let c=new Il(e,512,512,Qi);return c.wrapS=c.wrapT=uo,c.minFilter=xs,c.magFilter=oi,c.generateMipmaps=!0,c.needsUpdate=!0,c}var te={},Zs={};function Qn(n,e,t,i,r){let s=new yi;return s.setAttribute("position",new Wt(n,3)),s.setAttribute("normal",e instanceof Int8Array?new Wt(e,4,!0):new Wt(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new Wt(t,2,!0):new Wt(t,2)),i&&s.setAttribute("prop",new Wt(i,4,!0)),s.setIndex(new Wt(r,1)),s}var p0=n=>n[0]===31&&n[1]===139?cd(n):n;function hA(n){let{position:e,normal:t,uv:i,prop:r}=n.attributes,s=[],a=[],o=[],l=[],c=[],u=new Map,f=(h,d)=>{let p=Math.min(h,d)*e.count+Math.max(h,d);if(u.has(p))return u.get(p);let v=gn().fromBufferAttribute(e,h),m=gn().fromBufferAttribute(e,d),g=gn().fromBufferAttribute(t,h),S=gn().fromBufferAttribute(t,d),I=v.clone().lerp(m,.5);if(v.distanceTo(m)<.055&&g.dot(S)>.35){let C=v.sub(m);I.addScaledVector(g,.25*g.dot(C)).addScaledVector(S,-.25*S.dot(C))}let _=s.length/3;s.push(...I.toArray()),a.push(...g.add(S).normalize().toArray());for(let C=0;C<2;C++)o.push((i.array[2*h+C]+i.array[2*d+C])*.5);return l.push(...r.array.subarray(h*4,h*4+4)),u.set(p,_),_};for(let h=0;h<n.index.count;h+=3){let[d,p,v]=n.index.array.subarray(h,h+3),m=f(d,d),g=f(p,p),S=f(v,v),I=f(d,p),_=f(p,v),C=f(v,d);c.push(m,I,C,I,g,_,_,S,C,I,_,C)}return Qn(new Float32Array(s),new Float32Array(a),new Uint16Array(o),new Uint8Array(l),new Uint16Array(c))}function Cv(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let o=new Uint16Array(t,s+a.pos,a.nv*4),l=new Float32Array(a.nv*3);for(let f=0;f<a.nv;f++)for(let h=0;h<3;h++)l[f*3+h]=a.min[h]+o[f*4+h]/65535*a.ext[h];let c=Qn(l,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni));if(a.name==="receiver"&&(c=hA(c)),["staticA","staticB","ravicover","ravishape","ravioff"].includes(a.name)){let f=c.attributes.prop;for(let h=0;h<a.nv;h++){if(f.getX(h)!==1||f.getY(h)!==1||Math.abs(f.getZ(h)-1/3)>.01)continue;let d=l[h*3],p=l[h*3+2];if(a.name.startsWith("static")&&(Math.abs(d)<1||p<1.7))continue;let v=Math.sin(14*d+1.6*Math.sin(p*7))+.48*Math.sin(22*p+3*d);l[h*3+1]+=.014*v}}let u=new He(c,e(a));u.name=a.name,u.position.set(...a.pivot),u.matrixAutoUpdate=!0,Ze.add(u),te[a.name]=u}return r}async function Iv(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([yr(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp","norD.webp","colE.webp","lightE1.jpg","lightE2.jpg","norE.webp","grain.jpg"].map(r=>bo(n+r,e))]);return i[9].wrapS=i[9].wrapT=uo,i[0].anisotropy=i[5].anisotropy=8,hh.D={col:i[0],l1:i[1],l2:i[2],nor:i[4],grain:i[9]},hh.E={col:i[5],l1:i[6],l2:i[7],nor:i[8],grain:i[9]},hh.Q={col:i[3]},Cv(p0(new Uint8Array(t)),r=>yn({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}var wv={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function Pv(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";Ue.tDet.value=cA();let s=yr(r+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),p0(new Uint8Array(l)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([l,c,u])=>{let f=await bo(r+u,i);(hh[l]||={})[c]=f}));let o=Cv(await s,l=>l.name in wv?Tn(`void main(){o=vec4(grade(${wv[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?Tn("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):lA():yn({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)Zs[l]=o.pics[l]}function Ut(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),l=new Uint8Array(r*4).fill(255),c=[];for(let u=0,f=0;u<=i;u++)for(let h=0;h<=t;h++,f++)s.set([(h/t-.5)*n,(.5-u/i)*e,0],f*3),a.set([0,0,1],f*3),o.set([h/t,1-u/i],f*2),u<i&&h<t&&c.push(f,f+t+1,f+1,f+1,f+t+1,f+t+2);return Qn(s,a,o,l,new Uint16Array(c))}function Lv(n,e){let t=e.rot,i=new Et().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var bt={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function Bl(){let n=innerWidth,e=innerHeight;Pn.setPixelRatio(bt.scale),Pn.setSize(n,e,!1),ee.aspect=n/e,ee.userData.wide=n>e,Ue.res.value.set(Pn.domElement.width,Pn.domElement.height,1),ee.updateProjectionMatrix()}function kv(n){if(n>.2||bt.lock)return;bt.ms+=(n*1e3-bt.ms)*.06,bt.fps=1e3/bt.ms;let e=bt.half?36:21.5,t=Math.abs(bt.ms-33.3)<1.6;if(bt.ms>e){if(bt.good=0,++bt.bad<46)return;if(bt.bad=0,t&&bt.step?.at30){bt.scale=bt.step.scale,bt.half=!0,bt.step=null,Bl();return}bt.scale>.95?(bt.step={scale:bt.scale,at30:t},bt.scale=Math.max(.9,bt.scale*.84),Bl()):bt.half||(bt.half=!0,bt.ms=33)}else bt.bad=0,!bt.half&&bt.ms<17.4&&bt.scale<bt.max&&++bt.good>600&&(bt.good=0,bt.scale=Math.min(bt.max,bt.scale*1.1),Bl())}function Dv(){Object.assign(bt,{half:!1,bad:0,good:0,ms:16,step:null})}var Vl=/[?&]test/.test(location.search)?[]:null,Nv=new Set;function Ia(n,e={}){Vl&&Vl.length<4e3&&Vl.push({s:Math.round(performance.now())/1e3,what:n,...e})}function dh(n){Vl&&!Nv.has(n)&&(Nv.add(n),Ia("first "+n))}var wo=["present","wrong","nobody","both","seven"],pd=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",g0=3,Hl={slip:"Ravi\u2019s slip to go home. He hid his shoulder for it.",name:"Somebody scratched a name on the third door.",face:"An hour later, his face was still wet.",shoulder:"It was the right shoulder. He rubbed the left.",tart:"He let me have the last tart.",match:"Both matches were long."},uA=["tin","third","ask","match","down","wire","let","late","first"],m0=(n,e)=>Array.isArray(n)?[...new Set(n.filter(t=>e.includes(t)))]:[],dd=(n,e,t,i)=>Number.isFinite(n)?Math.min(t,Math.max(e,n)):i;function fA(n){if(!n||typeof n!="object"||Array.isArray(n))return{};let e=n.resume,t={...ph(),edition:n.edition,nights:Math.floor(dd(n.nights,0,9999,0)),found:m0(n.found,wo),clues:m0(n.clues,Object.keys(Hl)),ways:m0(n.ways,uA),met:!!n.met};for(let i of["roll","call"])n.seen?.[i]===!0&&(t.seen[i]=!0);return e&&["bunk","phone","range"].includes(e.at)&&(t.resume={at:e.at,tin:!!e.tin,knows:!!e.knows,how:["match","asked","none"].includes(e.how)?e.how:"none",late:e.at==="phone"?["down","let"].includes(e.late)?e.late:!1:!!e.late,...["down","let"].includes(e.first)?{first:e.first}:{}}),"captions"in n&&(t.captions=Math.round(dd(n.captions,0,2,2))),"bright"in n&&(t.bright=dd(n.bright,.75,1.5,1)),"sound"in n&&(t.sound=dd(n.sound,0,1,1)),"sway"in n&&(t.sway=n.sway?1:0),"assist"in n&&(t.assist=n.assist?1:0),Array.isArray(n.rhythm)&&n.rhythm.length===2&&n.rhythm.every(Number.isFinite)&&(t.rhythm=n.rhythm),t}var Fv=()=>{try{return fA(JSON.parse(localStorage.getItem(pd)))}catch{return{}}},Ov=()=>{try{return localStorage.setItem(pd+"-try","1"),localStorage.removeItem(pd+"-try"),!0}catch{return!1}},ph=()=>({nights:0,found:[],resume:null,met:!1,clues:[],ways:[],seen:{}}),Js=new URLSearchParams(location.search),x0=Js.has("range")||Js.has("bunk")||Js.has("roll")||Js.has("road"),Ks=x0,v0=Fv();Ks&&Object.assign(v0,ph(),{rhythm:null});var dA=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},pe=Object.assign({captions:2,bright:1,sound:1,sway:dA()?0:1,assist:0},ph(),v0,v0.edition===g0?null:ph(),{edition:g0});Js.has("bunk")?pe.resume={at:"phone",tin:!0}:Js.has("road")?pe.resume={at:"range",tin:!0}:Js.has("roll")&&(pe.atRoll=!0);var Uv=JSON.stringify(pe);function zv(n){if(n)Ks=!0,Object.assign(pe,ph(),{atRoll:n==="roll",rhythm:null,resume:n==="bunk"?{at:"phone",tin:!0}:n==="road"?{at:"range",tin:!0}:null});else{Ks=x0;let e=x0?JSON.parse(Uv):Fv();for(let t of Object.keys(pe))delete pe[t];Object.assign(pe,JSON.parse(Uv),e.edition===g0?e:{})}}var Yn=()=>{try{Ks||localStorage.setItem(pd,JSON.stringify(pe))}catch{}};var y={},$s=n=>{y.noticed?.add(n),pe.clues.includes(n)||(pe.clues.push(n),Yn())},js=n=>{pe.ways.includes(n)||(pe.ways.push(n),Yn())},md=()=>pe.nights>0;function gd(){for(let n in y)delete y[n];Object.assign(y,{phase:"title",busy:!1,ringing:!1,lifted:null,found:new Set,noticed:new Set,breaths:[],rub:0,seed:Js.has("seed")?+Js.get("seed")||0:Math.floor(Math.random()*900)+100,loud:0,listen:0,stage:0})}function So(n,e){let t=Math.imul(y.seed+1,2654435761)>>>0;for(let i of n)t=Math.imul(t^i.charCodeAt(0),16777619)>>>0;return t^=t>>>15,t=Math.imul(t,2246822519)>>>0,t^=t>>>13,e[(t>>>0)%e.length]}gd();var{sin:bs,cos:_P,PI:Yr,abs:y0,min:_0,max:Gl,exp:Qs,hypot:b0,atan2:Bv,asin:Vv,sqrt:bP}=Math,It=(n,e=0,t=1)=>Gl(e,_0(t,n)),pt=n=>(n=It(n),n*n*(3-2*n)),_r=(n,e,t)=>n+(e-n)*t,vt={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},reading:{p:[1.4,1.1,.5],at:[1.4,.78,.48],look:[.05,.05,.05],up:"book",v:.5},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},cradle:{p:[1.55,1.185,.91],at:[1.709,.958,.225],look:[.14,.24,.18],up:"desk"},behind:{p:[1.4,1.285,1.1],at:[1.95,.76,2.55],look:[.54,.42,.4]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},choice:{p:[.32,1.56,3.5],at:[.75,1.04,.2],look:[9,1,1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.16,.17,.15],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},signal:{p:[4.93,.68,-2.26],at:[4.4,.07,-2.21],look:[.32,.38,.3],hut:1},bank:{p:[6.35,1.55,-2.3],at:[1.2,.72,-2.85],look:[.4,.4,.3],hut:1},search:{p:[5.55,1.24,-2.06],at:[1.2,-.2,-2.72],look:[.12,.1,.1],hut:1},leaving:{p:[6.45,1.5,-1.95],at:[4.25,.16,-2.24],look:[.3,.3,.3],hut:1},leavingOn:{p:[7.35,1.52,-1.8],at:[4.25,.2,-2.24],look:[.3,.3,.3],hut:1},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[9,.7,.9],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},upper:{p:[.42,1.71,.94],at:[2.08,1.5,2.55],look:[.6,.5,.5]},bedside:{p:[1.02,1.27,2.58],at:[1.36,.91,2.59],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},parade:{p:[.3,1.55,1.02],at:[1.25,1.05,3.3],look:[9,.9,.9],stand:1},him:{p:[1.02,1.36,1.02],at:[1.47,1.1,1.82],look:[9,1,1],stand:1},asleep:{p:[1.42,1.3,1.42],at:[2.42,.8,2.5],look:[9,1,1],stand:1},top:{p:[1.95,2.12,2.5],at:[1.24,.95,.25],look:[9,1,1.2]},third:{p:[-1.72,1.36,1.36],at:[-2.98,1,1.36],look:[9,1,1.1],stand:1},boots:{p:[1.02,.98,1.18],at:[1.26,.08,1.84],look:[.7,.9,.4],up:"asleep",stand:1},tin:{p:[-.93,1.87,.8],at:[-.94,1.63,.41],look:[9,.7,.7],up:"lockRavi",stand:1},flee:{p:[8.4,1.5,-5.4],at:[16,1.1,-8.6],look:[.4,.4,.5],hut:1},track:{p:[8.6,1.55,-7.5],at:[13,1.45,-8.4],look:[9,.8,.9],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},w0=n=>Bv(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),S0=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return Vv(e[1]/b0(...e))},b={at:"cover",p:new V(...vt.cover.p),yaw:w0(vt.cover),pitch:S0(vt.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new V,lock:0,stepped:0,looked:-9,trip:0,quick:1},Hv=(n,e)=>{let t=(n-e)%(2*Yr);return e+(t>Yr?t-2*Yr:t<-Yr?t+2*Yr:t)};function mt(n,e){if(b.at===n&&b.t>=1)return b.ox*=.999,Promise.resolve(!0);b.glance=null;let t=vt[n],i=b.p.clone(),r=new V(...t.p),s=b0(i.x-r.x,i.z-r.z),a=b.yaw+b.ox,o=Hv(w0(t),a);if(b.from={a:i,b:r,yaw:a,pitch:b.pitch+b.oy,y1:o,p1:S0(t),mid:null,d:s,fov:b.fov,f1:t.fov||0},t.hut)t.mid&&(b.from.mid=new V(...t.mid));else if(i.z<-.3!=r.z<-.3)b.from.mid=new V(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let l=i.clone().lerp(r,.5);l.x=_r(l.x,.1,Gl(i.z,r.z)>1.9?.9:.25),l.y=Gl(i.y,r.y,1.5),b.from.mid=l}return b.trip++,b.dur=e||It(.55+s*.62,.6,t.out?3.6:3),pe.sway||(b.dur=Gl(b.dur,1.1)),b.t=0,b.at=n,b.ox=b.oy=b.vx=b.vy=0,b.stepped=0,b.onArrive?.(!1),new Promise(l=>b.onArrive=l)}function M0(n,e){let t=1.62/Math.max(480,innerHeight);b.ox+=n*t*b.quick,b.oy+=e*t*.8,b.vx=It(n*t,-.039,.039),b.looked=b.phase,b.glance?.on&&(b.glance=null)}function nt(n,e,t,i=1,r=!1){let[s,a,o]=vt[b.at].look,l=s<5,c=Hv(Bv(-(n-b.p.x),-(t-b.p.z)),b.yaw+b.ox)-b.yaw,u=Vv(It((e-b.p.y)/b0(n-b.p.x,e-b.p.y,t-b.p.z),-1,1))-b.pitch;l&&(c=It(c,-s*.8,s*.8),u=It(u,-o*.8,a*.8)),b.glance={yaw:c,pitch:u,k:pe.sway?i:_0(i,.7),t:l?1.2:3,on:!1,patience:2.6,quiet:r?0:i>=1.4?.4:1.6}}var T0=()=>xd()*(ee.aspect>1?.8:1),xd=()=>ee.aspect>1?60:It(66+(.46-ee.aspect)*60,60,74);function A0(n){let e=vt[b.at];if(b.phase+=n,b.t<1){let _=b.from;b.t=_0(1,b.t+n/b.dur);let C=pt(b.t);if(_.mid){let x=1-C;b.p.set(0,0,0).addScaledVector(_.a,x*x).addScaledVector(_.mid,2*x*C).addScaledVector(_.b,C*C)}else b.p.lerpVectors(_.a,_.b,C);let R=pt(b.t*(_.mid?1.05:1.25));if(b.yaw=_r(_.yaw,_.y1,R),b.pitch=_r(_.pitch,_.p1,pt(b.t*1.1-.1))-(_.d>1?.1*bs(Yr*b.t):0),b.fov=C===1?_.f1:_.fov||_.f1?_r(_.fov||xd(),_.f1||xd(),C):0,_.d>.8){let x=Gl(1,Math.round(_.d/.68)),E=b.t*x;b.bob=bs(Yr*(E%1))*.026*bs(Yr*It(b.t*1.15)),Math.floor(E)>b.stepped&&(b.stepped=Math.floor(E),b.onStep?.())}if(b.t===1){let x=b.onArrive;b.onArrive=null,b.bob=0,x?.(!0)}}if(b.glance&&!b.glance.on&&(!b.grab&&b.phase-b.looked>=b.glance.quiet?b.glance.on=!0:(b.glance.patience-=n)<0&&(b.glance=null)),b.glance?.on&&(b.glance.t-=n)<0&&(b.glance=null),b.glance?.on&&!b.grab){let _=b.glance,C=1-Qs(-n*2.6*_.k);b.ox+=(_.yaw-b.ox)*C,b.oy+=(_.pitch-b.oy)*C,y0(_.yaw-b.ox)<.03&&(b.glance=null)}b.vx*=Qs(-n*12);let[t,i,r]=e.look,s=1-Qs(-n*9),a=b.t<1?b.from.p1:b.pitch,o=t<5?-r:-r-a,l=t<5?i:i-a;if(t<5&&y0(b.ox)>t&&(b.ox=_r(b.ox,Math.sign(b.ox)*t,s)),b.oy>l&&(b.oy=_r(b.oy,l,s)),b.oy<o&&(b.oy=_r(b.oy,o,s)),t<5){let _=Qs(-n*(b.grab?0:.9));b.ox*=_,b.oy*=_}let c=pe.sway?1:0,u=b.at==="upper"?0:b.breath*c,f=b.phase,h=bs(f*1.45)*u,d=(bs(f*.61+1)*.6+bs(f*.37)*.4)*c;b.shake*=Qs(-n*4.2),b.jolt*=Qs(-n*7),b.roll+=(b.rollTo-b.roll)*(1-Qs(-n*3));let p=b.shake*c,v=b.yaw+b.ox+.0065*d+p*.02*bs(f*47),m=b.pitch+b.oy+.0042*h+p*.024*bs(f*53)-b.jolt*.03*c;ee.position.copy(b.p).add(b.extra),ee.position.y+=.0042*h-b.bob*c+p*.006*bs(f*61),ee.position.x+=.004*d+bs(Yr*b.stepped)*b.bob*c,ee.rotation.set(m,v,b.roll*c+.004*d-b.vx*.22*c,"YXZ");let g=(b.fov||xd())*(ee.aspect>1?.8:1),S=b.at==="draw"&&!b.drawn?pt((b.t-.23)/.69):0;b.drawZoom=_r(b.drawZoom||0,S,1-Qs(-n*8)),g=_r(g,It(360/Yr*Math.atan(innerHeight*335e-6),15,46),b.drawZoom),b.scanZoom=(b.scanZoom||0)+((b.at==="field"||b.at==="choice"?1:0)-(b.scanZoom||0))*(1-Qs(-n*5));let I=360/Yr*Math.atan(.405/ee.aspect);g+=Gl(0,I-g)*b.scanZoom,y0(ee.fov-g)>.01&&(ee.fov=g,ee.updateProjectionMatrix()),ee.updateMatrixWorld(),Ue.eye.value.copy(ee.position)}function rn(n){let e=vt[n];b.trip++,b.looked=-9,b.at=n,b.t=1,b.p.set(...e.p),b.yaw=w0(e),b.pitch=S0(e),b.ox=b.oy=b.vx=b.vy=b.bob=0,b.drawn=!1,b.drawZoom=b.scanZoom=0,b.grab=!1,b.fov=e.fov||0,b.roll=b.rollTo=0,b.glance=null,b.onArrive=null,b.extra.set(0,0,0)}var Pt={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new V(0,.4,1),q:new Nt,tips:{},tap:0},br,ea,Pa;async function Yv(){let n=new Uint8Array(await(await yr("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=cd(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);Pa=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=Pa.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(Pa.poses.length*i*6/4)*4+i*4,Pa.tri*3),br={},ea={},Pa.poses.forEach((l,c)=>{let u=new Int16Array(e,s+c*i*6,i*3),f=new Float32Array(i*3),h=new Float32Array(i*3);for(let d=0;d<i*3;d++)f[d]=u[d]/32767*Pa.scale;for(let d=0;d<r.length;d+=3){let p=r[d]*3,v=r[d+1]*3,m=r[d+2]*3,g=f[v]-f[p],S=f[v+1]-f[p+1],I=f[v+2]-f[p+2],_=f[m]-f[p],C=f[m+1]-f[p+1],R=f[m+2]-f[p+2],x=S*R-I*C,E=I*_-g*R,F=g*C-S*_;for(let k of[p,v,m])h[k]+=x,h[k+1]+=E,h[k+2]+=F}for(let d=0;d<i*3;d+=3){let p=Math.hypot(h[d],h[d+1],h[d+2])||1;h[d]/=p,h[d+1]/=p,h[d+2]/=p}br[l]=f,ea[l]=h});let a=new Uint8Array(e,s+Math.ceil(Pa.poses.length*i*6/4)*4,i*4);[a,r]=pA(a,r),i=a.length/4;let o=Qn(br.relax.slice(),ea.relax.slice(),new Float32Array(i*2),a,r);Pt.mesh=new He(o,yn({vcol:!0,live:1,probe:[.12,.08,.3]})),Pt.mesh.material.defines.HAND=1,Pt.mesh.frustumCulled=!1,Pt.mesh.visible=!1,Pt.tips=Pa.tips,Ze.add(Pt.mesh)}function pA(n,e){let t=n.length/4,i=br.relax,r=new Map,s=new Int32Array(t),a=new Map,o=[];for(let g=0;g<t;g++){let S=[0,1,2].map(I=>Math.round(i[g*3+I]*2e4)).join();r.has(S)||r.set(S,g),s[g]=r.get(S)}for(let g=0;g<e.length;g+=3)for(let S=0;S<3;S++){let I=e[g+S],_=e[g+(S+1)%3],C=s[I]<s[_]?s[I]+"_"+s[_]:s[_]+"_"+s[I];a.has(C)?a.set(C,null):a.set(C,[I,_])}let l=[...a.values()].filter(Boolean),c=Math.max(...l.map(([g])=>i[g*3+2]));l=l.filter(([g,S])=>i[g*3+2]>c-.065&&i[S*3+2]>c-.065);let u=[...new Set(l.flat())],f=new Map(u.map((g,S)=>[g,S])),h=Pt.ring=u.length,d=[[.1,1.12],[.62,1.7]],p=t+h*d.length,v=[...e];l.forEach(([g,S])=>{let I=[g,S],_=C=>C;d.forEach((C,R)=>{let x=k=>t+R*h+f.get(k),E=R?t+(R-1)*h+f.get(g):g,F=R?t+(R-1)*h+f.get(S):S;v.push(F,E,x(g),F,x(g),x(S))})});for(let g in br){let S=new Float32Array(p*3),I=new Float32Array(p*3),_=[0,0,0];S.set(br[g]),I.set(ea[g]);for(let C of u)for(let R=0;R<3;R++)_[R]+=br[g][C*3+R]/h;d.forEach(([C,R],x)=>u.forEach((E,F)=>{let k=(t+x*h+F)*3;for(let O=0;O<3;O++)S[k+O]=_[O]+(br[g][E*3+O]-_[O])*(O<2?R:0)+(O===2?C:0),I[k+O]=ea[g][E*3+O]})),br[g]=S,ea[g]=I}let m=new Uint8Array(p*4);return m.set(n),d.forEach((g,S)=>u.forEach((I,_)=>m.set(n.subarray(I*4,I*4+4),(t+S*h+_)*4))),[m,new Uint16Array(v)]}var Gv=new V,mh=new V,La=new V,Wv=new Et,Mo=new V,qv=new V,vd=new Nt,Xv=new V;function xn(n,e,t="i"){Pt.mesh&&(Pt.pose!==e&&(mA(),Pt.pose=e,Pt.blend=0),Pt.target=n,Pt.tip=t,!Pt.on&&Pt.k<.02&&(Pt.k=0,Pt.fresh=!0),Pt.on=!0)}Pt.gripPose=()=>({p:br.grip,n:ea.grip});Pt.poses=()=>({P:br,N:ea});var Zn=()=>{Pt.on=!1},yd,E0;function mA(){let n=Pt.mesh.geometry;yd=n.attributes.position.array.slice(),E0=n.attributes.normal.array.slice()}function Zv(n){let e=Pt;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&yd){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,o=a.attributes.position.array,l=a.attributes.normal.array,c=br[e.pose],u=ea[e.pose],f=e.blend*e.blend*(3-2*e.blend);for(let h=0;h<o.length;h++)o[h]=yd[h]+(c[h]-yd[h])*f,l[h]=E0[h]+(u[h]-E0[h])*f;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();Mo.copy(t.at),Xv.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(ee.matrixWorld),t.arm?La.copy(t.arm):La.copy(Xv).sub(Mo),La.normalize(),mh.copy(t.up||ee.up),mh.addScaledVector(La,-mh.dot(La)).normalize(),Gv.crossVectors(mh,La),Wv.makeBasis(Gv,mh,La),vd.setFromRotationMatrix(Wv);let i=e.tips[e.pose][e.tip];qv.set(i[0],i[1],i[2]).applyQuaternion(vd),Mo.sub(qv);let r=1-e.k;Mo.addScaledVector(La,r*.34+e.tap*.035),Mo.y-=r*.16,e.fresh&&(e.pos.copy(Mo),e.q.copy(vd),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(Mo,s),e.q.slerp(vd,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var gA={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},Kv=[],$v=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{Kv[e]=await createImageBitmap(await yr(`assets/${n}.jpg`))})),jv=()=>Promise.all(Object.entries(gA).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),Jv=11,wt=()=>(Jv=Math.imul(Jv,1664525)+1013904223>>>0)/4294967296,C0="#1b2450",xA="#3a3836",_d="#8c2420";function Jr(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=wt()*n,c=wt()*e,u=(.05+wt()*.3)*n,f=s.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,`rgba(${wt()<.5?"96,70,36":"225,215,185"},${.05*i})`),f.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=f,s.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)s.fillStyle=`rgba(80,55,30,${wt()*.22})`,s.beginPath(),s.arc(wt()*n,wt()*e,wt()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function ct(n,e,t,i,r,s="lee",a=C0,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(s==="form"?0:(wt()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let l=0;for(let c of e.split(" "))n.globalAlpha=.82+wt()*.18,n.fillText(c,l,(wt()-.5)*r*.07),l+=n.measureText(c+" ").width}n.restore()}var wr=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function Qv(n,e,t,i,r=C0,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(wt()+.3)+(a/9%s-s/2)*2);n.stroke()}function Wl(n,e,t,i=1,r=C0,s=1,a=0){n.save(),n.translate(e,t),n.rotate(a),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let o=Math.min(1,i*2.6),l=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*o,-2+20*o),l&&n.lineTo(-5+33*l,18-46*l),n.stroke(),n.restore()}function ey(n,e,t,i=1){n.save(),n.translate(e,t),n.rotate(-.35),n.globalAlpha=i;let r=n.createRadialGradient(0,0,8,0,0,50);r.addColorStop(0,"rgba(74,58,40,.50)"),r.addColorStop(.72,"rgba(74,58,40,.38)"),r.addColorStop(1,"rgba(74,58,40,0)"),n.fillStyle=r,n.beginPath(),n.ellipse(0,0,37,50,0,0,7),n.fill(),n.strokeStyle="rgba(226,214,184,.34)",n.lineWidth=2.4;for(let s=1;s<6;s++)n.beginPath(),n.ellipse(0,7,s*6.2,s*8.6,0,Math.PI*.92,Math.PI*2.08),n.stroke();n.fillStyle="rgba(27,36,80,.20)",n.beginPath(),n.ellipse(-6,26,15,26,.3,0,7),n.fill(),n.restore()}var Vi=768,gh=1040,I0=[Vi,gh],vA=["KUMAR S/O R.","GOH B. H.","HAFIZ B. RAHMAN","LIM T. K.","ONG J. W.","RAVI S/O CHANDRAN","TAN W. M.","WEE C. H."],ta=n=>330+n*62;function ty(n,e,t=!0){let[i,r]=Jr(Vi,gh);if(t)for(let s of[Vi*.3,Vi*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return ct(r,n,56,122,40,"form","#22262c"),ct(r,e,56,164,25,"form","#3b3f45"),wr(r,50,182,Vi-50,182,4),[i,r]}function ny(n=[],e=!1){let[t,i]=ty("ROLL CALL","BUNK 44    A COY    PULAU TEKONG");return ct(i,"DATE",56,232,24,"form","#3b3f45"),ct(i,e?"31 Aug 96":"30 Aug 96",134,232,36),ct(i,e?"MORNING":"NIGHT",454,232,24,"form","#3b3f45"),e||ct(i,"Sun 1 Sep: home!",316,280,32,"lee",xA),ct(i,e?"0600 h":"2230 h",582,232,36),ct(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),ct(i,"PRESENT",596,282,23,"form","#3b3f45"),vA.forEach((r,s)=>{wr(i,50,ta(s)+18,Vi-50,ta(s)+18,1.5,"rgba(40,50,60,.35)"),ct(i,s+1+"",66,ta(s),29,"form","#22262c"),ct(i,"REC "+r,126,ta(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,ta(s)-32,40,40)}),wr(i,50,840,Vi-50,840,4),ct(i,"TOTAL",56,898,28,"form","#22262c"),ct(i,"PRESENT",300,898,28,"form","#22262c"),ct(i,"ABSENT",540,898,28,"form","#22262c"),ct(i,"8",176,902,50),ct(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),wr(i,250,984,Vi-60,984,1.5),ct(i,"Tan W. M.",270,974,42),n.forEach((r,s)=>r&&Wl(i,650,ta(s)-12)),t}function ql(n="NIGHT LOG",e="29 AUG 96    BUNK 44"){let[t,i]=ty(n,e);for(let r=0;r<12;r++)wr(i,50,250+r*62,Vi-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function iy(){let[n,e]=Jr(Vi,gh,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(wt()*Vi,wt()*gh,1+wt()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),ct(e,"ROLL CALL BOOK",196,630,44,"form","#22262c"),ct(e,"A COY",160,700,27,"form","#3b3f45"),ct(e,"P. TEKONG",430,700,27,"form","#3b3f45"),ct(e,"From  Jul 96",160,768,40),ct(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",Vi/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",Vi/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${wt()*.7})`,e.beginPath(),e.ellipse(wt()*Vi,wt()*gh*.5,wt()*9,wt()*3,wt()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var Zr=(n,e,t,i,r=1)=>{let[s,a]=Jr(n,e,t,r);return i(a,n,e),s},ki={p_orders:n=>Zr(512,708,"#d2ccb8",(e,t)=>{ct(e,"STANDING ORDERS",60,70,43,"form","#20242a"),ct(e,"BUNK 44",176,112,34,"form","#20242a"),wr(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Two recruits watch the","   phone every night.","3. Third door stays","   locked.","4. NEVER LEAVE","   YOUR BUDDY."])ct(e,r,36,i,31,"form","#262a30"),i+=60;wr(e,86,i-46,400,i-46,4,_d)}),p_card:()=>Zr(512,711,"#d8d2bd",(n,e)=>{n.textAlign="center",n.font="58px bform",n.fillStyle=_d,n.fillText("RANGE HUT",e/2,120),n.textAlign="left",wr(n,30,160,e-30,160,4),["ONE WIRE.","RINGS HERE ONLY.","","IF IT RINGS,","SOMEBODY IS HURT."].forEach((t,i)=>ct(n,t,40,250+i*66,42,"form","#22262c")),ct(n,"Tonight: Tan + Ravi",38,640,46,"lee","#1b2450",-.02)}),p_calendar:n=>Zr(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n?"DECEMBER 1998":"AUGUST 1996",t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n?"11":"30",t/2,350),e.font="44px bform",e.fillText("FRIDAY",t/2,430),e.fillStyle=_d,e.font="38px serif",n||e.fillText("\u4E03\u6708\u5341\u4E03",t/2,510),e.textAlign="left"}),p_nameRavi:()=>wd("REC RAVI"),p_nameLee:()=>wd("REC TAN W M"),p_bunk1:()=>wd("TAN"),p_bunk2:()=>wd("RAVI"),p_torch:()=>Zr(384,82,"#b9ae8c",n=>ct(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>Zr(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>bd(44),p_out42:()=>bd(42),p_out43:()=>bd(43),p_out44:()=>bd(44),p_str42:()=>R0(42,"7","1"),p_str43:()=>R0(43,"8","-"),p_str44:()=>R0(44,"8","-"),p_note:()=>Zr(512,512,"#cfc7ac",(n,e)=>{ct(n,"BOOK-OUT",40,66,46,"form","#22262c"),ct(n,"A COY  BUNK 44",40,104,25,"form","#3b3f45"),wr(n,30,122,e-30,122,4);for(let[t,i,r]of[["REC","Ravi S/O C.",176],["OUT","Sat 31 Aug",246],["BACK","Sun 1 Sep",316],["FIT?","Yes",386]])ct(n,t,40,r,29,"form","#3b3f45"),ct(n,i,158,r,44,"ravi","#1c2a5c"),wr(n,150,r+12,e-40,r+12,1.5);ct(n,"NOT FIT = NO BOOK-OUT",40,456,30,"form",_d);for(let[t,i,r,s]of[[0,214,e,208],[262,0,256,512]])wr(n,t,i,r,s,5,"rgba(70,55,35,.30)"),wr(n,t,i+3,r,s+3,2,"rgba(255,250,230,.35)")},.8),p_birthday:n=>Zr(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),ct(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),ct(e,"Amma",128,396,64,"ravi","#5b1f2c"),ct(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?ct(e,"Tan",236,488,46,"lee","#1b2450"):ct(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>Zr(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},bd=n=>Zr(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),R0=(n,e,t)=>Zr(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["TOTAL","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(s,34,l),i.fillRect(34,l+26,r-68,2),ct(i,a,262,l+8,78,"lee","#e9e6da")}),t==="1"&&ct(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(wt()*r,100+wt()*340),i.rotate(-.4+wt()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),wd=n=>Zr(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function ry(){let[n,e]=Jr(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}var To=n=>(62+n*29.5)*Math.PI/180;function sy(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=To(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=To(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var ws=n=>Rv(n);function P0(n){let[e,t]=Jr(430,1015,n?"#33463a":"#3a4d40",1.7);t.strokeStyle="rgba(10,14,10,.55)",t.lineWidth=5;for(let[s,a]of[[70,380],[520,420]])t.strokeRect(58,s,314,a),t.strokeStyle="rgba(200,210,190,.10)",t.strokeRect(64,s+6,302,a-12),t.strokeStyle="rgba(10,14,10,.55)";for(let s=0;s<240;s++)t.fillStyle=wt()<.5?`rgba(12,16,12,${wt()*.35})`:`rgba(170,150,110,${wt()*.22})`,t.fillRect(wt()*430,wt()*1015,1+wt()*3,2+wt()*26);let i=t.createLinearGradient(0,860,0,1015);i.addColorStop(0,"rgba(70,36,16,0)"),i.addColorStop(1,"rgba(70,36,16,.6)"),t.fillStyle=i,t.fillRect(0,860,430,155),t.fillStyle="rgba(8,10,8,.5)",t.fillRect(356,490,38,84),t.fillStyle="#2b2820",t.fillRect(353,486,38,84);let r=t.createRadialGradient(367,512,1,372,519,17);if(r.addColorStop(0,"#8d8366"),r.addColorStop(.5,"#544c38"),r.addColorStop(1,"#17140e"),t.fillStyle=r,t.beginPath(),t.arc(372,519,15,0,7),t.fill(),t.fillStyle="#0a0907",t.fillRect(369,546,6,13),n){t.lineCap="round";for(let l=0;l<11;l++){let c=296+l*11.5,u=598+26*Math.sin(l/10*Math.PI),f=l%2?.75:-.1;for(let[h,d,p]of[[7,"rgba(6,7,5,.65)",3],[5,"#29261f",0],[1.6,"#6d6654",-1]])t.strokeStyle=d,t.lineWidth=h,t.beginPath(),t.ellipse(c+p,u+p,9,l%2?3:5.5,f,0,7),t.stroke()}t.fillStyle="rgba(6,7,5,.6)",t.fillRect(343,640,50,46),t.strokeStyle="#1d1a14",t.lineWidth=9,t.beginPath(),t.arc(362,634,16,Math.PI,0),t.stroke(),t.strokeStyle="#6f6852",t.lineWidth=3,t.beginPath(),t.arc(361,633,16,Math.PI,0),t.stroke();let s=t.createLinearGradient(338,0,388,0);s.addColorStop(0,"#5c4d28"),s.addColorStop(.3,"#7a6737"),s.addColorStop(1,"#2f2714"),t.fillStyle=s,t.fillRect(337,634,50,44),t.fillStyle="#0b0a07",t.beginPath(),t.arc(362,653,4.5,0,7),t.fill(),t.fillRect(360,654,4,12);let a=[[[0,60],[0,0],[26,8],[22,28],[0,32],[30,62]],[[0,62],[16,0],[32,60],[26,38],[6,40]],[[0,0],[2,62],[0,30],[28,28],[28,0],[30,62]],[[4,0],[6,62]],[[0,62],[4,0],[18,34],[34,0],[36,62]]],o=92;for(let[l,c]of a.entries()){for(let[u,f]of[[7,"rgba(8,10,8,.7)"],[3,"#9a957c"]])t.strokeStyle=f,t.lineWidth=u,t.lineJoin="bevel",t.beginPath(),c.forEach(([h,d],p)=>t[p?"lineTo":"moveTo"](o+h+(u>5?2:0),610+d+l*3)),t.stroke();o+=[46,48,46,24,40][l]}}return e}function L0(){let[n,e]=Jr(256,512,"#3b2418",1.2);return e.fillStyle="rgba(0,0,0,.45)",e.fillRect(20,20,216,492),n}function ay(){let[n,e]=Jr(1024,360,"#1f3a26",.8);e.fillStyle="#d9c38a",e.fillRect(0,26,1024,12),e.fillRect(0,318,1024,12),e.fillStyle="#d8d0b4",e.save(),e.translate(18,104),e.rotate(-.02),e.fillRect(0,0,330,150),ct(e,"RAVI",26,66,66,"ravi","#15151a"),ct(e,"Don\u2019t touch!",26,128,50,"ravi","#8c2420"),e.restore(),e.fillStyle="rgba(80,40,16,.35)";for(let t=0;t<120;t++)e.fillRect(wt()*1024,wt()<.5?wt()*24:336+wt()*24,3+wt()*12,2+wt()*5);return n}function k0(n){let[e,t]=Jr(256,n?256:32,"#b9a35c",.8);if(n){t.strokeStyle="rgba(60,40,10,.5)",t.lineWidth=5;for(let i of[116,92])t.beginPath(),t.arc(128,128,i,0,7),t.stroke();t.globalCompositeOperation="destination-in",t.beginPath(),t.arc(128,128,127,0,7),t.fill()}return e}function oy(){let[n,e]=Jr(256,256,"#cfc7b0",.8);for(let r=0;r<70;r++)e.fillStyle=`rgba(150,100,40,${.3+wt()*.5})`,e.beginPath(),e.arc(wt()*256,wt()*256,1+wt()*3,0,7),e.fill();let t=146,i=118;e.fillStyle="rgba(40,24,8,.5)",e.beginPath(),e.arc(t+6,i+8,47,0,7),e.fill(),e.fillStyle="#c98d3c",e.beginPath();for(let r=0;r<=40;r++){let s=r/40*6.283,a=44+3*Math.sin(s*10);e[r?"lineTo":"moveTo"](t+Math.cos(s)*a,i+Math.sin(s)*a)}e.fill(),e.fillStyle="#e3b15c",e.beginPath(),e.arc(t,i,36,0,7),e.fill(),e.fillStyle="#a4541a",e.beginPath(),e.arc(t,i,26,0,7),e.fill(),e.strokeStyle="#d9a24c",e.lineWidth=6;for(let r of[-10,8])e.beginPath(),e.moveTo(t+r-12,i-24),e.lineTo(t+r+12,i+24),e.stroke(),e.beginPath(),e.moveTo(t-24,i+r+10),e.lineTo(t+24,i+r-10),e.stroke();return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(128,128,126,0,7),e.fill(),n}function ly(){let[n,e]=Jr(512,512,"#141312",.3);return e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.strokeStyle="#17120e",e.lineWidth=7,e.beginPath(),e.arc(0,0,200,0,7),e.stroke(),e.fillStyle="#17120e",e.textAlign="center",e.font="92px bform",e.fillText("RANGE",0,-14),e.fillText("HUT",0,84),e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}function cy(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function hy(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+wt()*.3})`,e.fillRect(0,t,64,1);return n}function uy(n){let[e,t]=Jr(360,522,"#e4dfd0",.4),i=Kv[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),ct(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var z0={};S1(z0,{V:()=>q,W:()=>w,across:()=>Th,book:()=>et,build:()=>U0,closeBook:()=>wA,dialAt:()=>Eh,dialPoint:()=>O0,fig:()=>Oe,flip:()=>Lo,hitBox:()=>On,holdPencil:()=>ko,nearest:()=>Ah,onPlane:()=>Do,pagePoint:()=>As,pages:()=>Po,pic:()=>Ln,rayAt:()=>tr,screen:()=>No,track:()=>Yl,update:()=>F0});var{sin:un,cos:Hi,PI:Ui,abs:Mh,min:na,max:Sr,exp:_n,atan2:yA,hypot:Rd}=Math,q=(n,e,t)=>new V(n,e,t),w={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},Ln={},vh={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},et={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function ci(n,e,t,i=1,r=!1){let s=Zs[n],a=new He(Ut(s.w,s.h),yn({tex:ws(e),pic:!0,live:i,probe:t,out:r}));return Lv(a,s),n==="p_dial"&&a.translateZ(.0032),Ze.add(a),Ln[n]=a,a}var Cd=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=ws(e),this.mesh=new He(Ut(et.w*(i?1.04:1),et.h*(i?1.03:1),1,r),yn({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(et.x,et.y+.013-t*.0012,et.z-et.h/2),this.mesh.frustumCulled=!1,Ze.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=et.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,o=et.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let c=0;c<=s;c++){let u=c/s,f=this.stiff?this.f*Ui*.985:Ui*.985*pt(It(this.f*1.7-.7*(1-u)))+l*u*u*3;for(let h=0;h<2;h++)e.position.setXYZ(c*2+h,h?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(c*2+h,0,Hi(f),-un(f));i+=un(f)*a,r+=Hi(f)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&et.top===this.i?1:0;t!==(this.l||0)&&(this.l=Mh(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-_n(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-_n(-e*30)):Mh(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-_n(-e*7.5)),this.bend())}},As=(n,e,t=.002)=>q(et.x+(n-.5)*et.w,et.y+.013+t,et.z-et.h/2+e*et.h),Sh,ia,my,gy,Ro,Ms,yh,N0,Co;function _A(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,o,l,c=0)=>{e.beginPath(),e.ellipse(s,a,o,l,c,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,o=s?-1:1;r(a+3*o,76,31,50,.06*o),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,o])=>r(s,a,o,o*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function Yl(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,o,l,c=.3],u)=>{let f=s===3?.2:.125,h=Hi(l),d=un(l);for(let[p,v]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let m=p*f,g=v*c;e.push(a-m*h+g*d,.003+u*2e-5,o+m*d+g*h),t.push(0,1,0),i.push((s+.5+p*.98)/4,.5+v)}r.push(u*4,u*4+1,u*4+2,u*4,u*4+2,u*4+3)}),Co.geometry.dispose(),Co.geometry=Qn(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),Co.visible=n.length>0}function bA(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,o)=>{let l=e.createRadialGradient(r,s,0,r,s,a);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new He(Ut(.78,1.05),new mo({map:new Sa(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-Ui/2,i.visible=!1,Ze.add(i),i}function U0(){let n=new He(Ut(34,14),fh(1));n.position.set(0,3,13),n.rotation.y=Ui,Ze.add(n);let e=new He(Ut(150,40),fh(-1));e.position.set(0,3,-7),Ze.add(e),ci("p_orders",ki.p_orders(),[.35,.08,.4]),ci("p_card",ki.p_card(),[.25,.05,.4]),ci("p_calendar",ki.p_calendar(),[.3,.1,.4]),ci("p_44",ki.p_44(),[.05,.15,.4]),ci("p_nameRavi",ki.p_nameRavi(),[.12,.2,.4]),ci("p_nameLee",ki.p_nameLee(),[.12,.2,.4]),ci("p_bunk1",ki.p_bunk1(),[.05,.25,.4]),ci("p_bunk2",ki.p_bunk2(),[.05,.25,.4]),ci("p_torch",ki.p_torch(),[.2,.05,.4]),ci("p_cig",ki.p_cig(),[.02,.1,.2]),ci("p_clock",ry(),[.6,.2,.5]),ci("p_note",ki.p_note(),[.1,.1,.2]),ci("p_birthday",ki.p_birthday(),[.02,.08,.15]),ci("p_photo",uy(),[.1,.1,.2]),Zs.p_bag&&(ci("p_bag",ki.p_bag(),[.05,.15,.5]),te.kitbag.attach(Ln.p_bag),Ln.p_bag.rotateZ(Ui),w.bagY=te.kitbag.position.y);let t=(h,d,p)=>{let v=Ut(h,d);v.translate(0,d*.42,0);let m=new He(v,Tn("void main(){o=vec4(grade(vec3(.004)),1.);}"));return m.position.set(.2,2.79,.0445+p),Ze.add(m),m};my=t(.01,.058,0),gy=t(.007,.086,6e-4);let i=(h,d,p,v)=>{te[d].attach(h),h.position.set(p,v,-.0112),h.rotation.set(0,Ui,0)};i(Ln.p_note,"lockRavi",-.155,.47),i(Ln.p_photo,"lockRavi",-.125,.28),te.lockRavi.attach(Ln.p_nameRavi),te.lockLee.attach(Ln.p_nameLee),Ln.p_nameRavi.position.set(-.138,.63,.0092),Ln.p_nameLee.position.set(-.138,.63,.0092),te.door.attach(te.bolt),te.door.attach(te.handle),te.door.attach(Ln.p_44),te.torch.attach(Ln.p_torch),w.boltX=te.bolt.position.x;let r=ci("p_dial",ly(),[.2,.04,.4]);Sh=new He(Ut(.114,.114),yn({tex:ws(sy()),pic:!0,live:1,probe:[.2,.04,.4]})),Sh.position.z=.0022,r.add(Sh),yh=new He(Ut(.03,.006),yn({tex:ws(cy()),pic:!0,live:1})),yh.position.set(Hi(-.24)*.048,un(-.24)*.048,.0034),yh.rotation.z=-.24,r.add(yh),Sh.visible=yh.visible=!1,ia=new He(TA(),Tn("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),ia.frustumCulled=!1,Ze.add(ia);let s=new He(SA(et.w*1.04,.012,et.h*1.03),yn({tex:ws(hy()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set(et.x,et.y+2e-4,et.z),Ze.add(s),et.board=s,Ro=new cn;let a=new He(MA(),yn({vcol:!0,live:1}));Ro.add(a),Ro.visible=!1,Ze.add(Ro);let o=Pt.mesh.geometry.clone(),l=Pt.gripPose(),c=o.attributes.position.array,u=o.attributes.normal.array;for(let h=0;h<c.length;h+=3)c[h]=-l.p[h],c[h+1]=l.p[h+1],c[h+2]=l.p[h+2],u[h]=-l.n[h],u[h+1]=l.n[h+1],u[h+2]=l.n[h+2];let f=o.index.array;for(let h=0;h<f.length;h+=3){let d=f[h];f[h]=f[h+1],f[h+1]=d}Ms=new He(o,yn({vcol:!0,live:1,probe:[.11,.07,.24]})),Ms.material.defines.HAND=1,Ms.frustumCulled=!1,Ms.visible=!1,Ze.add(Ms),w.leftHand=Ms;for(let h of[42,43,44])for(let d of["p_out","p_str"]){let p=ci(d+h,ki[d+h](),h===44?[.3,.01,0]:h===43?[.01,.34,.01]:[0,.01,.34],1,!0);d+h==="p_out44"&&te.door.attach(p)}Co=new He(Ut(.01,.01),new mo({map:new Sa(_A()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),Co.frustumCulled=!1,Co.visible=!1,Ze.add(Co),te.strayboot.visible=!1,w.home={recv:{p:te.receiver.position.clone(),q:te.receiver.quaternion.clone()},torch:{p:te.torch.position.clone(),q:te.torch.quaternion.clone()}};for(let h of["ravishape","ravioff","fig_it","fig_ravi"])te[h].visible=!1;Ln.p_birthday.visible=!1,N0=bA()}function Po(n){for(let e of et.sheets)Ze.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();et.top=0,et.sheets=[new Cd(iy(),0,!0),...n.map((e,t)=>new Cd(e,t+1))],et.top=0}function Lo(n){let e=et,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function wA(){for(let n of et.sheets)n.to=0;et.top=0}function SA(n,e,t){let i=Ut(1,1),r=[],s=[],a=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([c,u,f,h],d)=>{for(let[p,v]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c[0]+u[0]*p+f[0]*v,c[1]+u[1]*p+f[1]*v,c[2]+u[2]*p+f[2]*v),s.push(...h),a.push(p+.5,v+.5);o.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)}),Qn(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function MA(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,o,l],c)=>{for(let u=0;u<s;u++){let f=u/s*2*Ui;if(e.push(a*Hi(f),o,a*un(f)),t.push(Hi(f),0,un(f)),i.push(...l.map(h=>(h/255)**2*255),255),c){let h=(c-1)*s+u,d=(c-1)*s+(u+1)%s;r.push(h,h+s,d,d,h+s,d+s)}}}),Qn(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var Eo=300,Ni=5;function TA(){let n=[];for(let e=0;e<Eo-1;e++)for(let t=0;t<Ni;t++){let i=e*Ni+t,r=e*Ni+(t+1)%Ni;n.push(i,i+Ni,r,r,i+Ni,r+Ni)}return Qn(new Float32Array(Eo*Ni*3),new Float32Array(Eo*Ni*3),new Float32Array(Eo*Ni*2),new Uint8Array(Eo*Ni*4),new Uint16Array(n))}var Sd=q(),Md=q(),_h=q(),Td=q(),fy=q(),bh=q(),Ad=q(),Ed=q(),D0=q(),Ao=q();function AA(){Sd.set(1.625+.235*pt(w.recv),.778,.19+.05*w.recv),Md.set(-.098,-.03,0).applyQuaternion(te.receiver.quaternion).add(te.receiver.position);let n=Sd.distanceTo(Md);_h.addVectors(Sd,Md).multiplyScalar(.5),_h.y-=Sr(.02,.42-n*.5),_h.z-=.02,_h.x-=.16-.26*w.recv;let e=ia.geometry.attributes.position,t=ia.geometry.attributes.normal,i=(a,o)=>o.set(0,0,0).addScaledVector(Sd,(1-a)*(1-a)).addScaledVector(_h,2*a*(1-a)).addScaledVector(Md,a*a),r=.0068,s=40;for(let a=0;a<Eo;a++){let o=a/(Eo-1);i(o,Td),i(na(1,o+.01),fy),Ad.subVectors(fy,i(Sr(0,o-.01),bh)).normalize(),Ed.set(0,0,1).cross(Ad).normalize(),D0.crossVectors(Ad,Ed);let l=o*s*2*Ui,c=r*pt(o*14)*pt((1-o)*14);Td.y=Sr(Td.y,.7725),bh.copy(Td).addScaledVector(Ed,Hi(l)*c).addScaledVector(D0,un(l)*c);for(let u=0;u<Ni;u++){let f=u/Ni*2*Ui;Ao.set(0,0,0).addScaledVector(Ed,Hi(l)*Hi(f)).addScaledVector(D0,un(l)*Hi(f)).addScaledVector(Ad,un(f)),e.setXYZ(a*Ni+u,bh.x+Ao.x*.0021,bh.y+Ao.y*.0021,bh.z+Ao.z*.0021),t.setXYZ(a*Ni+u,Ao.x,Ao.y,Ao.z)}}e.needsUpdate=t.needsUpdate=!0}var wh=new Nt,Kr=q(),xy=new Et,Ts=q(),Io=q(),Xl=q(),EA=(n,e,t,i)=>(Ts.copy(e).normalize(),Io.copy(t).addScaledVector(Ts,-t.dot(Ts)).normalize(),Xl.crossVectors(Ts,Io),n.setFromRotationMatrix(xy.makeBasis(Ts,Io,Xl))),Oe={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},Di=0,Ss={hold:0,k:0,tube:1};function RA(n){let e=w.flash||0;w.flash=e*_n(-n*7),Ss.hold=Sr(e,Ss.hold*_n(-n*1.9));let t=na(Ss.hold,1.4)*.34;return Ss.k+=(t-Ss.k)*(1-_n(-n*(t>Ss.k?5:2))),Ss.tube+=((w.tubeF??1)-Ss.tube)*(1-_n(-n*3)),Ue.flash.value=pe.sway?e:Ss.k}function F0(n,e){Di+=n,Ue.time.value=Di;for(let x in w.L)w.L[x]+=(w.T[x]-w.L[x])*(1-_n(-n*(x==="spill"?9:5)));let t=w.L,i=1-.05*(un(Di*31)>.93?1:0)-.02*un(Di*7.3),r=w.flicker>0?pe.sway?un(Di*43)+un(Di*71)>.1?1:.12:.6:1;w.flicker=Sr(0,w.flicker-n),Ue.lamp.value.set(...vh.lamp).multiplyScalar(t.lamp*(1+.012*un(Di*13))*r),Ue.corr.value.set(...vh.corr).lerp(Kr.set(1,.8,.58),w.dawn).multiplyScalar(t.corr*i*(w.corrF??1)*(w.dip>0?.03:1)),w.dip=Sr(0,(w.dip||0)-n);let s=RA(n);Ue.moon.value.set(...vh.moon).lerp(Kr.set(1,.93,.82),w.dawn).multiplyScalar(t.moon+s*(w.hut?.25:5)),Ue.tube.value.set(...vh.tube).multiplyScalar(t.tube*(pe.sway?w.tubeF??1:Ss.tube)),Ue.spill.value.set(...vh.spill).multiplyScalar(t.spill*i),Ue.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(Ue.moon.value,.012),Ue.dawn.value=w.dawn,Ue.away.value.set(Sr(0,t.corr)*i*(w.midF??1)*(w.dip>0?.03:1),Sr(0,t.corr)*i*(w.farF??1)*(w.dip>0?.03:1),pt(Mh(w.door)/1.2)),Ue.gap.value=t.corr*.95*i*(1-pt(w.door*3));let a=-un(ee.rotation.y)*Hi(ee.rotation.x),o=-Hi(ee.rotation.y)*Hi(ee.rotation.x),l=1.35-ee.position.x,c=.25-ee.position.z,u=Rd(l,c),f=pt(((a*l+o*c)/u-.35)/.5)*pt((3.2-u)/2)*na(1,t.lamp);f=Sr(f,pt(-ee.rotation.x*1.4-.5)*(u<1?1:0),na(1,t.tube),na(1,t.spill*1.4)*(b.at==="open"?.85:.7),w.torch&&w.torchOn?.55:0),ee.position.z<-.1&&(f=.3+.55*na(1,ee.position.x>-3.6?w.corrF??1:ee.position.x>-9?w.midF??1:w.farF??1));let h=w.hut?w.hut*w.expo:w.expo*_r(4.1,1,f)*(!w.torch&&["lockRavi","lockLee","low"].includes(b.at)?1.7:1);Ue.expo.value+=(h-Ue.expo.value)*(1-_n(-n*(h<Ue.expo.value?4:1.3))),w.door+=(w.doorTo-w.door)*(1-_n(-n*3.4)),w.rattle*=_n(-n*7),te.door.material?.uniforms&&(te.door.material.uniforms.gain.value=_r(1,.26,pt(Mh(w.door)/1.2))),te.door.rotation.y=w.door+w.rattle*.012*un(Di*58),te.bolt.position.x=w.boltX+w.bolt*.083+w.rattle*.002*un(Di*77),te.bolt.rotation.x=-w.boltTurn||0,te.handle.rotation.z=-w.handle*.62-w.rattle*.03*un(Di*49);for(let x of["lockRavi","lockLee"])w[x]+=(w[x+"To"]-w[x])*(1-_n(-n*5)),te[x].rotation.y=w[x];w.fanV+=(w.fan-w.fanV)*(1-_n(-n*.7)),w.fanA=(w.fanA||0)+n*4.4*w.fanV,te.fan0.rotation.y=w.fanA,te.fan1.rotation.y=-w.fanA*.93+1;let d=w.home.recv,p=te.receiver;w.recv+=((w.held?1:0)-w.recv)*(1-_n(-n*7));let v=pt(w.recv),m=ee.aspect>1,g=b.at==="dial"?.022:0;if(Kr.set((m?.125:.07)+g,-.047-g,-.128).applyMatrix4(ee.matrixWorld),EA(wh,Ts.set(-.2,-.62,-.74).transformDirection(ee.matrixWorld).clone(),Io.set(.85,-.42,.1).transformDirection(ee.matrixWorld).clone()),p.position.lerpVectors(d.p,Kr,v),p.position.y+=un(v*Ui)*.05,p.quaternion.slerpQuaternions(d.q,wh,v),w.ring&&!w.held&&(p.position.y+=Mh(un(Di*95))*.0016*w.ring,p.rotation.z+=un(Di*88)*.006*w.ring),p.material.uniforms.live.value=v,p.material.uniforms.probe.value.set(.15,.08,.3),w.held){let x=Kr.set(0,0,-1).transformDirection(ee.matrixWorld);ia.visible=(1.72-ee.position.x)*x.x+(.87-ee.position.y)*x.y+(.26-ee.position.z)*x.z>.62*Rd(1.72-ee.position.x,.87-ee.position.y,.26-ee.position.z)}else ia.visible=!0;(v>.002||w.ring||!ia.done)&&(AA(),ia.done=v<=.002&&!w.ring),Ln.p_dial.material.uniforms.live.value=1,Sh.rotation.z=-w.dial;for(let x of et.sheets)x.step(n);gy.rotation.z=-w.minutes/60*2*Ui,my.rotation.z=-w.minutes/720*2*Ui;let S=te.torch,I=w.home.torch;w.torchK=(w.torchK||0)+((w.torch?1:0)-(w.torchK||0))*(1-_n(-n*6));let _=pt(w.torchK);w.low=(w.low||0)+((["desk","book","dial","gap"].includes(b.at)||w.stow?1:0)-(w.low||0))*(1-_n(-n*5)),Kr.set((m?-.21:-.098)-.06*w.low,-.158-.17*w.low+.01*un(Di*1.4),-.335).applyMatrix4(ee.matrixWorld);let C=Io.set(.02,.1,-1).transformDirection(ee.matrixWorld).clone();if(w.pointK=(w.pointK||0)+((w.point?1:0)-(w.pointK||0))*(1-_n(-n*3)),w.point&&(w.pointAt||=w.point.clone()).lerp(w.point,1-_n(-n*5)),w.pointK>.002&&w.pointAt){let x=w.pointAt.clone().sub(Kr).normalize();C.lerp(x,w.pointK*pt((C.dot(x)-.55)/.3)).normalize()}if(w.aim||=C.clone(),w.aim.lerp(C,1-_n(-n*9)).normalize(),Xl.copy(w.aim),Ts.set(0,1,0).cross(Xl).normalize(),Io.crossVectors(Xl,Ts),wh.setFromRotationMatrix(xy.makeBasis(Ts,Io,Xl)),_>.001){let x=w.torchFix||=IA();wh.multiply(x),S.position.lerpVectors(I.p,Kr,_),S.quaternion.slerpQuaternions(I.q,wh,_)}if(S.material.uniforms.live.value=_,S.material.uniforms.probe.value.set(.04,.03,.12),Ue.torch.value+=((w.torch&&w.torchOn?1.25*(1-.75*w.low):0)*(w.torchF??1)-Ue.torch.value)*(1-_n(-n*22)),w.torchSelf&&!w.torch)Ue.torch.value+=(.9*(w.torchF??1)-Ue.torch.value)*(1-_n(-n*30)),Ue.torchAt.value.set(1.93,.83,.6),Ue.torchTo.value.set(-.02,-.015,1).normalize();else if(w.beam){let x=w.beam;x.now=(x.now||0)+(x.k-(x.now||0))*(1-_n(-n*16)),Ue.torch.value=x.now*(.95+.05*un(Di*23)),(x.cur||=x.to.clone()).lerp(x.to,1-_n(-n*(x.speed||5))),Ue.torchAt.value.copy(x.at),Ue.torchTo.value.copy(x.cur).sub(x.at).normalize()}else{Ue.torchTo.value.copy(w.aim);let x=w.pointK>.002?w.pointK*Math.max(w.near||0,pt((.62-w.pointAt.distanceTo(ee.position))/.16)):0;Ue.torchAt.value.copy(Kr.set(-.1-.05*x,-.09+.16*x,-.34+.36*x).applyMatrix4(ee.matrixWorld)),x>.01&&(Ue.torch.value*=1-.5*x,Ue.torchTo.value.copy(w.pointAt).sub(Ue.torchAt.value).normalize())}Ms.visible=_>.5,Ms.visible&&(Ms.position.set((m?-.245:-.128)-.06*w.low,-.222-.17*w.low+.01*un(Di*1.4),-.215).applyMatrix4(ee.matrixWorld),Ms.quaternion.copy(ee.quaternion).multiply(CA));let R=Oe.it.on?Oe.it:Oe.ravi.on?Oe.ravi:null;!R&&w.sgt?.on&&(R=w.sgt),N0.visible=!!R&&R.z>-2,R&&N0.position.set(R.x,.006,R.z+(R===w.sgt?0:w.foot??.27));for(let x in Oe){let E=Oe[x],F=te["fig_"+x];F.visible=E.on,E.on&&(F.position.set(E.x,E.y||0,E.z),F.rotation.set(E.rx||0,E.yaw,E.rz||0),F.material.uniforms.probe.value.set(E.lit??1.1,.06,E.warm||0),F.material.uniforms.gain.value=E.gain??(x==="it"?.07:.5))}}var CA=new Nt().setFromAxisAngle(q(1,0,0),.38).multiply(new Nt().setFromAxisAngle(q(0,0,1),.95)).multiply(new Nt().setFromAxisAngle(q(0,1,0),-.22));function IA(){return new Nt().setFromAxisAngle(q(0,1,0),34*Ui/180).multiply(new Nt().setFromAxisAngle(q(1,0,0),Ui/2)).invert()}function ko(n,e,t=!0){Ro.visible=t,n&&(Ro.position.copy(n),Ro.quaternion.setFromUnitVectors(Kr.set(0,1,0),Ts.copy(e).normalize()))}var dy=new Yc,py=new At,zP=q();function tr(n,e){return py.set(n/innerWidth*2-1,1-e/innerHeight*2),dy.setFromCamera(py,ee),dy.ray}function Do(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,q()):null}function On(n,[e,t,i,r,s,a]){let o=0,l=99;for(let[c,u,f,h]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let d=1/(u||1e-9),p=(f-h/2-c)*d,v=(f+h/2-c)*d;if(p>v&&([p,v]=[v,p]),o=Sr(o,p),l=na(l,v),o>l)return null}return o}function No(n){let e=n.clone().project(ee);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}var Th=(n,e)=>e*innerHeight/(2*Math.tan(ee.fov*Ui/360)*Sr(.05,n.distanceTo(ee.position)));function Ah(n,e,t){let i=t.map(No),r=1/0;for(let s=0;s<i.length;s++){let a=i[s],o=i[s+1]||a,l=o.x-a.x,c=o.y-a.y,u=l*l+c*c,f=u?Sr(0,na(1,((n-a.x)*l+(e-a.y)*c)/u)):0;a.front&&o.front&&(r=na(r,Rd(n-a.x-l*f,e-a.y-c*f)))}return r}function Eh(n,e,t=tr(n,e)){let i=Ln.p_dial,r=q(0,0,1).applyQuaternion(i.quaternion),s=Kr.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,q()),o=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:yA(o.y,o.x),r:Rd(o.x,o.y),p:a}}var O0=(n,e)=>{let t=To(n)-e;return q(Hi(t)*.0383,un(t)*.0383,.004).applyQuaternion(Ln.p_dial.quaternion).add(Ln.p_dial.position)};var Zl=[],ce={now:0},N=n=>new Promise(e=>Zl.push({at:ce.now+n,ok:e})),Je=(n,e=1/0)=>new Promise(t=>Zl.push({test:n,at:ce.now+e,ok:t}));function vy(n){ce.now+=n;let e=Zl;Zl=[];for(let t of e)t.test?.()?t.ok(!0):ce.now>=t.at?t.ok(!1):Zl.push(t)}var yy=()=>{Zl=[]};var B0={h_light:[0,.1,2.118],y_phone:[0,2.378,1.597],h_phone:[0,4.136,5.518],y_gun:[0,9.813,1.888],h_stupid:[0,11.861,1.994],h_thanks:[0,14.015,.997],h_sunday:[0,15.172,3.945],h_door:[0,19.277,2.733],y_dont:[0,22.17,.999],h_last:[0,23.329,7.5],y_then:[0,30.989,.674],h_found:[0,31.824,5.31],y_look:[0,37.294,2.3],h_look:[0,39.754,5.091],h_face:[0,45.005,4.278],y_who:[0,49.443,1.783],h_batch:[0,51.386,1.043],y_third:[0,52.588,1.507],h_third:[0,54.255,2.926],y_shut:[0,57.341,1.547],y_people:[0,59.047,1.695],h_where:[0,60.902,1.944],y_plank:[0,63.006,4.064],h_twenty:[0,67.23,4.612],y_first:[0,72.002,2.625],h_first:[0,74.787,.977],y_you:[0,75.924,.7],h_draw:[0,76.785,3.832],h_lucky:[0,80.776,.876],s_run:[0,81.812,2.742],h_lee1:[0,84.714,.612],h_lee2:[0,85.486,.812],s_count:[0,86.458,1.434],s_here:[0,88.051,2.113],y_here:[0,90.325,1.413],s_eight:[0,91.897,1.673],s_tan:[0,93.731,.619],s_lim:[0,94.51,.624],s_wee:[0,95.294,.503],s_hafiz:[0,95.957,.735],s_kumar:[0,96.852,.752],s_goh:[0,97.764,.622],s_lee:[0,98.546,.62],s_ravi:[0,99.326,.641],s_ravi2:[0,100.127,.733],r_tan:[0,101.02,.869],r_lim:[0,102.049,.96],r_wee:[0,103.169,.777],r_hafiz:[0,104.106,.755],r_kumar:[0,105.021,1.077],r_goh:[0,106.258,1.403],present:[0,107.821,1.291],r_ravi:[0,109.272,1.048],s_correct:[0,110.48,.95],s_watch:[0,111.59,2.827],y_heard:[0,114.577,3.192],i_relax:[0,117.929,1.324],y_scold:[0,119.413,1.618],i_thanks:[0,121.191,1.118],i_looking:[0,122.469,1.154],i_keep:[0,123.783,1.749],y_tart:[0,125.692,1.513],i_tart:[0,127.364,2.439],y_shoulder:[0,129.963,1.587],i_pain:[0,131.71,.638],i_eyes:[0,132.508,.966],i_fell:[0,133.634,1.312],i_touch:[0,135.106,1.155],i_take:[0,136.421,1.604],i_every:[0,138.185,2.53],y_whowas:[0,140.875,.957],i_wrong:[0,141.992,.902],i_wrong2:[0,143.054,2.279],y_bunk:[0,145.493,1.353],p_lee:[0,147.006,4.704],p_leg:[0,151.87,4.443],i_who:[0,156.473,.878],y_hes:[0,157.512,1.445],i_dont:[0,159.116,1.305],y_why:[0,160.582,.668],i_forgot:[0,161.41,7.5],p_who:[0,169.069,.808],p_voice:[0,170.037,1.891],p_notme:[0,172.089,1.319],i_good:[0,173.568,1.827],q_sun:[0,175.555,1.723],p_sun:[0,177.438,2.084],i_sun:[0,179.682,2.71],q_gun:[0,182.552,1.676],p_gun:[0,184.387,.529],i_gun:[0,185.076,2.322],q_plank:[0,187.559,1.591],p_plank:[0,189.309,2.084],i_plank:[0,191.553,4.026],q_sho:[0,195.739,1.078],p_sho:[0,196.977,.783],i_sho:[0,197.92,.697],y_sho:[0,198.777,1.282],i_sho2:[0,200.219,2.897],q_tart:[0,203.276,1.614],p_tart:[0,205.05,2.386],i_tart2:[0,207.596,1.027],y_tart2:[0,208.783,1.594],i_tart3:[0,210.536,2.795],q_match:[0,213.491,1.257],i_match:[0,214.908,2.757],p_match:[0,217.825,1.113],p_long:[0,219.098,.926],y_cannot:[0,220.184,2.58],p_both:[0,222.924,7.22],y_both:[0,230.305,2.076],i_how:[0,232.541,1.328],y_how:[0,234.028,1.504],i_please:[0,235.692,3.747],p_nomore:[0,239.6,2.798],p_listen:[0,242.557,1.783],i_listen:[0,244.5,1.899],p_down:[0,246.559,1.118],i_down:[0,247.837,1.176],p_still:[0,249.173,1.745],i_sleep:[0,251.078,1.052],p_weak:[0,252.29,2.136],p_weak2:[0,254.586,3.972],p_let1:[0,258.719,4.479],p_let2:[0,263.358,5.115],y_wake:[0,268.633,6.328],t_who:[0,275.121,1.816],p_tell:[0,277.097,3.234],y_said:[0,280.491,4.403],p_lee3:[0,285.054,.74],y_what:[0,285.954,.669],p_story:[0,286.783,2.082],p_rahim:[0,289.024,1.852],y_ravi:[0,291.036,1.178],s_medic:[0,292.374,3.872],s_who:[0,296.407,.938],i_nobody:[0,297.505,2.922],s_first:[0,300.586,3.69],y_said2:[0,304.436,2.929],y_nothere:[0,307.525,2.223],a_came:[0,309.908,2.643],a_out:[0,312.712,3.011],a_nobody:[0,315.883,1.725],s_rahim:[0,317.768,.919],s_know:[0,318.847,2.245],s_wait:[0,321.253,1.824],s_stay:[0,323.237,3.819],m_eat:[0,327.215,2.31],y_wash:[0,329.685,1.518],m_wah:[0,331.363,2.371],y_promise:[0,333.894,1.554],m_quiet:[0,335.608,3.467],m_nice:[0,339.235,2.084],i_cooking:[0,341.479,2.623],s_opened:[0,344.262,5.717],s_died:[0,350.139,2.783],s_counted:[0,353.082,2.884],s_call:[0,356.126,2.027],s_go:[0,358.313,3.107],z_talk:[0,361.58,1.729],z_stay:[0,363.47,2.264],z_late:[0,365.894,1.672],s_back:[0,367.726,.961],s_where:[0,368.847,1.19],y_call:[0,370.198,.714],r_slow:[0,371.072,1.453],y_sorry:[0,372.685,4.239],r_later:[0,377.084,1.859],s_there:[0,379.103,1.681],y_sure:[0,380.944,1.503],y_broke:[0,382.607,1.387],r_carry:[0,384.155,5.018],d_hold:[0,389.333,1.972],d_lift:[0,391.465,2.361],r_plates:[0,393.986,2.837],s_eh:[0,396.984,.583],s_together:[0,397.727,1.876],y_hosp:[0,399.763,1.707],s_seven:[0,401.63,3.736],s_rec:[0,405.526,1.342],s_rec2:[0,407.028,1.544],a_here:[0,408.733,1.681],s_nine:[0,410.574,5.846],s_bed:[0,416.579,5.866],s_batch:[0,422.605,3.938],s_sorry:[0,426.703,1.218],a_home:[0,428.081,1.783],s_can:[0,430.024,.634],s_shout:[0,430.818,6.099],y_sorry2:[0,437.077,1.361],r_stupid:[0,438.597,1.075],jeep:[0,439.832,4.2],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6],wet0:[2,.1,.62],wet1:[2,.88,.62],wet2:[2,1.66,.62],wet3:[2,2.44,.62],my0:[2,3.22,.4],my1:[2,3.78,.4],my2:[2,4.34,.4],my3:[2,4.9,.4],inhale:[2,5.46,1.649],lid_off:[2,7.269,.62],lid_on:[2,8.049,.8],handle:[2,9.009,1.1],third:[2,10.269,3.4],sag:[2,13.829,1.4],water:[2,15.389,10.94],drip0:[2,26.489,.304],drip1:[2,26.953,.304],drip2:[2,27.418,.304],drip3:[2,27.882,.304]};var Le,ra,Ch,Pd,Ld,Jl,kd,sa,Oo,Kl,V0,wi={},Dd={},Id=new Set,An={ready:!1,vol:1,muffle:0,inside:0},H0={},_y=["voice","fx","lift"],by=["voice","fx","lift","rain","air","night","fan","dread","zinc","rooms"],PA={rain(){ka("rain",.19,{at:[0,2,9]}),ka("rain",.11,{via:kd,at:[0,1.5,-2.4],rate:.93})},night(){ka("night",.1,{at:[0,1.5,10]})},zinc(){ka("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){ka("air",.1,{})},fan(){ka("fan",.07,{at:[0,2.7,2.6]})},lift(){let[,n,e]=B0.water,t=wi.lift,i=t.sampleRate,r=e*i|0,s=Le.createBuffer(1,r,i);s.copyToChannel(t.getChannelData(0).subarray(n*i|0,(n*i|0)+r),0),wi.water=s,ka("water",.3,{at:[4.2,-.2,-2.4]},"water")},rooms(){q0(G0,!0)},dread(){ka("dread",0,{},"dread")}},LA={bunk:[.1,1.25],hut:[1.45,.42]},G0="bunk",wy;function q0(n,e){if(G0===n&&!e||(G0=n,!Le||!wi.rooms))return;let t=wi.rooms,i=t.sampleRate,[r,s]=LA[n],a=s*i|0,o=Le.createBuffer(2,a,i);for(let l=0;l<2;l++)o.copyToChannel(t.getChannelData(kA(l,t.numberOfChannels-1)).subarray(r*i|0,(r*i|0)+a),l);Jl.buffer=o,wy.gain.value=n==="hut"?.5:.55}var{min:kA}=Math,Sy=n=>Promise.all(by.map(e=>yr(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{H0[e]=t,n?.(),My(e)}).catch(()=>{e!=="rooms"&&(An.missing=!0)})));async function My(n){let e=H0[n];!Le||!e||(H0[n]=null,await new Promise(t=>{Le.decodeAudioData(e,r=>{wi[n]=r,t()},t)?.catch?.(t)}),wi[n]?PA[n]?.():n!=="rooms"&&(An.missing=!0))}var Ty=()=>!!(Le&&wi.voice&&wi.fx&&(Le.state==="running"||Le.asked)),X0=()=>!Le||!!(wi.voice&&wi.fx)||An.missing;async function Nd(){if(Le){Le.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Le=new(window.AudioContext||window.webkitAudioContext),An.ctx=Le,Le.resume();let n=Le.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,ra=Le.createGain(),ra.gain.value=0,ra.gain.linearRampToValueAtTime(1,Le.currentTime+1.2),ra.connect(n);let e=Le.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(Le.destination),An.out=n,Ch=Le.createGain(),Ch.connect(ra),Pd=Le.createGain(),Pd.connect(Ch),Ld=Le.createGain(),Jl=Le.createConvolver(),Jl.buffer=DA(1.25,3.1,3600);let t=Le.createGain();t.gain.value=.55,wy=t,Jl.connect(t),t.connect(ra),sa=Le.createBiquadFilter(),sa.type="lowpass",sa.frequency.value=900,sa.Q.value=.3,Oo=Le.createGain(),Oo.gain.value=.8,kd=sa,sa.connect(Oo),Oo.connect(Ch),Ld.connect(sa);let i=Le.createGain();i.gain.value=.5,Oo.connect(i),i.connect(Jl),Kl=Le.createBiquadFilter(),Kl.type="highpass",Kl.frequency.value=420;let r=Le.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=Le.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=Le.createWaveShaper();a.curve=Float32Array.from({length:1024},(c,u)=>Math.tanh((u/512-1)*2.6)*.7),V0=Le.createGain();let o=Le.createStereoPanner?Le.createStereoPanner():Le.createGain();o.pan&&(o.pan.value=.72),Kl.connect(r),r.connect(s),s.connect(a),a.connect(V0),V0.connect(o),o.connect(ra);let l=!1;Le.onstatechange=()=>{Le.state==="running"?l=!0:l&&!Le.asked&&An.lost?.()},by.forEach(My),An.ready=!0}function DA(n,e,t){let i=Le.sampleRate*n|0,r=Le.createBuffer(2,i,Le.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let l=0;l<i;l++){let c=l/i,u=Math.exp(-2*Math.PI*(t*(1-.75*c))/Le.sampleRate);o=o*u+(Math.random()*2-1)*(1-u),a[l]=o*Math.pow(1-c,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])a[l*(1+s*.13)*Le.sampleRate|0]+=.22}return r}function Ay(n,e=1.1,t=1.15){let i=Le.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,Ey(i,n),i}var Ey=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function NA(n,e){let t=Le.currentTime+n;for(let i of[Pd.gain,Ld.gain])i.cancelScheduledValues(t),i.setTargetAtTime(.28,t,.07),i.setTargetAtTime(1,t+e,.45)}var UA={step:[["wet0","wet1","wet2","wet3"],.6,"step0"],drip:[["drip0","drip1","drip2","drip3"],.8,"drip"],mine:[["my0","my1","my2","my3"],.5,"sandal",.3],inhale:[["inhale"],.8,"gasp"],lid_off:[["lid_off"],.6,"tap"],lid_on:[["lid_on"],.6,"tap"],handle:[["handle"],.9,"rattle"],third:[["third"],1,"doorold"],sag:[["sag"],1.2,"bed2"]},FA=0;function W(n,e={}){let t=UA[n==="step0"||n==="step1"?"step":n];t&&(wi.lift?(n=t[0][FA++%t[0].length],e={...e,g:(e.g??1)*t[1]}):(n=t[2],e={...e,g:(e.g??1)*(t[3]||1)}));let i=B0[n],r=i?i[2]/(e.rate||1):0,s={len:r,stop(){},move(){},gain(){}};if(!Le||!i||!wi[_y[i[0]]])return s;let a=!i[0]&&n!=="jeep",o=Le.createBufferSource(),l=Le.createGain(),c=l,u,f=Le.currentTime+(e.delay||0)+.003;if(o.buffer=wi[_y[i[0]]],o.playbackRate.value=e.rate||1,l.gain.value=e.g??1,o.connect(l),e.lp){let d=Le.createBiquadFilter();d.type="lowpass",d.frequency.value=e.lp,l.connect(d),c=d}else if(a&&e.via!=="phone"){let d=Le.createBiquadFilter();d.type="peaking",d.frequency.value=2400,d.Q.value=.7,d.gain.value=5,l.connect(d),c=d}if(e.at&&(u=Ay(e.at,e.ref,e.roll),c.connect(u),c=u),e.via==="phone")c.connect(Kl);else if(e.via==="out")c.connect(kd);else{c.connect(Ch);let d=(e.wet??(e.via==="head"?0:.5))*(a?.6:1);if(d){let p=Le.createGain();p.gain.value=d,(e.at?u:c).connect(p),p.connect(Jl)}}i[0]||(a&&dh("voice"),e.faint||NA(e.delay||0,r)),o.start(f,i[1],i[2]+.03);let h={len:r,stop(d=.08){try{l.gain.setTargetAtTime(0,Le.currentTime,d/3),o.stop(Le.currentTime+d)}catch{}},move(d){u&&Ey(u,d)},gain(d,p=.1){l.gain.setTargetAtTime(d,Le.currentTime,p)}};if(e.face&&o.buffer.copyFromChannel){let d=new Float32Array(960),p=o.buffer;h.energy=()=>{let v=Le.currentTime-f;if(v<0||v>=r||!Id.has(h))return 0;let m=Math.floor((i[1]+v)*p.sampleRate);if(m+d.length>p.length)return 0;p.copyFromChannel(d,0,m);let g=0;for(let S=0;S<d.length;S+=4)g+=d[S]**2;return Math.min(1,Math.sqrt(g/(d.length/4))*7)}}return Id.add(h),o.onended=()=>{Id.delete(h),o.disconnect(),l.disconnect(),u?.disconnect()},h}function ka(n,e,t,i){if(!wi[n])return;let r=Le.createBufferSource(),s=Le.createGain(),a=s;if(r.buffer=wi[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let l=Ay(t.at,3,.8);s.connect(l),a=l}a.connect(t.via===kd?Ld:Pd),r.start(0,Math.random()*wi[n].duration);let o=i||n+(t.via?"Out":"");W0[o]!=null&&(s.gain.value=e*W0[o]),Dd[o]={v:s,g:e,s:r}}var W0={zinc:0,water:0},$e=(n,e,t=.8)=>{W0[n]=e;let i=Dd[n];i&&i.v.gain.setTargetAtTime(e*i.g,Le.currentTime,t)},nr=(n,e=1.6)=>{let t=Dd.dread;t&&t.v.gain.setTargetAtTime(n,Le.currentTime,e)};function Mt(n=0,e=.25,t=0){if(!Le)return;let i=Le.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=Dd[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var Rh;function Mr(n){if(!Le)return;if(Rh){let c=Rh;Rh=null,c.g.gain.setTargetAtTime(0,Le.currentTime,.01),setTimeout(()=>{c.o.stop(),c.n?.stop()},90)}if(!n)return;let e=Le.createGain(),t=Le.createOscillator();t.frequency.value=425;let i=Le.currentTime,r=Le.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(Kl),n==="ring"){r.gain.setValueAtTime(0,i);for(let c=0;c<12;c++)for(let[u,f]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+c*3+u),r.gain.setValueAtTime(0,i+.5+c*3+f)}if(n==="busy")for(let c=0;c<40;c++)r.gain.setValueAtTime(.055,i+c*1.5),r.gain.setValueAtTime(0,i+c*1.5+.75);t.start(),Rh={g:e,o:t};let s=Le.createBufferSource(),a=Le.sampleRate*2,o=Le.createBuffer(1,a,Le.sampleRate),l=o.getChannelData(0);for(let c=0;c<a;c++)l[c]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=o,s.loop=!0,s.connect(e),s.start(),Rh.n=s}var Uo=new V,Fo=new V;function Ry(n){if(!Le)return;let e=Le.listener,t=ee.position;Uo.set(0,0,-1).applyQuaternion(ee.quaternion),Fo.set(0,1,0).applyQuaternion(ee.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=Uo.x,e.forwardY.value=Uo.y,e.forwardZ.value=Uo.z,e.upX.value=Fo.x,e.upY.value=Fo.y,e.upZ.value=Fo.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(Uo.x,Uo.y,Uo.z,Fo.x,Fo.y,Fo.z));let i=850+1700*An.muffle+9e3*An.inside,r=1-Math.exp(-n*8);sa.frequency.value+=(i-sa.frequency.value)*r,Oo.gain.value+=(.8+.55*An.muffle+.3*An.inside-Oo.gain.value)*r}var $l=n=>{Le&&(Le.asked=n,n?Le.suspend():Le.resume())},Cy=()=>{for(let n of Id)n.stop(.05);Mr(null)},Ud=n=>{An.vol=n,ra&&ra.gain.setTargetAtTime(n,Le.currentTime,.1)};var kn=n=>document.querySelector(n),ir=kn("#cap"),Ar=kn("#hint"),Ih=kn("#card"),Na=kn("#mark"),jl=kn("#form"),Py=0,Fd=0,Ly=()=>Ty()&&pe.sound?pe.captions:2,OA=n=>{let e=n.indexOf(", ");return e>0?[n.slice(0,e),n.slice(e+2)]:/^(On|In|Next|Behind|Below) /.test(n)?["",n]:[n,""]};function Vt(n,e="",t=2.6,i=1){if(Ly()<i)return;if(ir.innerHTML="",e){let[s,a]=OA(e),o=document.createElement("b");for(let[l,c]of[[s,"who"],[a,"where"]])if(l){let u=document.createElement("i");u.className=c,u.textContent=l,o.append(u)}ir.append(o)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",ir.append(r),ir.className="on",Py=ce.now+t}async function Me(n,e=4,t=!1){Vt(n,"",e-.25,0),t?await Dy(e):await N(e)}var ky=-9;addEventListener("pointerup",()=>{ky=ce.now},!0);var Dy=n=>{let e=ce.now;return md()?Je(()=>ky>e+.35,n):N(n)};var Ny=kn("#white"),J0=n=>{Ny.style.opacity=n*(pe.sway?.97:.7)},Uy=n=>{b.quick=/^(Turn around|Drag to look b)/.test(n)?2.5:1};function hi(n,e=6){ei=null,Uy(n),zo.hidden=!0,Ar.textContent=n,Ar.className="on",Fd=ce.now+e}var zo=kn("#glint"),ei=null;function Bn(n,e,{first:t=.5,words:i=2.4,secs:r=1/0}={}){Ft(),Uy(n),ei={text:n,at:e,glintAt:ce.now+t,wordsAt:ce.now+i,end:ce.now+r}}var Fy=()=>ei?.text||Ar.className&&Ar.textContent||null;function Oy(){ei&&(ei.glintAt=ei.wordsAt=ce.now)}var Ft=()=>{Fd=0,b.quick=1,Ar.className="",ei=null,zo.hidden=!0};function zA(){if(!ei)return;if(ce.now>ei.end){Ft();return}if(ce.now>=ei.wordsAt&&!Ar.className&&(Ar.textContent=ei.text,Ar.className="on",Fd=1/0,Ia("hint",{text:ei.text})),ce.now<ei.glintAt)return;let n=typeof ei.at=="function"?ei.at():ei.at;if(!n){zo.hidden=!0;return}let e=n.clone().project(ee),t=(e.x+1)/2*innerWidth,i=(1-e.y)/2*innerHeight,r=e.z<1&&t>14&&t<innerWidth-14&&i>14&&i<innerHeight-14;zo.hidden=!r,r&&(zo.style.left=t+"px",zo.style.top=i+"px")}async function Si(n,e,t=4.2){Ih.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,Ih.append(s)}Ih.className="on",await Dy(t),Ih.className="",await N(1.1)}var Gi=null;function Ht(n,e=1.2){return Gi={a:Ue.shut.value,b:n,t:0,d:e},N(e)}function Da(n){let e=innerWidth>innerHeight,t=b.at==="cradle"||b.at==="dial"?"phone":b.at==="decide"?e?"margin":"page":["bank","signal","search"].includes(b.at)||["edge","bedside"].includes(b.at)&&e?"top":"";t!==Da.place&&(Da.place=t,Ar.toggleAttribute("data-phone",t==="phone"),Ar.dataset.place=ir.dataset.place=t);let i=innerHeight<510&&e&&(b.at==="book"||b.at==="orders");i!==Da.reading&&(Da.reading=i,ir.style.top=i?"env(safe-area-inset-top, 0px)":"",ir.style.bottom=i?"auto":"",ir.style.left=ir.style.right=i?"max(58px, env(safe-area-inset-right))":""),ce.now>Py&&(ir.className=""),zA();let r=ir.className?ir.offsetHeight:0;if(r!==Da.tall&&(Da.tall=r,document.documentElement.style.setProperty("--cap",r+"px")),ce.now>Fd&&(Ar.className="",ei||(b.quick=1)),Gi){Gi.t=Math.min(1,Gi.t+n/Gi.d);let s=Gi.t*Gi.t*(3-2*Gi.t);Ue.shut.value=Gi.a+(Gi.b-Gi.a)*s,Gi.t===1&&(Gi=null)}}var zy=()=>{Ph=null,kn("#say").hidden=!0,document.documentElement.style.setProperty("--say","0px"),zo.hidden=!0,ei=null,ir.className=Ar.className=Ih.className="",Gi=null,Ny.style.opacity=0},Tr=kn("#say"),Ph=null;function ti(n){Ua(null),Tr.innerHTML="",Tr.classList.toggle("long",n.length>4);for(let t of n){let i=document.createElement("button");i.type="button",i.textContent=t.t,i.className=t.act?"act":"",i.dataset.id=t.id,i.onclick=()=>{Tr.dataset.live&&(By?.(10),Ua(t.id))},Tr.append(i)}Tr.hidden=!1,delete Tr.dataset.live,K0();let e=ce.now;return Je(()=>ce.now-e>.35).then(()=>{Tr.dataset.live=1}),new Promise(t=>{Ph=t})}function Ua(n){let e=Ph;Ph=null,e&&Ia("choice",{id:n,of:[...Tr.children].map(t=>t.dataset.id)}),Tr.hidden=!0,K0(),e?.(n)}var K0=()=>{let n=innerWidth>innerHeight&&innerHeight<=500,e=document.documentElement;e.classList.toggle("sayBeside",!Tr.hidden&&n),e.style.setProperty("--say",Tr.hidden||n?"0px":Tr.offsetHeight+"px")};addEventListener("resize",()=>K0());var Od=()=>!!Ph,By=null,Vy=n=>{By=n},Iy=0,Hy=n=>{clearTimeout(Iy),Na.classList.remove("rest"),Iy=setTimeout(()=>Na.classList.add("rest"),n)},Ho=n=>{Na.hidden=!n,n&&(kn("#chapters").hidden=!0,Hy(9e3))};addEventListener("pointerdown",n=>{!Na.hidden&&n.clientY<innerHeight*.16&&Hy(4e3)},!0);var Bo={on:!1},zn={again(){},release(){},face(){}},BA=[["Captions",()=>Ly()>pe.captions?"on while there\u2019s no sound":["off","voices","voices and sounds"][pe.captions],()=>{pe.captions=(pe.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((pe.bright-.75)/.25)]||"normal",()=>{pe.bright=pe.bright>=1.5?.75:pe.bright+.25}],["Sound",()=>["off","half","full"][Math.round(pe.sound*2)],()=>{pe.sound=pe.sound>=1?0:pe.sound+.5,Ud(pe.sound)}],["Movement and flashes",()=>pe.sway?"full":"gentle",()=>{pe.sway=pe.sway?0:1}],["Touch",()=>pe.assist?"easier":"normal",()=>{pe.assist=pe.assist?0:1}]];function Gy(){kn("#task").textContent=zn.task?.()||"Listen to Ravi.",kn("#where").hidden=!zn.where?.();let n=jl.querySelector("ul");n.innerHTML="";for(let[e,t,i]of BA){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),Yn(),Gy()},r.append(s),n.append(r)}kn("#leaveChapter").hidden=!Ks,kn("#found").textContent=(Ks?"Chapter replay \xB7 ":"Endings found \xB7 ")+pe.found.length+" of "+wo.length}function aa(n){Bo.on!==n&&(n&&zn.release(),Bo.on=n,jl.hidden=!n,$l(n),n&&Gy())}var Vo=kn("#contents"),Z0=kn("#chapters");function zd(n){Vo.hidden=!n,Z0.hidden=n;let e=kn("#noticed");e.hidden=!pe.clues.length,e.querySelector("ul").innerHTML=pe.clues.map(t=>`<li>${Hl[t]}</li>`).join(""),n?Vo.querySelector("button").focus():Z0.focus()}Z0.onclick=()=>zd(!0);kn("#closeContents").onclick=()=>zd(!1);Vo.onclick=n=>{n.target===Vo&&zd(!1)};for(let n of Vo.querySelectorAll("[data-start]"))n.onclick=()=>{Vo.hidden=!0,zn.chapter(n.dataset.start)};kn("#leaveChapter").onclick=()=>{aa(!1),zn.chapter(null)};Na.onclick=()=>aa(!0);jl.querySelector("#back").onclick=()=>aa(!1);kn("#where").onclick=()=>{aa(!1),zn.face()};jl.querySelector("#again").onclick=()=>{aa(!1),zn.again()};jl.addEventListener("click",n=>{n.target===jl&&aa(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!Na.hidden?aa(!0):document.hidden?$l(!0):Bo.on||$l(!1)});var Wy=()=>{!Na.hidden&&!document.hidden&&aa(!0)};addEventListener("blur",()=>zn.release());addEventListener("keydown",n=>{n.key==="Escape"&&(Vo.hidden?Na.hidden||aa(!Bo.on):zd(!1))});var Y0=/[?&]fps/.test(location.search)?kn("#fps"):null;Y0&&(Y0.hidden=!1,setInterval(()=>{Y0.textContent=`${Math.round(bt.fps)} fps  ${bt.ms.toFixed(1)} ms  x${bt.scale.toFixed(2)}${bt.half?"  steady 30":""}`},400));var xg={};S1(xg,{FOOT:()=>ag,SLEEPERS:()=>sc,TARGETS:()=>Va,addTargets:()=>Ga,bookPoint:()=>qo,boxAt:()=>la,buzz:()=>We,cancel:()=>Wa,choiceAt:()=>qd,coverAt:()=>Ba,down:()=>dg,drawRoll:()=>Ha,frameRow:()=>cg,hand5:()=>o_,hangUp:()=>ca,holeMax:()=>Bh,inspect:()=>Wo,keepTargets:()=>fg,lean:()=>ZA,lift:()=>$r,move:()=>pg,newRoll:()=>ug,on:()=>at,pen:()=>Qe,penHold:()=>Yd,penRest:()=>Vh,pencilAt:()=>c_,pick:()=>m_,putBack:()=>Hh,putDown:()=>Xd,quadHit:()=>za,reframe:()=>hg,resetTouch:()=>Jd,rollPage:()=>sr,stepTouch:()=>gg,touch:()=>ii,up:()=>mg,walk:()=>fi,writeTick:()=>jA});var{PI:Zy,cos:Nh,sin:ec,exp:VA}=Math,oa=(n,e,t)=>new V(n,e,t);function Jn([n,e],t,i,r=6){let s=[],a=[],o=[],l=[];for(let[c,u]of[[n[1],0],[e[1],r]])for(let f=0;f<r;f++){let h=f/r*2*Zy;if(s.push(Nh(h)*t,c,ec(h)*t),a.push(Nh(h),0,ec(h)),o.push(...i.map(d=>(d/255)**2*255),255),!u){let d=(f+1)%r;l.push(f,f+r,d,d,f+r,d+r)}}return new He(Qn(new Float32Array(s),new Float32Array(a),new Float32Array(s.length/3*2),new Uint8Array(o),new Uint16Array(l)),yn({vcol:!0,live:1}))}var Er=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function Bd(){let n=Jn([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=Jn([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var $0=n=>(n.layers.enable(1),n.frustumCulled=!1,n),he={on:!1,at:oa(0,0,0),arm:oa(0,0,-1),up:oa(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1,along:null,pinch:!1,head:oa(0,0,0)},ni,tg,Go,Jy,Ky,ng,Lh,$y,kh=[],Uh=[];function HA(){let n=[[.09,.025,.38],[.094,.041,.75],[.098,.046,1.15],[.106,.046,.95],[.108,.044,.65],[.116,.047,1.12],[.14,.05,.95],[.148,.047,.68],[.166,.051,1],[.198,.056,.94],[.215,.055,.7],[.235,.06,1],[.38,.067,.73]],e=[],t=[],i=[],r=[],s=32;n.forEach(([o,l,c],u)=>{for(let f=0;f<s;f++){let h=f*2*Zy/s,d=Nh(h),p=ec(h),v=ec(5*h+14*o)*.003+Nh(8*h-6*o)*.001;e.push(.009+.16*(o-.09)+d*(l+v),-.007-.06*(o-.09)+p*(l+v),o+.003*ec(3*h)),t.push(d,p,u<2?-.9:0);let m=c*(.94+v*40);if(i.push(20*m,24*m,14*m,255),u){let g=u*s+f,S=u*s+(f+1)%s;r.push(g-s,S-s,g,S-s,S,g)}}});let a=Qn(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r));return new He(a,yn({vcol:!0,live:1,gain:.39,probe:[.4,.55,.6]}))}function jy(){let{P:n,N:e}=Pt.poses(),t=Pt.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=j0[0],i[o+1]*=j0[1],i[o+2]*=j0[2];for(let o=0;o<r.length;o+=3){let l=r[o];r[o]=r[o+1],r[o+1]=l}let s=(o,l)=>{o=o.slice();let c=0,u=0,f=0;if(l)for(let h=0;h<o.length;h+=3)Math.abs(o[h+2]-Q0+.006)<.006&&(c-=o[h],u+=o[h+1],f++);for(let h=0;h<o.length;h+=3)if(o[h]=-o[h],l&&o[h+2]>Q0){let d=o[h]-c/f,p=o[h+1]-u/f,v=Math.min(1,.02/Math.hypot(d,p));o[h+2]=Q0,o[h]=c/f+d*v,o[h+1]=u/f+p*v}return o},a=o=>{o=s(o);let l=Pt.ring*3;return o.copyWithin(o.length-l,o.length-2*l,o.length-l),o};Go=[s(n.fist,!0),s(e.fist),a(n.fist)],Jy=[s(n.relax,!0),s(e.relax),a(n.relax)],Ky=[s(n.pinch,!0),s(e.pinch),a(n.pinch)],ng=Pt.tips.pinch.i.slice(),ng[0]*=-1,t.attributes.position.array.set(Go[0]),t.attributes.normal.array.set(Go[1]),$y=yn({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),Lh=yn({vcol:!0,live:1}),Er(Lh),ni=$0(new He(t,Lh)),ni.visible=!1,Ze.add(ni),tg=HA(),ni.add(tg);for(let o=0;o<2;o++){let l=$0(Bd());$0(l.head),l.visible=!1,Ze.add(l),kh.push(l)}for(let o=0;o<2;o++){let l=Bd();l.visible=!1,l.frustumCulled=!1,Ze.add(l),Uh.push(l)}}var qy=-1,j0=[.37,.335,.32],Q0=.045,Xy=oa(),eg=oa(),Ql=oa(),Yy=new Et,Fa=oa(),Dh=oa(0,1,0),GA=[[.04,-.026,-.047],[.04,-.012,-.05]],WA=[.018,-.033,-.062];function Qy(n){let e=he.bare||he.whole;tg.visible=!!he.bare,ni.visible=he.on||he.k>.02,he.k+=((he.on?1:0)-he.k)*(1-VA(-n*5));for(let r of kh)r.visible=!1;if(!ni.visible)return;ni.material=Ue.bare.value?Lh:$y,Lh.uniforms.gain.value=he.pinch?.82:1;for(let r of kh)r.material=r.head.material=ni.material;he.hold?.();let t=he.pinch?Ky:Jy,i=he.open+(e?2:0)+(he.pinch?4:0);if(i!==qy){qy=i;let r=e?2:0,s=ni.geometry.attributes.position,a=ni.geometry.attributes.normal,o=he.open*he.open*(3-2*he.open);for(let l=0;l<s.array.length;l++)s.array[l]=Go[r][l]+(t[r][l]-Go[r][l])*o,a.array[l]=Go[1][l]+(t[1][l]-Go[1][l])*o;s.needsUpdate=a.needsUpdate=!0}Ql.copy(he.arm).normalize(),eg.copy(he.up).addScaledVector(Ql,-he.up.dot(Ql)).normalize(),Xy.crossVectors(eg,Ql),Yy.makeBasis(Xy,eg,Ql),ni.quaternion.setFromRotationMatrix(Yy),ni.position.copy(he.at).addScaledVector(Ql,he.hold?0:(1-he.k)*.3),ni.updateMatrixWorld(),kh.forEach((r,s)=>{if(!he.show[s])return;if(r.visible=!0,he.open>.5){if(r.position.copy(Fa.set(...WA)).applyMatrix4(ni.matrixWorld),he.pinch){r.position.copy(Fa.set(...ng)).applyMatrix4(ni.matrixWorld),r.quaternion.setFromUnitVectors(Dh,he.along),r.position.addScaledVector(he.along,-.004),he.head.copy(r.position).addScaledVector(he.along,.0455);return}r.quaternion.setFromUnitVectors(Dh,Fa.set(-.9,0,-.42).normalize().transformDirection(ni.matrixWorld));return}let a=Fa.set(1,(he.hold?.48:.1)*(s?1:-1),-.12).normalize().transformDirection(ni.matrixWorld).clone();r.quaternion.setFromUnitVectors(Dh,a),r.position.copy(Fa.set(...GA[s])).applyMatrix4(ni.matrixWorld).addScaledVector(a,-.03+.016+(he.hold&&!s?.009:0)+.034*he.pull[s])})}var Es=n=>kh[n].head.localToWorld(Fa.set(0,.042,0)).clone(),tc=[1.585,.7735,.545],e_=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(Dh,Fa.set(ec(r),0,Nh(r)))};function rr(n){for(let e of Uh)e.visible=!1;n==="desk"&&e_(Uh[0],...tc,2.2)}function t_(n,e){let t=Uh[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(Dh,Fa.copy(e).normalize())}function Vd(n,e,t,i,r=0){for(let s=0;s<2;s++){let a=Uh[s];a.visible=s<n,s<n&&e_(a,-.022+(n>1?s?.02:-.018:0),.0016,e+(t-e)*i,1.35+(s?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:Kt,min:Qr,max:es,exp:ic,hypot:Xo,PI:rc,floor:xL}=Math,at={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){},retryCall(){}},We=n=>{try{navigator.vibrate?.(n)}catch{}},og=q(0,1,0),lg={sx:.2,sy:-.42,sz:-.3},Ti=0;function ii(n,e,t,i=.55,r=og){xn(()=>({at:n,up:r}),e,t),Ti=ce.now+i}var Fi=(n=.12)=>{Ti=ce.now+n};async function fi(n){y.hunt&&n==="d42"&&b.at!=="d43"&&(n="d43");let e=vt[b.at].out,t=vt[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(b.at)&&!await fi("d44")||n!=="open"&&!await fi("open"))||t&&!e&&!["door","open"].includes(b.at)&&!await fi("open"))return!1;w.held&&!["desk","dial"].includes(n)&&ca(),y.lifted&&Hh(),b.at!==n&&((vt[n].stand||vt[b.at].stand)&&W("cloth",{g:.25}),Zn(),at.look(n));let i=await mt(n);return i&&e&&n==="open"&&b.at==="open"&&y.phase==="night"&&at.returned(),i&&n==="book"&&b.at==="book"&&y.phase==="night"&&at.page(et.top),i}var qA=n=>!n.at||n.at.includes(b.at)&&b.t>.8;function $r(){w.held||(w.held=!0,w.liftedAt=ce.now,w.hangAsk=0,w.ring=0,W("pick",{at:[1.72,.9,.25],g:.8}),We(12),xn(()=>({at:q(.012,.012,.022).applyQuaternion(te.receiver.quaternion).add(te.receiver.position),up:q(1,.3,.55).transformDirection(ee.matrixWorld)}),"grip","m"),Ti=1/0,at.lift())}function ca(){w.held&&(w.held=!1,Mr(null),W("clack",{at:[1.72,.85,.25],g:.7}),Fi(.4),at.hang())}function Xd(){return!w.held||ce.now-w.liftedAt<2.4?!1:y.talking&&!(ce.now<w.hangAsk)?(w.hangAsk=ce.now+3.2,hi("Tap once more to hang up",3),!1):(Ft(),ca(),!0)}var Cs=null,Bh=n=>To(n)+.24;function XA(n,e){return Cs={i:n,turn:0,full:!1,back:!1,last:0},Ti=1/0,xn(()=>({at:O0(n,w.dial),up:q(0,1,.3),...lg}),"point","i"),{move(t,i){let{a:r,r:s}=Eh(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));a_(It(Cs.turn+a,0,Bh(n)))}e=r},up(t){if(t.cancelled)Cs.full=!1;else if(!t.moved){Cs.auto=!0;return}Cs.back=!0,Fi(.2)}}}function a_(n){let e=Cs;e.turn=n,w.dial=n,Kt(n-e.last)>.13&&(e.last=n,W("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>Bh(e.i)-.07&&(e.full=!0,W("tap",{at:[1.71,.85,.33],g:.9}),We(10))}function YA(n){let e=Cs;if(e&&(e.auto&&(a_(Qr(Bh(e.i),e.turn+n*7)),e.full&&e.turn>=Bh(e.i)-.001&&(e.auto=!1,e.back=!0,Fi(.1))),e.back&&(e.turn=es(0,e.turn-n*5.6),w.dial=e.turn,Kt(e.turn-e.last)>.24&&(e.last=e.turn,W("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;Cs=null,e.full&&at.digit(t)}}var jr=I0[0],Is=I0[1],la=n=>({x:650,y:ta(n)-12}),qo=n=>{let e=Do(n,1,et.y+.015);return e&&{u:(e.x-et.x)/et.w+.5,v:(e.z-et.z)/et.h+.5,p:e}},sr={base:null,page:null,ticks:[],smudge:0,seven:0,thumb:0},o_=()=>pe.stroke||{tilt:0,hold:.3},Fh=628,Oh=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sa"+n))||0;function cg(){let n=innerWidth>innerHeight,e=Math.tan(T0()*rc/360),t=et.w/jr,i,r,s,a;if(n)i=.54,a=0,r=Qr(es(innerWidth*.32,150+Oh("l")),innerWidth-748*i-Oh("r")),s=innerHeight-24-Oh("b"),document.documentElement.style.setProperty("--margin",r+"px");else{let d=62+Oh("t"),p=innerHeight-88-Oh("b");i=Qr(innerWidth/668,(p-d)/850),a=384,r=innerWidth/2,s=p-.35*es(0,p-d-860*i)}let o=1.351,l=q(0,-Math.sin(o),-Math.cos(o)),c=q(0,Math.cos(o),-Math.sin(o)),u=t*innerHeight/(2*e*i),f=l.clone().addScaledVector(q(1,0,0),(r/innerWidth*2-1)*e*ee.aspect).addScaledVector(c,(1-2*s/innerHeight)*e),h=As(a/jr,898/Is).addScaledVector(f,-u);vt.decide={p:h.toArray(),at:h.clone().add(l).toArray(),look:[.05,.06,.05]}}var ZA=(n=1.2)=>(cg(),mt("decide",n));function hg(){b.at==="decide"&&(cg(),b.p.set(...vt.decide.p),b.ox=b.oy=0,b.from&&b.from.b.copy(b.p))}function qd(n,e,t=0){let i=qo(tr(n,e));if(!i)return"";let r=(c,u)=>No(As(c/jr,u/Is)),s=(c,u,f)=>Xo(c.x-u.x,c.y-u.y)/f,a=s(r(600,Fh),r(700,Fh),100),o=s(r(650,Fh-50),r(650,Fh+50),100),l=i.u*jr;return Kt(i.v*Is-Fh)*o>Qr(24,62*o*.72)+t?"":l>650-es(34,23/a)-t/a&&l<jr+6?"box":l>44&&l<482+t/a?"name":""}var Oa={on:""};function ig(n){if(Oa.on!==n)if(Oa.on=n,Ha(),n){let e=n==="box"?[654,624]:[470,634];Yd(),Qe.tu=e[0]/jr,Qe.tv=e[1]/Is,Qe.tup=.004}else Vh()}var l_=()=>y.deciding&&!y.verdict||y.paradeChoice&&!y.morningAnswer;function JA(n){let e=qd(n.x0,n.y0),t=!!e;return t&&(ig(e),We(8),W("tap",{at:[1.46,.78,.45],g:.22,rate:1.4})),{move(i,r){t&&qd(i,r,9)!==e&&(t=!1,ig(""))},up(i){if(ig(""),!(!t||i?.cancelled||!l_())){if(y.paradeChoice)y.morningAnswer=e==="name"?"ask":"tick";else{y.verdict=e==="name"?"missing":"present";let r=la(5),s=No(As(r.x/jr,r.y/Is));pe.stroke={tilt:+It((i.x-s.x)/60,-.3,.3).toFixed(3),hold:+It(ce.now-n.t0,.12,1.1).toFixed(2)}}We(18)}}}}var KA=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function ug(n,e=!1){let t=sr;return t.base=ny([],e),t.total=n.every(i=>i),t.page=KA(t.base),t.ticks=n.slice(),t.smudge=t.seven=t.thumb=0,t.drops=[],Ha(),t.page}function Ha(n=-1,e=1){let t=sr,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),(y.deciding||y.paradeChoice)&&(i.save(),i.fillStyle=Oa.on==="name"?"rgba(120,34,12,.42)":"rgba(172,65,20,.15)",i.fillRect(102,599,400,56),Oa.on==="name"&&(i.fillStyle="#5d1a0e",i.fillRect(122,650,346,5)),Oa.on==="box"&&(i.fillStyle="rgba(120,34,12,.42)",i.fillRect(617,600,66,55)),i.strokeStyle=Oa.on==="box"?"#5d1a0e":"#872f1b",i.lineWidth=Oa.on==="box"?8:4,i.strokeRect(617,600,66,55),i.restore()),y.secondMark&&Wl(i,578,la(5).y,y.secondMark,"#342b26"),y.phase==="roll"&&y.verdict==="missing"&&ct(i,"MISSING",476,638,25,"form","#84291f"),t.ticks.forEach((s,a)=>{if(s||a===n){let o=la(a);Wl(i,o.x,o.y,a===n?e:1,void 0,1,a===5&&y.phase!=="last"?o_().tilt:0)}}),t.thumb&&ey(i,462,878,t.thumb),t.smudge&&!t.ticks[5]){let s=la(5);Wl(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&Wl(i,s.x,s.y)}t.total&&(ct(i,"8",440,904,54,"lee","#1b2450"),t.seven||ct(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(t.total&&Qv(i,432,886,44,"#3a3836",5),ct(i,"7",486,904,54,"lee","#3a3836"),ct(i,"1",658,904,50,"lee","#3a3836"));for(let[s,a,o]of t.drops||[]){let l=i.createRadialGradient(s,a,1,s,a,o*1.5);l.addColorStop(0,"rgba(46,50,72,.34)"),l.addColorStop(.7,"rgba(70,60,48,.30)"),l.addColorStop(.86,"rgba(60,48,34,.46)"),l.addColorStop(1,"rgba(70,58,40,0)"),i.fillStyle=l,i.beginPath(),i.ellipse(s,a,o*1.5,o*1.35,.3,0,7),i.fill()}let r=et.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var Wd=q(.8,.46,.6).normalize();function c_(n,e,t=.002,i=!1){let r=As(n,e,t);return i?ko(r.clone().addScaledVector(Wd,.1695),Wd.clone().negate()):ko(r,Wd),r}var Qe={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function Yd(n=!0){Qe.on=n,n?(Qe.lay=!1,xn(()=>({at:Qe.p.clone().addScaledVector(Wd,Qe.rub?.07:.06),up:q(-.45,1,.25),...lg}),"pinch","i"),Ti=1/0):Fi(0)}function Vh(){Qe.on=!1,Qe.lay=!0,Fi(0)}var zh=null;function $A(){let n=y.phase==="night"&&!y.busy&&!y.corrected&&b.at==="book"&&b.t>=1&&et.top===1&&et.sheets[1]?.f<.05&&(y.reveal||y.read?.has("faizal"))&&!Mi?.h&&!ui;if(n&&!Qe.on){let e=la(5);Qe.offer=Qe.rub=!0,Qe.tu=e.x/jr+.02,Qe.tv=e.y/Is+.03,Qe.tup=.012,Yd()}else!n&&Qe.offer&&(Qe.offer=!1,Mi?.h?y.rubbing||(Qe.on=Qe.rub=!1,Qe.lay=!0):(Qe.rub=!1,Vh()))}function jA(n){zh={i:n,k:0},W("tick",{at:[1.46,.78,.45],g:.8})}function QA(n){ui?.alone&&(b.at==="book"&&et.top===1?u_(n):Zd()),$A();let e=1-ic(-n*13);if(Qe.u+=(Qe.tu-Qe.u)*e,Qe.v+=(Qe.tv-Qe.v)*e,Qe.up+=(Qe.tup-Qe.up)*e,zh){let t=zh;t.k=Qr(1,t.k+n*2.6);let i=la(t.i),r=Qr(1,t.k*2.6),s=es(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),o=i.y-2+20*r-46*s;Qe.u=Qe.tu=a/jr,Qe.v=Qe.tv=o/Is,Qe.up=6e-4,Qe.tup=6e-4,Ha(t.i,t.k),t.k===1&&(sr.ticks[t.i]=1,Ha(),zh=null,Qe.tup=.018)}if(Qe.on)Qe.p=c_(Qe.u,Qe.v,Qe.up,Qe.rub);else if(Qe.lay){let t=et.sheets[et.top];t&&t.canvas===sr.page&&t.f<.05?ko(As(b.at==="decide"?.915:.93,.86,.005),q(-.04,.012,-1)):ko(As(1.1,.86,-.012),q(.06,.01,-1))}else ko(null,og,!1)}var ui=null;function e5(n){let e=n.x0,t=n.y0,i=ce.now,r=0,s=null,a=la(5),o={u:a.x/jr,v:a.y/Is};return Qe.offer=!1,ui={at:{...o},home:o,begun:!1,sound:0,alone:!1},y.rubbing=Qe.rub=!0,Yd(),Qe.tup=.001,Qe.tu=o.u,Qe.tv=o.v,{step(l){!s&&(ui?.begun||ce.now-i>.4)&&u_(l)},move(l,c){if(s)return s.move(l,c);if(!ui)return;let u=qo(tr(l,c)),f=Xo(l-e,c-t);if(e=l,t=c,r+=f,!u)return;let h=Kt(u.u-o.u)>.15||Kt(u.v-o.v)>.075;if(h&&!ui.begun)return ui=null,y.rubbing=Qe.rub=!1,Vh(),s=f_(n),s.move(l,c);ui.at.u=It(u.u,o.u-.05,o.u+.05),ui.at.v=It(u.v,o.v-.03,o.v+.03),!h&&(ui.begun||r+(y.scrubs||0)>(Kt(l-n.x0)>Kt(c-n.y0)?12:42))&&h_(Qr(f,40)/700)},up(l){if(s)return s.up(l);ui&&(ui.begun||(y.scrubs=(y.scrubs||0)+r,W("tap",{at:[1.46,.78,.47],g:.3}),at.dab()),y.rub>.5&&!y.corrected&&!l?.cancelled?ui.alone=!0:Zd())}}}function Zd(){ui=null,y.rubbing=Qe.rub=!1,y.corrected||Vh()}function h_(n){if(y.corrected||y.busy||y.phase!=="night")return;let e=ui;e.begun||(e.begun=!0,at.pull("rub")),y.rub=Qr(y.rubMax??1,y.rub+n),sr.ticks[5]=0,sr.smudge=es(.1,y.rub),Ha(),ce.now>e.sound&&(e.sound=ce.now+.17,W("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),y.rub>=1&&(y.corrected=!0,Zd(),at.rubbed())}function u_(n){let e=ui;if(!e)return;if(y.busy||y.phase!=="night"){Zd();return}let t=ce.now*15;Qe.tu=e.at.u+.03*Math.sin(t),Qe.tv=e.at.v+.012*Math.sin(t+.5),h_(n*(e.alone?.36:.27))}function f_(n){let e=et,t=e.sheets.length-1,i=0,r=null,s=!1,a=n.y0,o=qo(tr(n.x0,n.y0));return{step(){s||i||!o||e.top<2||y.phase!=="night"||b.at!=="book"||b.t<1||ce.now-n.t0<.3||(s=!0,We(8),Ft(),n_(o.v),mt("reading",.45))},move(l,c){if(s){vt.reading.v=It(vt.reading.v-(c-a)/innerHeight*.8,.16,.86),a=c,n_(vt.reading.v),b.at==="reading"&&b.t>=1?b.p.set(...vt.reading.p):b.from&&b.from.b.set(...vt.reading.p);return}let u=(n.y0-c)/(innerHeight*.34);if(!i&&Kt(u)>.03){if(i=u>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,W("page",{at:[1.4,.78,.45],g:.55,rate:.95}),xn(()=>({at:As(.8,It(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(rc*It(r.f))),up:q(-.2,1,.2),...lg}),"pinch","i"),Ti=1/0}r&&(r.to=i>0?It(u):It(1+u))},up(l){if(s){mt("book",.45);return}if(r){r.held=!1;let c=i>0?r.to:1-r.to;!l.cancelled&&c>.22?(Lo(i),at.page(e.top)):r.to=i>0?0:1,Fi(.1)}else if(!l.cancelled&&!l.moved&&!i){let c=qo(tr(l.x,l.y));c&&c.v>.55&&e.top<t?(Lo(1),W("page",{at:[1.4,.78,.45],g:.55}),at.page(e.top)):c&&c.v<.2&&e.top>1&&(Lo(-1),W("page",{at:[1.4,.78,.45],g:.55}),at.page(e.top))}}}}function n_(n){let e=Math.tan(T0()*rc/360),t=et.w*(ee.aspect>1?1.06:.86),i=es(.13,t/(2*e*ee.aspect)),r=As(ee.aspect>1?.5:.46,n);vt.reading.v=n,vt.reading.p=[r.x,r.y+i,r.z+.012],vt.reading.at=r.toArray()}var _t=null,sg=new V,i_=new Nt;function Wo(n){let e=Ln[n];if(_t)return;_t={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},Ze.attach(e),_t.p1=e.position.clone(),_t.q1=e.quaternion.clone(),y.lifted=n,W("page",{g:.35,rate:1.25});let t=Zs[n].w,i=Zs[n].h,r=Math.tan(ee.fov*rc/360);_t.d=es(t/(2*r*ee.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),xn(()=>({at:q(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:q(.5,.45,.7).transformDirection(ee.matrixWorld)}),"pinch","t"),Ti=1/0,at.find(n)}function Hh(){!_t||!_t.to||(_t.to=0,Fi(.05),W("page",{g:.25,rate:1.1}))}function t5(n){if(!_t)return;_t.k+=(_t.to-_t.k)*(1-ic(-n*8));let e=pt(_t.k),t=_t.m;sg.set(0,.012+.002*Math.sin(ce.now*1.3),-_t.d).applyMatrix4(ee.matrixWorld),i_.copy(ee.quaternion),_t.to||(_t.parent.updateWorldMatrix(!0,!1),_t.p1.copy(_t.p0).applyMatrix4(_t.parent.matrixWorld),_t.parent.getWorldQuaternion(_t.q1),_t.q1.multiply(_t.q0)),t.position.lerpVectors(_t.p1,sg,e),t.quaternion.slerpQuaternions(_t.q1,i_,e),!_t.to&&_t.k<.02&&(_t.parent.add(t),t.position.copy(_t.p0),t.quaternion.copy(_t.q0),t.material.uniforms.probe.value.copy(_t.pr),_t=null,y.lifted=null)}var n5=(n,e)=>{let t=Do(tr(n,e),2,.006);return t?q(It(t.x,-.4,.42),It(t.y,.5,1.95),.004):q(0,1.3,.004)};function i5(n){let e=n5(n.x0,n.y0),t=ce.now,i=!1,r=!1;return xn(()=>({at:e,up:og,sx:.22,sy:-.34}),"fist","k"),Ti=1/0,{step(){if(!i&&!r&&ce.now-t>.34){i=!0,y.pressing=!0,vt.press.p[0]=It(e.x+.14,-.26,.3),vt.press.at[0]=It(e.x-.12,-.45,.3);let s=q(It(e.x,-.36,.3),It(e.y,1.12,1.42),.032);xn(()=>({at:s,up:q(0,.25,1),arm:q(.42,-.75,.55)}),"palm","p"),W("cloth",{g:.3}),mt("press",.7),at.press(!0)}},move(s,a,o,l){if(i)M0(o*.5,l*.5);else if(Xo(s-n.x0,a-n.y0)>22&&ce.now-t<.3)return r=!0,Zn(),"look"},up(s){r=!0,i?(y.pressing=!1,at.press(!1),Fi(.05),b.at==="press"&&(y.choiceReady&&!y.opened&&!y.corrected?mt("choice",1.35):mt("door",.6))):b.at==="door"&&!s.cancelled&&(Pt.tap=1,W("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),w.rattle=es(w.rattle,.12),We(14),Fi(.5),at.knock(ce.now))}}}var r5=()=>q(-.385+w.bolt*.083,1.15,.058),nc={at:[-.38,1.15,.05]};function s5(n){let e=Do(tr(n.x0,n.y0),2,.05)?.x??0,t=w.bolt,i=w.bolt,r=w.bolt,s=0,a=w.bolt,o=ce.now;y.bolting=!0,xn(()=>({at:r5(),up:q(.1,1,.25)}),"pinch","i"),Ti=1/0,W("bolt_move",{...nc,g:.35,rate:1.2});let l=u=>{let f=w.bolt;w.bolt=u,Kt(u-r)>.16&&(r=u,W("bolt_move",{...nc,g:.7,rate:.92+Math.random()*.16}),We(8)),(u===0&&f>0||u===1&&f<1)&&(W("bolt_clack",{...nc,g:1}),We(22))},c=!1;return{step(u){if(c||!y.siege||!w.bolt||i>.97||ce.now-o<.15)return;let f=es(0,w.bolt-.42*u);t-=w.bolt-f,l(f),a=f},move(u){Kt(u-n.x0)>6&&(c=!0);let f=Do(tr(u,n.y0),2,.05);if(!f||!c)return;let h=t+(f.x-e)/.083*.82;!y.allowBolt&&h>.3&&(h=.3+(h-.3)*.16),h=It(h,0,y.allowBolt?1:es(.46,i)),s*(h-a)>0?a=h:Kt(h-a)>.07&&(s=Math.sign(h-a),a=h),l(h)},up(u){if(y.bolting=!1,Fi(.15),!c&&!u?.cancelled&&y.checkDoor&&!y.doorKnows&&!y.reveal&&ce.now-o<.34){W("knock_me",{...nc,g:1}),We(14),w.rattle=.12,at.knock(ce.now);return}!y.allowBolt&&c&&w.bolt>i&&!u?.cancelled&&(W("rattle",{...nc,g:.6}),at.locked("bolt"));let f=w.bolt,h=!y.allowBolt||u?.cancelled?f>.95&&y.allowBolt?1:0:f>.97?1:f<.1||s<=0?0:f>.4?1:0;h!==f&&(W("bolt_clack",{...nc,g:.9}),We(18)),w.bolt=h,h||(w.creep=0),h===1&&i<.97&&at.unbolt()}}}function a5(n){let e=0,t=!1,i=()=>{t||(t=!0,Fi(.25),We(10),at.push())},r=()=>{Vd(1,.3,.16,e)};return r(),xn(()=>({at:q(-.022,.012,.335-.14*e),up:q(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),Ti=1/0,W("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(s,a){t||(e=It((n.y0-a)/(innerHeight*.16)),e>=1&&i())},up(s){!t&&!s?.cancelled&&i()}}}function o5(){let n=ce.now,e=w.bolt>.9&&y.allowBolt,t=!1,i=0;xn(()=>({at:q(-.33,.995-.03*w.handle,.05),up:q(0,.5,1)}),"grip","m"),Ti=1/0;let r=()=>{t||(t=!0,at.open())};return{step(){t||(w.handle=Qr(1,w.handle+.2),e?ce.now-n>.3&&r():ce.now>i&&(i=ce.now+1.1,w.rattle=.7,W("rattle",{at:[-.35,1,.04],g:.7}),We([10,40,10]),at.locked()))},move(){},up(s){Fi(.3),e&&!s.cancelled&&r()}}}var Rs=null,ag=.98;function Ba(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=ag+(t-ag)*n.scale.x,n.scale.y=1+.1*Math.sin(e*rc),n===te.ravicover&&l5(n.visible,e)}function l5(n,e){let t=te.kitbag;t.position.y=w.bagY-(n?.1*(1-pt(It(e*1.3))):0),n&&(t.visible=e>.08)}function c5(n){Rs=null;let e=te.ravishape.visible?te.ravishape:te.ravicover,t=0,i=!1;xn(()=>({at:q(2.38-1.2*t,.9-.12*t,2.42),up:q(0,1,0)}),"grip","m"),Ti=1/0;let r=0,s=Qr(170,innerHeight*.24);function a(){i=!0,Fi(.1),Ba(e,0),at.pull(e===te.ravishape?"shape":"cover")}return{move(o,l){i||(t=It(Xo(o-n.x0,l-n.y0)/s),Kt(t-r)>.3&&(r=t,W("blanket",{at:[1.7,.8,2.5],g:.6})),Ba(e,pt(t)*.9),t>=1&&a())},up(o){if(!i){if(!o?.cancelled&&t>=.6)return a();o?.cancelled||(at.tug?.(),t<.3&&(t=.45,W("blanket",{at:[1.7,.8,2.5],g:.55}),Ba(e,pt(t)*.9),We(9))),Fi(.1),Rs={o:e,k:pt(t)*.9}}}}}var En=(...n)=>e=>On(e,n),rg=new Nt,Hd=new V,Gd=new V,za=(n,e=.012)=>t=>{let i=Ln[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(rg).invert(),Hd.copy(t.origin).sub(sg.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(rg),Gd.copy(t.direction).applyQuaternion(rg);let r=-Hd.z/Gd.z;if(!(r>0))return null;let s=Hd.x+Gd.x*r,a=Hd.y+Gd.y*r;return Kt(s)>=Zs[n].w/2+e||Kt(a)>=Zs[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},sc=[["L",2.55,0,"kumar"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),h5=()=>y.phase==="night",Lt=()=>h5()&&!y.busy,d_=()=>Lt()&&w.door<.15,r_=()=>d_()||y.morning===1&&w.door<.15,p_=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function u5(n,e,t){let i=n>=4,r="padlock"+n;if(vt[r]||(vt[r]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await fi(r)||!Lt())return;ii(q(e,.99,t),"pinch","i",.54),W("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),We(14),at.find("padlock"+n);let s=y.triedLocks||=new Set;if(s.add(n),s.size!==2||y.lockEcho||(y.lockEcho=!0,await N(1.3),!Lt()||b.at!==r||y.ringing||y.siege))return;let[a,o]=p_[[...s][0]];W("rattle",{at:[a,1,o],g:1.4,ref:3,rate:.87}),Vt("(The first padlock rattles again.)","",2.5,2)}async function f5(){if(!(!await fi("drawer")||!Lt())&&(ii(q(1.72,.655,.69),"grip","m",.6),W("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),We([15,65,18]),at.find("drawer"),b.shake=.12,Vt("(The drawer sticks.)","",1.6,2),await N(.82),!(!Lt()||b.at!=="drawer"||y.ringing||y.siege)&&!y.drawerEcho)){y.drawerEcho=!0;for(let n=0;n<2;n++)W("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await N(.4);Vt("(Two knocks from inside the drawer.)","",2.8,2)}}function d5(n){if(y.watch!=="drop")return null;let e=!1;return{move(){},step(){if(y.watch!=="drop"||n.moved||y.reported)return;let t=ce.now-n.t0;t>.32&&!e&&(e=!0,We(9),hi("Keep holding to report Ravi missing",1/0)),t>=.85&&(y.reported=!0,We(24))},up(){y.watch!=="drop"||y.reported||(n.cancelled||n.moved||ce.now-n.t0>.32?at.retryCall():ca())}}}var p5=()=>[.125,.055,-.05].map(n=>he.at.clone().addScaledVector(he.arm,-n)),m5=(n,e)=>{let t=p5();return Ah(n,e,t)<It(Th(t[1],.062),38,88)};function g5(){Ti=1/0,xn(()=>({at:he.at.clone().addScaledVector(he.arm,-.1).addScaledVector(he.up,.01),up:q(.6,.6,.6),sx:.12,sy:-.3,sz:.06}),"grip","i")}var Va=[{id:"drawer",when:Lt,hit:En(1.72,.65,.675,.43,.13,.055),tap:f5},...p_.map(([n,e],t)=>({id:"padlock"+t,when:Lt,hit:En(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>u5(t,n,e)})),{id:"checkHand",exact:!0,when:()=>y.checkHand,hit:(n,e,t)=>pe.assist||m5(e,t)?.001:null,grab:()=>(y.openingHand=!0,g5(),We(9),{move(){},up(n){pe.assist&&!n.cancelled||(y.openingHand=!1,Fi(.2))}})},{id:"offHand",when:()=>y.checkHand,hit:()=>.002,tap(){}},{id:"answerLee",when:()=>y.answerNow,hit:()=>0,tap:()=>{y.triedAnswer=!0,y.answerNow=!1,We(12)}},{id:"watchPhone",when:()=>y.watch==="lift"||y.watch==="drop",hit:En(1.72,.87,.26,.36,.28,.34),grab:d5,tap:()=>{y.watch==="lift"&&$r()}},{id:"tapping",when:()=>y.tapping&&w.held,hit:()=>.001,grab:n=>{let e=!1;return{move(){},step(){!e&&y.tapping&&y.taps.length<3&&w.held&&ce.now-n.t0>=.8&&(e=!0,We(18),ca())},up(t){e||t.cancelled||t.moved||!y.tapping||!w.held||y.taps.length>=3||(Pt.tap=.8,W("tap",{via:"phone",g:1.6,rate:.8}),We(12),at.tapped(ce.now),hi(["","Two more taps","One more tap","Listen"][y.taps.length],1/0))}}}},{id:"match",when:()=>Lt()&&y.phase==="night"&&y.match==="desk"&&(y.tested||["desk","book","dial"].includes(b.at)),hit:n=>On(n,[tc[0],tc[1],tc[2]+.01,.085,.04,.075])&&.01,tap:async()=>{!["desk","book","dial"].includes(b.at)&&!await fi("desk")||y.opened||y.reveal||y.match!=="desk"||(ii(q(...tc),"pinch","i",.5,q(.3,1,.2)),at.take())}},{id:"push",when:()=>Lt()&&y.match==="pocket",at:["gap"],hit:()=>.001,grab:a5},{id:"title",when:()=>y.phase==="title",hit:()=>0,tap:()=>at.title()},{id:"putback",when:()=>_t&&_t.to,hit:()=>0,tap:Hh},{id:"decision",exact:!0,when:l_,at:["decide"],hit:(n,e,t)=>qd(e,t)?.001:null,grab:JA},{id:"tick",when:()=>y.phase==="roll"||y.phase==="last"&&b.at==="book",at:["book"],hit:n=>{let e=qo(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*Is+12-ta(0))/62);return t<0||t>7||e.v<.26?null:(Va.row=t,.01)},tap:()=>at.tick(Va.row)},{id:"rub",when:()=>y.phase==="night"&&Lt()&&!y.corrected&&et.sheets[et.top]?.canvas===sr.page&&et.sheets[et.top].f<.05,at:["book"],hit:n=>{let e=qo(n),t=la(5);return e&&Kt(e.u-t.x/jr)<.12&&Kt(e.v-t.y/Is)<.052?.01:null},grab:e5},{id:"page",when:()=>Lt()&&y.phase!=="last",at:["book"],hit:En(1.4,.78,.475,.26,.04,.36),grab:f_},{id:"book",when:()=>Lt()&&b.at!=="book",hit:n=>b.at==="choice"?On(n,[1.39,.78,.48,.62,.36,.52]):On(n,[1.4,.78,.475,.26,.05,.36]),go:"book"},{id:"dial",when:()=>(Lt()||y.watch==="dial")&&!Cs&&!(y.ringing&&!w.held),at:["dial"],hit:n=>{let{r:e}=Eh(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=Eh(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Kt(e.a-To(r));s=Qr(s,Kt(s-2*rc)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(w.held||$r(),XA(t,e.a))}},{id:"phone",when:Lt,hit:En(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(w.held){Xd();return}if(We(8),b.at==="dial"||y.ringing&&b.at==="desk")$r();else{let n=y.ringing;await fi(n?"desk":"dial")&&(n||y.ringing)&&$r()}}},{id:"torch",when:()=>Lt()&&!w.torch,hit:En(1.94,.77,.48,.17,.12,.22),tap:async()=>{b.at!=="desk"&&b.at!=="dial"&&!await fi("desk")||(w.torch=!0,w.torchOn=!0,W("torch",{g:.7}),W("cloth",{g:.3}),We(12),at.find("torch"))}},{id:"leaf",when:()=>Lt()&&w.doorTo>.5&&w.door>.7,at:["open","door"],hit:En(.43,1.03,.45,.12,2.02,.92),tap:()=>{ii(q(.4,1,.8),"palm","p",.5),at.shut()}},{id:"follow",at:["hall"],when:()=>Lt()&&y.hunt?.state==="lure",hit:n=>On(n,[y.hunt.x,1,-1.15,1.4,2.4,1.55]),go:"d43"},{id:"out",when:()=>Lt()&&w.door>.7,at:["open","door"],hit:En(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>Lt()&&w.door>.7&&vt[b.at].out,hit:En(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:Lt,at:["d"+n],hit:za("p_str"+n,.02),tap:()=>{let e=Ln["p_str"+n].position;ii(q(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),W("tap",{at:[e.x,e.y,e.z],g:.4}),at.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>Lt()&&vt[b.at].out,hit:En(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(b.at!=="d"+n){fi("d"+n);return}let e=vt[b.at].at[0]+.5;ii(q(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)W("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});at.other(n)}})),{id:"bolt",when:r_,at:["door"],hit:n=>{let e=On(n,[-.385+w.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:s5},{id:"handle",when:r_,at:["door"],hit:n=>{let e=On(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:o5},{id:"switch",when:Lt,at:["door","lockRavi","orders"],hit:En(-.66,1.32,.02,.13,.17,.06),tap:()=>{ii(q(-.65,1.32,.035),"point","i",.5),W("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),at.switch()}},{id:"gap",when:d_,at:["door"],hit:En(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:Lt,at:["door"],hit:n=>w.door<.1?On(n,[0,1.15,0,.92,1.8,.03]):null,grab:i5},{id:"knockout",when:()=>y.shutOut,hit:n=>On(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=q(It(tr(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);ii(e,"fist","k",.5),W("knock_me",{at:[e.x,1.3,-.1],g:1}),w.rattle=.12,We(14),at.knock(ce.now)}},{id:"door",when:()=>Lt()&&b.at!=="door"&&!vt[b.at].out&&w.door<.7,hit:En(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>Lt()&&!["door","open"].includes(b.at)&&!vt[b.at].out&&w.door>.7,hit:En(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>Lt()&&!w.held,at:["desk","dial"],hit:za("p_card",.012),tap:()=>Wo("p_card")},{id:"lever",when:Lt,at:["desk","dial"],hit:En(1.575,1.66,.02,.12,.26,.08),tap:()=>{W("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),We(8),at.lever()}},{id:"orders",when:Lt,hit:En(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_photo"].map(n=>({id:n,when:()=>Lt()&&Kt(w.lockRavi)>1,at:["lockRavi"],hit:za(n,.026),tap:()=>Wo(n)})),{id:"p_birthday",when:()=>Lt()&&Kt(w.lockRavi)>1,at:["lockRavi"],hit:za("p_birthday",.03),tap:()=>Wo("p_birthday")},{id:"p_cig",when:()=>Lt()&&Kt(w.lockLee)>1,at:["lockLee"],hit:za("p_cig",.03),tap:()=>Wo("p_cig")},{id:"boots",when:()=>Lt()&&Kt(w.lockLee)>1,at:["lockLee","low"],hit:En(-1.6,.2,.3,.5,.3,.5),tap:async()=>{b.at!=="low"&&!await fi("low")||(ii(q(-1.52,.2,.46),"point","i",.9),W("drip",{at:[-1.5,.2,.4],g:.8}),at.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:Lt,hit:En(e,.97,.28,.58,1.85,.54),tap:async()=>{if(b.at!==n){let t=!["lockRavi","lockLee","low"].includes(b.at);if(!await fi(n))return;if(Kt(w[n+"To"])>1||t&&y.found.size<1){n==="lockRavi"&&Kt(w.lockRaviTo)>1&&nt(-.76,1.27,.5,.9);return}}Kt(w[n+"To"])<1?x5(n,e):n==="lockRavi"&&(W("page",{g:.25}),nt(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>Lt()&&!y.bare,at:["bed"],hit:En(1.95,.68,2.55,1.95,.6,1),grab:c5},{id:"bedRavi",when:Lt,hit:En(1.95,.62,2.55,1.95,.6,1),go:"bed"},...sc.map(n=>({id:"sleep",when:Lt,hit:En(...n.box),tap:async()=>{Xo(ee.position.x-n.at[0],ee.position.z-n.at[2])>2.9?await fi(n.at[2]>4?"aisle":"bed")&&nt(...n.at):at.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:Lt,hit:En(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],Ga=n=>Va.unshift(...n),fg=n=>{let e=new Set(n);for(let t=Va.length;t--;)e.has(Va[t].id)||Va.splice(t,1)};function x5(n,e){let t=Kt(w[n+"To"])<1;w[n+"To"]=t?2.6*(w.lockSign||1):0,ii(q(e+.22,1.15,.56),"pinch","i",.5),W(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),at.noise?.([e,1.2,.5]),We(12),t&&(at.find(n),n==="lockRavi"&&nt(-.76,1.27,.5,.9))}var v5=["door","lockRavi","third","him","aisle","window","desk"];function y5(n,e){let t=Do(tr(n,e),1,0);if(t&&vt[b.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Kt(t.x)>2.9)return null;let i=null,r=9;for(let s of v5){let a=Xo(vt[s].p[0]-t.x,vt[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var _5=new Set(["follow","in","count42","count43","count44","d42","d43","knockout","putback"]);function m_(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=tr(n+r,e+s);for(let l of Va){if(l.exact&&(r||s)||y.phase==="night"&&vt[b.at].out&&!_5.has(l.id)||l.when&&!l.when()||l.at&&!qA(l))continue;let c=l.hit(o,n+r,e+s);c==null||c!==c||c+a<i&&(i=c+a,t=l)}if(t&&!r&&!s)break}return t}function s_(n){w.held&&!Xd()||fi(n)}var Mi=null;function dg(n,e,t,i){if(at.any(),Mi){if(!i)return;Wa(Mi.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:ce.now,moved:!1,h:null,target:null,trip:b.trip};if(Mi=r,w.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(b.at)){r.target={tap(){w.torchOn=!w.torchOn,W("torch",{g:.6,rate:w.torchOn?1:.92}),We(8)}};return}r.target=m_(e,t),Ia("tap",{scene:y.phase,at:[+(e/innerWidth).toFixed(2),+(t/innerHeight).toFixed(2)],hit:r.target?.id||null,meant:Fy()}),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function pg(n,e,t){let i=Mi;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,Xo(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&y.phase!=="title"&&(b.grab=!0,M0(r,s))}function mg(n){let e=Mi;if(!e||e.id!==n)return;if(Mi=null,b.grab=!1,!e.moved&&!e.h&&!y.opened&&["d42","d43"].includes(b.at)&&(y.hunt?.calls||y.hunt?.state==="retreat"||ce.now<y.backBy)&&!e.target?.id?.startsWith("count")){fi("open");return}if(e.h){e.h.up(e);return}if(e.trip!==b.trip)return;if(e.moved){let i=vt[b.at].up;i&&b.t>=1&&Lt()&&Kt(e.x-e.x0)>innerWidth*.3&&Kt(e.x-e.x0)>Kt(e.y-e.y0)*1.3&&s_(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==b.at&&fi(t.go);else if(Lt()){let i=y5(e.x,e.y),r=vt[b.at].up;r?s_(r):w.held?Xd():i&&i!==b.at&&fi(i)}}}var Wa=n=>{if(Mi&&(n==null||n===Mi.id)){let e=Mi;Mi=null,b.grab=!1,e.cancelled=!0,e.h?.up(e)}};function gg(n){Mi?.h&&Mi.trip!==b.trip&&Wa(),Mi?.h?.step?.(n),YA(n),QA(n),t5(n),w.handle>.01&&(w.handle*=ic(-n*5)),Rs&&(Rs.k*=ic(-n*7),Ba(Rs.o,Rs.k),Rs.k<.01&&(Ba(Rs.o,0),Rs=null)),w.boltTurn=(w.boltTurn||0)+((y.bolting?.5:0)-(w.boltTurn||0))*(1-ic(-n*12)),An.muffle+=((y.pressing?1:b.at==="gap"?.7:b.at==="door"?.25:0)-An.muffle)*(1-ic(-n*6)),An.inside=pt(Kt(w.door)/1.2),ce.now>Ti&&(Zn(),Ti=1/0)}function Jd(){Mi=null,Oa.on="",Cs=null,zh=null,Rs=null,Ti=0,rr(""),Qe.on=Qe.lay=Qe.rub=Qe.offer=!1,ui=null,w.dial=0,_t&&(_t.m.material.uniforms.probe.value.copy(_t.pr),_t.parent.add(_t.m),_t.m.position.copy(_t.p0),_t.m.quaternion.copy(_t.q0),_t=null),y.lifted=null,Zn(),w.held=!1}var Rn=(...n)=>new V(...n),Kd={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},$d={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function _g([n,e,t,i]){let r=Rn(...t).normalize(),s=Rn(...i).cross(r).normalize(),a=r.clone().cross(s);return{origin:Rn(...n),pivot:Rn(...e),axes:new dt().set(r.x,s.x,a.x,r.y,s.y,a.y,r.z,s.z,a.z)}}var Oi=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function b5(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),r=new Map,s=l=>{for(;i[l]!==l;)l=i[l]=i[i[l]];return l};for(let l=0;l<e.count;l++){let c=Math.round(e.getX(l)*1e4)+","+Math.round(e.getY(l)*1e4)+","+Math.round(e.getZ(l)*1e4);r.has(c)||r.set(c,l),i[l]=r.get(c)}for(let l=0;l<t.length;l+=3){let c=s(t[l]);i[s(t[l+1])]=c,i[s(t[l+2])]=c}let a=new Map;for(let l=0;l<e.count;l++){let c=s(l);a.has(c)||a.set(c,{count:0,at:Rn()});let u=a.get(c);u.count++,u.at.add(Rn().fromBufferAttribute(e,l))}for(let l of a.values())l.at.divideScalar(l.count);let o=[...a.values()].sort((l,c)=>c.count-l.count);return{at:l=>a.get(s(l)),cloth:o[0],head:o[1]}}var g_={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},vg=Rn(0,1,0);function w5(n,e){let[t,i,r]=g_[e],s=Rn(...t),a=i*Math.PI/180,o=p=>p.clone().sub(s).applyAxisAngle(vg,-a);if(e==="slump")return o;let l=[],c=[],u=[],f=[];for(let p of[-1,1]){let v=l.length/3;for(let m=0;m<=6;m++)for(let g=0;g<=6;g++){let S=m/6,I=g/6,_=p*(.01+.049*S+I*(.052-.018*S)),C=.032*S-.062*I*(1-S)-.018*I*S,R=r-.076*S*S+.011*Math.sin(I*Math.PI)-.014*I*S+.002,x=Rn(_,C,R).applyAxisAngle(vg,a).add(s);if(l.push(...x.toArray()),c.push(I,S),f.push(_,C,R,4),m&&g){let E=v+m*7+g;u.push(E-8,E-7,E,E-8,E,E-1)}}}let h=new yi;h.setAttribute("position",new Wt(new Float32Array(l),3)),h.setAttribute("uv",new Wt(new Float32Array(c),2)),h.setAttribute("prop",new Wt(new Float32Array(l.length/3*4),4)),h.setAttribute("anatomy",new Wt(new Float32Array(f),4)),h.setIndex(u),h.computeVertexNormals();let d=new He(h,n.material);return d.name="folded collar",d.layers.mask=n.layers.mask,n.add(d),o}var S5=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:Rn(...n),x:Rn(...e),y:Rn(...t),z:Rn(...e).cross(Rn(...t)).normalize()}));function M5(n,e,t){let{c:i,x:r,y:s,z:a}=S5[e],o=n.clone().sub(i),l=o.dot(s),c=Oi(-.006,.075,o.dot(r)),u=t*c*(e?1:.16+.84*Oi(.012,.043,l));n.addScaledVector(a,-.034*u).addScaledVector(r,-.021*u).addScaledVector(s,-.26*l*c);let f=(1-Oi(-.061,-.034,l))*(1-Oi(-.01,.013,o.dot(r)));n.addScaledVector(s,.023*f*t).addScaledVector(r,.012*f*t)}var yg=new WeakMap;function bg(n,e,t,i){let{geometry:r,material:s}=n,a=r.attributes.position;if(yg.has(r))throw Error("Use makeRecruit for a second character");yg.set(r,{pose:e,positions:a.array.slice()});let{origin:o,axes:l}=_g($d[e]),c=l.clone().transpose(),u=w5(n,e),f=b5(r),h=new Float32Array(a.count*4),d=Rn(),p=Rn(),v=Rn();for(let m=0;m<a.count;m++){d.fromBufferAttribute(a,m),p.copy(d).sub(o).applyMatrix3(c);let{x:g,y:S,z:I}=p,_=Math.abs(g),C=f.at(m),R=0;if(C===f.head){R=1;let x=Oi(.04,.096,-S),E=Oi(-.068,.008,I),F=1-Oi(.009,.023,_),k=x*(1-Oi(.012,.048,_)),O=(t.jaw-1)*x+(t.cheek-1)*(1-Oi(.015,.062,Math.abs(S+.033)));v.set(g*O,-t.chin*k,t.chin*k+(t.nose-1)*Math.max(0,I-.018)*F*(1-Oi(.03,.05,Math.abs(S+.032)))+t.brow*(1-Oi(.006,.021,Math.abs(S-.02)))),d.addScaledVector(v.applyMatrix3(l),E*Oi(-.142,-.112,S))}else if(C===f.cloth){R=2,p.copy(u(d));let x=(1-Oi(.12,.22,Math.abs(p.y+.09)))*(1-Oi(.16,.25,Math.abs(p.x)))*(1-Oi(.13,.21,p.z)),E=.0028*Math.sin(162*p.y+19*p.x+1.5*Math.sin(44*p.x));v.set(p.x*(t.build-1),0,E),d.addScaledVector(v.applyAxisAngle(vg,g_[e][1]*Math.PI/180),x)}else e==="sit"&&C.count>550&&C.at.z>.32?(R=5,M5(d,C.at.y<.3?1:0,t.fingerCurl)):C.count>500&&C.count<1300&&e!=="slump"?R=5:C.count<100&&Math.abs(S)<.042&&_<.068&&I>-.02&&(R=3,v.copy(C.at).sub(o).applyMatrix3(c).y>.014&&d.addScaledVector(v.set(0,0,-.022).applyMatrix3(l),1));a.setXYZ(m,d.x,d.y,d.z),h.set([p.x,p.y,p.z,R],4*m)}a.needsUpdate=!0,r.computeBoundingSphere(),r.setAttribute("anatomy",new Wt(h,4)),s.defines.RECRUIT=1,Object.assign(s.uniforms,{portrait:{value:i},eyeMap:{value:Rn(...t.eyes)},mouthMap:{value:Rn(...t.mouth)},complexion:{value:Rn(...t.skin)},crop:{value:Rn(...t.hair)},hairline:{value:t.hairline},fabric:{value:Rn(...t.shirt)}}),s.needsUpdate=!0}function x_(n,e={},t=n.material.uniforms.portrait?.value){let i=yg.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let r=n.geometry.clone();r.attributes.position.array.set(i.positions),r.setDrawRange(0,r.index.count);let s=n.material,a=new s.constructor({glslVersion:s.glslVersion,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,defines:{...s.defines},side:s.side,uniforms:{...s.uniforms}});for(let l of["gaze","gesture","focus","expression","offer"])a.uniforms[l]&&(a.uniforms[l]={value:new Float32Array(a.uniforms[l].value.length)});a.uniforms.probe={value:s.uniforms.probe.value.clone()},a.uniforms.gain={value:s.uniforms.gain.value};let o=new He(r,a);return o.layers.mask=n.layers.mask,o.position.copy(n.position),o.quaternion.copy(n.quaternion),bg(o,i.pose,{...Kd,...e},t),o}var ha=(n=0,e=0,t=0)=>new V(n,e,t),jd=()=>new Nt;function v_(n){let e=n.map(P=>P[0]),t=Object.fromEntries(e.map((P,z)=>[P,z])),i=n.map(P=>P[1]),r=n.map(P=>ha(P[2],P[3],P[4])),s=e.map(jd),a=r.map(P=>P.clone()),o=new Float32Array(e.length*16),l=ha(),c=ha(),u=ha(),f=ha(),h=jd(),d=jd(),p=new Et,v=new gr,m=(P,z)=>r[t[P]].distanceTo(r[t[z]]),g={},S={L:!1,R:!1};for(let P of"LR"){let z=r[t["hand"+P]],G=r[t["idxa"+P]],$=r[t["fina"+P]],Z=G.clone().add($).multiplyScalar(.5).sub(z).normalize(),re=G.clone().sub($);re.addScaledVector(Z,-re.dot(Z)).normalize();let X=ha().crossVectors(Z,re),oe=r[t["thub"+P]].clone().sub(z);X.dot(oe)<0&&X.negate();let _e=ha().crossVectors(Z,X).normalize();g[P]={curl:_e,inv:new Et().makeBasis(_e,Z,X).transpose()}}let I=P=>{let z=t[P],G=i[z];return G<0?a[z]:a[z].copy(r[z]).sub(r[G]).applyQuaternion(s[G]).add(a[G])},_=(P,z)=>(s[t[P]].copy(z),I(P)),C=P=>_(P,s[i[t[P]]]),R=(P,z,G,$)=>{u.copy(G).applyQuaternion(z),d.setFromUnitVectors(u,$),P.multiplyQuaternions(d,z)};function x(P,z,G,$,Z,re){l.copy($).sub(P);let X=l.length(),oe=(z+G)*.998;X>oe&&(X=oe),X<.05&&(X=.05),l.normalize();let _e=(z*z-G*G+X*X)/(2*X),Ie=Math.sqrt(Math.max(0,z*z-_e*_e));return c.copy(Z).addScaledVector(l,-Z.dot(l)).normalize(),re.copy(P).addScaledVector(l,_e).addScaledVector(c,Ie),f.copy(P).addScaledVector(l,X)}let E={};for(let P of"LR")for(let[z,G]of[["thigh","shin"],["shin","foot"],["arm","fore"],["fore","hand"]])E[z+P]=r[t[G+P]].clone().sub(r[t[z+P]]).normalize();let F=ha(),k=ha(),O=[m("thighL","shinL"),m("shinL","footL")],Y=[m("armL","foreL"),m("foreL","handL")];return{I:t,W:s,P:a,rest:r,out:o,away:S,place:I,set:_,follow:C,legs:O,arms:Y,turn:(P=0,z=0,G=0,$="YXZ")=>jd().setFromEuler(v.set(P,z,G,$)),leg(P,z,G,$){let Z=I("thigh"+P);k.copy(x(Z,O[0],O[1],z,$,F)),h.copy(s[t.hips]).slerp(G,.5),R(s[t["thigh"+P]],h,E["thigh"+P],l.copy(F).sub(Z).normalize()),I("shin"+P),R(s[t["shin"+P]],h,E["shin"+P],l.copy(k).sub(a[t["shin"+P]]).normalize()),_("foot"+P,G),C("toe"+P)},arm(P,z,G){let $=I("arm"+P);k.copy(x($,Y[0],Y[1],z,G,F)),h.copy(s[t["clav"+P]]),R(s[t["arm"+P]],h,E["arm"+P],l.copy(F).sub($).normalize()),I("fore"+P),R(s[t["fore"+P]],s[t["arm"+P]],E["fore"+P],l.copy(k).sub(a[t["fore"+P]]).normalize()),s[t["twist"+P]].copy(s[t["fore"+P]]),I("twist"+P),s[t["hand"+P]].copy(s[t["fore"+P]]),I("hand"+P)},palm(P,z,G){let $=l.copy(z).normalize(),Z=c.copy(G).addScaledVector($,-G.dot($)).normalize();p.makeBasis(u.crossVectors($,Z),$,Z).multiply(g[P].inv),s[t["hand"+P]].setFromRotationMatrix(p);let re=s[t["fore"+P]],X=u.copy(E["fore"+P]).applyQuaternion(re);h.copy(s[t["hand"+P]]).multiply(d.copy(re).invert());let oe=h.x*X.x+h.y*X.y+h.z*X.z;d.set(X.x*oe,X.y*oe,X.z*oe,h.w).normalize(),s[t["twist"+P]].copy(h.identity().slerp(d,.55)).multiply(re),I("hand"+P)},fingers(P,z,G,$=z,Z=.2){let re=g[P].curl,X=(oe,_e,Ie)=>{h.setFromAxisAngle(re,Ie),s[t[oe+P]].multiplyQuaternions(s[t[_e+P]],h),I(oe+P)};X("idxa","hand",$),X("idxb","idxa",$===z?G:$*.7),X("fina","hand",z),X("finb","fina",G),X("thua","hand",Z*.5),X("thub","thua",Z)},commit(){for(let P=0;P<e.length;P++){let z=r[P];p.makeRotationFromQuaternion(s[P]);let G=p.elements;l.copy(z).applyQuaternion(s[P]),G[12]=a[P].x-l.x,G[13]=a[P].y-l.y,G[14]=a[P].z-l.z,o.set(G,P*16)}for(let P of"LR")if(S[P]){for(let z of e)if(z.endsWith(P)&&!/^(clav|arm|eye|thigh|shin|foot|toe)/.test(z)){let G=t[z],$=z==="fore"+P||z==="twist"+P,Z=r[t["fore"+P]],re=r[t["hand"+P]],X=l.copy(re).sub(Z).normalize(),oe=$?.25:0,_e=p.fromArray(o,($?G:t["hand"+P])*16).elements,Ie=_e.slice(),ht=$?Z:re,ne=[0,1,2].map(ke=>{let xe=[0,0,0];xe[ke]=oe;let rt=[X.x,X.y,X.z][ke]*($?1-oe:0);return[xe[0]+X.x*rt,xe[1]+X.y*rt,xe[2]+X.z*rt]});for(let ke=0;ke<3;ke++)for(let xe=0;xe<3;xe++)o[G*16+ke*4+xe]=Ie[xe]*ne[ke][0]+Ie[4+xe]*ne[ke][1]+Ie[8+xe]*ne[ke][2];let be=[ht.x,ht.y,ht.z],Be=[0,1,2].map(ke=>be[ke]-(ne[0][ke]*be[0]+ne[1][ke]*be[1]+ne[2][ke]*be[2]));for(let ke=0;ke<3;ke++)o[G*16+12+ke]=Ie[ke]*Be[0]+Ie[4+ke]*Be[1]+Ie[8+ke]*Be[2]+Ie[12+ke]}}return o}}}var{sin:zi,cos:y_,max:ua,min:Ag,abs:Sg,exp:Zo,PI:ar,atan2:ep,hypot:Eg,random:Yo}=Math,Ce=(n=0,e=0,t=0)=>new V(n,e,t),T5={u2:Uint16Array,i2:Int16Array,u1:Uint8Array,i1:Int8Array},Ct={get belt(){return ns},ok:!1,ready:null,ravi:null,boy:null,sgt:null,men:[]},qa=()=>Ct.ready||=(async()=>{let n=()=>{},[e,t,i,r,s,a,o]=await Promise.all([yr("assets/folk.bin.gz").then(_=>_.arrayBuffer()),...["ravi_h","boy_h","sgt_h","folk_hn","folk_b","folk_bn"].map(_=>bo(`assets/${_}.webp`,n))]),l=Ev(new Uint8Array(e)),c=l.buffer.slice(l.byteOffset,l.byteOffset+l.byteLength),u=new DataView(c).getUint32(0,!0),f=JSON.parse(new TextDecoder().decode(new Uint8Array(c,4,u))),h={};for(let _ in f.arrays){let C=f.arrays[_];C.length===3&&typeof C[0]=="string"&&(h[_]=new T5[C[0]](c,4+u+C[1],C[2]))}let d=_=>{let C=h[_],R=f.arrays[_+"_lo"],x=f.arrays[_+"_hi"],E=new Float32Array(C.length);for(let F=0;F<C.length;F++)E[F]=R[F%3]+C[F]/65535*(x[F%3]-R[F%3]);return new Wt(E,3)},p=(_,C,R,x)=>{let E=new yi;return E.setAttribute("position",d(_)),E.setAttribute("normal",new Wt(h[C],4,!0)),E.setAttribute("uv",new Wt(h[R],2,!0)),E.setAttribute("ao",new Wt(h[x+"_ao"],2,!0)),E.setAttribute("skinIndex",new Wt(h[x+"_si"],4)),E.setAttribute("skinWeight",new Wt(h[x+"_sw"],4)),E.setIndex(new Wt(h[x+"_i"],1)),E},v=_=>{let C=p(_+"_p",_+"_n","h_uv","h");C.setAttribute("eyes",new Wt(h.h_eye,4,!0));for(let R of["blink","open","brows","smile"])C.setAttribute(R,new Wt(h[_+"_"+R],4,!0));return C};Ct.ravi=Qd(f,v("ravi"),p("b_p","b_n","b_uv","b"),{head:t,hn:s,body:a,bn:o},{tone:Ce(.47,.325,.235),size:1}),Ct.boy=Qd(f,v("boy"),p("b_p","b_n","b_uv2","b"),{head:i,hn:s,body:a,bn:o},{tone:Ce(.655,.52,.425),size:.945});let m=h.b_uv3=h.b_uv.slice();for(let _=0;_<m.length;_+=2)m[_]>.84*65535&&m[_]<.955*65535&&m[_+1]>.545*65535&&m[_+1]<.7*65535&&(m[_]+=.063*65535,m[_+1]+=.158*65535);Ct.sgt=Qd(f,v("sgt"),p("b_p","b_n","b_uv3","b"),{head:r,hn:s,body:a,bn:o},{tone:Ce(.545,.4,.29),size:1.035,more:p("c_p","c_n","c_uv","c")});let g=h.b_uv4=h.b_uv.slice();for(let _=0;_<g.length;_+=2)g[_]>.84*65535&&g[_]<.955*65535&&g[_+1]>.545*65535&&g[_+1]<.7*65535&&(g[_]=.874*65535,g[_+1]=.575*65535);let S=p("b_p","b_n","b_uv4","b"),I={ravi:Ct.ravi.meshes.head.geometry,boy:Ct.boy.meshes.head.geometry};Ct.men=[["boy",[.62,.47,.35],1],["ravi",[.4,.27,.19],.97],["boy",[.6,.45,.34],.955],["ravi",[.47,.32,.23],1.02]].map(([_,C,R])=>Qd(f,I[_],S,{head:_==="boy"?i:t,hn:s,body:a,bn:o},{tone:Ce(...C),size:R,fur:3})),Ct.boy.root.traverse(_=>{_.renderOrder=3});for(let _ of[t,i,r,s,a,o])Pn.initTexture(_);for(let _ of[!0,!1])Ct.ravi.place(_),Ct.boy.place(_),Ct.sgt.place(_),Pn.compile(Ze,ee);return Ct.ok=!0})().catch(n=>(console.warn("folk",n),Ct.ready=null,!1));function Qd(n,e,t,i,{tone:r,size:s,more:a,fur:o=a?5:9}){let l=v_(n.bones),c=new cn,u=Ce(),f={},h={};for(let[_,C,R,x]of[["head",e,i.head,i.hn],["body",t,i.body,i.bn],...a?[["more",a,i.body,i.bn]]:[]]){f[_]=[!1,!0].map(F=>Tv({tex:R,nor:x,head:_==="head",hut:F,bones:l.out,tone:r,look:u}));let E=h[_]=new He(C,f[_][0]);E.frustumCulled=!1,c.add(E)}let d=e.attributes.position,p=e.index.array,v=[],m=_=>d.getY(_)>1.6&&(d.getY(_)>1.7||d.getZ(_)<.105)&&(!a||d.getY(_)<1.75);for(let _=0;_<p.length;_+=3)(m(p[_])||m(p[_+1])||m(p[_+2]))&&v.push(p[_],p[_+1],p[_+2]);let g=new yi;for(let _ in e.attributes)g.setAttribute(_,e.attributes[_]);g.setIndex(v);let S=Array.from({length:o},(_,C)=>{let R=(C+1)/10,x=new He(g,null);return x.frustumCulled=!1,x.mats=f.head.map(E=>Av(E,R)),x.material=x.mats[0],c.add(x),x});c.scale.setScalar(s),c.visible=!1,Ze.add(c);let I={root:c,b:l,look:u,size:s,meshes:h,mats:f,aim:f.head[0].uniforms.aim.value,hut:!1,each(_){for(let C in f)for(let R of f[C])_(R.uniforms)},place(_){I.hut=_;for(let C in f)h[C].material=f[C][+_],h[C].layers.set(_?1:0);for(let C of S)C.material=C.mats[+_],C.layers.set(_?1:0);c.layers.set(_?1:0)},pose(_){_(l),l.commit()}};return f.head[1].uniforms.aim.value=I.aim,I}function Xa(n={}){return e=>{let{P:t,rest:i,I:r,turn:s,set:a,follow:o}=e,l=n.bow||0,c=n.lean||0,u=n.sway||0;t[r.hips].copy(i[r.hips]).add(Ce(u*.02,-.012-.02*l-(n.go||0)*(.022+.016*Sg(zi(n.phase||0))),-.02*l)),a("hips",s(.02,0,u*.02)),a("spine",s(.05+.1*l+c*.4,0,-u*.015)),a("chest",s(.02+.22*l+c,(n.turn||0)*.12,-u*.03)),a("neck",s(.1+.42*l+c+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4)),a("head",s(.02+.85*l+c+(n.nod||0),n.turn||0,n.tilt||0)),o("eyeL"),o("eyeR");for(let[f,h]of[["L",1],["R",-1]]){e.W[r["clav"+f]].copy(e.W[r.chest]),e.place("clav"+f);let d=e.place("arm"+f).clone(),p=n.droop||0,v=n.go||0,m=(n.phase||0)+(h<0?ar:0),g=v*zi(m),S=v*ua(0,y_(m));e.arm(f,d.clone().add(Ce(h*(.075-.02*l),-.505+.03*Sg(g),.06+.05*l-.13*g)),Ce(h*.35,-.1,-1)),e.palm(f,Ce(h*.06,-1,.1+.1*l),Ce(-h*.9,0,-.25)),e.fingers(f,.28+p,.42,.2,.22),e.leg(f,Ce(h*(.105-.02*v),i[r.footL].y+.085*S,h*.015*(1-v)+.25*g-.03*v),s(.55*S-.28*ua(0,g)+.5*v*ua(0,-zi(m))*(1-ua(0,y_(m))),h*.16*(1-.7*v),0),Ce(h*.12,0,1))}}}var Rg=n=>(n%=2*ar,n>ar?n-2*ar:n<-ar?n+2*ar:n),di=(n,e,t)=>ua(e,Ag(t,n)),tp=n=>(n=di(n,0,1),n*n*(3-2*n)),__=new Nt,ac=Ce(),np=Ce(),M_=Ce();function A5(n,e,t,i){if(i<.002)return;let r=e==="L"?1:-1,s=n.P[n.I["arm"+e]],a=n.P[n.I["hand"+e]].clone().sub(s),o=ac.copy(t).normalize(),l=tp(i),c=(n.arms[0]+n.arms[1])*(.86+.11*l),u=a.clone().normalize().lerp(o,l).normalize().multiplyScalar(a.length()*(1-l)+c*l).add(s);n.arm(e,u,Ce(r*.5,-1,-.25));let f=u.clone().sub(n.P[n.I["fore"+e]]).normalize();n.palm(e,np.copy(f).addScaledVector(o,l*.8).normalize().clone(),Ce(-r*(1-l)-r*.25*l,-.96*l,0).normalize()),n.fingers(e,.28+1.05*l,.42+.75*l,.2-.12*l,.22+.5*l)}function ip(n,e,t,i,r,s){if(t<.01)return;let{P:a,I:o,W:l}=n,c=e==="L"?1:-1,u=e==="L"?"R":"L",f=tp(t),h=l[o.chest],d=zi(i*5.2)*.014,p=Ce(c*.055,.075+d,.085+.5*d).applyQuaternion(h).add(a[o["arm"+u]]);p.lerp(a[o["hand"+e]],1-f),p.addScaledVector(Ce(0,0,1).applyQuaternion(h),.16*f*(1-f)),n.arm(e,p,Ce(c*.6,-1,.35*f-.3)),n.palm(e,r.clone().normalize().lerp(Ce(-c*.86,.12,-.42).applyQuaternion(h),f),s.clone().normalize().lerp(Ce(-c*.3,-.62,-.72).applyQuaternion(h),f)),n.fingers(e,.28+.32*f+d*6,.42+.1*f,.2+.35*f,.2)}function Gh(n={}){return e=>{let{P:t,rest:i,I:r,turn:s,set:a,follow:o}=e,l=n.h??.1,c=n.slump||0,u=n.foot??.52;t[r.hips].set(0,l,0),a("hips",s(-.2-.1*c,0,0));let f=n.fold||0;a("spine",s(.12+.25*c+.3*f,0,0)),a("chest",s(.36+.25*c+.62*f,(n.turn||0)*.15,.02)),a("neck",s(.3+.2*c+.55*f+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4)),a("head",s(.1+.5*c+(n.nod||0),n.turn||0,n.tilt||0)),o("eyeL"),o("eyeR");for(let[h,d]of[["L",1],["R",-1]]){let p=(n.spread||[.2,.24])[d<0?1:0],v=u+(d<0?.06:0),m=i[r.footL].y+(n.floor||0);n.hurt&&d<0?e.leg(h,Ce(-.23,m-.01,.8),s(-.45,-.5,0),Ce(-.3,1,.1)):e.leg(h,Ce(d*p,m,v),s(0,d*.3,0),Ce(d*.42,1,.5));let g=t[r["shin"+h]].clone();e.W[r["clav"+h]].copy(e.W[r.chest]),e.place("clav"+h),e.place("arm"+h);let S={at:g.clone().add(Ce(-d*.06,.06,.16)),f:Ce(-d*.35,-.45,.8),n:Ce(-d*.2,-.8,-.4),curl:.5},I=n["arm"+h],_=(typeof I=="function"?I(S,e):I)||S;e.arm(h,_.at,_.pole||Ce(d*.9,-.35,-.3)),e.palm(h,_.f,_.n),e.fingers(h,_.curl??.4,(_.curl??.4)+.15,_.idx??(_.curl??.4)*.8,_.thumb??.25)}}}function Cg(n,e,t,i={},r=1){let s=M_.copy(e),a=s.x-n.root.position.x,o=s.z-n.root.position.z,l=Rg(ep(a,o)-n.root.rotation.y),c=ep(n.root.position.y+t-s.y,Eg(a,o));return i.turn=(i.turn||0)+(di(l,-1.05,1.05)-(i.turn||0))*r,i.nod=(i.nod||0)+(di(c,-.45,.5)-(i.nod||0))*r,i.ex=di(l-i.turn,-.5,.5),i.ey=di(c-i.nod,-.3,.3),i}var Gt={loom:.34,on:!0,t:0,ravi:{},it:{},blinkAt:0};function T_(n,e,t,i,r){if(!Ct.ok||!Gt.on){Ct.ok&&(Ct.ravi.root.visible=Ct.boy.root.visible=!1);return}Gt.t+=n;let s=Gt.t;w.foot=0,Gt.ravi.rub=(Gt.ravi.rub||0)+((i.rub?1:0)-(Gt.ravi.rub||0))*(1-Zo(-n*4));for(let[a,o]of[["ravi",Ct.ravi],["it",Ct.boy]]){if(a==="ravi"){if(A_(!1),ns&&(ns.visible=!1),T.on&&T.pose){t.fig_ravi.visible=!1,I5(n,t);continue}o.b.away.L=!1}let l=e[a],c=t["fig_"+a],u=Gt[a];if(c.visible=!1,a==="ravi"&&!ee.layers.test(Mg)){if(o.meshes.body.visible=!Gt.nobody,i.state==="sit"){R5(n,i,!0);continue}if(i.state==="lie"){N5(i);continue}}else o.meshes.body.visible=!0;if(o.root.visible=!!l.on,!l.on){u.turn=u.nod=u.go=0,u.x=u.z=void 0;continue}let f=ee.layers.test(Mg);(o.hut!==f||!o.set)&&(o.place(f),o.set=!0);let h=n?Eg(l.x-(u.x??l.x),l.z-(u.z??l.z)):0,d=h<.25&&n?Ag(1,h/n/.45):0;u.x=l.x,u.z=l.z,u.go=(u.go||0)+(d-(u.go||0))*(1-Zo(-n*7)),u.phase=(u.phase||0)+h*6.2,o.root.position.set(l.x,u.go>.1?0:l.y||0,l.z),o.root.rotation.set(l.rx||0,l.yaw,l.rz||0);let p=i.state==="stand",v=p&&i.follow,m=p&&i.stare&&a==="ravi"?.2:0,g=v?Cg(o,ee.position,1.6*o.size,u,n?1-Zo(-n*(i.stare?6:2.4)):1):Object.assign(u,{turn:0,nod:0,ex:0,ey:0});u.loom=(u.loom||0)+((m?Gt.loom:0)-(u.loom||0))*(n?1-Zo(-n*2.2):1);let S=a==="it"?r.bow:u.loom,I=zi(s*1.5);o.pose(C=>{Xa({bow:S,turn:g.turn,nod:g.nod+m+.008*I,lean:.01*I,sway:.35*zi(s*.53),go:u.go,phase:u.phase,droop:a==="it"?.1:0})(C),a==="it"?A5(C,"L",r.aim,r.arm):ip(C,"R",u.rub,s,Ce(-.06,-1,.1),Ce(.9,0,-.25))}),s>Gt.blinkAt+.18&&(Gt.blinkAt=s+2.2+Yo()*3.4);let _=i.stare||a==="it"?0:s>Gt.blinkAt&&s<Gt.blinkAt+.18?zi((s-Gt.blinkAt)/.18*ar):0;o.look.set(ua(_,a==="it"?S*.55:0),p?i.mouth*.9:0,0),o.each(C=>{C.grin.value=0}),o.aim.set(g.ex,-(g.ey-m-(a==="it"?0:.8*u.loom))),o.each(C=>{C.gain.value=(l.gain??.5)*(f?oc.hut:oc.bunk)[a],C.probe.value.set(l.lit??1.1,.06,l.warm||.3),C.soaked.value=a==="it"?1:.8})}}var E5=(n,e,t)=>(n.turn=(n.turn||0)+(di(e,-1.05,1.05)-(n.turn||0))*t,n.nod=(n.nod||0)+(.18-(n.nod||0))*t,n.ex=di(e-n.turn,-.4,.4),n.ey=0,n);function R5(n,e,t){let i=Ct.ravi,r=Gt.sit||={};if(!t)return;i.root.visible=!0,(i.hut||!i.set)&&(i.place(!1),i.set=!0),i.root.position.set(e.x+.16,0,e.z),i.root.rotation.set(0,-ar/2,0);let s=e.follow?Cg(i,e.mark||ee.position,1.24,r,n?1-Zo(-n*(e.ease||(e.stare?7:2.6))):1):E5(r,Rg((e.glance||0)+(e.face??-ar/2)+ar/2),n?1-Zo(-n*3):1),a=e.stare&&e.follow?.16:0,o=zi(Gt.t*1.4),l=h=>({at:Ce(h*.155,.7,.3),f:Ce(-h*.2,-.35,1),n:Ce(0,-1,-.3),curl:.42,thumb:.2});i.pose(h=>{Gh({h:.575,foot:.4,turn:s.turn,nod:s.nod+a-.1+.008*o,slump:.25+.02*o,spread:[.17,.19],armL:l(1),armR:l(-1)})(h),ip(h,"R",Gt.ravi.rub,Gt.t,l(-1).f,l(-1).n)});let c=e.lids||0,u=Gt.t;u>Gt.blinkAt+.18&&(Gt.blinkAt=u+2.2+Yo()*3.4);let f=e.stare?0:u>Gt.blinkAt&&u<Gt.blinkAt+.18?zi((u-Gt.blinkAt)/.18*ar):0;i.look.set(ua(c,f),e.mouth*.9,0),i.aim.set(s.ex,-(s.ey-a)),i.each(h=>{h.gain.value=oc.bunk.ravi*.4,h.probe.value.set(1,.06,.3),h.soaked.value=.8})}var oc={bunk:{ravi:1.5,it:2.4},hut:{ravi:1.5,it:2}},Mg=new us;Mg.set(1);var rp={was:"",t:0,turn:0,nod:0,tilt:0,brow:0,smile:0,open:0,look:0,up:1,glance:0,bow:0,ex:0,ey:0,dart:0,next:0,blink:1,out:0,shut:!1,rub:0,face:{}},Tg={at:Ce(),arm:Ce()},CL=new Et,C5=Ce(.435,.475,.267),ts=null;function A_(n){ts&&(ts.visible=n),n||(T.tip=null)}function b_(n,e,t){if(!ts){ts=Jn([[0,0,0],[0,.021,0]],.0041,[206,150,88]);let r=Jn([[0,.021,0],[0,.074,0]],.004,[226,222,210]),s=Jn([[0,.074,0],[0,.079,0]],.0037,[70,62,58]);ts.add(r,s),ts.traverse(a=>{a.layers.set(1),a.frustumCulled=!1,Er(a.material)}),Ze.add(ts)}n.root.updateMatrixWorld(),ts.position.copy(e).applyMatrix4(n.root.matrixWorld);let i=M_.copy(t).transformDirection(n.root.matrixWorld);ts.quaternion.setFromUnitVectors(np.set(0,1,0),i),ts.visible=!0,(T.tip||=Ce()).copy(ts.position).addScaledVector(i,.08),T.follow?.()}var w_=(n,e,t)=>({at:n.at.clone().lerp(e.at,t),f:n.f.clone().normalize().lerp(e.f.clone().normalize(),t),n:n.n.clone().normalize().lerp(e.n.clone().normalize(),t),curl:n.curl+(e.curl-n.curl)*t,idx:(n.idx??n.curl*.8)+((e.idx??e.curl*.8)-(n.idx??n.curl*.8))*t,thumb:(n.thumb??.25)+((e.thumb??.25)-(n.thumb??.25))*t,pole:(n.pole||Ce(0,-1,-.3)).clone().lerp(e.pole||Ce(0,-1,-.3),t)});function E_(n){let e=rp,t=e.was!==T.pose;e.t+=n,t&&(e.was=T.pose,e.face={},e.out=0,e.shut=!1);let i=o=>n&&!t?1-Zo(-n*o):t?1:0,r=(o,l,c)=>{e[o]+=(l-e[o])*i(c)},s=T.voice?.energy?.()||0;r("open",s,s>e.open?32:16),r("rub",T.rub||0,4),r("brow",T.brow+.32*s,4.6),r("smile",T.smile,4.6),r("glance",T.glance+.02*zi(e.t*1.6),4.6),r("bow",T.nod+.017*zi(e.t*2.3)+.05*e.open,4.6),r("tilt",T.tilt*1.4+.012*zi(e.t*1.23),4.6),r("up",di((T.arm+.62)/.46,0,1)+.06*zi(e.t*1.9),3.2),e.t>e.next&&(e.next=e.t+.55+Yo()*1.8,e.dart=(Yo()-.5)*.1);let a=e.wink||.17;(e.t>e.blinkAt+a||!e.blinkAt)&&(e.blinkAt=e.t+(Yo()<.16?.12:1.3+4.6*Yo()**1.7),e.wink=.13+.13*Yo()**2),T.gaze&&e.t>e.blinkAt-.05&&e.t<e.blinkAt&&(e.blinkAt=e.t+.5),e.blink=e.t>e.blinkAt&&e.t<e.blinkAt+a?zi(((e.t-e.blinkAt)/a)**.8*ar):0,r("look",T.gaze?1:0,14),T.gaze&&(e.gaze||=Ce()).copy(T.gaze)}function I5(n,e){let t=Ct.ravi,i=rp,r=T.pose,s=e["ravi_"+r];for(let l of["lean","sit","fallen","slump"])e["ravi_"+l].visible=!1;(!t.hut||!t.set)&&(t.place(!0),t.set=!0),E_(n),t.root.visible=!0;let a=!!s.userData.turn;r==="slump"?(t.root.position.set(.42,0,1.25),t.root.rotation.set(0,ar-.1,0)):(t.root.position.set(s.position.x,a?0:s.position.y,s.position.z),t.root.rotation.set(0,.814+(s.userData.turn||0),0)),R_(t);let o=r==="slump";t.look.set(o?1:ua(r==="lean"?.48:.22+.12*di(i.smile,0,1)+.55*i.look*ua(0,i.ey),i.blink),i.open*.9,i.brow*.7),t.aim.set(i.ex,-i.ey),t.each(l=>{l.grin.value=o?0:di(i.smile,0,1)*.75,l.gain.value=1.25,l.soaked.value=o||a?1:.35,l.probe.value.set(.5,.3,.3)})}function P5(n,e,t){let i=e.x-n.root.position.x,r=e.z-n.root.position.z,s=Eg(i,r);return[di(Rg(ep(i,r)-n.root.rotation.y)-t.turn,-.42,.42),di(ep(n.root.position.y+.8-e.y,s)-t.nod*.6,-.3,.42)]}function R_(n){let e=rp,t=T.pose,i=.01*zi(e.t*1.3);if(t==="slump")return n.b.away.L=e.shut,n.pose(k5()),S_(n),wg(n);let r=n.root,s=r.position.y===0,a=Cg(n,ee.position,.8,e.face,.08),o=1-Ag(1,Sg(e.glance)*2.2);if(e.turn=di(a.turn*o*.85+e.glance*1.5,-1.2,1.2),e.nod=a.nod*o*.7,e.ex=di(a.ex*o+e.dart+di(e.glance*.25,-.12,.12),-.5,.5),e.ey=di(a.ey*o+e.bow*.2,-.3,.3),n.b.away.L=e.shut,e.look>.01){let p=P5(n,e.gaze,e);e.ex+=(p[0]-e.ex)*e.look,e.ey+=(p[1]-e.ey)*e.look}if(t==="lean"){e.ex=0,e.ey=.42;let p=I=>Ce(0,.008,.105).applyQuaternion(I.W[I.I.head]).add(I.P[I.I.head]),v=I=>(_,C)=>{let R=p(C),x=Ce(0,-.18,1).applyQuaternion(C.W[C.I.head]);return{at:R.clone().addScaledVector(x,.055).add(Ce(I*.085,-.125,-.02)),f:Ce(-I*.42,.78,.42),n:Ce(-I*.92,-.05,-.3),curl:.45,idx:.3,thumb:.15,pole:Ce(I,-.8,-.1)}};n.pose(Gh({h:.115,foot:.5,floor:-.402,slump:.1,fold:.62+i,spread:[.2,.22],turn:.1,nod:-.18,armL:v(1),armR:v(-1)}));let m=n.b,g=p(m),S=m.W[m.I.head];return b_(n,g.addScaledVector(Ce(0,-.2,1).applyQuaternion(S).normalize(),-.012),Ce(.1,-.16,1).applyQuaternion(S).normalize()),wg(n)}let l=di(e.up,0,1.05),c={at:Ce(-.13,.115+.2,.4),f:Ce(.25,-.25,1),n:Ce(.35,-.9,-.1),curl:.55,idx:.3,thumb:.35,pole:Ce(-.9,-.5,-.3)},u={at:Ce(-.175,.115+.4,.34),f:Ce(.36,.8,.28),n:Ce(.62,-.1,-.72),curl:.55,idx:.28,thumb:.45,pole:Ce(-.75,-.9,-.1)},f=s?(p,v)=>C_(v):w_(c,u,tp(l)),h=C5,d=p=>{if(e.out<.002)return p;let v=T.offerAt?n.root.worldToLocal(ac.copy(T.offerAt)).clone():n.root.worldToLocal(Ce(h.x,h.y,h.z).applyQuaternion(__.setFromAxisAngle(ac.set(0,1,0),r.rotation.y-.814)).add(np.set(r.position.x,s?-.04:r.position.y,r.position.z)));return w_(p,{at:v,f:Ce(-.12,.35,1),n:Ce(-1,-.05,0),curl:1.45,idx:1.35,thumb:.8,pole:Ce(.7,-1,-.2)},tp(e.out))};if(n.root.updateMatrixWorld(),n.pose(p=>{Gh({hurt:s,h:s?.095:.115,foot:s?.44:.5,floor:s?0:-.402,slump:(s?.55:.3)+i,fold:s?0:.16,spread:s?[.17,.25]:[.2,.22],turn:e.turn,nod:e.nod+e.bow-(s?.32:.22),tilt:e.tilt,armL:d,armR:f})(p),e.rub>.01&&ip(p,"L",e.rub,e.t,Ce(-.35,-.45,.8),Ce(-.2,-.8,-.4))}),s&&S_(n),!s&&!T.nosmoke){let p=n.b,v=p.P[p.I.idxbR].clone().lerp(p.P[p.I.finbR],.5),m=v.clone().sub(p.P[p.I.handR]).normalize(),g=Ce(.62,-.1,-.72).applyQuaternion(__.identity()),S=Ce().crossVectors(p.P[p.I.idxaR].clone().sub(p.P[p.I.finaR]).normalize(),m).normalize();S.dot(ac.set(0,.2,1))<0&&S.negate(),b_(n,v.addScaledVector(m,.012).addScaledVector(S,-.022),S.addScaledVector(m,.25).normalize())}else A_(!1);wg(n)}var L5=n=>n.P[n.I.thighR].clone().lerp(n.P[n.I.shinR],.66),C_=n=>{let e=n.P[n.I.shinR].clone().sub(n.P[n.I.thighR]).normalize();return{at:L5(n).addScaledVector(e,-.115).add(Ce(-.015,.125,0)),f:e.clone().add(Ce(.1,-.42,0)),n:Ce(.1,-1,-.15),curl:.62,idx:.55,thumb:.5,pole:Ce(-1,.1,-.5)}},ns=null;function S_(n){if(!ns){ns=new cn;let s=Jn([[0,-.024,0],[0,.024,0]],.115,[168,148,104],20),a=Jn([[0,-.017,0],[0,.017,0]],.015,[214,206,176],8);a.position.set(0,0,.117);let o=Jn([[0,0,0],[0,-.12,0]],.01,[166,156,116],6);o.position.set(.03,.01,.119),o.rotation.set(-.35,0,.5),ns.add(s,a,o),ns.traverse(l=>{l.layers.set(1),l.frustumCulled=!1,l.material&&(Er(l.material),l.material.uniforms.gain.value=1.15)}),Ze.add(ns)}n.root.updateMatrixWorld();let e=n.b,t=e.P[e.I.thighR].clone().applyMatrix4(n.root.matrixWorld),i=e.P[e.I.shinR].clone().applyMatrix4(n.root.matrixWorld),r=i.sub(t);ns.position.copy(t).addScaledVector(r,.66).add(ac.set(0,-.006,0)),ns.quaternion.setFromUnitVectors(np.set(0,1,0),r.normalize()),ns.visible=!0}function wg(n){let e=n.b;n.root.updateMatrixWorld(),Tg.at.copy(e.P[e.I.handL]).applyMatrix4(n.root.matrixWorld),Tg.arm.copy(e.P[e.I.foreL]).sub(e.P[e.I.handL]).normalize().transformDirection(n.root.matrixWorld)}function Ig(n,e){let t=rp;return t.was!==T.pose&&E_(0),t.out=n,t.shut=e,Ct.ravi.root.visible&&T.pose&&R_(Ct.ravi),Tg}function k5(){return n=>{let{P:e,rest:t,I:i,turn:r,set:s,follow:a}=n;e[i.hips].set(0,.095,0),s("hips",r(-.34,0,.03)),s("spine",r(.16,0,.04)),s("chest",r(.42,.05,.09)),s("neck",r(.66,.1,.16)),s("head",r(.84,.2,.3)),a("eyeL"),a("eyeR"),n.leg("R",Ce(-.17,t[i.footL].y-.01,.84),r(-.45,-.45,0),Ce(-.4,1,.1)),n.leg("L",Ce(.24,t[i.footL].y,.52),r(0,.45,0),Ce(.55,1,.3));let o=C_(n),l={R:[o.at,o.f,o.n,o.curl,o.idx,o.thumb,o.pole],L:[Ce(.185,.315,.265),Ce(-.25,-.1,1),Ce(-.3,-.95,.1),1.25,1.1,.7,Ce(1,-.35,-.3)]};for(let[c,u]of[["L",1],["R",-1]]){let f=l[c];n.W[i["clav"+c]].copy(n.W[i.chest]),n.place("clav"+c),n.place("arm"+c),n.arm(c,f[0],f[6]||Ce(u*.9,.1,-.5)),n.palm(c,f[1],f[2]),n.fingers(c,f[3],f[3]+.2,f[4],f[5])}}}var D5=Xa({nod:-.05});function N5(n){let e=Ct.ravi,t=n.pillow;if(!t)return;(e.hut||!e.set)&&(e.place(!1),e.set=!0),e.root.visible=!0,e.b.away.L=!1,e.pose(r=>{D5(r),ip(r,"R",Gt.ravi.rub,Gt.t,Ce(-.06,-1,.1),Ce(.9,0,-.25))}),e.root.quaternion.setFromRotationMatrix(t.m);let i=ac.copy(e.b.P[e.b.I.eyeL]).add(e.b.P[e.b.I.eyeR]).multiplyScalar(.5).applyQuaternion(e.root.quaternion);e.root.position.copy(t.at).sub(i),e.look.set(n.lidsNow||0,n.mouth*.9,0),e.aim.set(0,0),e.each(r=>{r.grin.value=0,r.gain.value=oc.bunk.ravi*.42,r.probe.value.set(1,.06,.3),r.soaked.value=.8})}var{sin:Cn,cos:U5,exp:Rr,random:Ls,max:F5,min:GL,PI:Jo,abs:WL}=Math,Vn=(n,e,t)=>new V(n,e,t),I_=["lean","sit","fallen","slump"],T={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:Vn(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:Vn(4.42,-1.22,-1.46),beamAim:Vn(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0,curl:0,curlTo:0,move:Vn(0,0,0),moveTo:Vn(0,0,0),seek:!1,lift:0,liftTo:0,medic:0,medicOn:0,own:!1,medicAt:Vn(5.6,1.1,-1.5),medicAim:Vn(4.3,.07,-2.25),jump:0},qh={lean:Vn(),sit:Vn()},fn={},ap=[];async function lp(n,e={}){if(!$d[n])throw Error("Unknown recruit pose");if(!await hc())throw Error("Character assets unavailable");let t=te[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await bo(e.texture,()=>{}):void 0;return x_(t,e,i)}var hc=()=>T.ready||=Promise.all([Iv(),bo(Kd.texture,()=>{}).catch(()=>null),qa()]).then(([n,e])=>(ap=n,O5(e),T.ok=!0,!0)).catch(n=>(console.warn("hut",n),T.ready=null,!1));function Ps(n,e){return n.layers.set(1),n.frustumCulled=!1,Ze.add(n),fn[e]=n,n}var lc=(n,e)=>Tn(n,e,{transparent:!0,depthWrite:!1,blending:ms});function O5(n){for(let o of ap)te[o].layers.set(1),te[o].visible=!0;Pt.mesh.layers.enable(1);for(let[o,l,c]of[[0,-26,0],[24,0,-Jo/2],[-24,0,Jo/2],[0,26,Jo]]){let u=new He(Ut(90,40),fh(-2));u.position.set(o,6,l),u.rotation.y=c,Ps(u,"sky"+c)}let e=`uniform float dense,fine,drip;float h(float p){return fract(sin(p*127.1)*43758.5);}
void main(){float a=0.,s=P.x+P.z;for(int i=0;i<2;i++){float g=float(i),x=(s+P.y*(.035+.03*g))*fine*(1.+.37*g)+g*3.7,c=floor(x),q=h(c+g*71.),v=6.5+3.*q,y=P.y*(.85+.5*q)+time*v+q*19.,r=floor(y),f=fract(y),w=max(fwidth(x),.001);
a+=step(dense,h(c*1.7+r*13.+g*5.))*smoothstep(.5,.0,abs(fract(x)-.5)/max(.42,min(w,1.)))*smoothstep(0.,.12,f)*smoothstep(.9,.35,f)*(.25+.5*q)*min(1.,.8/w);}
vec3 c=(moon*.15+vec3(1.,.82,.56)*tube.g*.030+vec3(1.,.58,.25)*spill.g*.05+lamp*.004+vec3(.6,.7,1.)*flash*.09)*a;
if(drip>.5){float x=P.x/.076,k=floor(x),t=fract(time*(1.1+.7*h(k))+h(k+5.)),y0=2.70-4.9*t*t*.9,b=smoothstep(.055,.02,abs(fract(x)-.5)*max(1.,.02/max(fwidth(x),.001)))*smoothstep(.012+.13*t,.0,abs(P.y-y0))*step(.25,h(k*3.3+floor(time*(1.1+.7*h(k))+h(k+5.))));c+=b*(moon*.5+vec3(1.,.82,.56)*tube.g*.16+lamp*.05+vec3(.6,.7,1.)*flash*.3);}
o=vec4(c*expo*.55,1.);}`;for(let[o,l,c,u,f]of[[-1.92,.93,5,62,1],[-3.4,.9,16,44,0],[-6.2,.86,26,30,0]]){let h=new He(Ut(c,7),lc(e,{dense:{value:l},fine:{value:u},drip:{value:f}}));h.position.set(0,2.6,o),Ps(h,"rain"+o)}let t=new He(Ut(9,7),lc(e,{dense:{value:.9},fine:{value:40},drip:{value:0}}));t.rotation.y=Jo/2,t.position.set(7.5,2.4,-2),Ps(t,"rainside");let i=Bd();Er(i.material),Er(i.head.material),Ps(i,"stick"),i.head.layers.set(1),Ps(new He(Ut(.13,.17),lc("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),Ps(new He(Ut(.05,.05),lc("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new He(Y5(.053,.015,.036),yn({tex:ws(X5()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,Ps(r,"box");let s=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[o,l,c,u]of s){let f=new He(Ut(2.6*u,2.6*u),lc("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));f.position.set(o,l,c),Ps(f,"camp"+o).face=!0}Ps(V5(),"beads").visible=!1;let a=new He(Ut(.07,.07),lc("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));a.position.set(-.35,.578,.52),a.rotation.x=-Jo/2,Ps(a,"lens");for(let o of["lean","sit"]){let l=te["ravi_"+o];l.userData.q=l.quaternion.clone(),l.userData.y=l.position.y}te.extra.userData.far=te.extra.position.clone(),te.extra.material.defines.RANGE_VISITOR=1;for(let[o,l]of Object.entries($d)){let c=te[o==="door"?"fig_ravi":"ravi_"+o];if(n&&bg(c,o,Kd,n),o==="slump"||o==="door")continue;let u=c.material;u.defines.RAVI=u.defines["RAVI_"+o.toUpperCase()]=1;let{origin:f,pivot:h,axes:d}=_g(l);Object.assign(u.uniforms,{eyeMid:{value:f},neck:{value:h},faceAxes:{value:d},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}Object.values(te).filter(o=>o.material===te.ravi_slump.material).length>1&&(te.ravi_slump.material=te.ravi_slump.material.clone()),te.ravi_slump.material.defines.SOAKED=1,te.ravi_slump.material.needsUpdate=!0,G5(te.ravi_sit.geometry,L_(te.ravi_sit.geometry,[.432,.15,.44])),L_(te.ravi_slump.geometry,[-.346,-.048,-.21]),qh.lean.set(...D_.lean),qh.sit.set(...D_.sit),T.follow=()=>{fn.ember.position.copy(T.tip),fn.ember.visible=T.ember>.02}}var z5=.07,P_=[[4.15,-2.12,.87,.1225,.0213],[4.15,-2.39,.87,.1225,-.0282]];var B5=n=>{let e=(t,i)=>t[1]+(n-t[0])*Math.tan(t[4])+i*t[3];return(e(P_[0],-1)+e(P_[1],1))/2},cc=64,op=[],Xh=[[0,1,0],[0,-1,0]],Wh=8;for(let n=0;n<Wh;n++)Xh.push([Math.cos(n*Jo*2/Wh),0,Math.sin(n*Jo*2/Wh)]);function V5(){let n=Xh.length,e=new Float32Array(cc*n*3),t=new Float32Array(cc*n*3),i=new Uint8Array(cc*n*4),r=[];for(let a=0;a<cc;a++){let o=3.72+1.12*((a+Ls()*.8)/cc),l=a%2?1:-1,c=.0032+Ls()*.0042,u=a%3?[112,126,136]:[84,72,55];op.push({x:o,z:B5(o)+l*(.03+Ls()*Ls()*.1),r:c,long:.85+Ls()*.5,v:.45+Ls()*.75,y:0,dy:0}),Xh.forEach((f,h)=>{t.set(h>1?[f[0]*.8,.6,f[2]*.8]:f,(a*n+h)*3),i.set([...u.map(d=>d*(h?.58:1)),255],(a*n+h)*4)});for(let f=0;f<Wh;f++){let h=a*n+2+f,d=a*n+2+(f+1)%Wh;r.push(h,a*n,d,d,a*n+1,h)}}let s=new He(Qn(e,t,new Float32Array(cc*n*2),i,new Uint16Array(r)),yn({vcol:!0,live:1}));return Er(s.material),U_(s),s}function U_(n){let e=n.geometry.attributes.position,t=Xh.length;op.forEach((i,r)=>Xh.forEach((s,a)=>e.setXYZ(r*t+a,i.x+s[0]*i.r*i.long,z5+i.r*.5+i.y+s[1]*i.r*(i.y>.004?1.5:.6),i.z+s[2]*i.r))),e.needsUpdate=!0}function H5(n){let e=fn.beads;if(!e?.visible)return;if(T.jump){for(let i of op){let r=Math.abs(i.x-4.36);i.dy=F5(i.dy,i.v*T.jump*Rr(-r*1.7))}T.jump=0}let t=!1;for(let i of op)(i.dy||i.y)&&(t=!0,i.y+=i.dy*n,i.dy-=5.2*n,i.y<=0&&(i.y=0,i.dy=i.dy<-.25?-i.dy*.22:0));t&&U_(e)}var F_={sit:!0,lean:!0,fallen:!0};function L_(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,s=new Int32Array(r),a=new Map,o=[];for(let d=0;d<r;d++){let p=[0,1,2].map(v=>Math.round(t[d*3+v]*2e3)).join();a.has(p)||(a.set(p,o.length),o.push(o.length)),s[d]=a.get(p)}let l=d=>{for(;o[d]!==d;)d=o[d]=o[o[d]];return d};for(let d=0;d<i.length;d+=3){let p=l(s[i[d]]);o[l(s[i[d+1]])]=p,o[l(s[i[d+2]])]=p}let c=1,u=0;for(let d=0;d<r;d++){let p=Math.hypot(t[d*3]-e[0],t[d*3+1]-e[1],t[d*3+2]-e[2]);p<c&&(c=p,u=l(s[d]))}let f=[],h=[];for(let d=0;d<i.length;d+=3)(l(s[i[d]])===u?h:f).push(i[d],i[d+1],i[d+2]);return i.set([...f,...h]),n.index.needsUpdate=!0,n.parts=[i.length,f.length],{p:t,n:r,id:s,par:o,rest:f}}function G5(n,{p:e,n:t,id:i,par:r,rest:s}){let a=[],o=new Map,l=new Float32Array(r.length).fill(9);for(let p=0;p<t;p++)a[i[p]]=Vn(e[p*3],e[p*3+1],e[p*3+2]);let c=new Map;for(let p=0;p<s.length;p+=3)for(let v=0;v<3;v++){let m=i[s[p+v]],g=i[s[p+(v+1)%3]],S=Math.min(m,g)*65536+Math.max(m,g);c.set(S,(c.get(S)||0)+1),o.has(m)||o.set(m,[]),o.has(g)||o.set(g,[]),o.get(m).push(g),o.get(g).push(m)}let u=[],f=Vn(.43,.24,.305);for(let[p,v]of c)if(v===1)for(let m of[p%65536,p/65536|0])a[m].distanceTo(f)<.075&&l[m]&&(l[m]=0,u.push(m));for(;u.length;){let p=u.shift();for(let v of o.get(p)){let m=l[p]+a[p].distanceTo(a[v]);m<l[v]-1e-6&&m<.34&&(l[v]=m,u.push(v))}}let h=n.attributes.prop,d=h.array;for(let p=0;p<t;p++)d[p*4+3]=255*pt((.3-l[i[p]])/.14);h.needsUpdate=!0,n.cuffs=l.filter(p=>!p).length}var W5=Vn(.35,.32,.07),Pg=Vn(.314,-.275,.909),O_=Vn(.32,.585,.74).normalize(),sp=Pg.clone().cross(O_).normalize(),k_=Math.acos(Pg.clone().normalize().dot(O_)),q5=(n,e)=>{let t=te["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])},Lg=n=>(he.whole=n&&Gt.on&&Ct.ok,Gt.on&&Ct.ok?Ig(0,n):null);function Ko(n,e){if(Gt.on&&Ct.ok){he.whole=!0;let s=Ig(n,e);return{at:s.at.clone(),arm:s.arm.clone()}}he.whole=!1;let t=te.ravi_sit,i=t.material.uniforms.offer.value;i[0]=sp.x,i[1]=sp.y,i[2]=sp.z,i[3]=k_*n,q5("sit",e);let r=Pg.clone().normalize().applyAxisAngle(sp,k_*n);return t.updateMatrixWorld(),{at:W5.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var D_={lean:[.31,.895,.23],sit:[.3,.99,.31]};function X5(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function Y5(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],o=[];return i.forEach(([l,c,u,f,h,d,p,v,m],g)=>{let S=Vn(f,h,d).cross(Vn(p,v,m)).normalize(),I=g===2||g===3;for(let[_,C]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(l+f*_+p*C,c+h*_+v*C,u+d*_+m*C),s.push(S.x,S.y,S.z),a.push(I?_+.5:.5+_*.02,I?C+.5:.06);o.push(g*4,g*4+1,g*4+2,g*4,g*4+2,g*4+3)}),Qn(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function Ya(n){T.on=n,q0(n?"hut":"bunk"),n||$e("water",0,.3),w.hut=n?T.expo:0,ee.layers.set(n?1:0),ee.far=60,Ue.bare.value=n?1:0,Ue.lampAt.value.set(1.162,1.07,.292),Pt.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Oe.it.on=Oe.ravi.on=!1,Ue.gap.value=0)}function Bi(n){if(T.pose=n,T.voice=T.gaze=null,T.glance=T.nod=T.tilt=T.brow=T.smile=T.clasp=0,T.arm=-.12,T.rub=0,T.blinkAt=Qt+1.35,T.shiftAt=Qt+.6,T.eyeX=T.eyeY=0,T.curl=T.curlTo=T.lift=T.liftTo=0,T.seek=!1,T.move.set(0,0,0),T.moveTo.set(0,0,0),F_[n]){let e=te["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&Ko(0)}}function Z5(n){let e=te["ravi_"+T.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=T.pose==="fallen",o=T.pose==="sit",l=Qt-T.blinkAt;i[0]=pt(l/.065)*(1-pt((l-.075)/.115)),l>.19&&(T.blinkAt=Qt+(a?1.2:2.4)+Ls()*2.6),Qt>=T.shiftAt&&(T.shiftAt=Qt+.55+Ls()*1.8,T.eyeX=(Ls()-.5)*.003,T.eyeY=(Ls()-.7)*.002);let c=1-Rr(-n*4.6),u=1-Rr(-n*21),f=T.voice?.energy?.()||0;if(i[1]+=(f-i[1])*(1-Rr(-n*(f>i[1]?32:16))),i[2]+=(T.brow+.32*f-i[2])*c,i[3]+=(T.smile-i[3])*c,s[0]+=(T.eyeX+It(T.glance-t[0],-.4,.4)*.007-s[0])*u,s[1]+=(T.eyeY-.008*T.nod-s[1])*u,t[0]+=(T.glance+.02*Cn(Qt*1.6)-t[0])*c,t[1]+=(T.nod+.017*Cn(Qt*2.3)+.044*i[1]-t[1])*c,r[0]+=(T.arm+.035*Cn(Qt*1.9)-r[0])*(1-Rr(-n*3.2)),r[1]+=((T.clasp?.05:.52+.27*Cn(Qt*4.3))-r[1])*c,r[2]+=(T.tilt+(a?.013:.009)*Cn(Qt*1.23)-r[2])*c,a){let h=e.offer.value,d=1-Rr(-n*(T.curlTo>T.curl?15:7));T.curl+=(T.curlTo-T.curl)*d,T.move.lerp(T.moveTo,1-Rr(-n*7)),h[0]=T.curl,h[1]=T.move.x+(T.seek?.022*Cn(Qt*3.1):0),h[2]=T.move.y+(T.seek?.02+.016*Cn(Qt*4.7+1):0),h[3]=T.move.z+(T.seek?.052*Cn(Qt*2.3):0),T.lift+=(T.liftTo-T.lift)*(1-Rr(-n*5))}if(o){let h=U5(r[0]),d=Cn(r[0]);qh.sit.set(.04+h*.297-d*.261,.36+d*.297+h*.261,.432),qh.sit.applyQuaternion(te.ravi_sit.quaternion).add(te.ravi_sit.position)}}var J5=Vn(0,1,0),z_=Vn(),N_=Vn(),K5=new Nt,Qt=0,$o=(n,e,t)=>z_.set(n,e,t).applyMatrix4(ee.matrixWorld).clone();function B_(n){if(!T.on)return;Qt+=n;for(let i of I_){let r=te["ravi_"+i];if(r.visible=T.pose===i,r.visible&&r.userData.q){let s=.006*Cn(Qt*1.3)+.003*Cn(Qt*.53);r.rotation.set(s,r.userData.turn||0,.5*s),r.position.y=r.userData.y+.002*Cn(Qt*1.3)}if(i==="fallen"&&r.visible){let s=.01*Cn(Qt*2.1)+.006*Cn(Qt*5.3);r.rotation.set(s,.5*s,s),r.position.y=(r.userData.y0??=r.position.y)+T.lift}}F_[T.pose]&&Z5(n),T.near?te.extra.position.set(-.35,-.12,-3.3):te.extra.position.copy(te.extra.userData.far),te.extra.visible=T.extra,te.hutphone.visible=T.handset,te.morningphone.visible=!T.handset,te.huttorch.visible=T.torch,fn.lens.visible=T.torch;for(let i in fn)i.startsWith("rain")&&(fn[i].visible=T.rain>.02);for(let i in fn)fn[i].face&&(fn[i].quaternion.copy(ee.quaternion),fn[i].visible=!T.morning);T.flame+=(T.flameTo-T.flame)*(1-Rr(-n*(T.flameTo>T.flame?16:9)));let e=T.flame*(.9+.07*Cn(Qt*19)+.05*Cn(Qt*31+1)+.03*Cn(Qt*47));w.L.lamp=w.T.lamp=0,Ue.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),Ue.lampAt.value.copy(T.at).add(z_.set(.002*Cn(Qt*23),.022,.002*Cn(Qt*17))),fn.stick.visible=T.stick>0,fn.stick.visible&&(fn.stick.position.copy(T.base||=Vn(1,1,.5)),fn.stick.quaternion.setFromUnitVectors(J5,N_.copy(T.at).sub(T.base).normalize())),fn.flame.visible=T.flame>.02,fn.flame.position.copy(T.at).y+=.021,fn.flame.quaternion.copy(ee.quaternion),fn.box.visible=T.box,T.box&&(fn.box.position.copy($o(-.068,-.145-.2*(1-pt(T.boxK??1)),-.44)),fn.box.quaternion.copy(ee.quaternion).multiply(K5.setFromAxisAngle(N_.set(1,.25,.1).normalize(),.75)));let t=Gt.on&&Ct.ok?T.tip:qh[T.pose];T.ember+=(T.emberTo-T.ember)*(1-Rr(-n*2.4)),fn.ember.visible=!!t&&T.ember>.02,t&&(fn.ember.position.copy(t),fn.ember.quaternion.copy(ee.quaternion),fn.ember.material.uniforms.k.value=T.ember*(.8+.2*Cn(Qt*9))),T.beam+=(T.beamTo-T.beam)*(1-Rr(-n*6)),Ue.torch.value=(T.pose==="fallen"?.52:1)*T.beam*(.94+.06*Cn(Qt*27)),Ue.own.value=T.own?1:0,T.own||(Ue.torchAt.value.copy(T.beamAt),Ue.torchTo.value.copy(T.beamAim).sub(T.beamAt).normalize()),T.medic+=(T.medicOn-T.medic)*(1-Rr(-n*4)),Ue.medic.value=T.medic*(.96+.04*Cn(Qt*21)),Ue.medicAt.value.copy(T.medicAt),Ue.medicTo.value.copy(T.medicAim).sub(T.medicAt).normalize(),H5(n);for(let i of I_)te["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);Ue.amb.value.multiplyScalar(1.4),w.hut=T.expo,Ue.gap.value=0}var Yh=()=>{let n=ee.layers.mask,e={};ee.layers.set(1);for(let t of ap)e[t]=te[t].visible,te[t].visible=!0;Pn.compile(Ze,ee),Pn.render(Ze,ee);for(let t of ap)te[t].visible=e[t];ee.layers.mask=n};var{sin:V_,cos:H_,PI:Za,exp:G_,abs:$L,min:$5,max:jL}=Math,ge={third:null,thirdTo:0,tin:null,lid:0,lidTo:0,boots:null,wire:null,cut:!1},cp=(n,e)=>yn({tex:ws(n),pic:!0,live:1,probe:e});function W_(n,e,t,i){let r=new cn,s=.86,a=2.03,o=n*2.985,l=[.05,.16,.3],c=new He(Ut(s+.16,a+.09),cp(i,l));c.position.set(o,(a+.09)/2,e),c.rotation.y=-n*Za/2,Ze.add(c);let u=new He(Ut(s,a),cp(t,l));return u.position.set(-s/2,a/2,0),r.add(u),r.position.set(o-n*.012,0,e-n*s/2*-1),r.rotation.y=-n*Za/2,Ze.add(r),r.leaf=u,r.jamb=c,r.base=r.rotation.y,r}var j5=`float h(float p){return fract(sin(p*127.1)*43758.5);}
float f1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=i.x+i.y*57.;return mix(mix(h(a),h(a+1.),f.x),mix(h(a+57.),h(a+58.),f.x),f.y);}
float f2(vec2 p){return f1(p)*.55+f1(p*2.1+3.7)*.30+f1(p*4.3+9.1)*.15;}
void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.7,x=P.z*(30.+16.*float(i)),c=floor(x),y=P.y*(1.1/k)+time*(6.+float(i)*1.4)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(.62,h(c*1.7+r*13.+float(i)*7.))*smoothstep(.5,.0,abs(fract(x)-.5)*k*1.6)*(.4+.6*fract(y));}
float day=smoothstep(.0,1.,dawn),rainy=smoothstep(.98,.6,dawn);vec2 Q=vec2(P.z,P.y);
// a camera set for a dark room: the morning outside is hazy and a little too bright
float far=1.34+.16*f2(vec2(Q.x*2.2,1.))+.10*f2(vec2(Q.x*9.,3.)),near=1.12+.42*f2(vec2(Q.x*3.1+4.,7.))+.16*f2(Q*vec2(19.,15.));
vec3 sky=mix(vec3(.78,.70,.50),vec3(.44,.50,.52),smoothstep(1.2,2.05,Q.y))+vec3(.5,.36,.16)*exp(-length(vec2(Q.x-1.62,Q.y-1.55))*2.6);
float leaf=f2(Q*vec2(46.,38.));vec3 trees=mix(vec3(.030,.040,.018),vec3(.13,.15,.055),leaf*leaf)+vec3(.12,.10,.05)*smoothstep(.95,1.5,Q.y);
trees*=mix(1.,.55,step(.80,f2(vec2(Q.x*26.,2.)))*smoothstep(1.15,1.0,Q.y));
float g=max(.02,.93-Q.y);vec2 G=vec2((Q.x-1.36)/g,1./g);vec3 land=mix(vec3(.20,.19,.085),vec3(.36,.33,.17),f2(G*vec2(7.,2.6)));land=mix(land,vec3(.52,.50,.40),.55*smoothstep(.62,.80,f2(G*vec2(1.3,.55)+3.)));land=mix(land,vec3(.38,.36,.30)*(.85+.3*f2(Q*60.)),smoothstep(.20,.17,Q.y));
vec3 out_=mix(vec3(.40,.41,.31),sky,smoothstep(far-.03,far+.03,Q.y));out_=mix(trees,out_,smoothstep(near-.02,near+.03,Q.y));out_=mix(land,out_,smoothstep(.90,.95,Q.y+.03*f2(Q*vec2(40.,9.))));out_=mix(out_,vec3(dot(out_,vec3(.33)))*vec3(.42,.50,.58),rainy*.92);vec3 c=mix(vec3(.004,.006,.010),out_,day);c+=a*(vec3(.030,.040,.055)*max(1.-day,rainy*.9)+vec3(.35,.44,.6)*flash);c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}`;function q_(n,e,t,i,r){let a=[],o=[],l=[],c=[];for(let h=0;h<=28;h++){let d=h/28*2*Za;for(let p of[0,e])a.push(V_(d)*n,p,H_(d)*n),o.push(V_(d),0,H_(d)),l.push(h/28,p/e);if(h){let p=h*2;c.push(p-2,p,p-1,p-1,p,p+1)}}let u=h=>new Float32Array(h),f=new He(Qn(u(a),u(o),u(l),new Uint8Array(a.length/3*4).fill(255),new Uint16Array(c)),cp(t,i));if(r){let h=new He(Ut(n*2,n*2),cp(r,i));h.rotation.x=-Za/2,h.position.y=e*.84,f.add(h),f.top=h}return f}function X_(){ge.third=W_(-1,1.36,P0(!0),L0()),W_(1,1.46,P0(!1),L0());let n=new He(Ut(.86,2.03),Tn(j5));n.position.set(-2.976,1.015,1.36),n.rotation.y=Za/2,n.visible=!1,Ze.add(n),ge.out=n;let e=ge.hole=new He(Ut(.86,2.03),Tn("void main(){o=vec4(0.);gl_FragDepth=.99999;}",null,{colorWrite:!1,depthFunc:Ml}));e.position.copy(n.position),e.rotation.copy(n.rotation),e.renderOrder=2,e.visible=!1,Ze.add(e),ge.sun=new He(Ut(2.3,1.5),Tn("uniform float k;void main(){vec2 q=T;float s=(q.y-.5)*1.5+(q.x-.0)*-.35;float a=smoothstep(.42,.36,abs(s))*smoothstep(1.,.55,q.x)*smoothstep(0.,.03,q.x);o=vec4(vec3(1.,.80,.46)*a*k*.16,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,blending:ms})),ge.sun.rotation.x=-Za/2,ge.sun.position.set(-1.8,.012,1.36),ge.sun.renderOrder=2,ge.sun.visible=!1,Ze.add(ge.sun);let t=ge.tin=q_(.068,.15,ay(),[.1,.1,.35],oy());t.position.set(-.93,1.553,.42),t.rotation.y=-.95,Ze.add(t);let i=ge.lidMesh=q_(.07,.014,k0(),[.12,.1,.35],k0(!0));t.add(i),i.position.y=.148,ge.boots=new cn;for(let[s,a]of[[0,.12],[.15,-.05]]){let o=new He(te.strayboot.geometry,yn({atlas:"C",live:1,out:!1,gain:.17,probe:[.1,.1,.3]}));o.position.set(s,0,0),o.rotation.y=1.45+a,ge.boots.add(o)}ge.boots.position.set(1.18,0,1.8),Ze.add(ge.boots),ge.boots.visible=!1,ge.stain=new He(Ut(1.55,.66),Tn(`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=(T-.5)*vec2(2.,2.);float d=length(q*vec2(.92,1.))+.38*(n(T*vec2(9.,4.))-.5)+.16*(n(T*vec2(31.,14.))-.5);float a=smoothstep(.98,.72,d);float rim=smoothstep(.70,.86,d)*a;vec3 r=reflect(normalize(P-eye),normalize(vec3(.05*(n(T*vec2(60.,26.))-.5),1.,.05*(n(T*vec2(52.,30.)+7.)-.5))));float s=pow(max(0.,dot(r,normalize(lampAt-P))),40.)*.5;o=vec4(vec3(.012,.014,.015)+s*lamp*.06,a*(.50+.22*rim));}`,null,{transparent:!0,depthWrite:!1})),ge.stain.rotation.x=-Za/2,ge.stain.position.set(2.02,.578,2.52),ge.stain.renderOrder=2,ge.stain.visible=!1,Ze.add(ge.stain);let r=[[1.8,.775,.16],[1.86,.79,.03],[1.86,.05,.025],[1.1,.045,.022],[.52,.045,.022],[.46,.02,.03],[.4,.012,-.05]];ge.wire=new cn;for(let s=1;s<r.length;s++){let a=q(...r[s-1]),o=q(...r[s]),l=o.clone().sub(a),c=Jn([[0,0,0],[0,l.length(),0]],.0052,[70,66,60]);c.position.copy(a),c.quaternion.setFromUnitVectors(q(0,1,0),l.normalize()),ge.wire.add(c)}Ze.add(ge.wire),ge.shade=new He(Ut(1.7,2.05),Tn("uniform float k;float mn(float a,float b,float r){float h=clamp(.5+.5*(b-a)/r,0.,1.);return mix(b,a,h)-r*h*(1.-h);}void main(){vec2 q=vec2((T.x-.5)*1.7,T.y*2.05);float h=(length((q-vec2(.022,1.575))*vec2(1.22,.94))-.108);float n=max(abs(q.x-.008)-.058,abs(q.y-1.44)-.07);float w=mix(.190,.225,smoothstep(1.36,1.15,q.y))-.05*smoothstep(1.0,.75,q.y);vec2 t=abs(q-vec2(0.,.70))-vec2(w-.07,.66-.07);float b=length(max(t,0.))+min(max(t.x,t.y),0.)-.07;float d=mn(mn(h,n,.05),b,.07);float s=.040+.030*smoothstep(1.5,.2,q.y);o=vec4(vec3(.004,.006,.010),smoothstep(s,-s,d)*k*smoothstep(.0,.25,T.y));}",{k:{value:0}},{transparent:!0,depthWrite:!1})),ge.shade.position.set(-2.955,1.03,1.3),ge.shade.rotation.y=Za/2,ge.shade.visible=!1,Ze.add(ge.shade),ge.drop=new He(Ut(.006,.02),Tn("void main(){float d=length((T-.5)*vec2(2.,2.));o=vec4(vec3(.62,.66,.66)*smoothstep(1.,.3,d)*.8,1.);}",{},{transparent:!0,depthWrite:!1,blending:ms})),ge.drop.visible=!1,Ze.add(ge.drop)}function kg(){Object.assign(ge,{thirdTo:0,lidTo:0,lid:0,cut:!1,falling:null}),ge.third.rotation.y=ge.third.base,ge.third.k=0,ge.out.visible=!1,ge.wire.visible=!0,ge.drop.visible=!1,ge.shade.on=!1,ge.boots.visible=!1,ge.tin.visible=!0,ge.stain.visible=!1}var Y_=(n,e,t)=>{ge.falling={at:n.clone(),v:0,y:e,done:t}};function Z_(n,e){if(!ge.third)return;let t=ge.third;t.k=(t.k||0)+(ge.thirdTo-(t.k||0))*(1-G_(-n*2.2)),t.rotation.y=t.base+t.k*1.75,ge.out.visible=t.k>.01,ge.hole.visible=t.k>.5&&!!ge.passing;let i=Ue.dawn.value>.95?t.k:0;ge.sun.visible=i>.02,ge.sun.material.uniforms.k.value=i,ge.lid+=(ge.lidTo-ge.lid)*(1-G_(-n*7)),ge.lidMesh.position.set(.1*ge.lid,.143+.1*ge.lid,.1*ge.lid),ge.lidMesh.rotation.z=-.9*ge.lid,ge.lidMesh.visible=ge.lid<.8;let r=$5(1,Ue.flash.value*(pe.sway?2.2:3.6));ge.shade.visible=!!ge.shade.on&&r>.02,ge.shade.material.uniforms.k.value=r*.76;let s=ge.falling;s&&(s.v+=9.8*n,s.at.y-=s.v*n,ge.drop.visible=!0,ge.drop.position.copy(s.at),ge.drop.quaternion.copy(e.quaternion),s.at.y<=s.y&&(ge.falling=null,ge.drop.visible=!1,s.done?.()))}var{atan2:jo,hypot:fp,max:Fg,min:Og,abs:zg,exp:fa,sin:Zh,PI:da,random:Q5}=Math,J_=(n,e,t)=>Fg(e,Og(t,n)),up=n=>(n%=2*da,n>da?n-2*da:n<-da?n+2*da:n),D={state:"gone",x:0,z:0,yaw:0,eyes:1,lids:0,follow:!0,boy:!1,voice:null,mouth:0,turned:0,turn:0,unseen:0,ok:!1,at:q(0,0,0)},pa,Ja,dp=()=>Gt.on&&Ct.ok,Jh=q(.21935,.70285,.2398),Ng=jo(.727,.687);async function K_(){let n=await lp("sit");n.traverse(t=>{t.layers.set(0),t.frustumCulled=!1});let e=n.material;return delete e.defines.HUT,delete e.defines.HFIG,e.defines.BUNKED=1,e.uniforms.live.value=1,e.uniforms.probe.value.set(.1,.1,.42),e.needsUpdate=!0,n.visible=!1,Ze.add(n),n}async function Qo(){if(D.ok)return!0;await qa(),pa=await K_(),Ja=await K_();let n=Ja.geometry,e=n.attributes.position,t=n.index.array,i=[];for(let r=0;r<t.length;r+=3){let s=(e.getY(t[r])+e.getY(t[r+1])+e.getY(t[r+2]))/3,a=fp(e.getX(t[r])-.17,e.getY(t[r])-.7,e.getZ(t[r])-.19);s>.585&&a<.25&&i.push(t[r],t[r+1],t[r+2])}return n.setIndex(eE(e,i)),Ja.children.forEach(r=>{r.visible=!1}),D.ok=!0}function eE(n,e){let t=new Map,i=[],r=u=>{let f=[n.getX(u),n.getY(u),n.getZ(u)].map(h=>Math.round(h*2e3)).join();return t.has(f)||(t.set(f,i.length),i.push(i.length)),t.get(f)},s=u=>{for(;i[u]!==u;)u=i[u]=i[i[u]];return u},a=e.map(r);for(let u=0;u<a.length;u+=3)i[s(a[u])]=s(a[u+1]),i[s(a[u+1])]=s(a[u+2]);let o=0,l=9;for(let u=0;u<e.length;u++){let f=fp(n.getX(e[u])-Jh.x,n.getY(e[u])-Jh.y,n.getZ(e[u])-Jh.z);f<l&&(l=f,o=s(a[u]))}let c=[];for(let u=0;u<e.length;u+=3)s(a[u])===o&&c.push(e[u],e[u+1],e[u+2]);return c}var tE=new Et,nE=new Et,iE=new Et,rE=q(2.6,.775,2.49);function sE(n){let e=q(.684,.092,-.724).normalize(),t=q(.727,0,.687).cross(e).normalize(),i=e.clone().cross(t),r=q(-.16-.3*n,.98-.62*n,-.1-.8*n).normalize(),s=q(1,.2,0),a=s.cross(r).normalize(),o=r.clone().cross(a).normalize();D.pillow={m:iE.makeBasis(a,o,r),at:rE},Ja.quaternion.setFromRotationMatrix(nE.makeBasis(a,o,r).multiply(tE.makeBasis(e,t,i).invert())),Ja.position.set(2.6,.775,2.49).sub(Jh.clone().applyQuaternion(Ja.quaternion))}function aE(){let n=D.state,e=te.ravishape;te.ravicover.visible=te.kitbag.visible=!1,e.visible=n==="lie",te.ravioff.visible=n!=="lie",ge.stain.visible=n!=="lie",n==="lie"&&(Ba(e,.235),e.scale.y=.8,e.position.y=.51)}function an(n,e={}){Object.assign(D,{state:n,mark:null,ease:0,air:null,boy:!1,follow:!0,eyes:1,turned:0,stare:0,rub:0,gain:.5,bright:0},n==="sit"?{x:1.55,z:1.88}:n==="lie"?{x:2.6,z:2.5}:{},e),D.lids=1-D.eyes,D.turn=D.turned,D.ok&&(aE(),n==="sit"&&(pa.rotation.y=D.yaw=jo(ee.position.x-D.x,ee.position.z-D.z)-Ng,D.face=D.yaw+Ng),n==="stand"&&e.yaw==null&&(D.yaw=Ug())),ge.boots.visible=n==="lie",D.unseen=0,pp(0)}var o6=q(0,0,0),Ai={k:0,was:-1};function oE(n){let e=te.ravishape,t=e.geometry,i=t.attributes.position;if(!Ai.i){Ai.i=[],e.updateMatrixWorld();let u=q(0,0,0);for(let f=0;f<i.count;f++){u.fromBufferAttribute(i,f).applyMatrix4(e.matrixWorld);let h=(u.x-2.18)/.26,d=(u.z-2.52)/.24,p=fa(-(h*h+d*d))*Og(1,Fg(0,(u.y-.56)/.1));p>.03&&Ai.i.push([f,i.getX(f),i.getY(f),i.getZ(f),p])}}let r=D.air==null?null:D.time-D.air,s=5.3,a=r==null?0:r%s/s,o=r==null?Ai.hold??.35:a<.38?.5-.5*Math.cos(a/.38*da):.5+.5*Math.cos((a-.38)/.62*da);if(Ai.k+=(o-Ai.k)*(1-fa(-n*(r==null?7:9))),r!=null&&(Ai.hold=Ai.k),zg(Ai.k-Ai.was)<.002)return;Ai.was=Ai.k;let l=t.attributes.normal,c=.034*Ai.k;for(let[u,f,h,d,p]of Ai.i)i.setXYZ(u,f,h+c*p,d);i.needsUpdate=!0,e.rotation.z=.0016*(Ai.k-.5)}var Ug=()=>jo(ee.position.x-D.x,ee.position.z-D.z);D.breathK=()=>Ai.k;var ri=()=>D.state==="stand"?q(D.x+Zh(D.yaw)*.1,D.boy?1.5:dp()?1.56:1.45,D.z+Math.cos(D.yaw)*.1):D.state==="sit"&&dp()?q(D.x-.1,1.235,D.z):D.state==="sit"?(pa.updateMatrixWorld(),Jh.clone().applyMatrix4(pa.matrixWorld)):q(2.6,.82,2.49),Dg=new V,hp=new V;function $t(n=1.12){if(D.state==="gone")return!1;Dg.set(0,0,-1).applyQuaternion(ee.quaternion);let e=ri();hp.copy(e).sub(ee.position);let t=hp.length(),i=Math.atan(.42/t),r=Math.atan(Math.tan(ee.fov*da/360)*ee.aspect);return zg(up(jo(hp.x,hp.z)-jo(Dg.x,Dg.z)))<r*n+i}function pp(n){if(!D.ok||w.stay)return;let e=D.state;D.unseen=$t()?0:D.unseen+n,D.time=(D.time||0)+n,pa.visible=e==="sit"&&!dp(),Ja.visible=e==="lie"&&!dp(),Oe.ravi.on=e==="stand"&&!D.boy,Oe.it.on=e==="stand"&&D.boy,!D.stare&&D.eyes&&D.time>(D.blinkAt||0)&&(D.blinkAt=D.time+2.4+Q5()*3.5);let t=D.stare?9:D.time-(D.blinkAt||0)+.2,i=t>0&&t<.2?Zh(t/.2*da):0;e==="lie"&&oE(n),D.lids+=(1-D.eyes-D.lids)*(1-fa(-n*9));let r=D.voice?.energy?.()||0;if(D.mouth+=(r-D.mouth)*(1-fa(-n*(r>D.mouth?32:14))),e==="sit"||e==="lie"){let s=(e==="sit"?pa:Ja).material.uniforms,a=s.expression.value;if(a[0]=D.lidsNow=Fg(D.lids,i),a[1]=D.mouth,a[2]=.12*D.mouth,a[3]=0,e==="sit"){pa.position.set(D.x,.565,D.z);let o=D.follow?up(Ug()-Ng-pa.rotation.y):0;zg(o)>.75&&(pa.rotation.y+=(o-Math.sign(o)*.75)*(1-fa(-n*1.2)));let l=ri(),c=jo(ee.position.y-l.y,fp(ee.position.x-l.x,ee.position.z-l.z)),u=s.gaze.value,f=n?1-fa(-n*(D.stare?7:2.6)):1;u[0]+=(J_(D.follow?o:D.glance||0,-.8,.8)-u[0])*f,u[1]+=(J_(D.follow?-c*.8:.22,-.4,.4)+.05*D.mouth-u[1])*f,s.gesture.value[0]=-.62+.02*Zh(D.time*1.3),s.gesture.value[2]=.02*Zh(D.time*.9)}else D.turn+=(D.turned-D.turn)*(1-fa(-n*2)),sE(D.turn)}if(e==="stand"){if(ge.passing=!!D.to&&D.x<-1.6,D.to){let a=D.to[0]-D.x,o=D.to[1]-D.z,l=fp(a,o),c=Og(l,n*(D.speed||.55));l>.01?(D.x+=a/l*c,D.z+=o/l*c,D.stride=(D.stride||0)+c,D.yaw+=up(jo(a,o)-D.yaw)*(1-fa(-n*6)),D.stride>.42&&(D.stride=0,D.onStep?.())):(D.to=null,D.arrived?.())}else D.follow&&(D.yaw+=up(Ug()-D.yaw)*(1-fa(-n*(D.stare?5:1.6))));let s=D.boy?Oe.it:Oe.ravi;Object.assign(s,{x:D.x,z:D.z,yaw:D.yaw,y:D.y||0,lit:1,warm:0,rx:(D.stoop||0)*Math.cos(D.yaw),rz:-(D.stoop||0)*Zh(D.yaw),gain:D.boy?D.bright||.24:D.gain||.5})}}function Ka(){Object.assign(D,{state:"gone",mark:null,ease:0,to:null,voice:null,stare:0,rub:0,boy:!1,stoop:0}),D.ok&&pp(0)}var uc=(n,e,t=.55)=>new Promise(i=>{D.speed=t,D.to=[n,e],D.arrived=()=>{D.arrived=null,i()}});var $_={h_light:"Eh, Tan. Got light or not?",y_phone:"That thing still works?",h_phone:"Still working lah. One wire, straight to our bunk. Tonight who got to answer? You and me, idiot.",y_gun:"That gun damn heavy, you know.",h_stupid:"Who ask you to take my turn? Stupid.",h_thanks:"Thanks, bro.",h_sunday:"Sunday come my house. My mum\u2019s cooking. You wash the plates.",h_door:"Eh. You know why our bunk got three doors?",y_dont:"Don\u2019t start.",h_last:"Last time got one recruit. Rahim. Same march as us. Sergeant asked, Rahim here or not? Somebody shouted, here!",y_then:"Then?",h_found:"Next morning they found him. In this drain. Until now nobody knows who shouted.",y_look:"That night nobody go and look for him?",h_look:"Look for what? Everybody\u2019s here, what. They say he still calls for help from the range.",h_face:"Then you go out and find him. And somebody else comes back, wearing your face.",y_who:"Who told you all this rubbish?",h_batch:"Last batch lah.",y_third:"Then the third door?",h_third:"For him lah. In case he follows us in.",y_shut:"Can shut up or not.",y_people:"Eh. Got people.",h_where:"Where? You need glasses lah.",y_plank:"That plank cracked just now, you know. Go round by the range road?",h_twenty:"Twenty minutes. Sergeant counts us in five. One by one should be okay lah.",y_first:"Then you go first. Before it breaks.",h_first:"You go first.",y_you:"You.",h_draw:"Aiyah, draw lah. I break one match. Long one goes first.",h_lucky:"Wah, lucky.",s_run:"Lightning! Everybody, back to the bunk! Run!",h_lee1:"Tan!",h_lee2:"TAN!",s_count:"Five. Six. Seven.",s_here:"Tan! Your buddy here or not?",y_here:"He\u2019s here, Sergeant!",s_eight:"Eight! Go, go, go!",s_tan:"Ong.",s_lim:"Lim.",s_wee:"Wee.",s_hafiz:"Hafiz.",s_kumar:"Kumar.",s_goh:"Goh.",s_lee:"Tan.",s_ravi:"Ravi.",s_ravi2:"Ravi?",r_tan:"Here, Sergeant.",r_lim:"Here, Sergeant.",r_wee:"Here, Sergeant.",r_hafiz:"Here, Sergeant.",r_kumar:"Here, Sergeant.",r_goh:"Here, Sergeant.",present:"Here, Sergeant.",r_ravi:"Here, Sergeant.",s_correct:"Eight. Correct.",s_watch:"Tan. Ravi. You two watch the phone tonight.",y_heard:"I heard you shout just now. I should have waited.",i_relax:"Relax lah.",y_scold:"You can scold me, you know.",i_thanks:"Thanks, bro.",i_looking:"Looking for what?",i_keep:"Why you keep looking at me?",y_tart:"Last one. You want?",i_tart:"You eat lah. My stomach pain.",y_shoulder:"Shoulder still pain?",i_pain:"Pain.",i_eyes:"Eh! My eyes!",i_fell:"I fell in, what.",i_touch:"Don\u2019t touch that.",i_take:"You sleep lah. I take.",i_every:"Bunk 44. Everybody\u2019s here.",y_whowas:"Who was it?",i_wrong:"Wrong number.",i_wrong2:"Wrong number again. Sleep lah.",y_bunk:"Bunk 44.",p_lee:"Tan? Tan! Come out here, faster! Bring the medic! It\u2019s Ravi! I\u2019m at the hut!",p_leg:"My leg kena trapped. I just got out. Tan, got a lot of blood.",i_who:"Who is it?",y_hes:"He says he\u2019s you.",i_dont:"Don\u2019t listen to him.",y_why:"Why?",i_forgot:"You forgot already? He still calls for help from the range. You send Sergeant out there, the one who comes back won\u2019t be Sergeant.",p_who:"Who\u2019s that?",p_voice:"Tan. That\u2019s my voice.",p_notme:"Tan, that\u2019s not me!",i_good:"See? He\u2019s good, right?",q_sun:"What are we doing on Sunday?",p_sun:"My house! You wash the plates!",i_sun:"My mum\u2019s cooking. You wash the plates.",q_gun:"Who carried the gun today?",p_gun:"You!",i_gun:"You lah. My turn, but you carried.",q_plank:"What happened at the plank?",p_plank:"It broke. I shouted for you.",i_plank:"I fell in. I climbed out. You never even wait for me.",q_sho:"Which shoulder?",p_sho:"Right lah!",i_sho:"Left.",y_sho:"Since when left?",i_sho2:"Both pain lah. Carry so much stuff today.",q_tart:"Who gets the last tart?",p_tart:"Me! You touch my tart, you die!",i_tart2:"You eat lah.",y_tart2:"You always fight me for it.",i_tart3:"I told you already. My stomach pain.",q_match:"Where\u2019s your match?",i_match:"The short one? Drop already, in the water.",p_match:"In my pocket.",p_long:"It\u2019s long.",y_cannot:"Cannot be. I pulled the long one.",p_both:"Both also long. I never broke any. You carried my gun the whole day. If I say you go first, you sure don\u2019t want.",y_both:"He says both matches were long.",i_how:"How would he know that?",y_how:"How would you not know?",i_please:"Don\u2019t tell Sergeant. Please. I don\u2019t want to go out again.",p_nomore:"Tan. No more questions. Please.",p_listen:"Tan. Listen to me.",i_listen:"Tan. Listen to me.",p_down:"Don\u2019t put down.",i_down:"Put down.",p_still:"Tan? You still there?",i_sleep:"Good. Sleep.",p_weak:"Tan. I blacked out.",p_weak2:"Never mind if you don\u2019t believe me. Just don\u2019t put down, can?",p_let1:"Tan. It\u2019s Ravi. I\u2019m at the hut. Got a lot of blood.",p_let2:"Just now, the one who answered. That\u2019s not me. Don\u2019t put down, can?",y_wake:"Everybody wake up! Hafiz, get Sergeant and the medic! Somebody\u2019s bleeding at the range hut!",t_who:"Who? Everybody\u2019s here, what.",p_tell:"Tan. When Sergeant counted, what did you tell him?",y_said:"I said you\u2019re here. I heard you shout. I still said you\u2019re here.",p_lee3:"Tan.",y_what:"What?",p_story:"The story I told you just now.",p_rahim:"That\u2019s what happened to Rahim.",y_ravi:"Ravi? Ravi?",s_medic:"Medic, start the Land Rover! Range road, all the way round!",s_who:"Who\u2019s out there?",i_nobody:"Nobody, Sergeant. He had a bad dream.",s_first:"Tan. At the track just now, you checked he was there or not?",y_said2:"No, Sergeant. I just said he\u2019s here.",y_nothere:"He\u2019s not here. He\u2019s at the hut.",a_came:"You said he\u2019s here. So I came.",a_out:"Don\u2019t make me go out again. It\u2019s so cold.",a_nobody:"Nobody came back for me.",s_rahim:"Rahim.",s_know:"I know. I was supposed to.",s_wait:"Rahim. Wait for me.",s_stay:"Hafiz, stay on the phone, keep Ravi talking! Tan, with me!",m_eat:"Tan, eat more. You so skinny.",y_wash:"Auntie, later I wash.",m_wah:"Wah. Since when you so hardworking?",y_promise:"Ravi made me promise.",m_quiet:"This boy, ah. Since yesterday come home, so quiet.",m_nice:"Boy. Nice or not?",i_cooking:"Relax lah. My mum\u2019s cooking.",s_opened:"They opened the range just now. They found Ravi in the hut. The phone was still in his hand.",s_died:"The medic thinks he died early Saturday morning.",s_counted:"I counted him myself. I saw his face.",s_call:"Tan. Who did he call?",s_go:"Tan, you know the way. Go! I\u2019m right behind you.",z_talk:"Ravi. Ravi, talk to me.",z_stay:"Ravi. Don\u2019t sleep. They\u2019re coming.",z_late:"Ravi? Ravi, can you hear me?",s_back:"I came back.",s_where:"Where\u2019s his buddy?",y_call:"Ravi!",r_slow:"Damn slow, you all.",y_sorry:"Sorry, bro. I heard you. I heard you both times.",r_later:"Later then I scold you.",s_there:"Tan! He\u2019s there or not?",y_sure:"He\u2019s here, Sergeant.",y_broke:"You said you broke it.",r_carry:"You carried my gun the whole day. If I say you go first, you sure don\u2019t want.",d_hold:"Hold his hand! Keep him awake!",d_lift:"Okay. One, two, three. Lift.",r_plates:"You wash the plates. All the plates.",s_eh:"Eh.",s_together:"This time we go back together.",y_hosp:"In hospital, Sergeant.",s_seven:"Seven present. One in hospital. All accounted for.",s_rec:"Recruit Rahim.",s_rec2:"Recruit Rahim.",a_here:"Here, Sergeant.",s_nine:"Nine years ago, it was me who shouted. You were my buddy. I thought you were right behind me.",s_bed:"Then I saw your bed. Empty. I should have told them. Every hour it got harder to say.",s_batch:"Every batch tells your story. I never said it was me.",s_sorry:"Sorry, bro.",a_home:"Can go home already?",s_can:"Can.",s_shout:"Rahim. It was me who shouted. I thought you were right behind me. Sorry, bro.",y_sorry2:"Sorry, bro.",r_stupid:"Stupid."};var Ve={hand:null,on:!1,x:.1,y:1.45,z:-.7,k:0},pi,lE=new V;function j_(n){if(pi||(pi=new He(Ut(3.4,3.4),Tn("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:ms})),pi.frustumCulled=!1,pi.visible=!1,pi.layers.enable(1),Ze.add(pi)),Ve.k+=((Ve.on?1:0)-Ve.k)*(1-Math.exp(-n*9)),pi.visible=Ve.k>.01,!pi.visible)return;Ve.hand?pi.position.copy(Ve.hand):pi.position.set(Ve.x,Ve.y,Ve.z),pi.quaternion.copy(ee.quaternion),pi.scale.setScalar(Math.min(1,pi.position.distanceTo(ee.position)/1.7));let e=Ve.hand&&Ve.dir?Ve.dir.dot(lE.copy(ee.position).sub(pi.position).normalize()):1;pi.material.uniforms.k.value=Ve.k*(.22+.78*Math.max(0,e)**1.5)*(.93+.07*Math.sin(ce.now*23))}var Q_=()=>{Ve.on=!1,Ve.hand=null,Ve.k=0,pi&&(pi.visible=!1)};var{sin:dc,cos:t2,max:Hg,min:gp,abs:cE,exp:hE,PI:el,atan2:$h,hypot:Bg,random:uE}=Math,Dn=(n=0,e=0,t=0)=>new V(n,e,t),mp=n=>$h(dc(n),t2(n)),Kh=(n,e,t)=>Hg(e,gp(t,n)),n2=new us;n2.set(1);var ye={on:!1,x:0,z:0,y:0,yaw:0,aim:Dn(),face:null,book:!1,torch:!0,voice:null,path:[],pace:1.35,lit:1,bow:0,t:0,go:0,phase:0,turn:0,nod:0,mouth:0,blinkAt:0,up:1,onStep:null};function Wi(n,e,t={}){qa(),Object.assign(ye,{on:!0,x:n,z:e,y:0,face:null,book:!1,torch:!0,path:[],pace:1.35,lit:1,bow:0,go:0,up:1,chase:!1,wet:!1,low:!1},t),t.yaw==null&&(ye.yaw=$h(ye.aim.x-n,ye.aim.z-e)),ye.turn=ye.nod=0}function Ei(){ye.on=!1,ye.voice=null,ye.path=[],Ct.sgt&&(Ct.sgt.root.visible=!1);for(let n in ks)ks[n].root.visible=!1}var Kn=(...n)=>{ye.path=n.map(e=>Dn(e[0],0,e[1]))};var ks={};function fE(n){let e=n?"hut":"bunk";if(ks[e])return ks[e];let t=new cn,i=new cn,r=new cn,s=[74,80,56],a=(o,l,c=0,u=0,f=0,h=0,d=0)=>(l.position.set(c,u,f),l.rotation.set(h,0,d),o.add(l),l);a(i,Jn([[0,-.085,0],[0,.055,0]],.0165,s,10)),a(i,Jn([[0,.038,0],[0,.062,0]],.0195,s,10)),a(i,Jn([[0,0,0],[0,.04,0]],.0205,s,12),0,.046,-.004,el/2),a(i,Jn([[0,0,0],[0,.003,0]],.0185,[255,244,214],12),0,.046,.034,el/2);for(let[o,l,c,u,f]of[[.15,.215,.004,[40,52,44],.008],[.15,.215,.004,[40,52,44],-.008],[.144,.207,.012,[214,206,186],0]]){let h=Jn([[0,-l/2,0],[0,l/2,0]],Math.SQRT1_2,u,4),d=new cn;h.rotation.y=el/4,d.scale.set(o,1,c),d.position.z=f,d.add(h),r.add(d)}return t.add(i,r),t.traverse(o=>{o.frustumCulled=!1,o.layers.set(n?1:0),o.material&&(n?Er(o.material):o.material.uniforms.probe.value.set(.5,.3,.4))}),Ze.add(t),ks[e]={root:t,torch:i,book:r}}w.sgt=ye;var _6=Dn(0,1,0),dE=Dn(),e2=Dn(),fc=Dn(),Vg=new Nt;function i2(n){let e=ye,t=Ct.sgt;if(!t)return;if(!e.on){t.root.visible=!1;for(let k in ks)ks[k].root.visible=!1;Ve.hand=null;return}e.t+=n;let i=ee.layers.test(n2),r=k=>n?1-hE(-n*k):1;(t.hut!==i||!t.set)&&(t.place(i),t.set=!0),e.chase&&Bg(Ve.x-e.x,Ve.z-e.z)>(e.go>.1?.06:.3)&&(e.path=[fc.set(Ve.x,0,Ve.z).clone()]);let s=0,a=null,o=e.path[0];if(o&&n){let k=o.x-e.x,O=o.z-e.z,Y=Bg(k,O),P=gp(Y,e.pace*n*gp(1,.35+Y*2.4));Y<.03?e.path.shift():(e.x+=k/Y*P,e.z+=O/Y*P,s=P,a=$h(k,O))}let l=n?gp(1,s/n/.8):0;e.go+=(l-e.go)*r(8);let c=Math.floor(e.phase/el);e.phase+=s*5,e.onStep&&s&&Math.floor(e.phase/el)!==c&&e.onStep(e.x,e.z);let u=e.face||e.aim,f=$h(u.x-e.x,u.z-e.z),h=a!=null&&e.go>.3?a+Kh(mp(f-a),-.5,.5):cE(mp(f-e.yaw))>.45||e.go>.2?f:e.yaw;e.yaw+=mp(h-e.yaw)*r(e.go>.2?7:3.4);let d=e.y+1.7,p=mp(f-e.yaw),v=$h(d-u.y,Bg(u.x-e.x,u.z-e.z));e.turn+=(Kh(p,-1,1)-e.turn)*r(5),e.nod+=(Kh(v,-.4,.55)-e.nod)*r(5);let m=e.voice?.energy?.()||0;e.mouth+=(m-e.mouth)*r(m>e.mouth?32:14),e.up+=((e.torch?1:0)-e.up)*r(5),e.bend=(e.bend||0)+(e.bow-(e.bend||0))*r(2.2),t.root.visible=!0,t.root.position.set(e.x,e.y,e.z),t.root.rotation.set(0,e.yaw,0);let g=dc(e.t*1.45),S=t2(e.yaw),I=dc(e.yaw),_=dE.copy(e.aim).sub(e2.set(e.x,e.y+1.4,e.z)).normalize(),C=Dn(_.x*S-_.z*I,_.y,_.x*I+_.z*S),R=null,x=null;t.pose(k=>{if(Xa({bow:e.bend,turn:e.turn,nod:e.nod*.9+.008*g+.02*e.mouth,lean:.008*g,sway:.28*dc(e.t*.47),go:e.go,phase:e.phase})(k),e.up>.01){let O=e.up*e.up*(3-2*e.up),Y=k.P[k.I.handR].clone(),P=Dn(-.215,1.255+.006*g,.3).addScaledVector(Dn(C.x,0,C.z),.05);P.y+=.02*dc(e.phase*2)*e.go,e.lowK=(e.lowK||0)+((e.low?1:0)-(e.lowK||0))*r(4),P.lerp(fc.set(-.26,1.06,.16),e.lowK);let z=Y.lerp(P,O);k.arm("R",z,Dn(-.55,-1,-.25));let G=Dn(C.x*.25+.3,.05,.85).normalize(),$=Dn(1,-.05,-.35).normalize();k.palm("R",Dn(-.06,-1,.1).lerp(G,O),Dn(.9,0,-.25).lerp($,O)),k.fingers("R",.28+.95*O,.42+.75*O,.2+.8*O,.22+.25*O),R=k.P[k.I.handR].clone().addScaledVector(G,.085).addScaledVector($,.035)}if(e.book){let O=Dn(.225,1.12+.004*g,.235);k.arm("L",O,Dn(.6,-1,-.4)),k.palm("L",Dn(-.55,.12,.8),Dn(-.55,.8,-.15)),k.fingers("L",.35,.35,.3,.5),x=k.P[k.I.handL].clone().add(Dn(-.05,.055,.075))}}),t.root.updateMatrixWorld();let E=fE(i);for(let k in ks)ks[k].root.visible=ks[k]===E;E.torch.visible=!!R&&e.up>.5,E.book.visible=!!x,R?(R.applyMatrix4(t.root.matrixWorld),E.torch.position.copy(R),Vg.setFromUnitVectors(e2.set(0,0,1),fc.copy(C).transformDirection(t.root.matrixWorld)),E.torch.quaternion.copy(Vg),fc.set(0,.046,.036).multiplyScalar(1).applyQuaternion(Vg).add(R),(Ve.hand||=Dn()).copy(fc),(Ve.dir||=Dn()).copy(C).transformDirection(t.root.matrixWorld),w.beam?.his&&w.beam.at.copy(fc)):Ve.hand=null,x&&(E.book.position.copy(x.applyMatrix4(t.root.matrixWorld)),E.book.rotation.set(-.95,e.yaw+el-.15,.12,"YXZ")),e.t>e.blinkAt+.17&&(e.blinkAt=e.t+1.8+uE()*3.6);let F=e.t>e.blinkAt&&e.t<e.blinkAt+.17?dc((e.t-e.blinkAt)/.17*el):0;t.look.set(Hg(F,.16+.4*Hg(0,e.bend)),e.mouth*.9,0),t.aim.set(Kh(p-e.turn,-.45,.45),-Kh(v-e.nod,-.3,.3)),t.each(k=>{k.grin.value=0,k.gain.value=(i?1.25:1.5)*.3*e.lit,k.probe.value.set(1.15,.1,.42),k.soaked.value=i||e.wet?.8:.25})}var Ds=[1.95,.75,2.55],tl=[1.72,.88,.24],xp=0,ma=()=>ce.now>=xp,r2=()=>{xp=0};async function Hn(n,e,t,i=.3){for(;!ma();)await Je(ma);let r=W(n,t),s=r.len||1.5;return xp=ce.now+s+i,Vt($_[n],e,s+.7),r}var en=async(n,e=.3)=>{let t=await Hn(n,"You",{via:"head",g:1,wet:.35},e);await N(t.len+e)},xt=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await Hn(n,"Sergeant",{at:ye.on?[ye.x,ye.y+1.62,ye.z]:e,g:2.3,wet:.8,...i},t);ye.voice=r,await N(r.len+t),ye.voice===r&&(ye.voice=null)};async function Gg(n,e=.5,t={}){if(!w.held)return!1;let i=await Hn(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!w.held)return i.stop(),!1;let r=await Je(()=>!w.held,i.len+e);return r&&(i.stop(),xp=ce.now),!r}async function s2(n,e,t){for(await N(Math.random()*3);;)if(t()){let i=W("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});y.breaths.push(i),await N(i.len+.3+Math.random()*1.4)}else await N(.4)}var a2=()=>{for(let n of y.breaths)n.stop(.25);y.breaths=[]},is=async(n,e)=>{await N(n),e()};var Ir=(n,e,t)=>new V(n,e,t),pE=n=>Math.max(0,Math.min(1,n)),gc=n=>(n=pE(n),n*n*(3-2*n)),{hypot:D6}=Math,gt={bow:0,arm:0,aim:Ir(1,0,0),bowTo:0,armTo:0},Qa=Ir(.178,1.325,.005),nl=Ir(.205,1.03,.015),yp=Ir(.185,.84,.235),o2=Ir(0,1.425,.025),Cr=null,vp=[-1,-1,9];function h2(){let n=te.fig_it.geometry,e=n.attributes.position.array,t=n.attributes.normal.array,i=n.index.array,r=e.length/3,s=new Int32Array(r),a=new Map,o=[],l=v=>{for(;o[v]!==v;)v=o[v]=o[o[v]];return v};for(let v=0;v<r;v++){let m=[0,1,2].map(g=>Math.round(e[v*3+g]*1e4)).join();a.has(m)||(a.set(m,o.length),o.push(o.length)),s[v]=a.get(m)}let c=1.195;for(let v=0;v<i.length;v+=3){let m=[i[v],i[v+1],i[v+2]];m.some(g=>e[g*3+1]>c)||(o[l(s[m[0]])]=l(s[m[1]]),o[l(s[m[1]])]=l(s[m[2]]))}let u=new Set;for(let v=0;v<r;v++)(e[v*3]>.1&&e[v*3+2]>.24&&e[v*3+1]>.7&&e[v*3+1]<.95||e[v*3]>.206&&e[v*3+1]<1.1)&&u.add(l(s[v]));for(let v of[...u])for(let m=0;m<r;m++)if(l(s[m])===v&&e[m*3]<0){u.delete(v);break}let f=new Float32Array(r),h=new Float32Array(r),d=new Float32Array(r),p=0;for(let v=0;v<r;v++){let m=e[v*3],g=e[v*3+1],S=e[v*3+2];if(g<=c+.001){if(u.has(l(s[v]))){f[v]=1,p++;let I=(m-nl.x)*(yp.x-Qa.x)+(g-nl.y)*(yp.y-Qa.y)+(S-nl.z)*(yp.z-Qa.z);h[v]=gc(I/.33/.16+.5)}}else g<1.42&&m>.08&&(f[v]=gc((m-.112)/.055)*gc((1.415-g)/.11));d[v]=gc((g-1.395)/.075)*gc((.135-Math.abs(m))/.03)}Cr={p:e.slice(),n:t.slice(),a:f,f:h,b:d,c:r,count:p,stride:n.attributes.normal.itemSize}}var pc=new Nt,jh=new Nt,mE=new Nt,l2=new Nt,$a=Ir(),ja=Ir(),mc=Ir(),c2=Ir();function _p(n){Cr||h2();let e=gt.aim.x+gt.aim.y*3+gt.aim.z*7;if(!n&&Math.abs(gt.bow-vp[0])<.001&&Math.abs(gt.arm-vp[1])<.001&&(Math.abs(e-vp[2])<.001||gt.arm<.001))return;vp=[gt.bow,gt.arm,e];let t=te.fig_it.geometry,i=t.attributes.position,r=t.attributes.normal,s=i.array,a=r.array,{a:o,f:l,b:c,c:u,stride:f}=Cr,h=gt.aim.clone().normalize(),d=gc(gt.arm);pc.setFromUnitVectors(nl.clone().sub(Qa).normalize(),h),pc.slerpQuaternions(l2,pc.clone(),d),jh.setFromUnitVectors(yp.clone().sub(nl).normalize(),h),jh.slerpQuaternions(l2,jh.clone(),d),c2.copy(nl).sub(Qa).applyQuaternion(pc).add(Qa),mE.setFromAxisAngle(Ir(1,0,0),.78*gt.bow);for(let p=0;p<u;p++){let v=p*3,m=p*f;if(!o[p]&&!c[p])continue;if($a.set(Cr.p[v],Cr.p[v+1],Cr.p[v+2]),ja.set(Cr.n[m],Cr.n[m+1],Cr.n[m+2]),o[p]){let S=$a.clone(),I=ja.clone();mc.copy(S).sub(Qa).applyQuaternion(pc).add(Qa);let _=I.clone().applyQuaternion(pc);l[p]&&(mc.lerp(S.clone().sub(nl).applyQuaternion(jh).add(c2),l[p]),_.lerp(I.clone().applyQuaternion(jh),l[p])),$a.lerp(mc,o[p]),ja.lerp(_,o[p])}c[p]&&(mc.copy($a).sub(o2).applyAxisAngle(Ir(1,0,0),.78*gt.bow*c[p]).add(o2),mc.z+=.012*gt.bow*c[p],$a.copy(mc),ja.applyAxisAngle(Ir(1,0,0),.78*gt.bow*c[p])),s[v]=$a.x,s[v+1]=$a.y,s[v+2]=$a.z;let g=127/(ja.length()||1);a[m]=ja.x*g,a[m+1]=ja.y*g,a[m+2]=ja.z*g}i.needsUpdate=r.needsUpdate=!0}function u2(n){gt.bow+=(gt.bowTo-gt.bow)*(1-Math.exp(-n*1.6)),gt.arm+=Math.max(-n*.6,Math.min(n*.34,gt.armTo-gt.arm)),te.fig_it.visible&&_p()}function il(){gt.bow=gt.bowTo=gt.arm=gt.armTo=0,Cr&&_p(!0)}var f2=()=>(Cr||h2(),Cr.count);var{random:wp,hypot:Sp,atan2:xc,sin:sl,cos:eu,max:Yg,min:Zg,abs:gE,PI:x2}=Math,me={walk:!1,hold:!1,held:!1,step:0,on:!1},Nn=[-.35,-3.3],Pr=q(.43,.4,.97),Xg=["road0","road1","road2","road3","road4","road5"];Object.assign(vt,{road0:{p:[-9.6,1.55,-5.3],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road1:{p:[-7.5,1.55,-5],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road2:{p:[-5.5,1.55,-4.75],at:[-.5,1.12,-3],look:[9,.9,1],hut:1},road3:{p:[-3.8,1.55,-4.5],at:[-.4,1.12,-3.2],look:[9,.9,1],hut:1},road4:{p:[-2.35,1.55,-4.2],at:[-.35,1.18,-3.28],look:[9,.9,1],hut:1},road5:{p:[-1.32,1.55,-3.92],at:[-.35,1.3,-3.3],look:[9,.9,1],hut:1},within:{p:[.55,1.42,-2.05],at:[.42,.62,1],look:[.9,.6,.6],hut:1},kneel:{p:[.66,.8,.1],at:[.42,.4,.98],look:[.7,.6,.6],hut:1,mid:[.95,1.2,-.9]},face:{p:[.52,.8,.27],at:[.43,.54,1],look:[.5,.4,.4],hut:1},asks:{p:[.56,.92,.3],at:[.74,1.34,-1.7],look:[.6,.4,.4],hut:1},palm:{p:[.55,.8,.4],at:[.548,.572,.64],look:[.3,.3,.3],hut:1,fov:44},other:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},outside:{p:[.62,1.45,-1.15],at:[-1.6,1.12,-3.9],look:[.7,.4,.4],hut:1},jeep:{p:[60,1.18,0],at:[60.05,1.1,-1.2],look:[.75,.3,.35],hut:1}});var xE=()=>T.on&&W("mud"+(me.foot=((me.foot||0)+1)%3),{at:[b.p.x,.05,b.p.z],g:.9}),tu=async(n,e=.35)=>{let t=await Hn(n,"You",{via:"head",g:1},e);await N(t.len+e)},v2=(n,e=!0)=>{w.flash=n,N(.1).then(()=>{w.flash=n*.7}),N(.22).then(()=>{w.flash=Yg(w.flash,n*.9)}),e&&W("thunder"+(wp()<.5?0:1),{at:[4,6,-14],g:.35+n*.3,delay:1.2-Zg(1,n)*.5,ref:6})},vc=(n,e,t=.9)=>{let i=b.yaw+b.ox;return eu(i-xc(-(n-b.p.x),-(e-b.p.z)))>t},eo=null;function nu(n){let e=te.staticE.geometry,t=e.attributes.position,i=e.attributes.prop;if(!eo){eo={p:t.array.slice(),i:[]};for(let r=0;r<t.count;r++){let s=t.getX(r),a=t.getY(r),o=t.getZ(r);s>3.2&&s<5.1&&a>.012&&a<.085&&i.getZ(r)>.55&&i.getZ(r)<.65&&o>-2.56&&o<-1.94&&eo.i.push(r)}}for(let r of eo.i){let s=eo.p[r*3],a=eo.p[r*3+1],o=eo.p[r*3+2];if(!n)t.setXYZ(r,s,a,o);else if(o>-2.255)t.setXYZ(r,4.9,-.6,-2.2);else{let c=s-4.98,u=a-.05;t.setXYZ(r,4.98+c*eu(.62)-u*sl(.62),.05+c*sl(.62)+u*eu(.62),o+.1*c)}}t.needsUpdate=!0}var Jg=n=>{w.torch=w.torchOn=n,T.own=n,T.beamTo=n?1.75:0;for(let e of[te.torch,...te.torch.children])n?e.layers.enable(1):e.layers.disable(1);w.leftHand?.layers[n?"enable":"disable"](1)},Kg=n=>{Object.assign(w.T,{lamp:0,corr:0,moon:.34,tube:0,spill:.16,amb:.85,...n}),Object.assign(w.L,w.T)};function $g(n,e,t,i={}){Object.assign(Oe.it,{on:!0,x:n,z:e,yaw:t,y:0,lit:1.3,warm:0,gain:.34,rx:0,rz:0,...i}),te.fig_it.layers.enable(1)}var d2=()=>xc(b.p.x-Oe.it.x,b.p.z-Oe.it.z);async function yc(n,e){let t=Oe.it.yaw,i=Math.atan2(sl(n-t),eu(n-t));for(let r=0;r<e;r+=.03)Oe.it.yaw=t+i*pt(r/e),await N(.03);Oe.it.yaw=t+i}function vE(n){let e=n.clone().sub(q(Oe.it.x,1.3,Oe.it.z)).normalize(),t=eu(Oe.it.yaw),i=sl(Oe.it.yaw);gt.aim.set(e.x*t-e.z*i,e.y,e.x*i+e.z*t)}var y2=q(.47,.24,.98),rl=()=>[.06,0,-.1].map(n=>he.at.clone().addScaledVector(he.arm,-n)),Wg=(n,e,t)=>pe.assist||Ah(e,t,n)<Zg(140,Yg(80,Th(n[0],.1)))?.001:null;Ga([{id:"onward",when:()=>T.on&&me.walk,hit:n=>{let e=n.direction,t=Oe.it.x-b.p.x,i=Oe.it.z-b.p.z;return(e.x*t+e.z*i)/(Sp(e.x,e.z)*Sp(t,i)||1)>.72?.5:null},tap:()=>{me.tapped=!0}},{id:"toRavi",when:()=>T.on&&me.see,hit:n=>On(n,[.42,.35,.95,1.3,1.2,1.2]),tap:()=>{me.tapped=!0}},{id:"takeHand",exact:!0,when:()=>T.on&&me.take,hit:(n,e,t)=>Wg([y2],e,t),tap:()=>{me.tapped=!0}},{id:"holdHand",exact:!0,when:()=>T.on&&me.hold,hit:(n,e,t)=>Wg(rl(),e,t),grab:()=>(me.held=pe.assist?!me.held:!0,{move(){},up(){pe.assist||(me.held=!1)}})},{id:"openHand",exact:!0,when:()=>T.on&&me.open,hit:(n,e,t)=>Wg(rl(),e,t),tap:()=>{me.tapped=!0}},{id:"offHand",when:()=>T.on&&(me.take||me.open||me.hold&&!me.held),hit:()=>.9,tap:()=>{We(6),Oy()}}]);async function yE(){let n=0;for(;me.on&&!me.found;){let e=y.late?"z_late":n++%3===2?"z_stay":"z_talk";if(!me.quiet){let t=Sp(b.p.x-.45,b.p.z-1);W(e,{at:[.45,.3,.95],g:2.2,ref:1.1,roll:.75,lp:2600,wet:.2}),t<7.5&&Vt(y.late?"Ravi? Ravi, can you hear me?":e==="z_stay"?"Ravi. Don\u2019t sleep. They\u2019re coming.":"Ravi. Ravi, talk to me.","Hafiz, from a telephone somewhere ahead",2.6,1)}await N(6.5+wp()*3)}}async function _E(){for(;me.on&&!me.beside;){ye.aim.set(b.p.x+2.5,.7,b.p.z+.6);let n=q(b.p.x+1,0,b.p.z-.3).sub(q(-.5,0,-3)).normalize(),e=b.p.clone().add(q(-3.1,0,-.55));Ve.x+=(e.x-Ve.x)*.03,Ve.z+=(e.z-Ve.z)*.03,Ve.y=1.42+.05*sl(ce.now*5),!me.looked&&me.step>0&&vc(Ve.x,Ve.z,.82)&&(me.looked=!0,Me("I looked behind me. This time, somebody really was there.",3)),await N(.03)}}async function _2(n=0){for(let t in me)delete me[t];Object.assign(me,{step:0,on:!0}),y.phase="rescue",y.busy=!0,Ue.shut.value<.9&&await Ht(1,.6),Mt(.35,.4),$e("fan",0,.2);let e=null;if(hc().then(t=>{e=t?"yes":"no"}),AE(2),await Si(y.late?"0035":"0005",y.late?"The range road. Nobody was answering the phone.":"The range road. Hafiz was still on the phone with Ravi.",4),await Je(()=>e,14),e!=="yes"){await Me("Sergeant found Ravi under the telephone.",3);return}Yh(),Ya(!0),Object.assign(T,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!1,torch:!1,morning:!1,stick:0,expo:2.7,medicOn:0}),Bi("slump"),Kg(),nu(!0),il(),w.stay=!0,rn(Xg[n]||Xg[0]),me.step=n,$g(...Nn,.25),gt.bow=gt.bowTo=1,Jg(!0),b.onStep=xE,$e("zinc",.12,.6),$e("water",1.2,.8),$e("rain",1.7,.8),$e("rainOut",1.2,.8),$e("night",.7,1),Object.assign(Ve,{on:!0,x:b.p.x-3,y:1.45,z:b.p.z-.6}),W("clack",{at:[-11.5,.8,-5.6],g:.9,rate:.7}),await Ht(0,1.4),(n===0||!n)&&Wi(Ve.x,Ve.z,{aim:q(b.p.x+2,.9,b.p.z),wet:!0,chase:!0,pace:2.2,lit:1.15,onStep:(t,i)=>W("mud"+(me.foot2=((me.foot2||0)+1)%3),{at:[t,.05,i],g:.7})}),n||await xt("s_go",[Ve.x,1.55,Ve.z],.2,{g:2.4,ref:2.4}),yE(),_E(),n==="under"?(rn("road5"),me.beside=!0,await p2()):n==="match"?(w.point=q(.43,.5,1.05),rn("face"),jg(!0),Bi("sit"),T.brow=-.4,T.tilt=-.1,T.arm=-.5,me.beside=me.found=!0,Ve.on=!1,T.medicOn=.32,T.beamTo=.55,await T2(),await A2()):n==="face"?(w.point=q(.43,.5,1.05),rn("kneel"),me.beside=me.found=!0,Ve.on=!1,T.beamTo=.6):n==="outside"||n==="jeep"?(me.beside=me.found=!0,Bi("")):(await bE(),await wE(),await p2()),n==="outside"&&await E2(),n==="match"||(n==="outside"||n==="jeep"?await R2():y.late?await EE():await ME()),me.on&&(me.on=!1,b2())}var b2=()=>{w.point=null,w.near=0,he.along=null,he.pinch=!1,T.offerAt=null,he.hold=null,he.on=!1,he.k=0,Jg(!1),nu(!1),il(),te.fig_it.layers.disable(1),Oe.it.on=!1,w.stay=!1,Ve.on=!1,Ve.k=0,Ei(),T.medicOn=T.medic=0,T.own=!1,Zn(),Tp()},w2=()=>me.found?Pr.clone():q(Nn[0],1.2,Nn[1]),S2=()=>{Ei(),me.on&&(me.on=!1,b2()),eo&&nu(!1)};async function bE(){let n=0;for(;;){me.walk=!0,me.tapped=!1;let e=ce.now;if(n||(n=1,N(.8).then(()=>{me.walk&&!me.tapped&&Bn("Tap ahead to walk to the hut",q(Nn[0],1.2,Nn[1]),{first:0,words:1})})),Je(()=>me.tapped||!me.on,11).then(i=>{!i&&me.walk&&ce.now-e>10.5&&(Bn(me.step>2?"Tap him to go closer":"Tap ahead to walk to the hut",q(Nn[0],1.2,Nn[1]),{first:0,words:0}),vc(...Nn,.6)||nt(Nn[0],1.15,Nn[1],.7))}),await Je(()=>me.tapped||!me.on,24),!me.on)return;me.walk=!1,Ft(),me.step++;let t=Xg[me.step];if(me.step===5&&(b.breath=2.2,nr(.22,1.5)),await mt(t,me.step===5?2.2:1.9),me.step===1&&(await N(.4),v2(1.1),We(18),await N(.7),await Me("Somebody was standing beside the hut.",2.4)),me.step===2&&(W("tap",{at:[4.4,-.2,-2.2],g:.8,rate:.6}),Vt("(Wood, knocking against the side of the drain.)","",2.6,2)),me.step===3&&(Mt(.75,1),await Me("He was standing where we\u2019d seen him the first time. I had to go past him.",3.6)),me.step===4&&(yc(d2(),3.6),$e("night",.1,1),await N(1.2),vc(Oe.it.x,Oe.it.z,.85)?await N(1.4):await Me("He didn\u2019t move.",1.8)),me.step===5)break}me.quiet=!0,Mt(.35,.8),yc(d2(),1.6),nt(Nn[0],1.42,Nn[1],1),W("drip",{at:[Nn[0],1.4,Nn[1]],g:1}),await N(1.4),W("drip",{at:[Nn[0],1.4,Nn[1]],g:1}),W("heart",{via:"head",g:.7}),await N(2.2)}async function wE(){me.beside=!0;let n=[.52,1.52,-3.62];Ve.x=n[0],Ve.z=n[2],ye.chase=!1,ye.pace=1.7,Kn([-1.55,-4.75],[-.35,-4.45],[n[0],n[2]]),ye.aim.set(Oe.it.x,.95,Oe.it.z),ye.face=q(Oe.it.x,1.4,Oe.it.z),b.grab||nt(-.12,1.36,-3.52,1.2),await Je(()=>Sp(ye.x-n[0],ye.z-n[2])<.5,5),W("mud1",{at:[n[0],.1,n[2]],g:1}),await xt("s_back",n,1,{g:1.9}),nr(0,2),gt.bowTo=.12,await yc(xc(n[0]-Oe.it.x,n[2]-Oe.it.z),2.2),await N(.8),await xt("s_where",n,.5,{g:1.9}),await N(1.6),ye.face=null,await yc(xc(Pr.x-Oe.it.x,Pr.z-Oe.it.z)-1.35,1.5),vE(Pr),gt.armTo=1,W("cloth",{at:[Oe.it.x,1.2,Oe.it.z],g:.9}),We([12,60,24]),b.grab||nt(.1,1.05,-2.6,.8),await N(3.4),me.quiet=!1,Bn("Shine the torch where he\u2019s pointing",null,{words:.8,secs:7}),await Je(()=>vc(Pr.x,Pr.z,.96),6),vc(Pr.x,Pr.z,.96)||nt(Pr.x,.75,Pr.z,1),await N(.8),Ft()}async function p2(){me.see=!0,me.tapped=!1,b.breath=1.6,y.late||await tu("y_call",.1),Bn("Tap to go to him",q(Pr.x,.72,Pr.z),{words:1.6}),await Je(()=>me.tapped,9),me.see=!1,Ft(),gt.armTo=0,await N(.9),await mt("within",1.5),Mt(.8,1),$e("zinc",.9,1),$e("water",.4,1),me.found=!0,w.point=q(.42,.44,1.02),Object.assign(Ve,{on:!1}),Ei(),T.medicAt.set(1.6,1.7,-2.4),T.medicAim.set(.42,.3,1),T.medicOn=.35,T.beamTo=.62,await mt("kneel",1.7),await Me(y.late?"Ravi was under the telephone. He was still holding it.":"Ravi. His eyes were closed.",2.6),me.take=!0,me.tapped=!1,Bn("Tap his hand to take it",y2,{words:1.6}),await Je(()=>me.tapped,14),me.take=!1,Ft(),W("cloth",{via:"head",g:.5}),xn(()=>({at:q(.47,.24,.98),up:q(0,1,.3),sx:.2,sy:-.4,sz:-.1}),"grip","m"),We(16),await N(1)}var Mp=async(n,e=.5,t={})=>{let i=await Hn(n,"Ravi",{at:[.44,.62,1],g:2,wet:.2,ref:1.2,face:!0,...t},e);T.voice=i,await N(i.len+e),T.voice=null},qg=null;function SE(n){let e=te.ravi_sit.geometry.attributes.position;if(!bp.cig){bp.cig=[];for(let t=0;t<e.count;t++){let i=e.getX(t),r=e.getY(t),s=e.getZ(t);t>=m2[0]&&t<=m2[1]&&bp.cig.push([t,i,r,s])}}for(let[t,i,r,s]of bp.cig)n?e.setXYZ(t,.27,.56,.38):e.setXYZ(t,i,r,s);e.needsUpdate=!0}var bp={},m2=[7448,7475];function jg(n){SE(n);let e=te.ravi_sit;qg||={p:e.position.clone(),q:e.userData.q.clone(),y:e.userData.y},n?(e.position.set(.236,0,1.3),e.userData.y=-.04,e.userData.turn=1.8):(e.position.copy(qg.p),e.userData.y=qg.y,e.userData.turn=0)}async function M2(){return Wi(1.05,-2.5,{aim:q(.43,.5,1),wet:!0,lit:1.1,pace:1.6}),Object.assign(Ve,{on:!0,x:.72,y:1.4,z:-1.35}),Ve.k=0,ye.chase=!0,w.point=null,w.near=0,mt("asks",1.2),await N(1.3),ye.face=ee.position,[.6,1.6,-1.6]}async function ME(){v2(1.6),await N(.05),jg(!0),Bi("sit"),T.brow=-.4,T.tilt=-.1,T.arm=-.5,T.nod=.25,Zn(),w.point=q(.43,.55,1.08),mt("face",.7),T.medicAt.set(1.7,1.5,-1.2),T.medicAim.set(.42,.55,1),T.medicOn=.32,T.beamTo=.55,await N(1.4),T.nod=0,T.smile=.35,await Mp("r_slow",.7),await tu("y_sorry",.6),T.smile=.5,await Mp("r_later",.8),T.smile=.1;let n=await M2();await xt("s_there",n,.1,{ref:2}),T.glance=-.3;let e=!1;N(7).then(()=>{e||xt("s_there",n,.1,{ref:2})}),await ti([{t:"\u201CHe\u2019s here, Sergeant.\u201D",id:"here"}]),e=!0,T.glance=0,await tu("y_sure",.5),mt("face",1.1),await Me("This time I was sure.",2.4),w.point=q(.43,.55,1.08),await N(.6),Ei(),Ve.on=!1,await T2(),await A2(),await E2(),await R2()}async function T2(){let n=0,e=()=>q(-1,.1,0).transformDirection(ee.matrixWorld),t=(r,s)=>r.addScaledVector(s,-r.dot(s)).normalize();T.offerAt=q(.425,.575,.7),Object.assign(he,{on:!0,k:1,open:0,bare:!1,pinch:!0,pull:[-.9,-.9],show:[!1,!1]}),me.roll=0,he.hold=()=>{let r=Ko(n,!0),s=r.arm;he.at.copy(r.at).addScaledVector(s,-.018),he.arm.copy(s),he.up.copy(t(q(0,1,0).lerp(q(-.25,.55,.8).transformDirection(ee.matrixWorld),me.roll),s)),he.along=e()},w.point=he.at,W("cloth",{at:[.44,.5,.9],g:.5}),T.gaze=he.at;for(let r=1;r<=24;r++)n=pt(r/24),await N(.03);T.nod=.15,await Me("His other hand was shut.",2),mt("palm",1.3);for(let r=1;r<=22;r++)me.roll=pt(r/22),await N(.03);me.open=!0,me.tapped=!1,Bn("Tap his hand to open it",()=>rl()[0],{words:1.6}),await Je(()=>me.tapped,14),me.open=!1,Ft(),he.show=[!0,!1];for(let r=1;r<=26;r++)he.open=pt(r/26),await N(.03);We(14),W("tap",{g:.4,rate:1.8}),await Me("His match. The short one.",2.2),T.gaze=ee.position,g2(!0),await N(2.2);let i=vc(he.head.x,he.head.z,.9);(y.knows||!i)&&await Me("It was as long as mine.",2.8),y.knows||(await tu("y_broke",.5),T.nod=0,mt("face",1.2),w.point=q(.45,.55,1),w.near=.75,T.smile=.3,await Mp("r_carry",1)),T.nod=0,g2(!1);for(let r=25;r>=0;r--)he.open=pt(r/26),me.roll=pt(r/26),await N(.02);he.show=[!1,!1],he.pinch=!1,b.at==="palm"&&mt("face",1.1),T.gaze=null,w.point=q(.45,.5,1)}var g2=n=>{if(!n){T.stick=0,Zn();return}T.stick=1,xn(()=>{let e=he.along.clone(),t=q(0,1,0).transformDirection(ee.matrixWorld),i=ee.position.clone().sub(he.head).normalize();return T.at.copy(he.head).addScaledVector(t,-.022).addScaledVector(i,.014),T.base=T.at.clone().addScaledVector(e,-.046),{at:T.base.clone().addScaledVector(e,-.005),up:q(.5,.5,.8).transformDirection(ee.matrixWorld),sx:.2,sy:-.46,sz:-.02}},"pinch","i")};async function A2(){W("mud0",{at:[1.2,.1,-1],g:1}),W("clack",{at:[1,.2,-.4],g:.8,rate:.7,delay:.5}),T.medicOn=.7;let n=[1.1,1,.1],e=async(h,d=.3)=>{let p=await Hn(h,"Medic",{at:n,g:1.9,wet:.4,ref:1.4},d);await N(p.len+d)};w.near=.75,me.hold=!0,me.held=!1;let t=()=>pe.assist?"Tap to hold Ravi\u2019s hand":"Press and hold Ravi\u2019s hand";Bn(t(),()=>rl()[0],{first:.2,words:.8});let i=0,r=0,s=ce.now,a=!1,o=0,l=0,c=0,u=ce.now,f=()=>xn(()=>({at:he.at.clone().addScaledVector(he.arm,-.05).add(q(0,.035,0)),up:q(0,1,.2),sx:.26,sy:-.42,sz:-.12}),"grip","m");for(;i<8.5&&me.on;){await N(.04);let h=ce.now,d=h-s;s=h,me.held?(a||(a=!0,r=h,f(),Ft(),T.nod=0,T.brow=.3,We(14),o=0),i+=d,i>1.2&&l<1&&(l=1,tu("q_sun",.2).then(async()=>{T.smile=.6,await Mp("r_plates",.3),T.smile=.2})),i>2.4&&l<2&&(l=2,W("drag",{at:[.6,.1,.5],g:1,rate:.9}),Vt("(The stretcher slides under him.)","",2.4,2)),i>6.2&&l<3&&(l=3,W("drag",{at:[.6,.1,.5],g:1,rate:.8}))):(a&&(a=!1,Zn(),We(10),h-r<.7&&!pe.assist&&Bn("Keep holding his hand",()=>rl()[0],{first:0,words:0})),o+=d,T.nod=Zg(.5,o*.22),T.brow=-.6,o>1.6&&h-c>6&&h-u>3&&(c=h,await e("d_hold",.1),s=ce.now,Bn(t(),()=>rl()[0],{first:0,words:0})),h-u>26&&i<1&&(me.held=!0))}Ft(),await e("d_lift",.1),b.jolt=.5,W("grip",{at:[.5,.4,.8],g:.8}),We([20,40,60]),me.hold=!1,await Ht(1,.9),Zn(),he.hold=null,he.on=!1,he.k=0,Ko(0),jg(!1),Bi("")}async function E2(){T.medicOn=0,T.medic=0,T.handset=!1,rn("outside"),Mt(1,.8),$e("zinc",.7,.6),$e("water",.9,.8),$g(...Nn,-2.3),gt.bow=gt.bowTo=1,gt.arm=gt.armTo=0,Object.assign(Ve,{on:!0,x:-2.3,y:1.45,z:-4.15}),Ve.k=1,Wi(-2.3,-4.15,{aim:q(Nn[0],.9,Nn[1]),face:q(Nn[0],1.35,Nn[1]),wet:!0,lit:1.2,pace:1}),Kg({moon:.5}),T.beamTo=.9,await Ht(0,1.2),await Me("They carried Ravi to the Land Rover. The boy was still standing in the rain.",3.4);let n=[-2.5,1.55,-4.2];await xt("s_rahim",n,1.1,{g:2,ref:2.2}),gt.bowTo=0,await N(1.8),await xt("s_together",n,1.2,{g:2,ref:2.2}),await yc(xc(-2.4-Oe.it.x,-4.2-Oe.it.z),1.6);let e=!1;(async()=>{for(let t=0;!e;t++)W("mud"+t%3,{at:[Oe.it.x,.1,Oe.it.z],g:.9}),await N(.62)})();for(let t=0;t<6.5;t+=.03)Oe.it.x-=.03*.52,Oe.it.z-=.03*.2,Oe.it.y=.012*gE(sl(t*5)),t>2?(ye.chase||(ye.chase=!0,ye.face=null,ye.aim.set(-9,.6,-6)),Ve.x-=.03*.62,Ve.z-=.03*.22):ye.face?.set(Oe.it.x,1.4,Oe.it.z),t>4.6&&!me.dark&&(me.dark=!0,Ht(1,1.8)),await N(.03);e=!0,await N(.3)}var bn=null,Qh="float h(float p){return fract(sin(p*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}";function TE(){bn=new cn;let n=(r,s,a,o,l=0,c=0)=>(r.position.set(s,a,o),r.rotation.set(c,l,0),r.layers.set(1),r.frustumCulled=!1,bn.add(r),r);n(new He(Ut(7,2.2),Tn(Qh+`uniform float pass,lx;void main(){float x=T.x*7.+time*5.5,y=T.y*2.2;float t=.75+.55*n(x*.9)+.25*n(x*2.7)+.10*n(x*7.);vec3 c=mix(vec3(.0016,.0026,.0030),vec3(.0058,.0085,.0125),smoothstep(t,t+.10,y));
    // Each bead has its own starting height, speed and short, fading tail.
    for(int i=0;i<2;i++){
      vec2 uv=T*vec2(153.,18.)*(1.+.62*float(i));
      uv.x+=.14*sin(uv.y*1.2)+uv.y*.18;
      float col=floor(uv.x);
      uv.y+=h(col+9.)*13.+time*(.14+1.35*pow(h(col+2.),4.));
      float id=col+floor(uv.y)*173.;
      vec2 d=fract(uv)-vec2(.21+.58*h(id),.12+.55*h(id+18.));
      float size=.045+.135*h(id+2.);
      float bead=length(d*vec2(1.,2.5))/size;
      float tail=exp(-abs(d.x)*27.-abs(d.y)*6.)*step(0.,d.y);
      float rim=smoothstep(.38,.85,bead)*(1.-smoothstep(.85,1.22,bead));
      c+=vec3(.014,.020,.027)*(.4+2.1*pass)*(.26*tail+rim*(.23+.7*step(d.y,0.)))*step(.51,h(id+5.));
    }
    c+=vec3(1.,.72,.40)*pass*exp(-pow((T.x-lx)*3.2,2.)*3.)*(.006+.06*exp(-pow((T.y-.80)*4.,2.)));c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}`,{pass:{value:0},lx:{value:.5}})),0,1.55,-2.1);let e=Tn(Qh+"uniform float pass;void main(){float f=.5+.5*n(P.x*9.+P.y*3.)+.2*n(P.y*21.);vec3 c=vec3(.020,.026,.016)*f*(.5+2.6*pass*max(0.,1.-abs(P.z+1.1)));o=vec4(grade(c*.42),1.);}",{pass:{value:0}});n(new He(Ut(7,.75),e),0,.52,-1.98),n(new He(Ut(7,1.2),e),0,2.62,-1.96);for(let r of[-1.18,1.18])n(new He(Ut(.09,2.2),e),r,1.5,-1.95);let t=Tn(Qh+`
    uniform float pass;
    void main(){
      vec3 normal=normalize(N);
      float rim=pow(1.-abs(dot(normal,normalize(eye-P))),3.);
      float shine=pow(max(0.,dot(normal,normalize(vec3(-.3,.78,.5)))),14.);
      float grain=.78+.22*n(dot(P,vec3(335.,244.,93.)));
      vec3 c=vec3(.008,.011,.010)*grain+vec3(.030,.041,.055)*(.36*rim+shine);
      o=vec4(grade(c*(.38+2.7*pass)),1.);
    }`,{pass:e.uniforms.pass});function i(r,s,a,o,l,c=!0){let u=n(new He(new Gc(l,l,o,12),t),r,s,a);c&&(u.rotation.z=Math.PI/2)}for(let r of[-1.18,1.18])i(r,1.5,-1.88,2.15,.041,!1);for(let r of[.9,2.02])i(0,r,-1.91,2.4,.024);for(let r of[-1,1]){i(.05,.66+r*.072,-1.38-r*.218,3.2,.014),i(0,.6+r*.14,-.86-r*.277,3.4,.023);for(let s of[-.52,.52])i(s,.6+r*.14,-.86-r*.277,.075,.027)}bn.cloth=e,bn.view=bn.children[0].material,n(new He(Ut(3.2,.46),Tn(Qh+"uniform float pass,wetk;void main(){vec2 q=(T-vec2(.5,.45))*vec2(5.2,1.7);float d=length(q)+.25*n(T.x*30.)+.12*n(T.y*40.+T.x*9.);float w=smoothstep(.95,.7,d)*wetk;float seam=abs(fract(T.x*12.+.5)-.5);float pad=smoothstep(.01,.06,seam)*smoothstep(.0,.19,seam);vec3 c=vec3(.030,.034,.024)*(.47+.53*pad)*(.9+.13*n(T.x*289.+T.y*12.))*(.5+3.*pass);c=mix(c,vec3(.006),w*.8);float g=exp(-pow((T.x-.5)*7.,2.))*exp(-pow((T.y-.62)*4.5,2.))*(.45+.55*n(T.x*34.+3.*n(T.y*12.)));c+=w*g*mix(vec3(.10,.15,.22)*.30,vec3(1.,.80,.5)*.55,pass);o=vec4(grade(c*.42),1.);}",{pass:{value:0},wetk:{value:0}})),.05,.66,-1.38,0,-1.25),bn.seat=bn.children[bn.children.length-1].material,n(new He(Ut(3.4,.62),Tn(Qh+`
    uniform float pass;
    void main(){
      float edge=min(T.y,1.-T.y);
      float seam=1.-smoothstep(.002,.005,abs(edge-.062));
      float thread=step(.37,fract(T.x*285.));
      float fold=n(48.*T.x+2.*sin(6.*T.y)+n(15.*T.y));
      float weave=.84+.16*h(floor(T.x*1100.)+153.*floor(T.y*240.));
      float sag=smoothstep(0.,.30,edge);
      float strap=abs(abs(T.x-.5)-.048);
      vec3 canvas=vec3(.034,.04,.026)*(.42+.58*sag)*(.5+.55*fold)*weave;
      canvas*=1.+seam*(thread-.44);
      vec3 webbing=vec3(.011,.014,.009)*(.75+.3*thread+.4*smoothstep(.006,.008,strap));
      canvas=mix(webbing,canvas,smoothstep(.008,.009,strap));
      o=vec4(grade(canvas*(.23+1.08*pass)),1.);
    }`,{pass:{value:0}})),0,.6,-.86,0,-1.1),bn.bed=bn.children[bn.children.length-1].material,bn.position.set(60,0,0),Ze.add(bn)}async function AE(n){for(let e=0;e<n;e++)W("jeep",{via:"head",g:.8}),await N(3.7)}async function R2(){bn||TE(),bn.visible=!0,Mt(.5,.6),$e("zinc",.4,.6),$e("water",0,.6),Jg(!1),T.beam=0,T.expo=2.6,Kg({moon:.2,spill:0,amb:.7}),Ve.on=!1,Ve.k=0,Ei(),rn("jeep"),gt.bow=gt.bowTo=.15,$g(60.05,-1.42,.9,{y:-.4,gain:.4,lit:.5});let n=!0,e=!1,t=0;(async()=>{for(;n;)W("jeep",{via:"head",g:.85}),await N(3.6)})(),(async()=>{for(;n;)b.shake=Yg(b.shake,.05+wp()*.07),await N(.35+wp()*.5)})();let i=s=>{for(let a of[bn.view,bn.cloth,bn.seat,bn.bed])a.uniforms.pass.value=s},r=async(s=1)=>{for(let a=0;a<=1;a+=.022)t=s*sl(a*x2)**2,i(t),bn.view.uniforms.lx.value=-.1+1.2*a,T.beamAt.set(58.7+2.7*a,1.75,-.55),T.beamAim.set(60.05,1.12,-1.42),T.beam=T.beamTo=t*.8,await N(.03);i(0),T.beam=T.beamTo=0};bn.seat.uniforms.wetk.value=0,await Ht(0,1.2),Me("On the way back, nobody said anything.",3),await r(),await N(1.2),yc(1.6,3),await r(),await N(.6),await Me("The medical centre was past our bunk.",2.8),Oe.it.on=!1,bn.seat.uniforms.wetk.value=1,W("drip",{at:[60,.6,-1.3],g:1}),await r(1.1),W("drip",{at:[60,.6,-1.3],g:1}),await Me("When I looked at him again, his seat was empty. And wet.",3.6),await Ht(1,1.4),n=!1,bn.visible=!1,await N(.4)}async function EE(){await Me("It was cold.",2.2),$e("night",.1,1);let n=await M2();await xt("s_there",n,.4,{ref:2}),await ti([{t:"\u201CHe\u2019s here, Sergeant.\u201D",id:"here"}]),await N(1.4),await Me("I couldn\u2019t say it.",2.8),mt("kneel",1.2),ye.face=null,ye.bow=.5,N(1.4).then(()=>{Ei(),Ve.on=!1}),await Me("The medic held his wrist for a long time. Then he took off his cap.",4),Zn();let e=Lg(!0),t=e?e.at.clone():q(.117,.112,1.107),i=e?e.arm.clone():q(.62,.42,.62).normalize(),r=q(0,1,0);r.addScaledVector(i,-r.dot(i)).normalize(),e&&Object.assign(vt.other,{p:[t.x-.1,.74,t.z-.46],at:[t.x-.055,t.y-.02,t.z-.05]});let s=x2*.94;if(e){let l=q(...vt.other.p).sub(t),c=l.addScaledVector(i,-l.dot(i)).normalize().negate();s=xc(q(0,0,0).crossVectors(r,c).dot(i),r.dot(c))}let a=l=>{he.arm.copy(i),he.at.copy(t).addScaledVector(i,-.018),he.up.copy(r).applyAxisAngle(i,l)},o=te.ravi_slump.geometry;o.setDrawRange(0,o.parts[1]),Object.assign(he,{on:!0,k:1,open:0,bare:!1,hold:null,pull:[-.9,-.9],show:[!1,!1]}),a(0),T.beamTo=.5,mt("other",1.6),await Me("His other hand was shut.",2.6);for(let l=1;l<=26;l++)a(s*pt(l/26)),await N(.03);he.show=[!0,!1],me.open=!0,me.tapped=!1,Bn("Tap his hand to open it",()=>rl()[0],{words:1.6}),await Je(()=>me.tapped,14),me.open=!1,Ft();for(let l=1;l<=34;l++)he.open=pt(l/34),await N(.03);We(14),await N(.8),await Me("His match. It was as long as mine.",3.2),await Me("He never broke one. He wanted me to go first.",4),await Ht(1,1.8),he.on=!1,he.k=0,Lg(!1),o.setDrawRange(0,o.parts[0])}var{random:ru,max:_c,min:iu,abs:RE,PI:Ep,sin:al,cos:CE,atan2:Qg,hypot:IE}=Math,C2=q(0,1,0),to=[.2,1,.15],Ge={};async function $n(n,e=.45,t={}){let i=await Hn(n,"Ravi",{at:Ge.voice||to,g:2.1,wet:.15,ref:1.2,face:!!T.pose,...t},e);T.voice=i,await N(i.len+e),T.voice=null}var qi=async(n,e=.35)=>{let t=await Hn(n,"You",{via:"head",g:1},e);await N(t.len+e)},t1=(n,e=!0)=>{w.flash=n,N(.1).then(()=>{w.flash=n*.75}),N(.22).then(()=>{w.flash=_c(w.flash,n*.9)}),e&&W("thunder"+(ru()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},P2=n=>{Object.assign(w.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},e1=()=>$o(-.068+.03*Ge.k,-.132+.007*Ge.k,-.43);function PE(){let n=()=>(Ge.lit?q(-.42,.9,-.05):q(-.92,.34,-.12)).normalize().transformDirection(ee.matrixWorld);T.stick=1,xn(()=>{let e=T.at.clone().addScaledVector(n(),-.046);return T.base=e,{at:e,up:Ge.lit?q(.75,.55,.35).transformDirection(ee.matrixWorld):q(-.3,1,.2),sx:Ge.lit?.44:.3,sy:Ge.lit?-.56:-.46,sz:Ge.lit?-.12:-.02}},"pinch","i")}var LE=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!Ge.strike||(i=_c(i,Math.hypot(s-n.x0,a-n.y0)/e),Ge.k=.8-1.65*It(i),!r&&i>.18&&(r=!0,W("strike",{at:[.95,.95,.45],g:1,rate:.95+ru()*.1}),We(10)),i>=1&&(t=!0,Ge.struck=!0))},up(s){if(!(t||!Ge.strike)){if(Ge.k=.8,pe.assist&&!s?.cancelled){t=!0,r||W("strike",{at:[.95,.95,.45],g:1}),Ge.struck=!0;return}s?.cancelled||!r||(Ge.tries++,T.flame=.95,We(12),hi("Swipe farther across the box",1/0))}}}};Ga([{id:"strike",when:()=>T.on&&Ge.strike,hit:()=>.001,grab:LE},{id:"draw",when:()=>T.on&&Ge.draw,hit:()=>.001,grab:n=>{let e=s=>{let a=Es(s),o=No(a);return Math.hypot(o.x-n.x0,o.y-n.y0)},t=[e(0),e(1)],i=t[0]<t[1]?0:1;if(Ge.pick>=0||t[i]>86)return Ge.pick<0&&hi("Touch either red match head",1/0),{move(){},up(){}};Ge.pick=i,DE(i),We(8),Ft();let r=s=>{Ge.pulled=_c(Ge.pulled,s),he.pull[i]=Ge.pulled};return Ge.pulled=0,he.pull[1-i]=0,{move(s,a){Ge.draw&&r(It(IE(s-n.x0,a-n.y0)/iu(96,innerHeight*.13),0,.98))},async up(s){if(Ge.draw){if(s.cancelled){he.pull[i]=Ge.pulled=0,Ge.pick=-1,Zn(),hi("Touch either red match head",1/0);return}for(;Ge.draw&&Ge.pulled<1;)r(iu(1,Ge.pulled+.08)),await N(.03)}}}}}]);async function Rp(){for(let o in Ge)delete Ge[o];Object.assign(Ge,{k:.8,tries:0}),y.phase="hut";let n=hc(),e=!1;if(await Si("2145","Pulau Tekong, 1996. A night march. Ten minutes\u2019 rest.",3.6),n.then(o=>{e=o?"yes":"no"}),await Je(()=>e,14),e!=="yes")return;Yh(),Ya(!0),Object.assign(T,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),Bi("lean"),P2({moon:.3,spill:.22}),Object.assign(w.L,w.T),rn("hut"),$e("fan",0,.1),$e("zinc",1,1.2),$e("water",.35,1.2),$e("rain",.7,1),$e("rainOut",0,.1),$e("night",.8,1),b.onStep=()=>T.on&&W("mud"+(Ge.step=((Ge.step||0)+1)%3),{at:[b.p.x,.05,b.p.z],g:.9}),await Ht(0,1.8),await Me("My buddy Ravi and I told Sergeant we had to pee.",3.2),await Me("Goh watched the rifles and the machine gun. We took the short cut to the hut, to smoke.",4.6),await $n("h_light",.3),T.box=!0;for(let o=0;o<=12;o++)T.boxK=o/12,await N(.03);T.at.copy(e1()),Ge.lit=!1,PE(),Ge.strike=!0;let t=ce.now,i=!1;for(;!Ge.struck;)T.at.copy(e1()),!i&&ce.now-t>.6&&!Ge.tries&&(i=!0,Bn("Swipe across the box",()=>T.at,{first:0,words:1})),await Je(()=>Ge.struck,.001);Ge.strike=!1,Ft(),W("flare",{at:[.9,1,.45],g:1.1}),We([10,20,30]),T.flame=1.6,T.flameTo=1,Ge.lit=!0,T.expo=2;let r=e1(),s=q(.375,.925,.285);await N(.45);for(let o=1;o<=40;o++)T.at.lerpVectors(r,s,pt(o/40)).y+=.05*al(o/40*Ep),o===8&&(T.box=!1),await N(.028);await N(.35),T.emberTo=1,W("puff",{at:to,g:.5,rate:1.5}),await N(1.1),T.emberTo=.5;let a=q(.6,1,.33);for(let o=1;o<=24;o++)T.at.lerpVectors(s,a,pt(o/24)),await N(.03);W("puff",{at:to,g:.8}),await Me("One match, two cigarettes. Two matches left in the box.",3.2),T.flameTo=.55,await N(.5),T.flame=0,T.flameTo=0,W("fizz",{at:[.6,1,.3],g:.8}),T.stick=0,Zn(),await N(.35),Bi(""),await N(.6),Bi("sit"),T.expo=2.5,W("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])w.tubeF=o,w.L.tube=w.T.tube=1,await N(.07);W("tap",{at:[-.3,.6,.5],g:.9}),await N(.4),w.tubeF=1,await N(.7),N2(),T.smile=.35,T.tilt=.035,T.arm=-.22,T.brow=.3,T.glance=.38,b.grab||nt(...te.hutphone.position.toArray(),1.3),Vt("(An old telephone on the wall. BUNK 44.)","",3,2),await N(1.4),await qi("y_phone",.25),T.smile=.7,T.arm=-.5,await $n("h_phone",.5),T.glance=0,UE(),T.smile=0,T.brow=.5,T.tilt=-.07,T.rub=1,await Me("Ravi was rubbing his right shoulder again.",2.8),await Me("It was his turn to carry the machine gun. But if the medic saw that shoulder, he couldn\u2019t go home for the weekend.",5.6),T.rub=0,await Me("So I carried it the whole day.",2.6),await qi("y_gun",.25),T.smile=.8,T.brow=-.2,T.tilt=.05,await $n("h_stupid",.7),T.smile=.35,T.brow=.5,T.nod=.1,await $n("h_thanks",.8),T.nod=0,T.emberTo=1,W("puff",{at:to,g:.5}),await N(1),T.emberTo=.45,T.smile=.85,T.arm=-.5,await $n("h_sunday",.8),T.smile=.3,T.brow=.4,T.arm=-.3,await $n("h_door",.3),await qi("y_dont",.3),T.tilt=.05,await $n("h_last",.4),await qi("y_then",.3),T.smile=0,T.brow=.2,T.glance=.3,await $n("h_found",.6),T.glance=0,await qi("y_look",.3),T.brow=.6,await $n("h_look",.5),await qi("y_then",.3),T.arm=-.6,T.tilt=-.06,$e("zinc",.55,1),$e("night",.3,1),await $n("h_face",.8),await qi("y_who",.3),T.smile=1,T.brow=.8,await $n("h_batch",.5),await qi("y_third",.4),T.smile=.1,T.brow=.1,T.glance=-.42,await $n("h_third",.7),T.glance=0,await qi("y_shut",.5),await L2(),await k2(),await D2(),await U2()}async function L2(){Ge.listening=!0,T.smile=.2,T.glance=-.42,$e("zinc",.3,.5),$e("rain",.25,.5),await mt("field",1),await N(.6),T.near=T.extra=!0,t1(1),We(22),await N(.95),pe.sway||await Je(()=>Ue.flash.value<.09,3),T.extra=!1,await N(.5),await qi("y_people",.2),T.glance=-.3,await $n("h_where",.5),t1(.8),await N(1.3),T.near=!1,mt("talk",.9),T.glance=0,$e("zinc",1,.8),$e("rain",.7,.8),Ge.listening=!1,await N(.8)}async function k2(){T.smile=0,T.brow=.4,await qi("y_plank",.3),T.glance=.6,await $n("h_twenty",.4),T.glance=0,await Me("The short cut was one plank over a deep drain. The rain was filling it up.",4),await qi("y_first",.2),T.brow=-.3,await $n("h_first",.15),await qi("y_you",.15),T.brow=.6,T.smile=.4,await $n("h_draw",.4),T.glance=-.8,T.arm=-.7,w.tubeF=.25,W("cloth",{at:to,g:.6}),W("tap",{at:to,g:.6,rate:1.9,delay:.7}),await Me("He turned away to break it.",2.4),w.tubeF=.7,T.glance=0}async function D2(){let n=q(.62,.84,.16),e=0;T.glance=0,T.brow=.2,w.tubeF=.42,b.drawn=!1,mt("draw",1.5),Object.assign(he,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),he.hold=()=>{let s=Ko(e,!0);he.at.copy(s.at).addScaledVector(s.arm,-.018),he.arm.copy(s.arm),he.up.copy(s.arm).cross(C2).normalize().lerp(C2,1-e)},W("cloth",{at:to,g:.5});for(let s=1;s<=24;s++)e=pt(s/24),await N(.03);kE(),await N(1.9),Ge.draw=!0,Ge.pick=-1,Ge.pulled=0,N(.6).then(()=>{Ge.draw&&Ge.pick<0&&Bn("Pull out one match",()=>Es(0).lerp(Es(1),.5),{first:0,words:1.2})}),await Je(()=>Ge.pulled>=1),Ge.draw=!1,Ft(),T.gaze=he.at,b.drawn=!0;let t=Ge.pick,i=Es(t);he.show[t]=!1,We(16),W("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=$o(.015,-.024,-.38);T.at.copy(i),T.base=null,NE();for(let s=1;s<=20;s++)T.at.lerpVectors(i,r,pt(s/20)),await N(.03);he.pull[1-t]=-.9,await N(.5),W("cloth",{at:to,g:.4});for(let s=23;s>=0;s--)e=pt(s/24),await N(.03);T.gaze=null,await Me("Long. So I went first.",2.2),await $n("h_lucky",.3),T.gaze=q(.52,.3,.3),N(1).then(()=>{T.gaze=null}),await Me("He put the other one in his pocket, quickly. He didn\u2019t show me.",3.4);for(let s=1;s<=14;s++)T.at.lerpVectors(r,$o(.12,-.42,-.3),pt(s/14)),await N(.03);T.stick=0,Zn(),W("cloth",{via:"head",g:.3}),he.show=[!1,!1],he.on=!1,he.k=0,he.hold=null,Ko(0),await mt("hut",1.2)}async function kE(){let n=()=>ee.position.clone(),e=q(3.6,1.3,-3.4),t=ce.now,i=()=>!he.on||b.drawn||Ge.pick>=0;T.gaze=he.at,await Je(i,1.5);for(let r=0;!i()&&(T.gaze=n(),await Je(i,r?1.6+ru()*1.8:1.3),!i());r++)T.gaze=r%2?he.at:e,T.glance=r%2?0:.1,await Je(i,r%2?.7:.55),T.glance=0;b.drawn||(T.gaze=he.at)}var DE=n=>xn(()=>({at:Es(n).add(q(0,.001,0)),up:q(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),NE=()=>{T.stick=1,xn(()=>{let n=q(-.3,.95,.05).normalize().transformDirection(ee.matrixWorld);return T.base=T.at.clone().addScaledVector(n,-.046),{at:T.base,up:q(1,.25,.35).transformDirection(ee.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},UE=()=>{b.grab||nt(.19,.99,.2,1.25)};async function N2(){for(;T.on&&T.pose==="sit"&&w.T.tube&&(await N(5+ru()*6),!!w.T.tube);)Ge.listening||(w.tubeF=.25,await N(.07),w.tubeF=1,await N(.09),w.tubeF=.5,await N(.05),w.tubeF=1)}async function FE(){for(let n=0;n<3.2&&T.on;n+=.03)J0(n<.3?n/.3:n<1.5?1:1-pt((n-1.5)/1.7)),await N(.03);J0(0)}async function U2(){W("whistle",{at:[11,1.5,-6],g:1.3,ref:4}),Vt("(A whistle, from the track.)","",2,2),T.smile=0,T.brow=-.6,T.glance=.65,await N(1.1),b.grab||nt(4,1.1,-5,1.6),await xt("s_run",[11,1.5,-6],.2,{g:3,ref:4,wet:.5}),w.T.tube=0,w.tubeF=0,W("torch",{at:[-.3,.6,.5],g:.9}),T.emberTo=T.ember=0,T.torch=!1,Bi(""),Ge.phase="cross",b.breath=2.4,T.expo=3,await mt("hutout",1.1),$e("zinc",.35,.6),$e("rain",1.6,.4),$e("water",1.1,.4),T.beamAt.set(3.6,1.35,-2.1),T.beamAim.set(4.3,.05,-2.3),T.beamTo=1.4,await Me("Ravi was right behind me.",2),await mt("plank",1.4),W("drag",{at:[4.2,0,-2.3],g:.6,rate:1.5}),await mt("across",1.5),t1(1.2,!1),W("thunder0",{at:[9,5,-9],g:1.3,ref:5});for(let e of[3.2,2.4,2.9,1.7])w.flash=e,await N(.09);W("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),Vt("(Behind you, wood snaps.)","",2.4,2),b.shake=.5,We([30,40,60]),T.beamTo=0,nu(!0),await N(1.1),Ge.voice=[4.1,-.7,-1.9],await $n("h_lee1",.6,{g:2.4,ref:1.8}),Bn("Drag to look back",null,{words:.3,secs:7});let n=()=>Math.cos(b.yaw+b.ox-Math.atan2(b.p.x-4.1,b.p.z+1.9))>.45;await Je(n,2.8),!n()&&(b.grab||RE(b.ox)>.5)&&await Je(n,3.6),n()&&(Ft(),FE(),await Me("I couldn\u2019t see anything. Only white.",2.2)),await $n("h_lee2",.7,{g:2.7,ref:1.8,wet:.5}),Ft(),mt("flee",9),await Me("I heard him. Both times.",2.6),await Me("I told myself it was only thunder. I told myself he was shouting at me to run.",4.4),await Me("I was scared. So I ran.",2.4),nr(.2,.6),await BE()}function OE(){let n=new cn,e=[26,26,27],t=(i,r,s,a,o,l=0,c=e,u=8)=>{let f=Jn([[0,-r/2,0],[0,r/2,0]],i,c,u);f.position.set(s,a,o),f.rotation.x=l,n.add(f)};return t(.008,.24,0,.47,0),t(.024,.3,0,.22,0,0,[32,32,33],10),t(.026,.2,0,-.03,0,0,e,4),t(.008,.15,0,0,.055),t(.007,.05,0,.07,.035,Ep/2),t(.007,.05,0,-.07,.035,Ep/2),t(.017,.15,0,0,-.085,1.25,e,4),t(.015,.1,0,-.1,-.055,1,e,4),t(.024,.27,0,-.27,-.012,.06,[32,32,33],4),n.traverse(i=>{i.layers.set(1),i.frustumCulled=!1,i.material&&Er(i.material)}),Ze.add(n),n}var Ap,I2=0;function n1(n){let e=++I2;if(!n){Ap?.forEach(a=>{a.p.root.visible=!1,a.gun.visible=!1});return}if(!Ct.men.length)return;Ap||=Ct.men.map(a=>({p:a,gun:OE()}));let t=q(Ve.x-b.p.x,0,Ve.z-b.p.z).normalize(),i=q(-t.z,0,t.x),r=b.p.clone(),s=ce.now;Ap.forEach((a,o)=>Object.assign(a,{d:[1.95,2.45,3.1,3.7][o],s:[-.68,.8,-.82,.98][o],off:[6.4,5.4,4.2,3.4][o],yaw:Qg(t.x,t.z)+[1.9,-1.7,.5,-.6][o],n:ru()*6})),(async()=>{let a=ce.now;for(;e===I2;){let o=ce.now-s,l=ce.now-a;a=ce.now,Ap.forEach((c,u)=>{let f=_c(0,o-c.off),h=iu(1,f*1.6),d=r.clone().addScaledVector(t,c.d+f*2.1).addScaledVector(i,c.s+f*(c.s<0?-.35:.35)),p=c.p,v=h?0:_c(0,al(iu(1,_c(0,(o-.3-u*.5)/1.1))*Ep));p.hut||p.place(!0),p.root.visible=c.gun.visible=f<2.6,!(f>=2.6)&&(h&&(c.yaw+=Math.atan2(al(Qg(t.x,t.z)-c.yaw),CE(Qg(t.x,t.z)-c.yaw))*iu(1,l*6)),p.root.position.set(d.x,0,d.z),p.root.rotation.set(0,c.yaw,0),c.phase=(c.phase||c.n)+l*9*h,p.pose(m=>{Xa({bow:.1+.35*v,lean:.1*h+.008*al(o*2+c.n),sway:.4*al(o*.7+c.n),turn:h?0:.3*al(o*.5+c.n),go:h,phase:c.phase})(m);let g=1.1-.3*v+.015*al((c.phase||0)*2)*h;m.arm("R",q(-.13,g,.25),q(-.7,-1,-.2)),m.palm("R",q(.7,.3,.55),q(.4,-.2,.8)),m.fingers("R",.9,1,.9,.4),m.arm("L",q(.15,g+.17,.27),q(.8,-1,-.1)),m.palm("L",q(-.6,.5,.5),q(-.5,-.3,.8)),m.fingers("L",.9,1,.9,.4),c.y=g}),p.root.updateMatrixWorld(),c.gun.position.set(.01,c.y+.09,.315).applyMatrix4(p.root.matrixWorld),c.gun.quaternion.copy(p.root.quaternion).multiply(zE),p.look.set(.12,0,0),p.each(m=>{m.grin.value=0,m.gain.value=.36,m.probe.value.set(.9,.1,.3),m.soaked.value=.9}))}),await N(.016)}})()}var zE=new Nt().setFromEuler(new gr(0,0,-1.02));async function BE(){for(let r=0;r<7;r++)W("mud"+r%3,{via:"head",g:.7,delay:r*.27});await Ht(1,.5),await N(1.5),Ge.voice=null,rn("track"),Ve.on=!0,Object.assign(Ve,{x:b.p.x+4.4,y:1.62,z:b.p.z-.9}),Ve.k=1,Wi(b.p.x+3,b.p.z-.62,{aim:q(b.p.x+2,.9,b.p.z+.5),wet:!0,lit:1.25,pace:1.4}),w.beam=null,T.beamAt.set(b.p.x-1.5,1.75,b.p.z+.5),T.beamAim.set(b.p.x+2.4,1.35,b.p.z-.52),T.beamTo=.6,n1(!0);for(let r=0;r<4;r++)W("clack",{at:[b.p.x+1.4,.4,b.p.z+.5-r*.4],g:.5,delay:.3+r*.5,rate:.8});await Ht(0,.6),Vt("(The track. Everybody is grabbing his rifle.)","",2.4,2),await N(1.2);let n=[b.p.x+2.2,1.6,b.p.z-.5];ye.aim.set(b.p.x+2.4,1,b.p.z-1.2),await xt("s_count",n,.15,{ref:3}),ye.aim.set(b.p.x+1,.15,b.p.z-.1),ye.face=b.p.clone(),Kn([b.p.x+1.75,b.p.z-.38]),We(12),b.grab||nt(b.p.x+1.75,1.5,b.p.z-.38,1.2),await xt("s_here",n,.1,{ref:3}),nr(0,1),await Me("He was right behind me. He had to be.",2.2);let e=!1;(async()=>{for(;!e;)await Je(()=>e,6),e||await xt("s_here",n,.1,{ref:3})})(),await ti([{t:"\u201CHe\u2019s here, Sergeant!\u201D",id:"here"}]),e=!0,y.lied=!0,We(20),await qi("y_here",.25),Mt(.35,.3),Object.assign(Oe.ravi,{on:!0,x:b.p.x-.98,z:b.p.z-.16,yaw:1.4,y:0,lit:1.4,warm:0,gain:.62,rx:0,rz:0}),te.fig_ravi.layers.enable(1),w.stay=!0,w.beam=null,W("mud1",{at:[b.p.x-.9,.1,b.p.z-.1],g:1}),Bn("Turn around",null,{words:.5});let i=()=>{let r=b.yaw+b.ox,s=Math.atan2(-(Oe.ravi.x-b.p.x),-(Oe.ravi.z-b.p.z));return Math.cos(r-s)>.86};await Je(i,5)||nt(Oe.ravi.x,1.45,Oe.ravi.z,1.5),await Je(i,4),Ft(),We([14,60,14]),Oe.ravi.yaw=Math.atan2(b.p.x-Oe.ravi.x,b.p.z-Oe.ravi.z),T.beamAt.set(b.p.x+.9,1.75,b.p.z-.5),T.beamAim.set(Oe.ravi.x,1.42,Oe.ravi.z),T.beamTo=1.1,await N(.9),Vt("(Ravi. Soaking wet. He reaches past you and takes the last rifle.)","",3.2,0),W("cloth",{at:[Oe.ravi.x,1,Oe.ravi.z],g:.8}),W("clack",{at:[b.p.x+.3,.6,b.p.z],g:.8,rate:.8,delay:1}),await N(2.9),await xt("s_eight",n,.2,{ref:3}),Mt(1,1),await Ht(1,.8),n1(!1),Ei(),te.fig_ravi.layers.disable(1),Oe.ravi.on=!1,w.stay=!1,Ve.on=!1,Ve.k=0;for(let r=0;r<8;r++)W("mud"+r%3,{via:"head",g:.6-r*.05,delay:r*.26});Tp(),await N(.5),await Me("He\u2019d made it across. I never asked him how.",2.8)}var F2=()=>{n1(!1),Ei(),T.on&&Tp()},O2=()=>Ge.strike?T.at.clone():Ge.draw?Es(0).lerp(Es(1),.5):null;function Tp(){he.hold=null,he.on=!1,he.k=0,Ya(!1),b.onStep=null,b.breath=1,Mr(null),Zn(),T.stick=0,T.box=!1,T.near=T.extra=!1,T.beam=T.beamTo=0,w.tubeF=1,Bi(""),$e("zinc",0,.4),$e("rain",1,.6),$e("rainOut",1,.4),$e("night",1,.6),$e("fan",1,.6),Object.assign(w.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(w.L,w.T)}async function z2(n){for(let t in Ge)delete Ge[t];Object.assign(Ge,{k:.8,tries:0}),y.phase="hut",await hc(),Yh(),Ya(!0),Object.assign(T,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:.4,emberTo:.4,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.5}),Bi("sit"),P2({tube:1}),Object.assign(w.L,w.T),rn("hut"),$e("fan",0,.1),Ue.shut.value=0,N2();let e=[L2,k2,D2,U2];for(let t of e.slice(n))await t()}var ga=n=>document.querySelector(n),Cp=()=>{},B2=n=>{Cp=n},VE={wrong:["The wrong Ravi","On Monday they opened the range and found Ravi. His mum said cannot be, he was just here for dinner.","You believed the one beside you, and pulled the wire out."],nobody:["Nobody went looking","He shouted for me two times at the drain. He called me two times on the phone. I heard him every time.","You put the phone down both times."],present:["All present","On Monday they opened the range and found him. That phone has only one wire. It can\u2019t get a wrong number.","You let him answer the phone, both times."],both:["Both of us","He went back for his buddy after nine years. I went back for mine after nearly three hours. Both of us were late.","You only got Sergeant the second time Ravi called."],seven:["Seven at roll call","Ravi was in hospital for a month. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.","You got Sergeant the first time Ravi called."]},HE={match:" By then you knew which one was Ravi, because of the match.",asked:" You weren\u2019t sure which one was Ravi. You shouted anyway.",none:" You never asked them anything first."};function GE(n){let e=s=>pe.ways.includes(s),t=s=>pe.found.includes(s),i=y.asked?.size||y.caught;return{wrong:i?null:["I never asked either of them anything.","retry"],nobody:i?null:["I never asked either of them anything.","retry"],present:["I was awake both times. I could have climbed down.","retry"],both:[y.first==="let"?"I was awake the first time it rang. I could have climbed down.":"I only believed him the second time he called.","retry"]}[n]||[[!e("match"),"I still had my match. I never thought to ask about his.","retry"],[!e("tin"),"I never looked inside Ravi\u2019s locker.","bunkAgain"],[!e("third"),"There was one door I never tried.","bunkAgain"],[!t("present"),"He offered to answer the phone for me. I wonder what he would have said.","retry"],[!t("wrong")&&!t("nobody"),"I keep thinking about it. What if I\u2019d believed the one next to me?","retry"],[!t("both"),"If he had to call me twice, would we still have made it?","retry"]].filter(s=>s[0]).map(s=>s.slice(1))[0]||["","retry"]}function bc(n){if(y.ended)return;y.ended=!0;let[e,t,i]=VE[n];pe.nights++,wo.includes(n)&&!pe.found.includes(n)&&pe.found.push(n),pe.resume={at:"phone",tin:!!y.tin},Yn(),Ho(!1);let r=ga("#outcome");r.querySelector("h1").textContent=e,r.querySelector("p").textContent=t,r.querySelector("aside").textContent=(n==="nobody"&&y.first==="let"?"You let him answer the first time, and put the phone down the second.":i)+(n==="seven"&&HE[y.how]||"");let s=Object.keys(Hl).filter(l=>y.noticed?.has(l)),[a,o]=GE(n);ga("#clues").hidden=!s.length,ga("#clues ul").innerHTML=s.map(l=>`<li>${Hl[l]}</li>`).join(""),ga("#wonder").textContent=a;for(let l of r.querySelectorAll("button"))l.classList.toggle("next",l.id===o);Ia("end",{how:n,route:y.how,late:!!y.late,saw:s,ways:[...pe.ways]}),ga("#archive").textContent=wo.includes(n)?"ENDING "+pe.found.length+" OF "+wo.length+" FOUND":"BUNK 44",r.hidden=!1,r.scrollTop=0,r.querySelector("#"+o).focus({preventScroll:!0})}var i1=n=>()=>{ga("#outcome").hidden=!0,n()};ga("#retry").onclick=i1(()=>{pe.resume={at:"phone",tin:!0},Yn(),Cp(),r1()});ga("#bunkAgain").onclick=i1(()=>{pe.resume={at:"bunk"},Yn(),Cp(),r1()});ga("#full").onclick=i1(()=>{pe.resume=null,Yn(),Cp(),r1()});var r1=()=>zn.begin?.();var{random:kr,abs:Ip,max:lu,min:WE,PI:s1,atan2:au,hypot:qE,sin:XE,cos:YE}=Math;Vy(We);var Ns=(...n)=>e=>On(e,n);async function G2(){for(;;){if(!y.ringing||w.held||!ma()){w.ring=0,await N(.12);continue}W("ring",{at:tl,g:.85,wet:.6}),Vt("(The phone.)","",2,2),w.ring=1;let n=()=>w.held||!y.ringing;await Je(n,1.65),w.ring=0,await Je(n,1.2)}}async function W2(){for(;;)await N(20),(y.phase==="night"||y.phase==="call")&&w.minutes++,y.breaths.length>20&&y.breaths.splice(0,10)}var q2=()=>y.phase==="night"&&!y.busy&&!y.hold&&ma()&&ce.now>y.listen;async function ZE(){for(;;)await N(22+kr()*34),await Je(q2,30)&&cu(kr()<.5?.5:.9)}function wc(n,e=.3){y.thunder?.gain(n*y.thunder.full,e);for(let t of y.breaths)t.gain(.5*n,e)}function cu(n=1){w.flash=n,is(.11,()=>{w.flash=n*.8}),y.thunder=W("thunder"+(kr()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6}),y.thunder.full=.35+n*.4}function X2(){S2(),F2(),il(),Cy(),yy(),zy(),Jd(),r2(),Q_(),Ei(),Ka(),kg(),Object.assign(w,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0,beam:null,stay:!1}),Object.assign(w.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Yl([]),te.receiver.visible=!0,te.ravicover.visible=te.kitbag.visible=!0,te.ravioff.visible=te.ravishape.visible=!1,Ue.sat.value=1,Ue.shut.value=0,Ue.hut.value=0,y.breaths=[],nr(0),Mt(1,.5),$e("fan",1,.5)}var hu=()=>ug([1,1,1,1,1,1,1,1]);function Mc(){X2(),gd(),y.breaths=[],y.phase="title",Ho(!1),document.querySelector("#chapters").hidden=!1,document.querySelector("#outcome").hidden=!0,Po([hu(),ql()[0]]),rn("cover"),hi(pe.atRoll?"Tap to begin \xB7 Bunk 44, 2230":pe.resume?.at==="phone"?`Tap to resume \xB7 ${pe.resume.late?"0020":"2350"}`:pe.resume?.at==="range"?"Tap to resume \xB7 The range road":pe.resume?"Tap to resume \xB7 Bunk 44, 2230":"Tap the book to begin \xB7 Pulau Tekong, 1996",9999),Qo()}B2(Mc);var kp=()=>{let n=et.sheets[0];n.f=n.to=1,n.bend(),et.top=1},o1=async()=>{},Y2=n=>{o1=n};at.title=async()=>{if(y.phase!=="title"||y.opening)return;y.opening=!0,Ft(),o1(),Je(()=>An.missing,40).then(t=>t&&hi("Some sounds could not load. Captions are on.",6)),W("cover",{at:[1.4,.78,.5],g:.9}),We(14),Lo(1),Ho(!0),G2(),W2(),ZE();let n=!1;Qo().then(()=>{n=!0});let e=pe.resume;if(await N(1),await Ht(1,.8),await Je(()=>n&&X0(),2)||(hi("One moment. The voices are still loading.",20),await Je(()=>n&&X0(),13),Ft()),e?.at==="phone")return y.tin=!!e.tin,e.late?l1(e.late,!0):Up(!0);if(e?.at==="range")return Object.assign(y,{late:!!e.late,first:e.first,knows:!!e.knows,tin:!!e.tin,how:e.how}),h1();e||pe.atRoll?(delete pe.atRoll,await JE()):(await Rp(),pe.resume={at:"bunk"},Yn()),a1()};async function JE(){let n=md();n&&hi("Tap to move on",5),await Si("2230","Bunk 44. Tonight, on the march, Ravi and I sneaked off to smoke at the range hut.",4.6),n||(await Me("I\u2019d carried his machine gun the whole day, because of his right shoulder.",3.8),await Me("We pulled matches to see who\u2019d cross the drain first. I got the long one.",4),await Me("Behind me, the plank broke. He shouted my name two times. I was scared. I ran.",4.4)),await Me("Sergeant asked if my buddy was here. I said yes. Then I turned around, and he was.",4.6,n)}zn.chapter=n=>{zv(n),Mc(),n&&at.title()};zn.begin=()=>at.title();zn.again=()=>{pe.resume=null,Yn(),Mc()};zn.task=()=>y.phase==="hut"?Ge.strike?"Swipe across the matchbox to light a match.":Ge.draw?"Pull out one match.":"You\u2019re Tan. Listen to your buddy Ravi.":y.phase==="roll"?"Roll call. Answer when Sergeant calls your name.":y.phase==="night"?"Look around for as long as you like. Tap your bunk, above Ravi\u2019s, to go to sleep.":y.phase==="call"?y.truth?"Tell them the truth.":y.live?"Two Ravis. Ask them something, get Sergeant, or put the phone down.":"The phone is ringing. Only the range hut can call it.":y.phase==="rescue"?"Ravi is at the range hut. Tap ahead to walk, and look with the torch.":"Listen.";zn.where=()=>y.phase==="hut"?O2():y.phase==="night"?q(...vt.upper.at):y.phase==="call"&&!w.held&&!y.live&&!y.truth?q(...tl):y.phase==="rescue"?w2():null;zn.face=()=>{let n=zn.where();n&&nt(n.x,n.y,n.z,1,!0)};var ll=n=>sc.find(e=>e.n===n).at,ol={tan:[.45,1.55,5],wee:[.45,1.55,5.1],hafiz:[-.35,1.55,5],lim:[-.35,1.55,5],kumar:[-.35,1.55,3.1],goh:[-.35,1.55,3]},lr=(n,e,t=1.1,i=5)=>{ye.aim.set(...e),w.beam||={at:q(...n),to:q(...e),k:0},w.beam.at.set(...n),w.beam.to.set(...e),w.beam.k=t,w.beam.speed=i,w.beam.his=ye.on,Object.assign(Ve,{on:t>0,x:n[0],y:n[1],z:n[2]})};async function Sc(n,e,t,i={}){for(let r=0;r<n;r++){let s=r/lu(1,n-1);W("boot"+r%3,{at:e.map((a,o)=>a+(t[o]-a)*s),g:i.g??.75}),await N(i.gap??.42)}}async function a1(){y.phase="roll",w.minutes=1350,w.T.lamp=w.L.lamp=0,w.T.tube=0,Po([hu(),ql()[0]]),kp(),et.sheets.forEach(a=>a.bend()),rn("parade"),rr(""),an("sit",{follow:!1}),D.glance=0,Ue.sat.value=.94,Mt(.7,.5),Wi(-.25,4.35,{aim:q(2.3,.8,5.5),book:!0,wet:!0}),lr([.45,1.55,5],[2.3,.8,5.5],1.1),D.eyes=1,pe.nights||await Si("2230","Bunk 44. Lights out.",2.6),nt(.05,1.34,4.2,1.6),await Ht(0,1.4);let n=pe.seen.roll;n||await Me("He always checked every face himself.",2.6);let e=n?["hafiz","goh"]:["tan","wee","hafiz","lim","kumar","goh"];for(let[a,o]of e.entries()){let l=ll(o),c=[ol[o][0]*.55,ol[o][2]-(ol[o][2]>4?.55:.1)];b.grab||nt(c[0]+(l[0]-c[0])*.32,1.32,c[1]+(l[2]-c[1])*.32,a?.55:.8),lr(ol[o],[l[0],l[1]+.1,l[2]],1.2,7),Kn(c),await N(a?.28:.6),xt("s_"+o,ol[o],.05),await N(.62);let u=await Hn("r_"+o,"",{at:[l[0]*.85,l[1],l[2]],g:1.7,wet:.7},.05);await N(u.len+(a<2?.4:.12)),a%2&&W("boot"+a%3,{at:[0,.1,ol[o][2]-.5],g:.7})}let t=[.52,1.58,2.22];Kn([.1,2.6],[t[0],t[2]]),Sc(3,[.1,.1,3],[.5,.1,2.2]),lr(t,[b.p.x+.22,1.12,b.p.z],1,6),ye.face=q(b.p.x,1.52,b.p.z),b.grab||nt(...t,1.4),await N(.9),await xt("s_lee",t,.1),await ti([{t:"\u201CHere, Sergeant.\u201D",id:"here"}]),await en("present",.3);let i=ri();ye.face=null,lr([.7,1.58,1.72],i.toArray(),1.15,4),b.grab||nt(i.x,i.y,i.z,1.3),await xt("s_ravi",[.7,1.58,1.72],.1),$e("fan",.4,.8),Mt(.4,.8),D.stare=1,D.glance=0;let r=q(.7,1.58,1.72),s=au(r.x-D.x,r.z-D.z)-au(.727,.687);D.glance=Math.atan2(Math.sin(s-D.yaw),Math.cos(s-D.yaw)),await N(3.2),D.voice=await Hn("r_ravi","Ravi",{at:i.toArray(),g:1.7,wet:.5,face:1},.1),await N(D.voice.len+1.5),D.voice=null,await xt("s_correct",[.7,1.58,1.72],.4),Mt(.8,1),lr([.75,1.5,1],[1.4,.78,.48],1,6),W("cover",{at:[1.4,.78,.5],g:.9}),ye.face=q(b.p.x,1.5,b.p.z),b.grab||nt(ye.x,1.5,ye.z,1),await N(.4),await xt("s_watch",[.4,1.6,.8],.2),ye.face=null,Kn([-.42,1.75],[-.4,.75],[.05,.05],[.35,-1.7]),lr([.1,1.5,.55],[0,1,-.6],1,6),W("latch",{at:[-.4,1,0],g:.9}),w.doorTo=1.15,w.T.spill=.55,W("door_open",{at:[0,1,0],g:.7,rate:1.1}),await Sc(4,[.2,.1,.5],[.3,.1,-1.6]),w.beam.k=0,Ve.on=!1,Ei(),w.doorTo=0,await N(.7),W("doorold",{at:[0,1,0],g:.6}),w.T.spill=0,await N(.6),w.beam=null,D.stare=0,D.follow=!1,D.glance=.25,w.T.lamp=1.2,W("tap",{at:[1.2,1,.3],g:.5}),await mt("him",1.6),await en("y_heard",.6),await cr("i_relax",.9),await en("y_scold",.8),D.follow=!0,await cr("i_thanks",.9),await Me("Ravi always scolds me.",2.6),await Ht(1,.7),an("lie",{eyes:0,turned:.4}),w.T.lamp=1.5,rn("desk"),rr("desk"),await Me("After a night march, nothing wakes you. In two minutes everybody was asleep, except the two of us.",4.8),Z2()}async function cr(n,e=.4,t="Ravi",i={}){y.phase==="night"&&(wc(.3,.2),y.listen=lu(y.listen,ce.now+5));let r=await Hn(n,t,{at:ri().toArray(),g:1.75,wet:.35,ref:1.3,face:1,...i},e);D.voice=r,await N(r.len+e),D.voice===r&&(D.voice=null),y.phase==="night"&&!y.hold&&wc(1,1)}var Dp=(n,...e)=>D.state==="gone"?null:cr(n,...e);async function Z2(){y.phase="night",pe.seen.roll=!0,Yn(),y.found=new Set,y.busy=!1,w.torch=w.torchOn=!0,Mt(1,1.4),$e("fan",1,1),sc.forEach((n,e)=>{e!==1&&e!==4&&s2(n.at,e%3,()=>y.phase==="night"&&!y.hold)}),b.onStep=jE,$E(),await Ht(0,1.2),KE(),eR(),hi("Drag to look. Tap things to check them.",6)}var Us=n=>{y.found.has(n)||(y.found.add(n),y.foundAt=ce.now)};async function KE(){let n=ce.now;for(;y.phase==="night";){if(await N(.15),y.busy||y.hold)continue;let e=y.found.size;D.state==="lie"?(y.stage===0&&!D.eyes&&D.turned===1&&D.unseen>2&&ce.now>y.listen&&(D.turned=.4,D.mark=null),y.stage===0&&D.unseen>1&&(e>=2||ce.now-n>30)?(y.stage=1,D.eyes=1):y.stage===1&&D.unseen>1.6&&(e>=3||ce.now-n>50)?(y.stage=2,D.turned=1,D.turn=1,D.stare=1,W("sag",{at:Ds,g:.5})):y.stage===2&&D.unseen>1.6&&e>=4&&(y.stage=3,Pp())):D.state==="sit"&&$t(.7)&&!y.told&&ce.now-(y.sat||0)>6&&e>=3?(y.told=!0,await N(.8),y.phase==="night"&&!y.busy&&Dp("i_keep",.3)):D.state==="stand"&&D.unseen>1.4&&Pp()}}function Pp(n={}){an("sit",{stare:1,...n}),D.stare=1,y.sat=ce.now,W("blanket",{at:[1.6,.7,2.1],g:.55,rate:.8})}async function $E(){let n=()=>y.phase!=="night"||D.state!=="lie"||y.hold||ce.now<y.listen;for(;y.phase==="night";){if(n()){await N(.1);continue}let e=W("sleep1",{at:Ds,g:.62,ref:.9,roll:1.2,rate:.92});D.air=D.time,await Je(n,(e.len||5.3)+.02)&&(e.stop(.12),D.air=null)}D.air=null}function jE(){y.phase==="night"&&(W("mine",{at:[b.p.x,.05,b.p.z]}),D.state==="lie"&&qE(b.p.x-Ds[0],b.p.z-Ds[2])<1.75&&(y.listen=lu(y.listen,ce.now+1.1)))}function Np(n){if(y.phase!=="night"||D.state==="gone")return .8;y.loud++;let e=So("hold"+y.loud,[2.6,3.2,4]),t=!y.heard&&D.state==="lie";return D.state==="stand"?.8:(is(.18,()=>{y.listen=lu(y.listen,ce.now+e)}),D.mark=q(...n),D.ease=0,QE(e),t&&(y.heard=!0,is(.7,()=>{ma()&&Vt("(Ravi\u2019s breathing stops.)","",2.4,2)}),is(e+.5,()=>{q2()&&D.state==="lie"&&Vt("(It starts again.)","",2,2)})),t?2.6:.9)}async function QE(n){let e=y.look={},t=D.state;t==="lie"&&(D.eyes=1,D.turned=1);let i=()=>y.look!==e||D.state!==t,r=So("eyes"+y.loud,[.6,.85,1.2]),s=ce.now+n+20,a=()=>t!=="lie"||ee.position.distanceTo(ri())<2.1,o=0,l=ce.now;for(;o<r&&ce.now<s;){if(await N(.05),i())return;o=$t(.5)&&a()?o+ce.now-l:0,l=ce.now}t==="lie"?y.stage===0&&(D.eyes=0):(D.ease=1.5,D.mark=null,await N(3),y.look===e&&(D.ease=0))}at.noise=Np;async function eR(){if(await Je(()=>y.phase!=="night"||y.found.size>=3||ce.now-(y.foundAt||y.t0||ce.now)>40,34),y.phase==="night"){for(let n=0;y.phase==="night"&&n<3;n++){if(await Je(()=>!y.busy&&ma()||y.phase!=="night",60),y.phase!=="night")return;Bn("Done looking? Tap your bunk, above his.",q(...vt.upper.at),{words:.8,secs:8}),await N(30)}await Je(()=>!y.busy||y.phase!=="night",60),y.phase==="night"&&(y.busy=!0,await Me("I couldn\u2019t keep my eyes open any more.",2.4),Up(!1))}}var or=()=>y.phase==="night"&&!y.busy,Lr=n=>async e=>{if(or()){y.busy=!0,Ft();try{await n(e)}finally{y.busy=!1}}},tR=[1.95,1.62,2.52,1.95,.62,1.02];Ga([{id:"myBunk",when:or,hit:Ns(...tR),tap:Lr(async()=>{if(Ft(),y.found.size===0&&!y.sure){y.sure=!0,await Me("My bunk. I could sleep now. Or look around first.",3);return}Up(!1)})},{id:"him",when:()=>or()&&D.state!=="gone",hit:n=>{let e=ri();return D.state==="stand"?On(n,[D.x,1,D.z,.6,1.7,.5]):D.state==="sit"?On(n,[D.x,.8,D.z,.8,1.1,.7]):On(n,[2,.72,2.5,1.9,.5,1])},tap:Lr(sR)},{id:"tin",when:()=>or()&&Ip(w.lockRavi)>1,at:["lockRavi","tin"],hit:n=>On(n,[-.93,1.63,.42,.26,.26,.24])==null?null:.05,tap:Lr(nR)},{id:"slip",when:()=>or()&&Ip(w.lockRavi)>1,at:["lockRavi","tin"],hit:za("p_note",.026),tap:Lr(async()=>{Wo("p_note"),Us("slip"),$s("slip"),await N(1.1),await Me("His slip to go home for the weekend.",2.6),await Me("If the medic saw that shoulder, he couldn\u2019t go.",3.2),Hh(),await N(.6)})},{id:"third",when:or,hit:Ns(-2.98,1.05,1.36,.1,2.1,.95),tap:Lr(iR)},{id:"second",when:or,hit:Ns(2.98,1.05,1.46,.1,2.1,.95),tap:Lr(async()=>{b.at!=="desk"&&await mt("desk"),nt(2.9,1.2,1.4,1.2),Us("second"),await Me("The way out. It was pouring.",2.6)})},{id:"first",when:or,hit:Ns(0,1.05,0,.95,2.1,.08),tap:Lr(async()=>{await mt("door"),Us("first"),W("rattle",{at:[-.35,1,.04],g:.6}),await N(Np([-.35,1,.04])),await Me("The way in. Sergeant had locked up for the night.",3)})},{id:"boots",when:()=>or()&&ge.boots.visible,hit:Ns(1.26,.1,1.8,.5,.3,.5),tap:Lr(async()=>{await mt("boots",1.1),Us("boots"),W("drip",{at:[1.3,.1,1.8],g:.8}),ii(q(1.18,.115,1.8),"point","i",1),await Me("His boots. Soaking wet.",2.6),await Dp("i_fell",.4)})},{id:"phoneLook",when:or,hit:Ns(1.72,.92,.24,.36,.4,.3),tap:Lr(async()=>{await mt("cradle",1),Us("phone"),ii(q(1.7,.9,.3),"palm","p",.8),await Me("The other end of the one at the hut. One wire, going out under the door. Nobody else can call it.",4.8)})},{id:"matchLook",when:()=>or()&&["desk","cradle","cover"].includes(b.at),hit:Ns(1.585,.785,.545,.13,.06,.12),tap:Lr(async()=>{Us("match"),ii(q(1.585,.7735,.545),"pinch","i",1.1,q(.3,1,.2)),await Me("My match. The long one.",2.2),await Me("Ravi had the short one.",2.2)})},{id:"bookLook",when:()=>or()&&b.at!=="cover",hit:Ns(1.4,.78,.475,.27,.06,.37),tap:Lr(async()=>{await mt("cover",1),Us("book"),await Me("The roll call book. Eight names, eight ticks.",3)})},{id:"sleepers",when:or,hit:n=>{for(let e of sc){let t=On(n,e.box);if(t!=null)return y.who=e,t}return null},tap:Lr(async()=>{let n=y.who;b.at!=="aisle"&&n.at[2]>4&&await mt("aisle"),nt(...n.at,1.2),await Me({tan:"Tan",wee:"Wee",hafiz:"Hafiz",lim:"Lim",kumar:"Kumar",goh:"Goh"}[n.n]+". Fast asleep.",2)})}]);async function nR(){if(await mt("tin",1),y.tin||(ii(q(-.95,1.73,.42),"grip","m",.8),W("lid_off",{at:[-.95,1.7,.4]}),ge.lidTo=1,await N(Np([-.95,1.7,.4]))),y.tin){await Me("Still one left.",1.8);return}y.tin=!0,js("tin"),Us("tin"),y.hold=!0,await Me("Pineapple tarts, from his mum. One left.",3),await Me("We fight over the last one every time.",2.8),y.busy=!0,wc(.15,.6),(D.state==="stand"||$t(1))&&await Je(()=>!$t(1),3),await N(So("tin",[.1,.7,1.5])),Pp(),W("drip",{at:[1.5,.2,1.9],g:.9,delay:.5}),Vt("(Behind you, wet cloth moves.)","",2.8,2),Mt(.45,.6),is(1.4,()=>{$t(.8)||hi("Turn around",6)}),await Je(()=>$t(.72),6)||(nt(...ri().toArray(),1.5),await Je(()=>$t(.72),3)),Ft(),We([12,50,12]),await N(1.5),await Dp("i_looking",.5),y.sat=ce.now,Mt(1,1),y.hold=!1,wc(1,1)}async function iR(){await mt("third",1.5),Us("third"),W("handle",{at:[-2.9,.95,1.5],g:.8}),We([10,40,10]),await N(Np([-2.9,.95,1.5])),await Me("The third door. Locked.",2),await Me("Somebody scratched a name in the paint, a long time ago.",3),$s("name"),js("third"),y.hold=!0,wc(.1,.6),await Je(()=>!$t(1.05),2),Mt(.2,.6),await N(So("third",[.3,.9,1.7]));let n=(t,i,r)=>{y.wet=1-(y.wet||0),W("step"+y.wet,{at:[t,.05,i],g:r})},e=So("steps",[.55,.7,.9]);$t(1.05)||(D.state!=="stand"&&(W("sag",{at:Ds,g:.7}),await N(.8)),n(.7,1.9,.6),await N(e),n(.1,1.75,.7),await N(e)),$t(1.05)||(an("stand",{x:-.45,z:1.62,stare:1}),D.stare=1,n(-.4,1.6,.8)),await N(.7),ge.shade.on=!0,cu(.9),is(.24,()=>{w.flash=lu(w.flash,.85)}),is(2.4,()=>{ge.shade.on=!1}),W("inhale",{at:[-.6,1.5,1.55],ref:.8}),await N(1.95),await Dp("i_touch",.2),is(.5,()=>{!$t(.75)&&y.hold&&Bn("Turn around, or keep still",null,{words:0,secs:6})}),await Je(()=>$t(.7),7)?(Ft(),We([14,60,14]),await N(1.8)):await rR(n,e),Mt(1,1),y.hold=!1,wc(1,1)}async function rR(n,e){if(Ft(),D.state==="stand"){Vt("(Wet steps, going back to his bed.)","",3.4,2);for(let[t,i,r]of[[.15,1.75,.7],[.75,1.9,.55]]){if($t(.9)){We([14,60,14]);return}an("stand",{x:t,z:i,stare:1}),D.stare=1,n(t,i,r),await N(e)}$t(.9)||(Pp(),W("sag",{at:Ds,g:.8})),await N(1)}}async function sR(){for(D.state==="lie"?(D.turned=1,await mt("asleep",1.2)):D.state==="sit"?await mt("him",1.1):nt(...ri().toArray()),Us("him");;){let n=[];if(y.askedShoulder||n.push({t:"\u201CShoulder still pain?\u201D",id:"shoulder"}),y.tin&&!y.askedTart&&n.push({t:"\u201CLast one. You want?\u201D",id:"tart"}),y.shone||n.push({t:"Shine the torch in his eyes",id:"torch",act:!0}),n.push({t:"Leave him",id:"leave",act:!0}),n.length===1){await Me(D.state==="lie"?"He was only pretending to sleep.":"He kept looking at me.",2.6);return}let e=await ti(n);if(e==="leave"||!e)return;if(e==="shoulder"&&(y.askedShoulder=!0,await en("y_shoulder",.5),D.eyes=1,await cr("i_pain",.5),D.rub=1,W("cloth",{at:ri().toArray(),g:.6}),await Me("He rubbed it. The left one.",2.8),$s("shoulder"),D.rub=0),e==="tart"&&(y.askedTart=!0,await en("y_tart",.6),D.eyes=1,await cr("i_tart",.6),await Me("He\u2019s never said no to that before.",2.6),$s("tart")),e==="torch"){y.shone=!0;let t=ri();W("torch",{g:.7}),w.beam={at:q(b.p.x-.1,b.p.y-.12,b.p.z),to:t.clone(),k:1.25,speed:40},We(10),await N(.35),D.eyes=1,await cr("i_eyes",.4),D.stare=1,await N(1.6),await Me("It\u2019s Ravi. His face was still wet. It had been more than an hour.",3.8),$s("face"),W("torch",{g:.6}),w.beam.k=0,await N(.5),w.beam=null,D.stare=0}}}async function aR(){let n=[-.95,1.6,.45],e=["lockRavi","lockLee"].filter(r=>Ip(w[r+"To"])>1),t=(r,s,a)=>{y.wet=1-(y.wet||0),W("step"+y.wet,{at:[r,.05,s],g:a})},i=So("dark",[.5,.65,.85]);if(y.hold=!0,b.onStep=null,y.tin&&ge.lidTo&&(Mt(.3,.5),await N(.6+i),ge.lidTo=0,W("lid_on",{at:n,g:1.2}),Vt("(The lid goes back on the tin.)","",3,2),await N(1.3)),e.length){Mt(.3,.5),await N(.4+i);for(let r of e)w[r+"To"]=0;W("locker_shut",{at:n,g:.6}),y.tin||Vt("(A locker door closes.)","",3,2),await N(1.2)}e.length||y.tin?(t(-.2,1.3,.6),await N(i),t(.6,1.7,.55),await N(i+.2),W("sag",{at:Ds,g:.7}),await N(1.1)):y.loud||(await N(.5+i),W("step0",{at:[1.15,.05,1.5],g:.35}),Vt("(One wet step, next to your bunk.)","",2.6,2),await N(2.8)),y.hold=!1,Mt(1,.6)}async function Up(n){if(y.phase==="call")return;if(y.phase="call",y.busy=!0,Ft(),w.torch=w.torchOn=!1,n?(Po([hu(),ql()[0]]),kp(),et.sheets.forEach(t=>t.bend()),rr("desk"),pe.seen.call?await Si("2350","Bunk 44",1.4):await Si("2350","Bunk 44. I\u2019d told Sergeant my buddy was here. He was asleep in the bed below mine.",4.4)):(await mt("him",1),await Ht(1,.9),await aR(),pe.resume={at:"phone",tin:!!y.tin},Yn(),await Si("2350","Bunk 44",2)),w.minutes=1430,w.T.lamp=1.35,rn("top"),an("lie",{eyes:1}),a2(),Mt(.8,1),y.ringing=!0,await Ht(0,1.1),await N(1.6),pe.seen.call||(Vt("The label says RANGE HUT. The range is closed.","",3.4,0),await N(3.2)),await Je(()=>!w.ring,2),await cr("i_take",.3,"Ravi, below you"),await ti([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}])==="let")return js("let"),K2(1);Ft(),await mt("desk",2.2),await J2(),$2()}async function J2(){w.held||$r(),await N(.7),y.ringing=!1}async function K2(n){if(await N(.3),W("sag",{at:Ds,g:.9}),an("stand",{x:1.02,z:2.02,yaw:s1,follow:!1}),D.onStep=()=>{W("step"+(D.foot=1-(D.foot||0)),{at:[D.x,.05,D.z],g:.8}),W("drip",{at:[D.x,.05,D.z],g:.6,delay:.12})},b.grab||nt(1.4,1.1,.8),await uc(1.34,1.04,.5),D.follow=!1,D.yaw=s1*.93,await N(.4),y.ringing=!1,W("pick",{at:tl,g:.9}),te.receiver.visible=!1,await N(.7),W("p_lee",{at:tl,g:.55,lp:1500}),Vt("(A small voice in the receiver. Too far to hear the words.)","",3.6,2),await N(4.8),n>1&&await N(1),await cr("i_every",.5),W("clack",{at:tl,g:.8}),te.receiver.visible=!0,await N(.9),await en("y_whowas",.5),D.follow=!0,D.stare=1,await N(1.4),await cr(n>1?"i_wrong2":"i_wrong",.8),n>1)return uu("present");await N(.6),await Ht(1,1),l1("let")}async function l1(n,e){if(y.late=!0,y.first=n,y.busy=!0,pe.resume={at:"phone",tin:!!y.tin,late:n},Yn(),e?(y.phase="call",Ft(),Po([hu(),ql()[0]]),kp(),et.sheets.forEach(i=>i.bend()),rr("desk"),w.T.lamp=1.35,await Si("0020",n==="let"?"Ravi had answered the phone. He said it was a wrong number.":"Ravi had called from the range hut. I\u2019d put the phone down.",3.6)):await Si("0020","Half an hour later",2),w.minutes=1460,n==="down")return lR();if(rn("top"),an("lie",{eyes:0}),y.ringing=!0,await Ht(0,1),await N(1.8),await Je(()=>!w.ring,2),await cr("i_take",.3,"Ravi, below you"),await ti([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}])==="let")return K2(2);await mt("desk",2.2),await J2(),tb()}var Dr=[.74,.77];async function c1(){let n=[["stand",1.02,2.1],["stand",.92,1.62],["stand",.84,1.22]],e=0;for(D.path=n;y.live&&!y.beside;){if(await Je(()=>!y.live||y.beside||D.unseen>2.2&&!y.hold&&!y.scare&&ma(),60),!y.live||y.beside)return;if(D.unseen<=2.2)continue;let[t,i,r]=n[WE(e,n.length-1)];e<n.length&&(an(t,{x:i,z:r,stare:1}),D.stare=1,W("step0",{at:[i,.05,r],g:.35}),W("drip",{at:[i,.05,r],g:.5,delay:.3}),e++),D.unseen=0,await N(3)}}var In=(n,e=.4,t)=>Gg(n,e,{who:"On the phone",...t}),Ri=(n,e=.4)=>cr(n,e,y.beside?"Next to you":"Behind you"),cl=(n=1.1)=>{b.grab||nt(...ri().toArray(),n)},ou=()=>{b.grab||nt(1.7,.95,.25,1)};async function $2(){Mr("open"),await en("y_bunk",.3),Mt(.55,1),await In("p_lee",.3);let n=pe.seen.call;n||await In("p_leg",.5),W("sag",{at:Ds,g:1.2}),an("sit",{stare:0}),await N(.5),y.live=!0,await Ri("i_who",.5),is(.2,()=>{$t(.8)||hi("Drag to look behind you",5)}),await en("y_hes",.7),cl(),await Je(()=>$t(.8),1.6),await Ri("i_dont",.4),Ft(),n||(await en("y_why",.4),await Ri("i_forgot",.5),await In("p_who",.8),await In("p_voice",.5)),await In("p_notme",.3),await Ri("i_good",.4),pe.seen.call=!0,Yn(),c1(),j2()}var V2={sun:{t:"\u201CWhat are we doing on Sunday?\u201D",ask:"q_sun",run:async()=>{await In("p_sun",.3),await Ri("i_sun",.4)}},gun:{t:"\u201CWho carried the gun today?\u201D",ask:"q_gun",run:async()=>{await In("p_gun",.35),await Ri("i_gun",.4)}},plank:{t:"\u201CWhat happened at the plank?\u201D",ask:"q_plank",run:async()=>{await In("p_plank",.4),await Ri("i_plank",.5)}},sho:{t:"\u201CWhich shoulder?\u201D",ask:"q_sho",run:async()=>{await In("p_sho",.4),D.rub=1,await Ri("i_sho",.6),await en("y_sho",.4),await Ri("i_sho2",.5),D.rub=0}},tart:{t:"\u201CWho gets the last tart?\u201D",ask:"q_tart",when:()=>y.tin,run:async()=>{await In("p_tart",.4),await Ri("i_tart2",.5),await en("y_tart2",.4),await Ri("i_tart3",.5)}}};async function j2(){y.asked||=new Set;let n="top",e=()=>ce.now-y.idle;for(y.idle=ce.now,oR();y.live;){let t=Object.entries(V2).filter(([o,l])=>!y.asked.has(o)&&(!l.when||l.when())),i=t.length&&y.asked.size<3,r=n==="ask"?[...t.map(([o,l])=>({t:l.t,id:o})),{t:"Not now",id:"back",act:!0}]:[...i?[{t:"Ask them something",id:"ask",act:!0}]:[],{t:"\u201CSergeant!\u201D",id:"sergeant"},{t:"Put the phone down",id:"down",act:!0},{t:"Pull the wire out",id:"wire",act:!0}];if(y.want)return y.want=!1,H2();if(y.scare){await Je(()=>!y.scare);continue}let s=await ti(r);if(!y.live)return;if(s==="wait"||!s){await Je(()=>!y.scare);continue}if(s==="ask"||s==="back"){n=s==="ask"?"ask":"top";continue}if(s==="sergeant")return Fp();if(s==="down")return Lp();if(s==="wire")return hR();if(s==="match")return H2();n="top",y.talking=!0;let a=V2[s];y.asked.add(s),js("ask"),s==="sho"&&$s("shoulder"),s==="tart"&&$s("tart"),await en(a.ask,.35),await a.run(),y.asked.size>=3&&await In("p_nomore",.5),y.talking=!1,y.idle=ce.now,y.asked.size>=2&&!y.both&&await Q2()}}async function oR(){let n=0;for(;y.live;){if(await N(.5),!y.live)return;if(y.talking||y.scare||!Od()){y.idle=ce.now;continue}let e=ce.now-y.idle;if(e>9&&n<1&&(n=1,In("p_still",.3)),e>17&&!y.both&&(Ua("wait"),await Q2(),n=1),e>40&&y.both)return Ua("wait"),cR()}}async function Q2(){if(y.both=y.scare=!0,!w.held){y.scare=!1;return}ou(),Mt(.15,.5),await N(.5),Gg("p_listen",.2,{who:"On the phone"}),await N(.34),W("i_listen",{at:ri().toArray(),g:1.6,wet:.4}),await N(1.7),D.state!=="gone"&&$t(1)&&await Je(()=>!$t(1),2.2),D.y=-9,an("stand",{x:Dr[0],z:Dr[1],gain:.72,stare:1}),D.y=-9,b.grab||nt(1.5,.9,2.3,1.3),await N(1.1),ib(1.9,2.3,.7)||Vt("(His bed is empty.)","",2,0),await N(.9),await In("p_down",.35),b.glance=null,y.beside=!0;let n=q(-.17,-.02,.03).applyMatrix4(ee.matrixWorld);W("i_down",{at:n.toArray(),g:1.3,wet:0,ref:.5,lp:3600}),Vt("Put down.","In your other ear",2.4,0),We([10,30,60]),await N(.9),D.y=0,an("stand",{x:Dr[0],z:Dr[1],gain:.72,stare:1}),D.stare=1,await Je(()=>$t(.6),1.6)||nt(...ri().toArray(),1.6),await Je(()=>$t(.6),2.6),nr(.35,.3),b.shake=.22,We([30,40,80]),eb(),await N(1.7),nr(.08,2),ou(),await N(.8),y.live&&await Me("They both knew everything we\u2019d said out loud.",3),y.scare=!1,y.idle=ce.now}async function eb(){for(sr.drops=[];y.beside&&(y.live||y.truth)&&!D.boy;){let n=ri();if(n.y-=.1,n.x+=.3,n.z-=.16,await N(1.3+kr()*1.6),!y.beside||D.boy)return;Y_(n,.782,()=>{W("drip",{at:[1.35,.78,.5],g:ma()?.9:.3}),sr.drops.push([650+(kr()-.5)*74,628+(kr()-.5)*60,12+kr()*20]),sr.drops.length>14&&sr.drops.shift(),Ha()})}}async function H2(){for(y.talking=!0,ii(q(1.585,.7735,.545),"pinch","i",1.2,q(.3,1,.2)),W("tap",{at:[1.58,.78,.54],g:.4,rate:1.7}),rr(""),We(10),await N(.5),await en("q_match",.4),await Ri("i_match",.6),await In("p_match",.9),await In("p_long",.6),await en("y_cannot",.5),await In("p_both",.8),await Me("I never heard it break.",2.4),$s("match"),js("match"),y.beside||(y.beside=!0,an("stand",{x:Dr[0],z:Dr[1],gain:.72,stare:1})),cl(1.3),await Je(()=>$t(.7),2),y.stop=!0,Mt(.2,.5),await en("y_both",.4),D.stare=1,Mt(0,.25),$e("fan",0,.3),await N(2.2),await Ri("i_how",1.6),await en("y_how",.4),await N(2.8),await Ri("i_please",.9),Mt(.5,1.2),$e("fan",1,1.5),y.caught=!0,y.talking=!1,ou();;)if(await ti([{t:"\u201CSergeant!\u201D",id:"sergeant"}])==="sergeant")return Fp()}async function Lp(){if(y.live=!1,js("down"),Ft(),ca(),Mt(.8,1),await N(1),cl(),await Je(()=>$t(.8),2),await Ri("i_sleep",.6),await Me("He was right there. So the one on the phone had to be the ghost.",4),y.late)return uu("nobody");await Ht(1,.9),l1("down")}async function lR(){if(y.beside=!1,an("sit",{eyes:1}),rn("desk"),y.ringing=!0,await Ht(0,.9),await N(1.4),Bn("Tap the phone to answer",q(...tl),{words:1.8,secs:24}),y.canLift=!0,await Je(()=>w.held||y.gaveUp,26),y.canLift=!1,Ft(),!w.held)return y.ringing=!1,uu("nobody");y.ringing=!1,await N(.6),tb()}async function cR(){return y.live=!1,Vt("(A wet hand closes over yours, and puts the phone down.)","",3.4,0),We([40,60,90]),b.shake=.3,await N(.7),ca(),await N(1.8),Lp()}async function hR(){y.live=!1,js("wire"),ou(),await mt("cradle",.8),ii(q(1.86,.74,.05),"grip","m",1),await N(.55),ge.cut=!0,ge.wire.visible=!1,W("rattle",{at:[1.86,.6,.05],g:1}),W("crackle",{via:"phone",g:.9}),We([30,30,60]),b.jolt=.7,await N(.8),Mr(null),ca(),Mt(.7,1),await N(1.1),await mt("desk",.8),cl(),await Je(()=>$t(.8),2.4),await Ri("i_sleep",.7),await Me("He was right there. So the one on the phone had to be the ghost.",3.8),await Me("I slept very well.",2.4),uu("wrong")}async function tb(){Mr("open"),Mt(.5,1),await en("y_bunk",.4),await In(y.first==="let"?"p_let1":"p_weak",1),await In(y.first==="let"?"p_let2":"p_weak2",.6),y.live=!0,D.state!=="sit"&&an("sit",{}),y.late=!0,c1();let n=0,e=Je(()=>!y.live,30).then(t=>{!t&&y.live&&Ua("down")});for(;;){let t=await ti([{t:"\u201CSergeant!\u201D",id:"sergeant"},{t:"Put the phone down",id:"down",act:!0}]);if(t==="sergeant")return Fp();if(t==="down"||++n>6)return Lp()}}async function Fp(){y.live=!1,y.truth=!0,y.how=y.caught?"match":y.asked?.size?"asked":"none",js(y.late?"late":"first"),Ft(),Mt(.6,.6),nr(0,.6),await en("y_wake",.3),y.beside||(y.beside=!0,$t(1)&&await Je(()=>!$t(1),1.5),an("stand",{x:Dr[0],z:Dr[1],gain:.72,stare:1})),D.stare=1,eb();for(let a of["tan","hafiz","lim"])W("blanket",{at:ll(a),g:.8,delay:kr()*.6});for(let a=0;a<6;a++)W("mine",{at:[0,.05,3.6-a*.6],g:1.6,delay:.5+a*.2});await Hn("t_who","Ong",{at:ll("tan"),g:2.2,wet:.7},.3).then(a=>N(a.len+.5)),y.late?(await en("y_ravi",.8),Vt("(Only rain.)","",2.4,2),await N(2.2),await Me("Somebody shouted, here. This time it was me.",3.4)):(ou(),await In("p_tell",.5),await ti([{t:"\u201CI said you\u2019re here.\u201D",id:"said"}]),await en("y_said",1.8),await In("p_lee3",.5),await en("y_what",.5),await In("p_story",1.4),await In("p_rahim",.9));let n=[.05,1.55,.35];W("latch",{at:[-.4,1,0],g:1.1}),w.doorTo=1.15,w.T.spill=.6,W("door_open",{at:[0,1,0],g:1,rate:1.25});for(let a=0;a<5;a++)W("boot"+a%3,{at:[.1,.1,-1.6+a*.4],g:.9,delay:a*.2});Wi(.3,-1.5,{aim:q(b.p.x,1.1,b.p.z),wet:!0,pace:2.1}),Kn([.12,-.35],[-.02,.62]),lr(n,[b.p.x,1.05,b.p.z],1,9),ye.face=q(b.p.x,1.25,b.p.z),b.grab||nt(...n,1.5),await N(1);let e=[.95,1.62,1.66];await xt("s_medic",[.02,1.6,.5],.3);for(let a=0;a<6;a++)W("boot"+a%3,{at:[.2-a*.3,.1,-.8-a*.4],g:.8-a*.1,delay:a*.22});for(let a=0;a<4;a++)W("boot"+a%3,{at:[.1+a*.25,.1,.6+a*.3],g:1,delay:a*.3});ye.pace=1.5,ye.low=!0,Kn([.1,1.35],[.52,2.02]),b.grab||N(.7).then(()=>nt(...e,1)),await N(1.3),await xt("s_who",e,.4),cl(1.3),await cr("i_nobody",.5,"Next to you");let t=ri();lr(e,t.toArray(),1,5),ye.face=null,await N(1.9),lr(e,[b.p.x,b.p.y-.32,b.p.z],.85,4),ye.face=q(b.p.x,b.p.y,b.p.z),b.grab||nt(...e,1),await N(1.4),lr(e,t.toArray(),1,4),ye.face=null,cl(1),await N(1.5),D.stare=1,b.grab||nt(ye.x,1.52,ye.z,1),await N(.6),ye.face=q(b.p.x,b.p.y,b.p.z),lr(e,[b.p.x,b.p.y-.34,b.p.z],.7,4),await xt("s_first",e,.4),await ti([{t:"\u201CNo, Sergeant. I just said he\u2019s here.\u201D",id:"first"}]),await en("y_said2",.7),await en("y_nothere",.4),cl(1.5),await Je(()=>$t(.8),1.5),w.beam.k=0,Ve.on=!1;for(let a of[.1,1,0])Ue.lamp.value.multiplyScalar(a),w.T.lamp=a,w.L.lamp=a,await N(.07);w.T.lamp=w.L.lamp=0,Mt(0,.1),await N(.75),W("gasp",{at:ll("tan"),g:1.6,rate:1.15}),an("stand",{x:Dr[0],z:Dr[1],boy:!0,stare:1}),D.boy=!0,D.stare=1,lr(e,q(D.x,1.46,D.z).toArray(),1,40),w.beam.now=.9,w.T.lamp=.55,We([40,60,140]),b.shake=.4,nr(.4,.15),y.beside=!1,await N(2.6),nr(.05,2.5),Mt(.4,2);let i=()=>[D.x,1.45,D.z];await su("a_came",1.1),await su("a_out",.5),await su("a_nobody",1.3),b.grab||nt(ye.x,1.5,ye.z,1.1),ye.bow=.22,await xt("s_rahim",e,1.2,{g:1.7}),await xt("s_know",e,.8,{g:1.7}),W("handle",{at:[-2.9,1,1.4],g:1}),W("third",{at:[-2.9,1,1.4],g:1.2,delay:.5}),ge.thirdTo=1,$e("rainOut",2.2,.8),$e("rain",1.6,1),w.T.moon=1.3,await N(.7),cu(.8),D.follow=!1,b.grab||nt(-2.9,1.2,1.4,1.1),D.onStep=()=>W("step"+(D.foot=1-(D.foot||0)),{at:[D.x,.05,D.z],g:.9});let r=[],s=uc(-1.2,1.42,.62);for(let a=0;a<6;a++)is(.4+a*.5,()=>{r.push([a%2,.55-a*.32,.95+a*.09+(a%2?.07:-.07),-s1/2]),Yl(r)});await s,await uc(-2.72,1.36,.62),await uc(-3.7,1.36,.62),Ka(),te.ravioff.visible=ge.stain.visible=!0,te.ravicover.visible=te.kitbag.visible=!1,ye.bow=0,ye.pace=1.9,lr([-.6,1.6,1],[-2.9,1,1.36],1.2,5),Kn([.25,1.75],[-.95,1.3]),await xt("s_wait",[-.6,1.6,1],.6,{g:2.6}),W("ring",{at:[-6,1,-4],g:0}),ye.face=q(b.p.x,b.p.y,b.p.z),await xt("s_stay",[-.4,1.6,1],.4),ye.face=null,Kn([-2.4,1.36],[-3.7,1.36]),await Sc(4,[-.5,.1,1],[-2.6,.1,1.36],{gap:.26}),await Ht(1,.8),y.knows=!!y.caught,pe.resume={at:"range",late:!!y.late,first:y.first,knows:y.knows,tin:!!y.tin,how:y.how},Yn(),h1()}async function h1(n){y.live=y.truth=!1,w.held=!1,Mr(null),w.beam=null,Ve.on=!1,Ei(),Ka(),await _2(n),y.phase="end",Ho(!0),y.late?await sb():await rb(),bc(y.late?"both":"seven")}var su=async(n,e)=>{let t=await Hn(n,"The boy",{at:[D.x,1.45,D.z],g:1.8,wet:.6,ref:1.3},e);await N(t.len+e)};async function uu(n){y.phase="end",Ft(),y.live=y.truth=!1,Ue.shut.value<.9&&await Ht(1,.9),w.beam=null,Ve.on=!1,Mr(null),n==="wrong"&&await uR(),n==="nobody"&&await fR(),n==="present"&&await dR(),bc(n)}async function uR(){Ka(),Mt(0,.6),$e("fan",.5,1),await Si("Sunday","Ravi\u2019s house. A table full of food.",3);let n=[-.9,1.2,-1],e=[1.1,1.1,-.9],t=ee.position,i=l=>[t.x+l[0],t.y+l[1]-1.2,t.z+l[2]];(async()=>{for(;y.phase==="end"&&!y.hushed;)W(kr()<.5?"tap":"clack",{at:i([kr()*1.4-.7,.8,-.8]),g:.22,rate:1.7+kr()*.6}),await N(.5+kr()*1.1)})();let s=async(l,c)=>{let u=await Hn(l,"Ravi\u2019s mum",{at:i(n),g:1.9,wet:.4,ref:1.4},c);await N(u.len+c)},a=l=>en(l,.4);await s("m_eat",.5),await a("y_wash"),await s("m_wah",.4),await a("y_promise"),Vt("(She laughs.)","",1.8,2),await N(1.6),await s("m_quiet",.7),await s("m_nice",1.4);let o=await Hn("i_cooking","Ravi",{at:i(e),g:1.8,wet:.3,ref:1.4},.3);await N(o.len+.4),y.hushed=!0,$e("fan",0,.4),await N(1.3),Vt("(She stops chewing.)","",2,2),await N(1.6);for(let l=0;l<5;l++)W("drip",{at:i([1.1,.1,-.9]),g:1.1}),l||Vt("(Water is dripping from his chair.)","",3.4,2),await N(.95-l*.1);await N(.6)}async function fR(){Ka(),w.dawn=1,w.T.lamp=0,w.T.tube=0,w.T.moon=.9,await Me("In the morning I told Ong a ghost called me. He laughed. Ravi laughed also.",4.4),await Me("So I told myself I\u2019d been right.",2.8),await Me("On Saturday everybody went home. Ravi too.",3),te.ravicover.visible=te.kitbag.visible=te.ravishape.visible=!1,te.ravioff.visible=ge.stain.visible=!0,rn("him"),Yl([[2,1,1.7,0],[2,1.25,1.55,.3],[0,.7,1.45,1.2],[1,.4,1.3,1.4]]),Mt(.4,.5),$e("rain",0,.5),$e("rainOut",0,.5),await Si("Monday","Bunk 44",2.2),await Ht(0,1.4),W("drip",{at:[1.6,.1,2.1],g:1}),Vt("(His bed is empty. The mattress is soaking wet.)","",3.6,0),await N(1),W("drip",{at:[1.5,.1,2.1],g:1}),await N(2.8);let n=[.2,1.3,1.9];Wi(-.1,3.1,{aim:b.p.clone(),torch:!1,lit:1.25}),Kn([.12,2.25]),b.grab||nt(.12,1.52,2.25,1.2),await N(1.1),await xt("s_opened",n,.7,{g:1.6}),await xt("s_died",n,.9,{g:1.6}),await xt("s_counted",n,1.2,{g:1.6}),b.grab||nt(1.7,.75,2.3,1.2),W("drip",{at:[1.6,.1,2.1],g:1}),b.grab||nt(ye.x,1.5,ye.z,1.2),ye.face=b.p.clone(),await xt("s_call",n,1.6,{g:1.6}),await Ht(1,1.2)}async function dR(){await Me("I was so tired. I was asleep before I thought about it.",3.4),w.dawn=1,w.T.lamp=0,Mt(.35,.5),$e("rain",0,.5),$e("rainOut",0,.5),rn("top"),an("stand",{x:1,z:1.15,follow:!0,stare:1}),D.stare=1,w.minutes=360,W("koel",{at:[2,3,12],g:.5,ref:4}),Wi(.08,.55,{aim:q(1,1.4,1.15),book:!0,torch:!1}),await Si("0600","Roll call",2),await Ht(0,1.4),await N(.8);let n=[.1,1.6,.7];b.grab||nt(D.x-.22,1.36,D.z-.1,1.1),await xt("s_ravi",n,.8,{g:1.8}),await cr("r_ravi",.7),await xt("s_correct",n,1.4,{g:1.8}),await Ht(1,1.2)}async function nb(n,e){Ka(),kg(),Yl([]),Jd(),w.held=!1,te.receiver.visible=!0,w.door=w.doorTo=0,w.dawn=n,Object.assign(w.T,{lamp:n<1?.28:.34,corr:.4,tube:n<1?.3:.42,spill:0,moon:.9,amb:1.2}),Object.assign(w.L,w.T),w.tubeF=1,Ue.sat.value=1,w.minutes=360,Mt(.35,.5),$e("rain",n<1?.8:0,.5),$e("rainOut",n<1?.8:0,.5),$e("fan",.6,.6),te.ravicover.visible=te.kitbag.visible=te.ravishape.visible=!1,te.ravioff.visible=ge.stain.visible=!0,rn("parade"),n===1&&W("koel",{at:[2,3,12],g:.5,ref:4,delay:1.5}),Wi(-.3,4.6,{aim:q(...ll("kumar")),book:!0,torch:!1,lit:1.25}),await Si("0600",e,3);let t=ol.kumar;Kn([-.25,3]),Sc(2,[.2,.1,4],[-.2,.1,3.2]),Ht(0,1.6),await N(.5);for(let r of["kumar","goh"]){ye.aim.set(...ll(r)),b.grab||nt(ye.x+.3,1.4,ye.z,.9),await xt("s_"+r,t,.1);let s=ll(r),a=await Hn("r_"+r,"",{at:[s[0]*.85,s[1],s[2]],g:1.7,wet:.7},.05);await N(a.len+.4)}let i=[.45,1.6,2.2];return Kn([i[0],i[2]+.1]),ye.aim.copy(b.p),Sc(2,[.1,.1,3],[.45,.1,2.3]),b.grab||nt(...i,1),await xt("s_lee",i,.1),await ti([{t:"\u201CHere, Sergeant.\u201D",id:"here"}]),await en("present",.6),ye.aim.set(1.9,.7,2.4),b.grab||nt(1.9,.7,2.4,.9),await xt("s_ravi",i,.5),i}var no=[-2.35,1.36],ib=(n,e,t=.5)=>{let i=b.yaw+b.ox-au(-(n-b.p.x),-(e-b.p.z));return Ip(au(XE(i),YE(i)))<t};async function rb(){let n=await nb(1,"The rain had stopped. Ravi was in the operating theatre."),e=!1;N(8).then(()=>{e||xt("s_ravi2",n,.1)}),await ti([{t:"\u201CIn hospital, Sergeant.\u201D",id:"hospital"}]),e=!0,await en("y_hosp",.6),ye.aim.copy(b.p),b.grab||nt(ye.x,1.5,ye.z,1),await xt("s_seven",n,.7),W("cover",{at:[n[0],1.2,n[2]],g:.9}),ye.book=!1,await N(1),await Me("He closed the book. He didn\u2019t leave.",2.6),ye.aim.set(no[0],1.4,no[1]),ye.bow=.3,await xt("s_rec",n,1),Mt(.12,1),$e("fan",.1,1),await N(2.4),an("stand",{x:no[0],z:no[1],boy:!0,follow:!1,bright:.85}),gt.bow=gt.bowTo=.8,await xt("s_rec2",n,1.4),await su("a_here",.4),We([12,50,20]),b.grab||nt(no[0],1.35,no[1],1.2),await Je(()=>$t(.8),3),await N(1.2);let t=[-1.22,1.55,1.86];b.grab||nt(-1.95,1.3,1.62,1.4),ye.bow=.12,ye.pace=.8,Kn([t[0],t[2]]),Sc(3,[.4,.1,2.2],[-1.2,.1,1.86],{gap:.55}),await N(1.4),await xt("s_nine",t,.8,{g:1.9}),await xt("s_bed",t,.9,{g:1.9}),await xt("s_batch",t,1.6,{g:1.9}),await xt("s_sorry",t,1.8,{g:1.9}),gt.bowTo=0,await N(1.6),await su("a_home",1.1),await xt("s_can",t,.9,{g:1.9}),W("handle",{at:[-2.9,1,1.4],g:.8}),W("third",{at:[-2.9,1,1.4],g:1.1,delay:.4}),ge.thirdTo=1,w.T.moon=1.5,w.T.spill=.5,W("koel",{at:[-6,3,1.4],g:.7,ref:4,delay:1.4}),await N(1.8),D.onStep=()=>W("step"+(D.foot=1-(D.foot||0)),{at:[D.x,.05,D.z],g:.6}),await uc(-3.6,1.36,.5),Ka(),await N(.6),await Me("For the first time, there was sun outside.",3.4),await Ht(1,1.8),il()}async function sb(){let n=await nb(.3,"It was still raining. Nobody had slept.");await N(2.6),await Me("Nobody said he was here.",2.6),Mt(.2,.6),W("handle",{at:[-2.9,1,1.4],g:1}),We([20,40,60]),await N(.9),w.stay=!0,gt.bow=gt.bowTo=.5;let e=[[Oe.it,-2.55,1.74,"fig_it"],[Oe.ravi,-2.62,1.1,"fig_ravi"]];for(let[r,s,a]of e)Object.assign(r,{on:!0,x:s,z:a,yaw:au(b.p.x-s,b.p.z-a),y:0,lit:1,warm:0,rx:0,rz:0,gain:r===Oe.it?.8:.95});W("third",{at:[-2.9,1,1.4],g:1.2}),ge.thirdTo=1,$e("rainOut",2.2,.8),w.T.moon=1.2,b.grab||nt(-2.6,1.25,1.42,1.1),await N(2.6),W("drip",{at:[-2.5,1,1.5],g:1}),await Me("Two boys were standing at the third door. One of them was Ravi.",3.4);let t=[-1.22,1.55,1.92];ye.aim.set(-2.6,1.3,1.4),ye.book=!1,ye.bow=.12,Kn([-.3,2.1],[t[0],t[2]]),b.grab||nt(-2.05,1.28,1.6,1.2),await N(1.2),await xt("s_shout",t,1.4,{g:1.9}),gt.bowTo=0,await N(1.2),await ti([{t:"\u201CSorry, bro.\u201D",id:"sorry"}]),await en("y_sorry2",1.6);let i=await Hn("r_stupid","Ravi",{at:[-2.62,1.45,1.1],g:2,wet:.5,ref:1.6},.3);await N(i.len+1.8),await Ht(1,.35),Oe.it.on=Oe.ravi.on=!1,w.stay=!1,$e("rain",0,1.2),$e("rainOut",0,1.2),w.dawn=1,il(),await N(.8),await Ht(0,.8),W("drip",{at:[-2.5,.1,1.5],g:1}),await Me(ib(no[0],no[1])?"The rain stopped.":"The rain stopped. When I looked again, there was nobody there.",3.4),await Ht(1,1.6)}function pR(){if(y.canLift&&!w.held){$r();return}if(!(!w.held||ce.now-w.liftedAt<2.4)&&!(!y.live||y.talking||y.scare||!Od())){if(!(ce.now<w.hangAsk)){w.hangAsk=ce.now+3.2,hi("Tap once more to put it down",3);return}w.hangAsk=0,Ua("down")}}Ga([{id:"matchLive",when:()=>y.live&&w.held&&!y.scare&&!y.late&&!y.caught,hit:Ns(1.585,.785,.545,.16,.09,.15),tap:()=>{We(8),Od()&&!y.talking?Ua("match"):y.want=!0}},{id:"phoneLive",when:()=>y.phase==="call"&&(w.held||y.canLift),hit:Ns(1.72,.87,.26,.34,.26,.3),tap:pR},{id:"title",when:()=>y.phase==="title",hit:()=>0,tap:()=>at.title()}]);fg(["myBunk","him","tin","slip","third","second","first","boots","phoneLook","matchLook","bookLook","sleepers","matchLive","phoneLive","title","strike","draw","onward","toRavi","takeHand","holdHand","openHand","offHand","lockRavi","putback","p_photo","window","torch","orders","directory"]);var ab=async(n,e={})=>{X2(),gd(),Object.assign(y,e),Ho(!0),document.querySelector("#chapters").hidden=!0,Po([hu(),ql()[0]]),kp(),et.sheets.forEach(t=>t.bend()),o1(),G2(),W2(),await Qo(),n==="roll"&&a1(),n==="look"&&(an("lie",{eyes:0,turned:.4}),w.T.lamp=1.5,rn("desk"),rr("desk"),Z2()),n==="phone"&&Up(!0),n==="rescue"&&(Ue.shut.value=1,h1(e.from)),(n==="seven"||n==="both")&&(Ue.shut.value=1,y.phase="end",(n==="seven"?rb:sb)().then(()=>bc(n))),n==="hut"&&z2(e.part).then(()=>{e.part<4&&a1()}),n==="call"&&(rr("desk"),an("lie",{eyes:1}),w.T.lamp=1.35,y.phase="call",y.busy=!0,rn("desk"),$r(),N(.4).then($2)),n==="ask"&&(rr("desk"),w.T.lamp=1.35,y.phase="call",y.busy=!0,rn("desk"),$r(),an("sit",{stare:0}),y.live=!0,N(2.6).then(()=>{c1(),j2()})),n==="truth"&&(y.phase="call",y.busy=!0,w.T.lamp=1.35,rn("desk"),$r(),y.beside=!0,an("stand",{x:Dr[0],z:Dr[1],gain:.72,stare:1}),N(.4).then(Fp)),["wrong","nobody","present"].includes(n)&&uu(n)};var ob=n=>document.querySelector(n);function fu(n){vy(n),pp(n),gg(n),w.expo=pe.bright,A0(n),F0(n),u2(n),B_(n),Z_(n,ee),T_(n,Oe,te,D,gt),i2(n),Qy(n),j_(n),Zv(n),Da(n),Ry(n)}var Op=0,u1=!1;function lb(n){if(u1)return;if(requestAnimationFrame(lb),window.HOLD){Op=n;return}let e=(n-Op)/1e3;if(bt.half&&e<.0265||(Op=n,Bo.on))return;let t=Math.min(.4,e);do{let i=Math.min(.05,t);fu(i),t-=i}while(t>.002);Pn.render(Ze,ee),kv(e)}function mR(){Ys.addEventListener("pointerdown",n=>{dh("input"),n.preventDefault();try{Ys.setPointerCapture(n.pointerId)}catch{}Nd(),dg(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),Ys.addEventListener("pointermove",n=>pg(n.pointerId,n.clientX,n.clientY)),Ys.addEventListener("pointerup",n=>mg(n.pointerId)),Ys.addEventListener("pointercancel",n=>Wa(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>An.ctx&&Nd(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||Dv());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])Ys.addEventListener(n,e=>e.preventDefault(),{passive:!1})}function gR(n){if(n.preventDefault(),u1)return;u1=!0,Wa(),$l(!0);let e=Ov()&&!Ks,t={roll:"roll",night:"roll",call:"bunk",rescue:"road"}[y.phase];ch(e?"The picture stopped.<br>Your place is saved.<br>Tap to go back.":"The picture stopped.<br>Tap to start this chapter again.",()=>{if(!e&&t)try{let i=new URL(location.href);for(let r of["range","roll","bunk","road"])i.searchParams.delete(r);i.searchParams.set(t,""),location.replace(i);return}catch{}location.reload()})}async function xR(){let n=ob("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!Pn.getContext())throw Error("webgl");Sy(),await Promise.all([Pv(r=>t(r*.95)),Yv(),jv(),$v()]),U0(),jy(),X_();let i=innerWidth;addEventListener("resize",()=>{innerWidth!==i&&(i=innerWidth,Wa()),Bl(),hg(),Bo.on&&(A0(0),Pn.render(Ze,ee))}),Bl(),zn.release=()=>Wa(),An.lost=Wy,Y2(async()=>{await Nd(),Ud(pe.sound)}),Mc(),fu(1/60),Pn.compile(Ze,ee);for(let r in te)te[r].userData.v=te[r].visible,te[r].visible=!0;Pn.render(Ze,ee);for(let r in te)te[r].visible=te[r].userData.v;fu(1/60),Pn.render(Ze,ee),t(1),mR(),Ys.addEventListener("webglcontextlost",gR),ob("#load").classList.add("gone"),dh("cover"),requestAnimationFrame(r=>{Op=r,lb(r)}),Qo()}catch(i){console.error(i),ch("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={sgt:ye,bring:Wi,dismiss:Ei,walkTo:Kn,LOG:Vl,folk:Ct,loadFolk:qa,standing:Xa,sitting:Gh,cast:Gt,GAIN:oc,drawRaw:()=>Pn.render(Ze,ee),R:me,boy:gt,poseBoy:_p,armParts:f2,H:T,E:Ge,fist:he,him:D,put:an,headAt:ri,seen:$t,loadHim:Qo,finish:bc,P:ge,headOf:Es,jump:ab,go:mt,turnTo:nt,match:{lay:rr,slide:Vd,carry:t_},hut:{show:Ya,pose:Bi,chest:$o,evening:Rp,recruit:lp},glare:Ve,reach:xn,drop:Zn,G:y,W:w,U:Ue,rig:b,reset:rn,ST:vt,world:z0,obj:te,hand:Pt,cam:ee,perf:bt,clock:ce,touch:xg,saved:pe,save:Yn,play:W,A:An,fig:Oe,lightning:cu,frame:fu,title:Mc,gl:Pn,scene:Ze,async run(n,e=1/30){for(let t=0;t<n;t+=e)fu(e),await 0,await 0,await 0,await 0},draw:()=>Pn.render(Ze,ee)});xR();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
