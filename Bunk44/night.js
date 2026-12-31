(()=>{var Hb=Object.defineProperty;var i1=(n,e)=>{for(var t in e)Hb(n,t,{get:e[t],enumerable:!0})};var I1=0,jp=1,P1=2;var kc=1,L1=2,yl=3,ba=0,Mi=1,pi=2,lo=0,_l=1,ls=2,Qp=3,em=4,D1=5;var co=100,k1=101,N1=102,U1=103,F1=104,O1=200,z1=201,B1=202,V1=203,tm=204,nm=205,H1=206,G1=207,W1=208,q1=209,X1=210,Y1=211,Z1=212,J1=213,K1=214,Tu=0,Au=1,Eu=2,ul=3,Ru=4,Cu=5,Iu=6,Pu=7,im=0,$1=1,j1=2,cs=0,rm=1,sm=2,am=3,om=4,lm=5,cm=6,hm=7;var um=300,Ns=301,wa=302,Nc=303,Uc=304,fl=1e3,es=1001,Lu=1002,mn=1003,ef=1004;var fm=1005;var ti=1006,Q1=1007;var hs=1008;var Wi=1009,dm=1010,pm=1011,bl=1012,tf=1013,Ur=1014,hr=1015,Fr=1016,nf=1017,rf=1018,ho=1020,mm=35902,gm=35899,xm=1021,vm=1022,qi=1023,ns=1026,us=1027,ym=1028,sf=1029,Sa=1030,af=1031;var of=1033,Fc=33776,Oc=33777,zc=33778,Bc=33779,lf=35840,cf=35841,hf=35842,uf=35843,ff=36196,df=37492,pf=37496,mf=37488,gf=37489,Vc=37490,xf=37491,vf=37808,yf=37809,_f=37810,bf=37811,wf=37812,Sf=37813,Mf=37814,Tf=37815,Af=37816,Ef=37817,Rf=37818,Cf=37819,If=37820,Pf=37821,Lf=36492,Df=36494,kf=36495,Nf=36283,Uf=36284,Hc=36285,Ff=36286;var xc=2300,Du=2301,Su=2302,qp=2303,Xp=2400,Yp=2401,Zp=2402;var ex=3200;var _m=0,tx=1,ur="",Vi="srgb",ro="srgb-linear",vc="linear",Kt="srgb";var Mu=7680;var nx=519,ix=512,rx=513,sx=514,bm=515,ax=516,ox=517,wm=518,Sm=519,lx=35044;var Us="300 es",lr=2e3,yc=2001;function Gb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Wb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wb.Float16Array=Float16Array);function qb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _c(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cx(){let n=_c("canvas");return n.style.display="block",n}var r1={},dl=null;function Mm(...n){let e="THREE."+n.shift();dl?dl("log",e,...n):console.log(e,...n)}function hx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ht(...n){n=hx(n);let e="THREE."+n.shift();if(dl)dl("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=hx(n);let e="THREE."+n.shift();if(dl)dl("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ts(...n){let e=n.join(" ");e in r1||(r1[e]=!0,ht(...n))}function ux(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var fx={[Tu]:Tu,[Eu]:Iu,[Ru]:Ru,[ul]:Cu,[Au]:Au,[Iu]:Eu,[Pu]:Pu,[Cu]:ul},is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wp=Math.PI/180,ku=180/Math.PI;function Gc(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fi[n&255]+fi[n>>8&255]+fi[n>>16&255]+fi[n>>24&255]+"-"+fi[e&255]+fi[e>>8&255]+"-"+fi[e>>16&15|64]+fi[e>>24&255]+"-"+fi[t&63|128]+fi[t>>8&255]+"-"+fi[t>>16&255]+fi[t>>24&255]+fi[i&255]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]).toLowerCase()}function Ft(n,e,t){return Math.max(e,Math.min(t,n))}function Xb(n,e){return(n%e+e)%e}function Sp(n,e,t){return(1-t)*n+t*e}function Of(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Tm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Tm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Zb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Tm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Im=class Im{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Im.prototype.isVector2=!0;var Et=Im,Ht=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[a+0],d=s[a+1],p=s[a+2],v=s[a+3];if(f!==v||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*v;m<0&&(h=-h,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),C=Math.sin(S);g=Math.sin(g*S)/C,o=Math.sin(o*S)/C,l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+v*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+v*o;let S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[a],h=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-o*d,e[t+2]=c*p+u*d+o*h-l*f,e[t+3]=u*p-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(s/2),h=l(i/2),d=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pm=class Pm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(s1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(s1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mp.copy(this).projectOnVector(e),this.sub(Mp)}reflect(e){return this.sub(Mp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pm.prototype.isVector3=!0;var H=Pm,Mp=new H,s1=new Ht,Lm=class Lm{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],v=r[0],m=r[3],g=r[6],S=r[1],C=r[4],A=r[7],I=r[2],R=r[5],x=r[8];return s[0]=a*v+o*S+l*I,s[3]=a*m+o*C+l*R,s[6]=a*g+o*A+l*x,s[1]=c*v+u*S+f*I,s[4]=c*m+u*C+f*R,s[7]=c*g+u*A+f*x,s[2]=h*v+d*S+p*I,s[5]=h*m+d*C+p*R,s[8]=h*g+d*A+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*s,d=c*s-a*l,p=t*f+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=h*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tp.makeScale(e,t)),this}rotate(e){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tp.makeRotation(-e)),this}translate(e,t){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lm.prototype.isMatrix3=!0;var ut=Lm,Tp=new ut,a1=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),o1=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jb(){let n={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Kt&&(r.r=Ds(r.r),r.g=Ds(r.g),r.b=Ds(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Kt&&(r.r=hl(r.r),r.g=hl(r.g),r.b=hl(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ur?vc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ro]:{primaries:e,whitePoint:i,transfer:vc,toXYZ:a1,fromXYZ:o1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vi},outputColorSpaceConfig:{drawingBufferColorSpace:Vi}},[Vi]:{primaries:e,whitePoint:i,transfer:Kt,toXYZ:a1,fromXYZ:o1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vi}}}),n}var Pt=Jb();function Ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $o,Nu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$o===void 0&&($o=_c("canvas")),$o.width=e.width,$o.height=e.height;let r=$o.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=$o}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_c("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ds(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ds(t[i]/255)*255):t[i]=Ds(t[i]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kb=0,pl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kb++}),this.uuid=Gc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ap(r[a].image)):s.push(Ap(r[a]))}else s=Ap(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ap(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}var $b=0,Ep=new H,ni=class n extends is{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=es,r=es,s=ti,a=hs,o=qi,l=Wi,c=n.DEFAULT_ANISOTROPY,u=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$b++}),this.uuid=Gc(),this.name="",this.source=new pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ep).x}get height(){return this.source.getSize(Ep).y}get depth(){return this.source.getSize(Ep).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==um)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fl:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Lu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fl:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Lu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=um;ni.DEFAULT_ANISOTROPY=1;var Dm=class Dm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ft(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,A=(d+1)/2,I=(g+1)/2,R=(u+h)/4,x=(f+v)/4,E=(p+m)/4;return C>A&&C>I?C<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(C),r=R/i,s=x/i):A>I?A<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),i=R/r,s=E/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=x/s,r=E/s),this.set(i,r,s,t),this}let S=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(f-v)/S,this.z=(h-u)/S,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this.w=Ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this.w=Ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dm.prototype.isVector4=!0;var ln=Dm,Uu=class extends is{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ln(0,0,e,t),this.scissorTest=!1,this.viewport=new ln(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new ni({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new pl(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends Uu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},bc=class extends ni{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fu=class extends ni{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qu=class Qu{constructor(e,t,i,r,s,a,o,l,c,u,f,h,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,f,h,d,p,v,m)}set(e,t,i,r,s,a,o,l,c,u,f,h,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/jo.setFromMatrixColumn(e,0).length(),s=1/jo.setFromMatrixColumn(e,1).length(),a=1/jo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=a*u,d=a*f,p=o*u,v=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h-v*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=o*u,v=o*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*u,t[4]=v-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-v*f}else if(e.order==="XZY"){let h=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jb,e,Qb)}lookAt(e,t,i){let r=this.elements;return zi.subVectors(e,t),zi.lengthSq()===0&&(zi.z=1),zi.normalize(),ha.crossVectors(i,zi),ha.lengthSq()===0&&(Math.abs(i.z)===1?zi.x+=1e-4:zi.z+=1e-4,zi.normalize(),ha.crossVectors(i,zi)),ha.normalize(),jh.crossVectors(zi,ha),r[0]=ha.x,r[4]=jh.x,r[8]=zi.x,r[1]=ha.y,r[5]=jh.y,r[9]=zi.y,r[2]=ha.z,r[6]=jh.z,r[10]=zi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],v=i[6],m=i[10],g=i[14],S=i[3],C=i[7],A=i[11],I=i[15],R=r[0],x=r[4],E=r[8],z=r[12],U=r[1],B=r[5],j=r[9],L=r[13],O=r[2],q=r[6],$=r[10],X=r[14],re=r[3],W=r[7],oe=r[11],ye=r[15];return s[0]=a*R+o*U+l*O+c*re,s[4]=a*x+o*B+l*q+c*W,s[8]=a*E+o*j+l*$+c*oe,s[12]=a*z+o*L+l*X+c*ye,s[1]=u*R+f*U+h*O+d*re,s[5]=u*x+f*B+h*q+d*W,s[9]=u*E+f*j+h*$+d*oe,s[13]=u*z+f*L+h*X+d*ye,s[2]=p*R+v*U+m*O+g*re,s[6]=p*x+v*B+m*q+g*W,s[10]=p*E+v*j+m*$+g*oe,s[14]=p*z+v*L+m*X+g*ye,s[3]=S*R+C*U+A*O+I*re,s[7]=S*x+C*B+A*q+I*W,s[11]=S*E+C*j+A*$+I*oe,s[15]=S*z+C*L+A*X+I*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],S=l*d-c*h,C=o*d-c*f,A=o*h-l*f,I=a*d-c*u,R=a*h-l*u,x=a*f-o*u;return t*(v*S-m*C+g*A)-i*(p*S-m*I+g*R)+r*(p*C-v*I+g*x)-s*(p*A-v*R+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],S=t*o-i*a,C=t*l-r*a,A=t*c-s*a,I=i*l-r*o,R=i*c-s*o,x=r*c-s*l,E=u*v-f*p,z=u*m-h*p,U=u*g-d*p,B=f*m-h*v,j=f*g-d*v,L=h*g-d*m,O=S*L-C*j+A*B+I*U-R*z+x*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/O;return e[0]=(o*L-l*j+c*B)*q,e[1]=(r*j-i*L-s*B)*q,e[2]=(v*x-m*R+g*I)*q,e[3]=(h*R-f*x-d*I)*q,e[4]=(l*U-a*L-c*z)*q,e[5]=(t*L-r*U+s*z)*q,e[6]=(m*A-p*x-g*C)*q,e[7]=(u*x-h*A+d*C)*q,e[8]=(a*j-o*U+c*E)*q,e[9]=(i*U-t*j-s*E)*q,e[10]=(p*R-v*A+g*S)*q,e[11]=(f*A-u*R-d*S)*q,e[12]=(o*z-a*B-l*E)*q,e[13]=(t*B-i*z+r*E)*q,e[14]=(v*C-p*I-m*S)*q,e[15]=(u*I-f*C+h*S)*q,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,h=s*c,d=s*u,p=s*f,v=a*u,m=a*f,g=o*f,S=l*c,C=l*u,A=l*f,I=i.x,R=i.y,x=i.z;return r[0]=(1-(v+g))*I,r[1]=(d+A)*I,r[2]=(p-C)*I,r[3]=0,r[4]=(d-A)*R,r[5]=(1-(h+g))*R,r[6]=(m+S)*R,r[7]=0,r[8]=(p+C)*x,r[9]=(m-S)*x,r[10]=(1-(h+v))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=jo.set(r[0],r[1],r[2]).length(),o=jo.set(r[4],r[5],r[6]).length(),l=jo.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Pr.copy(this);let c=1/a,u=1/o,f=1/l;return Pr.elements[0]*=c,Pr.elements[1]*=c,Pr.elements[2]*=c,Pr.elements[4]*=u,Pr.elements[5]*=u,Pr.elements[6]*=u,Pr.elements[8]*=f,Pr.elements[9]*=f,Pr.elements[10]*=f,t.setFromRotationMatrix(Pr),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=lr,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),p,v;if(l)p=s/(a-s),v=a*s/(a-s);else if(o===lr)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===yc)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=lr,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r),p,v;if(l)p=1/(a-s),v=a/(a-s);else if(o===lr)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===yc)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Qu.prototype.isMatrix4=!0;var Mt=Qu,jo=new H,Pr=new Mt,jb=new H(0,0,0),Qb=new H(1,1,1),ha=new H,jh=new H,zi=new H,l1=new Mt,c1=new Ht,rs=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return l1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(l1,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return c1.setFromEuler(this),this.setFromQuaternion(c1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ew=0,h1=new H,Qo=new Ht,Rs=new Mt,Qh=new H,dc=new H,tw=new H,nw=new Ht,u1=new H(1,0,0),f1=new H(0,1,0),d1=new H(0,0,1),p1={type:"added"},iw={type:"removed"},el={type:"childadded",child:null},Rp={type:"childremoved",child:null},Cp=!0,Ip=!0,ss=class n extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ew++}),this.uuid=Gc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new rs,i=new Ht,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new ut}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Cp,this.matrixWorldAutoUpdate=Ip,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qo.setFromAxisAngle(e,t),this.quaternion.multiply(Qo),this}rotateOnWorldAxis(e,t){return Qo.setFromAxisAngle(e,t),this.quaternion.premultiply(Qo),this}rotateX(e){return this.rotateOnAxis(u1,e)}rotateY(e){return this.rotateOnAxis(f1,e)}rotateZ(e){return this.rotateOnAxis(d1,e)}translateOnAxis(e,t){return h1.copy(e).applyQuaternion(this.quaternion),this.position.add(h1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(u1,e)}translateY(e){return this.translateOnAxis(f1,e)}translateZ(e){return this.translateOnAxis(d1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qh.copy(e):Qh.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),dc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rs.lookAt(dc,Qh,this.up):Rs.lookAt(Qh,dc,this.up),this.quaternion.setFromRotationMatrix(Rs),r&&(Rs.extractRotation(r.matrixWorld),Qo.setFromRotationMatrix(Rs),this.quaternion.premultiply(Qo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(p1),el.child=e,this.dispatchEvent(el),el.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iw),Rp.child=e,this.dispatchEvent(Rp),Rp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(p1),el.child=e,this.dispatchEvent(el),el.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dc,e,tw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dc,nw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ip}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ip=e}};ss.DEFAULT_UP=new H(0,1,0);var Yn=class extends ss{constructor(){super(),this.isGroup=!0,this.type="Group"}},rw={type:"move"},ml=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rw)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Yn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Lr={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function Pp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Wt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Pt.workingColorSpace){if(e=Xb(e,1),t=Ft(t,0,1),i=Ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Pp(a,s,e+1/3),this.g=Pp(a,s,e),this.b=Pp(a,s,e-1/3)}return Pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Vi){function i(s){s!==void 0&&parseFloat(s)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vi){let i=dx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}copyLinearToSRGB(e){return this.r=hl(e.r),this.g=hl(e.g),this.b=hl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vi){return Pt.workingToColorSpace(di.copy(this),e),Math.round(Ft(di.r*255,0,255))*65536+Math.round(Ft(di.g*255,0,255))*256+Math.round(Ft(di.b*255,0,255))}getHexString(e=Vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(di.copy(this),t);let i=di.r,r=di.g,s=di.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=Vi){Pt.workingToColorSpace(di.copy(this),e);let t=di.r,i=di.g,r=di.b;return e!==Vi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Lr),this.setHSL(Lr.h+e,Lr.s+t,Lr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Lr),e.getHSL(Qa),Lr.s===0&&(Lr.h=Qa.h),Qa.s===0&&(Qa.h=Lr.h);let i=Sp(Lr.h,Qa.h,t),r=Sp(Lr.s,Qa.s,t),s=Sp(Lr.l,Qa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new Wt;Wt.NAMES=dx;var wc=class extends ss{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dr=new H,Cs=new H,Lp=new H,Is=new H,tl=new H,nl=new H,m1=new H,Dp=new H,kp=new H,Np=new H,Up=new ln,Fp=new ln,Op=new ln,Sc=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Dr.subVectors(e,t),r.cross(Dr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Dr.subVectors(r,t),Cs.subVectors(i,t),Lp.subVectors(e,t);let a=Dr.dot(Dr),o=Dr.dot(Cs),l=Dr.dot(Lp),c=Cs.dot(Cs),u=Cs.dot(Lp),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Is)===null?!1:Is.x>=0&&Is.y>=0&&Is.x+Is.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Is.x),l.addScaledVector(a,Is.y),l.addScaledVector(o,Is.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Up.setScalar(0),Fp.setScalar(0),Op.setScalar(0),Up.fromBufferAttribute(e,t),Fp.fromBufferAttribute(e,i),Op.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Up,s.x),a.addScaledVector(Fp,s.y),a.addScaledVector(Op,s.z),a}static isFrontFacing(e,t,i,r){return Dr.subVectors(i,t),Cs.subVectors(e,t),Dr.cross(Cs).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dr.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),Dr.cross(Cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;tl.subVectors(r,i),nl.subVectors(s,i),Dp.subVectors(e,i);let l=tl.dot(Dp),c=nl.dot(Dp);if(l<=0&&c<=0)return t.copy(i);kp.subVectors(e,r);let u=tl.dot(kp),f=nl.dot(kp);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(tl,a);Np.subVectors(e,s);let d=tl.dot(Np),p=nl.dot(Np);if(p>=0&&d<=p)return t.copy(s);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(nl,o);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return m1.subVectors(s,r),o=(f-u)/(f-u+(d-p)),t.copy(r).addScaledVector(m1,o);let g=1/(m+v+h);return a=v*g,o=h*g,t.copy(i).addScaledVector(tl,a).addScaledVector(nl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ma=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(kr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(kr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=kr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kr):kr.fromBufferAttribute(s,a),kr.applyMatrix4(e.matrixWorld),this.expandByPoint(kr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eu.copy(i.boundingBox)),eu.applyMatrix4(e.matrixWorld),this.union(eu)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,kr),kr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pc),tu.subVectors(this.max,pc),il.subVectors(e.a,pc),rl.subVectors(e.b,pc),sl.subVectors(e.c,pc),!zp(sw,il,rl,sl,tu)))return!1;ua.subVectors(rl,il),fa.subVectors(sl,rl),eo.subVectors(il,sl);let t=[0,-ua.z,ua.y,0,-fa.z,fa.y,0,-eo.z,eo.y,ua.z,0,-ua.x,fa.z,0,-fa.x,eo.z,0,-eo.x,-ua.y,ua.x,0,-fa.y,fa.x,0,-eo.y,eo.x,0];return zp(t,il,rl,sl,tu)?(nu.crossVectors(ua,fa),t=[nu.x,nu.y,nu.z],zp(t,il,rl,sl,tu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ps=[new H,new H,new H,new H,new H,new H,new H,new H],kr=new H,eu=new ma,il=new H,rl=new H,sl=new H,ua=new H,fa=new H,eo=new H,pc=new H,tu=new H,nu=new H,to=new H,sw=[1,0,0,0,1,0,0,0,1];function zp(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){to.fromArray(n,s);let o=r.x*Math.abs(to.x)+r.y*Math.abs(to.y)+r.z*Math.abs(to.z),l=e.dot(to),c=t.dot(to),u=i.dot(to);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ln=new H,iu=new Et,aw=0,Vt=class extends is{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:aw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=lx,this.updateRanges=[],this.gpuType=hr,this.version=0,this._normalizationScale=e!==void 0?Tm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)iu.fromBufferAttribute(this,t),iu.applyMatrix3(e),this.setXY(t,iu.x,iu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix3(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yb(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zb(e,this.array)}};var Mc=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Tc=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var cr=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},ow=new ma,mc=new H,Bp=new H,gl=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ow.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mc.subVectors(e,this.center);let t=mc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(mc,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mc.copy(e.center).add(Bp)),this.expandByPoint(mc.copy(e.center).sub(Bp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lw=0,or=new Mt,Vp=new ss,al=new H,Bi=new ma,gc=new ma,jr=new H,ru=new H,su=new H,Di=class n extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lw++}),this.uuid=Gc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gb(e)?Tc:Mc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ut().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return or.makeRotationFromQuaternion(e),this.applyMatrix4(or),this}rotateX(e){return or.makeRotationX(e),this.applyMatrix4(or),this}rotateY(e){return or.makeRotationY(e),this.applyMatrix4(or),this}rotateZ(e){return or.makeRotationZ(e),this.applyMatrix4(or),this}translate(e,t,i){return or.makeTranslation(e,t,i),this.applyMatrix4(or),this}scale(e,t,i){return or.makeScale(e,t,i),this.applyMatrix4(or),this}lookAt(e){return Vp.lookAt(e),Vp.updateMatrix(),this.applyMatrix4(Vp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(al).negate(),this.translate(al.x,al.y,al.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new cr(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ma);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Bi.setFromBufferAttribute(s),this.morphTargetsRelative?(ru.addVectors(this.boundingBox.min,Bi.min),su.addVectors(this.boundingBox.max,Bi.max),this.boundingBox.expandByPoint(ru),this.boundingBox.expandByPoint(su)):(this.boundingBox.expandByPoint(Bi.min),this.boundingBox.expandByPoint(Bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Bi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];gc.setFromBufferAttribute(o),this.morphTargetsRelative?(ru.addVectors(Bi.min,gc.min),su.addVectors(Bi.max,gc.max),Bi.expandByPoint(ru),Bi.expandByPoint(su)):(Bi.expandByPoint(gc.min),Bi.expandByPoint(gc.max))}Bi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)jr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(jr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)jr.fromBufferAttribute(o,c),l&&(al.fromBufferAttribute(e,c),jr.add(al)),r=Math.max(r,i.distanceToSquared(jr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new H,l[z]=new H;let u=new H,f=new H,h=new H,d=new Et,p=new Et,v=new Et,m=new H,g=new H;function S(z,U,B){c[z]=c[U]=c[B]=1,u.fromBufferAttribute(i,z),f.fromBufferAttribute(i,U),h.fromBufferAttribute(i,B),d.fromBufferAttribute(s,z),p.fromBufferAttribute(s,U),v.fromBufferAttribute(s,B),f.sub(u),h.sub(u),p.sub(d),v.sub(d);let j=1/(p.x*v.y-v.x*p.y);isFinite(j)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(j),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(j),o[z].add(m),o[U].add(m),o[B].add(m),l[z].add(g),l[U].add(g),l[B].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let z=0,U=C.length;z<U;++z){let B=C[z],j=B.start,L=B.count;for(let O=j,q=Math.min(e.count,j+L);O<q;O+=3)S(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let A=new H,I=new H,R=new H,x=new H;function E(z){R.fromBufferAttribute(r,z),x.copy(R);let U=o[z];A.copy(U),A.sub(R.multiplyScalar(R.dot(U))).normalize(),A.lengthSq()===0&&(Math.abs(x.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(x,A).normalize()),I.crossVectors(x,U);let j=I.dot(l[z])<0?-1:1;a.setXYZW(z,A.x,A.y,A.z,j)}for(let z=0,U=i.count;z<U;++z)c[z]&&E(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new H,s=new H,a=new H,o=new H,l=new H,c=new H,u=new H,f=new H;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jr.fromBufferAttribute(e,t),jr.normalize(),e.setXYZ(t,jr.x,jr.y,jr.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new Vt(h,u,f)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hp=new H,cw=new H,hw=new ut,Nr=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Hp.subVectors(i,t).cross(cw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Hp),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||hw.getNormalMatrix(e),r=this.coplanarPoint(Hp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},uw=0,so=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uw++}),this.uuid=Gc(),this.name="",this.type="Material",this.blending=_l,this.side=ba,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tm,this.blendDst=nm,this.blendEquation=co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=ul,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mu,this.stencilZFail=Mu,this.stencilZPass=Mu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Nr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Et().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ls=new H,Gp=new H,au=new H,ou=new H,Ac=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ls.copy(this.origin).addScaledVector(this.direction,t),Ls.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Gp.copy(e).add(t).multiplyScalar(.5),au.copy(t).sub(e).normalize(),ou.copy(this.origin).sub(Gp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(au),o=ou.dot(this.direction),l=-ou.dot(au),c=ou.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=s*u,f>=0)if(h>=-p)if(h<=p){let v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Gp).addScaledVector(au,h),d}intersectSphere(e,t){if(e.radius<0)return null;Ls.subVectors(e.center,this.origin);let i=Ls.dot(this.direction),r=Ls.dot(Ls)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ls)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=i.x-a.x,S=i.y-a.y,C=i.z-a.z,A=Math.abs(l),I=Math.abs(c),R=Math.abs(u),x,E,z,U,B,j,L,O,q,$,X,re;if(A>=I&&A>=R?(z=l,j=f,q=p,re=g,l>=0?(x=c,E=u,U=h,B=d,L=v,O=m,$=S,X=C):(x=u,E=c,U=d,B=h,L=m,O=v,$=C,X=S)):I>=R?(z=c,j=h,q=v,re=S,c>=0?(x=u,E=l,U=d,B=f,L=m,O=p,$=C,X=g):(x=l,E=u,U=f,B=d,L=p,O=m,$=g,X=C)):(z=u,j=d,q=m,re=C,u>=0?(x=l,E=c,U=f,B=h,L=p,O=v,$=g,X=S):(x=c,E=l,U=h,B=f,L=v,O=p,$=S,X=g)),z===0)return null;let W=x/z,oe=E/z,ye=1/z,Re=U-W*j,lt=B-oe*j,ne=L-W*q,_e=O-oe*q,Oe=$-W*re,Le=X-oe*re,xe=Oe*_e-Le*ne,nt=Re*Le-lt*Oe,yn=ne*lt-_e*Re;if(r){if(xe<0||nt<0||yn<0)return null}else if((xe<0||nt<0||yn<0)&&(xe>0||nt>0||yn>0))return null;let tt=xe+nt+yn;if(tt===0)return null;let qt=ye*(xe*j+nt*q+yn*re);return(tt>0?qt<0:qt>0)?null:this.at(qt/tt,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ao=class extends so{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=im,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},g1=new Mt,no=new Ac,lu=new gl,x1=new H,cu=new H,hu=new H,uu=new H,v1=new H,y1=new H,_1=new H,fu=new Et,du=new Et,pu=new Et,Wp=new ln,mu=new ln,b1=new H,gu=new H,ze=class extends ss{constructor(e=new Di,t=new ao){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){mu.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Wp.fromBufferAttribute(a[c],t),o?mu.addScaledVector(Wp,f):mu.addScaledVector(Wp.sub(i),f))}i.add(mu)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lu.copy(i.boundingSphere),lu.applyMatrix4(s),no.copy(e.ray).recast(e.near),!(lu.containsPoint(no.origin)===!1&&(no.intersectSphere(lu,x1)===null||no.origin.distanceToSquared(x1)>(e.far-e.near)**2))&&(g1.copy(s).invert(),no.copy(e.ray).applyMatrix4(g1),!(i.boundingBox!==null&&no.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,no)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],S=Math.max(m.start,d.start),C=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let A=S,I=C;A<I;A+=3){let R=o.getX(A),x=o.getX(A+1),E=o.getX(A+2);r=xu(this,g,e,i,c,u,f,R,x,E),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let S=o.getX(m),C=o.getX(m+1),A=o.getX(m+2);r=xu(this,a,e,i,c,u,f,S,C,A),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],S=Math.max(m.start,d.start),C=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let A=S,I=C;A<I;A+=3){let R=A,x=A+1,E=A+2;r=xu(this,g,e,i,c,u,f,R,x,E),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let S=m,C=m+1,A=m+2;r=xu(this,a,e,i,c,u,f,S,C,A),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function fw(n,e,t,i,r,s,a,o){let l;if(e.side===Mi?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ba,o),l===null)return null;gu.copy(o),gu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(gu);return c<t.near||c>t.far?null:{distance:c,point:gu.clone(),object:n}}function xu(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,cu),n.getVertexAttribute("position",l,hu),n.getVertexAttribute("position",c,uu);let u=fw(n,e,t,i,cu,hu,uu,b1);if(u){let f=new H;Sc.getBarycoord(b1,cu,hu,uu,f),r&&(n.getVertexAttribute("uv",o,fu),n.getVertexAttribute("uv",l,du),n.getVertexAttribute("uv",c,pu),u.uv=new Et().addScaledVector(fu,f.x).addScaledVector(du,f.y).addScaledVector(pu,f.z)),s&&(n.getVertexAttribute("uv1",o,fu),n.getVertexAttribute("uv1",l,du),n.getVertexAttribute("uv1",c,pu),u.uv1=new Et().addScaledVector(fu,f.x).addScaledVector(du,f.y).addScaledVector(pu,f.z)),a&&(n.getVertexAttribute("normal",o,v1),n.getVertexAttribute("normal",l,y1),n.getVertexAttribute("normal",c,_1),u.normal=new H().addScaledVector(v1,f.x).addScaledVector(y1,f.y).addScaledVector(_1,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new H,materialIndex:0};Sc.getNormal(cu,hu,uu,h.normal),u.face=h,u.barycoord=f}return u}var xl=class extends ni{constructor(e=null,t=1,i=1,r,s,a,o,l,c=mn,u=mn,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var io=new gl,dw=new Et(.5,.5),vu=new H,oo=class{constructor(e=new Nr,t=new Nr,i=new Nr,r=new Nr,s=new Nr,a=new Nr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=lr,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],p=s[8],v=s[9],m=s[10],g=s[11],S=s[12],C=s[13],A=s[14],I=s[15];if(r[0].setComponents(c-a,d-u,g-p,I-S).normalize(),r[1].setComponents(c+a,d+u,g+p,I+S).normalize(),r[2].setComponents(c+o,d+f,g+v,I+C).normalize(),r[3].setComponents(c-o,d-f,g-v,I-C).normalize(),i)r[4].setComponents(l,h,m,A).normalize(),r[5].setComponents(c-l,d-h,g-m,I-A).normalize();else if(r[4].setComponents(c-l,d-h,g-m,I-A).normalize(),t===lr)r[5].setComponents(c+l,d+h,g+m,I+A).normalize();else if(t===yc)r[5].setComponents(l,h,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),io.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),io.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(io)}intersectsSprite(e){io.center.set(0,0,0);let t=dw.distanceTo(e.center);return io.radius=.7071067811865476+t,io.applyMatrix4(e.matrixWorld),this.intersectsSphere(io)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(vu.x=r.normal.x>0?e.max.x:e.min.x,vu.y=r.normal.y>0?e.max.y:e.min.y,vu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},w1=new Mt,Ou=class n{constructor(){this.coordinateSystem=lr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];w1.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new oo),i[r].setFromProjectionMatrix(w1,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new oo),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ec=class extends ni{constructor(e=[],t=Ns,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ga=class extends ni{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ks=class extends ni{constructor(e,t,i=Ur,r,s,a,o=mn,l=mn,c,u=ns,f=1){if(u!==ns&&u!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rc=class extends ks{constructor(e,t=Ur,i=Ns,r,s,a=mn,o=mn,l,c=ns){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cc=class extends ni{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xa=class n extends Di{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new cr(c,3)),this.setAttribute("normal",new cr(u,3)),this.setAttribute("uv",new cr(f,2));function p(v,m,g,S,C,A,I,R,x,E,z){let U=A/x,B=I/E,j=A/2,L=I/2,O=R/2,q=x+1,$=E+1,X=0,re=0,W=new H;for(let oe=0;oe<$;oe++){let ye=oe*B-L;for(let Re=0;Re<q;Re++){let lt=Re*U-j;W[v]=lt*S,W[m]=ye*C,W[g]=O,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[g]=R>0?1:-1,u.push(W.x,W.y,W.z),f.push(Re/x),f.push(1-oe/E),X+=1}}for(let oe=0;oe<E;oe++)for(let ye=0;ye<x;ye++){let Re=h+ye+q*oe,lt=h+ye+q*(oe+1),ne=h+(ye+1)+q*(oe+1),_e=h+(ye+1)+q*oe;l.push(Re,lt,_e),l.push(lt,ne,_e),re+=6}o.addGroup(d,re,z),d+=re,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ic=class n extends Di{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let S=g*h-a;for(let C=0;C<c;C++){let A=C*f-s;p.push(A,-S,0),v.push(0,0,1),m.push(C/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let C=S+c*g,A=S+c*(g+1),I=S+1+c*(g+1),R=S+1+c*g;d.push(C,A,R),d.push(A,I,R)}this.setIndex(d),this.setAttribute("position",new cr(p,3)),this.setAttribute("normal",new cr(v,3)),this.setAttribute("uv",new cr(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function uo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(S1(r))r.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(S1(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function mi(n){let e={};for(let t=0;t<n.length;t++){let i=uo(n[t]);for(let r in i)e[r]=i[r]}return e}function S1(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function pw(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Am(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var px={clone:uo,merge:mi},mw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,as=class extends so{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mw,this.fragmentShader=gw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=pw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Et().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new ln().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ut().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Mt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},os=class extends as{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zu=class extends so{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ex,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bu=class extends so{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ol(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function yu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var va=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vu=class extends va{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xp,endingEnd:Xp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yp:s=e,o=2*t-i;break;case Zp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yp:a=e,l=2*i-t;break;case Zp:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),v=p*p,m=v*p,g=-h*m+2*h*v-h*p,S=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,C=(-1-d)*m+(1.5+d)*v+.5*p,A=d*m-d*v;for(let I=0;I!==o;++I)s[I]=g*a[u+I]+S*a[c+I]+C*a[l+I]+A*a[f+I];return s}},Hu=class extends va{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),f=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*f+a[l+h]*u;return s}},Gu=class extends va{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wu=class extends va{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-t)/(r-t),v=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*v+a[l+m]*p;return s}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*h+p*2,S=f[g],C=f[g+1],A=e*h+p*2,I=u[A],R=u[A+1],x=vw(i,t,S,I,r);s[p]=mx(x,v,C,R,m)}return s}};function mx(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function xw(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function vw(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=mx(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=xw(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Gi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ol(t,this.TimeBufferType),this.values=ol(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ol(e.times,Array),values:ol(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),yu(e.settings)&&(i.settings={inTangents:ol(e.settings.inTangents,Array),outTangents:ol(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xc:t=this.InterpolantFactoryMethodDiscrete;break;case Du:t=this.InterpolantFactoryMethodLinear;break;case Su:t=this.InterpolantFactoryMethodSmooth;break;case qp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ht("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xc;case this.InterpolantFactoryMethodLinear:return Du;case this.InterpolantFactoryMethodSmooth:return Su;case this.InterpolantFactoryMethodBezier:return qp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;yu(this.settings)&&(M1(this.settings.inTangents,e),M1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;yu(this.settings)&&(T1(this.settings.inTangents,e),T1(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){it("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&qb(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Su,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let v=t[f+p];if(v!==t[h+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,yu(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function M1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function T1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Gi.prototype.ValueTypeName="";Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=Du;var ya=class extends Gi{constructor(e,t,i){super(e,t,i)}};ya.prototype.ValueTypeName="bool";ya.prototype.ValueBufferType=Array;ya.prototype.DefaultInterpolation=xc;ya.prototype.InterpolantFactoryMethodLinear=void 0;ya.prototype.InterpolantFactoryMethodSmooth=void 0;var qu=class extends Gi{constructor(e,t,i,r){super(e,t,i,r)}};qu.prototype.ValueTypeName="color";var Xu=class extends Gi{constructor(e,t,i,r){super(e,t,i,r)}};Xu.prototype.ValueTypeName="number";var Yu=class extends va{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ht.slerpFlat(s,0,a,c-o,a,c,l);return s}},Pc=class extends Gi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Yu(this.times,this.values,this.getValueSize(),e)}};Pc.prototype.ValueTypeName="quaternion";Pc.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Gi{constructor(e,t,i){super(e,t,i)}};_a.prototype.ValueTypeName="string";_a.prototype.ValueBufferType=Array;_a.prototype.DefaultInterpolation=xc;_a.prototype.InterpolantFactoryMethodLinear=void 0;_a.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class extends Gi{constructor(e,t,i,r){super(e,t,i,r)}};Zu.prototype.ValueTypeName="vector";var Ju=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gx=new Ju,Ku=class{constructor(e){this.manager=e!==void 0?e:gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ku.DEFAULT_MATERIAL_NAME="__DEFAULT";var _u=new H,bu=new Ht,Qr=new H,Lc=class extends ss{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=lr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_u,bu,Qr),Qr.x===1&&Qr.y===1&&Qr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_u,bu,Qr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(_u,bu,Qr),Qr.x===1&&Qr.y===1&&Qr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_u,bu,Qr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},da=new H,A1=new Et,E1=new Et,Si=class extends Lc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ku*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ku*2*Math.atan(Math.tan(wp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){da.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(da.x,da.y).multiplyScalar(-e/da.z),da.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(da.x,da.y).multiplyScalar(-e/da.z)}getViewSize(e,t){return this.getViewBounds(e,A1,E1),t.subVectors(E1,A1)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wp*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var $u=class extends Lc{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ll=-90,cl=1,vl=class extends ss{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Si(ll,cl,e,t);r.layers=this.layers,this.add(r);let s=new Si(ll,cl,e,t);s.layers=this.layers,this.add(s);let a=new Si(ll,cl,e,t);a.layers=this.layers,this.add(a);let o=new Si(ll,cl,e,t);o.layers=this.layers,this.add(o);let l=new Si(ll,cl,e,t);l.layers=this.layers,this.add(l);let c=new Si(ll,cl,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===lr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ju=class extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Em="\\[\\]\\.:\\/",yw=new RegExp("["+Em+"]","g"),Rm="[^"+Em+"]",_w="[^"+Em.replace("\\.","")+"]",bw=/((?:WC+[\/:])*)/.source.replace("WC",Rm),ww=/(WCOD+)?/.source.replace("WCOD",_w),Sw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rm),Mw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rm),Tw=new RegExp("^"+bw+ww+Sw+Mw+"$"),Aw=["material","materials","bones","map"],wu=["__proto__","constructor","prototype"],Jp=class{constructor(e,t,i){let r=i||on.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},on=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yw,"")}static parseTrackName(e){let t=Tw.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Aw.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(wu.includes(i)||wu.includes(t.objectIndex)||wu.includes(r)||wu.includes(s)){it("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){it("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=Jp;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F5=new Float32Array(1);var R1=new Mt,Dc=class{constructor(e,t,i=0,r=1/0){this.ray=new Ac(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return R1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(R1),this}intersectObject(e,t=!0,i=[]){return Kp(e,this,i,t),i.sort(C1),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Kp(e[r],this,i,t);return i.sort(C1),i}};function C1(n,e){return n.distance-e.distance}function Kp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Kp(s[a],e,t,!0)}}var km=class km{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};km.prototype.isMatrix2=!0;var $p=km;function Cm(n,e,t,i){let r=Ew(i);switch(t){case xm:return n*e;case ym:return n*e/r.components*r.byteLength;case sf:return n*e/r.components*r.byteLength;case Sa:return n*e*2/r.components*r.byteLength;case af:return n*e*2/r.components*r.byteLength;case vm:return n*e*3/r.components*r.byteLength;case qi:return n*e*4/r.components*r.byteLength;case of:return n*e*4/r.components*r.byteLength;case Fc:case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zc:case Bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cf:case uf:return Math.max(n,16)*Math.max(e,8)/4;case lf:case hf:return Math.max(n,8)*Math.max(e,8)/2;case ff:case df:case mf:case gf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pf:case Vc:case xf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _f:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Af:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ef:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Rf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Cf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case If:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Pf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Lf:case Df:case kf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Nf:case Uf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Hc:case Ff:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ew(n){switch(n){case Wi:case dm:return{byteLength:1,components:1};case bl:case pm:case Fr:return{byteLength:2,components:1};case nf:case rf:return{byteLength:2,components:4};case Ur:case tf:case hr:return{byteLength:4,components:1};case mm:case gm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ox(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Cw(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let p=1;p<h.length;p++){let v=h[d],m=h[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,v=h.length;p<v;p++){let m=h[p];n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var Iw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pw=`#ifdef USE_ALPHAHASH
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
#endif`,Lw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uw=`#ifdef USE_AOMAP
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
#endif`,Fw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ow=`#ifdef USE_BATCHING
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
#endif`,zw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gw=`#ifdef USE_IRIDESCENCE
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
#endif`,Ww=`#ifdef USE_BUMPMAP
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
#endif`,qw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$w=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qw=`#define PI 3.141592653589793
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
} // validated`,e2=`vec3 transformedNormal = objectNormal;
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
#endif`,t2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s2="gl_FragColor = linearToOutputTexel( gl_FragColor );",a2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o2=`#ifdef USE_ENVMAP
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
#endif`,l2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c2=`#ifdef USE_ENVMAP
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
#endif`,h2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u2=`#ifdef USE_ENVMAP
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
#endif`,f2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g2=`#ifdef USE_GRADIENTMAP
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
}`,x2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,b2=`#ifdef USE_ANISOTROPY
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
#endif`,w2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A2=`PhysicalMaterial material;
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
#endif`,E2=`uniform sampler2D dfgLUT;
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
}`,R2=`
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
#endif`,C2=`#if defined( RE_IndirectDiffuse )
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
#endif`,I2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,L2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z2=`#if defined( USE_POINTS_UV )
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
#endif`,B2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G2=`#if defined( USE_MORPHCOLORS )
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
#endif`,W2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q2=`#ifdef USE_MORPHTARGETS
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
#endif`,X2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j2=`#ifdef USE_NORMALMAP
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
#endif`,Q2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pS=`float getShadowMask() {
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
}`,mS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gS=`#ifdef USE_SKINNING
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
#endif`,xS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vS=`#ifdef USE_SKINNING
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
#endif`,yS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_S=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,SS=`#ifdef USE_TRANSMISSION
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
#endif`,MS=`#ifdef USE_TRANSMISSION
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,CS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IS=`uniform sampler2D t2D;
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LS=`uniform float backgroundBlurriness;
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
}`,DS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NS=`#include <common>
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
}`,US=`#if DEPTH_PACKING == 3200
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
}`,FS=`#define DISTANCE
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
}`,OS=`#define DISTANCE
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
}`,zS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,BS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VS=`uniform float scale;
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
}`,HS=`uniform vec3 diffuse;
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
}`,GS=`#include <common>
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
}`,WS=`uniform vec3 diffuse;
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
}`,qS=`#define LAMBERT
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
}`,XS=`#define LAMBERT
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
}`,YS=`#define MATCAP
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
}`,ZS=`#define MATCAP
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
}`,JS=`#define NORMAL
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
}`,KS=`#define NORMAL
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
}`,$S=`#define PHONG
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
}`,jS=`#define PHONG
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
}`,QS=`#define STANDARD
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
}`,eM=`#define STANDARD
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
}`,tM=`#define TOON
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
}`,nM=`#define TOON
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
}`,iM=`uniform float size;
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
}`,rM=`uniform vec3 diffuse;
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
}`,sM=`#include <common>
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
}`,aM=`uniform vec3 color;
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
}`,oM=`uniform float rotation;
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
}`,lM=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Iw,alphahash_pars_fragment:Pw,alphamap_fragment:Lw,alphamap_pars_fragment:Dw,alphatest_fragment:kw,alphatest_pars_fragment:Nw,aomap_fragment:Uw,aomap_pars_fragment:Fw,batching_pars_vertex:Ow,batching_vertex:zw,begin_vertex:Bw,beginnormal_vertex:Vw,bsdfs:Hw,iridescence_fragment:Gw,bumpmap_pars_fragment:Ww,clipping_planes_fragment:qw,clipping_planes_pars_fragment:Xw,clipping_planes_pars_vertex:Yw,clipping_planes_vertex:Zw,color_fragment:Jw,color_pars_fragment:Kw,color_pars_vertex:$w,color_vertex:jw,common:Qw,defaultnormal_vertex:e2,displacementmap_pars_vertex:t2,displacementmap_vertex:n2,emissivemap_fragment:i2,emissivemap_pars_fragment:r2,colorspace_fragment:s2,colorspace_pars_fragment:a2,envmap_fragment:o2,envmap_common_pars_fragment:l2,envmap_pars_fragment:c2,envmap_pars_vertex:h2,envmap_physical_pars_fragment:b2,envmap_vertex:u2,fog_vertex:f2,fog_pars_vertex:d2,fog_fragment:p2,fog_pars_fragment:m2,gradientmap_pars_fragment:g2,lightmap_pars_fragment:x2,lights_lambert_fragment:v2,lights_lambert_pars_fragment:y2,lights_pars_begin:_2,lights_toon_fragment:w2,lights_toon_pars_fragment:S2,lights_phong_fragment:M2,lights_phong_pars_fragment:T2,lights_physical_fragment:A2,lights_physical_pars_fragment:E2,lights_fragment_begin:R2,lights_fragment_maps:C2,lights_fragment_end:I2,lightprobes_pars_fragment:P2,logdepthbuf_fragment:L2,logdepthbuf_pars_fragment:D2,logdepthbuf_pars_vertex:k2,logdepthbuf_vertex:N2,map_fragment:U2,map_pars_fragment:F2,map_particle_fragment:O2,map_particle_pars_fragment:z2,metalnessmap_fragment:B2,metalnessmap_pars_fragment:V2,morphinstance_vertex:H2,morphcolor_vertex:G2,morphnormal_vertex:W2,morphtarget_pars_vertex:q2,morphtarget_vertex:X2,normal_fragment_begin:Y2,normal_fragment_maps:Z2,normal_pars_fragment:J2,normal_pars_vertex:K2,normal_vertex:$2,normalmap_pars_fragment:j2,clearcoat_normal_fragment_begin:Q2,clearcoat_normal_fragment_maps:eS,clearcoat_pars_fragment:tS,iridescence_pars_fragment:nS,opaque_fragment:iS,packing:rS,premultiplied_alpha_fragment:sS,project_vertex:aS,dithering_fragment:oS,dithering_pars_fragment:lS,roughnessmap_fragment:cS,roughnessmap_pars_fragment:hS,shadowmap_pars_fragment:uS,shadowmap_pars_vertex:fS,shadowmap_vertex:dS,shadowmask_pars_fragment:pS,skinbase_vertex:mS,skinning_pars_vertex:gS,skinning_vertex:xS,skinnormal_vertex:vS,specularmap_fragment:yS,specularmap_pars_fragment:_S,tonemapping_fragment:bS,tonemapping_pars_fragment:wS,transmission_fragment:SS,transmission_pars_fragment:MS,uv_pars_fragment:TS,uv_pars_vertex:AS,uv_vertex:ES,worldpos_vertex:RS,background_vert:CS,background_frag:IS,backgroundCube_vert:PS,backgroundCube_frag:LS,cube_vert:DS,cube_frag:kS,depth_vert:NS,depth_frag:US,distance_vert:FS,distance_frag:OS,equirect_vert:zS,equirect_frag:BS,linedashed_vert:VS,linedashed_frag:HS,meshbasic_vert:GS,meshbasic_frag:WS,meshlambert_vert:qS,meshlambert_frag:XS,meshmatcap_vert:YS,meshmatcap_frag:ZS,meshnormal_vert:JS,meshnormal_frag:KS,meshphong_vert:$S,meshphong_frag:jS,meshphysical_vert:QS,meshphysical_frag:eM,meshtoon_vert:tM,meshtoon_frag:nM,points_vert:iM,points_frag:rM,shadow_vert:sM,shadow_frag:aM,sprite_vert:oM,sprite_frag:lM},Xc=class extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ec(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xa(5,5,5),s=new as({name:"CubemapFromEquirect",uniforms:uo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mi,blending:lo});s.uniforms.tEquirect.value=t;let a=new ze(r,s),o=t.minFilter;return t.minFilter===hs&&(t.minFilter=ti),new vl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Vf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vl(1,10,null),this._boxMesh=new ze(new xa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ns||e.mapping===wa?(this._cubemapMaterial===null&&(this._cubemapMaterial=vx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hf(n,e,t){return new Xc(n,{minFilter:hs,generateMipmaps:e,type:Fr,colorSpace:ro,depthBuffer:t})}function Sl(n,e,t){return new as({name:n,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:Mi,blending:lo,depthTest:!1,depthWrite:!1})}function xx(n){return Sl(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vx(n){return Sl(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cM=256,yx=256,hM=512,Fm=class{constructor(e){this._cubeMapGenerator=new Vf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Of(6/s),16),cM),o=Math.min(2*a,yx),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Hf(a,!1,!1),i.texture.minFilter=ti);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=uM());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Ns||e.mapping===wa?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Of(r),yx),hM);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hf(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function uM(){return Sl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ue={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ds={basic:{uniforms:mi([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:mi([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:mi([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:mi([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:mi([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:mi([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:mi([Ue.points,Ue.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:mi([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:mi([Ue.common,Ue.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:mi([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:mi([Ue.sprite,Ue.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:mi([Ue.common,Ue.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:mi([Ue.lights,Ue.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};ds.physical={uniforms:mi([ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var zf={r:0,b:0,g:0},fM=new Mt,zx=new ut;zx.set(-1,0,0,0,1,0,0,0,1);function dM(n,e,t,i,r,s){let a=new Wt(0),o=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function v(I){let R=I.isScene===!0?I.background:null;if(R&&R.isTexture){let x=R.mapping;(x===Ns||x===wa||x===Nc||x===Uc)&&I.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=m(I):R=e.get(R)}return R}function m(I){let R=I.background,x=d.get(I);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(I,x));let E=I.backgroundBlurriness;if(x.texture!==R||x.version!==R.pmremVersion||x.blurriness!==E){let z=R.image;if(!(z&&(R.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;p===null&&(p=new Fm(n)),x.renderTarget=p.fromTexture(R,E,x.renderTarget),x.texture!==R&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),R.addEventListener("dispose",x.onTextureDispose),x.texture=R),x.version=R.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function g(I){let R=!1,x=v(I);x===null?C(a,o):x&&x.isColor&&(C(x,1),R=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(I,R){let x=v(R);x&&x.isCubeTexture?(c===void 0&&(c=new ze(new xa(1,1,1),new as({name:"BackgroundCubeMaterial",uniforms:uo(ds.backgroundCube.uniforms),vertexShader:ds.backgroundCube.vertexShader,fragmentShader:ds.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,z,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fM.makeRotationFromEuler(R.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zx),c.material.toneMapped=Pt.getTransfer(x.colorSpace)!==Kt,(u!==x||f!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ze(new Ic(2,2),new as({name:"BackgroundMaterial",uniforms:uo(ds.background.uniforms),vertexShader:ds.background.vertexShader,fragmentShader:ds.background.fragmentShader,side:ba,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(x.colorSpace)!==Kt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=n.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function C(I,R){I.getRGB(zf,Am(n)),t.buffers.color.setClear(zf.r,zf.g,zf.b,R,s)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(I,R=1){a.set(I),o=R,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,C(a,o)},render:g,addToRenderList:S,dispose:A}}function pM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,a=!1;function o(B,j,L,O,q){let $=!1,X=f(B,O,L,j);s!==X&&(s=X,c(s.object)),$=d(B,O,L,q),$&&p(B,O,L,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,A(B,j,L,O),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function u(B){return n.deleteVertexArray(B)}function f(B,j,L,O){let q=O.wireframe===!0,$=i[j.id];$===void 0&&($={},i[j.id]=$);let X=B.isInstancedMesh===!0?B.id:0,re=$[X];re===void 0&&(re={},$[X]=re);let W=re[L.id];W===void 0&&(W={},re[L.id]=W);let oe=W[q];return oe===void 0&&(oe=h(l()),W[q]=oe),oe}function h(B){let j=[],L=[],O=[];for(let q=0;q<t;q++)j[q]=0,L[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:L,attributeDivisors:O,object:B,attributes:{},index:null}}function d(B,j,L,O){let q=s.attributes,$=j.attributes,X=0,re=L.getAttributes();for(let W in re)if(re[W].location>=0){let ye=q[W],Re=$[W];if(Re===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(Re=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(Re=B.instanceColor)),ye===void 0||ye.attribute!==Re||Re&&ye.data!==Re.data)return!0;X++}return s.attributesNum!==X||s.index!==O}function p(B,j,L,O){let q={},$=j.attributes,X=0,re=L.getAttributes();for(let W in re)if(re[W].location>=0){let ye=$[W];ye===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(ye=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(ye=B.instanceColor));let Re={};Re.attribute=ye,ye&&ye.data&&(Re.data=ye.data),q[W]=Re,X++}s.attributes=q,s.attributesNum=X,s.index=O}function v(){let B=s.newAttributes;for(let j=0,L=B.length;j<L;j++)B[j]=0}function m(B){g(B,0)}function g(B,j){let L=s.newAttributes,O=s.enabledAttributes,q=s.attributeDivisors;L[B]=1,O[B]===0&&(n.enableVertexAttribArray(B),O[B]=1),q[B]!==j&&(n.vertexAttribDivisor(B,j),q[B]=j)}function S(){let B=s.newAttributes,j=s.enabledAttributes;for(let L=0,O=j.length;L<O;L++)j[L]!==B[L]&&(n.disableVertexAttribArray(L),j[L]=0)}function C(B,j,L,O,q,$,X){X===!0?n.vertexAttribIPointer(B,j,L,q,$):n.vertexAttribPointer(B,j,L,O,q,$)}function A(B,j,L,O){v();let q=O.attributes,$=L.getAttributes(),X=j.defaultAttributeValues;for(let re in $){let W=$[re];if(W.location>=0){let oe=q[re];if(oe===void 0&&(re==="instanceMatrix"&&B.instanceMatrix&&(oe=B.instanceMatrix),re==="instanceColor"&&B.instanceColor&&(oe=B.instanceColor)),oe!==void 0){let ye=oe.normalized,Re=oe.itemSize,lt=e.get(oe);if(lt===void 0)continue;let ne=lt.buffer,_e=lt.type,Oe=lt.bytesPerElement,Le=_e===n.INT||_e===n.UNSIGNED_INT||oe.gpuType===tf;if(oe.isInterleavedBufferAttribute){let xe=oe.data,nt=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,yn=oe.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let tt=0;tt<W.locationSize;tt++)g(W.location+tt,xe.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let tt=0;tt<W.locationSize;tt++)m(W.location+tt);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let tt=0;tt<W.locationSize;tt++)C(W.location+tt,Re/W.locationSize,_e,ye,nt*Oe,(yn+Re/W.locationSize*tt)*Oe,Le)}else{if(oe.isInstancedBufferAttribute){for(let xe=0;xe<W.locationSize;xe++)g(W.location+xe,oe.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let xe=0;xe<W.locationSize;xe++)m(W.location+xe);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let xe=0;xe<W.locationSize;xe++)C(W.location+xe,Re/W.locationSize,_e,ye,Re*Oe,Re/W.locationSize*xe*Oe,Le)}}else if(X!==void 0){let ye=X[re];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv(W.location,ye);break;case 3:n.vertexAttrib3fv(W.location,ye);break;case 4:n.vertexAttrib4fv(W.location,ye);break;default:n.vertexAttrib1fv(W.location,ye)}}}}S()}function I(){z();for(let B in i){let j=i[B];for(let L in j){let O=j[L];for(let q in O){let $=O[q];for(let X in $)u($[X].object),delete $[X];delete O[q]}}delete i[B]}}function R(B){if(i[B.id]===void 0)return;let j=i[B.id];for(let L in j){let O=j[L];for(let q in O){let $=O[q];for(let X in $)u($[X].object),delete $[X];delete O[q]}}delete i[B.id]}function x(B){for(let j in i){let L=i[j];for(let O in L){let q=L[O];if(q[B.id]===void 0)continue;let $=q[B.id];for(let X in $)u($[X].object),delete $[X];delete q[B.id]}}}function E(B){for(let j in i){let L=i[j],O=B.isInstancedMesh===!0?B.id:0,q=L[O];if(q!==void 0){for(let $ in q){let X=q[$];for(let re in X)u(X[re].object),delete X[re];delete q[$]}delete L[O],Object.keys(L).length===0&&delete i[j]}}}function z(){U(),a=!0,s!==r&&(s=r,c(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:z,resetDefaultState:U,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function mM(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function gM(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==qi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===Fr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Wi&&x!==hr&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:A,maxSamples:I,samples:R}}function xM(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Nr,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let S=s?0:i,C=S*4,A=g.clippingState||null;l.value=A,A=u(p,h,C,d);for(let I=0;I!==C;++I)A[I]=t[I];g.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,A=d;C!==v;++C,A+=4)a.copy(f[C]).applyMatrix4(S,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var _x=256,vM=3,yM=20,Bx=256,Vx=16,_M=3,bM=new H,wM=new Wt,Gf=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=bM}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(wM));let m=new vl(i,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_x,Of(e))}_fromTexture(e,t){e.mapping===Ns||e.mapping===wa?this._setSize(e.image.length===0?_x:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Hf(e,!1,!1),i=Math.log2(e)-vM;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=SM(),this._integrationMaterial=MM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Vx);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-_M)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Bx*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=TM());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function SM(){return Sl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bx}u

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
	`)}function MM(){return Sl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vx}},`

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
	`)}function TM(){return Sl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yM}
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
	`)}function AM(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Nc||d===Uc)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new Xc(p.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Nc||d===Uc,v=d===Ns||d===wa;if(p||v){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Gf(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let S=h.image;return p&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new Gf(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===Nc?h.mapping=Ns:d===Uc&&(h.mapping=wa),h}function l(h){let d=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function EM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ts("WebGLRenderer: "+i+" extension not supported."),r}}}function RM(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let v=s.get(p);v&&(e.remove(v),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function f(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=v!==null?v.count:m.count-1,C=m.count>=65535?Tc:Mc,A=new C(Math.ceil(S/3)*6,1),I=A.array;if(v!==null){let x=v.array;g=v.version;for(let E=0,z=0;E<S;E+=3){let U=x[E+0],B=x[E+1],j=x[E+2];I[z++]=U,I[z++]=B,I[z++]=B,I[z++]=j,I[z++]=j,I[z++]=U}}else{g=m.version;for(let x=0,E=0;x<S;x+=3){let z=x+0,U=x+1,B=x+2;I[E++]=z,I[E++]=U,I[E++]=U,I[E++]=B,I[E++]=B,I[E++]=z}}A.version=g;let R=s.get(p);R&&e.remove(R),s.set(p,A)}function h(p){let v=s.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in r){let v=r[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function CM(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*a),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,f*a,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m];t.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function IM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function PM(n,e,t){let i=new WeakMap,r=new ln;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let z=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",z)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;d===!0&&(C=1),p===!0&&(C=2),v===!0&&(C=3);let A=o.attributes.position.count*C,I=1;A>e.maxTextureSize&&(I=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let R=new Float32Array(A*I*4*f),x=new bc(R,A,I,f);x.type=hr,x.needsUpdate=!0;let E=C*4;for(let U=0;U<f;U++){let B=m[U],j=g[U],L=S[U],O=A*I*4*U;for(let q=0;q<B.count;q++){let $=q*E;d===!0&&(r.fromBufferAttribute(B,q),R[O+$+0]=r.x,R[O+$+1]=r.y,R[O+$+2]=r.z,R[O+$+3]=0),p===!0&&(r.fromBufferAttribute(j,q),R[O+$+4]=r.x,R[O+$+5]=r.y,R[O+$+6]=r.z,R[O+$+7]=0),v===!0&&(r.fromBufferAttribute(L,q),R[O+$+8]=r.x,R[O+$+9]=r.y,R[O+$+10]=r.z,R[O+$+11]=L.itemSize===4?r.w:1)}}h={count:f,texture:x,size:new Et(A,I)},i.set(o,h),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function LM(n,e,t,i,r){let s=new WeakMap;function a(c){let u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var DM={[rm]:"LINEAR_TONE_MAPPING",[sm]:"REINHARD_TONE_MAPPING",[am]:"CINEON_TONE_MAPPING",[om]:"ACES_FILMIC_TONE_MAPPING",[cm]:"AGX_TONE_MAPPING",[hm]:"NEUTRAL_TONE_MAPPING",[lm]:"CUSTOM_TONE_MAPPING"};function kM(n,e,t,i,r,s){let a=new Hi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Di;u.setAttribute("position",new cr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new cr([0,2,0,0,2,0],2));let f=new os({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ze(u,f),d=new $u(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,S=null,C=[],A=!1,I=performance.now();this.setSize=function(R,x){a.setSize(R,x),o!==null&&o.setSize(R,x),l!==null&&l.setSize(R,x);for(let E=0;E<C.length;E++){let z=C[E];z.setSize&&z.setSize(R,x)}},this.setEffects=function(R){C=R,A=C.length>0&&C[0].isRenderPass===!0;let x=a.width,E=a.height;C.length>0&&o===null&&(o=new Hi(x,E,{type:Fr,depthBuffer:!1,stencilBuffer:!1}),l=new Hi(x,E,{type:Fr,depthBuffer:!1,stencilBuffer:!1}));let z=r===!0&&C.some(U=>U.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&c===null&&(c=new ks(x,E),s===!0&&(c.format=us,c.type=ho)),a.dispose(),a.depthTexture=z?c:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let U=0;U<C.length;U++){let B=C[U];B.setSize&&B.setSize(x,E),z&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(R,x){if(m||R.toneMapping===cs&&C.length===0)return!1;if(S=x,x!==null){let E=x.width,z=x.height;(a.width!==E||a.height!==z)&&this.setSize(E,z)}return A===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=cs,!0},this.hasRenderPass=function(){return A},this.end=function(R){R.toneMapping=g,m=!0;let x=performance.now(),E=(x-I)/1e3;I=x;let z=a,U=o;for(let B=0;B<C.length;B++){let j=C[B];j.enabled!==!1&&(j.render(R,U,z,E),j.needsSwap!==!1&&(z=U,U=U===o?l:o))}if(p!==R.outputColorSpace||v!==R.toneMapping){p=R.outputColorSpace,v=R.toneMapping,f.defines={},Pt.getTransfer(p)===Kt&&(f.defines.SRGB_TRANSFER="");let B=DM[v];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=z.texture,R.setRenderTarget(S),R.render(h,d),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Hx=new ni,Gx=new ks(1,1),Wx=new Rc(1),qx=new bc,Xx=new Fu,Yx=new Ec,bx=[],wx=[],Sx=new Float32Array(16),Mx=new Float32Array(9),Tx=new Float32Array(4);function Ml(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=bx[r];if(s===void 0&&(s=new Float32Array(r),bx[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qf(n,e){let t=wx[e];t===void 0&&(t=new Int32Array(e),wx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function NM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function UM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;n.uniform2fv(this.addr,e),Hn(t,e)}}function FM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vn(t,e))return;n.uniform3fv(this.addr,e),Hn(t,e)}}function OM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;n.uniform4fv(this.addr,e),Hn(t,e)}}function zM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Hn(t,e)}else{if(Vn(t,i))return;Tx.set(i),n.uniformMatrix2fv(this.addr,!1,Tx),Hn(t,i)}}function BM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Hn(t,e)}else{if(Vn(t,i))return;Mx.set(i),n.uniformMatrix3fv(this.addr,!1,Mx),Hn(t,i)}}function VM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Hn(t,e)}else{if(Vn(t,i))return;Sx.set(i),n.uniformMatrix4fv(this.addr,!1,Sx),Hn(t,i)}}function HM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function GM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;n.uniform2iv(this.addr,e),Hn(t,e)}}function WM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vn(t,e))return;n.uniform3iv(this.addr,e),Hn(t,e)}}function qM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;n.uniform4iv(this.addr,e),Hn(t,e)}}function XM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function YM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;n.uniform2uiv(this.addr,e),Hn(t,e)}}function ZM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vn(t,e))return;n.uniform3uiv(this.addr,e),Hn(t,e)}}function JM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;n.uniform4uiv(this.addr,e),Hn(t,e)}}function Xf(n){return n.version===0&&(n.compareFunction=Sm,n.needsUpdate=!0),n}function KM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Xf(Gx):s=Hx,t.setTexture2D(e||s,r)}function $M(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Xx,r)}function jM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Xf(Wx):s=Yx,t.setTextureCube(e||s,r)}function QM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||qx,r)}function e3(n){switch(n){case 5126:return NM;case 35664:return UM;case 35665:return FM;case 35666:return OM;case 35674:return zM;case 35675:return BM;case 35676:return VM;case 5124:case 35670:return HM;case 35667:case 35671:return GM;case 35668:case 35672:return WM;case 35669:case 35673:return qM;case 5125:return XM;case 36294:return YM;case 36295:return ZM;case 36296:return JM;case 35678:case 36198:case 36298:case 36306:case 35682:return KM;case 35679:case 36299:case 36307:return $M;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return QM}}function t3(n,e){n.uniform1fv(this.addr,e)}function n3(n,e){let t=Ml(e,this.size,2);n.uniform2fv(this.addr,t)}function i3(n,e){let t=Ml(e,this.size,3);n.uniform3fv(this.addr,t)}function r3(n,e){let t=Ml(e,this.size,4);n.uniform4fv(this.addr,t)}function s3(n,e){let t=Ml(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function a3(n,e){let t=Ml(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function o3(n,e){let t=Ml(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function l3(n,e){n.uniform1iv(this.addr,e)}function c3(n,e){n.uniform2iv(this.addr,e)}function h3(n,e){n.uniform3iv(this.addr,e)}function u3(n,e){n.uniform4iv(this.addr,e)}function f3(n,e){n.uniform1uiv(this.addr,e)}function d3(n,e){n.uniform2uiv(this.addr,e)}function p3(n,e){n.uniform3uiv(this.addr,e)}function m3(n,e){n.uniform4uiv(this.addr,e)}function g3(n,e,t){let i=this.cache,r=e.length,s=qf(t,r);Vn(i,s)||(n.uniform1iv(this.addr,s),Hn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Xf(Gx):a=Hx;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function x3(n,e,t){let i=this.cache,r=e.length,s=qf(t,r);Vn(i,s)||(n.uniform1iv(this.addr,s),Hn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Xx,s[a])}function v3(n,e,t){let i=this.cache,r=e.length,s=qf(t,r);Vn(i,s)||(n.uniform1iv(this.addr,s),Hn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Xf(Wx):a=Yx;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function y3(n,e,t){let i=this.cache,r=e.length,s=qf(t,r);Vn(i,s)||(n.uniform1iv(this.addr,s),Hn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||qx,s[a])}function _3(n){switch(n){case 5126:return t3;case 35664:return n3;case 35665:return i3;case 35666:return r3;case 35674:return s3;case 35675:return a3;case 35676:return o3;case 5124:case 35670:return l3;case 35667:case 35671:return c3;case 35668:case 35672:return h3;case 35669:case 35673:return u3;case 5125:return f3;case 36294:return d3;case 36295:return p3;case 36296:return m3;case 35678:case 36198:case 36298:case 36306:case 35682:return g3;case 35679:case 36299:case 36307:return x3;case 35680:case 36300:case 36308:case 36293:return v3;case 36289:case 36303:case 36311:case 36292:return y3}}var Om=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=e3(t.type)}},zm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_3(t.type)}},Bm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Nm=/(\w+)(\])?(\[|\.)?/g;function Ax(n,e){n.seq.push(e),n.map[e.id]=e}function b3(n,e,t){let i=n.name,r=i.length;for(Nm.lastIndex=0;;){let s=Nm.exec(i),a=Nm.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Ax(t,c===void 0?new Om(o,n,e):new zm(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Bm(o),Ax(t,f)),t=f}}}var wl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);b3(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Ex(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var w3=37297,S3=0;function M3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Rx=new ut;function T3(n){Pt._getMatrix(Rx,Pt.workingColorSpace,n);let e=`mat3( ${Rx.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(n)){case vc:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+M3(n.getShaderSource(e),o)}else return s}function A3(n,e){let t=T3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var E3={[rm]:"Linear",[sm]:"Reinhard",[am]:"Cineon",[om]:"ACESFilmic",[cm]:"AgX",[hm]:"Neutral",[lm]:"Custom"};function R3(n,e){let t=E3[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bf=new H;function C3(){Pt.getLuminanceCoefficients(Bf);let n=Bf.x.toFixed(4),e=Bf.y.toFixed(4),t=Bf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qc).join(`
`)}function P3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function L3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function qc(n){return n!==""}function Ix(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Px(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var D3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vm(n){return n.replace(D3,k3)}function k3(n,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vm(t)}var N3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lx(n){return n.replace(N3,U3)}function U3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Dx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var F3={[kc]:"SHADOWMAP_TYPE_PCF",[yl]:"SHADOWMAP_TYPE_VSM"};function O3(n){return F3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z3={[wa]:"ENVMAP_MODE_REFRACTION"};function B3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":z3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var V3={[im]:"ENVMAP_BLENDING_MULTIPLY",[$1]:"ENVMAP_BLENDING_MIX",[j1]:"ENVMAP_BLENDING_ADD"};function H3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":V3[n.combine]||"ENVMAP_BLENDING_NONE"}function G3(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=O3(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=B3(t),f=H3(t),h=I3(t),d=P3(s),p=r.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(qc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(qc).join(`
`),m.length>0&&(m+=`
`)):(v=[Dx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qc).join(`
`),m=[Dx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?Tt.tonemapping_pars_fragment:"",t.toneMapping!==cs?R3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,A3("linearToOutputTexel",t.outputColorSpace),C3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qc).join(`
`)),a=Vm(a),a=Ix(a,t),a=Px(a,t),o=Vm(o),o=Ix(o,t),o=Px(o,t),a=Lx(a),o=Lx(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Us?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Us?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+v+a,C=g+m+o,A=Ex(r,r.VERTEX_SHADER,S),I=Ex(r,r.FRAGMENT_SHADER,C);r.attachShader(p,A),r.attachShader(p,I),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function R(U){if(n.debug.checkShaderErrors){let B=r.getProgramInfoLog(p)||"",j=r.getShaderInfoLog(A)||"",L=r.getShaderInfoLog(I)||"",O=B.trim(),q=j.trim(),$=L.trim(),X=!0,re=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,A,I);else{let W=Cx(r,A,"vertex"),oe=Cx(r,I,"fragment");it("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+O+`
`+W+`
`+oe)}else O!==""?ht("WebGLProgram: Program Info Log:",O):(q===""||$==="")&&(re=!1);re&&(U.diagnostics={runnable:X,programLog:O,vertexShader:{log:q,prefix:v},fragmentShader:{log:$,prefix:m}})}r.deleteShader(A),r.deleteShader(I),x=new wl(r,p),E=L3(r,p)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(p,w3)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S3++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=I,this}var W3=0,Hm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Gm(e),t.set(e,i)),i}},Gm=class{constructor(e){this.id=W3++,this.code=e,this.usedTimes=0}};function q3(n){return n===Sa||n===Vc||n===Hc}function X3(n,e,t,i,r,s){let a=new pa,o=new Hm,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,z,U,B,j){let L=U.fog,O=B.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||q,$),re=h[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&ht("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let oe=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ye=oe!==void 0?oe.length:0,Re=0;O.morphAttributes.position!==void 0&&(Re=1),O.morphAttributes.normal!==void 0&&(Re=2),O.morphAttributes.color!==void 0&&(Re=3);let lt,ne,_e,Oe;if(re){let ke=ds[re];lt=ke.vertexShader,ne=ke.fragmentShader}else{lt=x.vertexShader,ne=x.fragmentShader;let ke=o.getVertexShaderStage(x),St=o.getFragmentShaderStage(x);o.update(x,ke,St),_e=ke.id,Oe=St.id}let Le=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),nt=B.isInstancedMesh===!0,yn=B.isBatchedMesh===!0,tt=!!x.map,qt=!!x.matcap,Qt=!!X,Nt=Qt&&X.isPMREMTexture===!0,Qn=!!x.aoMap,_n=!!x.lightMap,ir=!!x.bumpMap&&x.wireframe===!1,un=!!x.normalMap,Rr=!!x.displacementMap,ei=!!x.emissiveMap,Oi=!!x.metalnessMap,rr=!!x.roughnessMap,sr=x.anisotropy>0,V=x.clearcoat>0,ar=x.diffuseRoughness>0,fn=x.dispersion>0,dn=x.retroreflectivity>0,Me=x.iridescence>0,zn=x.sheen>0,st=x.transmission>0,gt=sr&&!!x.anisotropyMap,P=V&&!!x.clearcoatMap,w=V&&!!x.clearcoatNormalMap,Y=V&&!!x.clearcoatRoughnessMap,ue=ar&&!!x.diffuseRoughnessMap,le=Me&&!!x.iridescenceMap,be=Me&&!!x.iridescenceThicknessMap,Te=zn&&!!x.sheenColorMap,se=zn&&!!x.sheenRoughnessMap,ae=!!x.specularMap,we=!!x.specularColorMap,Ge=!!x.specularIntensityMap,N=st&&!!x.transmissionMap,ie=st&&!!x.thicknessMap,fe=!!x.gradientMap,ve=!!x.alphaMap,Ce=x.alphaTest>0,De=!!x.alphaHash,at=!!x.extensions,de=cs;x.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(de=n.toneMapping);let bt=Nt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ke={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:lt,fragmentShader:ne,defines:x.defines,customVertexShaderID:_e,customFragmentShaderID:Oe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:yn,batchingColor:yn&&B._colorsTexture!==null,instancing:nt,instancingColor:nt&&B.instanceColor!==null,instancingMorph:nt&&B.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:tt,matcap:qt,envMap:Qt,envMapMode:Qt&&X.mapping,envMapPMREM:Nt,envMapMaxLod:Nt?bt.length-1:null,envMapSize:Nt?bt[0].width:null,aoMap:Qn,lightMap:_n,bumpMap:ir,normalMap:un,displacementMap:Rr,emissiveMap:ei,normalMapObjectSpace:un&&x.normalMapType===tx,normalMapTangentSpace:un&&x.normalMapType===_m,packedNormalMap:un&&x.normalMapType===_m&&q3(x.normalMap.format),metalnessMap:Oi,roughnessMap:rr,anisotropy:sr,anisotropyMap:gt,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:ar,diffuseRoughnessMap:ue,dispersion:fn,retroreflection:dn,iridescence:Me,iridescenceMap:le,iridescenceThicknessMap:be,sheen:zn,sheenColorMap:Te,sheenRoughnessMap:se,specularMap:ae,specularColorMap:we,specularIntensityMap:Ge,transmission:st,transmissionMap:N,thicknessMap:ie,gradientMap:fe,opaque:x.transparent===!1&&x.blending===_l&&x.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ce,alphaHash:De,combine:x.combine,mapUv:tt&&d(x.map.channel),aoMapUv:Qn&&d(x.aoMap.channel),lightMapUv:_n&&d(x.lightMap.channel),bumpMapUv:ir&&d(x.bumpMap.channel),normalMapUv:un&&d(x.normalMap.channel),displacementMapUv:Rr&&d(x.displacementMap.channel),emissiveMapUv:ei&&d(x.emissiveMap.channel),metalnessMapUv:Oi&&d(x.metalnessMap.channel),roughnessMapUv:rr&&d(x.roughnessMap.channel),anisotropyMapUv:gt&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:be&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:se&&d(x.sheenRoughnessMap.channel),specularMapUv:ae&&d(x.specularMap.channel),specularColorMapUv:we&&d(x.specularColorMap.channel),specularIntensityMapUv:Ge&&d(x.specularIntensityMap.channel),transmissionMapUv:N&&d(x.transmissionMap.channel),thicknessMapUv:ie&&d(x.thicknessMap.channel),alphaMapUv:ve&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(un||sr),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(tt||ve),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&un===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Re,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:j.filter(ke=>ke.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:tt&&x.map.isVideoTexture===!0&&Pt.getTransfer(x.map.colorSpace)===Kt,decodeVideoTextureEmissive:ei&&x.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(x.emissiveMap.colorSpace)===Kt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pi,flipSided:x.side===Mi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:at&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&x.extensions.multiDraw===!0||yn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)E.push(z),E.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let E=h[x.type],z;if(E){let U=ds[E];z=px.clone(U.uniforms)}else z=x.uniforms;return z}function C(x,E){let z=u.get(E);return z!==void 0?++z.usedTimes:(z=new G3(n,E,x,r),c.push(z),u.set(E,z)),z}function A(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function I(x){o.remove(x)}function R(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:S,acquireProgram:C,releaseProgram:A,releaseShaderCache:I,programs:c,dispose:R}}function Y3(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Z3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function kx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nx(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,v,m,g){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},n[e]=S):(S.id=h.id,S.object=h,S.geometry=d,S.material=p,S.materialVariant=a(h),S.groupOrder=v,S.renderOrder=h.renderOrder,S.z=m,S.group=g),e++,S}function l(h,d,p,v,m,g,S){S.reversedDepth===!0&&(m=-m);let C=o(h,d,p,v,m,g);p.transmission>0?i.push(C):p.transparent===!0?r.push(C):t.push(C)}function c(h,d,p,v,m,g){let S=o(h,d,p,v,m,g);p.transmission>0?i.unshift(S):p.transparent===!0?r.unshift(S):t.unshift(S)}function u(h,d){t.length>1&&t.sort(h||Z3),i.length>1&&i.sort(d||kx),r.length>1&&r.sort(d||kx)}function f(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function J3(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Nx,n.set(i,[a])):r>=s.length?(a=new Nx,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function K3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Wt};break;case"SpotLight":t={position:new H,direction:new H,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":t={color:new Wt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function $3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var j3=0;function Q3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function eT(n){let e=new K3,t=$3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new H,s=new Mt,a=new Mt;function o(c){let u=0,f=0,h=0,d=0,p=0,v=0,m=0,g=0,S=0,C=0,A=0,I=0,R=0,x=0,E=0,z=0;c.sort(Q3);for(let B=0,j=c.length;B<j;B++){let L=c[B],O=L.color,q=L.intensity,$=L.distance,X=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Sa?X=L.shadow.map.texture:X=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=O.r*q,f+=O.g*q,h+=O.b*q;else if(L.isSunLight){let re=e.get(L);if(re.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,oe=t.get(L);oe.shadowIntensity=W.intensity,oe.shadowBias=W.bias,oe.shadowNormalBias=W.normalBias,oe.shadowRadius=W.radius,oe.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=oe,i.sunShadowMap[p]=X;let ye=W.getViewportCount();for(let Re=0;Re<ye;Re++)i.sunShadowMatrix[v+Re]=W.getMatrix(Re),i.sunShadowCascade[v+Re]=W._cascadeData[Re];v+=ye,p++}i.sun[d]=re,d++}else if(L.isDirectionalLight){let re=e.get(L);if(re.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,oe=t.get(L);oe.shadowIntensity=W.intensity,oe.shadowBias=W.bias,oe.shadowNormalBias=W.normalBias,oe.shadowRadius=W.radius,oe.shadowMapSize=W.mapSize,i.directionalShadow[m]=oe,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=L.shadow.matrix,I++}i.directional[m]=re,m++}else if(L.isSpotLight){let re=e.get(L);re.position.setFromMatrixPosition(L.matrixWorld),re.color.copy(O).multiplyScalar(q),re.distance=$,re.coneCos=Math.cos(L.angle),re.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),re.decay=L.decay,i.spot[S]=re;let W=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,W.updateMatrices(L),L.castShadow&&z++),i.spotLightMatrix[S]=W.matrix,L.castShadow){let oe=t.get(L);oe.shadowIntensity=W.intensity,oe.shadowBias=W.bias,oe.shadowNormalBias=W.normalBias,oe.shadowRadius=W.radius,oe.shadowMapSize=W.mapSize,i.spotShadow[S]=oe,i.spotShadowMap[S]=X,x++}S++}else if(L.isRectAreaLight){let re=e.get(L);re.color.copy(O).multiplyScalar(q),re.halfWidth.set(L.width*.5,0,0),re.halfHeight.set(0,L.height*.5,0),i.rectArea[C]=re,C++}else if(L.isPointLight){let re=e.get(L);if(re.color.copy(L.color).multiplyScalar(L.intensity),re.distance=L.distance,re.decay=L.decay,L.castShadow){let W=L.shadow,oe=t.get(L);oe.shadowIntensity=W.intensity,oe.shadowBias=W.bias,oe.shadowNormalBias=W.normalBias,oe.shadowRadius=W.radius,oe.shadowMapSize=W.mapSize,oe.shadowCameraNear=W.camera.near,oe.shadowCameraFar=W.camera.far,i.pointShadow[g]=oe,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=L.shadow.matrix,R++}i.point[g]=re,g++}else if(L.isHemisphereLight){let re=e.get(L);re.skyColor.copy(L.color).multiplyScalar(q),re.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[A]=re,A++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let U=i.hash;(U.sunLength!==d||U.directionalLength!==m||U.pointLength!==g||U.spotLength!==S||U.rectAreaLength!==C||U.hemiLength!==A||U.numSunShadows!==p||U.numDirectionalShadows!==I||U.numPointShadows!==R||U.numSpotShadows!==x||U.numSpotMaps!==E)&&(i.sun.length=d,i.directional.length=m,i.spot.length=S,i.rectArea.length=C,i.point.length=g,i.hemi.length=A,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-z,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=z,U.sunLength=d,U.directionalLength=m,U.pointLength=g,U.spotLength=S,U.rectAreaLength=C,U.hemiLength=A,U.numSunShadows=p,U.numDirectionalShadows=I,U.numPointShadows=R,U.numSpotShadows=x,U.numSpotMaps=E,i.version=j3++)}function l(c,u){let f=0,h=0,d=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let A=c[S];if(A.isSunLight){let I=i.sun[f];I.direction.setFromMatrixPosition(A.matrixWorld),I.direction.transformDirection(g),f++}else if(A.isDirectionalLight){let I=i.directional[h];I.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(g),h++}else if(A.isSpotLight){let I=i.spot[p];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(g),p++}else if(A.isRectAreaLight){let I=i.rectArea[v];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(g),a.identity(),s.copy(A.matrixWorld),s.premultiply(g),a.extractRotation(s),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),v++}else if(A.isPointLight){let I=i.point[d];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(g),d++}else if(A.isHemisphereLight){let I=i.hemi[m];I.direction.setFromMatrixPosition(A.matrixWorld),I.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Ux(n){let e=new eT(n),t=[],i=[],r=[];function s(f){u.camera=f,t.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function tT(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Ux(n),e.set(r,[o])):s>=a.length?(o=new Ux(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var nT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iT=`uniform sampler2D shadow_pass;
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
}`,rT=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],sT=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Fx=new Mt,Wc=new H,Um=new H;function aT(n,e,t){let i=new oo,r=new Et,s=new Et,a=new ln,o=new zu,l=new Bu,c={},u=t.maxTextureSize,f={[ba]:Mi,[Mi]:ba,[pi]:pi},h=new as({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:nT,fragmentShader:iT}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Di;p.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ze(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let g=this.type;this.render=function(R,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===L1&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kc);let z=n.getRenderTarget(),U=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),j=n.state;j.setBlending(lo),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(q=>q.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,q=R.length;O<q;O++){let $=R[O],X=$.shadow;if(X===void 0){ht("WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let re=X.getFrameExtents();r.multiply(re),s.copy(X.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/re.x),r.x=s.x*re.x,X.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/re.y),r.y=s.y*re.y,X.mapSize.y=s.y));let W=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=W,X.map===null||L===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===yl){if($.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Hi(r.x,r.y,{format:Sa,type:Fr,minFilter:ti,magFilter:ti,generateMipmaps:!1}),X.map.texture.name=$.name+".shadowMap",X.map.depthTexture=new ks(r.x,r.y,hr),X.map.depthTexture.name=$.name+".shadowMapDepth",X.map.depthTexture.format=ns,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=mn,X.map.depthTexture.magFilter=mn}else $.isPointLight?(X.map=new Xc(r.x),X.map.depthTexture=new Rc(r.x,Ur)):(X.map=new Hi(r.x,r.y),X.map.depthTexture=new ks(r.x,r.y,Ur)),X.map.depthTexture.name=$.name+".shadowMap",X.map.depthTexture.format=ns,this.type===kc?(X.map.depthTexture.compareFunction=W?wm:bm,X.map.depthTexture.minFilter=ti,X.map.depthTexture.magFilter=ti):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=mn,X.map.depthTexture.magFilter=mn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==r.x||X.map.height!==r.y)&&X.map.setSize(r.x,r.y);let oe=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();$.isPointLight!==!0&&X.updateMatrices($,E);let ye=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:E.layers;for(let Re=0;Re<oe;Re++){let lt=X.getCamera(Re);if($.isPointLight){let ne=X.camera,_e=X.matrix,Oe=$.distance||ne.far;Oe!==ne.far&&(ne.far=Oe,ne.updateProjectionMatrix()),Wc.setFromMatrixPosition($.matrixWorld),ne.position.copy(Wc),Um.copy(ne.position),Um.add(rT[Re]),ne.up.copy(sT[Re]),ne.lookAt(Um),ne.updateMatrixWorld(),_e.makeTranslation(-Wc.x,-Wc.y,-Wc.z),Fx.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Fx,ne.coordinateSystem,ne.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Re),n.clear();else{Re===0&&(n.setRenderTarget(X.map),n.clear());let ne=X.getViewport(Re);a.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),j.viewport(a)}i=X.getFrustum(Re),A(x,E,lt,$,ye,this.type)}X.isPointLightShadow!==!0&&this.type===yl&&S(X,E),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(z,U,B)};function S(R,x){let E=e.update(v);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new Hi(r.x,r.y,{format:Sa,type:Fr}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),h.uniforms.shadow_pass.value=R.map.depthTexture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(x,null,E,h,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(x,null,E,d,v,null)}function C(R,x,E,z){let U=null,B=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)U=B;else if(U=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let j=U.uuid,L=x.uuid,O=c[j];O===void 0&&(O={},c[j]=O);let q=O[L];q===void 0&&(q=U.clone(),O[L]=q,x.addEventListener("dispose",I)),U=q}if(U.visible=x.visible,U.wireframe=x.wireframe,z===yl?U.side=x.shadowSide!==null?x.shadowSide:x.side:U.side=x.shadowSide!==null?x.shadowSide:f[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,E.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let j=n.properties.get(U);j.light=E}return U}function A(R,x,E,z,U,B){if(R.visible===!1)return;if(R.layers.test(U)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&B===yl)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);let O=e.update(R),q=R.material;if(Array.isArray(q)){let $=O.groups;for(let X=0,re=$.length;X<re;X++){let W=$[X],oe=q[W.materialIndex];if(oe&&oe.visible){let ye=C(R,oe,z,B);R.onBeforeShadow(n,R,x,E,O,ye,W),n.renderBufferDirect(E,null,O,ye,R,W),R.onAfterShadow(n,R,x,E,O,ye,W)}}}else if(q.visible){let $=C(R,q,z,B);R.onBeforeShadow(n,R,x,E,O,$,null),n.renderBufferDirect(E,null,O,$,R,null),R.onAfterShadow(n,R,x,E,O,$,null)}}let L=R.children;for(let O=0,q=L.length;O<q;O++)A(L[O],x,E,z,U,B)}function I(R){R.target.removeEventListener("dispose",I);for(let E in c){let z=c[E],U=R.target.uuid;U in z&&(z[U].dispose(),delete z[U])}}}function oT(n,e){function t(){let N=!1,ie=new ln,fe=null,ve=new ln(0,0,0,0);return{setMask:function(Ce){fe!==Ce&&!N&&(n.colorMask(Ce,Ce,Ce,Ce),fe=Ce)},setLocked:function(Ce){N=Ce},setClear:function(Ce,De,at,de,bt){bt===!0&&(Ce*=de,De*=de,at*=de),ie.set(Ce,De,at,de),ve.equals(ie)===!1&&(n.clearColor(Ce,De,at,de),ve.copy(ie))},reset:function(){N=!1,fe=null,ve.set(-1,0,0,0)}}}function i(){let N=!1,ie=!1,fe=null,ve=null,Ce=null;return{setReversed:function(De){if(ie!==De){let at=e.get("EXT_clip_control");De?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),ie=De;let de=Ce;Ce=null,this.setClear(de)}},getReversed:function(){return ie},setTest:function(De){De?xe(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(De){fe!==De&&!N&&(n.depthMask(De),fe=De)},setFunc:function(De){if(ie&&(De=fx[De]),ve!==De){switch(De){case Tu:n.depthFunc(n.NEVER);break;case Au:n.depthFunc(n.ALWAYS);break;case Eu:n.depthFunc(n.LESS);break;case ul:n.depthFunc(n.LEQUAL);break;case Ru:n.depthFunc(n.EQUAL);break;case Cu:n.depthFunc(n.GEQUAL);break;case Iu:n.depthFunc(n.GREATER);break;case Pu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=De}},setLocked:function(De){N=De},setClear:function(De){Ce!==De&&(Ce=De,ie&&(De=1-De),n.clearDepth(De))},reset:function(){N=!1,fe=null,ve=null,Ce=null,ie=!1}}}function r(){let N=!1,ie=null,fe=null,ve=null,Ce=null,De=null,at=null,de=null,bt=null;return{setTest:function(Ke){N||(Ke?xe(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(Ke){ie!==Ke&&!N&&(n.stencilMask(Ke),ie=Ke)},setFunc:function(Ke,ke,St){(fe!==Ke||ve!==ke||Ce!==St)&&(n.stencilFunc(Ke,ke,St),fe=Ke,ve=ke,Ce=St)},setOp:function(Ke,ke,St){(De!==Ke||at!==ke||de!==St)&&(n.stencilOp(Ke,ke,St),De=Ke,at=ke,de=St)},setLocked:function(Ke){N=Ke},setClear:function(Ke){bt!==Ke&&(n.clearStencil(Ke),bt=Ke)},reset:function(){N=!1,ie=null,fe=null,ve=null,Ce=null,De=null,at=null,de=null,bt=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],v=null,m=!1,g=null,S=null,C=null,A=null,I=null,R=null,x=null,E=new Wt(0,0,0),z=0,U=!1,B=null,j=null,L=null,O=null,q=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,re=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=re>=1):W.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=re>=2);let oe=null,ye={},Re=n.getParameter(n.SCISSOR_BOX),lt=n.getParameter(n.VIEWPORT),ne=new ln().fromArray(Re),_e=new ln().fromArray(lt);function Oe(N,ie,fe,ve){let Ce=new Uint8Array(4),De=n.createTexture();n.bindTexture(N,De),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let at=0;at<fe;at++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(ie+at,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return De}let Le={};Le[n.TEXTURE_2D]=Oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=Oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=Oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=Oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(n.DEPTH_TEST),a.setFunc(ul),un(!1),Rr(jp),xe(n.CULL_FACE),_n(lo);function xe(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function nt(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function yn(N,ie){return N===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ie&&h[n.READ_FRAMEBUFFER]===ie?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ie),h[n.DRAW_FRAMEBUFFER]=ie,h[n.READ_FRAMEBUFFER]=ie,!0):h[N]===ie?!1:(n.bindFramebuffer(N,ie),h[N]=ie,!0)}function tt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),h[N]||null}function qt(N,ie){let fe=p,ve=!1;if(N){fe=d.get(ie),fe===void 0&&(fe=[],d.set(ie,fe));let Ce=N.textures;if(fe.length!==Ce.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let De=0,at=Ce.length;De<at;De++)fe[De]=n.COLOR_ATTACHMENT0+De;fe.length=Ce.length,ve=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,ve=!0);ve&&n.drawBuffers(fe)}function Qt(N){return v!==N?(n.useProgram(N),v=N,!0):!1}let Nt={[co]:n.FUNC_ADD,[k1]:n.FUNC_SUBTRACT,[N1]:n.FUNC_REVERSE_SUBTRACT};Nt[U1]=n.MIN,Nt[F1]=n.MAX;let Qn={[O1]:n.ZERO,[z1]:n.ONE,[B1]:n.SRC_COLOR,[tm]:n.SRC_ALPHA,[X1]:n.SRC_ALPHA_SATURATE,[W1]:n.DST_COLOR,[H1]:n.DST_ALPHA,[V1]:n.ONE_MINUS_SRC_COLOR,[nm]:n.ONE_MINUS_SRC_ALPHA,[q1]:n.ONE_MINUS_DST_COLOR,[G1]:n.ONE_MINUS_DST_ALPHA,[Y1]:n.CONSTANT_COLOR,[Z1]:n.ONE_MINUS_CONSTANT_COLOR,[J1]:n.CONSTANT_ALPHA,[K1]:n.ONE_MINUS_CONSTANT_ALPHA};function _n(N,ie,fe,ve,Ce,De,at,de,bt,Ke){if(N===lo){m===!0&&(nt(n.BLEND),m=!1);return}if(m===!1&&(xe(n.BLEND),m=!0),N!==D1){if(N!==g||Ke!==U){if((S!==co||I!==co)&&(n.blendEquation(n.FUNC_ADD),S=co,I=co),Ke)switch(N){case _l:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ls:n.blendFunc(n.ONE,n.ONE);break;case Qp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case em:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",N);break}else switch(N){case _l:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qp:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case em:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",N);break}C=null,A=null,R=null,x=null,E.set(0,0,0),z=0,g=N,U=Ke}return}Ce=Ce||ie,De=De||fe,at=at||ve,(ie!==S||Ce!==I)&&(n.blendEquationSeparate(Nt[ie],Nt[Ce]),S=ie,I=Ce),(fe!==C||ve!==A||De!==R||at!==x)&&(n.blendFuncSeparate(Qn[fe],Qn[ve],Qn[De],Qn[at]),C=fe,A=ve,R=De,x=at),(de.equals(E)===!1||bt!==z)&&(n.blendColor(de.r,de.g,de.b,bt),E.copy(de),z=bt),g=N,U=!1}function ir(N,ie){N.side===pi?nt(n.CULL_FACE):xe(n.CULL_FACE);let fe=N.side===Mi;ie&&(fe=!fe),un(fe),N.blending===_l&&N.transparent===!1?_n(lo):_n(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);let ve=N.stencilWrite;o.setTest(ve),ve&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Oi(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function un(N){B!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),B=N)}function Rr(N){N!==I1?(xe(n.CULL_FACE),N!==j&&(N===jp?n.cullFace(n.BACK):N===P1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),j=N}function ei(N){N!==L&&(X&&n.lineWidth(N),L=N)}function Oi(N,ie,fe){N?(xe(n.POLYGON_OFFSET_FILL),(O!==ie||q!==fe)&&(O=ie,q=fe,a.getReversed()&&(ie=-ie,fe=-fe),n.polygonOffset(ie,fe))):nt(n.POLYGON_OFFSET_FILL)}function rr(N){N?xe(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function sr(N){N===void 0&&(N=n.TEXTURE0+$-1),oe!==N&&(n.activeTexture(N),oe=N)}function V(N,ie,fe){fe===void 0&&(oe===null?fe=n.TEXTURE0+$-1:fe=oe);let ve=ye[fe];ve===void 0&&(ve={type:void 0,texture:void 0},ye[fe]=ve),(ve.type!==N||ve.texture!==ie)&&(oe!==fe&&(n.activeTexture(fe),oe=fe),n.bindTexture(N,ie||Le[N]),ve.type=N,ve.texture=ie)}function ar(){let N=ye[oe];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function fn(){try{n.compressedTexImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function dn(){try{n.compressedTexImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function Me(){try{n.texSubImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function zn(){try{n.texSubImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function st(){try{n.compressedTexSubImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function gt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function P(){try{n.texStorage2D(...arguments)}catch(N){it("WebGLState:",N)}}function w(){try{n.texStorage3D(...arguments)}catch(N){it("WebGLState:",N)}}function Y(){try{n.texImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function ue(){try{n.texImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function le(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function be(N,ie){f[N]!==ie&&(n.pixelStorei(N,ie),f[N]=ie)}function Te(N){ne.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ne.copy(N))}function se(N){_e.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),_e.copy(N))}function ae(N,ie){let fe=c.get(ie);fe===void 0&&(fe=new WeakMap,c.set(ie,fe));let ve=fe.get(N);ve===void 0&&(ve=n.getUniformBlockIndex(ie,N.name),n.uniformBlockBinding(ie,ve,ve),fe.set(N,ve))}function we(N,ie,fe){let Ce=c.get(ie).get(N);l[Ce]!==fe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ce,fe),l[Ce]=fe)}function Ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},oe=null,ye={},h={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,S=null,C=null,A=null,I=null,R=null,x=null,E=new Wt(0,0,0),z=0,U=!1,B=null,j=null,L=null,O=null,q=null,ne.set(0,0,n.canvas.width,n.canvas.height),_e.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:xe,disable:nt,bindFramebuffer:yn,getBoundFramebuffer:tt,drawBuffers:qt,useProgram:Qt,setBlending:_n,setMaterial:ir,setFlipSided:un,setCullFace:Rr,setLineWidth:ei,setPolygonOffset:Oi,setScissorTest:rr,activeTexture:sr,bindTexture:V,unbindTexture:ar,compressedTexImage2D:fn,compressedTexImage3D:dn,texImage2D:Y,texImage3D:ue,pixelStorei:be,getParameter:le,updateUBOMapping:ae,uniformBlockBinding:we,texStorage2D:P,texStorage3D:w,texSubImage2D:Me,texSubImage3D:zn,compressedTexSubImage2D:st,compressedTexSubImage3D:gt,scissor:Te,viewport:se,reset:Ge}}function lT(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return m?new OffscreenCanvas(P,w):_c("canvas")}function S(P,w,Y){let ue=1,le=gt(P);if((le.width>Y||le.height>Y)&&(ue=Y/Math.max(le.width,le.height)),ue<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let be=Math.floor(ue*le.width),Te=Math.floor(ue*le.height);h===void 0&&(h=g(be,Te));let se=w?g(be,Te):h;return se.width=be,se.height=Te,se.getContext("2d").drawImage(P,0,0,be,Te),ht("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+be+"x"+Te+")."),se}else return"data"in P&&ht("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function C(P){return P.type===hr&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function A(P){n.generateMipmap(P)}function I(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(P,w,Y,ue,le,be=!1){if(P!==null){if(n[P]!==void 0)return n[P];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Te;ue&&(Te=e.get("EXT_texture_norm16"),Te||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=w;if(w===n.RED&&(Y===n.FLOAT&&(se=n.R32F),Y===n.HALF_FLOAT&&(se=n.R16F),Y===n.UNSIGNED_BYTE&&(se=n.R8),Y===n.UNSIGNED_SHORT&&Te&&(se=Te.R16_EXT),Y===n.SHORT&&Te&&(se=Te.R16_SNORM_EXT)),w===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(se=n.R8UI),Y===n.UNSIGNED_SHORT&&(se=n.R16UI),Y===n.UNSIGNED_INT&&(se=n.R32UI),Y===n.BYTE&&(se=n.R8I),Y===n.SHORT&&(se=n.R16I),Y===n.INT&&(se=n.R32I)),w===n.RG&&(Y===n.FLOAT&&(se=n.RG32F),Y===n.HALF_FLOAT&&(se=n.RG16F),Y===n.UNSIGNED_BYTE&&(se=n.RG8),Y===n.UNSIGNED_SHORT&&Te&&(se=Te.RG16_EXT),Y===n.SHORT&&Te&&(se=Te.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(se=n.RG8UI),Y===n.UNSIGNED_SHORT&&(se=n.RG16UI),Y===n.UNSIGNED_INT&&(se=n.RG32UI),Y===n.BYTE&&(se=n.RG8I),Y===n.SHORT&&(se=n.RG16I),Y===n.INT&&(se=n.RG32I)),w===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(se=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(se=n.RGB16UI),Y===n.UNSIGNED_INT&&(se=n.RGB32UI),Y===n.BYTE&&(se=n.RGB8I),Y===n.SHORT&&(se=n.RGB16I),Y===n.INT&&(se=n.RGB32I)),w===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),Y===n.UNSIGNED_INT&&(se=n.RGBA32UI),Y===n.BYTE&&(se=n.RGBA8I),Y===n.SHORT&&(se=n.RGBA16I),Y===n.INT&&(se=n.RGBA32I)),w===n.RGB&&(Y===n.UNSIGNED_SHORT&&Te&&(se=Te.RGB16_EXT),Y===n.SHORT&&Te&&(se=Te.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),w===n.RGBA){let ae=be?vc:Pt.getTransfer(le);Y===n.FLOAT&&(se=n.RGBA32F),Y===n.HALF_FLOAT&&(se=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(se=ae===Kt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Te&&(se=Te.RGBA16_EXT),Y===n.SHORT&&Te&&(se=Te.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(P,w){let Y;return P?w===null||w===Ur||w===ho?Y=n.DEPTH24_STENCIL8:w===hr?Y=n.DEPTH32F_STENCIL8:w===bl&&(Y=n.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ur||w===ho?Y=n.DEPTH_COMPONENT24:w===hr?Y=n.DEPTH_COMPONENT32F:w===bl&&(Y=n.DEPTH_COMPONENT16),Y}function E(P,w){return C(P)===!0||P.isFramebufferTexture&&P.minFilter!==mn&&P.minFilter!==ti?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function z(P){let w=new WeakRef(P);i.get(P).__ref=w,p.add(w),v.register(P,w,w)}function U(P){let w=i.get(P).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function B(P){L(P.target)}function j(P){O(P.target)}function L(P){P.removeEventListener("dispose",B),U(P),$(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function O(P){P.removeEventListener("dispose",j),U(P),re(P)}function q(){for(let P of p){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):L(w))}p.clear(),f.clear()}function $(P){let w=i.get(P);if(w.__webglInit===void 0)return;let Y=P.source,ue=d.get(Y);if(ue){let le=ue[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&X(P),Object.keys(ue).length===0&&d.delete(Y)}i.remove(P)}function X(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let Y=P.source,ue=d.get(Y);delete ue[w.__cacheKey],a.memory.textures--}function re(P){let w=i.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&L(Y),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(w.__webglFramebuffer[le]))for(let be=0;be<w.__webglFramebuffer[le].length;be++)n.deleteFramebuffer(w.__webglFramebuffer[le][be]);else n.deleteFramebuffer(w.__webglFramebuffer[le]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[le])}else{if(Array.isArray(w.__webglFramebuffer))for(let le=0;le<w.__webglFramebuffer.length;le++)n.deleteFramebuffer(w.__webglFramebuffer[le]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let le=0;le<w.__webglColorRenderbuffer.length;le++)w.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[le]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ue=P.textures;for(let le=0,be=ue.length;le<be;le++){let Te=i.get(ue[le]);Te.__webglTexture&&(n.deleteTexture(Te.__webglTexture),a.memory.textures--),i.remove(ue[le])}i.remove(P)}let W=0;function oe(){W=0}function ye(){return W}function Re(P){W=P}function lt(){let P=W;return P>=r.maxTextures&&ht("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,P}function ne(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function _e(P,w){let Y=i.get(P);if(P.isVideoTexture&&zn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let ue=P.image;if(ue===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{_n(Y,P,w);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+w)}function Oe(P,w){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){_n(Y,P,w);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+w)}function Le(P,w){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){_n(Y,P,w);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+w)}function xe(P,w){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){ir(Y,P,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+w)}let nt={[fl]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[Lu]:n.MIRRORED_REPEAT},yn={[mn]:n.NEAREST,[ef]:n.NEAREST_MIPMAP_NEAREST,[fm]:n.NEAREST_MIPMAP_LINEAR,[ti]:n.LINEAR,[Q1]:n.LINEAR_MIPMAP_NEAREST,[hs]:n.LINEAR_MIPMAP_LINEAR},tt={[ix]:n.NEVER,[Sm]:n.ALWAYS,[rx]:n.LESS,[bm]:n.LEQUAL,[sx]:n.EQUAL,[wm]:n.GEQUAL,[ax]:n.GREATER,[ox]:n.NOTEQUAL};function qt(P,w){let Y=w.magFilter,ue=w.minFilter;if(w.type===hr&&w.format!==ns&&w.format!==us&&e.has("OES_texture_float_linear")===!1&&((Y!==mn||ue!==mn&&ue!==ef)&&ts("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=mn,ue=ue!==mn&&ue!==ti&&w.mipmaps.length>0?ef:mn),n.texParameteri(P,n.TEXTURE_WRAP_S,nt[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,nt[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,nt[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,yn[Y]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,yn[ue]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,tt[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===mn||w.minFilter!==fm&&w.minFilter!==hs||w.type===hr&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Qt(P,w){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",B),z(w));let ue=w.source,le=d.get(ue);le===void 0&&(le={},d.set(ue,le));let be=ne(w);if(be!==P.__cacheKey){le[be]===void 0&&(le[be]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),le[be].usedTimes++;let Te=le[P.__cacheKey];Te!==void 0&&(le[P.__cacheKey].usedTimes--,Te.usedTimes===0&&X(w)),P.__cacheKey=be,P.__webglTexture=le[be].texture}return Y}function Nt(P,w,Y){return Math.floor(Math.floor(P/Y)/w)}function Qn(P,w,Y,ue){let be=P.updateRanges;if(be.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,Y,ue,w.data);else{be.sort((Ge,N)=>Ge.start-N.start);let Te=0;for(let Ge=1;Ge<be.length;Ge++){let N=be[Te],ie=be[Ge],fe=N.start+N.count,ve=Nt(ie.start,w.width,4),Ce=Nt(N.start,w.width,4);ie.start<=fe+1&&ve===Ce&&Nt(ie.start+ie.count-1,w.width,4)===ve?N.count=Math.max(N.count,ie.start+ie.count-N.start):(++Te,be[Te]=ie)}be.length=Te+1;let se=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Ge=0,N=be.length;Ge<N;Ge++){let ie=be[Ge],fe=Math.floor(ie.start/4),ve=Math.ceil(ie.count/4),Ce=fe%w.width,De=Math.floor(fe/w.width),at=ve,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,De),t.texSubImage2D(n.TEXTURE_2D,0,Ce,De,at,de,Y,ue,w.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function _n(P,w,Y){let ue=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=n.TEXTURE_3D);let le=Qt(P,w),be=w.source;t.bindTexture(ue,P.__webglTexture,n.TEXTURE0+Y);let Te=i.get(be);if(be.version!==Te.__version||le===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let de=Pt.getPrimaries(Pt.workingColorSpace),bt=w.colorSpace===ur?null:Pt.getPrimaries(w.colorSpace),Ke=w.colorSpace===ur||de===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ae=S(w.image,!1,r.maxTextureSize);ae=st(w,ae);let we=s.convert(w.format,w.colorSpace),Ge=s.convert(w.type),N=R(w.internalFormat,we,Ge,w.normalized,w.colorSpace,w.isVideoTexture);qt(ue,w);let ie,fe=w.mipmaps,ve=w.isVideoTexture!==!0,Ce=Te.__version===void 0||le===!0,De=be.dataReady,at=E(w,ae);if(w.isDepthTexture)N=x(w.format===us,w.type),Ce&&(ve?t.texStorage2D(n.TEXTURE_2D,1,N,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,N,ae.width,ae.height,0,we,Ge,null));else if(w.isDataTexture)if(fe.length>0){ve&&Ce&&t.texStorage2D(n.TEXTURE_2D,at,N,fe[0].width,fe[0].height);for(let de=0,bt=fe.length;de<bt;de++)ie=fe[de],ve?De&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ie.width,ie.height,we,Ge,ie.data):t.texImage2D(n.TEXTURE_2D,de,N,ie.width,ie.height,0,we,Ge,ie.data);w.generateMipmaps=!1}else ve?(Ce&&t.texStorage2D(n.TEXTURE_2D,at,N,ae.width,ae.height),De&&Qn(w,ae,we,Ge)):t.texImage2D(n.TEXTURE_2D,0,N,ae.width,ae.height,0,we,Ge,ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ve&&Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,N,fe[0].width,fe[0].height,ae.depth);for(let de=0,bt=fe.length;de<bt;de++)if(ie=fe[de],w.format!==qi)if(we!==null)if(ve){if(De)if(w.layerUpdates.size>0){let Ke=Cm(ie.width,ie.height,w.format,w.type);for(let ke of w.layerUpdates){let St=ie.data.subarray(ke*Ke/ie.data.BYTES_PER_ELEMENT,(ke+1)*Ke/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,ke,ie.width,ie.height,1,we,St)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ie.width,ie.height,ae.depth,we,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,N,ie.width,ie.height,ae.depth,0,ie.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?De&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ie.width,ie.height,ae.depth,we,Ge,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,N,ie.width,ie.height,ae.depth,0,we,Ge,ie.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ve&&Ce&&t.texStorage2D(n.TEXTURE_2D,at,N,fe[0].width,fe[0].height);for(let de=0,bt=fe.length;de<bt;de++)ie=fe[de],w.format!==qi?we!==null?ve?De&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,ie.width,ie.height,we,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,de,N,ie.width,ie.height,0,ie.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?De&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ie.width,ie.height,we,Ge,ie.data):t.texImage2D(n.TEXTURE_2D,de,N,ie.width,ie.height,0,we,Ge,ie.data)}else if(w.isDataArrayTexture)if(ve){if(Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,N,ae.width,ae.height,ae.depth),De)if(w.layerUpdates.size>0){let de=Cm(ae.width,ae.height,w.format,w.type);for(let bt of w.layerUpdates){let Ke=ae.data.subarray(bt*de/ae.data.BYTES_PER_ELEMENT,(bt+1)*de/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,bt,ae.width,ae.height,1,we,Ge,Ke)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,we,Ge,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,ae.width,ae.height,ae.depth,0,we,Ge,ae.data);else if(w.isData3DTexture)ve?(Ce&&t.texStorage3D(n.TEXTURE_3D,at,N,ae.width,ae.height,ae.depth),De&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,we,Ge,ae.data)):t.texImage3D(n.TEXTURE_3D,0,N,ae.width,ae.height,ae.depth,0,we,Ge,ae.data);else if(w.isFramebufferTexture){if(Ce)if(ve)t.texStorage2D(n.TEXTURE_2D,at,N,ae.width,ae.height);else{let de=ae.width,bt=ae.height;for(let Ke=0;Ke<at;Ke++)t.texImage2D(n.TEXTURE_2D,Ke,N,de,bt,0,we,Ge,null),de>>=1,bt>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let de=n.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==de){de.appendChild(ae),f.add(w),de.onpaint=St=>{let Pn=St.changedElements;for(let Cr of f)Pn.includes(Cr.image)&&(Cr.needsUpdate=!0)},de.requestPaint();return}let bt;try{bt=de.getElementImageDefaultSize(ae)}catch(St){if(St.name!=="InvalidStateError")throw St;de.requestPaint();return}let Ke=Math.ceil(bt.width),ke=Math.ceil(bt.height);if(Ke===0||ke===0)return;(Ce||P.__width!==Ke||P.__height!==ke)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ke,ke,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ke,P.__height=ke),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ae,{width:Ke,height:ke}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ve&&Ce){let de=gt(fe[0]);t.texStorage2D(n.TEXTURE_2D,at,N,de.width,de.height)}for(let de=0,bt=fe.length;de<bt;de++)ie=fe[de],ve?De&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,we,Ge,ie):t.texImage2D(n.TEXTURE_2D,de,N,we,Ge,ie);w.generateMipmaps=!1}else if(ve){if(Ce){let de=gt(ae);t.texStorage2D(n.TEXTURE_2D,at,N,de.width,de.height)}De&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,Ge,ae)}else t.texImage2D(n.TEXTURE_2D,0,N,we,Ge,ae);C(w)&&w.mipmapsAutoUpdate===!0&&A(ue),Te.__version=be.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ir(P,w,Y){if(w.image.length!==6)return;let ue=Qt(P,w),le=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let be=i.get(le);if(le.version!==be.__version||ue===!0){t.activeTexture(n.TEXTURE0+Y);let Te=Pt.getPrimaries(Pt.workingColorSpace),se=w.colorSpace===ur?null:Pt.getPrimaries(w.colorSpace),ae=w.colorSpace===ur||Te===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let we=w.isCompressedTexture||w.image[0].isCompressedTexture,Ge=w.image[0]&&w.image[0].isDataTexture,N=[];for(let ke=0;ke<6;ke++)!we&&!Ge?N[ke]=S(w.image[ke],!0,r.maxCubemapSize):N[ke]=Ge?w.image[ke].image:w.image[ke],N[ke]=st(w,N[ke]);let ie=N[0],fe=s.convert(w.format,w.colorSpace),ve=s.convert(w.type),Ce=R(w.internalFormat,fe,ve,w.normalized,w.colorSpace),De=w.isVideoTexture!==!0,at=be.__version===void 0||ue===!0,de=le.dataReady,bt=E(w,ie);qt(n.TEXTURE_CUBE_MAP,w);let Ke;if(w.isDepthTexture){if(Ce=x(w.format===us,w.type),at)if(De)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ce,ie.width,ie.height);else for(let ke=0;ke<6;ke++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,ie.width,ie.height,0,fe,ve,null)}else if(we){De&&at&&t.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Ce,ie.width,ie.height);for(let ke=0;ke<6;ke++){Ke=N[ke].mipmaps;for(let St=0;St<Ke.length;St++){let Pn=Ke[St];w.format!==qi?fe!==null?De?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St,0,0,Pn.width,Pn.height,fe,Pn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St,Ce,Pn.width,Pn.height,0,Pn.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St,0,0,Pn.width,Pn.height,fe,ve,Pn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St,Ce,Pn.width,Pn.height,0,fe,ve,Pn.data)}}}else{if(Ke=w.mipmaps,De&&at){Ke.length>0&&bt++;let ke=gt(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Ce,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Ge){De?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,N[ke].width,N[ke].height,fe,ve,N[ke].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,N[ke].width,N[ke].height,0,fe,ve,N[ke].data);for(let St=0;St<Ke.length;St++){let Cr=Ke[St].image[ke].image;De?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St+1,0,0,Cr.width,Cr.height,fe,ve,Cr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St+1,Ce,Cr.width,Cr.height,0,fe,ve,Cr.data)}}else{De?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,fe,ve,N[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,fe,ve,N[ke]);for(let St=0;St<Ke.length;St++){let Pn=Ke[St];De?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St+1,0,0,fe,ve,Pn.image[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St+1,Ce,fe,ve,Pn.image[ke])}}}C(w)&&w.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),be.__version=le.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function un(P,w,Y,ue,le,be){let Te=s.convert(Y.format,Y.colorSpace),se=s.convert(Y.type),ae=R(Y.internalFormat,Te,se,Y.normalized,Y.colorSpace),we=i.get(w),Ge=i.get(Y);if(Ge.__renderTarget=w,!we.__hasExternalTextures){let N=Math.max(1,w.width>>be),ie=Math.max(1,w.height>>be);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,be,ae,N,ie,w.depth,0,Te,se,null):t.texImage2D(le,be,ae,N,ie,0,Te,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Me(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,le,Ge.__webglTexture,0,dn(w)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,le,Ge.__webglTexture,be),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Rr(P,w,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let ue=w.depthTexture,le=ue&&ue.isDepthTexture?ue.type:null,be=x(w.stencilBuffer,le),Te=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dn(w),be,w.width,w.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,dn(w),be,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,be,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,P)}else{let ue=w.textures;for(let le=0;le<ue.length;le++){let be=ue[le],Te=s.convert(be.format,be.colorSpace),se=s.convert(be.type),ae=R(be.internalFormat,Te,se,be.normalized,be.colorSpace);Me(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dn(w),ae,w.width,w.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,dn(w),ae,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ae,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ei(P,w,Y){let ue=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(w.depthTexture);le.__renderTarget=w;let be=ue?w.depthTexture.image[0]:w.depthTexture.image;(!le.__webglTexture||be.width!==w.width||be.height!==w.height)&&(be.width=w.width,be.height=w.height,w.depthTexture.needsUpdate=!0),ue?xe(w.depthTexture,0):_e(w.depthTexture,0);let Te=le.__webglTexture,se=dn(w),ae=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,we=w.depthTexture.format===us?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ns)Me(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ae,Te,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,we,ae,Te,0);else if(w.depthTexture.format===us)Me(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ae,Te,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,we,ae,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oi(P){let w=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ue=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ue){let le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",le)};ue.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=ue}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let ue=0;ue<6;ue++)ei(w.__webglFramebuffer[ue],P,ue);else P.texture.mipmaps.length>0?ei(w.__webglFramebuffer[0],P,0):ei(w.__webglFramebuffer,P,0);else if(Y){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=n.createRenderbuffer(),Rr(w.__webglDepthbuffer[ue],P,!1);else{let le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,be)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Rr(w.__webglDepthbuffer,P,!1);else{let le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rr(P,w,Y){let ue=i.get(P);w!==void 0&&un(ue.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Oi(P)}function sr(P){let w=P.texture,Y=i.get(P),ue=i.get(w);P.addEventListener("dispose",j),z(P);let le=P.textures,be=P.isWebGLCubeRenderTarget===!0,Te=le.length>1;if(Te||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=w.version,a.memory.textures++),be){Y.__webglFramebuffer=[];for(let se=0;se<6;se++)if(w.mipmaps.length>0){Y.__webglFramebuffer[se]=[];for(let ae=0;ae<w.mipmaps.length;ae++)Y.__webglFramebuffer[se][ae]=n.createFramebuffer()}else Y.__webglFramebuffer[se]=n.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let se=0;se<w.mipmaps.length;se++)Y.__webglFramebuffer[se]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Te)for(let se=0,ae=le.length;se<ae;se++){let we=i.get(le[se]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Me(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let se=0;se<le.length;se++){let ae=le[se];Y.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[se]);let we=s.convert(ae.format,ae.colorSpace),Ge=s.convert(ae.type),N=R(ae.internalFormat,we,Ge,ae.normalized,ae.colorSpace,P.isXRRenderTarget===!0),ie=dn(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,N,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,Y.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Rr(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(be){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),qt(n.TEXTURE_CUBE_MAP,w);for(let se=0;se<6;se++)if(w.mipmaps.length>0)for(let ae=0;ae<w.mipmaps.length;ae++)un(Y.__webglFramebuffer[se][ae],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else un(Y.__webglFramebuffer[se],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);C(w)?A(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let se=0,ae=le.length;se<ae;se++){let we=le[se],Ge=i.get(we),N=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Ge.__webglTexture),qt(N,we),un(Y.__webglFramebuffer,P,we,n.COLOR_ATTACHMENT0+se,N,0),C(we)&&A(N)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,ue.__webglTexture),qt(se,w),w.mipmaps.length>0)for(let ae=0;ae<w.mipmaps.length;ae++)un(Y.__webglFramebuffer[ae],P,w,n.COLOR_ATTACHMENT0,se,ae);else un(Y.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,se,0);C(w)?A(se):w.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Oi(P)}function V(P){let w=P.textures;for(let Y=0,ue=w.length;Y<ue;Y++){let le=w[Y];if(C(le)&&le.mipmapsAutoUpdate===!0){let be=I(P),Te=i.get(le).__webglTexture;t.bindTexture(be,Te),A(be),t.unbindTexture()}}}let ar=[];function fn(P){if(P.samples>0){if(Me(P)===!1){let w=P.textures,Y=P.width,ue=P.height,le=n.COLOR_BUFFER_BIT,be=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(P),se=w.length>1;if(se)for(let we=0;we<w.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<w.length;we++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let Ge=i.get(w[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ge,0)}n.blitFramebuffer(0,0,Y,ue,0,0,Y,ue,le,n.NEAREST),l===!0&&(ar.length=0,ar.push(n.COLOR_ATTACHMENT0+we),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ar.push(be),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ar))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let we=0;we<w.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let Ge=i.get(w[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function dn(P){return Math.min(r.maxSamples,P.samples)}function Me(P){let w=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function zn(P){let w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function st(P,w){let Y=P.colorSpace,ue=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==ro&&Y!==ur&&(Pt.getTransfer(Y)===Kt?(ue!==qi||le!==Wi)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",Y)),w}function gt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=oe,this.getTextureUnits=ye,this.setTextureUnits=Re,this.setTexture2D=_e,this.setTexture2DArray=Oe,this.setTexture3D=Le,this.setTextureCube=xe,this.rebindTextures=rr,this.setupRenderTarget=sr,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=fn,this.setupDepthRenderbuffer=Oi,this.setupFrameBufferTexture=un,this.useMultisampledRTT=Me,this.dispose=q}function cT(n,e){function t(i,r=ur){let s,a=Pt.getTransfer(r);if(i===Wi)return n.UNSIGNED_BYTE;if(i===nf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===dm)return n.BYTE;if(i===pm)return n.SHORT;if(i===bl)return n.UNSIGNED_SHORT;if(i===tf)return n.INT;if(i===Ur)return n.UNSIGNED_INT;if(i===hr)return n.FLOAT;if(i===Fr)return n.HALF_FLOAT;if(i===xm)return n.ALPHA;if(i===vm)return n.RGB;if(i===qi)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===us)return n.DEPTH_STENCIL;if(i===ym)return n.RED;if(i===sf)return n.RED_INTEGER;if(i===Sa)return n.RG;if(i===af)return n.RG_INTEGER;if(i===of)return n.RGBA_INTEGER;if(i===Fc||i===Oc||i===zc||i===Bc)if(a===Kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lf||i===cf||i===hf||i===uf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===lf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ff||i===df||i===pf||i===mf||i===gf||i===Vc||i===xf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ff||i===df)return a===Kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===pf)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===mf)return s.COMPRESSED_R11_EAC;if(i===gf)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Vc)return s.COMPRESSED_RG11_EAC;if(i===xf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vf||i===yf||i===_f||i===bf||i===wf||i===Sf||i===Mf||i===Tf||i===Af||i===Ef||i===Rf||i===Cf||i===If||i===Pf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===vf)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yf)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_f)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bf)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wf)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sf)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mf)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tf)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Af)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ef)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rf)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cf)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===If)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pf)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lf||i===Df||i===kf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Lf)return a===Kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Df)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nf||i===Uf||i===Hc||i===Ff)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Nf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Uf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ff)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ho?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var hT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uT=`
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

}`,Wm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Cc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new as({vertexShader:hT,fragmentShader:uT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new Ic(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qm=class extends is{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new Wm,g={},S=t.getContextAttributes(),C=null,A=null,I=[],R=[],x=new Et,E=null,z=null,U=new Si;U.viewport=new ln;let B=new Si;B.viewport=new ln;let j=[U,B],L=new ju,O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let _e=I[ne];return _e===void 0&&(_e=new ml,I[ne]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(ne){let _e=I[ne];return _e===void 0&&(_e=new ml,I[ne]=_e),_e.getGripSpace()},this.getHand=function(ne){let _e=I[ne];return _e===void 0&&(_e=new ml,I[ne]=_e),_e.getHandSpace()};function $(ne){let _e=R.indexOf(ne.inputSource);if(_e===-1)return;let Oe=I[_e];Oe!==void 0&&(Oe.update(ne.inputSource,ne.frame,c||a),Oe.dispatchEvent({type:ne.type,data:ne.inputSource}))}function X(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",re);for(let ne=0;ne<I.length;ne++){let _e=R[ne];_e!==null&&(R[ne]=null,I[ne].disconnect(_e))}O=null,q=null,m.reset();for(let ne in g)delete g[ne];if(e.setRenderTarget(C),d=null,h=null,f=null,r=null,A=null,lt.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),z!==null){let ne=z.camera;ne.fov=z.fov,ne.zoom=z.zoom,ne.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",X),r.addEventListener("inputsourceschange",re),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,Le=null,xe=null;S.depth&&(xe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=S.stencil?us:ns,Le=S.stencil?ho:Ur);let nt={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(nt),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),A=new Hi(h.textureWidth,h.textureHeight,{format:qi,type:Wi,depthTexture:new ks(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Oe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Oe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new Hi(d.framebufferWidth,d.framebufferHeight,{format:qi,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),lt.setContext(r),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(ne){for(let _e=0;_e<ne.removed.length;_e++){let Oe=ne.removed[_e],Le=R.indexOf(Oe);Le>=0&&(R[Le]=null,I[Le].disconnect(Oe))}for(let _e=0;_e<ne.added.length;_e++){let Oe=ne.added[_e],Le=R.indexOf(Oe);if(Le===-1){for(let nt=0;nt<I.length;nt++)if(nt>=R.length){R.push(Oe),Le=nt;break}else if(R[nt]===null){R[nt]=Oe,Le=nt;break}if(Le===-1)break}let xe=I[Le];xe&&xe.connect(Oe)}}function W(ne,_e){_e===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(_e.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let _e=ne.near,Oe=ne.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(Oe=m.depthFar)),L.near=B.near=U.near=_e,L.far=B.far=U.far=Oe,(O!==L.near||q!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,q=L.far),L.layers.mask=ne.layers.mask|6,U.layers.mask=L.layers.mask&-5,B.layers.mask=L.layers.mask&-3;let Le=ne.parent,xe=L.cameras;W(L,Le);for(let nt=0;nt<xe.length;nt++)W(xe[nt],Le);L.projectionMatrix.copy(U.projectionMatrix),L.projectionMatrixInverse.copy(U.projectionMatrixInverse),z===null&&ne.isPerspectiveCamera&&(z={camera:ne,fov:ne.fov,zoom:ne.zoom}),oe(ne,L,Le)};function oe(ne,_e,Oe){Oe===null?ne.matrix.copy(_e.matrixWorld):(ne.matrix.copy(Oe.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(_e.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(_e.projectionMatrix),ne.projectionMatrixInverse.copy(_e.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=ku*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ne){l=ne,h!==null&&(h.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(ne){return g[ne]};let ye=null;function Re(ne,_e){if(u=_e.getViewerPose(c||a),p=_e,u!==null){let Oe=u.views;d!==null&&(e.setRenderTargetFramebuffer(A,d.framebuffer),e.setRenderTarget(A));let Le=!1;Oe.length!==L.cameras.length&&(L.cameras.length=0,Le=!0);for(let tt=0;tt<Oe.length;tt++){let qt=Oe[tt],Qt=null;if(d!==null)Qt=d.getViewport(qt);else{let Qn=f.getViewSubImage(h,qt);Qt=Qn.viewport,tt===0&&(e.setRenderTargetTextures(A,Qn.colorTexture,Qn.depthStencilTexture),e.setRenderTarget(A))}let Nt=j[tt];Nt===void 0&&(Nt=new Si,Nt.layers.enable(tt),Nt.viewport=new ln,j[tt]=Nt),Nt.matrix.fromArray(qt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(qt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),tt===0&&(L.matrix.copy(Nt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Le===!0&&L.cameras.push(Nt)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let tt=f.getDepthInformation(Oe[0]);tt&&tt.isValid&&tt.texture&&m.init(tt,r.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let tt=0;tt<Oe.length;tt++){let qt=Oe[tt].camera;if(qt){let Qt=g[qt];Qt||(Qt=new Cc,g[qt]=Qt);let Nt=f.getCameraImage(qt);Qt.sourceTexture=Nt}}}}for(let Oe=0;Oe<I.length;Oe++){let Le=R[Oe],xe=I[Oe];Le!==null&&xe!==void 0&&xe.update(Le,_e,c||a)}ye&&ye(ne,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),p=null}let lt=new Ox;lt.setAnimationLoop(Re),this.setAnimationLoop=function(ne){ye=ne},this.dispose=function(){}}},fT=new Mt,Zx=new ut;Zx.set(-1,0,0,0,1,0,0,0,1);function dT(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Am(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,S,C,A){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,A)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,C):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),C=S.envMap,A=S.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(fT.makeRotationFromEuler(A)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Zx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=C*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function pT(n,e,t,i){let r={},s={};function a(S,C){let A=C.program;i.uniformBlockBinding(S,A,r[S.id])}function o(S,C){let A=r[S.id];A===void 0&&(p(S),A=l(S),r[S.id]=A,S.addEventListener("dispose",m));let I=C.program;i.updateUBOMapping(S,I);let R=e.render.frame;s[S.id]!==R&&(c(S),s[S.id]=R)}function l(S){let C=n.createBuffer(),A=S.__size,I=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,A,I),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(S){let C=r[S.id],A=S.uniforms,I=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let R=0,x=A.length;R<x;R++){let E=A[R];if(Array.isArray(E))for(let z=0,U=E.length;z<U;z++)u(E[z],R,z,I);else u(E,R,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,C,A,I){if(h(S,C,A,I)===!0){let R=S.__offset,x=S.value;if(Array.isArray(x)){let E=0;for(let z=0;z<x.length;z++){let U=x[z],B=v(U,!0);f(U,S.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,S.__data)}}function f(S,C,A){typeof S=="number"||typeof S=="boolean"?C[A]=S:S.isMatrix3?(C[A]=S.elements[0],C[A+1]=S.elements[1],C[A+2]=S.elements[2],C[A+3]=0,C[A+4]=S.elements[3],C[A+5]=S.elements[4],C[A+6]=S.elements[5],C[A+7]=0,C[A+8]=S.elements[6],C[A+9]=S.elements[7],C[A+10]=S.elements[8],C[A+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-A),A):S.toArray(C,A)}function h(S,C,A,I){let R=S.value,x=C+"_"+A;if(Array.isArray(R)){I[x]===void 0&&(I[x]=[]);let E=I[x],z=!1;for(let U=0;U<R.length;U++)d(R[U],E,U)===!0&&(z=!0);return z}return d(R,I,x)}function d(S,C,A){if(C[A]===void 0)return typeof S=="number"||typeof S=="boolean"?C[A]=S:ArrayBuffer.isView(S)?C[A]=S.slice():C[A]=S.clone(),!0;{let I=C[A];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return C[A]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(I.equals(S)===!1)return I.copy(S),!0}}return!1}function p(S){let C=S.uniforms,A=0,I=16;for(let x=0,E=C.length;x<E;x++){let z=Array.isArray(C[x])?C[x]:[C[x]];for(let U=0,B=z.length;U<B;U++){let j=z[U],L=Array.isArray(j.value)?j.value:[j.value],O=Array.isArray(C[x])||Array.isArray(j.value),q=A;for(let X=0,re=L.length;X<re;X++){let W=L[X],oe=v(W,O),ye=A%I,Re=ye%oe.boundary,lt=ye+Re;A+=Re,lt!==0&&I-lt<oe.storage&&(A+=I-lt),X===0&&(q=A),A+=oe.storage}let $=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new $((A-q)/Float32Array.BYTES_PER_ELEMENT),j.__offset=q}}let R=A%I;return R>0&&(A+=I-R),S.__size=A,S.__cache={},this}function v(S,C){let A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=16,A.storage=48):S.isMatrix4?(A.boundary=16,A.storage=64):S.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(A.boundary=16,A.storage=S.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(S){let C=S.target;C.removeEventListener("dispose",m),n.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function g(){for(let S in r)n.deleteBuffer(r[S]);r={},s={}}return{bind:a,update:o,dispose:g}}var mT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fs=null;function gT(){return fs===null&&(fs=new xl(mT,16,16,Sa,Fr),fs.name="DFG_LUT",fs.minFilter=ti,fs.magFilter=ti,fs.wrapS=es,fs.wrapT=es,fs.generateMipmaps=!1,fs.needsUpdate=!0),fs}var Wf=class{constructor(e={}){let{canvas:t=cx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Wi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=d,m=new Set([of,af,sf]),g=new Set([Wi,Ur,bl,ho,nf,rf]),S=new Uint32Array(4),C=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,R=null,x=[],E=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,B=!1,j=null,L=null,O=null,q=null;this._outputColorSpace=Vi;let $=0,X=0,re=null,W=-1,oe=null,ye=new ln,Re=new ln,lt=null,ne=new Wt(0),_e=0,Oe=t.width,Le=t.height,xe=1,nt=null,yn=null,tt=new ln(0,0,Oe,Le),qt=new ln(0,0,Oe,Le),Qt=!1,Nt=new oo,Qn=new Ou,_n=!1,ir=!1,un=new Mt,Rr=new H,ei=new ln,Oi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rr=!1;function sr(){return re===null?xe:1}let V=i;function ar(T,F){return t.getContext(T,F)}let fn,dn,Me,zn,st,gt,P,w,Y,ue,le,be,Te,se,ae,we,Ge,N,ie,fe,ve,Ce,De;try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",bt,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",ke,!1),V===null){let F="webgl2";if(V=ar(F,T),V===null)throw ar(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(T){throw t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),it("WebGLRenderer: "+T.message),T}function at(){fn=new EM(V),fn.init(),ve=new cT(V,fn),dn=new gM(V,fn,e,ve),Me=new oT(V,fn),dn.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),L=V.createFramebuffer(),O=V.createFramebuffer(),q=V.createFramebuffer(),zn=new IM(V),st=new Y3,gt=new lT(V,fn,Me,st,dn,ve,zn),P=new AM(U),w=new Cw(V),Ce=new pM(V,w),Y=new RM(V,w,zn,Ce),ue=new LM(V,Y,w,Ce,zn),N=new PM(V,dn,gt),ae=new xM(st),le=new X3(U,P,fn,dn,Ce,ae),be=new dT(U,st),Te=new J3,se=new tT(fn),Ge=new dM(U,P,Me,ue,p,l),we=new aT(U,ue,dn),De=new pT(V,zn,dn,Me),ie=new mM(V,fn,zn),fe=new CM(V,fn,zn),zn.programs=le.programs,U.capabilities=dn,U.extensions=fn,U.properties=st,U.renderLists=Te,U.shadowMap=we,U.state=Me,U.info=zn}v!==Wi&&(z=new kM(v,t.width,t.height,o,r,s));let de=new qm(U,V);this.xr=de,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=fn.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=fn.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(T){T===void 0||T===xe||(xe=T,this.setSize(Oe,Le,!1))},this.getSize=function(T){return T.set(Oe,Le)},this.setSize=function(T,F,Q=!0){if(de.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=T,Le=F,t.width=Math.floor(T*xe),t.height=Math.floor(F*xe),Q===!0&&(t.style.width=T+"px",t.style.height=F+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Oe*xe,Le*xe).floor()},this.setDrawingBufferSize=function(T,F,Q){Oe=T,Le=F,xe=Q,t.width=Math.floor(T*Q),t.height=Math.floor(F*Q),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(v===Wi){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ye)},this.getViewport=function(T){return T.copy(tt)},this.setViewport=function(T,F,Q,Z){T.isVector4?tt.set(T.x,T.y,T.z,T.w):tt.set(T,F,Q,Z),Me.viewport(ye.copy(tt).multiplyScalar(sr()).round())},this.getScissor=function(T){return T.copy(qt)},this.setScissor=function(T,F,Q,Z){T.isVector4?qt.set(T.x,T.y,T.z,T.w):qt.set(T,F,Q,Z),Me.scissor(Re.copy(qt).multiplyScalar(sr()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(T){Me.setScissorTest(Qt=T)},this.setOpaqueSort=function(T){nt=T},this.setTransparentSort=function(T){yn=T},this.getClearColor=function(T){return T.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Q=!0){let Z=0;if(T){let J=!1;if(re!==null){let Ae=re.texture.format;J=m.has(Ae)}if(J){let Ae=re.texture.type,We=g.has(Ae),Ee=Ge.getClearColor(),Fe=Ge.getClearAlpha(),Qe=Ee.r,ct=Ee.g,Ut=Ee.b;We?(S[0]=Qe,S[1]=ct,S[2]=Ut,S[3]=Fe,V.clearBufferuiv(V.COLOR,0,S)):(C[0]=Qe,C[1]=ct,C[2]=Ut,C[3]=Fe,V.clearBufferiv(V.COLOR,0,C))}else Z|=V.COLOR_BUFFER_BIT}F&&(Z|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),j=T},this.dispose=function(){t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),z!==null&&z.dispose(),Ge.dispose(),Te.dispose(),se.dispose(),gt.dispose(),st.dispose(),P.dispose(),ue.dispose(),Y.dispose(),Ce.dispose(),De.dispose(),le.dispose(),de.dispose(),de.removeEventListener("sessionstart",Yg),de.removeEventListener("sessionend",Zg),Ka.stop()};function bt(T){T.preventDefault(),Mm("WebGLRenderer: Context Lost."),B=!0}function Ke(){Mm("WebGLRenderer: Context Restored."),B=!1;let T=zn.autoReset,F=we.enabled,Q=we.autoUpdate,Z=we.needsUpdate,J=we.type;at(),zn.autoReset=T,we.enabled=F,we.autoUpdate=Q,we.needsUpdate=Z,we.type=J}function ke(T){it("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function St(T){let F=T.target;F.removeEventListener("dispose",St),Pn(F)}function Pn(T){Cr(T),st.remove(T)}function Cr(T){let F=st.get(T).programs;F!==void 0&&(F.forEach(function(Q){le.releaseProgram(Q)}),(T.isShaderMaterial||T.isNodeMaterial)&&le.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Q,Z,J,Ae){F===null&&(F=Oi);let We=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ee=zb(T,F,Q,Z,J);Me.setMaterial(Z,We);let Fe=Q.index,Qe=1;if(Z.wireframe===!0){if(Fe=Y.getWireframeAttribute(Q),Fe===void 0)return;Qe=2}let ct=Q.drawRange,Ut=Q.attributes.position,Ye=ct.start*Qe,It=(ct.start+ct.count)*Qe;Ae!==null&&(Ye=Math.max(Ye,Ae.start*Qe),It=Math.min(It,(Ae.start+Ae.count)*Qe)),Fe!==null?(Ye=Math.max(Ye,0),It=Math.min(It,Fe.count)):Ut!=null&&(Ye=Math.max(Ye,0),It=Math.min(It,Ut.count));let bn=It-Ye;if(bn<0||bn===1/0)return;Ce.setup(J,Z,Ee,Q,Fe);let rn,en=ie;if(Fe!==null&&(rn=w.get(Fe),en=fe,en.setIndex(rn)),J.isMesh)Z.wireframe===!0?(Me.setLineWidth(Z.wireframeLinewidth*sr()),en.setMode(V.LINES)):en.setMode(V.TRIANGLES);else if(J.isLine){let hi=Z.linewidth;hi===void 0&&(hi=1),Me.setLineWidth(hi*sr()),J.isLineSegments?en.setMode(V.LINES):J.isLineLoop?en.setMode(V.LINE_LOOP):en.setMode(V.LINE_STRIP)}else J.isPoints?en.setMode(V.POINTS):J.isSprite&&en.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(fn.get("WEBGL_multi_draw"))en.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let hi=J._multiDrawStarts,qe=J._multiDrawCounts,wi=J._multiDrawCount,Xt=Fe?w.get(Fe).bytesPerElement:1,$a=st.get(Z).currentProgram.getUniforms();for(let ui=0;ui<wi;ui++)$a.setValue(V,"_gl_DrawID",ui),en.render(hi[ui]/Xt,qe[ui])}else if(J.isInstancedMesh)en.renderInstances(Ye,bn,J.count);else if(Q.isInstancedBufferGeometry){let hi=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,qe=Math.min(Q.instanceCount,hi);en.renderInstances(Ye,bn,qe)}else en.render(Ye,bn)};function Xg(T,F,Q,Z){j!==null&&T.isNodeMaterial&&j.setObject(Z,T),_n===!0&&ae.setState(T,Q,!1),T.transparent===!0&&T.side===pi&&T.forceSinglePass===!1?(T.side=Mi,T.needsUpdate=!0,fc(T,F,Z),T.side=ba,T.needsUpdate=!0,fc(T,F,Z),T.side=pi):fc(T,F,Z)}this.compile=function(T,F,Q=null){Q===null&&(Q=T),j!==null&&j.renderStart(T,F,Q),R=se.get(Q),R.init(F),E.push(R),Q.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(R.pushLight(J),J.castShadow&&R.pushShadow(J))}),T!==Q&&T.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(R.pushLight(J),J.castShadow&&R.pushShadow(J))}),R.setupLights(),j!==null&&j.updateLights(R.state.lightsArray),ir=this.localClippingEnabled,_n=ae.init(this.clippingPlanes,ir),_n===!0&&ae.setGlobalState(this.clippingPlanes,F),j!==null&&we.render(R.state.shadowsArray,Q,F);let Z=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ae=J.material;if(Ae)if(Array.isArray(Ae))for(let We=0;We<Ae.length;We++){let Ee=Ae[We];Xg(Ee,Q,F,J),Z.add(Ee)}else Xg(Ae,Q,F,J),Z.add(Ae)}),R=E.pop(),j!==null&&j.renderEnd(),Z},this.compileAsync=function(T,F,Q=null){let Z=this.compile(T,F,Q);return new Promise(J=>{function Ae(){if(Z.forEach(function(We){let Fe=st.get(We).currentProgram;(Fe===void 0||Fe.isReady())&&Z.delete(We)}),Z.size===0){J(T);return}setTimeout(Ae,10)}fn.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let _p=null;function Fb(T){_p&&_p(T)}function Yg(){Ka.stop()}function Zg(){Ka.start()}let Ka=new Ox;Ka.setAnimationLoop(Fb),typeof self<"u"&&Ka.setContext(self),this.setAnimationLoop=function(T){_p=T,de.setAnimationLoop(T),T===null?Ka.stop():Ka.start()},de.addEventListener("sessionstart",Yg),de.addEventListener("sessionend",Zg),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;j!==null&&j.renderStart(T,F);let Q=de.enabled===!0&&de.isPresenting===!0,Z=z!==null&&(re===null||Q)&&z.begin(U,re);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(F),F=de.getCamera()),T.isScene===!0&&T.onBeforeRender(U,T,F,re),R=se.get(T,E.length),R.init(F),R.state.textureUnits=gt.getTextureUnits(),E.push(R),un.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Qn.setFromArrayCamera(F):Nt.setFromProjectionMatrix(un,lr,F.reversedDepth),ir=this.localClippingEnabled,_n=ae.init(this.clippingPlanes,ir),I=Te.get(T,x.length),I.init(),x.push(I),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let We=U.xr.getDepthSensingMesh();We!==null&&bp(We,F,-1/0,U.sortObjects)}bp(T,F,0,U.sortObjects),I.finish(),j!==null&&j.updateLights(R.state.lightsArray),U.sortObjects===!0&&I.sort(nt,yn),rr=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,rr&&Ge.addToRenderList(I,T),this.info.autoReset===!0&&this.info.reset(),_n===!0&&ae.beginShadows();let J=R.state.shadowsArray;if(we.render(J,T,F),_n===!0&&ae.endShadows(),(Z&&z.hasRenderPass())===!1){let We=I.opaque,Ee=I.transmissive;if(R.setupLights(),F.isArrayCamera){let Fe=F.cameras;if(Ee.length>0)for(let Qe=0,ct=Fe.length;Qe<ct;Qe++){let Ut=Fe[Qe];Kg(We,Ee,T,Ut)}rr&&Ge.render(T);for(let Qe=0,ct=Fe.length;Qe<ct;Qe++){let Ut=Fe[Qe];Jg(I,T,Ut,Ut.viewport)}}else Ee.length>0&&Kg(We,Ee,T,F),rr&&Ge.render(T),Jg(I,T,F)}re!==null&&X===0&&(gt.updateMultisampleRenderTarget(re),gt.updateRenderTargetMipmap(re)),Z&&z.end(U),T.isScene===!0&&T.onAfterRender(U,T,F),Ce.resetDefaultState(),W=-1,oe=null,E.pop(),E.length>0?(R=E[E.length-1],gt.setTextureUnits(R.state.textureUnits),_n===!0&&ae.setGlobalState(U.clippingPlanes,R.state.camera)):R=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,j!==null&&j.renderEnd()};function bp(T,F,Q,Z){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){let We=F.isArrayCamera?Qn:Nt;if(!T.frustumCulled||T.intersectsFrustum(We)){Z&&ei.setFromMatrixPosition(T.matrixWorld).applyMatrix4(un);let Ee=ue.update(T),Fe=T.material;Fe.visible&&I.push(T,Ee,Fe,Q,ei.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let We=F.isArrayCamera?Qn:Nt;if(!T.frustumCulled||T.intersectsFrustum(We)){let Ee=ue.update(T),Fe=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ei.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ei.copy(Ee.boundingSphere.center)),ei.applyMatrix4(T.matrixWorld).applyMatrix4(un)),Array.isArray(Fe)){let Qe=Ee.groups;for(let ct=0,Ut=Qe.length;ct<Ut;ct++){let Ye=Qe[ct],It=Fe[Ye.materialIndex];It&&It.visible&&I.push(T,Ee,It,Q,ei.z,Ye,F)}}else Fe.visible&&I.push(T,Ee,Fe,Q,ei.z,null,F)}}}let Ae=T.children;for(let We=0,Ee=Ae.length;We<Ee;We++)bp(Ae[We],F,Q,Z)}function Jg(T,F,Q,Z){let{opaque:J,transmissive:Ae,transparent:We}=T;R.setupLightsView(Q),_n===!0&&ae.setGlobalState(U.clippingPlanes,Q),Z&&Me.viewport(ye.copy(Z)),J.length>0&&Kh(J,F,Q),Ae.length>0&&Kh(Ae,F,Q),We.length>0&&Kh(We,F,Q),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Kg(T,F,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Z.id]===void 0){let Ye=fn.has("EXT_color_buffer_half_float")||fn.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Z.id]=new Hi(1,1,{generateMipmaps:!0,type:Ye?Fr:Wi,minFilter:hs,samples:Math.max(4,dn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let Ae=R.state.transmissionRenderTarget[Z.id],We=Z.viewport||ye;Ae.setSize(We.z*U.transmissionResolutionScale,We.w*U.transmissionResolutionScale);let Ee=U.getRenderTarget(),Fe=U.getActiveCubeFace(),Qe=U.getActiveMipmapLevel();U.setRenderTarget(Ae),U.getClearColor(ne),_e=U.getClearAlpha(),_e<1&&U.setClearColor(16777215,.5),U.clear(),rr&&Ge.render(Q);let ct=U.toneMapping;U.toneMapping=cs;let Ut=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),R.setupLightsView(Z),_n===!0&&ae.setGlobalState(U.clippingPlanes,Z),Kh(T,Q,Z),gt.updateMultisampleRenderTarget(Ae),gt.updateRenderTargetMipmap(Ae),fn.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let It=0,bn=F.length;It<bn;It++){let rn=F[It],{object:en,geometry:hi,material:qe,group:wi}=rn;if(qe.side===pi&&en.layers.test(Z.layers)){let Xt=qe.side;qe.side=Mi,qe.needsUpdate=!0,$g(en,Q,Z,hi,qe,wi),qe.side=Xt,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(gt.updateMultisampleRenderTarget(Ae),gt.updateRenderTargetMipmap(Ae))}U.setRenderTarget(Ee,Fe,Qe),U.setClearColor(ne,_e),Ut!==void 0&&(Z.viewport=Ut),U.toneMapping=ct}function Kh(T,F,Q){let Z=F.isScene===!0?F.overrideMaterial:null;for(let J=0,Ae=T.length;J<Ae;J++){let We=T[J],{object:Ee,geometry:Fe,group:Qe}=We,ct=We.material;ct.allowOverride===!0&&Z!==null&&(ct=Z),Ee.layers.test(Q.layers)&&$g(Ee,F,Q,Fe,ct,Qe)}}function $g(T,F,Q,Z,J,Ae){j!==null&&J.isNodeMaterial&&j.setObject(T,J),T.onBeforeRender(U,F,Q,Z,J,Ae),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(U,F,Q,Z,T,Ae),J.transparent===!0&&J.side===pi&&J.forceSinglePass===!1?(J.side=Mi,J.needsUpdate=!0,U.renderBufferDirect(Q,F,Z,J,T,Ae),J.side=ba,J.needsUpdate=!0,U.renderBufferDirect(Q,F,Z,J,T,Ae),J.side=pi):U.renderBufferDirect(Q,F,Z,J,T,Ae),T.onAfterRender(U,F,Q,Z,J,Ae)}function jg(T){let F=0;for(let Q of T)Q.texture!==null&&F++;return F}function fc(T,F,Q){F.isScene!==!0&&(F=Oi);let Z=st.get(T),J=R.state.lights,Ae=R.state.shadowsArray,We=J.state.version,Ee=le.getParameters(T,J.state,Ae,F,Q,R.state.lightProbeGridArray),Fe=le.getProgramCacheKey(Ee),Qe=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,Z.fog=F.fog;let ct=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=P.get(T.envMap||Z.environment,ct),Z.envMapRotation=Z.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Qe===void 0&&(T.addEventListener("dispose",St),Qe=new Map,Z.programs=Qe,Z.programVariants=new Map);let Ut=Qe.get(Fe);if(Ut!==void 0){if(Z.currentProgram===Ut&&Z.lightsStateVersion===We)return e1(T,Ee),Ut}else Ee.uniforms=le.getUniforms(T),j!==null&&T.isNodeMaterial&&j.build(T,Q,Ee),T.onBeforeCompile(Ee,U),Ut=le.acquireProgram(Ee,Fe),Qe.set(Fe,Ut),Z.uniforms=Ee.uniforms;let Ye=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ye.clippingPlanes=ae.uniform),e1(T,Ee),Z.needsLights=Vb(T),Z.lightsStateVersion=We,Z.needsLights&&(Ye.ambientLightColor.value=J.state.ambient,Ye.sunLights.value=J.state.sun,Ye.sunLightShadows.value=J.state.sunShadow,Ye.directionalLights.value=J.state.directional,Ye.directionalLightShadows.value=J.state.directionalShadow,Ye.spotLights.value=J.state.spot,Ye.spotLightShadows.value=J.state.spotShadow,Ye.rectAreaLights.value=J.state.rectArea,Ye.ltc_1.value=J.state.rectAreaLTC1,Ye.ltc_2.value=J.state.rectAreaLTC2,Ye.pointLights.value=J.state.point,Ye.pointLightShadows.value=J.state.pointShadow,Ye.hemisphereLights.value=J.state.hemi,Ye.sunShadowMatrix.value=J.state.sunShadowMatrix,Ye.sunShadowCascade.value=J.state.sunShadowCascade,Ye.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ye.spotLightMatrix.value=J.state.spotLightMatrix,Ye.spotLightMap.value=J.state.spotLightMap,Ye.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=jg(R.state.lightProbeGridArray),Z.currentProgram=Ut,Z.uniformsList=null,Ut}function Ob(T,F,Q,Z,J){let Ae=st.get(T),We=Ae.currentProgram.id+","+Z+","+J,Ee=Ae.programVariants.get(We);return Ee===void 0?(Ee=fc(T,F,Q),Ae.programVariants.set(We,Ee)):(Ae.currentProgram=Ee,Ae.uniformsList=null,Ae.outputColorSpace=Z,Ae.toneMapping=J),Ee}function Qg(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=wl.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function e1(T,F){let Q=st.get(T);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function zb(T,F,Q,Z,J){F.isScene!==!0&&(F=Oi),gt.resetTextureUnits();let Ae=F.fog,We=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?F.environment:null,Ee=re===null?U.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Pt.workingColorSpace,Fe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Qe=P.get(Z.envMap||We,Fe),ct=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ut=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ye=!!Q.morphAttributes.position,It=!!Q.morphAttributes.normal,bn=!!Q.morphAttributes.color,rn=cs;Z.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(rn=U.toneMapping);let en=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,hi=en!==void 0?en.length:0,qe=st.get(Z),wi=R.state.lights;if(_n===!0&&(ir===!0||T!==oe)){let an=T===oe&&Z.id===W;ae.setState(Z,T,an)}let Xt=!1,$a=!1;Z.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==wi.state.version||J.isBatchedMesh&&qe.batching===!1||!J.isBatchedMesh&&qe.batching===!0||J.isBatchedMesh&&qe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&qe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&qe.instancing===!1||!J.isInstancedMesh&&qe.instancing===!0||J.isSkinnedMesh&&qe.skinning===!1||!J.isSkinnedMesh&&qe.skinning===!0||J.isInstancedMesh&&qe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&qe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&qe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&qe.instancingMorph===!1&&J.morphTexture!==null||qe.envMap!==Qe||Z.fog===!0&&qe.fog!==Ae||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ae.numPlanes||qe.numIntersection!==ae.numIntersection)||qe.vertexAlphas!==ct||qe.vertexTangents!==Ut||qe.morphTargets!==Ye||qe.morphNormals!==It||qe.morphColors!==bn||qe.morphTargetsCount!==hi||qe.numLightProbeGrids!==jg(R.state.lightProbeGridArray)?Xt=!0:(qe.outputColorSpace!==Ee||qe.toneMapping!==rn)&&($a=!0):(Xt=!0,qe.__version=Z.version);let ui=qe.currentProgram;(Xt===!0||$a===!0)&&(ui=$a===!0?Ob(Z,F,J,Ee,rn):fc(Z,F,J),j&&Z.isNodeMaterial&&j.onUpdateProgram(Z,ui,qe));let $h=!1,ca=!1,ja=!1,Gt=ui.getUniforms(),Xn=qe.uniforms;if(Me.useProgram(ui.program)&&($h=!0,ca=!0,ja=!0),Z.id!==W&&(W=Z.id,ca=!0),$h||oe!==T){Me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Gt.setValue(V,"projectionMatrix",T.projectionMatrix),Gt.setValue(V,"viewMatrix",T.matrixWorldInverse);let Bn=Gt.map.cameraPosition;Bn!==void 0&&Bn.setValue(V,Rr.setFromMatrixPosition(T.matrixWorld)),dn.logarithmicDepthBuffer&&Gt.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Gt.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),oe!==T&&(oe=T,ca=!0,ja=!0)}if(qe.needsLights&&(wi.state.sunShadowMap.length>0&&Gt.setValue(V,"sunShadowMap",wi.state.sunShadowMap,gt),wi.state.directionalShadowMap.length>0&&Gt.setValue(V,"directionalShadowMap",wi.state.directionalShadowMap,gt),wi.state.spotShadowMap.length>0&&Gt.setValue(V,"spotShadowMap",wi.state.spotShadowMap,gt),wi.state.pointShadowMap.length>0&&Gt.setValue(V,"pointShadowMap",wi.state.pointShadowMap,gt)),J.isSkinnedMesh){Gt.setOptional(V,J,"bindMatrix"),Gt.setOptional(V,J,"bindMatrixInverse");let an=J.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Gt.setValue(V,"boneTexture",an.boneTexture,gt))}J.isBatchedMesh&&(Gt.setOptional(V,J,"batchingTexture"),Gt.setValue(V,"batchingTexture",J._matricesTexture,gt),Gt.setOptional(V,J,"batchingIdTexture"),Gt.setValue(V,"batchingIdTexture",J._indirectTexture,gt),Gt.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&Gt.setValue(V,"batchingColorTexture",J._colorsTexture,gt));let Ir=Q.morphAttributes;if((Ir.position!==void 0||Ir.normal!==void 0||Ir.color!==void 0)&&N.update(J,Q,ui),(ca||qe.receiveShadow!==J.receiveShadow)&&(qe.receiveShadow=J.receiveShadow,Gt.setValue(V,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&F.environment!==null&&(Xn.envMapIntensity.value=F.environmentIntensity),Xn.dfgLUT!==void 0&&(Xn.dfgLUT.value=gT()),ca){if(Gt.setValue(V,"toneMappingExposure",U.toneMappingExposure),qe.needsLights&&Bb(Xn,ja),Ae&&Z.fog===!0&&be.refreshFogUniforms(Xn,Ae),be.refreshMaterialUniforms(Xn,Z,xe,Le,R.state.transmissionRenderTarget[T.id]),qe.needsLights&&qe.numLightProbeGrids>0){let an=A,Bn=0;for(let $r of R.state.lightProbeGridArray)$r.texture!==null&&(an.textures[Bn]=$r.texture,an.min[Bn]=$r.boundingBox.min,an.max[Bn]=$r.boundingBox.max,an.resolution[Bn]=$r.resolution,an.intensity[Bn]=$r.intensity,Bn++);for(let $r in an)an[$r].length=Bn;Xn.probesSH.value=an.textures,Xn.probesMin.value=an.min,Xn.probesMax.value=an.max,Xn.probesResolution.value=an.resolution,Xn.probesIntensity.value=an.intensity}wl.upload(V,Qg(qe),Xn,gt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(wl.upload(V,Qg(qe),Xn,gt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Gt.setValue(V,"center",J.center),Gt.setValue(V,"modelViewMatrix",J.modelViewMatrix),Gt.setValue(V,"normalMatrix",J.normalMatrix),Gt.setValue(V,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let an=Z.uniformsGroups;for(let Bn=0,$r=an.length;Bn<$r;Bn++){let n1=an[Bn];De.update(n1,ui),De.bind(n1,ui)}}return ui}function Bb(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Vb(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(T,F,Q){let Z=st.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),st.get(T.texture).__webglTexture=F,st.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let Q=st.get(T);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Q=0){re=T,$=F,X=Q;let Z=null,J=!1,Ae=!1;if(T){let Ee=st.get(T);if(Ee.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(V.FRAMEBUFFER,Ee.__webglFramebuffer),ye.copy(T.viewport),Re.copy(T.scissor),lt=T.scissorTest,Me.viewport(ye),Me.scissor(Re),Me.setScissorTest(lt),W=-1;return}else if(Ee.__webglFramebuffer===void 0)gt.setupRenderTarget(T);else if(Ee.__hasExternalTextures)gt.rebindTextures(T,st.get(T.texture).__webglTexture,st.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ct=T.depthTexture;if(Ee.__boundDepthTexture!==ct){if(ct!==null&&st.has(ct)&&(T.width!==ct.image.width||T.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(T)}}let Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ae=!0);let Qe=st.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qe[F])?Z=Qe[F][Q]:Z=Qe[F],J=!0):T.samples>0&&gt.useMultisampledRTT(T)===!1?Z=st.get(T).__webglMultisampledFramebuffer:Array.isArray(Qe)?Z=Qe[Q]:Z=Qe,ye.copy(T.viewport),Re.copy(T.scissor),lt=T.scissorTest}else ye.copy(tt).multiplyScalar(xe).round(),Re.copy(qt).multiplyScalar(xe).round(),lt=Qt;if(Q!==0&&(Z=L),Me.bindFramebuffer(V.FRAMEBUFFER,Z)&&Me.drawBuffers(T,Z),Me.viewport(ye),Me.scissor(Re),Me.setScissorTest(lt),J){let Ee=st.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,Q)}else if(Ae){let Ee=F;for(let Fe=0;Fe<T.textures.length;Fe++){let Qe=st.get(T.textures[Fe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Fe,Qe.__webglTexture,Q,Ee)}}else if(T!==null&&Q!==0){let Ee=st.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ee.__webglTexture,Q)}W=-1};function t1(T){let F=st.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=dn.textureFormatReadable(T.format),F.__typeReadable=dn.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Q,Z,J,Ae,We,Ee=0){if(!(T&&T.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=st.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&We!==void 0&&(Fe=Fe[We]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let Qe=Me.getBoundFramebuffer(V.READ_FRAMEBUFFER);Me.bindFramebuffer(V.READ_FRAMEBUFFER,Fe);try{let ct=T.textures[Ee],Ut=ct.format,Ye=ct.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ee);let It=t1(ct);if(It.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-Z&&Q>=0&&Q<=T.height-J&&V.readPixels(F,Q,Z,J,ve.convert(Ut),ve.convert(Ye),Ae)}finally{Me.bindFramebuffer(V.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(T,F,Q,Z,J,Ae,We,Ee=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=st.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&We!==void 0&&(Fe=Fe[We]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(F>=0&&F<=T.width-Z&&Q>=0&&Q<=T.height-J){let Qe=Me.getBoundFramebuffer(V.READ_FRAMEBUFFER);Me.bindFramebuffer(V.READ_FRAMEBUFFER,Fe);let ct=T.textures[Ee],Ut=ct.format,Ye=ct.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ee);let It=t1(ct);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bn=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,bn),V.bufferData(V.PIXEL_PACK_BUFFER,Ae.byteLength,V.STREAM_READ),V.readPixels(F,Q,Z,J,ve.convert(Ut),ve.convert(Ye),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(V.READ_FRAMEBUFFER,Qe);let rn=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await ux(V,rn,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,bn),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ae),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(bn),V.deleteSync(rn),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Q=0){let Z=Math.pow(2,-Q),J=Math.floor(T.image.width*Z),Ae=Math.floor(T.image.height*Z),We=F!==null?F.x:0,Ee=F!==null?F.y:0;gt.setTexture2D(T,0),Me.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,We,Ee,J,Ae),Me.unbindTexture()},this.copyTextureToTexture=function(T,F,Q=null,Z=null,J=0,Ae=0){let We,Ee,Fe,Qe,ct,Ut,Ye,It,bn,rn=T.isCompressedTexture?T.mipmaps[Ae]:T.image;if(Q!==null)We=Q.max.x-Q.min.x,Ee=Q.max.y-Q.min.y,Fe=Q.isBox3?Q.max.z-Q.min.z:1,Qe=Q.min.x,ct=Q.min.y,Ut=Q.isBox3?Q.min.z:0;else{let Gt=Math.pow(2,-J);We=Math.floor(T.width*Gt),Ee=Math.floor(T.height*Gt),T.isDataArrayTexture?Fe=rn.depth:T.isData3DTexture?Fe=Math.floor(rn.depth*Gt):Fe=1,Qe=0,ct=0,Ut=0}Z!==null?(Ye=Z.x,It=Z.y,bn=Z.z):(Ye=0,It=0,bn=0);let en=ve.convert(F.format),hi=ve.convert(F.type),qe;F.isData3DTexture?(gt.setTexture3D(F,0),qe=V.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(gt.setTexture2DArray(F,0),qe=V.TEXTURE_2D_ARRAY):(gt.setTexture2D(F,0),qe=V.TEXTURE_2D),Me.activeTexture(V.TEXTURE0),Me.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,F.flipY),Me.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Me.pixelStorei(V.UNPACK_ALIGNMENT,F.unpackAlignment);let wi=Me.getParameter(V.UNPACK_ROW_LENGTH),Xt=Me.getParameter(V.UNPACK_IMAGE_HEIGHT),$a=Me.getParameter(V.UNPACK_SKIP_PIXELS),ui=Me.getParameter(V.UNPACK_SKIP_ROWS),$h=Me.getParameter(V.UNPACK_SKIP_IMAGES);Me.pixelStorei(V.UNPACK_ROW_LENGTH,rn.width),Me.pixelStorei(V.UNPACK_IMAGE_HEIGHT,rn.height),Me.pixelStorei(V.UNPACK_SKIP_PIXELS,Qe),Me.pixelStorei(V.UNPACK_SKIP_ROWS,ct),Me.pixelStorei(V.UNPACK_SKIP_IMAGES,Ut);let ca=T.isDataArrayTexture||T.isData3DTexture,ja=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Gt=st.get(T),Xn=st.get(F),Ir=st.get(Gt.__renderTarget),an=st.get(Xn.__renderTarget);Me.bindFramebuffer(V.READ_FRAMEBUFFER,Ir.__webglFramebuffer),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let Bn=0;Bn<Fe;Bn++)ca&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,st.get(T).__webglTexture,J,Ut+Bn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,st.get(F).__webglTexture,Ae,bn+Bn)),V.blitFramebuffer(Qe,ct,Qe+We,ct+Ee,Ye,It,Ye+We,It+Ee,V.DEPTH_BUFFER_BIT,V.NEAREST);Me.bindFramebuffer(V.READ_FRAMEBUFFER,null),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||st.has(T)){let Gt=st.get(T),Xn=st.get(F);Me.bindFramebuffer(V.READ_FRAMEBUFFER,O),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,q);for(let Ir=0;Ir<Fe;Ir++)ca?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Gt.__webglTexture,J,Ut+Ir):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Gt.__webglTexture,J),ja?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xn.__webglTexture,Ae,bn+Ir):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Xn.__webglTexture,Ae),J!==0?V.blitFramebuffer(Qe,ct,Qe+We,ct+Ee,Ye,It,Ye+We,It+Ee,V.COLOR_BUFFER_BIT,V.NEAREST):ja?V.copyTexSubImage3D(qe,Ae,Ye,It,bn+Ir,Qe,ct,We,Ee):V.copyTexSubImage2D(qe,Ae,Ye,It,Qe,ct,We,Ee);Me.bindFramebuffer(V.READ_FRAMEBUFFER,null),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ja?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(qe,Ae,Ye,It,bn,We,Ee,Fe,en,hi,rn.data):F.isCompressedArrayTexture?V.compressedTexSubImage3D(qe,Ae,Ye,It,bn,rn.width,rn.height,Fe,en,rn.data):V.texSubImage3D(qe,Ae,Ye,It,bn,We,Ee,Fe,en,hi,rn):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ae,Ye,It,We,Ee,en,hi,rn.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ae,Ye,It,rn.width,rn.height,en,rn.data):V.texSubImage2D(V.TEXTURE_2D,Ae,Ye,It,We,Ee,en,hi,rn);Me.pixelStorei(V.UNPACK_ROW_LENGTH,wi),Me.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Xt),Me.pixelStorei(V.UNPACK_SKIP_PIXELS,$a),Me.pixelStorei(V.UNPACK_SKIP_ROWS,ui),Me.pixelStorei(V.UNPACK_SKIP_IMAGES,$h),Ae===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&V.generateMipmap(qe),Me.unbindTexture()},this.initRenderTarget=function(T){st.get(T).__webglFramebuffer===void 0&&gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?gt.setTextureCube(T,0):T.isData3DTexture?gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?gt.setTexture2DArray(T,0):gt.setTexture2D(T,0),Me.unbindTexture()},this.resetState=function(){$=0,X=0,re=null,Me.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return lr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var Xi=Uint8Array,Tl=Uint16Array,xT=Int32Array,Jx=new Xi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Kx=new Xi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),vT=new Xi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),$x=function(n,e){for(var t=new Tl(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new xT(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},jx=$x(Jx,2),Qx=jx.b,yT=jx.r;Qx[28]=258,yT[258]=28;var ev=$x(Kx,0),_T=ev.b,AI=ev.r,Zm=new Tl(32768);for(Yt=0;Yt<32768;++Yt)Fs=(Yt&43690)>>1|(Yt&21845)<<1,Fs=(Fs&52428)>>2|(Fs&13107)<<2,Fs=(Fs&61680)>>4|(Fs&3855)<<4,Zm[Yt]=((Fs&65280)>>8|(Fs&255)<<8)>>1;var Fs,Yt,Yc=(function(n,e,t){for(var i=n.length,r=0,s=new Tl(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new Tl(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Tl(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=e-n[r],f=a[n[r]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[Zm[f]>>l]=c}else for(o=new Tl(i),r=0;r<i;++r)n[r]&&(o[r]=Zm[a[n[r]-1]++]>>15-n[r]);return o}),Zc=new Xi(288);for(Yt=0;Yt<144;++Yt)Zc[Yt]=8;var Yt;for(Yt=144;Yt<256;++Yt)Zc[Yt]=9;var Yt;for(Yt=256;Yt<280;++Yt)Zc[Yt]=7;var Yt;for(Yt=280;Yt<288;++Yt)Zc[Yt]=8;var Yt,tv=new Xi(32);for(Yt=0;Yt<32;++Yt)tv[Yt]=5;var Yt;var bT=Yc(Zc,9,1);var wT=Yc(tv,5,1),Xm=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Or=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Ym=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},ST=function(n){return(n+7)/8|0},MT=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Xi(n.subarray(e,t))};var TT=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],zr=function(n,e,t){var i=new Error(e||TT[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,zr),!t)throw i;return i},AT=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Xi(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Xi(r*3));var c=function(tt){var qt=t.length;if(tt>qt){var Qt=new Xi(Math.max(qt*2,tt));Qt.set(t),t=Qt}},u=e.f||0,f=e.p||0,h=e.b||0,d=e.l,p=e.d,v=e.m,m=e.n,g=r*8;do{if(!d){u=Or(n,f,1);var S=Or(n,f+1,3);if(f+=3,S)if(S==1)d=bT,p=wT,v=9,m=5;else if(S==2){var R=Or(n,f,31)+257,x=Or(n,f+10,15)+4,E=R+Or(n,f+5,31)+1;f+=14;for(var z=new Xi(E),U=new Xi(19),B=0;B<x;++B)U[vT[B]]=Or(n,f+B*3,7);f+=x*3;for(var j=Xm(U),L=(1<<j)-1,O=Yc(U,j,1),B=0;B<E;){var q=O[Or(n,f,L)];f+=q&15;var C=q>>4;if(C<16)z[B++]=C;else{var $=0,X=0;for(C==16?(X=3+Or(n,f,3),f+=2,$=z[B-1]):C==17?(X=3+Or(n,f,7),f+=3):C==18&&(X=11+Or(n,f,127),f+=7);X--;)z[B++]=$}}var re=z.subarray(0,R),W=z.subarray(R);v=Xm(re),m=Xm(W),d=Yc(re,v,1),p=Yc(W,m,1)}else zr(1);else{var C=ST(f)+4,A=n[C-4]|n[C-3]<<8,I=C+A;if(I>r){l&&zr(0);break}o&&c(h+A),t.set(n.subarray(C,I),h),e.b=h+=A,e.p=f=I*8,e.f=u;continue}if(f>g){l&&zr(0);break}}o&&c(h+131072);for(var oe=(1<<v)-1,ye=(1<<m)-1,Re=f;;Re=f){var $=d[Ym(n,f)&oe],lt=$>>4;if(f+=$&15,f>g){l&&zr(0);break}if($||zr(2),lt<256)t[h++]=lt;else if(lt==256){Re=f,d=null;break}else{var ne=lt-254;if(lt>264){var B=lt-257,_e=Jx[B];ne=Or(n,f,(1<<_e)-1)+Qx[B],f+=_e}var Oe=p[Ym(n,f)&ye],Le=Oe>>4;Oe||zr(3),f+=Oe&15;var W=_T[Le];if(Le>3){var _e=Kx[Le];W+=Ym(n,f)&(1<<_e)-1,f+=_e}if(f>g){l&&zr(0);break}o&&c(h+131072);var xe=h+ne;if(h<W){var nt=s-W,yn=Math.min(W,xe);for(nt+h<0&&zr(3);h<yn;++h)t[h]=i[nt+h]}for(;h<xe;++h)t[h]=t[h-W]}}e.l=d,e.p=Re,e.b=h,e.f=u,d&&(u=1,e.m=v,e.d=p,e.n=m)}while(!u);return h!=t.length&&a?MT(t,0,h):t.subarray(0,h)};var ET=new Xi(0);var RT=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&zr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},CT=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Yf(n,e){var t=RT(n);return t+8>n.length&&zr(6,"invalid gzip data"),AT(n.subarray(t,-8),{i:2},e&&e.out||new Xi(CT(n)),e&&e.dictionary)}var IT=typeof TextDecoder<"u"&&new TextDecoder,PT=0;try{IT.decode(ET,{stream:!0}),PT=1}catch{}var LT="?v=2cea154a4e";async function fr(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n+LT,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let c=await a.blob();return clearTimeout(r),c}let o=[],l=a.body.getReader();for(;;){let{done:c,value:u}=await l.read();if(c)break;s(),o.push(u)}return clearTimeout(r),new Blob(o,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(o=>setTimeout(o,500*t))}}}function Jc(n,e=()=>location.reload()){let t=document.querySelector("#load");t.classList.remove("gone"),t.innerHTML=`<p>${n}</p>`,t.style.pointerEvents="auto",t.onclick=e}Pt.enabled=!1;var Os=document.querySelector("canvas"),Rn=(()=>{try{return new Wf({canvas:Os,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw Jc("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();Rn.outputColorSpace=ro;var Ze=new wc,te=new Si(66,.5,.012,60);te.rotation.order="YXZ";Ze.add(te);var Dn=(n=0,e=0,t=0)=>new H(n,e,t),Ne={lamp:{value:Dn()},corr:{value:Dn()},moon:{value:Dn()},tube:{value:Dn()},spill:{value:Dn()},amb:{value:Dn()},lampAt:{value:Dn(1.162,1.07,.292)},torchAt:{value:Dn()},torchTo:{value:Dn(0,0,-1)},torch:{value:0},medicAt:{value:Dn()},medicTo:{value:Dn(0,0,-1)},medic:{value:0},time:{value:0},eye:{value:Dn()},feet:{value:new H(-3,-3,0)},gap:{value:0},sil:{value:new H(9,0,.1)},glow:{value:Dn(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},own:{value:0},dawn:{value:0},away:{value:Dn(1,1,0)},res:{value:new H(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},Jf=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform vec3 medicAt,medicTo;uniform float medic;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare,own;
`,Kf=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.22,.86,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.052-.03*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,$f=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
void main(){vec3 p=position,n=normal;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,DT=`precision highp float;in vec3 position,normal;in vec2 uv,ao;in vec4 skinIndex,skinWeight,eyes;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform mat4 bones[37];uniform vec3 look;
#ifdef HEAD_
in vec3 blink,open,brows,smile;uniform float grin;
#endif
out vec3 P,N,O,R;out vec2 T,AO;out vec4 S,EY;
void main(){vec3 p=position,n=normal;
#ifdef HEAD_
p+=(blink*look.x+open*look.y+brows*look.z+smile*grin)*.02;
#endif
ivec4 i=ivec4(skinIndex+.5);vec4 w=skinWeight/max(.001,dot(skinWeight,vec4(1.)));mat4 b=bones[i.x]*w.x+bones[i.y]*w.y+bones[i.z]*w.z+bones[i.w]*w.w;
vec4 q=modelMatrix*(b*vec4(p,1.));P=q.xyz;O=R=p;N=mat3(modelMatrix)*(mat3(b)*n);T=uv;S=vec4(.8,.1,0.,1.);AO=ao;EY=eyes;gl_Position=projectionMatrix*viewMatrix*q;}`,iv=Jf+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Kf+`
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
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash2(i),hash2(i+vec2(1.,0.)),f.x),mix(hash2(i+vec2(0.,1.)),hash2(i+1.),f.x),f.y);}
// an eye is drawn, not modelled: the ball turns, the lids and the light stay where they are
vec3 eyeball(vec2 p,out float spark){
  float r=length(p),px=max(fwidth(r),.004);vec2 q=p+aim;float a=atan(p.y,p.x);const float RI=.455,PU=.21;
  float veins=smoothstep(.52,.78,nz(vec2(a*5.5,r*5.))*.6+nz(vec2(a*17.+3.2*r,r*11.))*.5)*smoothstep(.40,.95,r);
  vec3 white=mix(vec3(.40,.37,.33),vec3(.34,.16,.12),clamp(veins*.6+.35*smoothstep(.62,1.05,abs(q.x)),0.,1.));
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
  if(ball>.5){alb=eyeball(EY.xy*1.5,spark);rough=.25;det=0.;}
#else
  skin=smoothstep(.2,.4,tn.b)*smoothstep(.8,.6,tn.b);float boot=smoothstep(.75,.95,tn.b);alb=mix(tc*tc,tc*tc*4.*tone*tone*tan_,skin);kind=1.-skin-boot;kind=kind>.5?1.:0.;det=mix(.85,.10,max(skin,boot));rough=mix(mix(.92,.80,soaked),mix(.58,.44,soaked),max(skin,boot));
  alb*=mix(1.,.62,soaked*(1.-skin));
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
  k*=mix(.22,mix(.42,.60,soaked),skin)*front;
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
  // lying on the floor with the door a hand away: it is only a dark edge
#ifndef HUT
  if(abs(P.z+.02)<.06)col*=smoothstep(.12,.48,dist);
#endif
  col=mix(col,(amb*.35+moon*.02+tube*.03),1.-exp(-dist*.028));
  o=vec4(grade(col*gain),1.);}`,kT=Jf+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Kf+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,NT=Jf+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+Kf+`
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
  o=vec4(grade(c),1.);}`,Kc=n=>{let e={};for(let t in Ne)e[t]=Ne[t];return Object.assign(e,n)};function gn({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:o,out:l=n==="C",hut:c=n==="D"||n==="Q",gain:u=1,probe:f=[.1,.1,.3]}){let h={};i&&(h.FLOOR=1),r&&(h.FIG=1),s&&(h.VCOL=1),a&&(h.PIC=1),o&&(h.MORPH=1),l&&(h.OUT=1),c&&(h.HUT=1),n==="Q"&&(h.HFIG=1);let d=n?Zf[n]:{};return new os({glslVersion:Us,vertexShader:$f,fragmentShader:iv,defines:h,side:pi,uniforms:Kc({tCol:{value:e||d.col||null},tL1:{value:d.l1||null},tL2:{value:d.l2||null},live:{value:t},gain:{value:u},pic:{value:0},blend:{value:0},probe:{value:Dn(...f)}})})}function rv({tex:n,nor:e,head:t,hut:i,bones:r,tone:s,look:a,grin:o=0}){let l={FOLK:1};return t&&(l.HEAD_=1),i&&(l.HUT=l.HFIG=1),new os({glslVersion:Us,vertexShader:DT,fragmentShader:iv,defines:l,side:pi,uniforms:Kc({tCol:{value:n},tNor:{value:e},tL1:{value:null},tL2:{value:null},live:{value:1},gain:{value:1},pic:{value:0},probe:{value:Dn(.1,.1,.42)},bones:{value:r},tone:{value:s},look:{value:a},aim:{value:new Et},grin:{value:o},soaked:{value:0},bump:{value:1},lidded:{value:1},shorn:{value:s.x>.55?Dn(.105,.074,.055):Dn(.026,.02,.016)},tan_:{value:s.x>.55?Dn(1,1,1):Dn(.74,.7,.68)}})})}var sv=n=>Jm(n),UT=()=>new os({glslVersion:Us,vertexShader:$f,fragmentShader:kT,side:pi,uniforms:Kc({})}),$c=n=>new os({glslVersion:Us,vertexShader:$f,fragmentShader:NT,side:pi,uniforms:Kc({side:{value:n}})}),wn=(n,e={},t={})=>new os({glslVersion:Us,vertexShader:$f,fragmentShader:Jf+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Kf+n,side:pi,uniforms:Kc(e),...t}),Zf={};function fo(n,e){return fr(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new ni(t);return i.flipY=!1,i.colorSpace=ur,i.anisotropy=4,i.needsUpdate=!0,i})}function av(n){let e=new ga(n);return e.colorSpace=ur,e.anisotropy=8,e.minFilter=hs,e}function FT(){let e=new Uint8Array(1048576),t=(()=>{let u=7;return()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296})(),i=u=>{let f=Float32Array.from({length:u*u},t);return(h,d,p=u)=>{h*=u,d*=p;let v=Math.floor(h),m=Math.floor(d),g=h-v,S=d-m;g=g*g*(3-2*g),S=S*S*(3-2*S);let C=(A,I)=>f[(A%u+u)%u+(I%p+p)%p*u];return(C(v,m)*(1-g)+C(v+1,m)*g)*(1-S)+(C(v,m+1)*(1-g)+C(v+1,m+1)*g)*S}},r=i(8),s=i(31),a=i(97),o=i(211),l=i(256);for(let u=0,f=0;u<512;u++)for(let h=0;h<512;h++,f+=4){let d=h/512,p=u/512,v=s(d,p)*.16+a(d,p)*.4+o(d,p)*.44;e[f]=255*Math.min(1,Math.max(0,.5+(v-.5)*1.5+(r(d,p)-.5)*.1));let m=Math.sin(h*Math.PI/2+(u>>1)%2*1.57)*.22+Math.sin(u*Math.PI/2)*.22;e[f+1]=255*Math.min(1,Math.max(0,.5+m+(a(d,p)-.5)*.5+(s(d,p)-.5)*.3)),e[f+2]=255*Math.min(1,Math.max(0,.5+(o(d,p)-.5)*.5+(l(d,p,16)-.5)*.4+(a(d,p)>.84?.3:0))),e[f+3]=255*Math.min(1,Math.max(0,.5+(l(d,p,8)-.5)*.9+(o(d,p,13)-.5)*.5))}let c=new xl(e,512,512,qi);return c.wrapS=c.wrapT=fl,c.minFilter=hs,c.magFilter=ti,c.generateMipmaps=!0,c.needsUpdate=!0,c}var ee={},zs={};function ii(n,e,t,i,r){let s=new Di;return s.setAttribute("position",new Vt(n,3)),s.setAttribute("normal",e instanceof Int8Array?new Vt(e,4,!0):new Vt(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new Vt(t,2,!0):new Vt(t,2)),i&&s.setAttribute("prop",new Vt(i,4,!0)),s.setIndex(new Vt(r,1)),s}var Jm=n=>n[0]===31&&n[1]===139?Yf(n):n;function ov(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let o=new Uint16Array(t,s+a.pos,a.nv*4),l=new Float32Array(a.nv*3);for(let f=0;f<a.nv;f++)for(let h=0;h<3;h++)l[f*3+h]=a.min[h]+o[f*4+h]/65535*a.ext[h];let c=ii(l,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni)),u=new ze(c,e(a));u.name=a.name,u.position.set(...a.pivot),u.matrixAutoUpdate=!0,Ze.add(u),ee[a.name]=u}return r}async function lv(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([fr(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp"].map(r=>fo(n+r,e))]);return Zf.D={col:i[0],l1:i[1],l2:i[2]},Zf.Q={col:i[3]},ov(Jm(new Uint8Array(t)),r=>gn({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}var nv={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function cv(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";Ne.tDet.value=FT();let s=fr(r+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),Jm(new Uint8Array(l)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([l,c,u])=>{let f=await fo(r+u,i);(Zf[l]||={})[c]=f}));let o=ov(await s,l=>l.name in nv?wn(`void main(){o=vec4(grade(${nv[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?wn("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):UT():gn({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)zs[l]=o.pics[l]}function Dt(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),l=new Uint8Array(r*4).fill(255),c=[];for(let u=0,f=0;u<=i;u++)for(let h=0;h<=t;h++,f++)s.set([(h/t-.5)*n,(.5-u/i)*e,0],f*3),a.set([0,0,1],f*3),o.set([h/t,1-u/i],f*2),u<i&&h<t&&c.push(f,f+t+1,f+1,f+1,f+t+1,f+t+2);return ii(s,a,o,l,new Uint16Array(c))}function hv(n,e){let t=e.rot,i=new Mt().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var yt={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function Al(){let n=innerWidth,e=innerHeight;Rn.setPixelRatio(yt.scale),Rn.setSize(n,e,!1),te.aspect=n/e,te.userData.wide=n>e,Ne.res.value.set(Rn.domElement.width,Rn.domElement.height,1),te.updateProjectionMatrix()}function uv(n){if(n>.2||yt.lock)return;yt.ms+=(n*1e3-yt.ms)*.06,yt.fps=1e3/yt.ms;let e=yt.half?36:21.5,t=Math.abs(yt.ms-33.3)<1.6;if(yt.ms>e){if(yt.good=0,++yt.bad<46)return;if(yt.bad=0,t&&yt.step?.at30){yt.scale=yt.step.scale,yt.half=!0,yt.step=null,Al();return}yt.scale>.95?(yt.step={scale:yt.scale,at30:t},yt.scale=Math.max(.9,yt.scale*.84),Al()):yt.half||(yt.half=!0,yt.ms=33)}else yt.bad=0,!yt.half&&yt.ms<17.4&&yt.scale<yt.max&&++yt.good>600&&(yt.good=0,yt.scale=Math.min(yt.max,yt.scale*1.1),Al())}function fv(){Object.assign(yt,{half:!1,bad:0,good:0,ms:16,step:null})}var El=/[?&]test/.test(location.search)?[]:null,dv=new Set;function Ma(n,e={}){El&&El.length<4e3&&El.push({s:Math.round(performance.now())/1e3,what:n,...e})}function jc(n){El&&!dv.has(n)&&(dv.add(n),Ma("first "+n))}var po=["present","wrong","nobody","both","seven"],Qf=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",$m=3,Rl={slip:"Ravi\u2019s slip to go home. He hid his shoulder for it.",name:"Somebody scratched a name on the third door.",face:"An hour later, his face was still wet.",shoulder:"It was the right shoulder. He rubbed the left.",tart:"He let me have the last tart.",match:"Both matches were long."},OT=["tin","third","ask","match","down","wire","let","late","first"],Km=(n,e)=>Array.isArray(n)?[...new Set(n.filter(t=>e.includes(t)))]:[],jf=(n,e,t,i)=>Number.isFinite(n)?Math.min(t,Math.max(e,n)):i;function zT(n){if(!n||typeof n!="object"||Array.isArray(n))return{};let e=n.resume,t={...Qc(),edition:n.edition,nights:Math.floor(jf(n.nights,0,9999,0)),found:Km(n.found,po),clues:Km(n.clues,Object.keys(Rl)),ways:Km(n.ways,OT),met:!!n.met};for(let i of["roll","call"])n.seen?.[i]===!0&&(t.seen[i]=!0);return e&&["bunk","phone","range"].includes(e.at)&&(t.resume={at:e.at,tin:!!e.tin,knows:!!e.knows,how:["match","asked","none"].includes(e.how)?e.how:"none",late:e.at==="phone"?["down","let"].includes(e.late)?e.late:!1:!!e.late,...["down","let"].includes(e.first)?{first:e.first}:{}}),"captions"in n&&(t.captions=Math.round(jf(n.captions,0,2,2))),"bright"in n&&(t.bright=jf(n.bright,.75,1.5,1)),"sound"in n&&(t.sound=jf(n.sound,0,1,1)),"sway"in n&&(t.sway=n.sway?1:0),"assist"in n&&(t.assist=n.assist?1:0),Array.isArray(n.rhythm)&&n.rhythm.length===2&&n.rhythm.every(Number.isFinite)&&(t.rhythm=n.rhythm),t}var mv=()=>{try{return zT(JSON.parse(localStorage.getItem(Qf)))}catch{return{}}},gv=()=>{try{return localStorage.setItem(Qf+"-try","1"),localStorage.removeItem(Qf+"-try"),!0}catch{return!1}},Qc=()=>({nights:0,found:[],resume:null,met:!1,clues:[],ways:[],seen:{}}),Bs=new URLSearchParams(location.search),jm=Bs.has("range")||Bs.has("bunk")||Bs.has("roll")||Bs.has("road"),Vs=jm,Qm=mv();Vs&&Object.assign(Qm,Qc(),{rhythm:null});var BT=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},pe=Object.assign({captions:2,bright:1,sound:1,sway:BT()?0:1,assist:0},Qc(),Qm,Qm.edition===$m?null:Qc(),{edition:$m});Bs.has("bunk")?pe.resume={at:"phone",tin:!0}:Bs.has("road")?pe.resume={at:"range",tin:!0}:Bs.has("roll")&&(pe.atRoll=!0);var pv=JSON.stringify(pe);function xv(n){if(n)Vs=!0,Object.assign(pe,Qc(),{atRoll:n==="roll",rhythm:null,resume:n==="bunk"?{at:"phone",tin:!0}:n==="road"?{at:"range",tin:!0}:null});else{Vs=jm;let e=jm?JSON.parse(pv):mv();for(let t of Object.keys(pe))delete pe[t];Object.assign(pe,JSON.parse(pv),e.edition===$m?e:{})}}var Gn=()=>{try{Vs||localStorage.setItem(Qf,JSON.stringify(pe))}catch{}};var y={},Hs=n=>{y.noticed?.add(n),pe.clues.includes(n)||(pe.clues.push(n),Gn())},Gs=n=>{pe.ways.includes(n)||(pe.ways.push(n),Gn())},ed=()=>pe.nights>0;function td(){for(let n in y)delete y[n];Object.assign(y,{phase:"title",busy:!1,ringing:!1,lifted:null,found:new Set,noticed:new Set,breaths:[],rub:0,seed:Bs.has("seed")?+Bs.get("seed")||0:Math.floor(Math.random()*900)+100,loud:0,listen:0,stage:0})}function mo(n,e){let t=Math.imul(y.seed+1,2654435761)>>>0;for(let i of n)t=Math.imul(t^i.charCodeAt(0),16777619)>>>0;return t^=t>>>15,t=Math.imul(t,2246822519)>>>0,t^=t>>>13,e[(t>>>0)%e.length]}td();var{sin:ps,cos:zI,PI:Br,abs:e0,min:t0,max:Cl,exp:Ws,hypot:n0,atan2:vv,asin:yv,sqrt:BI}=Math,Rt=(n,e=0,t=1)=>Cl(e,t0(t,n)),ft=n=>(n=Rt(n),n*n*(3-2*n)),dr=(n,e,t)=>n+(e-n)*t,mt={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},reading:{p:[1.4,1.1,.5],at:[1.4,.78,.48],look:[.05,.05,.05],up:"book",v:.5},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},cradle:{p:[1.55,1.185,.91],at:[1.709,.958,.225],look:[.14,.24,.18],up:"desk"},behind:{p:[1.4,1.285,1.1],at:[1.95,.76,2.55],look:[.54,.42,.4]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},choice:{p:[.32,1.56,3.5],at:[.75,1.04,.2],look:[9,1,1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.16,.17,.15],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},signal:{p:[4.93,.68,-2.26],at:[4.4,.07,-2.21],look:[.32,.38,.3],hut:1},bank:{p:[6.35,1.55,-2.3],at:[1.2,.72,-2.85],look:[.4,.4,.3],hut:1},search:{p:[5.55,1.24,-2.06],at:[1.2,-.2,-2.72],look:[.12,.1,.1],hut:1},leaving:{p:[6.45,1.5,-1.95],at:[4.25,.16,-2.24],look:[.3,.3,.3],hut:1},leavingOn:{p:[7.35,1.52,-1.8],at:[4.25,.2,-2.24],look:[.3,.3,.3],hut:1},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[9,.7,.9],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},upper:{p:[.42,1.71,.94],at:[2.08,1.5,2.55],look:[.6,.5,.5]},bedside:{p:[1.02,1.27,2.58],at:[1.36,.91,2.59],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},parade:{p:[.3,1.55,1.02],at:[1.25,1.05,3.3],look:[9,.9,.9],stand:1},him:{p:[1.02,1.36,1.02],at:[1.47,1.1,1.82],look:[9,1,1],stand:1},asleep:{p:[1.42,1.3,1.42],at:[2.42,.8,2.5],look:[9,1,1],stand:1},top:{p:[1.95,2.12,2.5],at:[1.24,.95,.25],look:[9,1,1.2]},third:{p:[-1.72,1.36,1.36],at:[-2.98,1,1.36],look:[9,1,1.1],stand:1},boots:{p:[1.02,.98,1.18],at:[1.26,.08,1.84],look:[.7,.9,.4],up:"asleep",stand:1},tin:{p:[-.93,1.87,.8],at:[-.94,1.63,.41],look:[9,.7,.7],up:"lockRavi",stand:1},flee:{p:[8.4,1.5,-5.4],at:[16,1.1,-8.6],look:[.4,.4,.5],hut:1},track:{p:[8.6,1.55,-7.5],at:[13,1.45,-8.4],look:[9,.8,.9],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},i0=n=>vv(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),r0=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return yv(e[1]/n0(...e))},b={at:"cover",p:new H(...mt.cover.p),yaw:i0(mt.cover),pitch:r0(mt.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new H,lock:0,stepped:0,looked:-9,trip:0,quick:1},_v=(n,e)=>{let t=(n-e)%(2*Br);return e+(t>Br?t-2*Br:t<-Br?t+2*Br:t)};function xt(n,e){if(b.at===n&&b.t>=1)return b.ox*=.999,Promise.resolve(!0);b.glance=null;let t=mt[n],i=b.p.clone(),r=new H(...t.p),s=n0(i.x-r.x,i.z-r.z),a=b.yaw+b.ox,o=_v(i0(t),a);if(b.from={a:i,b:r,yaw:a,pitch:b.pitch+b.oy,y1:o,p1:r0(t),mid:null,d:s,fov:b.fov,f1:t.fov||0},t.hut)t.mid&&(b.from.mid=new H(...t.mid));else if(i.z<-.3!=r.z<-.3)b.from.mid=new H(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let l=i.clone().lerp(r,.5);l.x=dr(l.x,.1,Cl(i.z,r.z)>1.9?.9:.25),l.y=Cl(i.y,r.y,1.5),b.from.mid=l}return b.trip++,b.dur=e||Rt(.55+s*.62,.6,t.out?3.6:3),pe.sway||(b.dur=Cl(b.dur,1.1)),b.t=0,b.at=n,b.ox=b.oy=b.vx=b.vy=0,b.stepped=0,b.onArrive?.(!1),new Promise(l=>b.onArrive=l)}function s0(n,e){let t=1.62/Math.max(480,innerHeight);b.ox+=n*t*b.quick,b.oy+=e*t*.8,b.vx=Rt(n*t,-.039,.039),b.looked=b.phase,b.glance?.on&&(b.glance=null)}function At(n,e,t,i=1,r=!1){let[s,a,o]=mt[b.at].look,l=s<5,c=_v(vv(-(n-b.p.x),-(t-b.p.z)),b.yaw+b.ox)-b.yaw,u=yv(Rt((e-b.p.y)/n0(n-b.p.x,e-b.p.y,t-b.p.z),-1,1))-b.pitch;l&&(c=Rt(c,-s*.8,s*.8),u=Rt(u,-o*.8,a*.8)),b.glance={yaw:c,pitch:u,k:pe.sway?i:t0(i,.7),t:l?1.2:3,on:!1,patience:2.6,quiet:r?0:i>=1.4?.4:1.6}}var a0=()=>nd()*(te.aspect>1?.8:1),nd=()=>te.aspect>1?60:Rt(66+(.46-te.aspect)*60,60,74);function o0(n){let e=mt[b.at];if(b.phase+=n,b.t<1){let A=b.from;b.t=t0(1,b.t+n/b.dur);let I=ft(b.t);if(A.mid){let x=1-I;b.p.set(0,0,0).addScaledVector(A.a,x*x).addScaledVector(A.mid,2*x*I).addScaledVector(A.b,I*I)}else b.p.lerpVectors(A.a,A.b,I);let R=ft(b.t*(A.mid?1.05:1.25));if(b.yaw=dr(A.yaw,A.y1,R),b.pitch=dr(A.pitch,A.p1,ft(b.t*1.1-.1))-(A.d>1?.1*ps(Br*b.t):0),b.fov=I===1?A.f1:A.fov||A.f1?dr(A.fov||nd(),A.f1||nd(),I):0,A.d>.8){let x=Cl(1,Math.round(A.d/.68)),E=b.t*x;b.bob=ps(Br*(E%1))*.026*ps(Br*Rt(b.t*1.15)),Math.floor(E)>b.stepped&&(b.stepped=Math.floor(E),b.onStep?.())}if(b.t===1){let x=b.onArrive;b.onArrive=null,b.bob=0,x?.(!0)}}if(b.glance&&!b.glance.on&&(!b.grab&&b.phase-b.looked>=b.glance.quiet?b.glance.on=!0:(b.glance.patience-=n)<0&&(b.glance=null)),b.glance?.on&&(b.glance.t-=n)<0&&(b.glance=null),b.glance?.on&&!b.grab){let A=b.glance,I=1-Ws(-n*2.6*A.k);b.ox+=(A.yaw-b.ox)*I,b.oy+=(A.pitch-b.oy)*I,e0(A.yaw-b.ox)<.03&&(b.glance=null)}b.vx*=Ws(-n*12);let[t,i,r]=e.look,s=1-Ws(-n*9),a=b.t<1?b.from.p1:b.pitch,o=t<5?-r:-r-a,l=t<5?i:i-a;if(t<5&&e0(b.ox)>t&&(b.ox=dr(b.ox,Math.sign(b.ox)*t,s)),b.oy>l&&(b.oy=dr(b.oy,l,s)),b.oy<o&&(b.oy=dr(b.oy,o,s)),t<5){let A=Ws(-n*(b.grab?0:.9));b.ox*=A,b.oy*=A}let c=pe.sway?1:0,u=b.at==="upper"?0:b.breath*c,f=b.phase,h=ps(f*1.45)*u,d=(ps(f*.61+1)*.6+ps(f*.37)*.4)*c;b.shake*=Ws(-n*4.2),b.jolt*=Ws(-n*7),b.roll+=(b.rollTo-b.roll)*(1-Ws(-n*3));let p=b.shake*c,v=b.yaw+b.ox+.0065*d+p*.02*ps(f*47),m=b.pitch+b.oy+.0042*h+p*.024*ps(f*53)-b.jolt*.03*c;te.position.copy(b.p).add(b.extra),te.position.y+=.0042*h-b.bob*c+p*.006*ps(f*61),te.position.x+=.004*d+ps(Br*b.stepped)*b.bob*c,te.rotation.set(m,v,b.roll*c+.004*d-b.vx*.22*c,"YXZ");let g=(b.fov||nd())*(te.aspect>1?.8:1),S=b.at==="draw"&&!b.drawn?ft((b.t-.23)/.69):0;b.drawZoom=dr(b.drawZoom||0,S,1-Ws(-n*8)),g=dr(g,Rt(360/Br*Math.atan(innerHeight*335e-6),15,46),b.drawZoom),b.scanZoom=(b.scanZoom||0)+((b.at==="field"||b.at==="choice"?1:0)-(b.scanZoom||0))*(1-Ws(-n*5));let C=360/Br*Math.atan(.405/te.aspect);g+=Cl(0,C-g)*b.scanZoom,e0(te.fov-g)>.01&&(te.fov=g,te.updateProjectionMatrix()),te.updateMatrixWorld(),Ne.eye.value.copy(te.position)}function tn(n){let e=mt[n];b.trip++,b.looked=-9,b.at=n,b.t=1,b.p.set(...e.p),b.yaw=i0(e),b.pitch=r0(e),b.ox=b.oy=b.vx=b.vy=b.bob=0,b.drawn=!1,b.drawZoom=b.scanZoom=0,b.grab=!1,b.fov=e.fov||0,b.roll=b.rollTo=0,b.glance=null,b.onArrive=null,b.extra.set(0,0,0)}var Lt={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new H(0,.4,1),q:new Ht,tips:{},tap:0},pr,qs,Ta;async function Tv(){let n=new Uint8Array(await(await fr("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=Yf(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);Ta=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=Ta.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(Ta.poses.length*i*6/4)*4+i*4,Ta.tri*3),pr={},qs={},Ta.poses.forEach((l,c)=>{let u=new Int16Array(e,s+c*i*6,i*3),f=new Float32Array(i*3),h=new Float32Array(i*3);for(let d=0;d<i*3;d++)f[d]=u[d]/32767*Ta.scale;for(let d=0;d<r.length;d+=3){let p=r[d]*3,v=r[d+1]*3,m=r[d+2]*3,g=f[v]-f[p],S=f[v+1]-f[p+1],C=f[v+2]-f[p+2],A=f[m]-f[p],I=f[m+1]-f[p+1],R=f[m+2]-f[p+2],x=S*R-C*I,E=C*A-g*R,z=g*I-S*A;for(let U of[p,v,m])h[U]+=x,h[U+1]+=E,h[U+2]+=z}for(let d=0;d<i*3;d+=3){let p=Math.hypot(h[d],h[d+1],h[d+2])||1;h[d]/=p,h[d+1]/=p,h[d+2]/=p}pr[l]=f,qs[l]=h});let a=new Uint8Array(e,s+Math.ceil(Ta.poses.length*i*6/4)*4,i*4);[a,r]=VT(a,r),i=a.length/4;let o=ii(pr.relax.slice(),qs.relax.slice(),new Float32Array(i*2),a,r);Lt.mesh=new ze(o,gn({vcol:!0,live:1,probe:[.12,.08,.3]})),Lt.mesh.frustumCulled=!1,Lt.mesh.visible=!1,Lt.tips=Ta.tips,Ze.add(Lt.mesh)}function VT(n,e){let t=n.length/4,i=pr.relax,r=new Map,s=new Int32Array(t),a=new Map,o=[];for(let g=0;g<t;g++){let S=[0,1,2].map(C=>Math.round(i[g*3+C]*2e4)).join();r.has(S)||r.set(S,g),s[g]=r.get(S)}for(let g=0;g<e.length;g+=3)for(let S=0;S<3;S++){let C=e[g+S],A=e[g+(S+1)%3],I=s[C]<s[A]?s[C]+"_"+s[A]:s[A]+"_"+s[C];a.has(I)?a.set(I,null):a.set(I,[C,A])}let l=[...a.values()].filter(Boolean),c=Math.max(...l.map(([g])=>i[g*3+2]));l=l.filter(([g,S])=>i[g*3+2]>c-.065&&i[S*3+2]>c-.065);let u=[...new Set(l.flat())],f=new Map(u.map((g,S)=>[g,S])),h=Lt.ring=u.length,d=[[.1,1.12],[.62,1.7]],p=t+h*d.length,v=[...e];l.forEach(([g,S])=>{let C=[g,S],A=I=>I;d.forEach((I,R)=>{let x=U=>t+R*h+f.get(U),E=R?t+(R-1)*h+f.get(g):g,z=R?t+(R-1)*h+f.get(S):S;v.push(z,E,x(g),z,x(g),x(S))})});for(let g in pr){let S=new Float32Array(p*3),C=new Float32Array(p*3),A=[0,0,0];S.set(pr[g]),C.set(qs[g]);for(let I of u)for(let R=0;R<3;R++)A[R]+=pr[g][I*3+R]/h;d.forEach(([I,R],x)=>u.forEach((E,z)=>{let U=(t+x*h+z)*3;for(let B=0;B<3;B++)S[U+B]=A[B]+(pr[g][E*3+B]-A[B])*(B<2?R:0)+(B===2?I:0),C[U+B]=qs[g][E*3+B]})),pr[g]=S,qs[g]=C}let m=new Uint8Array(p*4);return m.set(n),d.forEach((g,S)=>u.forEach((C,A)=>m.set(n.subarray(C*4,C*4+4),(t+S*h+A)*4))),[m,new Uint16Array(v)]}var bv=new H,eh=new H,Aa=new H,wv=new Mt,go=new H,Sv=new H,id=new Ht,Mv=new H;function pn(n,e,t="i"){Lt.mesh&&(Lt.pose!==e&&(HT(),Lt.pose=e,Lt.blend=0),Lt.target=n,Lt.tip=t,!Lt.on&&Lt.k<.02&&(Lt.k=0,Lt.fresh=!0),Lt.on=!0)}Lt.gripPose=()=>({p:pr.grip,n:qs.grip});Lt.poses=()=>({P:pr,N:qs});var Wn=()=>{Lt.on=!1},rd,l0;function HT(){let n=Lt.mesh.geometry;rd=n.attributes.position.array.slice(),l0=n.attributes.normal.array.slice()}function Av(n){let e=Lt;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&rd){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,o=a.attributes.position.array,l=a.attributes.normal.array,c=pr[e.pose],u=qs[e.pose],f=e.blend*e.blend*(3-2*e.blend);for(let h=0;h<o.length;h++)o[h]=rd[h]+(c[h]-rd[h])*f,l[h]=l0[h]+(u[h]-l0[h])*f;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();go.copy(t.at),Mv.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(te.matrixWorld),t.arm?Aa.copy(t.arm):Aa.copy(Mv).sub(go),Aa.normalize(),eh.copy(t.up||te.up),eh.addScaledVector(Aa,-eh.dot(Aa)).normalize(),bv.crossVectors(eh,Aa),wv.makeBasis(bv,eh,Aa),id.setFromRotationMatrix(wv);let i=e.tips[e.pose][e.tip];Sv.set(i[0],i[1],i[2]).applyQuaternion(id),go.sub(Sv);let r=1-e.k;go.addScaledVector(Aa,r*.34+e.tap*.035),go.y-=r*.16,e.fresh&&(e.pos.copy(go),e.q.copy(id),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(go,s),e.q.slerp(id,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var GT={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},Rv=[],Cv=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{Rv[e]=await createImageBitmap(await fr(`assets/${n}.jpg`))})),Iv=()=>Promise.all(Object.entries(GT).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),Ev=11,_t=()=>(Ev=Math.imul(Ev,1664525)+1013904223>>>0)/4294967296,h0="#1b2450",WT="#3a3836",sd="#8c2420";function Hr(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=_t()*n,c=_t()*e,u=(.05+_t()*.3)*n,f=s.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,`rgba(${_t()<.5?"96,70,36":"225,215,185"},${.05*i})`),f.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=f,s.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)s.fillStyle=`rgba(80,55,30,${_t()*.22})`,s.beginPath(),s.arc(_t()*n,_t()*e,_t()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function ot(n,e,t,i,r,s="lee",a=h0,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(s==="form"?0:(_t()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let l=0;for(let c of e.split(" "))n.globalAlpha=.82+_t()*.18,n.fillText(c,l,(_t()-.5)*r*.07),l+=n.measureText(c+" ").width}n.restore()}var mr=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function Pv(n,e,t,i,r=h0,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(_t()+.3)+(a/9%s-s/2)*2);n.stroke()}function Il(n,e,t,i=1,r=h0,s=1,a=0){n.save(),n.translate(e,t),n.rotate(a),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let o=Math.min(1,i*2.6),l=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*o,-2+20*o),l&&n.lineTo(-5+33*l,18-46*l),n.stroke(),n.restore()}function Lv(n,e,t,i=1){n.save(),n.translate(e,t),n.rotate(-.35),n.globalAlpha=i;let r=n.createRadialGradient(0,0,8,0,0,50);r.addColorStop(0,"rgba(74,58,40,.50)"),r.addColorStop(.72,"rgba(74,58,40,.38)"),r.addColorStop(1,"rgba(74,58,40,0)"),n.fillStyle=r,n.beginPath(),n.ellipse(0,0,37,50,0,0,7),n.fill(),n.strokeStyle="rgba(226,214,184,.34)",n.lineWidth=2.4;for(let s=1;s<6;s++)n.beginPath(),n.ellipse(0,7,s*6.2,s*8.6,0,Math.PI*.92,Math.PI*2.08),n.stroke();n.fillStyle="rgba(27,36,80,.20)",n.beginPath(),n.ellipse(-6,26,15,26,.3,0,7),n.fill(),n.restore()}var ki=768,th=1040,u0=[ki,th],qT=["KUMAR S/O R.","GOH B. H.","HAFIZ B. RAHMAN","LEE W. M.","LIM T. K.","RAVI S/O CHANDRAN","TAN J. W.","WEE C. H."],Xs=n=>330+n*62;function Dv(n,e,t=!0){let[i,r]=Hr(ki,th);if(t)for(let s of[ki*.3,ki*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return ot(r,n,56,122,40,"form","#22262c"),ot(r,e,56,164,25,"form","#3b3f45"),mr(r,50,182,ki-50,182,4),[i,r]}function kv(n=[],e=!1){let[t,i]=Dv("ROLL CALL","BUNK 44    A COY    PULAU TEKONG");return ot(i,"DATE",56,232,24,"form","#3b3f45"),ot(i,e?"31 Aug 96":"30 Aug 96",134,232,36),ot(i,e?"MORNING":"NIGHT",454,232,24,"form","#3b3f45"),e||ot(i,"Sun 1 Sep: home!",316,280,32,"lee",WT),ot(i,e?"0600 h":"2230 h",582,232,36),ot(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),ot(i,"PRESENT",596,282,23,"form","#3b3f45"),qT.forEach((r,s)=>{mr(i,50,Xs(s)+18,ki-50,Xs(s)+18,1.5,"rgba(40,50,60,.35)"),ot(i,s+1+"",66,Xs(s),29,"form","#22262c"),ot(i,"REC "+r,126,Xs(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,Xs(s)-32,40,40)}),mr(i,50,840,ki-50,840,4),ot(i,"TOTAL",56,898,28,"form","#22262c"),ot(i,"PRESENT",300,898,28,"form","#22262c"),ot(i,"ABSENT",540,898,28,"form","#22262c"),ot(i,"8",176,902,50),ot(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),mr(i,250,984,ki-60,984,1.5),ot(i,"Lee W. M.",270,974,42),n.forEach((r,s)=>r&&Il(i,650,Xs(s)-12)),t}function Pl(n="NIGHT LOG",e="29 AUG 96    BUNK 44"){let[t,i]=Dv(n,e);for(let r=0;r<12;r++)mr(i,50,250+r*62,ki-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function Nv(){let[n,e]=Hr(ki,th,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(_t()*ki,_t()*th,1+_t()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),ot(e,"ROLL CALL BOOK",196,630,44,"form","#22262c"),ot(e,"A COY",160,700,27,"form","#3b3f45"),ot(e,"P. TEKONG",430,700,27,"form","#3b3f45"),ot(e,"From  Jul 96",160,768,40),ot(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",ki/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",ki/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${_t()*.7})`,e.beginPath(),e.ellipse(_t()*ki,_t()*th*.5,_t()*9,_t()*3,_t()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var Vr=(n,e,t,i,r=1)=>{let[s,a]=Hr(n,e,t,r);return i(a,n,e),s},Ti={p_orders:n=>Vr(512,708,"#d2ccb8",(e,t)=>{ot(e,"STANDING ORDERS",60,70,43,"form","#20242a"),ot(e,"BUNK 44",176,112,34,"form","#20242a"),mr(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Two recruits watch the","   phone every night.","3. Third door stays","   locked.","4. NEVER LEAVE","   YOUR BUDDY."])ot(e,r,36,i,31,"form","#262a30"),i+=60;mr(e,86,i-46,400,i-46,4,sd)}),p_card:()=>Vr(512,711,"#d8d2bd",(n,e)=>{n.textAlign="center",n.font="58px bform",n.fillStyle=sd,n.fillText("RANGE HUT",e/2,120),n.textAlign="left",mr(n,30,160,e-30,160,4),["ONE WIRE.","RINGS HERE ONLY.","","IF IT RINGS,","SOMEBODY IS HURT."].forEach((t,i)=>ot(n,t,40,250+i*66,42,"form","#22262c")),ot(n,"Tonight: Lee + Ravi",38,640,46,"lee","#1b2450",-.02)}),p_calendar:n=>Vr(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n?"DECEMBER 1998":"AUGUST 1996",t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n?"11":"30",t/2,350),e.font="44px bform",e.fillText("FRIDAY",t/2,430),e.fillStyle=sd,e.font="38px serif",n||e.fillText("\u4E03\u6708\u5341\u4E03",t/2,510),e.textAlign="left"}),p_nameRavi:()=>od("REC RAVI"),p_nameLee:()=>od("REC LEE W M"),p_bunk1:()=>od("LEE"),p_bunk2:()=>od("RAVI"),p_torch:()=>Vr(384,82,"#b9ae8c",n=>ot(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>Vr(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>ad(44),p_out42:()=>ad(42),p_out43:()=>ad(43),p_out44:()=>ad(44),p_str42:()=>c0(42,"7","1"),p_str43:()=>c0(43,"8","-"),p_str44:()=>c0(44,"8","-"),p_note:()=>Vr(512,512,"#cfc7ac",(n,e)=>{ot(n,"BOOK-OUT",40,66,46,"form","#22262c"),ot(n,"A COY  BUNK 44",40,104,25,"form","#3b3f45"),mr(n,30,122,e-30,122,4);for(let[t,i,r]of[["REC","Ravi S/O C.",176],["OUT","Sat 31 Aug",246],["BACK","Sun 1 Sep",316],["FIT?","Yes",386]])ot(n,t,40,r,29,"form","#3b3f45"),ot(n,i,158,r,44,"ravi","#1c2a5c"),mr(n,150,r+12,e-40,r+12,1.5);ot(n,"NOT FIT = NO BOOK-OUT",40,456,30,"form",sd);for(let[t,i,r,s]of[[0,214,e,208],[262,0,256,512]])mr(n,t,i,r,s,5,"rgba(70,55,35,.30)"),mr(n,t,i+3,r,s+3,2,"rgba(255,250,230,.35)")},.8),p_birthday:n=>Vr(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),ot(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),ot(e,"Amma",128,396,64,"ravi","#5b1f2c"),ot(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?ot(e,"Lee",236,488,46,"lee","#1b2450"):ot(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>Vr(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},ad=n=>Vr(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),c0=(n,e,t)=>Vr(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["TOTAL","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(s,34,l),i.fillRect(34,l+26,r-68,2),ot(i,a,262,l+8,78,"lee","#e9e6da")}),t==="1"&&ot(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(_t()*r,100+_t()*340),i.rotate(-.4+_t()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),od=n=>Vr(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function Uv(){let[n,e]=Hr(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}var xo=n=>(62+n*29.5)*Math.PI/180;function Fv(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=xo(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=xo(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var ms=n=>av(n);function f0(n){let[e,t]=Hr(430,1015,n?"#33463a":"#3a4d40",1.7);t.strokeStyle="rgba(10,14,10,.55)",t.lineWidth=5;for(let[s,a]of[[70,380],[520,420]])t.strokeRect(58,s,314,a),t.strokeStyle="rgba(200,210,190,.10)",t.strokeRect(64,s+6,302,a-12),t.strokeStyle="rgba(10,14,10,.55)";for(let s=0;s<240;s++)t.fillStyle=_t()<.5?`rgba(12,16,12,${_t()*.35})`:`rgba(170,150,110,${_t()*.22})`,t.fillRect(_t()*430,_t()*1015,1+_t()*3,2+_t()*26);let i=t.createLinearGradient(0,860,0,1015);i.addColorStop(0,"rgba(70,36,16,0)"),i.addColorStop(1,"rgba(70,36,16,.6)"),t.fillStyle=i,t.fillRect(0,860,430,155),t.fillStyle="rgba(8,10,8,.5)",t.fillRect(356,490,38,84),t.fillStyle="#2b2820",t.fillRect(353,486,38,84);let r=t.createRadialGradient(367,512,1,372,519,17);if(r.addColorStop(0,"#8d8366"),r.addColorStop(.5,"#544c38"),r.addColorStop(1,"#17140e"),t.fillStyle=r,t.beginPath(),t.arc(372,519,15,0,7),t.fill(),t.fillStyle="#0a0907",t.fillRect(369,546,6,13),n){t.lineCap="round";for(let l=0;l<11;l++){let c=296+l*11.5,u=598+26*Math.sin(l/10*Math.PI),f=l%2?.75:-.1;for(let[h,d,p]of[[7,"rgba(6,7,5,.65)",3],[5,"#29261f",0],[1.6,"#6d6654",-1]])t.strokeStyle=d,t.lineWidth=h,t.beginPath(),t.ellipse(c+p,u+p,9,l%2?3:5.5,f,0,7),t.stroke()}t.fillStyle="rgba(6,7,5,.6)",t.fillRect(343,640,50,46),t.strokeStyle="#1d1a14",t.lineWidth=9,t.beginPath(),t.arc(362,634,16,Math.PI,0),t.stroke(),t.strokeStyle="#6f6852",t.lineWidth=3,t.beginPath(),t.arc(361,633,16,Math.PI,0),t.stroke();let s=t.createLinearGradient(338,0,388,0);s.addColorStop(0,"#5c4d28"),s.addColorStop(.3,"#7a6737"),s.addColorStop(1,"#2f2714"),t.fillStyle=s,t.fillRect(337,634,50,44),t.fillStyle="#0b0a07",t.beginPath(),t.arc(362,653,4.5,0,7),t.fill(),t.fillRect(360,654,4,12);let a=[[[0,60],[0,0],[26,8],[22,28],[0,32],[30,62]],[[0,62],[16,0],[32,60],[26,38],[6,40]],[[0,0],[2,62],[0,30],[28,28],[28,0],[30,62]],[[4,0],[6,62]],[[0,62],[4,0],[18,34],[34,0],[36,62]]],o=92;for(let[l,c]of a.entries()){for(let[u,f]of[[7,"rgba(8,10,8,.7)"],[3,"#9a957c"]])t.strokeStyle=f,t.lineWidth=u,t.lineJoin="bevel",t.beginPath(),c.forEach(([h,d],p)=>t[p?"lineTo":"moveTo"](o+h+(u>5?2:0),610+d+l*3)),t.stroke();o+=[46,48,46,24,40][l]}}return e}function d0(){let[n,e]=Hr(256,512,"#3b2418",1.2);return e.fillStyle="rgba(0,0,0,.45)",e.fillRect(20,20,216,492),n}function Ov(){let[n,e]=Hr(1024,360,"#1f3a26",.8);e.fillStyle="#d9c38a",e.fillRect(0,26,1024,12),e.fillRect(0,318,1024,12),e.fillStyle="#d8d0b4",e.save(),e.translate(18,104),e.rotate(-.02),e.fillRect(0,0,330,150),ot(e,"RAVI",26,66,66,"ravi","#15151a"),ot(e,"Don\u2019t touch!",26,128,50,"ravi","#8c2420"),e.restore(),e.fillStyle="rgba(80,40,16,.35)";for(let t=0;t<120;t++)e.fillRect(_t()*1024,_t()<.5?_t()*24:336+_t()*24,3+_t()*12,2+_t()*5);return n}function p0(n){let[e,t]=Hr(256,n?256:32,"#b9a35c",.8);if(n){t.strokeStyle="rgba(60,40,10,.5)",t.lineWidth=5;for(let i of[116,92])t.beginPath(),t.arc(128,128,i,0,7),t.stroke();t.globalCompositeOperation="destination-in",t.beginPath(),t.arc(128,128,127,0,7),t.fill()}return e}function zv(){let[n,e]=Hr(256,256,"#cfc7b0",.8);for(let r=0;r<70;r++)e.fillStyle=`rgba(150,100,40,${.3+_t()*.5})`,e.beginPath(),e.arc(_t()*256,_t()*256,1+_t()*3,0,7),e.fill();let t=146,i=118;e.fillStyle="rgba(40,24,8,.5)",e.beginPath(),e.arc(t+6,i+8,47,0,7),e.fill(),e.fillStyle="#c98d3c",e.beginPath();for(let r=0;r<=40;r++){let s=r/40*6.283,a=44+3*Math.sin(s*10);e[r?"lineTo":"moveTo"](t+Math.cos(s)*a,i+Math.sin(s)*a)}e.fill(),e.fillStyle="#e3b15c",e.beginPath(),e.arc(t,i,36,0,7),e.fill(),e.fillStyle="#a4541a",e.beginPath(),e.arc(t,i,26,0,7),e.fill(),e.strokeStyle="#d9a24c",e.lineWidth=6;for(let r of[-10,8])e.beginPath(),e.moveTo(t+r-12,i-24),e.lineTo(t+r+12,i+24),e.stroke(),e.beginPath(),e.moveTo(t-24,i+r+10),e.lineTo(t+24,i+r-10),e.stroke();return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(128,128,126,0,7),e.fill(),n}function Bv(){let[n,e]=Hr(512,512,"#141312",.3);return e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.strokeStyle="#17120e",e.lineWidth=7,e.beginPath(),e.arc(0,0,200,0,7),e.stroke(),e.fillStyle="#17120e",e.textAlign="center",e.font="92px bform",e.fillText("RANGE",0,-14),e.fillText("HUT",0,84),e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}function Vv(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function Hv(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+_t()*.3})`,e.fillRect(0,t,64,1);return n}function Gv(n){let[e,t]=Hr(360,522,"#e4dfd0",.4),i=Rv[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),ot(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var _0={};i1(_0,{V:()=>K,W:()=>_,across:()=>hh,book:()=>je,build:()=>x0,closeBook:()=>JT,dialAt:()=>fh,dialPoint:()=>y0,fig:()=>Be,flip:()=>Mo,hitBox:()=>kn,holdPencil:()=>To,nearest:()=>uh,onPlane:()=>Ao,pagePoint:()=>vs,pages:()=>So,pic:()=>Cn,rayAt:()=>Yi,screen:()=>Eo,track:()=>Dl,update:()=>v0});var{sin:cn,cos:Ni,PI:Ri,abs:ch,min:Zs,max:gr,exp:xn,atan2:XT,hypot:dd}=Math,K=(n,e,t)=>new H(n,e,t),_={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},Cn={},ih={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},je={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function ri(n,e,t,i=1,r=!1){let s=zs[n],a=new ze(Dt(s.w,s.h),gn({tex:ms(e),pic:!0,live:i,probe:t,out:r}));return hv(a,s),n==="p_dial"&&a.translateZ(.0032),Ze.add(a),Cn[n]=a,a}var pd=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=ms(e),this.mesh=new ze(Dt(je.w*(i?1.04:1),je.h*(i?1.03:1),1,r),gn({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(je.x,je.y+.013-t*.0012,je.z-je.h/2),this.mesh.frustumCulled=!1,Ze.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=je.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,o=je.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let c=0;c<=s;c++){let u=c/s,f=this.stiff?this.f*Ri*.985:Ri*.985*ft(Rt(this.f*1.7-.7*(1-u)))+l*u*u*3;for(let h=0;h<2;h++)e.position.setXYZ(c*2+h,h?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(c*2+h,0,Ni(f),-cn(f));i+=cn(f)*a,r+=Ni(f)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&je.top===this.i?1:0;t!==(this.l||0)&&(this.l=ch(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-xn(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-xn(-e*30)):ch(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-xn(-e*7.5)),this.bend())}},vs=(n,e,t=.002)=>K(je.x+(n-.5)*je.w,je.y+.013+t,je.z-je.h/2+e*je.h),lh,Js,Yv,Zv,_o,Ys,rh,g0,bo;function YT(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,o,l,c=0)=>{e.beginPath(),e.ellipse(s,a,o,l,c,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,o=s?-1:1;r(a+3*o,76,31,50,.06*o),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,o])=>r(s,a,o,o*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function Dl(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,o,l,c=.3],u)=>{let f=s===3?.2:.125,h=Ni(l),d=cn(l);for(let[p,v]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let m=p*f,g=v*c;e.push(a-m*h+g*d,.003+u*2e-5,o+m*d+g*h),t.push(0,1,0),i.push((s+.5+p*.98)/4,.5+v)}r.push(u*4,u*4+1,u*4+2,u*4,u*4+2,u*4+3)}),bo.geometry.dispose(),bo.geometry=ii(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),bo.visible=n.length>0}function ZT(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,o)=>{let l=e.createRadialGradient(r,s,0,r,s,a);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new ze(Dt(.78,1.05),new ao({map:new ga(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-Ri/2,i.visible=!1,Ze.add(i),i}function x0(){let n=new ze(Dt(34,14),$c(1));n.position.set(0,3,13),n.rotation.y=Ri,Ze.add(n);let e=new ze(Dt(150,40),$c(-1));e.position.set(0,3,-7),Ze.add(e),ri("p_orders",Ti.p_orders(),[.35,.08,.4]),ri("p_card",Ti.p_card(),[.25,.05,.4]),ri("p_calendar",Ti.p_calendar(),[.3,.1,.4]),ri("p_44",Ti.p_44(),[.05,.15,.4]),ri("p_nameRavi",Ti.p_nameRavi(),[.12,.2,.4]),ri("p_nameLee",Ti.p_nameLee(),[.12,.2,.4]),ri("p_bunk1",Ti.p_bunk1(),[.05,.25,.4]),ri("p_bunk2",Ti.p_bunk2(),[.05,.25,.4]),ri("p_torch",Ti.p_torch(),[.2,.05,.4]),ri("p_cig",Ti.p_cig(),[.02,.1,.2]),ri("p_clock",Uv(),[.6,.2,.5]),ri("p_note",Ti.p_note(),[.1,.1,.2]),ri("p_birthday",Ti.p_birthday(),[.02,.08,.15]),ri("p_photo",Gv(),[.1,.1,.2]),zs.p_bag&&(ri("p_bag",Ti.p_bag(),[.05,.15,.5]),ee.kitbag.attach(Cn.p_bag),Cn.p_bag.rotateZ(Ri),_.bagY=ee.kitbag.position.y);let t=(h,d,p)=>{let v=Dt(h,d);v.translate(0,d*.42,0);let m=new ze(v,wn("void main(){o=vec4(grade(vec3(.004)),1.);}"));return m.position.set(.2,2.79,.0445+p),Ze.add(m),m};Yv=t(.01,.058,0),Zv=t(.007,.086,6e-4);let i=(h,d,p,v)=>{ee[d].attach(h),h.position.set(p,v,-.0112),h.rotation.set(0,Ri,0)};i(Cn.p_note,"lockRavi",-.155,.47),i(Cn.p_photo,"lockRavi",-.125,.28),ee.lockRavi.attach(Cn.p_nameRavi),ee.lockLee.attach(Cn.p_nameLee),Cn.p_nameRavi.position.set(-.138,.63,.0092),Cn.p_nameLee.position.set(-.138,.63,.0092),ee.door.attach(ee.bolt),ee.door.attach(ee.handle),ee.door.attach(Cn.p_44),ee.torch.attach(Cn.p_torch),_.boltX=ee.bolt.position.x;let r=ri("p_dial",Bv(),[.2,.04,.4]);lh=new ze(Dt(.114,.114),gn({tex:ms(Fv()),pic:!0,live:1,probe:[.2,.04,.4]})),lh.position.z=.0022,r.add(lh),rh=new ze(Dt(.03,.006),gn({tex:ms(Vv()),pic:!0,live:1})),rh.position.set(Ni(-.24)*.048,cn(-.24)*.048,.0034),rh.rotation.z=-.24,r.add(rh),lh.visible=rh.visible=!1,Js=new ze(jT(),wn("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),Js.frustumCulled=!1,Ze.add(Js);let s=new ze(KT(je.w*1.04,.012,je.h*1.03),gn({tex:ms(Hv()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set(je.x,je.y+2e-4,je.z),Ze.add(s),je.board=s,_o=new Yn;let a=new ze($T(),gn({vcol:!0,live:1}));_o.add(a),_o.visible=!1,Ze.add(_o);let o=Lt.mesh.geometry.clone(),l=Lt.gripPose(),c=o.attributes.position.array,u=o.attributes.normal.array;for(let h=0;h<c.length;h+=3)c[h]=-l.p[h],c[h+1]=l.p[h+1],c[h+2]=l.p[h+2],u[h]=-l.n[h],u[h+1]=l.n[h+1],u[h+2]=l.n[h+2];let f=o.index.array;for(let h=0;h<f.length;h+=3){let d=f[h];f[h]=f[h+1],f[h+1]=d}Ys=new ze(o,gn({vcol:!0,live:1,probe:[.11,.07,.24]})),Ys.frustumCulled=!1,Ys.visible=!1,Ze.add(Ys),_.leftHand=Ys;for(let h of[42,43,44])for(let d of["p_out","p_str"]){let p=ri(d+h,Ti[d+h](),h===44?[.3,.01,0]:h===43?[.01,.34,.01]:[0,.01,.34],1,!0);d+h==="p_out44"&&ee.door.attach(p)}bo=new ze(Dt(.01,.01),new ao({map:new ga(YT()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),bo.frustumCulled=!1,bo.visible=!1,Ze.add(bo),ee.strayboot.visible=!1,_.home={recv:{p:ee.receiver.position.clone(),q:ee.receiver.quaternion.clone()},torch:{p:ee.torch.position.clone(),q:ee.torch.quaternion.clone()}};for(let h of["ravishape","ravioff","fig_it","fig_ravi"])ee[h].visible=!1;Cn.p_birthday.visible=!1,g0=ZT()}function So(n){for(let e of je.sheets)Ze.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();je.top=0,je.sheets=[new pd(Nv(),0,!0),...n.map((e,t)=>new pd(e,t+1))],je.top=0}function Mo(n){let e=je,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function JT(){for(let n of je.sheets)n.to=0;je.top=0}function KT(n,e,t){let i=Dt(1,1),r=[],s=[],a=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([c,u,f,h],d)=>{for(let[p,v]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c[0]+u[0]*p+f[0]*v,c[1]+u[1]*p+f[1]*v,c[2]+u[2]*p+f[2]*v),s.push(...h),a.push(p+.5,v+.5);o.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)}),ii(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function $T(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,o,l],c)=>{for(let u=0;u<s;u++){let f=u/s*2*Ri;if(e.push(a*Ni(f),o,a*cn(f)),t.push(Ni(f),0,cn(f)),i.push(...l.map(h=>(h/255)**2*255),255),c){let h=(c-1)*s+u,d=(c-1)*s+(u+1)%s;r.push(h,h+s,d,d,h+s,d+s)}}}),ii(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var yo=300,Ei=5;function jT(){let n=[];for(let e=0;e<yo-1;e++)for(let t=0;t<Ei;t++){let i=e*Ei+t,r=e*Ei+(t+1)%Ei;n.push(i,i+Ei,r,r,i+Ei,r+Ei)}return ii(new Float32Array(yo*Ei*3),new Float32Array(yo*Ei*3),new Float32Array(yo*Ei*2),new Uint8Array(yo*Ei*4),new Uint16Array(n))}var ld=K(),cd=K(),sh=K(),hd=K(),Wv=K(),ah=K(),ud=K(),fd=K(),m0=K(),vo=K();function QT(){ld.set(1.625+.235*ft(_.recv),.778,.19+.05*_.recv),cd.set(-.098,-.03,0).applyQuaternion(ee.receiver.quaternion).add(ee.receiver.position);let n=ld.distanceTo(cd);sh.addVectors(ld,cd).multiplyScalar(.5),sh.y-=gr(.02,.42-n*.5),sh.z-=.02,sh.x-=.16-.26*_.recv;let e=Js.geometry.attributes.position,t=Js.geometry.attributes.normal,i=(a,o)=>o.set(0,0,0).addScaledVector(ld,(1-a)*(1-a)).addScaledVector(sh,2*a*(1-a)).addScaledVector(cd,a*a),r=.0068,s=40;for(let a=0;a<yo;a++){let o=a/(yo-1);i(o,hd),i(Zs(1,o+.01),Wv),ud.subVectors(Wv,i(gr(0,o-.01),ah)).normalize(),fd.set(0,0,1).cross(ud).normalize(),m0.crossVectors(ud,fd);let l=o*s*2*Ri,c=r*ft(o*14)*ft((1-o)*14);hd.y=gr(hd.y,.7725),ah.copy(hd).addScaledVector(fd,Ni(l)*c).addScaledVector(m0,cn(l)*c);for(let u=0;u<Ei;u++){let f=u/Ei*2*Ri;vo.set(0,0,0).addScaledVector(fd,Ni(l)*Ni(f)).addScaledVector(m0,cn(l)*Ni(f)).addScaledVector(ud,cn(f)),e.setXYZ(a*Ei+u,ah.x+vo.x*.0021,ah.y+vo.y*.0021,ah.z+vo.z*.0021),t.setXYZ(a*Ei+u,vo.x,vo.y,vo.z)}}e.needsUpdate=t.needsUpdate=!0}var oh=new Ht,Gr=K(),Jv=new Mt,xs=K(),wo=K(),Ll=K(),eA=(n,e,t,i)=>(xs.copy(e).normalize(),wo.copy(t).addScaledVector(xs,-t.dot(xs)).normalize(),Ll.crossVectors(xs,wo),n.setFromRotationMatrix(Jv.makeBasis(xs,wo,Ll))),Be={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},Ai=0,gs={hold:0,k:0,tube:1};function tA(n){let e=_.flash||0;_.flash=e*xn(-n*7),gs.hold=gr(e,gs.hold*xn(-n*1.9));let t=Zs(gs.hold,1.4)*.34;return gs.k+=(t-gs.k)*(1-xn(-n*(t>gs.k?5:2))),gs.tube+=((_.tubeF??1)-gs.tube)*(1-xn(-n*3)),Ne.flash.value=pe.sway?e:gs.k}function v0(n,e){Ai+=n,Ne.time.value=Ai;for(let x in _.L)_.L[x]+=(_.T[x]-_.L[x])*(1-xn(-n*(x==="spill"?9:5)));let t=_.L,i=1-.05*(cn(Ai*31)>.93?1:0)-.02*cn(Ai*7.3),r=_.flicker>0?pe.sway?cn(Ai*43)+cn(Ai*71)>.1?1:.12:.6:1;_.flicker=gr(0,_.flicker-n),Ne.lamp.value.set(...ih.lamp).multiplyScalar(t.lamp*(1+.012*cn(Ai*13))*r),Ne.corr.value.set(...ih.corr).lerp(Gr.set(1,.8,.58),_.dawn).multiplyScalar(t.corr*i*(_.corrF??1)*(_.dip>0?.03:1)),_.dip=gr(0,(_.dip||0)-n);let s=tA(n);Ne.moon.value.set(...ih.moon).lerp(Gr.set(1,.93,.82),_.dawn).multiplyScalar(t.moon+s*(_.hut?.25:5)),Ne.tube.value.set(...ih.tube).multiplyScalar(t.tube*(pe.sway?_.tubeF??1:gs.tube)),Ne.spill.value.set(...ih.spill).multiplyScalar(t.spill*i),Ne.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(Ne.moon.value,.012),Ne.dawn.value=_.dawn,Ne.away.value.set(gr(0,t.corr)*i*(_.midF??1)*(_.dip>0?.03:1),gr(0,t.corr)*i*(_.farF??1)*(_.dip>0?.03:1),ft(ch(_.door)/1.2)),Ne.gap.value=t.corr*.95*i*(1-ft(_.door*3));let a=-cn(te.rotation.y)*Ni(te.rotation.x),o=-Ni(te.rotation.y)*Ni(te.rotation.x),l=1.35-te.position.x,c=.25-te.position.z,u=dd(l,c),f=ft(((a*l+o*c)/u-.35)/.5)*ft((3.2-u)/2)*Zs(1,t.lamp);f=gr(f,ft(-te.rotation.x*1.4-.5)*(u<1?1:0),Zs(1,t.tube),Zs(1,t.spill*1.4)*(b.at==="open"?.85:.7),_.torch&&_.torchOn?.55:0),te.position.z<-.1&&(f=.3+.55*Zs(1,te.position.x>-3.6?_.corrF??1:te.position.x>-9?_.midF??1:_.farF??1));let h=_.hut?_.hut*_.expo:_.expo*dr(4.1,1,f)*(!_.torch&&["lockRavi","lockLee","low"].includes(b.at)?1.7:1);Ne.expo.value+=(h-Ne.expo.value)*(1-xn(-n*(h<Ne.expo.value?4:1.3))),_.door+=(_.doorTo-_.door)*(1-xn(-n*3.4)),_.rattle*=xn(-n*7),ee.door.material?.uniforms&&(ee.door.material.uniforms.gain.value=dr(1,.26,ft(ch(_.door)/1.2))),ee.door.rotation.y=_.door+_.rattle*.012*cn(Ai*58),ee.bolt.position.x=_.boltX+_.bolt*.083+_.rattle*.002*cn(Ai*77),ee.bolt.rotation.x=-_.boltTurn||0,ee.handle.rotation.z=-_.handle*.62-_.rattle*.03*cn(Ai*49);for(let x of["lockRavi","lockLee"])_[x]+=(_[x+"To"]-_[x])*(1-xn(-n*5)),ee[x].rotation.y=_[x];_.fanV+=(_.fan-_.fanV)*(1-xn(-n*.7)),_.fanA=(_.fanA||0)+n*4.4*_.fanV,ee.fan0.rotation.y=_.fanA,ee.fan1.rotation.y=-_.fanA*.93+1;let d=_.home.recv,p=ee.receiver;_.recv+=((_.held?1:0)-_.recv)*(1-xn(-n*7));let v=ft(_.recv),m=te.aspect>1,g=b.at==="dial"?.022:0;if(Gr.set((m?.125:.07)+g,-.047-g,-.128).applyMatrix4(te.matrixWorld),eA(oh,xs.set(-.2,-.62,-.74).transformDirection(te.matrixWorld).clone(),wo.set(.85,-.42,.1).transformDirection(te.matrixWorld).clone()),p.position.lerpVectors(d.p,Gr,v),p.position.y+=cn(v*Ri)*.05,p.quaternion.slerpQuaternions(d.q,oh,v),_.ring&&!_.held&&(p.position.y+=ch(cn(Ai*95))*.0016*_.ring,p.rotation.z+=cn(Ai*88)*.006*_.ring),p.material.uniforms.live.value=v,p.material.uniforms.probe.value.set(.15,.08,.3),_.held){let x=Gr.set(0,0,-1).transformDirection(te.matrixWorld);Js.visible=(1.72-te.position.x)*x.x+(.87-te.position.y)*x.y+(.26-te.position.z)*x.z>.62*dd(1.72-te.position.x,.87-te.position.y,.26-te.position.z)}else Js.visible=!0;(v>.002||_.ring||!Js.done)&&(QT(),Js.done=v<=.002&&!_.ring),Cn.p_dial.material.uniforms.live.value=1,lh.rotation.z=-_.dial;for(let x of je.sheets)x.step(n);Zv.rotation.z=-_.minutes/60*2*Ri,Yv.rotation.z=-_.minutes/720*2*Ri;let S=ee.torch,C=_.home.torch;_.torchK=(_.torchK||0)+((_.torch?1:0)-(_.torchK||0))*(1-xn(-n*6));let A=ft(_.torchK);_.low=(_.low||0)+((["desk","book","dial","gap"].includes(b.at)||_.stow?1:0)-(_.low||0))*(1-xn(-n*5)),Gr.set((m?-.21:-.098)-.06*_.low,-.158-.17*_.low+.01*cn(Ai*1.4),-.335).applyMatrix4(te.matrixWorld);let I=wo.set(.02,.1,-1).transformDirection(te.matrixWorld).clone();if(_.pointK=(_.pointK||0)+((_.point?1:0)-(_.pointK||0))*(1-xn(-n*3)),_.point&&(_.pointAt||=_.point.clone()).lerp(_.point,1-xn(-n*5)),_.pointK>.002&&_.pointAt){let x=_.pointAt.clone().sub(Gr).normalize();I.lerp(x,_.pointK*ft((I.dot(x)-.55)/.3)).normalize()}if(_.aim||=I.clone(),_.aim.lerp(I,1-xn(-n*9)).normalize(),Ll.copy(_.aim),xs.set(0,1,0).cross(Ll).normalize(),wo.crossVectors(Ll,xs),oh.setFromRotationMatrix(Jv.makeBasis(xs,wo,Ll)),A>.001){let x=_.torchFix||=iA();oh.multiply(x),S.position.lerpVectors(C.p,Gr,A),S.quaternion.slerpQuaternions(C.q,oh,A)}if(S.material.uniforms.live.value=A,S.material.uniforms.probe.value.set(.04,.03,.12),Ne.torch.value+=((_.torch&&_.torchOn?1.25*(1-.75*_.low):0)*(_.torchF??1)-Ne.torch.value)*(1-xn(-n*22)),_.torchSelf&&!_.torch)Ne.torch.value+=(.9*(_.torchF??1)-Ne.torch.value)*(1-xn(-n*30)),Ne.torchAt.value.set(1.93,.83,.6),Ne.torchTo.value.set(-.02,-.015,1).normalize();else if(_.beam){let x=_.beam;x.now=(x.now||0)+(x.k-(x.now||0))*(1-xn(-n*16)),Ne.torch.value=x.now*(.95+.05*cn(Ai*23)),(x.cur||=x.to.clone()).lerp(x.to,1-xn(-n*(x.speed||5))),Ne.torchAt.value.copy(x.at),Ne.torchTo.value.copy(x.cur).sub(x.at).normalize()}else{Ne.torchTo.value.copy(_.aim);let x=_.pointK>.002?_.pointK*Math.max(_.near||0,ft((.62-_.pointAt.distanceTo(te.position))/.16)):0;Ne.torchAt.value.copy(Gr.set(-.1-.05*x,-.09+.16*x,-.34+.36*x).applyMatrix4(te.matrixWorld)),x>.01&&(Ne.torch.value*=1-.5*x,Ne.torchTo.value.copy(_.pointAt).sub(Ne.torchAt.value).normalize())}Ys.visible=A>.5,Ys.visible&&(Ys.position.set((m?-.245:-.128)-.06*_.low,-.222-.17*_.low+.01*cn(Ai*1.4),-.215).applyMatrix4(te.matrixWorld),Ys.quaternion.copy(te.quaternion).multiply(nA));let R=Be.it.on?Be.it:Be.ravi.on?Be.ravi:null;g0.visible=!!R&&R.z>-2,R&&g0.position.set(R.x,.006,R.z+(_.foot??.27));for(let x in Be){let E=Be[x],z=ee["fig_"+x];z.visible=E.on,E.on&&(z.position.set(E.x,E.y||0,E.z),z.rotation.set(E.rx||0,E.yaw,E.rz||0),z.material.uniforms.probe.value.set(E.lit??1.1,.06,E.warm||0),z.material.uniforms.gain.value=E.gain??(x==="it"?.07:.5))}}var nA=new Ht().setFromAxisAngle(K(1,0,0),.38).multiply(new Ht().setFromAxisAngle(K(0,0,1),.95)).multiply(new Ht().setFromAxisAngle(K(0,1,0),-.22));function iA(){return new Ht().setFromAxisAngle(K(0,1,0),34*Ri/180).multiply(new Ht().setFromAxisAngle(K(1,0,0),Ri/2)).invert()}function To(n,e,t=!0){_o.visible=t,n&&(_o.position.copy(n),_o.quaternion.setFromUnitVectors(Gr.set(0,1,0),xs.copy(e).normalize()))}var qv=new Dc,Xv=new Et,rP=K();function Yi(n,e){return Xv.set(n/innerWidth*2-1,1-e/innerHeight*2),qv.setFromCamera(Xv,te),qv.ray}function Ao(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,K()):null}function kn(n,[e,t,i,r,s,a]){let o=0,l=99;for(let[c,u,f,h]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let d=1/(u||1e-9),p=(f-h/2-c)*d,v=(f+h/2-c)*d;if(p>v&&([p,v]=[v,p]),o=gr(o,p),l=Zs(l,v),o>l)return null}return o}function Eo(n){let e=n.clone().project(te);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}var hh=(n,e)=>e*innerHeight/(2*Math.tan(te.fov*Ri/360)*gr(.05,n.distanceTo(te.position)));function uh(n,e,t){let i=t.map(Eo),r=1/0;for(let s=0;s<i.length;s++){let a=i[s],o=i[s+1]||a,l=o.x-a.x,c=o.y-a.y,u=l*l+c*c,f=u?gr(0,Zs(1,((n-a.x)*l+(e-a.y)*c)/u)):0;a.front&&o.front&&(r=Zs(r,dd(n-a.x-l*f,e-a.y-c*f)))}return r}function fh(n,e,t=Yi(n,e)){let i=Cn.p_dial,r=K(0,0,1).applyQuaternion(i.quaternion),s=Gr.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,K()),o=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:XT(o.y,o.x),r:dd(o.x,o.y),p:a}}var y0=(n,e)=>{let t=xo(n)-e;return K(Ni(t)*.0383,cn(t)*.0383,.004).applyQuaternion(Cn.p_dial.quaternion).add(Cn.p_dial.position)};var kl=[],ce={now:0},k=n=>new Promise(e=>kl.push({at:ce.now+n,ok:e})),Xe=(n,e=1/0)=>new Promise(t=>kl.push({test:n,at:ce.now+e,ok:t}));function Kv(n){ce.now+=n;let e=kl;kl=[];for(let t of e)t.test?.()?t.ok(!0):ce.now>=t.at?t.ok(!1):kl.push(t)}var $v=()=>{kl=[]};var b0={h_light:[0,.1,2.042],y_phone:[0,2.302,1.597],h_phone:[0,4.06,5.518],y_gun:[0,9.737,1.888],h_stupid:[0,11.785,1.994],h_thanks:[0,13.939,.997],h_sunday:[0,15.096,3.945],h_door:[0,19.201,2.733],y_dont:[0,22.094,.999],h_last:[0,23.253,7.5],y_then:[0,30.913,.674],h_found:[0,31.748,5.31],y_look:[0,37.218,2.3],h_look:[0,39.678,5.091],h_face:[0,44.929,4.278],y_who:[0,49.367,1.783],h_batch:[0,51.309,1.043],y_third:[0,52.512,1.507],h_third:[0,54.179,2.926],y_shut:[0,57.265,1.547],y_people:[0,58.971,1.695],h_where:[0,60.826,1.944],y_plank:[0,62.93,4.064],h_twenty:[0,67.154,4.612],y_first:[0,71.926,2.625],h_first:[0,74.711,.977],y_you:[0,75.848,.7],h_draw:[0,76.708,3.832],h_lucky:[0,80.7,.876],s_run:[0,81.736,2.742],h_lee1:[0,84.638,.554],h_lee2:[0,85.352,.706],s_count:[0,86.218,1.434],s_here:[0,87.811,2.113],y_here:[0,90.084,1.413],s_eight:[0,91.657,1.673],s_tan:[0,93.49,.558],s_lim:[0,94.209,.624],s_wee:[0,94.992,.503],s_hafiz:[0,95.656,.735],s_kumar:[0,96.551,.752],s_goh:[0,97.463,.622],s_lee:[0,98.245,.527],s_ravi:[0,98.932,.641],s_ravi2:[0,99.733,.733],r_tan:[0,100.626,.869],r_lim:[0,101.655,.96],r_wee:[0,102.775,.777],r_hafiz:[0,103.712,.755],r_kumar:[0,104.627,1.077],r_goh:[0,105.864,1.403],present:[0,107.427,1.291],r_ravi:[0,108.878,1.048],s_correct:[0,110.086,.95],s_watch:[0,111.196,2.69],y_heard:[0,114.046,3.192],i_relax:[0,117.398,1.324],y_scold:[0,118.882,1.618],i_thanks:[0,120.66,1.118],i_looking:[0,121.938,1.154],i_keep:[0,123.252,1.749],y_tart:[0,125.16,1.513],i_tart:[0,126.833,2.439],y_shoulder:[0,129.432,1.587],i_pain:[0,131.179,.638],i_eyes:[0,131.977,.966],i_fell:[0,133.103,1.312],i_touch:[0,134.575,1.155],i_take:[0,135.89,1.604],i_every:[0,137.654,2.53],y_whowas:[0,140.344,.957],i_wrong:[0,141.461,.902],i_wrong2:[0,142.523,2.279],y_bunk:[0,144.962,1.353],p_lee:[0,146.475,4.58],p_leg:[0,151.215,4.39],i_who:[0,155.765,.878],y_hes:[0,156.803,1.445],i_dont:[0,158.408,1.305],y_why:[0,159.873,.668],i_forgot:[0,160.702,7.5],p_who:[0,168.361,.808],p_voice:[0,169.329,1.847],p_notme:[0,171.336,1.217],i_good:[0,172.713,1.827],q_sun:[0,174.7,1.723],p_sun:[0,176.583,2.084],i_sun:[0,178.827,2.71],q_gun:[0,181.697,1.676],p_gun:[0,183.533,.529],i_gun:[0,184.222,2.322],q_plank:[0,186.704,1.591],p_plank:[0,188.455,2.084],i_plank:[0,190.699,4.026],q_sho:[0,194.885,1.078],p_sho:[0,196.123,.783],i_sho:[0,197.065,.697],y_sho:[0,197.922,1.282],i_sho2:[0,199.365,2.897],q_tart:[0,202.422,1.614],p_tart:[0,204.195,2.386],i_tart2:[0,206.741,1.027],y_tart2:[0,207.928,1.594],i_tart3:[0,209.682,2.795],q_match:[0,212.636,1.257],i_match:[0,214.053,2.757],p_match:[0,216.97,1.113],p_long:[0,218.244,.926],y_cannot:[0,219.33,2.58],p_both:[0,222.07,7.22],y_both:[0,229.45,2.076],i_how:[0,231.686,1.328],y_how:[0,233.174,1.504],i_please:[0,234.838,3.747],p_nomore:[0,238.745,2.715],p_listen:[0,241.62,1.729],i_listen:[0,243.509,1.822],p_down:[0,245.491,1.118],i_down:[0,246.769,1.176],p_still:[0,248.105,1.718],i_sleep:[0,249.983,1.052],p_weak:[0,251.196,2.024],p_weak2:[0,253.379,3.972],p_let1:[0,257.512,4.389],p_let2:[0,262.061,5.115],y_wake:[0,267.336,6.328],t_who:[0,273.824,1.816],p_tell:[0,275.8,3.194],y_said:[0,279.154,4.403],p_lee3:[0,283.717,.672],y_what:[0,284.548,.669],p_story:[0,285.377,2.082],p_rahim:[0,287.619,1.852],y_ravi:[0,289.63,1.178],s_medic:[0,290.969,3.872],s_who:[0,295.001,.938],i_nobody:[0,296.099,2.922],s_first:[0,299.181,3.651],y_said2:[0,302.991,2.938],y_nothere:[0,306.089,2.223],a_came:[0,308.472,2.643],a_out:[0,311.275,3.011],a_nobody:[0,314.447,1.725],s_rahim:[0,316.332,.919],s_know:[0,317.411,2.245],s_wait:[0,319.816,1.824],s_stay:[0,321.8,3.729],m_eat:[0,325.689,2.248],y_wash:[0,328.097,1.518],m_wah:[0,329.775,2.371],y_promise:[0,332.306,1.554],m_quiet:[0,334.02,3.467],m_nice:[0,337.647,2.084],i_cooking:[0,339.891,2.623],s_opened:[0,342.674,5.717],s_died:[0,348.551,2.783],s_counted:[0,351.494,2.884],s_call:[0,354.538,1.891],s_go:[0,356.589,3.048],z_talk:[0,359.798,1.729],z_stay:[0,361.687,2.264],z_late:[0,364.111,1.672],s_back:[0,365.944,.961],s_where:[0,367.065,1.19],y_call:[0,368.415,.714],r_slow:[0,369.29,1.453],y_sorry:[0,370.903,4.239],r_later:[0,375.302,1.859],s_there:[0,377.321,1.733],y_sure:[0,379.213,1.503],y_broke:[0,380.877,1.387],r_carry:[0,382.424,5.018],d_hold:[0,387.602,1.972],d_lift:[0,389.735,2.361],r_plates:[0,392.256,2.837],s_eh:[0,395.253,.583],s_together:[0,395.996,1.876],y_hosp:[0,398.033,1.707],s_seven:[0,399.899,3.736],s_rec:[0,403.796,1.342],s_rec2:[0,405.298,1.544],a_here:[0,407.002,1.681],s_nine:[0,408.843,5.846],s_bed:[0,414.849,5.866],s_batch:[0,420.874,3.938],s_sorry:[0,424.972,1.218],a_home:[0,426.35,1.783],s_can:[0,428.293,.634],s_shout:[0,429.087,6.099],y_sorry2:[0,435.346,1.361],r_stupid:[0,436.867,1.075],jeep:[0,438.102,4.2],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6],wet0:[2,.1,.62],wet1:[2,.88,.62],wet2:[2,1.66,.62],wet3:[2,2.44,.62],my0:[2,3.22,.4],my1:[2,3.78,.4],my2:[2,4.34,.4],my3:[2,4.9,.4],inhale:[2,5.46,1.649],lid_off:[2,7.269,.62],lid_on:[2,8.049,.8],handle:[2,9.009,1.1],third:[2,10.269,3.4],sag:[2,13.829,1.4],water:[2,15.389,10.94],drip0:[2,26.489,.304],drip1:[2,26.953,.304],drip2:[2,27.418,.304],drip3:[2,27.882,.304]};var Ie,Ks,ph,gd,xd,Nl,vd,$s,Io,Ul,w0,gi={},yd={},md=new Set,Sn={ready:!1,vol:1,muffle:0,inside:0},S0={},jv=["voice","fx","lift"],Qv=["voice","fx","lift","rain","air","night","fan","dread","zinc","rooms"],rA={rain(){Ea("rain",.19,{at:[0,2,9]}),Ea("rain",.11,{via:vd,at:[0,1.5,-2.4],rate:.93})},night(){Ea("night",.1,{at:[0,1.5,10]})},zinc(){Ea("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){Ea("air",.1,{})},fan(){Ea("fan",.07,{at:[0,2.7,2.6]})},lift(){let[,n,e]=b0.water,t=gi.lift,i=t.sampleRate,r=e*i|0,s=Ie.createBuffer(1,r,i);s.copyToChannel(t.getChannelData(0).subarray(n*i|0,(n*i|0)+r),0),gi.water=s,Ea("water",.3,{at:[4.2,-.2,-2.4]},"water")},rooms(){A0(M0,!0)},dread(){Ea("dread",0,{},"dread")}},sA={bunk:[.1,1.25],hut:[1.45,.42]},M0="bunk",ey;function A0(n,e){if(M0===n&&!e||(M0=n,!Ie||!gi.rooms))return;let t=gi.rooms,i=t.sampleRate,[r,s]=sA[n],a=s*i|0,o=Ie.createBuffer(2,a,i);for(let l=0;l<2;l++)o.copyToChannel(t.getChannelData(aA(l,t.numberOfChannels-1)).subarray(r*i|0,(r*i|0)+a),l);Nl.buffer=o,ey.gain.value=n==="hut"?.5:.55}var{min:aA}=Math,ty=n=>Promise.all(Qv.map(e=>fr(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{S0[e]=t,n?.(),ny(e)}).catch(()=>{e!=="rooms"&&(Sn.missing=!0)})));async function ny(n){let e=S0[n];!Ie||!e||(S0[n]=null,await new Promise(t=>{Ie.decodeAudioData(e,r=>{gi[n]=r,t()},t)?.catch?.(t)}),gi[n]?rA[n]?.():n!=="rooms"&&(Sn.missing=!0))}var iy=()=>!!(Ie&&gi.voice&&gi.fx&&(Ie.state==="running"||Ie.asked)),E0=()=>!Ie||!!(gi.voice&&gi.fx)||Sn.missing;async function _d(){if(Ie){Ie.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Ie=new(window.AudioContext||window.webkitAudioContext),Sn.ctx=Ie,Ie.resume();let n=Ie.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,Ks=Ie.createGain(),Ks.gain.value=0,Ks.gain.linearRampToValueAtTime(1,Ie.currentTime+1.2),Ks.connect(n);let e=Ie.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(Ie.destination),Sn.out=n,ph=Ie.createGain(),ph.connect(Ks),gd=Ie.createGain(),gd.connect(ph),xd=Ie.createGain(),Nl=Ie.createConvolver(),Nl.buffer=oA(1.25,3.1,3600);let t=Ie.createGain();t.gain.value=.55,ey=t,Nl.connect(t),t.connect(Ks),$s=Ie.createBiquadFilter(),$s.type="lowpass",$s.frequency.value=900,$s.Q.value=.3,Io=Ie.createGain(),Io.gain.value=.8,vd=$s,$s.connect(Io),Io.connect(ph),xd.connect($s);let i=Ie.createGain();i.gain.value=.5,Io.connect(i),i.connect(Nl),Ul=Ie.createBiquadFilter(),Ul.type="highpass",Ul.frequency.value=420;let r=Ie.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=Ie.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=Ie.createWaveShaper();a.curve=Float32Array.from({length:1024},(c,u)=>Math.tanh((u/512-1)*2.6)*.7),w0=Ie.createGain();let o=Ie.createStereoPanner?Ie.createStereoPanner():Ie.createGain();o.pan&&(o.pan.value=.72),Ul.connect(r),r.connect(s),s.connect(a),a.connect(w0),w0.connect(o),o.connect(Ks);let l=!1;Ie.onstatechange=()=>{Ie.state==="running"?l=!0:l&&!Ie.asked&&Sn.lost?.()},Qv.forEach(ny),Sn.ready=!0}function oA(n,e,t){let i=Ie.sampleRate*n|0,r=Ie.createBuffer(2,i,Ie.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let l=0;l<i;l++){let c=l/i,u=Math.exp(-2*Math.PI*(t*(1-.75*c))/Ie.sampleRate);o=o*u+(Math.random()*2-1)*(1-u),a[l]=o*Math.pow(1-c,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])a[l*(1+s*.13)*Ie.sampleRate|0]+=.22}return r}function ry(n,e=1.1,t=1.15){let i=Ie.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,sy(i,n),i}var sy=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function lA(n,e){let t=Ie.currentTime+n;for(let i of[gd.gain,xd.gain])i.cancelScheduledValues(t),i.setTargetAtTime(.28,t,.07),i.setTargetAtTime(1,t+e,.45)}var cA={step:[["wet0","wet1","wet2","wet3"],.6,"step0"],drip:[["drip0","drip1","drip2","drip3"],.8,"drip"],mine:[["my0","my1","my2","my3"],.5,"sandal",.3],inhale:[["inhale"],.8,"gasp"],lid_off:[["lid_off"],.6,"tap"],lid_on:[["lid_on"],.6,"tap"],handle:[["handle"],.9,"rattle"],third:[["third"],1,"doorold"],sag:[["sag"],1.2,"bed2"]},hA=0;function G(n,e={}){let t=cA[n==="step0"||n==="step1"?"step":n];t&&(gi.lift?(n=t[0][hA++%t[0].length],e={...e,g:(e.g??1)*t[1]}):(n=t[2],e={...e,g:(e.g??1)*(t[3]||1)}));let i=b0[n],r=i?i[2]/(e.rate||1):0,s={len:r,stop(){},move(){},gain(){}};if(!Ie||!i||!gi[jv[i[0]]])return s;let a=!i[0]&&n!=="jeep",o=Ie.createBufferSource(),l=Ie.createGain(),c=l,u,f=Ie.currentTime+(e.delay||0)+.003;if(o.buffer=gi[jv[i[0]]],o.playbackRate.value=e.rate||1,l.gain.value=e.g??1,o.connect(l),e.lp){let d=Ie.createBiquadFilter();d.type="lowpass",d.frequency.value=e.lp,l.connect(d),c=d}else if(a&&e.via!=="phone"){let d=Ie.createBiquadFilter();d.type="peaking",d.frequency.value=2400,d.Q.value=.7,d.gain.value=5,l.connect(d),c=d}if(e.at&&(u=ry(e.at,e.ref,e.roll),c.connect(u),c=u),e.via==="phone")c.connect(Ul);else if(e.via==="out")c.connect(vd);else{c.connect(ph);let d=(e.wet??(e.via==="head"?0:.5))*(a?.6:1);if(d){let p=Ie.createGain();p.gain.value=d,(e.at?u:c).connect(p),p.connect(Nl)}}i[0]||(a&&jc("voice"),e.faint||lA(e.delay||0,r)),o.start(f,i[1],i[2]+.03);let h={len:r,stop(d=.08){try{l.gain.setTargetAtTime(0,Ie.currentTime,d/3),o.stop(Ie.currentTime+d)}catch{}},move(d){u&&sy(u,d)},gain(d,p=.1){l.gain.setTargetAtTime(d,Ie.currentTime,p)}};if(e.face&&o.buffer.copyFromChannel){let d=new Float32Array(960),p=o.buffer;h.energy=()=>{let v=Ie.currentTime-f;if(v<0||v>=r||!md.has(h))return 0;let m=Math.floor((i[1]+v)*p.sampleRate);if(m+d.length>p.length)return 0;p.copyFromChannel(d,0,m);let g=0;for(let S=0;S<d.length;S+=4)g+=d[S]**2;return Math.min(1,Math.sqrt(g/(d.length/4))*7)}}return md.add(h),o.onended=()=>{md.delete(h),o.disconnect(),l.disconnect(),u?.disconnect()},h}function Ea(n,e,t,i){if(!gi[n])return;let r=Ie.createBufferSource(),s=Ie.createGain(),a=s;if(r.buffer=gi[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let l=ry(t.at,3,.8);s.connect(l),a=l}a.connect(t.via===vd?xd:gd),r.start(0,Math.random()*gi[n].duration);let o=i||n+(t.via?"Out":"");T0[o]!=null&&(s.gain.value=e*T0[o]),yd[o]={v:s,g:e,s:r}}var T0={zinc:0,water:0},Je=(n,e,t=.8)=>{T0[n]=e;let i=yd[n];i&&i.v.gain.setTargetAtTime(e*i.g,Ie.currentTime,t)},Zi=(n,e=1.6)=>{let t=yd.dread;t&&t.v.gain.setTargetAtTime(n,Ie.currentTime,e)};function wt(n=0,e=.25,t=0){if(!Ie)return;let i=Ie.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=yd[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var dh;function xr(n){if(!Ie)return;if(dh){let c=dh;dh=null,c.g.gain.setTargetAtTime(0,Ie.currentTime,.01),setTimeout(()=>{c.o.stop(),c.n?.stop()},90)}if(!n)return;let e=Ie.createGain(),t=Ie.createOscillator();t.frequency.value=425;let i=Ie.currentTime,r=Ie.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(Ul),n==="ring"){r.gain.setValueAtTime(0,i);for(let c=0;c<12;c++)for(let[u,f]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+c*3+u),r.gain.setValueAtTime(0,i+.5+c*3+f)}if(n==="busy")for(let c=0;c<40;c++)r.gain.setValueAtTime(.055,i+c*1.5),r.gain.setValueAtTime(0,i+c*1.5+.75);t.start(),dh={g:e,o:t};let s=Ie.createBufferSource(),a=Ie.sampleRate*2,o=Ie.createBuffer(1,a,Ie.sampleRate),l=o.getChannelData(0);for(let c=0;c<a;c++)l[c]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=o,s.loop=!0,s.connect(e),s.start(),dh.n=s}var Ro=new H,Co=new H;function ay(n){if(!Ie)return;let e=Ie.listener,t=te.position;Ro.set(0,0,-1).applyQuaternion(te.quaternion),Co.set(0,1,0).applyQuaternion(te.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=Ro.x,e.forwardY.value=Ro.y,e.forwardZ.value=Ro.z,e.upX.value=Co.x,e.upY.value=Co.y,e.upZ.value=Co.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(Ro.x,Ro.y,Ro.z,Co.x,Co.y,Co.z));let i=850+1700*Sn.muffle+9e3*Sn.inside,r=1-Math.exp(-n*8);$s.frequency.value+=(i-$s.frequency.value)*r,Io.gain.value+=(.8+.55*Sn.muffle+.3*Sn.inside-Io.gain.value)*r}var Fl=n=>{Ie&&(Ie.asked=n,n?Ie.suspend():Ie.resume())},oy=()=>{for(let n of md)n.stop(.05);xr(null)},bd=n=>{Sn.vol=n,Ks&&Ks.gain.setTargetAtTime(n,Ie.currentTime,.1)};var In=n=>document.querySelector(n),Ji=In("#cap"),yr=In("#hint"),mh=In("#card"),Ca=In("#mark"),Ol=In("#form"),cy=0,wd=0,hy=()=>iy()&&pe.sound?pe.captions:2,uA=n=>{let e=n.indexOf(", ");return e>0?[n.slice(0,e),n.slice(e+2)]:/^(On|In|Next|Behind|Below) /.test(n)?["",n]:[n,""]};function Ot(n,e="",t=2.6,i=1){if(hy()<i)return;if(Ji.innerHTML="",e){let[s,a]=uA(e),o=document.createElement("b");for(let[l,c]of[[s,"who"],[a,"where"]])if(l){let u=document.createElement("i");u.className=c,u.textContent=l,o.append(u)}Ji.append(o)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",Ji.append(r),Ji.className="on",cy=ce.now+t}async function Se(n,e=4,t=!1){Ot(n,"",e-.25,0),t?await fy(e):await k(e)}var uy=-9;addEventListener("pointerup",()=>{uy=ce.now},!0);var fy=n=>{let e=ce.now;return ed()?Xe(()=>uy>e+.35,n):k(n)};var dy=In("#white"),I0=n=>{dy.style.opacity=n*(pe.sway?.97:.7)},py=n=>{b.quick=/^(Turn around|Drag to look b)/.test(n)?2.5:1};function si(n,e=6){Zn=null,py(n),Po.hidden=!0,yr.textContent=n,yr.className="on",wd=ce.now+e}var Po=In("#glint"),Zn=null;function Un(n,e,{first:t=.5,words:i=2.4,secs:r=1/0}={}){kt(),py(n),Zn={text:n,at:e,glintAt:ce.now+t,wordsAt:ce.now+i,end:ce.now+r}}var my=()=>Zn?.text||yr.className&&yr.textContent||null;function gy(){Zn&&(Zn.glintAt=Zn.wordsAt=ce.now)}var kt=()=>{wd=0,b.quick=1,yr.className="",Zn=null,Po.hidden=!0};function fA(){if(!Zn)return;if(ce.now>Zn.end){kt();return}if(ce.now>=Zn.wordsAt&&!yr.className&&(yr.textContent=Zn.text,yr.className="on",wd=1/0,Ma("hint",{text:Zn.text})),ce.now<Zn.glintAt)return;let n=typeof Zn.at=="function"?Zn.at():Zn.at;if(!n){Po.hidden=!0;return}let e=n.clone().project(te),t=(e.x+1)/2*innerWidth,i=(1-e.y)/2*innerHeight,r=e.z<1&&t>14&&t<innerWidth-14&&i>14&&i<innerHeight-14;Po.hidden=!r,r&&(Po.style.left=t+"px",Po.style.top=i+"px")}async function xi(n,e,t=4.2){mh.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,mh.append(s)}mh.className="on",await fy(t),mh.className="",await k(1.1)}var Ui=null;function zt(n,e=1.2){return Ui={a:Ne.shut.value,b:n,t:0,d:e},k(e)}function Ra(n){let e=innerWidth>innerHeight,t=b.at==="cradle"||b.at==="dial"?"phone":b.at==="decide"?e?"margin":"page":["bank","signal","search"].includes(b.at)||["edge","bedside"].includes(b.at)&&e?"top":"";t!==Ra.place&&(Ra.place=t,yr.toggleAttribute("data-phone",t==="phone"),yr.dataset.place=Ji.dataset.place=t);let i=innerHeight<510&&e&&(b.at==="book"||b.at==="orders");i!==Ra.reading&&(Ra.reading=i,Ji.style.top=i?"env(safe-area-inset-top, 0px)":"",Ji.style.bottom=i?"auto":"",Ji.style.left=Ji.style.right=i?"max(58px, env(safe-area-inset-right))":""),ce.now>cy&&(Ji.className=""),fA();let r=Ji.className?Ji.offsetHeight:0;if(r!==Ra.tall&&(Ra.tall=r,document.documentElement.style.setProperty("--cap",r+"px")),ce.now>wd&&(yr.className="",Zn||(b.quick=1)),Ui){Ui.t=Math.min(1,Ui.t+n/Ui.d);let s=Ui.t*Ui.t*(3-2*Ui.t);Ne.shut.value=Ui.a+(Ui.b-Ui.a)*s,Ui.t===1&&(Ui=null)}}var xy=()=>{gh=null,In("#say").hidden=!0,document.documentElement.style.setProperty("--say","0px"),Po.hidden=!0,Zn=null,Ji.className=yr.className=mh.className="",Ui=null,dy.style.opacity=0},vr=In("#say"),gh=null;function Jn(n){Ia(null),vr.innerHTML="",vr.classList.toggle("long",n.length>4);for(let t of n){let i=document.createElement("button");i.type="button",i.textContent=t.t,i.className=t.act?"act":"",i.dataset.id=t.id,i.onclick=()=>{vr.dataset.live&&(vy?.(10),Ia(t.id))},vr.append(i)}vr.hidden=!1,delete vr.dataset.live,P0();let e=ce.now;return Xe(()=>ce.now-e>.35).then(()=>{vr.dataset.live=1}),new Promise(t=>{gh=t})}function Ia(n){let e=gh;gh=null,e&&Ma("choice",{id:n,of:[...vr.children].map(t=>t.dataset.id)}),vr.hidden=!0,P0(),e?.(n)}var P0=()=>{let n=innerWidth>innerHeight&&innerHeight<=500,e=document.documentElement;e.classList.toggle("sayBeside",!vr.hidden&&n),e.style.setProperty("--say",vr.hidden||n?"0px":vr.offsetHeight+"px")};addEventListener("resize",()=>P0());var Sd=()=>!!gh,vy=null,yy=n=>{vy=n},ly=0,_y=n=>{clearTimeout(ly),Ca.classList.remove("rest"),ly=setTimeout(()=>Ca.classList.add("rest"),n)},ko=n=>{Ca.hidden=!n,n&&(In("#chapters").hidden=!0,_y(9e3))};addEventListener("pointerdown",n=>{!Ca.hidden&&n.clientY<innerHeight*.16&&_y(4e3)},!0);var Lo={on:!1},Nn={again(){},release(){},face(){}},dA=[["Captions",()=>hy()>pe.captions?"on while there\u2019s no sound":["off","voices","voices and sounds"][pe.captions],()=>{pe.captions=(pe.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((pe.bright-.75)/.25)]||"normal",()=>{pe.bright=pe.bright>=1.5?.75:pe.bright+.25}],["Sound",()=>["off","half","full"][Math.round(pe.sound*2)],()=>{pe.sound=pe.sound>=1?0:pe.sound+.5,bd(pe.sound)}],["Movement and flashes",()=>pe.sway?"full":"gentle",()=>{pe.sway=pe.sway?0:1}],["Touch",()=>pe.assist?"easier":"normal",()=>{pe.assist=pe.assist?0:1}]];function by(){In("#task").textContent=Nn.task?.()||"Listen to Ravi.",In("#where").hidden=!Nn.where?.();let n=Ol.querySelector("ul");n.innerHTML="";for(let[e,t,i]of dA){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),Gn(),by()},r.append(s),n.append(r)}In("#leaveChapter").hidden=!Vs,In("#found").textContent=(Vs?"Chapter replay \xB7 ":"Endings found \xB7 ")+pe.found.length+" of "+po.length}function js(n){Lo.on!==n&&(n&&Nn.release(),Lo.on=n,Ol.hidden=!n,Fl(n),n&&by())}var Do=In("#contents"),C0=In("#chapters");function Md(n){Do.hidden=!n,C0.hidden=n;let e=In("#noticed");e.hidden=!pe.clues.length,e.querySelector("ul").innerHTML=pe.clues.map(t=>`<li>${Rl[t]}</li>`).join(""),n?Do.querySelector("button").focus():C0.focus()}C0.onclick=()=>Md(!0);In("#closeContents").onclick=()=>Md(!1);Do.onclick=n=>{n.target===Do&&Md(!1)};for(let n of Do.querySelectorAll("[data-start]"))n.onclick=()=>{Do.hidden=!0,Nn.chapter(n.dataset.start)};In("#leaveChapter").onclick=()=>{js(!1),Nn.chapter(null)};Ca.onclick=()=>js(!0);Ol.querySelector("#back").onclick=()=>js(!1);In("#where").onclick=()=>{js(!1),Nn.face()};Ol.querySelector("#again").onclick=()=>{js(!1),Nn.again()};Ol.addEventListener("click",n=>{n.target===Ol&&js(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!Ca.hidden?js(!0):document.hidden?Fl(!0):Lo.on||Fl(!1)});var wy=()=>{!Ca.hidden&&!document.hidden&&js(!0)};addEventListener("blur",()=>Nn.release());addEventListener("keydown",n=>{n.key==="Escape"&&(Do.hidden?Ca.hidden||js(!Lo.on):Md(!1))});var R0=/[?&]fps/.test(location.search)?In("#fps"):null;R0&&(R0.hidden=!1,setInterval(()=>{R0.textContent=`${Math.round(yt.fps)} fps  ${yt.ms.toFixed(1)} ms  x${yt.scale.toFixed(2)}${yt.half?"  steady 30":""}`},400));var j0={};i1(j0,{FOOT:()=>V0,SLEEPERS:()=>ql,TARGETS:()=>Ua,addTargets:()=>Oa,bookPoint:()=>Fo,boxAt:()=>ea,buzz:()=>He,cancel:()=>za,choiceAt:()=>Id,coverAt:()=>Na,down:()=>Z0,drawRoll:()=>Fa,frameRow:()=>W0,hand5:()=>zy,hangUp:()=>ta,holeMax:()=>Th,inspect:()=>Uo,keepTargets:()=>Y0,lean:()=>bA,lift:()=>qr,move:()=>J0,newRoll:()=>X0,on:()=>rt,pen:()=>$e,penHold:()=>Ld,penRest:()=>Ah,pencilAt:()=>Vy,pick:()=>Yy,putBack:()=>Eh,putDown:()=>Pd,quadHit:()=>ka,reframe:()=>q0,resetTouch:()=>kd,rollPage:()=>$i,stepTouch:()=>$0,touch:()=>$n,up:()=>K0,walk:()=>oi,writeTick:()=>TA});var{PI:Ay,cos:_h,sin:Bl,exp:pA}=Math,Qs=(n,e,t)=>new H(n,e,t);function Wr([n,e],t,i,r=6){let s=[],a=[],o=[],l=[];for(let[c,u]of[[n[1],0],[e[1],r]])for(let f=0;f<r;f++){let h=f/r*2*Ay;if(s.push(_h(h)*t,c,Bl(h)*t),a.push(_h(h),0,Bl(h)),o.push(...i.map(d=>(d/255)**2*255),255),!u){let d=(f+1)%r;l.push(f,f+r,d,d,f+r,d+r)}}return new ze(ii(new Float32Array(s),new Float32Array(a),new Float32Array(s.length/3*2),new Uint8Array(o),new Uint16Array(l)),gn({vcol:!0,live:1}))}var La=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function Td(){let n=Wr([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=Wr([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var L0=n=>(n.layers.enable(1),n.frustumCulled=!1,n),he={on:!1,at:Qs(0,0,0),arm:Qs(0,0,-1),up:Qs(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1,along:null,pinch:!1,head:Qs(0,0,0)},Kn,U0,No,Ey,Ry,F0,xh,Cy,vh=[],bh=[];function mA(){let n=[[.09,.025,.38],[.094,.041,.75],[.098,.046,1.15],[.106,.046,.95],[.108,.044,.65],[.116,.047,1.12],[.14,.05,.95],[.148,.047,.68],[.166,.051,1],[.198,.056,.94],[.215,.055,.7],[.235,.06,1],[.38,.067,.73]],e=[],t=[],i=[],r=[],s=32;n.forEach(([o,l,c],u)=>{for(let f=0;f<s;f++){let h=f*2*Ay/s,d=_h(h),p=Bl(h),v=Bl(5*h+14*o)*.003+_h(8*h-6*o)*.001;e.push(.009+.16*(o-.09)+d*(l+v),-.007-.06*(o-.09)+p*(l+v),o+.003*Bl(3*h)),t.push(d,p,u<2?-.9:0);let m=c*(.94+v*40);if(i.push(20*m,24*m,14*m,255),u){let g=u*s+f,S=u*s+(f+1)%s;r.push(g-s,S-s,g,S-s,S,g)}}});let a=ii(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r));return new ze(a,gn({vcol:!0,live:1,gain:.39,probe:[.4,.55,.6]}))}function Iy(){let{P:n,N:e}=Lt.poses(),t=Lt.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=D0[0],i[o+1]*=D0[1],i[o+2]*=D0[2];for(let o=0;o<r.length;o+=3){let l=r[o];r[o]=r[o+1],r[o+1]=l}let s=(o,l)=>{o=o.slice();let c=0,u=0,f=0;if(l)for(let h=0;h<o.length;h+=3)Math.abs(o[h+2]-k0+.006)<.006&&(c-=o[h],u+=o[h+1],f++);for(let h=0;h<o.length;h+=3)if(o[h]=-o[h],l&&o[h+2]>k0){let d=o[h]-c/f,p=o[h+1]-u/f,v=Math.min(1,.02/Math.hypot(d,p));o[h+2]=k0,o[h]=c/f+d*v,o[h+1]=u/f+p*v}return o},a=o=>{o=s(o);let l=Lt.ring*3;return o.copyWithin(o.length-l,o.length-2*l,o.length-l),o};No=[s(n.fist,!0),s(e.fist),a(n.fist)],Ey=[s(n.relax,!0),s(e.relax),a(n.relax)],Ry=[s(n.pinch,!0),s(e.pinch),a(n.pinch)],F0=Lt.tips.pinch.i.slice(),F0[0]*=-1,t.attributes.position.array.set(No[0]),t.attributes.normal.array.set(No[1]),Cy=gn({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),xh=gn({vcol:!0,live:1}),La(xh),Kn=L0(new ze(t,xh)),Kn.visible=!1,Ze.add(Kn),U0=mA(),Kn.add(U0);for(let o=0;o<2;o++){let l=L0(Td());L0(l.head),l.visible=!1,Ze.add(l),vh.push(l)}for(let o=0;o<2;o++){let l=Td();l.visible=!1,l.frustumCulled=!1,Ze.add(l),bh.push(l)}}var Sy=-1,D0=[.37,.335,.32],k0=.045,My=Qs(),N0=Qs(),zl=Qs(),Ty=new Mt,Pa=Qs(),yh=Qs(0,1,0),gA=[[.04,-.026,-.047],[.04,-.012,-.05]],xA=[.018,-.033,-.062];function Py(n){let e=he.bare||he.whole;U0.visible=!!he.bare,Kn.visible=he.on||he.k>.02,he.k+=((he.on?1:0)-he.k)*(1-pA(-n*5));for(let r of vh)r.visible=!1;if(!Kn.visible)return;Kn.material=Ne.bare.value?xh:Cy,xh.uniforms.gain.value=he.pinch?.82:1;for(let r of vh)r.material=r.head.material=Kn.material;he.hold?.();let t=he.pinch?Ry:Ey,i=he.open+(e?2:0)+(he.pinch?4:0);if(i!==Sy){Sy=i;let r=e?2:0,s=Kn.geometry.attributes.position,a=Kn.geometry.attributes.normal,o=he.open*he.open*(3-2*he.open);for(let l=0;l<s.array.length;l++)s.array[l]=No[r][l]+(t[r][l]-No[r][l])*o,a.array[l]=No[1][l]+(t[1][l]-No[1][l])*o;s.needsUpdate=a.needsUpdate=!0}zl.copy(he.arm).normalize(),N0.copy(he.up).addScaledVector(zl,-he.up.dot(zl)).normalize(),My.crossVectors(N0,zl),Ty.makeBasis(My,N0,zl),Kn.quaternion.setFromRotationMatrix(Ty),Kn.position.copy(he.at).addScaledVector(zl,he.hold?0:(1-he.k)*.3),Kn.updateMatrixWorld(),vh.forEach((r,s)=>{if(!he.show[s])return;if(r.visible=!0,he.open>.5){if(r.position.copy(Pa.set(...xA)).applyMatrix4(Kn.matrixWorld),he.pinch){r.position.copy(Pa.set(...F0)).applyMatrix4(Kn.matrixWorld),r.quaternion.setFromUnitVectors(yh,he.along),r.position.addScaledVector(he.along,-.004),he.head.copy(r.position).addScaledVector(he.along,.0455);return}r.quaternion.setFromUnitVectors(yh,Pa.set(-.9,0,-.42).normalize().transformDirection(Kn.matrixWorld));return}let a=Pa.set(1,(he.hold?.48:.1)*(s?1:-1),-.12).normalize().transformDirection(Kn.matrixWorld).clone();r.quaternion.setFromUnitVectors(yh,a),r.position.copy(Pa.set(...gA[s])).applyMatrix4(Kn.matrixWorld).addScaledVector(a,-.03+.016+(he.hold&&!s?.009:0)+.034*he.pull[s])})}var ys=n=>vh[n].head.localToWorld(Pa.set(0,.042,0)).clone(),Vl=[1.585,.7735,.545],Ly=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(yh,Pa.set(Bl(r),0,_h(r)))};function Ki(n){for(let e of bh)e.visible=!1;n==="desk"&&Ly(bh[0],...Vl,2.2)}function Dy(n,e){let t=bh[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(yh,Pa.copy(e).normalize())}function Ad(n,e,t,i,r=0){for(let s=0;s<2;s++){let a=bh[s];a.visible=s<n,s<n&&Ly(a,-.022+(n>1?s?.02:-.018:0),.0016,e+(t-e)*i,1.35+(s?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:Zt,min:Yr,max:Zr,exp:Gl,hypot:Oo,PI:Wl,floor:UP}=Math,rt={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){},retryCall(){}},He=n=>{try{navigator.vibrate?.(n)}catch{}},H0=K(0,1,0),G0={sx:.2,sy:-.42,sz:-.3},yi=0;function $n(n,e,t,i=.55,r=H0){pn(()=>({at:n,up:r}),e,t),yi=ce.now+i}var Ci=(n=.12)=>{yi=ce.now+n};async function oi(n){y.hunt&&n==="d42"&&b.at!=="d43"&&(n="d43");let e=mt[b.at].out,t=mt[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(b.at)&&!await oi("d44")||n!=="open"&&!await oi("open"))||t&&!e&&!["door","open"].includes(b.at)&&!await oi("open"))return!1;_.held&&!["desk","dial"].includes(n)&&ta(),y.lifted&&Eh(),b.at!==n&&((mt[n].stand||mt[b.at].stand)&&G("cloth",{g:.25}),Wn(),rt.look(n));let i=await xt(n);return i&&e&&n==="open"&&b.at==="open"&&y.phase==="night"&&rt.returned(),i&&n==="book"&&b.at==="book"&&y.phase==="night"&&rt.page(je.top),i}var vA=n=>!n.at||n.at.includes(b.at)&&b.t>.8;function qr(){_.held||(_.held=!0,_.liftedAt=ce.now,_.hangAsk=0,_.ring=0,G("pick",{at:[1.72,.9,.25],g:.8}),He(12),pn(()=>({at:K(.012,.012,.022).applyQuaternion(ee.receiver.quaternion).add(ee.receiver.position),up:K(1,.3,.55).transformDirection(te.matrixWorld)}),"grip","m"),yi=1/0,rt.lift())}function ta(){_.held&&(_.held=!1,xr(null),G("clack",{at:[1.72,.85,.25],g:.7}),Ci(.4),rt.hang())}function Pd(){return!_.held||ce.now-_.liftedAt<2.4?!1:y.talking&&!(ce.now<_.hangAsk)?(_.hangAsk=ce.now+3.2,si("Tap once more to hang up",3),!1):(kt(),ta(),!0)}var bs=null,Th=n=>xo(n)+.24;function yA(n,e){return bs={i:n,turn:0,full:!1,back:!1,last:0},yi=1/0,pn(()=>({at:y0(n,_.dial),up:K(0,1,.3),...G0}),"point","i"),{move(t,i){let{a:r,r:s}=fh(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));Oy(Rt(bs.turn+a,0,Th(n)))}e=r},up(t){if(t.cancelled)bs.full=!1;else if(!t.moved){bs.auto=!0;return}bs.back=!0,Ci(.2)}}}function Oy(n){let e=bs;e.turn=n,_.dial=n,Zt(n-e.last)>.13&&(e.last=n,G("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>Th(e.i)-.07&&(e.full=!0,G("tap",{at:[1.71,.85,.33],g:.9}),He(10))}function _A(n){let e=bs;if(e&&(e.auto&&(Oy(Yr(Th(e.i),e.turn+n*7)),e.full&&e.turn>=Th(e.i)-.001&&(e.auto=!1,e.back=!0,Ci(.1))),e.back&&(e.turn=Zr(0,e.turn-n*5.6),_.dial=e.turn,Zt(e.turn-e.last)>.24&&(e.last=e.turn,G("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;bs=null,e.full&&rt.digit(t)}}var Xr=u0[0],ws=u0[1],ea=n=>({x:650,y:Xs(n)-12}),Fo=n=>{let e=Ao(n,1,je.y+.015);return e&&{u:(e.x-je.x)/je.w+.5,v:(e.z-je.z)/je.h+.5,p:e}},$i={base:null,page:null,ticks:[],smudge:0,seven:0,thumb:0},zy=()=>pe.stroke||{tilt:0,hold:.3},wh=628,Sh=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sa"+n))||0;function W0(){let n=innerWidth>innerHeight,e=Math.tan(a0()*Wl/360),t=je.w/Xr,i,r,s,a;if(n)i=.54,a=0,r=Yr(Zr(innerWidth*.32,150+Sh("l")),innerWidth-748*i-Sh("r")),s=innerHeight-24-Sh("b"),document.documentElement.style.setProperty("--margin",r+"px");else{let d=62+Sh("t"),p=innerHeight-88-Sh("b");i=Yr(innerWidth/668,(p-d)/850),a=384,r=innerWidth/2,s=p-.35*Zr(0,p-d-860*i)}let o=1.351,l=K(0,-Math.sin(o),-Math.cos(o)),c=K(0,Math.cos(o),-Math.sin(o)),u=t*innerHeight/(2*e*i),f=l.clone().addScaledVector(K(1,0,0),(r/innerWidth*2-1)*e*te.aspect).addScaledVector(c,(1-2*s/innerHeight)*e),h=vs(a/Xr,898/ws).addScaledVector(f,-u);mt.decide={p:h.toArray(),at:h.clone().add(l).toArray(),look:[.05,.06,.05]}}var bA=(n=1.2)=>(W0(),xt("decide",n));function q0(){b.at==="decide"&&(W0(),b.p.set(...mt.decide.p),b.ox=b.oy=0,b.from&&b.from.b.copy(b.p))}function Id(n,e,t=0){let i=Fo(Yi(n,e));if(!i)return"";let r=(c,u)=>Eo(vs(c/Xr,u/ws)),s=(c,u,f)=>Oo(c.x-u.x,c.y-u.y)/f,a=s(r(600,wh),r(700,wh),100),o=s(r(650,wh-50),r(650,wh+50),100),l=i.u*Xr;return Zt(i.v*ws-wh)*o>Yr(24,62*o*.72)+t?"":l>650-Zr(34,23/a)-t/a&&l<Xr+6?"box":l>44&&l<482+t/a?"name":""}var Da={on:""};function O0(n){if(Da.on!==n)if(Da.on=n,Fa(),n){let e=n==="box"?[654,624]:[470,634];Ld(),$e.tu=e[0]/Xr,$e.tv=e[1]/ws,$e.tup=.004}else Ah()}var By=()=>y.deciding&&!y.verdict||y.paradeChoice&&!y.morningAnswer;function wA(n){let e=Id(n.x0,n.y0),t=!!e;return t&&(O0(e),He(8),G("tap",{at:[1.46,.78,.45],g:.22,rate:1.4})),{move(i,r){t&&Id(i,r,9)!==e&&(t=!1,O0(""))},up(i){if(O0(""),!(!t||i?.cancelled||!By())){if(y.paradeChoice)y.morningAnswer=e==="name"?"ask":"tick";else{y.verdict=e==="name"?"missing":"present";let r=ea(5),s=Eo(vs(r.x/Xr,r.y/ws));pe.stroke={tilt:+Rt((i.x-s.x)/60,-.3,.3).toFixed(3),hold:+Rt(ce.now-n.t0,.12,1.1).toFixed(2)}}He(18)}}}}var SA=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function X0(n,e=!1){let t=$i;return t.base=kv([],e),t.total=n.every(i=>i),t.page=SA(t.base),t.ticks=n.slice(),t.smudge=t.seven=t.thumb=0,t.drops=[],Fa(),t.page}function Fa(n=-1,e=1){let t=$i,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),(y.deciding||y.paradeChoice)&&(i.save(),i.fillStyle=Da.on==="name"?"rgba(120,34,12,.42)":"rgba(172,65,20,.15)",i.fillRect(102,599,400,56),Da.on==="name"&&(i.fillStyle="#5d1a0e",i.fillRect(122,650,346,5)),Da.on==="box"&&(i.fillStyle="rgba(120,34,12,.42)",i.fillRect(617,600,66,55)),i.strokeStyle=Da.on==="box"?"#5d1a0e":"#872f1b",i.lineWidth=Da.on==="box"?8:4,i.strokeRect(617,600,66,55),i.restore()),y.secondMark&&Il(i,578,ea(5).y,y.secondMark,"#342b26"),y.phase==="roll"&&y.verdict==="missing"&&ot(i,"MISSING",476,638,25,"form","#84291f"),t.ticks.forEach((s,a)=>{if(s||a===n){let o=ea(a);Il(i,o.x,o.y,a===n?e:1,void 0,1,a===5&&y.phase!=="last"?zy().tilt:0)}}),t.thumb&&Lv(i,462,878,t.thumb),t.smudge&&!t.ticks[5]){let s=ea(5);Il(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&Il(i,s.x,s.y)}t.total&&(ot(i,"8",440,904,54,"lee","#1b2450"),t.seven||ot(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(t.total&&Pv(i,432,886,44,"#3a3836",5),ot(i,"7",486,904,54,"lee","#3a3836"),ot(i,"1",658,904,50,"lee","#3a3836"));for(let[s,a,o]of t.drops||[]){let l=i.createRadialGradient(s,a,1,s,a,o*1.5);l.addColorStop(0,"rgba(46,50,72,.34)"),l.addColorStop(.7,"rgba(70,60,48,.30)"),l.addColorStop(.86,"rgba(60,48,34,.46)"),l.addColorStop(1,"rgba(70,58,40,0)"),i.fillStyle=l,i.beginPath(),i.ellipse(s,a,o*1.5,o*1.35,.3,0,7),i.fill()}let r=je.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var Cd=K(.8,.46,.6).normalize();function Vy(n,e,t=.002,i=!1){let r=vs(n,e,t);return i?To(r.clone().addScaledVector(Cd,.1695),Cd.clone().negate()):To(r,Cd),r}var $e={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function Ld(n=!0){$e.on=n,n?($e.lay=!1,pn(()=>({at:$e.p.clone().addScaledVector(Cd,$e.rub?.07:.06),up:K(-.45,1,.25),...G0}),"pinch","i"),yi=1/0):Ci(0)}function Ah(){$e.on=!1,$e.lay=!0,Ci(0)}var Mh=null;function MA(){let n=y.phase==="night"&&!y.busy&&!y.corrected&&b.at==="book"&&b.t>=1&&je.top===1&&je.sheets[1]?.f<.05&&(y.reveal||y.read?.has("faizal"))&&!vi?.h&&!ai;if(n&&!$e.on){let e=ea(5);$e.offer=$e.rub=!0,$e.tu=e.x/Xr+.02,$e.tv=e.y/ws+.03,$e.tup=.012,Ld()}else!n&&$e.offer&&($e.offer=!1,vi?.h?y.rubbing||($e.on=$e.rub=!1,$e.lay=!0):($e.rub=!1,Ah()))}function TA(n){Mh={i:n,k:0},G("tick",{at:[1.46,.78,.45],g:.8})}function AA(n){ai?.alone&&(b.at==="book"&&je.top===1?Gy(n):Dd()),MA();let e=1-Gl(-n*13);if($e.u+=($e.tu-$e.u)*e,$e.v+=($e.tv-$e.v)*e,$e.up+=($e.tup-$e.up)*e,Mh){let t=Mh;t.k=Yr(1,t.k+n*2.6);let i=ea(t.i),r=Yr(1,t.k*2.6),s=Zr(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),o=i.y-2+20*r-46*s;$e.u=$e.tu=a/Xr,$e.v=$e.tv=o/ws,$e.up=6e-4,$e.tup=6e-4,Fa(t.i,t.k),t.k===1&&($i.ticks[t.i]=1,Fa(),Mh=null,$e.tup=.018)}if($e.on)$e.p=Vy($e.u,$e.v,$e.up,$e.rub);else if($e.lay){let t=je.sheets[je.top];t&&t.canvas===$i.page&&t.f<.05?To(vs(b.at==="decide"?.915:.93,.86,.005),K(-.04,.012,-1)):To(vs(1.1,.86,-.012),K(.06,.01,-1))}else To(null,H0,!1)}var ai=null;function EA(n){let e=n.x0,t=n.y0,i=ce.now,r=0,s=null,a=ea(5),o={u:a.x/Xr,v:a.y/ws};return $e.offer=!1,ai={at:{...o},home:o,begun:!1,sound:0,alone:!1},y.rubbing=$e.rub=!0,Ld(),$e.tup=.001,$e.tu=o.u,$e.tv=o.v,{step(l){!s&&(ai?.begun||ce.now-i>.4)&&Gy(l)},move(l,c){if(s)return s.move(l,c);if(!ai)return;let u=Fo(Yi(l,c)),f=Oo(l-e,c-t);if(e=l,t=c,r+=f,!u)return;let h=Zt(u.u-o.u)>.15||Zt(u.v-o.v)>.075;if(h&&!ai.begun)return ai=null,y.rubbing=$e.rub=!1,Ah(),s=Wy(n),s.move(l,c);ai.at.u=Rt(u.u,o.u-.05,o.u+.05),ai.at.v=Rt(u.v,o.v-.03,o.v+.03),!h&&(ai.begun||r+(y.scrubs||0)>(Zt(l-n.x0)>Zt(c-n.y0)?12:42))&&Hy(Yr(f,40)/700)},up(l){if(s)return s.up(l);ai&&(ai.begun||(y.scrubs=(y.scrubs||0)+r,G("tap",{at:[1.46,.78,.47],g:.3}),rt.dab()),y.rub>.5&&!y.corrected&&!l?.cancelled?ai.alone=!0:Dd())}}}function Dd(){ai=null,y.rubbing=$e.rub=!1,y.corrected||Ah()}function Hy(n){if(y.corrected||y.busy||y.phase!=="night")return;let e=ai;e.begun||(e.begun=!0,rt.pull("rub")),y.rub=Yr(y.rubMax??1,y.rub+n),$i.ticks[5]=0,$i.smudge=Zr(.1,y.rub),Fa(),ce.now>e.sound&&(e.sound=ce.now+.17,G("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),y.rub>=1&&(y.corrected=!0,Dd(),rt.rubbed())}function Gy(n){let e=ai;if(!e)return;if(y.busy||y.phase!=="night"){Dd();return}let t=ce.now*15;$e.tu=e.at.u+.03*Math.sin(t),$e.tv=e.at.v+.012*Math.sin(t+.5),Hy(n*(e.alone?.36:.27))}function Wy(n){let e=je,t=e.sheets.length-1,i=0,r=null,s=!1,a=n.y0,o=Fo(Yi(n.x0,n.y0));return{step(){s||i||!o||e.top<2||y.phase!=="night"||b.at!=="book"||b.t<1||ce.now-n.t0<.3||(s=!0,He(8),kt(),ky(o.v),xt("reading",.45))},move(l,c){if(s){mt.reading.v=Rt(mt.reading.v-(c-a)/innerHeight*.8,.16,.86),a=c,ky(mt.reading.v),b.at==="reading"&&b.t>=1?b.p.set(...mt.reading.p):b.from&&b.from.b.set(...mt.reading.p);return}let u=(n.y0-c)/(innerHeight*.34);if(!i&&Zt(u)>.03){if(i=u>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,G("page",{at:[1.4,.78,.45],g:.55,rate:.95}),pn(()=>({at:vs(.8,Rt(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(Wl*Rt(r.f))),up:K(-.2,1,.2),...G0}),"pinch","i"),yi=1/0}r&&(r.to=i>0?Rt(u):Rt(1+u))},up(l){if(s){xt("book",.45);return}if(r){r.held=!1;let c=i>0?r.to:1-r.to;!l.cancelled&&c>.22?(Mo(i),rt.page(e.top)):r.to=i>0?0:1,Ci(.1)}else if(!l.cancelled&&!l.moved&&!i){let c=Fo(Yi(l.x,l.y));c&&c.v>.55&&e.top<t?(Mo(1),G("page",{at:[1.4,.78,.45],g:.55}),rt.page(e.top)):c&&c.v<.2&&e.top>1&&(Mo(-1),G("page",{at:[1.4,.78,.45],g:.55}),rt.page(e.top))}}}}function ky(n){let e=Math.tan(a0()*Wl/360),t=je.w*(te.aspect>1?1.06:.86),i=Zr(.13,t/(2*e*te.aspect)),r=vs(te.aspect>1?.5:.46,n);mt.reading.v=n,mt.reading.p=[r.x,r.y+i,r.z+.012],mt.reading.at=r.toArray()}var vt=null,B0=new H,Ny=new Ht;function Uo(n){let e=Cn[n];if(vt)return;vt={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},Ze.attach(e),vt.p1=e.position.clone(),vt.q1=e.quaternion.clone(),y.lifted=n,G("page",{g:.35,rate:1.25});let t=zs[n].w,i=zs[n].h,r=Math.tan(te.fov*Wl/360);vt.d=Zr(t/(2*r*te.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),pn(()=>({at:K(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:K(.5,.45,.7).transformDirection(te.matrixWorld)}),"pinch","t"),yi=1/0,rt.find(n)}function Eh(){!vt||!vt.to||(vt.to=0,Ci(.05),G("page",{g:.25,rate:1.1}))}function RA(n){if(!vt)return;vt.k+=(vt.to-vt.k)*(1-Gl(-n*8));let e=ft(vt.k),t=vt.m;B0.set(0,.012+.002*Math.sin(ce.now*1.3),-vt.d).applyMatrix4(te.matrixWorld),Ny.copy(te.quaternion),vt.to||(vt.parent.updateWorldMatrix(!0,!1),vt.p1.copy(vt.p0).applyMatrix4(vt.parent.matrixWorld),vt.parent.getWorldQuaternion(vt.q1),vt.q1.multiply(vt.q0)),t.position.lerpVectors(vt.p1,B0,e),t.quaternion.slerpQuaternions(vt.q1,Ny,e),!vt.to&&vt.k<.02&&(vt.parent.add(t),t.position.copy(vt.p0),t.quaternion.copy(vt.q0),t.material.uniforms.probe.value.copy(vt.pr),vt=null,y.lifted=null)}var CA=(n,e)=>{let t=Ao(Yi(n,e),2,.006);return t?K(Rt(t.x,-.4,.42),Rt(t.y,.5,1.95),.004):K(0,1.3,.004)};function IA(n){let e=CA(n.x0,n.y0),t=ce.now,i=!1,r=!1;return pn(()=>({at:e,up:H0,sx:.22,sy:-.34}),"fist","k"),yi=1/0,{step(){if(!i&&!r&&ce.now-t>.34){i=!0,y.pressing=!0,mt.press.p[0]=Rt(e.x+.14,-.26,.3),mt.press.at[0]=Rt(e.x-.12,-.45,.3);let s=K(Rt(e.x,-.36,.3),Rt(e.y,1.12,1.42),.032);pn(()=>({at:s,up:K(0,.25,1),arm:K(.42,-.75,.55)}),"palm","p"),G("cloth",{g:.3}),xt("press",.7),rt.press(!0)}},move(s,a,o,l){if(i)s0(o*.5,l*.5);else if(Oo(s-n.x0,a-n.y0)>22&&ce.now-t<.3)return r=!0,Wn(),"look"},up(s){r=!0,i?(y.pressing=!1,rt.press(!1),Ci(.05),b.at==="press"&&(y.choiceReady&&!y.opened&&!y.corrected?xt("choice",1.35):xt("door",.6))):b.at==="door"&&!s.cancelled&&(Lt.tap=1,G("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),_.rattle=Zr(_.rattle,.12),He(14),Ci(.5),rt.knock(ce.now))}}}var PA=()=>K(-.385+_.bolt*.083,1.15,.058),Hl={at:[-.38,1.15,.05]};function LA(n){let e=Ao(Yi(n.x0,n.y0),2,.05)?.x??0,t=_.bolt,i=_.bolt,r=_.bolt,s=0,a=_.bolt,o=ce.now;y.bolting=!0,pn(()=>({at:PA(),up:K(.1,1,.25)}),"pinch","i"),yi=1/0,G("bolt_move",{...Hl,g:.35,rate:1.2});let l=u=>{let f=_.bolt;_.bolt=u,Zt(u-r)>.16&&(r=u,G("bolt_move",{...Hl,g:.7,rate:.92+Math.random()*.16}),He(8)),(u===0&&f>0||u===1&&f<1)&&(G("bolt_clack",{...Hl,g:1}),He(22))},c=!1;return{step(u){if(c||!y.siege||!_.bolt||i>.97||ce.now-o<.15)return;let f=Zr(0,_.bolt-.42*u);t-=_.bolt-f,l(f),a=f},move(u){Zt(u-n.x0)>6&&(c=!0);let f=Ao(Yi(u,n.y0),2,.05);if(!f||!c)return;let h=t+(f.x-e)/.083*.82;!y.allowBolt&&h>.3&&(h=.3+(h-.3)*.16),h=Rt(h,0,y.allowBolt?1:Zr(.46,i)),s*(h-a)>0?a=h:Zt(h-a)>.07&&(s=Math.sign(h-a),a=h),l(h)},up(u){if(y.bolting=!1,Ci(.15),!c&&!u?.cancelled&&y.checkDoor&&!y.doorKnows&&!y.reveal&&ce.now-o<.34){G("knock_me",{...Hl,g:1}),He(14),_.rattle=.12,rt.knock(ce.now);return}!y.allowBolt&&c&&_.bolt>i&&!u?.cancelled&&(G("rattle",{...Hl,g:.6}),rt.locked("bolt"));let f=_.bolt,h=!y.allowBolt||u?.cancelled?f>.95&&y.allowBolt?1:0:f>.97?1:f<.1||s<=0?0:f>.4?1:0;h!==f&&(G("bolt_clack",{...Hl,g:.9}),He(18)),_.bolt=h,h||(_.creep=0),h===1&&i<.97&&rt.unbolt()}}}function DA(n){let e=0,t=!1,i=()=>{t||(t=!0,Ci(.25),He(10),rt.push())},r=()=>{Ad(1,.3,.16,e)};return r(),pn(()=>({at:K(-.022,.012,.335-.14*e),up:K(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),yi=1/0,G("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(s,a){t||(e=Rt((n.y0-a)/(innerHeight*.16)),e>=1&&i())},up(s){!t&&!s?.cancelled&&i()}}}function kA(){let n=ce.now,e=_.bolt>.9&&y.allowBolt,t=!1,i=0;pn(()=>({at:K(-.33,.995-.03*_.handle,.05),up:K(0,.5,1)}),"grip","m"),yi=1/0;let r=()=>{t||(t=!0,rt.open())};return{step(){t||(_.handle=Yr(1,_.handle+.2),e?ce.now-n>.3&&r():ce.now>i&&(i=ce.now+1.1,_.rattle=.7,G("rattle",{at:[-.35,1,.04],g:.7}),He([10,40,10]),rt.locked()))},move(){},up(s){Ci(.3),e&&!s.cancelled&&r()}}}var _s=null,V0=.98;function Na(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=V0+(t-V0)*n.scale.x,n.scale.y=1+.1*Math.sin(e*Wl),n===ee.ravicover&&NA(n.visible,e)}function NA(n,e){let t=ee.kitbag;t.position.y=_.bagY-(n?.1*(1-ft(Rt(e*1.3))):0),n&&(t.visible=e>.08)}function UA(n){_s=null;let e=ee.ravishape.visible?ee.ravishape:ee.ravicover,t=0,i=!1;pn(()=>({at:K(2.38-1.2*t,.9-.12*t,2.42),up:K(0,1,0)}),"grip","m"),yi=1/0;let r=0,s=Yr(170,innerHeight*.24);function a(){i=!0,Ci(.1),Na(e,0),rt.pull(e===ee.ravishape?"shape":"cover")}return{move(o,l){i||(t=Rt(Oo(o-n.x0,l-n.y0)/s),Zt(t-r)>.3&&(r=t,G("blanket",{at:[1.7,.8,2.5],g:.6})),Na(e,ft(t)*.9),t>=1&&a())},up(o){if(!i){if(!o?.cancelled&&t>=.6)return a();o?.cancelled||(rt.tug?.(),t<.3&&(t=.45,G("blanket",{at:[1.7,.8,2.5],g:.55}),Na(e,ft(t)*.9),He(9))),Ci(.1),_s={o:e,k:ft(t)*.9}}}}}var Mn=(...n)=>e=>kn(e,n),z0=new Ht,Ed=new H,Rd=new H,ka=(n,e=.012)=>t=>{let i=Cn[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(z0).invert(),Ed.copy(t.origin).sub(B0.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(z0),Rd.copy(t.direction).applyQuaternion(z0);let r=-Ed.z/Rd.z;if(!(r>0))return null;let s=Ed.x+Rd.x*r,a=Ed.y+Rd.y*r;return Zt(s)>=zs[n].w/2+e||Zt(a)>=zs[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},ql=[["L",2.55,0,"kumar"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),FA=()=>y.phase==="night",Ct=()=>FA()&&!y.busy,qy=()=>Ct()&&_.door<.15,Uy=()=>qy()||y.morning===1&&_.door<.15,Xy=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function OA(n,e,t){let i=n>=4,r="padlock"+n;if(mt[r]||(mt[r]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await oi(r)||!Ct())return;$n(K(e,.99,t),"pinch","i",.54),G("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),He(14),rt.find("padlock"+n);let s=y.triedLocks||=new Set;if(s.add(n),s.size!==2||y.lockEcho||(y.lockEcho=!0,await k(1.3),!Ct()||b.at!==r||y.ringing||y.siege))return;let[a,o]=Xy[[...s][0]];G("rattle",{at:[a,1,o],g:1.4,ref:3,rate:.87}),Ot("(The first padlock rattles again.)","",2.5,2)}async function zA(){if(!(!await oi("drawer")||!Ct())&&($n(K(1.72,.655,.69),"grip","m",.6),G("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),He([15,65,18]),rt.find("drawer"),b.shake=.12,Ot("(The drawer sticks.)","",1.6,2),await k(.82),!(!Ct()||b.at!=="drawer"||y.ringing||y.siege)&&!y.drawerEcho)){y.drawerEcho=!0;for(let n=0;n<2;n++)G("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await k(.4);Ot("(Two knocks from inside the drawer.)","",2.8,2)}}function BA(n){if(y.watch!=="drop")return null;let e=!1;return{move(){},step(){if(y.watch!=="drop"||n.moved||y.reported)return;let t=ce.now-n.t0;t>.32&&!e&&(e=!0,He(9),si("Keep holding to report Ravi missing",1/0)),t>=.85&&(y.reported=!0,He(24))},up(){y.watch!=="drop"||y.reported||(n.cancelled||n.moved||ce.now-n.t0>.32?rt.retryCall():ta())}}}var VA=()=>[.125,.055,-.05].map(n=>he.at.clone().addScaledVector(he.arm,-n)),HA=(n,e)=>{let t=VA();return uh(n,e,t)<Rt(hh(t[1],.062),38,88)};function GA(){yi=1/0,pn(()=>({at:he.at.clone().addScaledVector(he.arm,-.1).addScaledVector(he.up,.01),up:K(.6,.6,.6),sx:.12,sy:-.3,sz:.06}),"grip","i")}var Ua=[{id:"drawer",when:Ct,hit:Mn(1.72,.65,.675,.43,.13,.055),tap:zA},...Xy.map(([n,e],t)=>({id:"padlock"+t,when:Ct,hit:Mn(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>OA(t,n,e)})),{id:"checkHand",exact:!0,when:()=>y.checkHand,hit:(n,e,t)=>pe.assist||HA(e,t)?.001:null,grab:()=>(y.openingHand=!0,GA(),He(9),{move(){},up(n){pe.assist&&!n.cancelled||(y.openingHand=!1,Ci(.2))}})},{id:"offHand",when:()=>y.checkHand,hit:()=>.002,tap(){}},{id:"answerLee",when:()=>y.answerNow,hit:()=>0,tap:()=>{y.triedAnswer=!0,y.answerNow=!1,He(12)}},{id:"watchPhone",when:()=>y.watch==="lift"||y.watch==="drop",hit:Mn(1.72,.87,.26,.36,.28,.34),grab:BA,tap:()=>{y.watch==="lift"&&qr()}},{id:"tapping",when:()=>y.tapping&&_.held,hit:()=>.001,grab:n=>{let e=!1;return{move(){},step(){!e&&y.tapping&&y.taps.length<3&&_.held&&ce.now-n.t0>=.8&&(e=!0,He(18),ta())},up(t){e||t.cancelled||t.moved||!y.tapping||!_.held||y.taps.length>=3||(Lt.tap=.8,G("tap",{via:"phone",g:1.6,rate:.8}),He(12),rt.tapped(ce.now),si(["","Two more taps","One more tap","Listen"][y.taps.length],1/0))}}}},{id:"match",when:()=>Ct()&&y.phase==="night"&&y.match==="desk"&&(y.tested||["desk","book","dial"].includes(b.at)),hit:n=>kn(n,[Vl[0],Vl[1],Vl[2]+.01,.085,.04,.075])&&.01,tap:async()=>{!["desk","book","dial"].includes(b.at)&&!await oi("desk")||y.opened||y.reveal||y.match!=="desk"||($n(K(...Vl),"pinch","i",.5,K(.3,1,.2)),rt.take())}},{id:"push",when:()=>Ct()&&y.match==="pocket",at:["gap"],hit:()=>.001,grab:DA},{id:"title",when:()=>y.phase==="title",hit:()=>0,tap:()=>rt.title()},{id:"putback",when:()=>vt&&vt.to,hit:()=>0,tap:Eh},{id:"decision",exact:!0,when:By,at:["decide"],hit:(n,e,t)=>Id(e,t)?.001:null,grab:wA},{id:"tick",when:()=>y.phase==="roll"||y.phase==="last"&&b.at==="book",at:["book"],hit:n=>{let e=Fo(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*ws+12-Xs(0))/62);return t<0||t>7||e.v<.26?null:(Ua.row=t,.01)},tap:()=>rt.tick(Ua.row)},{id:"rub",when:()=>y.phase==="night"&&Ct()&&!y.corrected&&je.sheets[je.top]?.canvas===$i.page&&je.sheets[je.top].f<.05,at:["book"],hit:n=>{let e=Fo(n),t=ea(5);return e&&Zt(e.u-t.x/Xr)<.12&&Zt(e.v-t.y/ws)<.052?.01:null},grab:EA},{id:"page",when:()=>Ct()&&y.phase!=="last",at:["book"],hit:Mn(1.4,.78,.475,.26,.04,.36),grab:Wy},{id:"book",when:()=>Ct()&&b.at!=="book",hit:n=>b.at==="choice"?kn(n,[1.39,.78,.48,.62,.36,.52]):kn(n,[1.4,.78,.475,.26,.05,.36]),go:"book"},{id:"dial",when:()=>(Ct()||y.watch==="dial")&&!bs&&!(y.ringing&&!_.held),at:["dial"],hit:n=>{let{r:e}=fh(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=fh(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Zt(e.a-xo(r));s=Yr(s,Zt(s-2*Wl)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(_.held||qr(),yA(t,e.a))}},{id:"phone",when:Ct,hit:Mn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(_.held){Pd();return}if(He(8),b.at==="dial"||y.ringing&&b.at==="desk")qr();else{let n=y.ringing;await oi(n?"desk":"dial")&&(n||y.ringing)&&qr()}}},{id:"torch",when:()=>Ct()&&!_.torch,hit:Mn(1.94,.77,.48,.17,.12,.22),tap:async()=>{b.at!=="desk"&&b.at!=="dial"&&!await oi("desk")||(_.torch=!0,_.torchOn=!0,G("torch",{g:.7}),G("cloth",{g:.3}),He(12),rt.find("torch"))}},{id:"leaf",when:()=>Ct()&&_.doorTo>.5&&_.door>.7,at:["open","door"],hit:Mn(.43,1.03,.45,.12,2.02,.92),tap:()=>{$n(K(.4,1,.8),"palm","p",.5),rt.shut()}},{id:"follow",at:["hall"],when:()=>Ct()&&y.hunt?.state==="lure",hit:n=>kn(n,[y.hunt.x,1,-1.15,1.4,2.4,1.55]),go:"d43"},{id:"out",when:()=>Ct()&&_.door>.7,at:["open","door"],hit:Mn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>Ct()&&_.door>.7&&mt[b.at].out,hit:Mn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:Ct,at:["d"+n],hit:ka("p_str"+n,.02),tap:()=>{let e=Cn["p_str"+n].position;$n(K(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),G("tap",{at:[e.x,e.y,e.z],g:.4}),rt.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>Ct()&&mt[b.at].out,hit:Mn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(b.at!=="d"+n){oi("d"+n);return}let e=mt[b.at].at[0]+.5;$n(K(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)G("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});rt.other(n)}})),{id:"bolt",when:Uy,at:["door"],hit:n=>{let e=kn(n,[-.385+_.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:LA},{id:"handle",when:Uy,at:["door"],hit:n=>{let e=kn(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:kA},{id:"switch",when:Ct,at:["door","lockRavi","orders"],hit:Mn(-.66,1.32,.02,.13,.17,.06),tap:()=>{$n(K(-.65,1.32,.035),"point","i",.5),G("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),rt.switch()}},{id:"gap",when:qy,at:["door"],hit:Mn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:Ct,at:["door"],hit:n=>_.door<.1?kn(n,[0,1.15,0,.92,1.8,.03]):null,grab:IA},{id:"knockout",when:()=>y.shutOut,hit:n=>kn(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=K(Rt(Yi(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);$n(e,"fist","k",.5),G("knock_me",{at:[e.x,1.3,-.1],g:1}),_.rattle=.12,He(14),rt.knock(ce.now)}},{id:"door",when:()=>Ct()&&b.at!=="door"&&!mt[b.at].out&&_.door<.7,hit:Mn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>Ct()&&!["door","open"].includes(b.at)&&!mt[b.at].out&&_.door>.7,hit:Mn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>Ct()&&!_.held,at:["desk","dial"],hit:ka("p_card",.012),tap:()=>Uo("p_card")},{id:"lever",when:Ct,at:["desk","dial"],hit:Mn(1.575,1.66,.02,.12,.26,.08),tap:()=>{G("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),He(8),rt.lever()}},{id:"orders",when:Ct,hit:Mn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_photo"].map(n=>({id:n,when:()=>Ct()&&Zt(_.lockRavi)>1,at:["lockRavi"],hit:ka(n,.026),tap:()=>Uo(n)})),{id:"p_birthday",when:()=>Ct()&&Zt(_.lockRavi)>1,at:["lockRavi"],hit:ka("p_birthday",.03),tap:()=>Uo("p_birthday")},{id:"p_cig",when:()=>Ct()&&Zt(_.lockLee)>1,at:["lockLee"],hit:ka("p_cig",.03),tap:()=>Uo("p_cig")},{id:"boots",when:()=>Ct()&&Zt(_.lockLee)>1,at:["lockLee","low"],hit:Mn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{b.at!=="low"&&!await oi("low")||($n(K(-1.52,.2,.46),"point","i",.9),G("drip",{at:[-1.5,.2,.4],g:.8}),rt.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:Ct,hit:Mn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(b.at!==n){let t=!["lockRavi","lockLee","low"].includes(b.at);if(!await oi(n))return;if(Zt(_[n+"To"])>1||t&&y.found.size<1){n==="lockRavi"&&Zt(_.lockRaviTo)>1&&At(-.76,1.27,.5,.9);return}}Zt(_[n+"To"])<1?WA(n,e):n==="lockRavi"&&(G("page",{g:.25}),At(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>Ct()&&!y.bare,at:["bed"],hit:Mn(1.95,.68,2.55,1.95,.6,1),grab:UA},{id:"bedRavi",when:Ct,hit:Mn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...ql.map(n=>({id:"sleep",when:Ct,hit:Mn(...n.box),tap:async()=>{Oo(te.position.x-n.at[0],te.position.z-n.at[2])>2.9?await oi(n.at[2]>4?"aisle":"bed")&&At(...n.at):rt.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:Ct,hit:Mn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],Oa=n=>Ua.unshift(...n),Y0=n=>{let e=new Set(n);for(let t=Ua.length;t--;)e.has(Ua[t].id)||Ua.splice(t,1)};function WA(n,e){let t=Zt(_[n+"To"])<1;_[n+"To"]=t?2.6*(_.lockSign||1):0,$n(K(e+.22,1.15,.56),"pinch","i",.5),G(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),rt.noise?.([e,1.2,.5]),He(12),t&&(rt.find(n),n==="lockRavi"&&At(-.76,1.27,.5,.9))}var qA=["door","lockRavi","third","him","aisle","window","desk"];function XA(n,e){let t=Ao(Yi(n,e),1,0);if(t&&mt[b.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Zt(t.x)>2.9)return null;let i=null,r=9;for(let s of qA){let a=Oo(mt[s].p[0]-t.x,mt[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var YA=new Set(["follow","in","count42","count43","count44","d42","d43","knockout","putback"]);function Yy(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=Yi(n+r,e+s);for(let l of Ua){if(l.exact&&(r||s)||y.phase==="night"&&mt[b.at].out&&!YA.has(l.id)||l.when&&!l.when()||l.at&&!vA(l))continue;let c=l.hit(o,n+r,e+s);c==null||c!==c||c+a<i&&(i=c+a,t=l)}if(t&&!r&&!s)break}return t}function Fy(n){_.held&&!Pd()||oi(n)}var vi=null;function Z0(n,e,t,i){if(rt.any(),vi){if(!i)return;za(vi.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:ce.now,moved:!1,h:null,target:null,trip:b.trip};if(vi=r,_.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(b.at)){r.target={tap(){_.torchOn=!_.torchOn,G("torch",{g:.6,rate:_.torchOn?1:.92}),He(8)}};return}r.target=Yy(e,t),Ma("tap",{scene:y.phase,at:[+(e/innerWidth).toFixed(2),+(t/innerHeight).toFixed(2)],hit:r.target?.id||null,meant:my()}),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function J0(n,e,t){let i=vi;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,Oo(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&y.phase!=="title"&&(b.grab=!0,s0(r,s))}function K0(n){let e=vi;if(!e||e.id!==n)return;if(vi=null,b.grab=!1,!e.moved&&!e.h&&!y.opened&&["d42","d43"].includes(b.at)&&(y.hunt?.calls||y.hunt?.state==="retreat"||ce.now<y.backBy)&&!e.target?.id?.startsWith("count")){oi("open");return}if(e.h){e.h.up(e);return}if(e.trip!==b.trip)return;if(e.moved){let i=mt[b.at].up;i&&b.t>=1&&Ct()&&Zt(e.x-e.x0)>innerWidth*.3&&Zt(e.x-e.x0)>Zt(e.y-e.y0)*1.3&&Fy(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==b.at&&oi(t.go);else if(Ct()){let i=XA(e.x,e.y),r=mt[b.at].up;r?Fy(r):_.held?Pd():i&&i!==b.at&&oi(i)}}}var za=n=>{if(vi&&(n==null||n===vi.id)){let e=vi;vi=null,b.grab=!1,e.cancelled=!0,e.h?.up(e)}};function $0(n){vi?.h&&vi.trip!==b.trip&&za(),vi?.h?.step?.(n),_A(n),AA(n),RA(n),_.handle>.01&&(_.handle*=Gl(-n*5)),_s&&(_s.k*=Gl(-n*7),Na(_s.o,_s.k),_s.k<.01&&(Na(_s.o,0),_s=null)),_.boltTurn=(_.boltTurn||0)+((y.bolting?.5:0)-(_.boltTurn||0))*(1-Gl(-n*12)),Sn.muffle+=((y.pressing?1:b.at==="gap"?.7:b.at==="door"?.25:0)-Sn.muffle)*(1-Gl(-n*6)),Sn.inside=ft(Zt(_.door)/1.2),ce.now>yi&&(Wn(),yi=1/0)}function kd(){vi=null,Da.on="",bs=null,Mh=null,_s=null,yi=0,Ki(""),$e.on=$e.lay=$e.rub=$e.offer=!1,ai=null,_.dial=0,vt&&(vt.m.material.uniforms.probe.value.copy(vt.pr),vt.parent.add(vt.m),vt.m.position.copy(vt.p0),vt.m.quaternion.copy(vt.q0),vt=null),y.lifted=null,Wn(),_.held=!1}var Tn=(...n)=>new H(...n),Nd={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},Ud={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function tg([n,e,t,i]){let r=Tn(...t).normalize(),s=Tn(...i).cross(r).normalize(),a=r.clone().cross(s);return{origin:Tn(...n),pivot:Tn(...e),axes:new ut().set(r.x,s.x,a.x,r.y,s.y,a.y,r.z,s.z,a.z)}}var Ii=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function ZA(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),r=new Map,s=l=>{for(;i[l]!==l;)l=i[l]=i[i[l]];return l};for(let l=0;l<e.count;l++){let c=Math.round(e.getX(l)*1e4)+","+Math.round(e.getY(l)*1e4)+","+Math.round(e.getZ(l)*1e4);r.has(c)||r.set(c,l),i[l]=r.get(c)}for(let l=0;l<t.length;l+=3){let c=s(t[l]);i[s(t[l+1])]=c,i[s(t[l+2])]=c}let a=new Map;for(let l=0;l<e.count;l++){let c=s(l);a.has(c)||a.set(c,{count:0,at:Tn()});let u=a.get(c);u.count++,u.at.add(Tn().fromBufferAttribute(e,l))}for(let l of a.values())l.at.divideScalar(l.count);let o=[...a.values()].sort((l,c)=>c.count-l.count);return{at:l=>a.get(s(l)),cloth:o[0],head:o[1]}}var Zy={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},Q0=Tn(0,1,0);function JA(n,e){let[t,i,r]=Zy[e],s=Tn(...t),a=i*Math.PI/180,o=p=>p.clone().sub(s).applyAxisAngle(Q0,-a);if(e==="slump")return o;let l=[],c=[],u=[],f=[];for(let p of[-1,1]){let v=l.length/3;for(let m=0;m<=6;m++)for(let g=0;g<=6;g++){let S=m/6,C=g/6,A=p*(.01+.049*S+C*(.052-.018*S)),I=.032*S-.062*C*(1-S)-.018*C*S,R=r-.076*S*S+.011*Math.sin(C*Math.PI)-.014*C*S+.002,x=Tn(A,I,R).applyAxisAngle(Q0,a).add(s);if(l.push(...x.toArray()),c.push(C,S),f.push(A,I,R,4),m&&g){let E=v+m*7+g;u.push(E-8,E-7,E,E-8,E,E-1)}}}let h=new Di;h.setAttribute("position",new Vt(new Float32Array(l),3)),h.setAttribute("uv",new Vt(new Float32Array(c),2)),h.setAttribute("prop",new Vt(new Float32Array(l.length/3*4),4)),h.setAttribute("anatomy",new Vt(new Float32Array(f),4)),h.setIndex(u),h.computeVertexNormals();let d=new ze(h,n.material);return d.name="folded collar",d.layers.mask=n.layers.mask,n.add(d),o}var KA=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:Tn(...n),x:Tn(...e),y:Tn(...t),z:Tn(...e).cross(Tn(...t)).normalize()}));function $A(n,e,t){let{c:i,x:r,y:s,z:a}=KA[e],o=n.clone().sub(i),l=o.dot(s),c=Ii(-.006,.075,o.dot(r)),u=t*c*(e?1:.16+.84*Ii(.012,.043,l));n.addScaledVector(a,-.034*u).addScaledVector(r,-.021*u).addScaledVector(s,-.26*l*c);let f=(1-Ii(-.061,-.034,l))*(1-Ii(-.01,.013,o.dot(r)));n.addScaledVector(s,.023*f*t).addScaledVector(r,.012*f*t)}var eg=new WeakMap;function ng(n,e,t,i){let{geometry:r,material:s}=n,a=r.attributes.position;if(eg.has(r))throw Error("Use makeRecruit for a second character");eg.set(r,{pose:e,positions:a.array.slice()});let{origin:o,axes:l}=tg(Ud[e]),c=l.clone().transpose(),u=JA(n,e),f=ZA(r),h=new Float32Array(a.count*4),d=Tn(),p=Tn(),v=Tn();for(let m=0;m<a.count;m++){d.fromBufferAttribute(a,m),p.copy(d).sub(o).applyMatrix3(c);let{x:g,y:S,z:C}=p,A=Math.abs(g),I=f.at(m),R=0;if(I===f.head){R=1;let x=Ii(.04,.096,-S),E=Ii(-.068,.008,C),z=1-Ii(.009,.023,A),U=x*(1-Ii(.012,.048,A)),B=(t.jaw-1)*x+(t.cheek-1)*(1-Ii(.015,.062,Math.abs(S+.033)));v.set(g*B,-t.chin*U,t.chin*U+(t.nose-1)*Math.max(0,C-.018)*z*(1-Ii(.03,.05,Math.abs(S+.032)))+t.brow*(1-Ii(.006,.021,Math.abs(S-.02)))),d.addScaledVector(v.applyMatrix3(l),E*Ii(-.142,-.112,S))}else if(I===f.cloth){R=2,p.copy(u(d));let x=(1-Ii(.12,.22,Math.abs(p.y+.09)))*(1-Ii(.16,.25,Math.abs(p.x)))*(1-Ii(.13,.21,p.z)),E=.0028*Math.sin(162*p.y+19*p.x+1.5*Math.sin(44*p.x));v.set(p.x*(t.build-1),0,E),d.addScaledVector(v.applyAxisAngle(Q0,Zy[e][1]*Math.PI/180),x)}else e==="sit"&&I.count>550&&I.at.z>.32?(R=5,$A(d,I.at.y<.3?1:0,t.fingerCurl)):I.count>500&&I.count<1300&&e!=="slump"?R=5:I.count<100&&Math.abs(S)<.042&&A<.068&&C>-.02&&(R=3,v.copy(I.at).sub(o).applyMatrix3(c).y>.014&&d.addScaledVector(v.set(0,0,-.022).applyMatrix3(l),1));a.setXYZ(m,d.x,d.y,d.z),h.set([p.x,p.y,p.z,R],4*m)}a.needsUpdate=!0,r.computeBoundingSphere(),r.setAttribute("anatomy",new Vt(h,4)),s.defines.RECRUIT=1,Object.assign(s.uniforms,{portrait:{value:i},eyeMap:{value:Tn(...t.eyes)},mouthMap:{value:Tn(...t.mouth)},complexion:{value:Tn(...t.skin)},crop:{value:Tn(...t.hair)},hairline:{value:t.hairline},fabric:{value:Tn(...t.shirt)}}),s.needsUpdate=!0}function Jy(n,e={},t=n.material.uniforms.portrait?.value){let i=eg.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let r=n.geometry.clone();r.attributes.position.array.set(i.positions),r.setDrawRange(0,r.index.count);let s=n.material,a=new s.constructor({glslVersion:s.glslVersion,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,defines:{...s.defines},side:s.side,uniforms:{...s.uniforms}});for(let l of["gaze","gesture","focus","expression","offer"])a.uniforms[l]&&(a.uniforms[l]={value:new Float32Array(a.uniforms[l].value.length)});a.uniforms.probe={value:s.uniforms.probe.value.clone()},a.uniforms.gain={value:s.uniforms.gain.value};let o=new ze(r,a);return o.layers.mask=n.layers.mask,o.position.copy(n.position),o.quaternion.copy(n.quaternion),ng(o,i.pose,{...Nd,...e},t),o}var na=(n=0,e=0,t=0)=>new H(n,e,t),Fd=()=>new Ht;function Ky(n){let e=n.map(L=>L[0]),t=Object.fromEntries(e.map((L,O)=>[L,O])),i=n.map(L=>L[1]),r=n.map(L=>na(L[2],L[3],L[4])),s=e.map(Fd),a=r.map(L=>L.clone()),o=new Float32Array(e.length*16),l=na(),c=na(),u=na(),f=na(),h=Fd(),d=Fd(),p=new Mt,v=new rs,m=(L,O)=>r[t[L]].distanceTo(r[t[O]]),g={},S={L:!1,R:!1};for(let L of"LR"){let O=r[t["hand"+L]],q=r[t["idxa"+L]],$=r[t["fina"+L]],X=q.clone().add($).multiplyScalar(.5).sub(O).normalize(),re=q.clone().sub($);re.addScaledVector(X,-re.dot(X)).normalize();let W=na().crossVectors(X,re),oe=r[t["thub"+L]].clone().sub(O);W.dot(oe)<0&&W.negate();let ye=na().crossVectors(X,W).normalize();g[L]={curl:ye,inv:new Mt().makeBasis(ye,X,W).transpose()}}let C=L=>{let O=t[L],q=i[O];return q<0?a[O]:a[O].copy(r[O]).sub(r[q]).applyQuaternion(s[q]).add(a[q])},A=(L,O)=>(s[t[L]].copy(O),C(L)),I=L=>A(L,s[i[t[L]]]),R=(L,O,q,$)=>{u.copy(q).applyQuaternion(O),d.setFromUnitVectors(u,$),L.multiplyQuaternions(d,O)};function x(L,O,q,$,X,re){l.copy($).sub(L);let W=l.length(),oe=(O+q)*.998;W>oe&&(W=oe),W<.05&&(W=.05),l.normalize();let ye=(O*O-q*q+W*W)/(2*W),Re=Math.sqrt(Math.max(0,O*O-ye*ye));return c.copy(X).addScaledVector(l,-X.dot(l)).normalize(),re.copy(L).addScaledVector(l,ye).addScaledVector(c,Re),f.copy(L).addScaledVector(l,W)}let E={};for(let L of"LR")for(let[O,q]of[["thigh","shin"],["shin","foot"],["arm","fore"],["fore","hand"]])E[O+L]=r[t[q+L]].clone().sub(r[t[O+L]]).normalize();let z=na(),U=na(),B=[m("thighL","shinL"),m("shinL","footL")],j=[m("armL","foreL"),m("foreL","handL")];return{I:t,W:s,P:a,rest:r,out:o,away:S,place:C,set:A,follow:I,legs:B,arms:j,turn:(L=0,O=0,q=0,$="YXZ")=>Fd().setFromEuler(v.set(L,O,q,$)),leg(L,O,q,$){let X=C("thigh"+L);U.copy(x(X,B[0],B[1],O,$,z)),h.copy(s[t.hips]).slerp(q,.5),R(s[t["thigh"+L]],h,E["thigh"+L],l.copy(z).sub(X).normalize()),C("shin"+L),R(s[t["shin"+L]],h,E["shin"+L],l.copy(U).sub(a[t["shin"+L]]).normalize()),A("foot"+L,q),I("toe"+L)},arm(L,O,q){let $=C("arm"+L);U.copy(x($,j[0],j[1],O,q,z)),h.copy(s[t["clav"+L]]),R(s[t["arm"+L]],h,E["arm"+L],l.copy(z).sub($).normalize()),C("fore"+L),R(s[t["fore"+L]],s[t["arm"+L]],E["fore"+L],l.copy(U).sub(a[t["fore"+L]]).normalize()),s[t["twist"+L]].copy(s[t["fore"+L]]),C("twist"+L),s[t["hand"+L]].copy(s[t["fore"+L]]),C("hand"+L)},palm(L,O,q){let $=l.copy(O).normalize(),X=c.copy(q).addScaledVector($,-q.dot($)).normalize();p.makeBasis(u.crossVectors($,X),$,X).multiply(g[L].inv),s[t["hand"+L]].setFromRotationMatrix(p);let re=s[t["fore"+L]],W=u.copy(E["fore"+L]).applyQuaternion(re);h.copy(s[t["hand"+L]]).multiply(d.copy(re).invert());let oe=h.x*W.x+h.y*W.y+h.z*W.z;d.set(W.x*oe,W.y*oe,W.z*oe,h.w).normalize(),s[t["twist"+L]].copy(h.identity().slerp(d,.55)).multiply(re),C("hand"+L)},fingers(L,O,q,$=O,X=.2){let re=g[L].curl,W=(oe,ye,Re)=>{h.setFromAxisAngle(re,Re),s[t[oe+L]].multiplyQuaternions(s[t[ye+L]],h),C(oe+L)};W("idxa","hand",$),W("idxb","idxa",$===O?q:$*.7),W("fina","hand",O),W("finb","fina",q),W("thua","hand",X*.5),W("thub","thua",X)},commit(){for(let L=0;L<e.length;L++){let O=r[L];p.makeRotationFromQuaternion(s[L]);let q=p.elements;l.copy(O).applyQuaternion(s[L]),q[12]=a[L].x-l.x,q[13]=a[L].y-l.y,q[14]=a[L].z-l.z,o.set(q,L*16)}for(let L of"LR")if(S[L]){for(let O of e)if(O.endsWith(L)&&!/^(clav|arm|eye|thigh|shin|foot|toe)/.test(O)){let q=t[O],$=O==="fore"+L||O==="twist"+L,X=r[t["fore"+L]],re=r[t["hand"+L]],W=l.copy(re).sub(X).normalize(),oe=$?.25:0,ye=p.fromArray(o,($?q:t["hand"+L])*16).elements,Re=ye.slice(),lt=$?X:re,ne=[0,1,2].map(Le=>{let xe=[0,0,0];xe[Le]=oe;let nt=[W.x,W.y,W.z][Le]*($?1-oe:0);return[xe[0]+W.x*nt,xe[1]+W.y*nt,xe[2]+W.z*nt]});for(let Le=0;Le<3;Le++)for(let xe=0;xe<3;xe++)o[q*16+Le*4+xe]=Re[xe]*ne[Le][0]+Re[4+xe]*ne[Le][1]+Re[8+xe]*ne[Le][2];let _e=[lt.x,lt.y,lt.z],Oe=[0,1,2].map(Le=>_e[Le]-(ne[0][Le]*_e[0]+ne[1][Le]*_e[1]+ne[2][Le]*_e[2]));for(let Le=0;Le<3;Le++)o[q*16+12+Le]=Re[Le]*Oe[0]+Re[4+Le]*Oe[1]+Re[8+Le]*Oe[2]+Re[12+Le]}}return o}}}var{sin:Pi,cos:$y,max:ia,min:og,abs:rg,exp:Bo,PI:ji,atan2:Od,hypot:lg,random:zo}=Math,Pe=(n=0,e=0,t=0)=>new H(n,e,t),jA={u2:Uint16Array,i2:Int16Array,u1:Uint8Array,i1:Int8Array},nn={get belt(){return Kr},ok:!1,ready:null,ravi:null,boy:null},Zl=()=>nn.ready||=(async()=>{let n=()=>{},[e,t,i,r,s,a]=await Promise.all([fr("assets/folk.bin.gz").then(v=>v.arrayBuffer()),...["ravi_h","boy_h","folk_hn","folk_b","folk_bn"].map(v=>fo(`assets/${v}.webp`,n))]),o=sv(new Uint8Array(e)),l=o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength),c=new DataView(l).getUint32(0,!0),u=JSON.parse(new TextDecoder().decode(new Uint8Array(l,4,c))),f={};for(let v in u.arrays){let m=u.arrays[v];m.length===3&&typeof m[0]=="string"&&(f[v]=new jA[m[0]](l,4+c+m[1],m[2]))}let h=v=>{let m=f[v],g=u.arrays[v+"_lo"],S=u.arrays[v+"_hi"],C=new Float32Array(m.length);for(let A=0;A<m.length;A++)C[A]=g[A%3]+m[A]/65535*(S[A%3]-g[A%3]);return new Vt(C,3)},d=(v,m,g,S)=>{let C=new Di;return C.setAttribute("position",h(v)),C.setAttribute("normal",new Vt(f[m],4,!0)),C.setAttribute("uv",new Vt(f[g],2,!0)),C.setAttribute("ao",new Vt(f[S+"_ao"],2,!0)),C.setAttribute("skinIndex",new Vt(f[S+"_si"],4)),C.setAttribute("skinWeight",new Vt(f[S+"_sw"],4)),C.setIndex(new Vt(f[S+"_i"],1)),C},p=v=>{let m=d(v+"_p",v+"_n","h_uv","h");m.setAttribute("eyes",new Vt(f.h_eye,4,!0));for(let g of["blink","open","brows","smile"])m.setAttribute(g,new Vt(f[v+"_"+g],4,!0));return m};nn.ravi=jy(u,p("ravi"),d("b_p","b_n","b_uv","b"),{head:t,hn:r,body:s,bn:a},{tone:Pe(.47,.325,.235),size:1}),nn.boy=jy(u,p("boy"),d("b_p","b_n","b_uv2","b"),{head:i,hn:r,body:s,bn:a},{tone:Pe(.655,.52,.425),size:.945});for(let v of[t,i,r,s,a])Rn.initTexture(v);for(let v of[!0,!1])nn.ravi.place(v),nn.boy.place(v),Rn.compile(Ze,te);return nn.ok=!0})().catch(n=>(console.warn("folk",n),nn.ready=null,!1));function jy(n,e,t,i,{tone:r,size:s}){let a=Ky(n.bones),o=new Yn,l=Pe(),c={},u={};for(let[h,d,p,v]of[["head",e,i.head,i.hn],["body",t,i.body,i.bn]]){c[h]=[!1,!0].map(g=>rv({tex:p,nor:v,head:h==="head",hut:g,bones:a.out,tone:r,look:l}));let m=u[h]=new ze(d,c[h][0]);m.frustumCulled=!1,o.add(m)}o.scale.setScalar(s),o.visible=!1,Ze.add(o);let f={root:o,b:a,look:l,size:s,meshes:u,mats:c,aim:c.head[0].uniforms.aim.value,hut:!1,each(h){for(let d in c)for(let p of c[d])h(p.uniforms)},place(h){f.hut=h;for(let d in c)u[d].material=c[d][+h],u[d].layers.set(h?1:0);o.layers.set(h?1:0)},pose(h){h(a),a.commit()}};return c.head[1].uniforms.aim.value=f.aim,f}function Bd(n={}){return e=>{let{P:t,rest:i,I:r,turn:s,set:a,follow:o}=e,l=n.bow||0,c=n.lean||0,u=n.sway||0;t[r.hips].copy(i[r.hips]).add(Pe(u*.02,-.012-.02*l-(n.go||0)*(.022+.016*rg(Pi(n.phase||0))),-.02*l)),a("hips",s(.02,0,u*.02)),a("spine",s(.05+.1*l+c*.4,0,-u*.015)),a("chest",s(.02+.22*l+c,(n.turn||0)*.12,-u*.03)),a("neck",s(.1+.42*l+c+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4)),a("head",s(.02+.85*l+c+(n.nod||0),n.turn||0,n.tilt||0)),o("eyeL"),o("eyeR");for(let[f,h]of[["L",1],["R",-1]]){e.W[r["clav"+f]].copy(e.W[r.chest]),e.place("clav"+f);let d=e.place("arm"+f).clone(),p=n.droop||0,v=n.go||0,m=(n.phase||0)+(h<0?ji:0),g=v*Pi(m),S=v*ia(0,$y(m));e.arm(f,d.clone().add(Pe(h*(.075-.02*l),-.505+.03*rg(g),.06+.05*l-.13*g)),Pe(h*.35,-.1,-1)),e.palm(f,Pe(h*.06,-1,.1+.1*l),Pe(-h*.9,0,-.25)),e.fingers(f,.28+p,.42,.2,.22),e.leg(f,Pe(h*(.105-.02*v),i[r.footL].y+.085*S,h*.015*(1-v)+.25*g-.03*v),s(.55*S-.28*ia(0,g)+.5*v*ia(0,-Pi(m))*(1-ia(0,$y(m))),h*.16*(1-.7*v),0),Pe(h*.12,0,1))}}}var cg=n=>(n%=2*ji,n>ji?n-2*ji:n<-ji?n+2*ji:n),li=(n,e,t)=>ia(e,og(t,n)),zd=n=>(n=li(n,0,1),n*n*(3-2*n)),Qy=new Ht,Xl=Pe(),Vd=Pe(),i_=Pe();function QA(n,e,t,i){if(i<.002)return;let r=e==="L"?1:-1,s=n.P[n.I["arm"+e]],a=n.P[n.I["hand"+e]].clone().sub(s),o=Xl.copy(t).normalize(),l=zd(i),c=(n.arms[0]+n.arms[1])*(.86+.11*l),u=a.clone().normalize().lerp(o,l).normalize().multiplyScalar(a.length()*(1-l)+c*l).add(s);n.arm(e,u,Pe(r*.5,-1,-.25));let f=u.clone().sub(n.P[n.I["fore"+e]]).normalize();n.palm(e,Vd.copy(f).addScaledVector(o,l*.8).normalize().clone(),Pe(-r*(1-l)-r*.25*l,-.96*l,0).normalize()),n.fingers(e,.28+1.05*l,.42+.75*l,.2-.12*l,.22+.5*l)}function Hd(n,e,t,i,r,s){if(t<.01)return;let{P:a,I:o,W:l}=n,c=e==="L"?1:-1,u=e==="L"?"R":"L",f=zd(t),h=l[o.chest],d=Pi(i*5.2)*.014,p=Pe(c*.055,.075+d,.085+.5*d).applyQuaternion(h).add(a[o["arm"+u]]);p.lerp(a[o["hand"+e]],1-f),p.addScaledVector(Pe(0,0,1).applyQuaternion(h),.16*f*(1-f)),n.arm(e,p,Pe(c*.6,-1,.35*f-.3)),n.palm(e,r.clone().normalize().lerp(Pe(-c*.86,.12,-.42).applyQuaternion(h),f),s.clone().normalize().lerp(Pe(-c*.3,-.62,-.72).applyQuaternion(h),f)),n.fingers(e,.28+.32*f+d*6,.42+.1*f,.2+.35*f,.2)}function Rh(n={}){return e=>{let{P:t,rest:i,I:r,turn:s,set:a,follow:o}=e,l=n.h??.1,c=n.slump||0,u=n.foot??.52;t[r.hips].set(0,l,0),a("hips",s(-.2-.1*c,0,0));let f=n.fold||0;a("spine",s(.12+.25*c+.3*f,0,0)),a("chest",s(.36+.25*c+.62*f,(n.turn||0)*.15,.02)),a("neck",s(.3+.2*c+.55*f+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4)),a("head",s(.1+.5*c+(n.nod||0),n.turn||0,n.tilt||0)),o("eyeL"),o("eyeR");for(let[h,d]of[["L",1],["R",-1]]){let p=(n.spread||[.2,.24])[d<0?1:0],v=u+(d<0?.06:0),m=i[r.footL].y+(n.floor||0);n.hurt&&d<0?e.leg(h,Pe(-.23,m-.01,.8),s(-.45,-.5,0),Pe(-.3,1,.1)):e.leg(h,Pe(d*p,m,v),s(0,d*.3,0),Pe(d*.42,1,.5));let g=t[r["shin"+h]].clone();e.W[r["clav"+h]].copy(e.W[r.chest]),e.place("clav"+h),e.place("arm"+h);let S={at:g.clone().add(Pe(-d*.06,.06,.16)),f:Pe(-d*.35,-.45,.8),n:Pe(-d*.2,-.8,-.4),curl:.5},C=n["arm"+h],A=(typeof C=="function"?C(S,e):C)||S;e.arm(h,A.at,A.pole||Pe(d*.9,-.35,-.3)),e.palm(h,A.f,A.n),e.fingers(h,A.curl??.4,(A.curl??.4)+.15,A.idx??(A.curl??.4)*.8,A.thumb??.25)}}}function hg(n,e,t,i={},r=1){let s=i_.copy(e),a=s.x-n.root.position.x,o=s.z-n.root.position.z,l=cg(Od(a,o)-n.root.rotation.y),c=Od(n.root.position.y+t-s.y,lg(a,o));return i.turn=(i.turn||0)+(li(l,-1.05,1.05)-(i.turn||0))*r,i.nod=(i.nod||0)+(li(c,-.45,.5)-(i.nod||0))*r,i.ex=li(l-i.turn,-.5,.5),i.ey=li(c-i.nod,-.3,.3),i}var Bt={loom:.34,on:!0,t:0,ravi:{},it:{},blinkAt:0};function r_(n,e,t,i,r){if(!nn.ok||!Bt.on){nn.ok&&(nn.ravi.root.visible=nn.boy.root.visible=!1);return}Bt.t+=n;let s=Bt.t;_.foot=0,Bt.ravi.rub=(Bt.ravi.rub||0)+((i.rub?1:0)-(Bt.ravi.rub||0))*(1-Bo(-n*4));for(let[a,o]of[["ravi",nn.ravi],["it",nn.boy]]){if(a==="ravi"){if(s_(!1),Kr&&(Kr.visible=!1),M.on&&M.pose){t.fig_ravi.visible=!1,iE(n,t);continue}o.b.away.L=!1}let l=e[a],c=t["fig_"+a],u=Bt[a];if(c.visible=!1,a==="ravi"&&!te.layers.test(sg)){if(o.meshes.body.visible=!Bt.nobody,i.state==="sit"){tE(n,i,!0);continue}if(i.state==="lie"){lE(i);continue}}else o.meshes.body.visible=!0;if(o.root.visible=!!l.on,!l.on){u.turn=u.nod=u.go=0,u.x=u.z=void 0;continue}let f=te.layers.test(sg);(o.hut!==f||!o.set)&&(o.place(f),o.set=!0);let h=n?lg(l.x-(u.x??l.x),l.z-(u.z??l.z)):0,d=h<.25&&n?og(1,h/n/.45):0;u.x=l.x,u.z=l.z,u.go=(u.go||0)+(d-(u.go||0))*(1-Bo(-n*7)),u.phase=(u.phase||0)+h*6.2,o.root.position.set(l.x,u.go>.1?0:l.y||0,l.z),o.root.rotation.set(l.rx||0,l.yaw,l.rz||0);let p=i.state==="stand",v=p&&i.follow,m=p&&i.stare&&a==="ravi"?.2:0,g=v?hg(o,te.position,1.6*o.size,u,n?1-Bo(-n*(i.stare?6:2.4)):1):Object.assign(u,{turn:0,nod:0,ex:0,ey:0});u.loom=(u.loom||0)+((m?Bt.loom:0)-(u.loom||0))*(n?1-Bo(-n*2.2):1);let S=a==="it"?r.bow:u.loom,C=Pi(s*1.5);o.pose(I=>{Bd({bow:S,turn:g.turn,nod:g.nod+m+.008*C,lean:.01*C,sway:.35*Pi(s*.53),go:u.go,phase:u.phase,droop:a==="it"?.1:0})(I),a==="it"?QA(I,"L",r.aim,r.arm):Hd(I,"R",u.rub,s,Pe(-.06,-1,.1),Pe(.9,0,-.25))}),s>Bt.blinkAt+.18&&(Bt.blinkAt=s+2.2+zo()*3.4);let A=i.stare||a==="it"?0:s>Bt.blinkAt&&s<Bt.blinkAt+.18?Pi((s-Bt.blinkAt)/.18*ji):0;o.look.set(ia(A,a==="it"?S*.55:0),p?i.mouth*.9:0,0),o.each(I=>{I.grin.value=0}),o.aim.set(g.ex,-(g.ey-m-(a==="it"?0:.8*u.loom))),o.each(I=>{I.gain.value=(l.gain??.5)*(f?Yl.hut:Yl.bunk)[a],I.probe.value.set(l.lit??1.1,.06,l.warm||.3),I.soaked.value=a==="it"?1:.8})}}var eE=(n,e,t)=>(n.turn=(n.turn||0)+(li(e,-1.05,1.05)-(n.turn||0))*t,n.nod=(n.nod||0)+(.18-(n.nod||0))*t,n.ex=li(e-n.turn,-.4,.4),n.ey=0,n);function tE(n,e,t){let i=nn.ravi,r=Bt.sit||={};if(!t)return;i.root.visible=!0,(i.hut||!i.set)&&(i.place(!1),i.set=!0),i.root.position.set(e.x+.16,0,e.z),i.root.rotation.set(0,-ji/2,0);let s=e.follow?hg(i,e.mark||te.position,1.24,r,n?1-Bo(-n*(e.ease||(e.stare?7:2.6))):1):eE(r,cg((e.glance||0)+(e.face??-ji/2)+ji/2),n?1-Bo(-n*3):1),a=e.stare&&e.follow?.16:0,o=Pi(Bt.t*1.4),l=h=>({at:Pe(h*.155,.7,.3),f:Pe(-h*.2,-.35,1),n:Pe(0,-1,-.3),curl:.42,thumb:.2});i.pose(h=>{Rh({h:.575,foot:.4,turn:s.turn,nod:s.nod+a-.1+.008*o,slump:.25+.02*o,spread:[.17,.19],armL:l(1),armR:l(-1)})(h),Hd(h,"R",Bt.ravi.rub,Bt.t,l(-1).f,l(-1).n)});let c=e.lids||0,u=Bt.t;u>Bt.blinkAt+.18&&(Bt.blinkAt=u+2.2+zo()*3.4);let f=e.stare?0:u>Bt.blinkAt&&u<Bt.blinkAt+.18?Pi((u-Bt.blinkAt)/.18*ji):0;i.look.set(ia(c,f),e.mouth*.9,0),i.aim.set(s.ex,-(s.ey-a)),i.each(h=>{h.gain.value=Yl.bunk.ravi*.4,h.probe.value.set(1,.06,.3),h.soaked.value=.8})}var Yl={bunk:{ravi:1.5,it:2.4},hut:{ravi:1.5,it:2}},sg=new pa;sg.set(1);var Gd={was:"",t:0,turn:0,nod:0,tilt:0,brow:0,smile:0,open:0,look:0,up:1,glance:0,bow:0,ex:0,ey:0,dart:0,next:0,blink:1,out:0,shut:!1,rub:0,face:{}},ag={at:Pe(),arm:Pe()},ZP=new Mt,nE=Pe(.435,.475,.267),Jr=null;function s_(n){Jr&&(Jr.visible=n),n||(M.tip=null)}function e_(n,e,t){if(!Jr){Jr=Wr([[0,0,0],[0,.021,0]],.0041,[206,150,88]);let r=Wr([[0,.021,0],[0,.074,0]],.004,[226,222,210]),s=Wr([[0,.074,0],[0,.079,0]],.0037,[70,62,58]);Jr.add(r,s),Jr.traverse(a=>{a.layers.set(1),a.frustumCulled=!1,La(a.material)}),Ze.add(Jr)}n.root.updateMatrixWorld(),Jr.position.copy(e).applyMatrix4(n.root.matrixWorld);let i=i_.copy(t).transformDirection(n.root.matrixWorld);Jr.quaternion.setFromUnitVectors(Vd.set(0,1,0),i),Jr.visible=!0,(M.tip||=Pe()).copy(Jr.position).addScaledVector(i,.08),M.follow?.()}var t_=(n,e,t)=>({at:n.at.clone().lerp(e.at,t),f:n.f.clone().normalize().lerp(e.f.clone().normalize(),t),n:n.n.clone().normalize().lerp(e.n.clone().normalize(),t),curl:n.curl+(e.curl-n.curl)*t,idx:(n.idx??n.curl*.8)+((e.idx??e.curl*.8)-(n.idx??n.curl*.8))*t,thumb:(n.thumb??.25)+((e.thumb??.25)-(n.thumb??.25))*t,pole:(n.pole||Pe(0,-1,-.3)).clone().lerp(e.pole||Pe(0,-1,-.3),t)});function a_(n){let e=Gd,t=e.was!==M.pose;e.t+=n,t&&(e.was=M.pose,e.face={},e.out=0,e.shut=!1);let i=o=>n&&!t?1-Bo(-n*o):t?1:0,r=(o,l,c)=>{e[o]+=(l-e[o])*i(c)},s=M.voice?.energy?.()||0;r("open",s,s>e.open?32:16),r("rub",M.rub||0,4),r("brow",M.brow+.32*s,4.6),r("smile",M.smile,4.6),r("glance",M.glance+.02*Pi(e.t*1.6),4.6),r("bow",M.nod+.017*Pi(e.t*2.3)+.05*e.open,4.6),r("tilt",M.tilt*1.4+.012*Pi(e.t*1.23),4.6),r("up",li((M.arm+.62)/.46,0,1)+.06*Pi(e.t*1.9),3.2),e.t>e.next&&(e.next=e.t+.55+zo()*1.8,e.dart=(zo()-.5)*.1);let a=e.wink||.17;(e.t>e.blinkAt+a||!e.blinkAt)&&(e.blinkAt=e.t+(zo()<.16?.12:1.3+4.6*zo()**1.7),e.wink=.13+.13*zo()**2),M.gaze&&e.t>e.blinkAt-.05&&e.t<e.blinkAt&&(e.blinkAt=e.t+.5),e.blink=e.t>e.blinkAt&&e.t<e.blinkAt+a?Pi(((e.t-e.blinkAt)/a)**.8*ji):0,r("look",M.gaze?1:0,14),M.gaze&&(e.gaze||=Pe()).copy(M.gaze)}function iE(n,e){let t=nn.ravi,i=Gd,r=M.pose,s=e["ravi_"+r];for(let l of["lean","sit","fallen","slump"])e["ravi_"+l].visible=!1;(!t.hut||!t.set)&&(t.place(!0),t.set=!0),a_(n),t.root.visible=!0;let a=!!s.userData.turn;r==="slump"?(t.root.position.set(.42,0,1.25),t.root.rotation.set(0,ji-.1,0)):(t.root.position.set(s.position.x,a?0:s.position.y,s.position.z),t.root.rotation.set(0,.814+(s.userData.turn||0),0)),o_(t);let o=r==="slump";t.look.set(o?1:ia(r==="lean"?.48:.12+.12*li(i.smile,0,1)+.55*i.look*ia(0,i.ey),i.blink),i.open*.9,i.brow*.7),t.aim.set(i.ex,-i.ey),t.each(l=>{l.grin.value=o?0:li(i.smile,0,1)*.75,l.gain.value=1.25,l.soaked.value=o||a?1:.35,l.probe.value.set(.5,.3,.3)})}function rE(n,e,t){let i=e.x-n.root.position.x,r=e.z-n.root.position.z,s=lg(i,r);return[li(cg(Od(i,r)-n.root.rotation.y)-t.turn,-.42,.42),li(Od(n.root.position.y+.8-e.y,s)-t.nod*.6,-.3,.42)]}function o_(n){let e=Gd,t=M.pose,i=.01*Pi(e.t*1.3);if(t==="slump")return n.b.away.L=e.shut,n.pose(aE()),n_(n),ig(n);let r=n.root,s=r.position.y===0,a=hg(n,te.position,.8,e.face,.08),o=1-og(1,rg(e.glance)*2.2);if(e.turn=li(a.turn*o*.85+e.glance*1.5,-1.2,1.2),e.nod=a.nod*o*.7,e.ex=li(a.ex*o+e.dart+li(e.glance*.25,-.12,.12),-.5,.5),e.ey=li(a.ey*o+e.bow*.2,-.3,.3),n.b.away.L=e.shut,e.look>.01){let p=rE(n,e.gaze,e);e.ex+=(p[0]-e.ex)*e.look,e.ey+=(p[1]-e.ey)*e.look}if(t==="lean"){e.ex=0,e.ey=.42;let p=C=>Pe(0,.008,.105).applyQuaternion(C.W[C.I.head]).add(C.P[C.I.head]),v=C=>(A,I)=>{let R=p(I),x=Pe(0,-.18,1).applyQuaternion(I.W[I.I.head]);return{at:R.clone().addScaledVector(x,.055).add(Pe(C*.085,-.125,-.02)),f:Pe(-C*.42,.78,.42),n:Pe(-C*.92,-.05,-.3),curl:.45,idx:.3,thumb:.15,pole:Pe(C,-.8,-.1)}};n.pose(Rh({h:.115,foot:.5,floor:-.402,slump:.1,fold:.62+i,spread:[.2,.22],turn:.1,nod:-.18,armL:v(1),armR:v(-1)}));let m=n.b,g=p(m),S=m.W[m.I.head];return e_(n,g.addScaledVector(Pe(0,-.2,1).applyQuaternion(S).normalize(),-.012),Pe(.1,-.16,1).applyQuaternion(S).normalize()),ig(n)}let l=li(e.up,0,1.05),c={at:Pe(-.13,.115+.2,.4),f:Pe(.25,-.25,1),n:Pe(.35,-.9,-.1),curl:.55,idx:.3,thumb:.35,pole:Pe(-.9,-.5,-.3)},u={at:Pe(-.175,.115+.4,.34),f:Pe(.36,.8,.28),n:Pe(.62,-.1,-.72),curl:.55,idx:.28,thumb:.45,pole:Pe(-.75,-.9,-.1)},f=s?(p,v)=>l_(v):t_(c,u,zd(l)),h=nE,d=p=>{if(e.out<.002)return p;let v=M.offerAt?n.root.worldToLocal(Xl.copy(M.offerAt)).clone():n.root.worldToLocal(Pe(h.x,h.y,h.z).applyQuaternion(Qy.setFromAxisAngle(Xl.set(0,1,0),r.rotation.y-.814)).add(Vd.set(r.position.x,s?-.04:r.position.y,r.position.z)));return t_(p,{at:v,f:Pe(-.12,.35,1),n:Pe(-1,-.05,0),curl:1.45,idx:1.35,thumb:.8,pole:Pe(.7,-1,-.2)},zd(e.out))};if(n.root.updateMatrixWorld(),n.pose(p=>{Rh({hurt:s,h:s?.095:.115,foot:s?.44:.5,floor:s?0:-.402,slump:(s?.55:.3)+i,fold:s?0:.16,spread:s?[.17,.25]:[.2,.22],turn:e.turn,nod:e.nod+e.bow-(s?.32:.22),tilt:e.tilt,armL:d,armR:f})(p),e.rub>.01&&Hd(p,"L",e.rub,e.t,Pe(-.35,-.45,.8),Pe(-.2,-.8,-.4))}),s&&n_(n),!s&&!M.nosmoke){let p=n.b,v=p.P[p.I.idxbR].clone().lerp(p.P[p.I.finbR],.5),m=v.clone().sub(p.P[p.I.handR]).normalize(),g=Pe(.62,-.1,-.72).applyQuaternion(Qy.identity()),S=Pe().crossVectors(p.P[p.I.idxaR].clone().sub(p.P[p.I.finaR]).normalize(),m).normalize();S.dot(Xl.set(0,.2,1))<0&&S.negate(),e_(n,v.addScaledVector(m,.012).addScaledVector(S,-.022),S.addScaledVector(m,.25).normalize())}else s_(!1);ig(n)}var sE=n=>n.P[n.I.thighR].clone().lerp(n.P[n.I.shinR],.66),l_=n=>{let e=n.P[n.I.shinR].clone().sub(n.P[n.I.thighR]).normalize();return{at:sE(n).addScaledVector(e,-.115).add(Pe(-.015,.125,0)),f:e.clone().add(Pe(.1,-.42,0)),n:Pe(.1,-1,-.15),curl:.62,idx:.55,thumb:.5,pole:Pe(-1,.1,-.5)}},Kr=null;function n_(n){if(!Kr){Kr=new Yn;let s=Wr([[0,-.024,0],[0,.024,0]],.115,[168,148,104],20),a=Wr([[0,-.017,0],[0,.017,0]],.015,[214,206,176],8);a.position.set(0,0,.117);let o=Wr([[0,0,0],[0,-.12,0]],.01,[166,156,116],6);o.position.set(.03,.01,.119),o.rotation.set(-.35,0,.5),Kr.add(s,a,o),Kr.traverse(l=>{l.layers.set(1),l.frustumCulled=!1,l.material&&(La(l.material),l.material.uniforms.gain.value=1.15)}),Ze.add(Kr)}n.root.updateMatrixWorld();let e=n.b,t=e.P[e.I.thighR].clone().applyMatrix4(n.root.matrixWorld),i=e.P[e.I.shinR].clone().applyMatrix4(n.root.matrixWorld),r=i.sub(t);Kr.position.copy(t).addScaledVector(r,.66).add(Xl.set(0,-.006,0)),Kr.quaternion.setFromUnitVectors(Vd.set(0,1,0),r.normalize()),Kr.visible=!0}function ig(n){let e=n.b;n.root.updateMatrixWorld(),ag.at.copy(e.P[e.I.handL]).applyMatrix4(n.root.matrixWorld),ag.arm.copy(e.P[e.I.foreL]).sub(e.P[e.I.handL]).normalize().transformDirection(n.root.matrixWorld)}function ug(n,e){let t=Gd;return t.was!==M.pose&&a_(0),t.out=n,t.shut=e,nn.ravi.root.visible&&M.pose&&o_(nn.ravi),ag}function aE(){return n=>{let{P:e,rest:t,I:i,turn:r,set:s,follow:a}=n;e[i.hips].set(0,.095,0),s("hips",r(-.34,0,.03)),s("spine",r(.16,0,.04)),s("chest",r(.42,.05,.09)),s("neck",r(.66,.1,.16)),s("head",r(.84,.2,.3)),a("eyeL"),a("eyeR"),n.leg("R",Pe(-.17,t[i.footL].y-.01,.84),r(-.45,-.45,0),Pe(-.4,1,.1)),n.leg("L",Pe(.24,t[i.footL].y,.52),r(0,.45,0),Pe(.55,1,.3));let o=l_(n),l={R:[o.at,o.f,o.n,o.curl,o.idx,o.thumb,o.pole],L:[Pe(.185,.315,.265),Pe(-.25,-.1,1),Pe(-.3,-.95,.1),1.25,1.1,.7,Pe(1,-.35,-.3)]};for(let[c,u]of[["L",1],["R",-1]]){let f=l[c];n.W[i["clav"+c]].copy(n.W[i.chest]),n.place("clav"+c),n.place("arm"+c),n.arm(c,f[0],f[6]||Pe(u*.9,.1,-.5)),n.palm(c,f[1],f[2]),n.fingers(c,f[3],f[3]+.2,f[4],f[5])}}}var oE=Bd({nod:-.05});function lE(n){let e=nn.ravi,t=n.pillow;if(!t)return;(e.hut||!e.set)&&(e.place(!1),e.set=!0),e.root.visible=!0,e.b.away.L=!1,e.pose(r=>{oE(r),Hd(r,"R",Bt.ravi.rub,Bt.t,Pe(-.06,-1,.1),Pe(.9,0,-.25))}),e.root.quaternion.setFromRotationMatrix(t.m);let i=Xl.copy(e.b.P[e.b.I.eyeL]).add(e.b.P[e.b.I.eyeR]).multiplyScalar(.5).applyQuaternion(e.root.quaternion);e.root.position.copy(t.at).sub(i),e.look.set(n.lidsNow||0,n.mouth*.9,0),e.aim.set(0,0),e.each(r=>{r.grin.value=0,r.gain.value=Yl.bunk.ravi*.42,r.probe.value.set(1,.06,.3),r.soaked.value=.8})}var{sin:An,cos:cE,exp:_r,random:Ms,max:hE,min:lL,PI:Vo,abs:cL}=Math,Fn=(n,e,t)=>new H(n,e,t),c_=["lean","sit","fallen","slump"],M={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:Fn(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:Fn(4.42,-1.22,-1.46),beamAim:Fn(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0,curl:0,curlTo:0,move:Fn(0,0,0),moveTo:Fn(0,0,0),seek:!1,lift:0,liftTo:0,medic:0,medicOn:0,own:!1,medicAt:Fn(5.6,1.1,-1.5),medicAim:Fn(4.3,.07,-2.25),jump:0},Ih={lean:Fn(),sit:Fn()},hn={},qd=[];async function Yd(n,e={}){if(!Ud[n])throw Error("Unknown recruit pose");if(!await $l())throw Error("Character assets unavailable");let t=ee[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await fo(e.texture,()=>{}):void 0;return Jy(t,e,i)}var $l=()=>M.ready||=Promise.all([lv(),fo(Nd.texture,()=>{}).catch(()=>null),Zl()]).then(([n,e])=>(qd=n,uE(e),M.ok=!0,!0)).catch(n=>(console.warn("hut",n),M.ready=null,!1));function Ss(n,e){return n.layers.set(1),n.frustumCulled=!1,Ze.add(n),hn[e]=n,n}var Jl=(n,e)=>wn(n,e,{transparent:!0,depthWrite:!1,blending:ls});function uE(n){for(let o of qd)ee[o].layers.set(1),ee[o].visible=!0;Lt.mesh.layers.enable(1);for(let[o,l,c]of[[0,-26,0],[24,0,-Vo/2],[-24,0,Vo/2],[0,26,Vo]]){let u=new ze(Dt(90,40),$c(-1));u.position.set(o,6,l),u.rotation.y=c,Ss(u,"sky"+c)}let e="uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}";for(let[o,l,c]of[[-1.92,.62,5],[-3.4,.72,16],[-6.2,.7,26]]){let u=new ze(Dt(c,7),Jl(o<-3?e.replace("i<3","i<2"):e,{dense:{value:l}}));u.position.set(0,2.6,o),Ss(u,"rain"+o)}let t=new ze(Dt(9,7),Jl(e.replace("i<3","i<2"),{dense:{value:.72}}));t.rotation.y=Vo/2,t.position.set(7.5,2.4,-2),Ss(t,"rainside");let i=Td();La(i.material),La(i.head.material),Ss(i,"stick"),i.head.layers.set(1),Ss(new ze(Dt(.13,.17),Jl("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),Ss(new ze(Dt(.05,.05),Jl("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new ze(_E(.053,.015,.036),gn({tex:ms(yE()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,Ss(r,"box");let s=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[o,l,c,u]of s){let f=new ze(Dt(2.6*u,2.6*u),Jl("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));f.position.set(o,l,c),Ss(f,"camp"+o).face=!0}Ss(pE(),"beads").visible=!1;let a=new ze(Dt(.07,.07),Jl("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));a.position.set(-.35,.578,.52),a.rotation.x=-Vo/2,Ss(a,"lens");for(let o of["lean","sit"]){let l=ee["ravi_"+o];l.userData.q=l.quaternion.clone(),l.userData.y=l.position.y}ee.extra.userData.far=ee.extra.position.clone(),ee.extra.material.defines.RANGE_VISITOR=1;for(let[o,l]of Object.entries(Ud)){let c=ee[o==="door"?"fig_ravi":"ravi_"+o];if(n&&ng(c,o,Nd,n),o==="slump"||o==="door")continue;let u=c.material;u.defines.RAVI=u.defines["RAVI_"+o.toUpperCase()]=1;let{origin:f,pivot:h,axes:d}=tg(l);Object.assign(u.uniforms,{eyeMid:{value:f},neck:{value:h},faceAxes:{value:d},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}Object.values(ee).filter(o=>o.material===ee.ravi_slump.material).length>1&&(ee.ravi_slump.material=ee.ravi_slump.material.clone()),ee.ravi_slump.material.defines.SOAKED=1,ee.ravi_slump.material.needsUpdate=!0,gE(ee.ravi_sit.geometry,u_(ee.ravi_sit.geometry,[.432,.15,.44])),u_(ee.ravi_slump.geometry,[-.346,-.048,-.21]),Ih.lean.set(...d_.lean),Ih.sit.set(...d_.sit),M.follow=()=>{hn.ember.position.copy(M.tip),hn.ember.visible=M.ember>.02}}var fE=.07,h_=[[4.15,-2.12,.87,.1225,.0213],[4.15,-2.39,.87,.1225,-.0282]];var dE=n=>{let e=(t,i)=>t[1]+(n-t[0])*Math.tan(t[4])+i*t[3];return(e(h_[0],-1)+e(h_[1],1))/2},Kl=64,Xd=[],Ph=[[0,1,0],[0,-1,0]],Ch=8;for(let n=0;n<Ch;n++)Ph.push([Math.cos(n*Vo*2/Ch),0,Math.sin(n*Vo*2/Ch)]);function pE(){let n=Ph.length,e=new Float32Array(Kl*n*3),t=new Float32Array(Kl*n*3),i=new Uint8Array(Kl*n*4),r=[];for(let a=0;a<Kl;a++){let o=3.72+1.12*((a+Ms()*.8)/Kl),l=a%2?1:-1,c=.0032+Ms()*.0042,u=a%3?[112,126,136]:[84,72,55];Xd.push({x:o,z:dE(o)+l*(.03+Ms()*Ms()*.1),r:c,long:.85+Ms()*.5,v:.45+Ms()*.75,y:0,dy:0}),Ph.forEach((f,h)=>{t.set(h>1?[f[0]*.8,.6,f[2]*.8]:f,(a*n+h)*3),i.set([...u.map(d=>d*(h?.58:1)),255],(a*n+h)*4)});for(let f=0;f<Ch;f++){let h=a*n+2+f,d=a*n+2+(f+1)%Ch;r.push(h,a*n,d,d,a*n+1,h)}}let s=new ze(ii(e,t,new Float32Array(Kl*n*2),i,new Uint16Array(r)),gn({vcol:!0,live:1}));return La(s.material),m_(s),s}function m_(n){let e=n.geometry.attributes.position,t=Ph.length;Xd.forEach((i,r)=>Ph.forEach((s,a)=>e.setXYZ(r*t+a,i.x+s[0]*i.r*i.long,fE+i.r*.5+i.y+s[1]*i.r*(i.y>.004?1.5:.6),i.z+s[2]*i.r))),e.needsUpdate=!0}function mE(n){let e=hn.beads;if(!e?.visible)return;if(M.jump){for(let i of Xd){let r=Math.abs(i.x-4.36);i.dy=hE(i.dy,i.v*M.jump*_r(-r*1.7))}M.jump=0}let t=!1;for(let i of Xd)(i.dy||i.y)&&(t=!0,i.y+=i.dy*n,i.dy-=5.2*n,i.y<=0&&(i.y=0,i.dy=i.dy<-.25?-i.dy*.22:0));t&&m_(e)}var g_={sit:!0,lean:!0,fallen:!0};function u_(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,s=new Int32Array(r),a=new Map,o=[];for(let d=0;d<r;d++){let p=[0,1,2].map(v=>Math.round(t[d*3+v]*2e3)).join();a.has(p)||(a.set(p,o.length),o.push(o.length)),s[d]=a.get(p)}let l=d=>{for(;o[d]!==d;)d=o[d]=o[o[d]];return d};for(let d=0;d<i.length;d+=3){let p=l(s[i[d]]);o[l(s[i[d+1]])]=p,o[l(s[i[d+2]])]=p}let c=1,u=0;for(let d=0;d<r;d++){let p=Math.hypot(t[d*3]-e[0],t[d*3+1]-e[1],t[d*3+2]-e[2]);p<c&&(c=p,u=l(s[d]))}let f=[],h=[];for(let d=0;d<i.length;d+=3)(l(s[i[d]])===u?h:f).push(i[d],i[d+1],i[d+2]);return i.set([...f,...h]),n.index.needsUpdate=!0,n.parts=[i.length,f.length],{p:t,n:r,id:s,par:o,rest:f}}function gE(n,{p:e,n:t,id:i,par:r,rest:s}){let a=[],o=new Map,l=new Float32Array(r.length).fill(9);for(let p=0;p<t;p++)a[i[p]]=Fn(e[p*3],e[p*3+1],e[p*3+2]);let c=new Map;for(let p=0;p<s.length;p+=3)for(let v=0;v<3;v++){let m=i[s[p+v]],g=i[s[p+(v+1)%3]],S=Math.min(m,g)*65536+Math.max(m,g);c.set(S,(c.get(S)||0)+1),o.has(m)||o.set(m,[]),o.has(g)||o.set(g,[]),o.get(m).push(g),o.get(g).push(m)}let u=[],f=Fn(.43,.24,.305);for(let[p,v]of c)if(v===1)for(let m of[p%65536,p/65536|0])a[m].distanceTo(f)<.075&&l[m]&&(l[m]=0,u.push(m));for(;u.length;){let p=u.shift();for(let v of o.get(p)){let m=l[p]+a[p].distanceTo(a[v]);m<l[v]-1e-6&&m<.34&&(l[v]=m,u.push(v))}}let h=n.attributes.prop,d=h.array;for(let p=0;p<t;p++)d[p*4+3]=255*ft((.3-l[i[p]])/.14);h.needsUpdate=!0,n.cuffs=l.filter(p=>!p).length}var xE=Fn(.35,.32,.07),fg=Fn(.314,-.275,.909),x_=Fn(.32,.585,.74).normalize(),Wd=fg.clone().cross(x_).normalize(),f_=Math.acos(fg.clone().normalize().dot(x_)),vE=(n,e)=>{let t=ee["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])},dg=n=>(he.whole=n&&Bt.on&&nn.ok,Bt.on&&nn.ok?ug(0,n):null);function Ho(n,e){if(Bt.on&&nn.ok){he.whole=!0;let s=ug(n,e);return{at:s.at.clone(),arm:s.arm.clone()}}he.whole=!1;let t=ee.ravi_sit,i=t.material.uniforms.offer.value;i[0]=Wd.x,i[1]=Wd.y,i[2]=Wd.z,i[3]=f_*n,vE("sit",e);let r=fg.clone().normalize().applyAxisAngle(Wd,f_*n);return t.updateMatrixWorld(),{at:xE.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var d_={lean:[.31,.895,.23],sit:[.3,.99,.31]};function yE(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function _E(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],o=[];return i.forEach(([l,c,u,f,h,d,p,v,m],g)=>{let S=Fn(f,h,d).cross(Fn(p,v,m)).normalize(),C=g===2||g===3;for(let[A,I]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(l+f*A+p*I,c+h*A+v*I,u+d*A+m*I),s.push(S.x,S.y,S.z),a.push(C?A+.5:.5+A*.02,C?I+.5:.06);o.push(g*4,g*4+1,g*4+2,g*4,g*4+2,g*4+3)}),ii(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function Ba(n){M.on=n,A0(n?"hut":"bunk"),n||Je("water",0,.3),_.hut=n?M.expo:0,te.layers.set(n?1:0),te.far=60,Ne.bare.value=n?1:0,Ne.lampAt.value.set(1.162,1.07,.292),Lt.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Be.it.on=Be.ravi.on=!1,Ne.gap.value=0)}function Li(n){if(M.pose=n,M.voice=M.gaze=null,M.glance=M.nod=M.tilt=M.brow=M.smile=M.clasp=0,M.arm=-.12,M.rub=0,M.blinkAt=$t+1.35,M.shiftAt=$t+.6,M.eyeX=M.eyeY=0,M.curl=M.curlTo=M.lift=M.liftTo=0,M.seek=!1,M.move.set(0,0,0),M.moveTo.set(0,0,0),g_[n]){let e=ee["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&Ho(0)}}function bE(n){let e=ee["ravi_"+M.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=M.pose==="fallen",o=M.pose==="sit",l=$t-M.blinkAt;i[0]=ft(l/.065)*(1-ft((l-.075)/.115)),l>.19&&(M.blinkAt=$t+(a?1.2:2.4)+Ms()*2.6),$t>=M.shiftAt&&(M.shiftAt=$t+.55+Ms()*1.8,M.eyeX=(Ms()-.5)*.003,M.eyeY=(Ms()-.7)*.002);let c=1-_r(-n*4.6),u=1-_r(-n*21),f=M.voice?.energy?.()||0;if(i[1]+=(f-i[1])*(1-_r(-n*(f>i[1]?32:16))),i[2]+=(M.brow+.32*f-i[2])*c,i[3]+=(M.smile-i[3])*c,s[0]+=(M.eyeX+Rt(M.glance-t[0],-.4,.4)*.007-s[0])*u,s[1]+=(M.eyeY-.008*M.nod-s[1])*u,t[0]+=(M.glance+.02*An($t*1.6)-t[0])*c,t[1]+=(M.nod+.017*An($t*2.3)+.044*i[1]-t[1])*c,r[0]+=(M.arm+.035*An($t*1.9)-r[0])*(1-_r(-n*3.2)),r[1]+=((M.clasp?.05:.52+.27*An($t*4.3))-r[1])*c,r[2]+=(M.tilt+(a?.013:.009)*An($t*1.23)-r[2])*c,a){let h=e.offer.value,d=1-_r(-n*(M.curlTo>M.curl?15:7));M.curl+=(M.curlTo-M.curl)*d,M.move.lerp(M.moveTo,1-_r(-n*7)),h[0]=M.curl,h[1]=M.move.x+(M.seek?.022*An($t*3.1):0),h[2]=M.move.y+(M.seek?.02+.016*An($t*4.7+1):0),h[3]=M.move.z+(M.seek?.052*An($t*2.3):0),M.lift+=(M.liftTo-M.lift)*(1-_r(-n*5))}if(o){let h=cE(r[0]),d=An(r[0]);Ih.sit.set(.04+h*.297-d*.261,.36+d*.297+h*.261,.432),Ih.sit.applyQuaternion(ee.ravi_sit.quaternion).add(ee.ravi_sit.position)}}var wE=Fn(0,1,0),v_=Fn(),p_=Fn(),SE=new Ht,$t=0,Go=(n,e,t)=>v_.set(n,e,t).applyMatrix4(te.matrixWorld).clone();function y_(n){if(!M.on)return;$t+=n;for(let i of c_){let r=ee["ravi_"+i];if(r.visible=M.pose===i,r.visible&&r.userData.q){let s=.006*An($t*1.3)+.003*An($t*.53);r.rotation.set(s,r.userData.turn||0,.5*s),r.position.y=r.userData.y+.002*An($t*1.3)}if(i==="fallen"&&r.visible){let s=.01*An($t*2.1)+.006*An($t*5.3);r.rotation.set(s,.5*s,s),r.position.y=(r.userData.y0??=r.position.y)+M.lift}}g_[M.pose]&&bE(n),M.near?ee.extra.position.set(-.35,-.12,-3.3):ee.extra.position.copy(ee.extra.userData.far),ee.extra.visible=M.extra,ee.hutphone.visible=M.handset,ee.morningphone.visible=!M.handset,ee.huttorch.visible=M.torch,hn.lens.visible=M.torch;for(let i in hn)i.startsWith("rain")&&(hn[i].visible=M.rain>.02);for(let i in hn)hn[i].face&&(hn[i].quaternion.copy(te.quaternion),hn[i].visible=!M.morning);M.flame+=(M.flameTo-M.flame)*(1-_r(-n*(M.flameTo>M.flame?16:9)));let e=M.flame*(.9+.07*An($t*19)+.05*An($t*31+1)+.03*An($t*47));_.L.lamp=_.T.lamp=0,Ne.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),Ne.lampAt.value.copy(M.at).add(v_.set(.002*An($t*23),.022,.002*An($t*17))),hn.stick.visible=M.stick>0,hn.stick.visible&&(hn.stick.position.copy(M.base||=Fn(1,1,.5)),hn.stick.quaternion.setFromUnitVectors(wE,p_.copy(M.at).sub(M.base).normalize())),hn.flame.visible=M.flame>.02,hn.flame.position.copy(M.at).y+=.021,hn.flame.quaternion.copy(te.quaternion),hn.box.visible=M.box,M.box&&(hn.box.position.copy(Go(-.068,-.145-.2*(1-ft(M.boxK??1)),-.44)),hn.box.quaternion.copy(te.quaternion).multiply(SE.setFromAxisAngle(p_.set(1,.25,.1).normalize(),.75)));let t=Bt.on&&nn.ok?M.tip:Ih[M.pose];M.ember+=(M.emberTo-M.ember)*(1-_r(-n*2.4)),hn.ember.visible=!!t&&M.ember>.02,t&&(hn.ember.position.copy(t),hn.ember.quaternion.copy(te.quaternion),hn.ember.material.uniforms.k.value=M.ember*(.8+.2*An($t*9))),M.beam+=(M.beamTo-M.beam)*(1-_r(-n*6)),Ne.torch.value=(M.pose==="fallen"?.52:1)*M.beam*(.94+.06*An($t*27)),Ne.own.value=M.own?1:0,M.own||(Ne.torchAt.value.copy(M.beamAt),Ne.torchTo.value.copy(M.beamAim).sub(M.beamAt).normalize()),M.medic+=(M.medicOn-M.medic)*(1-_r(-n*4)),Ne.medic.value=M.medic*(.96+.04*An($t*21)),Ne.medicAt.value.copy(M.medicAt),Ne.medicTo.value.copy(M.medicAim).sub(M.medicAt).normalize(),mE(n);for(let i of c_)ee["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);Ne.amb.value.multiplyScalar(1.4),_.hut=M.expo,Ne.gap.value=0}var Lh=()=>{let n=te.layers.mask,e={};te.layers.set(1);for(let t of qd)e[t]=ee[t].visible,ee[t].visible=!0;Rn.compile(Ze,te),Rn.render(Ze,te);for(let t of qd)ee[t].visible=e[t];te.layers.mask=n};var{sin:__,cos:b_,PI:Va,exp:w_,abs:gL,min:ME,max:xL}=Math,ge={third:null,thirdTo:0,tin:null,lid:0,lidTo:0,boots:null,wire:null,cut:!1},Zd=(n,e)=>gn({tex:ms(n),pic:!0,live:1,probe:e});function S_(n,e,t,i){let r=new Yn,s=.86,a=2.03,o=n*2.985,l=[.05,.16,.3],c=new ze(Dt(s+.16,a+.09),Zd(i,l));c.position.set(o,(a+.09)/2,e),c.rotation.y=-n*Va/2,Ze.add(c);let u=new ze(Dt(s,a),Zd(t,l));return u.position.set(-s/2,a/2,0),r.add(u),r.position.set(o-n*.012,0,e-n*s/2*-1),r.rotation.y=-n*Va/2,Ze.add(r),r.leaf=u,r.jamb=c,r.base=r.rotation.y,r}var TE=`float h(float p){return fract(sin(p*127.1)*43758.5);}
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
vec3 out_=mix(vec3(.40,.41,.31),sky,smoothstep(far-.03,far+.03,Q.y));out_=mix(trees,out_,smoothstep(near-.02,near+.03,Q.y));out_=mix(land,out_,smoothstep(.90,.95,Q.y+.03*f2(Q*vec2(40.,9.))));out_=mix(out_,vec3(dot(out_,vec3(.33)))*vec3(.42,.50,.58),rainy*.92);vec3 c=mix(vec3(.004,.006,.010),out_,day);c+=a*(vec3(.030,.040,.055)*max(1.-day,rainy*.9)+vec3(.35,.44,.6)*flash);c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}`;function M_(n,e,t,i,r){let a=[],o=[],l=[],c=[];for(let h=0;h<=28;h++){let d=h/28*2*Va;for(let p of[0,e])a.push(__(d)*n,p,b_(d)*n),o.push(__(d),0,b_(d)),l.push(h/28,p/e);if(h){let p=h*2;c.push(p-2,p,p-1,p-1,p,p+1)}}let u=h=>new Float32Array(h),f=new ze(ii(u(a),u(o),u(l),new Uint8Array(a.length/3*4).fill(255),new Uint16Array(c)),Zd(t,i));if(r){let h=new ze(Dt(n*2,n*2),Zd(r,i));h.rotation.x=-Va/2,h.position.y=e*.84,f.add(h),f.top=h}return f}function T_(){ge.third=S_(-1,1.36,f0(!0),d0()),S_(1,1.46,f0(!1),d0());let n=new ze(Dt(.86,2.03),wn(TE));n.position.set(-2.976,1.015,1.36),n.rotation.y=Va/2,n.visible=!1,Ze.add(n),ge.out=n,ge.sun=new ze(Dt(2.3,1.5),wn("uniform float k;void main(){vec2 q=T;float s=(q.y-.5)*1.5+(q.x-.0)*-.35;float a=smoothstep(.42,.36,abs(s))*smoothstep(1.,.55,q.x)*smoothstep(0.,.03,q.x);o=vec4(vec3(1.,.80,.46)*a*k*.16,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,blending:ls})),ge.sun.rotation.x=-Va/2,ge.sun.position.set(-1.8,.012,1.36),ge.sun.renderOrder=2,ge.sun.visible=!1,Ze.add(ge.sun);let e=ge.tin=M_(.068,.15,Ov(),[.1,.1,.35],zv());e.position.set(-.93,1.553,.42),e.rotation.y=-.95,Ze.add(e);let t=ge.lidMesh=M_(.07,.014,p0(),[.12,.1,.35],p0(!0));e.add(t),t.position.y=.148,ge.boots=new Yn;for(let[r,s]of[[0,.12],[.15,-.05]]){let a=new ze(ee.strayboot.geometry,gn({atlas:"C",live:1,out:!1,gain:.17,probe:[.1,.1,.3]}));a.position.set(r,0,0),a.rotation.y=1.45+s,ge.boots.add(a)}ge.boots.position.set(1.18,0,1.8),Ze.add(ge.boots),ge.boots.visible=!1,ge.stain=new ze(Dt(1.55,.66),wn(`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=(T-.5)*vec2(2.,2.);float d=length(q*vec2(.92,1.))+.38*(n(T*vec2(9.,4.))-.5)+.16*(n(T*vec2(31.,14.))-.5);float a=smoothstep(.98,.72,d);float rim=smoothstep(.70,.86,d)*a;vec3 r=reflect(normalize(P-eye),normalize(vec3(.05*(n(T*vec2(60.,26.))-.5),1.,.05*(n(T*vec2(52.,30.)+7.)-.5))));float s=pow(max(0.,dot(r,normalize(lampAt-P))),40.)*.5;o=vec4(vec3(.012,.014,.015)+s*lamp*.06,a*(.50+.22*rim));}`,null,{transparent:!0,depthWrite:!1})),ge.stain.rotation.x=-Va/2,ge.stain.position.set(2.02,.578,2.52),ge.stain.renderOrder=2,ge.stain.visible=!1,Ze.add(ge.stain);let i=[[1.8,.775,.16],[1.86,.79,.03],[1.86,.05,.025],[1.1,.045,.022],[.52,.045,.022],[.46,.02,.03],[.4,.012,-.05]];ge.wire=new Yn;for(let r=1;r<i.length;r++){let s=K(...i[r-1]),a=K(...i[r]),o=a.clone().sub(s),l=Wr([[0,0,0],[0,o.length(),0]],.0052,[70,66,60]);l.position.copy(s),l.quaternion.setFromUnitVectors(K(0,1,0),o.normalize()),ge.wire.add(l)}Ze.add(ge.wire),ge.shade=new ze(Dt(1.7,2.05),wn("uniform float k;float mn(float a,float b,float r){float h=clamp(.5+.5*(b-a)/r,0.,1.);return mix(b,a,h)-r*h*(1.-h);}void main(){vec2 q=vec2((T.x-.5)*1.7,T.y*2.05);float h=(length((q-vec2(.022,1.575))*vec2(1.22,.94))-.108);float n=max(abs(q.x-.008)-.058,abs(q.y-1.44)-.07);float w=mix(.190,.225,smoothstep(1.36,1.15,q.y))-.05*smoothstep(1.0,.75,q.y);vec2 t=abs(q-vec2(0.,.70))-vec2(w-.07,.66-.07);float b=length(max(t,0.))+min(max(t.x,t.y),0.)-.07;float d=mn(mn(h,n,.05),b,.07);float s=.040+.030*smoothstep(1.5,.2,q.y);o=vec4(vec3(.004,.006,.010),smoothstep(s,-s,d)*k*smoothstep(.0,.25,T.y));}",{k:{value:0}},{transparent:!0,depthWrite:!1})),ge.shade.position.set(-2.955,1.03,1.3),ge.shade.rotation.y=Va/2,ge.shade.visible=!1,Ze.add(ge.shade),ge.drop=new ze(Dt(.006,.02),wn("void main(){float d=length((T-.5)*vec2(2.,2.));o=vec4(vec3(.62,.66,.66)*smoothstep(1.,.3,d)*.8,1.);}",{},{transparent:!0,depthWrite:!1,blending:ls})),ge.drop.visible=!1,Ze.add(ge.drop)}function pg(){Object.assign(ge,{thirdTo:0,lidTo:0,lid:0,cut:!1,falling:null}),ge.third.rotation.y=ge.third.base,ge.third.k=0,ge.out.visible=!1,ge.wire.visible=!0,ge.drop.visible=!1,ge.shade.on=!1,ge.boots.visible=!1,ge.tin.visible=!0,ge.stain.visible=!1}var A_=(n,e,t)=>{ge.falling={at:n.clone(),v:0,y:e,done:t}};function E_(n,e){if(!ge.third)return;let t=ge.third;t.k=(t.k||0)+(ge.thirdTo-(t.k||0))*(1-w_(-n*2.2)),t.rotation.y=t.base+t.k*1.75,ge.out.visible=t.k>.01;let i=Ne.dawn.value>.95?t.k:0;ge.sun.visible=i>.02,ge.sun.material.uniforms.k.value=i,ge.lid+=(ge.lidTo-ge.lid)*(1-w_(-n*7)),ge.lidMesh.position.set(.1*ge.lid,.143+.1*ge.lid,.1*ge.lid),ge.lidMesh.rotation.z=-.9*ge.lid,ge.lidMesh.visible=ge.lid<.8;let r=ME(1,Ne.flash.value*(pe.sway?2.2:3.6));ge.shade.visible=!!ge.shade.on&&r>.02,ge.shade.material.uniforms.k.value=r*.76;let s=ge.falling;s&&(s.v+=9.8*n,s.at.y-=s.v*n,ge.drop.visible=!0,ge.drop.position.copy(s.at),ge.drop.quaternion.copy(e.quaternion),s.at.y<=s.y&&(ge.falling=null,ge.drop.visible=!1,s.done?.()))}var{atan2:Wo,hypot:$d,max:vg,min:yg,abs:_g,exp:ra,sin:Dh,PI:sa,random:AE}=Math,R_=(n,e,t)=>vg(e,yg(t,n)),Kd=n=>(n%=2*sa,n>sa?n-2*sa:n<-sa?n+2*sa:n),D={state:"gone",x:0,z:0,yaw:0,eyes:1,lids:0,follow:!0,boy:!1,voice:null,mouth:0,turned:0,turn:0,unseen:0,ok:!1,at:K(0,0,0)},aa,Ha,jd=()=>Bt.on&&nn.ok,kh=K(.21935,.70285,.2398),gg=Wo(.727,.687);async function C_(){let n=await Yd("sit");n.traverse(t=>{t.layers.set(0),t.frustumCulled=!1});let e=n.material;return delete e.defines.HUT,delete e.defines.HFIG,e.defines.BUNKED=1,e.uniforms.live.value=1,e.uniforms.probe.value.set(.1,.1,.42),e.needsUpdate=!0,n.visible=!1,Ze.add(n),n}async function qo(){if(D.ok)return!0;await Zl(),aa=await C_(),Ha=await C_();let n=Ha.geometry,e=n.attributes.position,t=n.index.array,i=[];for(let r=0;r<t.length;r+=3){let s=(e.getY(t[r])+e.getY(t[r+1])+e.getY(t[r+2]))/3,a=$d(e.getX(t[r])-.17,e.getY(t[r])-.7,e.getZ(t[r])-.19);s>.585&&a<.25&&i.push(t[r],t[r+1],t[r+2])}return n.setIndex(EE(e,i)),Ha.children.forEach(r=>{r.visible=!1}),D.ok=!0}function EE(n,e){let t=new Map,i=[],r=u=>{let f=[n.getX(u),n.getY(u),n.getZ(u)].map(h=>Math.round(h*2e3)).join();return t.has(f)||(t.set(f,i.length),i.push(i.length)),t.get(f)},s=u=>{for(;i[u]!==u;)u=i[u]=i[i[u]];return u},a=e.map(r);for(let u=0;u<a.length;u+=3)i[s(a[u])]=s(a[u+1]),i[s(a[u+1])]=s(a[u+2]);let o=0,l=9;for(let u=0;u<e.length;u++){let f=$d(n.getX(e[u])-kh.x,n.getY(e[u])-kh.y,n.getZ(e[u])-kh.z);f<l&&(l=f,o=s(a[u]))}let c=[];for(let u=0;u<e.length;u+=3)s(a[u])===o&&c.push(e[u],e[u+1],e[u+2]);return c}var RE=new Mt,CE=new Mt,IE=new Mt,PE=K(2.6,.775,2.49);function LE(n){let e=K(.684,.092,-.724).normalize(),t=K(.727,0,.687).cross(e).normalize(),i=e.clone().cross(t),r=K(-.16-.3*n,.98-.62*n,-.1-.8*n).normalize(),s=K(1,.2,0),a=s.cross(r).normalize(),o=r.clone().cross(a).normalize();D.pillow={m:IE.makeBasis(a,o,r),at:PE},Ha.quaternion.setFromRotationMatrix(CE.makeBasis(a,o,r).multiply(RE.makeBasis(e,t,i).invert())),Ha.position.set(2.6,.775,2.49).sub(kh.clone().applyQuaternion(Ha.quaternion))}function DE(){let n=D.state,e=ee.ravishape;ee.ravicover.visible=ee.kitbag.visible=!1,e.visible=n==="lie",ee.ravioff.visible=n!=="lie",ge.stain.visible=n!=="lie",n==="lie"&&(Na(e,.235),e.scale.y=.8,e.position.y=.51)}function sn(n,e={}){Object.assign(D,{state:n,mark:null,ease:0,air:null,boy:!1,follow:!0,eyes:1,turned:0,stare:0,rub:0,gain:.5,bright:0},n==="sit"?{x:1.55,z:1.88}:n==="lie"?{x:2.6,z:2.5}:{},e),D.lids=1-D.eyes,D.turn=D.turned,D.ok&&(DE(),n==="sit"&&(aa.rotation.y=D.yaw=Wo(te.position.x-D.x,te.position.z-D.z)-gg,D.face=D.yaw+gg),n==="stand"&&e.yaw==null&&(D.yaw=xg())),ge.boots.visible=n==="lie",D.unseen=0,Qd(0)}var AL=K(0,0,0),_i={k:0,was:-1};function kE(n){let e=ee.ravishape,t=e.geometry,i=t.attributes.position;if(!_i.i){_i.i=[],e.updateMatrixWorld();let u=K(0,0,0);for(let f=0;f<i.count;f++){u.fromBufferAttribute(i,f).applyMatrix4(e.matrixWorld);let h=(u.x-2.18)/.26,d=(u.z-2.52)/.24,p=ra(-(h*h+d*d))*yg(1,vg(0,(u.y-.56)/.1));p>.03&&_i.i.push([f,i.getX(f),i.getY(f),i.getZ(f),p])}}let r=D.air==null?null:D.time-D.air,s=5.3,a=r==null?0:r%s/s,o=r==null?_i.hold??.35:a<.38?.5-.5*Math.cos(a/.38*sa):.5+.5*Math.cos((a-.38)/.62*sa);if(_i.k+=(o-_i.k)*(1-ra(-n*(r==null?7:9))),r!=null&&(_i.hold=_i.k),_g(_i.k-_i.was)<.002)return;_i.was=_i.k;let l=t.attributes.normal,c=.034*_i.k;for(let[u,f,h,d,p]of _i.i)i.setXYZ(u,f,h+c*p,d);i.needsUpdate=!0,e.rotation.z=.0016*(_i.k-.5)}var xg=()=>Wo(te.position.x-D.x,te.position.z-D.z);D.breathK=()=>_i.k;var jn=()=>D.state==="stand"?K(D.x+Dh(D.yaw)*.1,D.boy?1.5:jd()?1.56:1.45,D.z+Math.cos(D.yaw)*.1):D.state==="sit"&&jd()?K(D.x-.1,1.235,D.z):D.state==="sit"?(aa.updateMatrixWorld(),kh.clone().applyMatrix4(aa.matrixWorld)):K(2.6,.82,2.49),mg=new H,Jd=new H;function Jt(n=1.12){if(D.state==="gone")return!1;mg.set(0,0,-1).applyQuaternion(te.quaternion);let e=jn();Jd.copy(e).sub(te.position);let t=Jd.length(),i=Math.atan(.42/t),r=Math.atan(Math.tan(te.fov*sa/360)*te.aspect);return _g(Kd(Wo(Jd.x,Jd.z)-Wo(mg.x,mg.z)))<r*n+i}function Qd(n){if(!D.ok||_.stay)return;let e=D.state;D.unseen=Jt()?0:D.unseen+n,D.time=(D.time||0)+n,aa.visible=e==="sit"&&!jd(),Ha.visible=e==="lie"&&!jd(),Be.ravi.on=e==="stand"&&!D.boy,Be.it.on=e==="stand"&&D.boy,!D.stare&&D.eyes&&D.time>(D.blinkAt||0)&&(D.blinkAt=D.time+2.4+AE()*3.5);let t=D.stare?9:D.time-(D.blinkAt||0)+.2,i=t>0&&t<.2?Dh(t/.2*sa):0;e==="lie"&&kE(n),D.lids+=(1-D.eyes-D.lids)*(1-ra(-n*9));let r=D.voice?.energy?.()||0;if(D.mouth+=(r-D.mouth)*(1-ra(-n*(r>D.mouth?32:14))),e==="sit"||e==="lie"){let s=(e==="sit"?aa:Ha).material.uniforms,a=s.expression.value;if(a[0]=D.lidsNow=vg(D.lids,i),a[1]=D.mouth,a[2]=.12*D.mouth,a[3]=0,e==="sit"){aa.position.set(D.x,.565,D.z);let o=D.follow?Kd(xg()-gg-aa.rotation.y):0;_g(o)>.75&&(aa.rotation.y+=(o-Math.sign(o)*.75)*(1-ra(-n*1.2)));let l=jn(),c=Wo(te.position.y-l.y,$d(te.position.x-l.x,te.position.z-l.z)),u=s.gaze.value,f=n?1-ra(-n*(D.stare?7:2.6)):1;u[0]+=(R_(D.follow?o:D.glance||0,-.8,.8)-u[0])*f,u[1]+=(R_(D.follow?-c*.8:.22,-.4,.4)+.05*D.mouth-u[1])*f,s.gesture.value[0]=-.62+.02*Dh(D.time*1.3),s.gesture.value[2]=.02*Dh(D.time*.9)}else D.turn+=(D.turned-D.turn)*(1-ra(-n*2)),LE(D.turn)}if(e==="stand"){if(D.to){let a=D.to[0]-D.x,o=D.to[1]-D.z,l=$d(a,o),c=yg(l,n*(D.speed||.55));l>.01?(D.x+=a/l*c,D.z+=o/l*c,D.stride=(D.stride||0)+c,D.yaw+=Kd(Wo(a,o)-D.yaw)*(1-ra(-n*6)),D.stride>.42&&(D.stride=0,D.onStep?.())):(D.to=null,D.arrived?.())}else D.follow&&(D.yaw+=Kd(xg()-D.yaw)*(1-ra(-n*(D.stare?5:1.6))));let s=D.boy?Be.it:Be.ravi;Object.assign(s,{x:D.x,z:D.z,yaw:D.yaw,y:D.y||0,lit:1,warm:0,rx:(D.stoop||0)*Math.cos(D.yaw),rz:-(D.stoop||0)*Dh(D.yaw),gain:D.boy?D.bright||.24:D.gain||.5})}}function Ga(){Object.assign(D,{state:"gone",mark:null,ease:0,to:null,voice:null,stare:0,rub:0,boy:!1,stoop:0}),D.ok&&Qd(0)}var jl=(n,e,t=.55)=>new Promise(i=>{D.speed=t,D.to=[n,e],D.arrived=()=>{D.arrived=null,i()}});var I_={h_light:"Eh, Lee. Got light or not?",y_phone:"That thing still works?",h_phone:"Still working lah. One wire, straight to our bunk. Tonight who got to answer? You and me, idiot.",y_gun:"That gun damn heavy, you know.",h_stupid:"Who ask you to take my turn? Stupid.",h_thanks:"Thanks, bro.",h_sunday:"Sunday come my house. My mum\u2019s cooking. You wash the plates.",h_door:"Eh. You know why our bunk got three doors?",y_dont:"Don\u2019t start.",h_last:"Last time got one recruit. Rahim. Same march as us. Sergeant asked, Rahim here or not? Somebody shouted, here!",y_then:"Then?",h_found:"Next morning they found him. In this drain. Until now nobody knows who shouted.",y_look:"That night nobody go and look for him?",h_look:"Look for what? Everybody\u2019s here, what. They say he still calls for help from the range.",h_face:"Then you go out and find him. And somebody else comes back, wearing your face.",y_who:"Who told you all this rubbish?",h_batch:"Last batch lah.",y_third:"Then the third door?",h_third:"For him lah. In case he follows us in.",y_shut:"Can shut up or not.",y_people:"Eh. Got people.",h_where:"Where? You need glasses lah.",y_plank:"That plank cracked just now, you know. Go round by the range road?",h_twenty:"Twenty minutes. Sergeant counts us in five. One by one should be okay lah.",y_first:"Then you go first. Before it breaks.",h_first:"You go first.",y_you:"You.",h_draw:"Aiyah, draw lah. I break one match. Long one goes first.",h_lucky:"Wah, lucky.",s_run:"Lightning! Everybody, back to the bunk! Run!",h_lee1:"Lee!",h_lee2:"LEE!",s_count:"Five. Six. Seven.",s_here:"Lee! Your buddy here or not?",y_here:"He\u2019s here, Sergeant!",s_eight:"Eight! Go, go, go!",s_tan:"Tan.",s_lim:"Lim.",s_wee:"Wee.",s_hafiz:"Hafiz.",s_kumar:"Kumar.",s_goh:"Goh.",s_lee:"Lee.",s_ravi:"Ravi.",s_ravi2:"Ravi?",r_tan:"Here, Sergeant.",r_lim:"Here, Sergeant.",r_wee:"Here, Sergeant.",r_hafiz:"Here, Sergeant.",r_kumar:"Here, Sergeant.",r_goh:"Here, Sergeant.",present:"Here, Sergeant.",r_ravi:"Here, Sergeant.",s_correct:"Eight. Correct.",s_watch:"Lee. Ravi. You two watch the phone tonight.",y_heard:"I heard you shout just now. I should have waited.",i_relax:"Relax lah.",y_scold:"You can scold me, you know.",i_thanks:"Thanks, bro.",i_looking:"Looking for what?",i_keep:"Why you keep looking at me?",y_tart:"Last one. You want?",i_tart:"You eat lah. My stomach pain.",y_shoulder:"Shoulder still pain?",i_pain:"Pain.",i_eyes:"Eh! My eyes!",i_fell:"I fell in, what.",i_touch:"Don\u2019t touch that.",i_take:"You sleep lah. I take.",i_every:"Bunk 44. Everybody\u2019s here.",y_whowas:"Who was it?",i_wrong:"Wrong number.",i_wrong2:"Wrong number again. Sleep lah.",y_bunk:"Bunk 44.",p_lee:"Lee? Lee! Come out here, faster! Bring the medic! It\u2019s Ravi! I\u2019m at the hut!",p_leg:"My leg kena trapped. I just got out. Lee, got a lot of blood.",i_who:"Who is it?",y_hes:"He says he\u2019s you.",i_dont:"Don\u2019t listen to him.",y_why:"Why?",i_forgot:"You forgot already? He still calls for help from the range. You send Sergeant out there, the one who comes back won\u2019t be Sergeant.",p_who:"Who\u2019s that?",p_voice:"Lee. That\u2019s my voice.",p_notme:"Lee, that\u2019s not me!",i_good:"See? He\u2019s good, right?",q_sun:"What are we doing on Sunday?",p_sun:"My house! You wash the plates!",i_sun:"My mum\u2019s cooking. You wash the plates.",q_gun:"Who carried the gun today?",p_gun:"You!",i_gun:"You lah. My turn, but you carried.",q_plank:"What happened at the plank?",p_plank:"It broke. I shouted for you.",i_plank:"I fell in. I climbed out. You never even wait for me.",q_sho:"Which shoulder?",p_sho:"Right lah!",i_sho:"Left.",y_sho:"Since when left?",i_sho2:"Both pain lah. Carry so much stuff today.",q_tart:"Who gets the last tart?",p_tart:"Me! You touch my tart, you die!",i_tart2:"You eat lah.",y_tart2:"You always fight me for it.",i_tart3:"I told you already. My stomach pain.",q_match:"Where\u2019s your match?",i_match:"The short one? Drop already, in the water.",p_match:"In my pocket.",p_long:"It\u2019s long.",y_cannot:"Cannot be. I pulled the long one.",p_both:"Both also long. I never broke any. You carried my gun the whole day. If I say you go first, you sure don\u2019t want.",y_both:"He says both matches were long.",i_how:"How would he know that?",y_how:"How would you not know?",i_please:"Don\u2019t tell Sergeant. Please. I don\u2019t want to go out again.",p_nomore:"Lee. No more questions. Please.",p_listen:"Lee. Listen to me.",i_listen:"Lee. Listen to me.",p_down:"Don\u2019t put down.",i_down:"Put down.",p_still:"Lee? You still there?",i_sleep:"Good. Sleep.",p_weak:"Lee. I blacked out.",p_weak2:"Never mind if you don\u2019t believe me. Just don\u2019t put down, can?",p_let1:"Lee. It\u2019s Ravi. I\u2019m at the hut. Got a lot of blood.",p_let2:"Just now, the one who answered. That\u2019s not me. Don\u2019t put down, can?",y_wake:"Everybody wake up! Hafiz, get Sergeant and the medic! Somebody\u2019s bleeding at the range hut!",t_who:"Who? Everybody\u2019s here, what.",p_tell:"Lee. When Sergeant counted, what did you tell him?",y_said:"I said you\u2019re here. I heard you shout. I still said you\u2019re here.",p_lee3:"Lee.",y_what:"What?",p_story:"The story I told you just now.",p_rahim:"That\u2019s what happened to Rahim.",y_ravi:"Ravi? Ravi?",s_medic:"Medic, start the Land Rover! Range road, all the way round!",s_who:"Who\u2019s out there?",i_nobody:"Nobody, Sergeant. He had a bad dream.",s_first:"Lee. At the track. You looked first, or you said first?",y_said2:"I said first, Sergeant. Then I looked.",y_nothere:"He\u2019s not here. He\u2019s at the hut.",a_came:"You said he\u2019s here. So I came.",a_out:"Don\u2019t make me go out again. It\u2019s so cold.",a_nobody:"Nobody came back for me.",s_rahim:"Rahim.",s_know:"I know. I was supposed to.",s_wait:"Rahim. Wait for me.",s_stay:"Hafiz, stay on the phone, keep Ravi talking! Lee, with me!",m_eat:"Lee, eat more. You so skinny.",y_wash:"Auntie, later I wash.",m_wah:"Wah. Since when you so hardworking?",y_promise:"Ravi made me promise.",m_quiet:"This boy, ah. Since yesterday come home, so quiet.",m_nice:"Boy. Nice or not?",i_cooking:"Relax lah. My mum\u2019s cooking.",s_opened:"They opened the range just now. They found Ravi in the hut. The phone was still in his hand.",s_died:"The medic thinks he died early Saturday morning.",s_counted:"I counted him myself. I saw his face.",s_call:"Lee. Who did he call?",s_go:"Lee, you know the way. Go! I\u2019m right behind you.",z_talk:"Ravi. Ravi, talk to me.",z_stay:"Ravi. Don\u2019t sleep. They\u2019re coming.",z_late:"Ravi? Ravi, can you hear me?",s_back:"I came back.",s_where:"Where\u2019s his buddy?",y_call:"Ravi!",r_slow:"Damn slow, you all.",y_sorry:"Sorry, bro. I heard you. I heard you both times.",r_later:"Later then I scold you.",s_there:"Lee! He\u2019s there or not?",y_sure:"He\u2019s here, Sergeant.",y_broke:"You said you broke it.",r_carry:"You carried my gun the whole day. If I say you go first, you sure don\u2019t want.",d_hold:"Hold his hand! Keep him awake!",d_lift:"Okay. One, two, three. Lift.",r_plates:"You wash the plates. All the plates.",s_eh:"Eh.",s_together:"This time we go back together.",y_hosp:"In hospital, Sergeant.",s_seven:"Seven present. One in hospital. All accounted for.",s_rec:"Recruit Rahim.",s_rec2:"Recruit Rahim.",a_here:"Here, Sergeant.",s_nine:"Nine years ago, it was me who shouted. You were my buddy. I thought you were right behind me.",s_bed:"Then I saw your bed. Empty. I should have told them. Every hour it got harder to say.",s_batch:"Every batch tells your story. I never said it was me.",s_sorry:"Sorry, bro.",a_home:"Can go home already?",s_can:"Can.",s_shout:"Rahim. It was me who shouted. I thought you were right behind me. Sorry, bro.",y_sorry2:"Sorry, bro.",r_stupid:"Stupid."};var Ts=[1.95,.75,2.55],Xo=[1.72,.88,.24],ep=0,oa=()=>ce.now>=ep,P_=()=>{ep=0};async function On(n,e,t,i=.3){for(;!oa();)await Xe(oa);let r=G(n,t),s=r.len||1.5;return ep=ce.now+s+i,Ot(I_[n],e,s+.7),r}var jt=async(n,e=.3)=>{let t=await On(n,"You",{via:"head",g:1,wet:.35},e);await k(t.len+e)},pt=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await On(n,"Sergeant",{at:e,g:2.3,wet:.8,...i},t);await k(r.len+t)};async function bg(n,e=.5,t={}){if(!_.held)return!1;let i=await On(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!_.held)return i.stop(),!1;let r=await Xe(()=>!_.held,i.len+e);return r&&(i.stop(),ep=ce.now),!r}async function L_(n,e,t){for(await k(Math.random()*3);;)if(t()){let i=G("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});y.breaths.push(i),await k(i.len+.3+Math.random()*1.4)}else await k(.4)}var D_=()=>{for(let n of y.breaths)n.stop(.25);y.breaths=[]},br=async(n,e)=>{await k(n),e()};var et={on:!1,x:.1,y:1.45,z:-.7,k:0},Qi;function k_(n){Qi||(Qi=new ze(Dt(3.4,3.4),wn("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:ls})),Qi.frustumCulled=!1,Qi.visible=!1,Qi.layers.enable(1),Ze.add(Qi)),et.k+=((et.on?1:0)-et.k)*(1-Math.exp(-n*9)),Qi.visible=et.k>.01,Qi.visible&&(Qi.position.set(et.x,et.y,et.z),Qi.quaternion.copy(te.quaternion),Qi.material.uniforms.k.value=et.k*(.93+.07*Math.sin(ce.now*23)))}var N_=()=>{et.on=!1,et.k=0,Qi&&(Qi.visible=!1)};var Sr=(n,e,t)=>new H(n,e,t),NE=n=>Math.max(0,Math.min(1,n)),tc=n=>(n=NE(n),n*n*(3-2*n)),{hypot:WL}=Math,dt={bow:0,arm:0,aim:Sr(1,0,0),bowTo:0,armTo:0},Xa=Sr(.178,1.325,.005),Yo=Sr(.205,1.03,.015),np=Sr(.185,.84,.235),U_=Sr(0,1.425,.025),wr=null,tp=[-1,-1,9];function z_(){let n=ee.fig_it.geometry,e=n.attributes.position.array,t=n.attributes.normal.array,i=n.index.array,r=e.length/3,s=new Int32Array(r),a=new Map,o=[],l=v=>{for(;o[v]!==v;)v=o[v]=o[o[v]];return v};for(let v=0;v<r;v++){let m=[0,1,2].map(g=>Math.round(e[v*3+g]*1e4)).join();a.has(m)||(a.set(m,o.length),o.push(o.length)),s[v]=a.get(m)}let c=1.195;for(let v=0;v<i.length;v+=3){let m=[i[v],i[v+1],i[v+2]];m.some(g=>e[g*3+1]>c)||(o[l(s[m[0]])]=l(s[m[1]]),o[l(s[m[1]])]=l(s[m[2]]))}let u=new Set;for(let v=0;v<r;v++)(e[v*3]>.1&&e[v*3+2]>.24&&e[v*3+1]>.7&&e[v*3+1]<.95||e[v*3]>.206&&e[v*3+1]<1.1)&&u.add(l(s[v]));for(let v of[...u])for(let m=0;m<r;m++)if(l(s[m])===v&&e[m*3]<0){u.delete(v);break}let f=new Float32Array(r),h=new Float32Array(r),d=new Float32Array(r),p=0;for(let v=0;v<r;v++){let m=e[v*3],g=e[v*3+1],S=e[v*3+2];if(g<=c+.001){if(u.has(l(s[v]))){f[v]=1,p++;let C=(m-Yo.x)*(np.x-Xa.x)+(g-Yo.y)*(np.y-Xa.y)+(S-Yo.z)*(np.z-Xa.z);h[v]=tc(C/.33/.16+.5)}}else g<1.42&&m>.08&&(f[v]=tc((m-.112)/.055)*tc((1.415-g)/.11));d[v]=tc((g-1.395)/.075)*tc((.135-Math.abs(m))/.03)}wr={p:e.slice(),n:t.slice(),a:f,f:h,b:d,c:r,count:p,stride:n.attributes.normal.itemSize}}var Ql=new Ht,Nh=new Ht,UE=new Ht,F_=new Ht,Wa=Sr(),qa=Sr(),ec=Sr(),O_=Sr();function ip(n){wr||z_();let e=dt.aim.x+dt.aim.y*3+dt.aim.z*7;if(!n&&Math.abs(dt.bow-tp[0])<.001&&Math.abs(dt.arm-tp[1])<.001&&(Math.abs(e-tp[2])<.001||dt.arm<.001))return;tp=[dt.bow,dt.arm,e];let t=ee.fig_it.geometry,i=t.attributes.position,r=t.attributes.normal,s=i.array,a=r.array,{a:o,f:l,b:c,c:u,stride:f}=wr,h=dt.aim.clone().normalize(),d=tc(dt.arm);Ql.setFromUnitVectors(Yo.clone().sub(Xa).normalize(),h),Ql.slerpQuaternions(F_,Ql.clone(),d),Nh.setFromUnitVectors(np.clone().sub(Yo).normalize(),h),Nh.slerpQuaternions(F_,Nh.clone(),d),O_.copy(Yo).sub(Xa).applyQuaternion(Ql).add(Xa),UE.setFromAxisAngle(Sr(1,0,0),.78*dt.bow);for(let p=0;p<u;p++){let v=p*3,m=p*f;if(!o[p]&&!c[p])continue;if(Wa.set(wr.p[v],wr.p[v+1],wr.p[v+2]),qa.set(wr.n[m],wr.n[m+1],wr.n[m+2]),o[p]){let S=Wa.clone(),C=qa.clone();ec.copy(S).sub(Xa).applyQuaternion(Ql).add(Xa);let A=C.clone().applyQuaternion(Ql);l[p]&&(ec.lerp(S.clone().sub(Yo).applyQuaternion(Nh).add(O_),l[p]),A.lerp(C.clone().applyQuaternion(Nh),l[p])),Wa.lerp(ec,o[p]),qa.lerp(A,o[p])}c[p]&&(ec.copy(Wa).sub(U_).applyAxisAngle(Sr(1,0,0),.78*dt.bow*c[p]).add(U_),ec.z+=.012*dt.bow*c[p],Wa.copy(ec),qa.applyAxisAngle(Sr(1,0,0),.78*dt.bow*c[p])),s[v]=Wa.x,s[v+1]=Wa.y,s[v+2]=Wa.z;let g=127/(qa.length()||1);a[m]=qa.x*g,a[m+1]=qa.y*g,a[m+2]=qa.z*g}i.needsUpdate=r.needsUpdate=!0}function B_(n){dt.bow+=(dt.bowTo-dt.bow)*(1-Math.exp(-n*1.6)),dt.arm+=Math.max(-n*.6,Math.min(n*.34,dt.armTo-dt.arm)),ee.fig_it.visible&&ip()}function Zo(){dt.bow=dt.bowTo=dt.arm=dt.armTo=0,wr&&ip(!0)}var V_=()=>(wr||z_(),wr.count);var{random:ap,hypot:Mg,atan2:nc,sin:Za,cos:Uh,max:Ag,min:Eg,abs:FE,PI:X_}=Math,me={walk:!1,hold:!1,held:!1,step:0,on:!1},ci=[-.35,-3.3],Mr=K(.43,.4,.97),Tg=["road0","road1","road2","road3","road4","road5"];Object.assign(mt,{road0:{p:[-9.6,1.55,-5.3],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road1:{p:[-7.5,1.55,-5],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road2:{p:[-5.5,1.55,-4.75],at:[-.5,1.12,-3],look:[9,.9,1],hut:1},road3:{p:[-3.8,1.55,-4.5],at:[-.4,1.12,-3.2],look:[9,.9,1],hut:1},road4:{p:[-2.35,1.55,-4.2],at:[-.35,1.18,-3.28],look:[9,.9,1],hut:1},road5:{p:[-1.32,1.55,-3.92],at:[-.35,1.3,-3.3],look:[9,.9,1],hut:1},within:{p:[.55,1.42,-2.05],at:[.42,.62,1],look:[.9,.6,.6],hut:1},kneel:{p:[.66,.8,.1],at:[.42,.4,.98],look:[.7,.6,.6],hut:1,mid:[.95,1.2,-.9]},face:{p:[.52,.8,.27],at:[.43,.54,1],look:[.5,.4,.4],hut:1},palm:{p:[.55,.8,.4],at:[.548,.572,.64],look:[.3,.3,.3],hut:1,fov:44},other:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},outside:{p:[.62,1.45,-1.15],at:[-1.6,1.12,-3.9],look:[.7,.4,.4],hut:1},jeep:{p:[60,1.18,0],at:[60.05,1.1,-1.2],look:[.75,.3,.35],hut:1}});var OE=()=>M.on&&G("mud"+(me.foot=((me.foot||0)+1)%3),{at:[b.p.x,.05,b.p.z],g:.9}),Fh=async(n,e=.35)=>{let t=await On(n,"You",{via:"head",g:1},e);await k(t.len+e)},Y_=(n,e=!0)=>{_.flash=n,k(.1).then(()=>{_.flash=n*.7}),k(.22).then(()=>{_.flash=Ag(_.flash,n*.9)}),e&&G("thunder"+(ap()<.5?0:1),{at:[4,6,-14],g:.35+n*.3,delay:1.2-Eg(1,n)*.5,ref:6})},ic=(n,e,t=.9)=>{let i=b.yaw+b.ox;return Uh(i-nc(-(n-b.p.x),-(e-b.p.z)))>t},Ya=null;function Oh(n){let e=ee.staticD.geometry,t=e.attributes.position;if(!Ya){Ya={p:t.array.slice(),i:[]};for(let i=0;i<t.count;i++){let r=t.getX(i),s=t.getY(i),a=t.getZ(i);r>3.2&&r<5.1&&s>.012&&s<.085&&a>-2.56&&a<-1.94&&Ya.i.push(i)}}for(let i of Ya.i){let r=Ya.p[i*3],s=Ya.p[i*3+1],a=Ya.p[i*3+2];if(!n)t.setXYZ(i,r,s,a);else if(a>-2.255)t.setXYZ(i,4.9,-.6,-2.2);else{let l=r-4.98,c=s-.05;t.setXYZ(i,4.98+l*Uh(.62)-c*Za(.62),.05+l*Za(.62)+c*Uh(.62),a+.1*l)}}t.needsUpdate=!0}var Rg=n=>{_.torch=_.torchOn=n,M.own=n,M.beamTo=n?1.75:0;for(let e of[ee.torch,...ee.torch.children])n?e.layers.enable(1):e.layers.disable(1);_.leftHand?.layers[n?"enable":"disable"](1)},Cg=n=>{Object.assign(_.T,{lamp:0,corr:0,moon:.34,tube:0,spill:.16,amb:.85,...n}),Object.assign(_.L,_.T)};function Ig(n,e,t,i={}){Object.assign(Be.it,{on:!0,x:n,z:e,yaw:t,y:0,lit:1.3,warm:0,gain:.34,rx:0,rz:0,...i}),ee.fig_it.layers.enable(1)}var H_=()=>nc(b.p.x-Be.it.x,b.p.z-Be.it.z);async function rc(n,e){let t=Be.it.yaw,i=Math.atan2(Za(n-t),Uh(n-t));for(let r=0;r<e;r+=.03)Be.it.yaw=t+i*ft(r/e),await k(.03);Be.it.yaw=t+i}function zE(n){let e=n.clone().sub(K(Be.it.x,1.3,Be.it.z)).normalize(),t=Uh(Be.it.yaw),i=Za(Be.it.yaw);dt.aim.set(e.x*t-e.z*i,e.y,e.x*i+e.z*t)}var Z_=K(.47,.24,.98),Jo=()=>[.06,0,-.1].map(n=>he.at.clone().addScaledVector(he.arm,-n)),wg=(n,e,t)=>pe.assist||uh(e,t,n)<Eg(140,Ag(80,hh(n[0],.1)))?.001:null;Oa([{id:"onward",when:()=>M.on&&me.walk,hit:n=>{let e=n.direction,t=Be.it.x-b.p.x,i=Be.it.z-b.p.z;return(e.x*t+e.z*i)/(Mg(e.x,e.z)*Mg(t,i)||1)>.72?.5:null},tap:()=>{me.tapped=!0}},{id:"toRavi",when:()=>M.on&&me.see,hit:n=>kn(n,[.42,.35,.95,1.3,1.2,1.2]),tap:()=>{me.tapped=!0}},{id:"takeHand",exact:!0,when:()=>M.on&&me.take,hit:(n,e,t)=>wg([Z_],e,t),tap:()=>{me.tapped=!0}},{id:"holdHand",exact:!0,when:()=>M.on&&me.hold,hit:(n,e,t)=>wg(Jo(),e,t),grab:()=>(me.held=pe.assist?!me.held:!0,{move(){},up(){pe.assist||(me.held=!1)}})},{id:"openHand",exact:!0,when:()=>M.on&&me.open,hit:(n,e,t)=>wg(Jo(),e,t),tap:()=>{me.tapped=!0}},{id:"offHand",when:()=>M.on&&(me.take||me.open||me.hold&&!me.held),hit:()=>.9,tap:()=>{He(6),gy()}}]);async function BE(){let n=0;for(;me.on&&!me.found;){let e=y.late?"z_late":n++%3===2?"z_stay":"z_talk";if(!me.quiet){let t=Mg(b.p.x-.45,b.p.z-1);G(e,{at:[.45,.3,.95],g:2.2,ref:1.1,roll:.75,lp:2600,wet:.2}),t<7.5&&Ot(y.late?"Ravi? Ravi, can you hear me?":e==="z_stay"?"Ravi. Don\u2019t sleep. They\u2019re coming.":"Ravi. Ravi, talk to me.","Hafiz, from a telephone somewhere ahead",2.6,1)}await k(6.5+ap()*3)}}async function VE(){for(;me.on&&!me.beside;){let n=K(b.p.x+1,0,b.p.z-.3).sub(K(-.5,0,-3)).normalize(),e=b.p.clone().add(K(-3.1,0,-.55));et.x+=(e.x-et.x)*.03,et.z+=(e.z-et.z)*.03,et.y=1.42+.05*Za(ce.now*5),!me.looked&&me.step>0&&ic(et.x,et.z,.82)&&(me.looked=!0,Se("I looked behind me. This time, somebody really was there.",3)),await k(.03)}}async function J_(n=0){for(let t in me)delete me[t];Object.assign(me,{step:0,on:!0}),y.phase="rescue",y.busy=!0,Ne.shut.value<.9&&await zt(1,.6),wt(.35,.4),Je("fan",0,.2);let e=null;if($l().then(t=>{e=t?"yes":"no"}),YE(2),await xi(y.late?"0035":"0005",y.late?"The range road. Nobody was answering the phone.":"The range road. Hafiz was still on the phone with Ravi.",4),await Xe(()=>e,14),e!=="yes"){await Se("Sergeant found Ravi under the telephone.",3);return}Lh(),Ba(!0),Object.assign(M,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!1,torch:!1,morning:!1,stick:0,expo:2.7,medicOn:0}),Li("slump"),Cg(),Oh(!0),Zo(),_.stay=!0,tn(Tg[n]||Tg[0]),me.step=n,Ig(...ci,.25),dt.bow=dt.bowTo=1,Rg(!0),b.onStep=OE,Je("zinc",.12,.6),Je("water",1.2,.8),Je("rain",1.7,.8),Je("rainOut",1.2,.8),Je("night",.7,1),Object.assign(et,{on:!0,x:b.p.x-3,y:1.45,z:b.p.z-.6}),G("clack",{at:[-11.5,.8,-5.6],g:.9,rate:.7}),await zt(0,1.4),n||await pt("s_go",[et.x,1.55,et.z],.2,{g:2.4,ref:2.4}),BE(),VE(),n==="under"?(tn("road5"),me.beside=!0,await G_()):n==="match"?(_.point=K(.43,.5,1.05),tn("face"),Pg(!0),Li("sit"),M.brow=-.4,M.tilt=-.1,M.arm=-.5,me.beside=me.found=!0,et.on=!1,M.medicOn=.32,M.beamTo=.55,await Q_(),await eb()):n==="face"?(_.point=K(.43,.5,1.05),tn("kneel"),me.beside=me.found=!0,et.on=!1,M.beamTo=.6):n==="outside"||n==="jeep"?(me.beside=me.found=!0,Li("")):(await HE(),await GE(),await G_()),n==="outside"&&await tb(),n==="match"||(n==="outside"||n==="jeep"?await nb():y.late?await ZE():await qE()),me.on&&(me.on=!1,K_())}var K_=()=>{_.point=null,_.near=0,he.along=null,he.pinch=!1,M.offerAt=null,he.hold=null,he.on=!1,he.k=0,Rg(!1),Oh(!1),Zo(),ee.fig_it.layers.disable(1),Be.it.on=!1,_.stay=!1,et.on=!1,et.k=0,M.medicOn=M.medic=0,M.own=!1,Wn(),lp()},$_=()=>me.found?Mr.clone():K(ci[0],1.2,ci[1]),j_=()=>{me.on&&(me.on=!1,K_()),Ya&&Oh(!1)};async function HE(){let n=0;for(;;){me.walk=!0,me.tapped=!1;let e=ce.now;if(n||(n=1,k(.8).then(()=>{me.walk&&!me.tapped&&Un("Tap ahead to walk to the hut",K(ci[0],1.2,ci[1]),{first:0,words:1})})),Xe(()=>me.tapped||!me.on,11).then(i=>{!i&&me.walk&&ce.now-e>10.5&&(Un(me.step>2?"Tap him to go closer":"Tap ahead to walk to the hut",K(ci[0],1.2,ci[1]),{first:0,words:0}),ic(...ci,.6)||At(ci[0],1.15,ci[1],.7))}),await Xe(()=>me.tapped||!me.on,24),!me.on)return;me.walk=!1,kt(),me.step++;let t=Tg[me.step];if(me.step===5&&(b.breath=2.2,Zi(.22,1.5)),await xt(t,me.step===5?2.2:1.9),me.step===1&&(await k(.4),Y_(1.1),He(18),await k(.7),await Se("Somebody was standing beside the hut.",2.4)),me.step===2&&(G("tap",{at:[4.4,-.2,-2.2],g:.8,rate:.6}),Ot("(Wood, knocking against the side of the drain.)","",2.6,2)),me.step===3&&(wt(.75,1),await Se("He was standing where we\u2019d seen him the first time. I had to go past him.",3.6)),me.step===4&&(rc(H_(),3.6),Je("night",.1,1),await k(1.2),ic(Be.it.x,Be.it.z,.85)?await k(1.4):await Se("He didn\u2019t move.",1.8)),me.step===5)break}me.quiet=!0,wt(.35,.8),rc(H_(),1.6),At(ci[0],1.42,ci[1],1),G("drip",{at:[ci[0],1.4,ci[1]],g:1}),await k(1.4),G("drip",{at:[ci[0],1.4,ci[1]],g:1}),G("heart",{via:"head",g:.7}),await k(2.2)}async function GE(){me.beside=!0;let n=[b.p.x-.55,1.52,b.p.z-.62];for(let e=1;e<=20;e++)et.x+=(n[0]-et.x)*.16,et.z+=(n[2]-et.z)*.16,et.y=1.42,await k(.03);G("mud1",{at:[n[0],.1,n[2]],g:1}),await pt("s_back",n,1,{g:1.9}),Zi(0,2),dt.bowTo=.12,await rc(nc(n[0]-Be.it.x,n[2]-Be.it.z),2.2),await k(.8),await pt("s_where",n,.5,{g:1.9}),await k(1.6),await rc(nc(Mr.x-Be.it.x,Mr.z-Be.it.z)-1.35,1.5),zE(Mr),dt.armTo=1,G("cloth",{at:[Be.it.x,1.2,Be.it.z],g:.9}),He([12,60,24]),b.grab||At(.1,1.05,-2.6,.8),await k(3.4),me.quiet=!1,Un("Shine the torch where he\u2019s pointing",null,{words:.8,secs:7}),await Xe(()=>ic(Mr.x,Mr.z,.96),6),ic(Mr.x,Mr.z,.96)||At(Mr.x,.75,Mr.z,1),await k(.8),kt()}async function G_(){me.see=!0,me.tapped=!1,b.breath=1.6,y.late||await Fh("y_call",.1),Un("Tap to go to him",K(Mr.x,.72,Mr.z),{words:1.6}),await Xe(()=>me.tapped,9),me.see=!1,kt(),dt.armTo=0,await k(.9),await xt("within",1.5),wt(.8,1),Je("zinc",.9,1),Je("water",.4,1),me.found=!0,_.point=K(.42,.44,1.02),Object.assign(et,{on:!1}),M.medicAt.set(1.6,1.7,-2.4),M.medicAim.set(.42,.3,1),M.medicOn=.35,M.beamTo=.62,await xt("kneel",1.7),await Se(y.late?"Ravi was under the telephone. He was still holding it.":"Ravi. His eyes were closed.",2.6),me.take=!0,me.tapped=!1,Un("Tap his hand to take it",Z_,{words:1.6}),await Xe(()=>me.tapped,14),me.take=!1,kt(),G("cloth",{via:"head",g:.5}),pn(()=>({at:K(.47,.24,.98),up:K(0,1,.3),sx:.2,sy:-.4,sz:-.1}),"grip","m"),He(16),await k(1)}var op=async(n,e=.5,t={})=>{let i=await On(n,"Ravi",{at:[.44,.62,1],g:2,wet:.2,ref:1.2,face:!0,...t},e);M.voice=i,await k(i.len+e),M.voice=null},Sg=null;function WE(n){let e=ee.ravi_sit.geometry.attributes.position;if(!rp.cig){rp.cig=[];for(let t=0;t<e.count;t++){let i=e.getX(t),r=e.getY(t),s=e.getZ(t);t>=W_[0]&&t<=W_[1]&&rp.cig.push([t,i,r,s])}}for(let[t,i,r,s]of rp.cig)n?e.setXYZ(t,.27,.56,.38):e.setXYZ(t,i,r,s);e.needsUpdate=!0}var rp={},W_=[7448,7475];function Pg(n){WE(n);let e=ee.ravi_sit;Sg||={p:e.position.clone(),q:e.userData.q.clone(),y:e.userData.y},n?(e.position.set(.236,0,1.3),e.userData.y=-.04,e.userData.turn=1.8):(e.position.copy(Sg.p),e.userData.y=Sg.y,e.userData.turn=0)}async function qE(){Y_(1.6),await k(.05),Pg(!0),Li("sit"),M.brow=-.4,M.tilt=-.1,M.arm=-.5,M.nod=.25,Wn(),_.point=K(.43,.55,1.08),xt("face",.7),M.medicAt.set(1.7,1.5,-1.2),M.medicAim.set(.42,.55,1),M.medicOn=.32,M.beamTo=.55,await k(1.4),M.nod=0,M.smile=.35,await op("r_slow",.7),await Fh("y_sorry",.6),M.smile=.5,await op("r_later",.8),M.smile=.1;let n=[.6,1.6,-1.6];await pt("s_there",n,.1,{ref:2}),M.glance=-.3;let e=!1;k(7).then(()=>{e||pt("s_there",n,.1,{ref:2})}),await Jn([{t:"\u201CHe\u2019s here, Sergeant.\u201D",id:"here"}]),e=!0,M.glance=0,await Fh("y_sure",.5),await Se("This time I was sure.",2.4),await Q_(),await eb(),await tb(),await nb()}async function Q_(){let n=0,e=()=>K(-1,.1,0).transformDirection(te.matrixWorld),t=(r,s)=>r.addScaledVector(s,-r.dot(s)).normalize();M.offerAt=K(.425,.575,.7),Object.assign(he,{on:!0,k:1,open:0,bare:!1,pinch:!0,pull:[-.9,-.9],show:[!1,!1]}),me.roll=0,he.hold=()=>{let r=Ho(n,!0),s=r.arm;he.at.copy(r.at).addScaledVector(s,-.018),he.arm.copy(s),he.up.copy(t(K(0,1,0).lerp(K(-.25,.55,.8).transformDirection(te.matrixWorld),me.roll),s)),he.along=e()},_.point=he.at,G("cloth",{at:[.44,.5,.9],g:.5}),M.gaze=he.at;for(let r=1;r<=24;r++)n=ft(r/24),await k(.03);M.nod=.15,await Se("His other hand was shut.",2),xt("palm",1.3);for(let r=1;r<=22;r++)me.roll=ft(r/22),await k(.03);me.open=!0,me.tapped=!1,Un("Tap his hand to open it",()=>Jo()[0],{words:1.6}),await Xe(()=>me.tapped,14),me.open=!1,kt(),he.show=[!0,!1];for(let r=1;r<=26;r++)he.open=ft(r/26),await k(.03);He(14),G("tap",{g:.4,rate:1.8}),await Se("His match. The short one.",2.2),M.gaze=te.position,q_(!0),await k(2.2);let i=ic(he.head.x,he.head.z,.9);(y.knows||!i)&&await Se("It was as long as mine.",2.8),y.knows||(await Fh("y_broke",.5),M.nod=0,xt("face",1.2),_.point=K(.45,.55,1),_.near=.75,M.smile=.3,await op("r_carry",1)),M.nod=0,q_(!1);for(let r=25;r>=0;r--)he.open=ft(r/26),me.roll=ft(r/26),await k(.02);he.show=[!1,!1],he.pinch=!1,b.at==="palm"&&xt("face",1.1),M.gaze=null,_.point=K(.45,.5,1)}var q_=n=>{if(!n){M.stick=0,Wn();return}M.stick=1,pn(()=>{let e=he.along.clone(),t=K(0,1,0).transformDirection(te.matrixWorld),i=te.position.clone().sub(he.head).normalize();return M.at.copy(he.head).addScaledVector(t,-.022).addScaledVector(i,.014),M.base=M.at.clone().addScaledVector(e,-.046),{at:M.base.clone().addScaledVector(e,-.005),up:K(.5,.5,.8).transformDirection(te.matrixWorld),sx:.2,sy:-.46,sz:-.02}},"pinch","i")};async function eb(){G("mud0",{at:[1.2,.1,-1],g:1}),G("clack",{at:[1,.2,-.4],g:.8,rate:.7,delay:.5}),M.medicOn=.7;let n=[1.1,1,.1],e=async(h,d=.3)=>{let p=await On(h,"Medic",{at:n,g:1.9,wet:.4,ref:1.4},d);await k(p.len+d)};_.near=.75,me.hold=!0,me.held=!1;let t=()=>pe.assist?"Tap to hold Ravi\u2019s hand":"Press and hold Ravi\u2019s hand";Un(t(),()=>Jo()[0],{first:.2,words:.8});let i=0,r=0,s=ce.now,a=!1,o=0,l=0,c=0,u=ce.now,f=()=>pn(()=>({at:he.at.clone().addScaledVector(he.arm,-.05).add(K(0,.035,0)),up:K(0,1,.2),sx:.26,sy:-.42,sz:-.12}),"grip","m");for(;i<8.5&&me.on;){await k(.04);let h=ce.now,d=h-s;s=h,me.held?(a||(a=!0,r=h,f(),kt(),M.nod=0,M.brow=.3,He(14),o=0),i+=d,i>1.2&&l<1&&(l=1,Fh("q_sun",.2).then(async()=>{M.smile=.6,await op("r_plates",.3),M.smile=.2})),i>2.4&&l<2&&(l=2,G("drag",{at:[.6,.1,.5],g:1,rate:.9}),Ot("(The stretcher slides under him.)","",2.4,2)),i>6.2&&l<3&&(l=3,G("drag",{at:[.6,.1,.5],g:1,rate:.8}))):(a&&(a=!1,Wn(),He(10),h-r<.7&&!pe.assist&&Un("Keep holding his hand",()=>Jo()[0],{first:0,words:0})),o+=d,M.nod=Eg(.5,o*.22),M.brow=-.6,o>1.6&&h-c>6&&h-u>3&&(c=h,await e("d_hold",.1),s=ce.now,Un(t(),()=>Jo()[0],{first:0,words:0})),h-u>26&&i<1&&(me.held=!0))}kt(),await e("d_lift",.1),b.jolt=.5,G("grip",{at:[.5,.4,.8],g:.8}),He([20,40,60]),me.hold=!1,await zt(1,.9),Wn(),he.hold=null,he.on=!1,he.k=0,Ho(0),Pg(!1),Li("")}async function tb(){M.medicOn=0,M.medic=0,M.handset=!1,tn("outside"),wt(1,.8),Je("zinc",.7,.6),Je("water",.9,.8),Ig(...ci,-2.3),dt.bow=dt.bowTo=1,dt.arm=dt.armTo=0,Object.assign(et,{on:!0,x:-2.6,y:1.45,z:-4.3}),et.k=1,Cg({moon:.5}),M.beamTo=.9,await zt(0,1.2),await Se("They carried Ravi to the Land Rover. The boy was still standing in the rain.",3.4);let n=[-2.5,1.55,-4.2];await pt("s_rahim",n,1.1,{g:2,ref:2.2}),dt.bowTo=0,await k(1.8),await pt("s_together",n,1.2,{g:2,ref:2.2}),await rc(nc(-2.4-Be.it.x,-4.2-Be.it.z),1.6);let e=!1;(async()=>{for(let t=0;!e;t++)G("mud"+t%3,{at:[Be.it.x,.1,Be.it.z],g:.9}),await k(.62)})();for(let t=0;t<6.5;t+=.03)Be.it.x-=.03*.52,Be.it.z-=.03*.2,Be.it.y=.012*FE(Za(t*5)),t>2&&(et.x-=.03*.56,et.z-=.03*.2,et.y=1.45+.04*Za(t*5)),t>4.6&&!me.dark&&(me.dark=!0,zt(1,1.8)),await k(.03);e=!0,await k(.3)}var vn=null,sp="float h(float p){return fract(sin(p*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}";function XE(){vn=new Yn;let n=(t,i,r,s,a=0,o=0)=>(t.position.set(i,r,s),t.rotation.set(o,a,0),t.layers.set(1),t.frustumCulled=!1,vn.add(t),t);n(new ze(Dt(7,2.2),wn(sp+"uniform float pass,lx;void main(){float x=T.x*7.+time*5.5,y=T.y*2.2;float t=.75+.55*n(x*.9)+.25*n(x*2.7)+.10*n(x*7.);vec3 c=mix(vec3(.0016,.0026,.0030),vec3(.0058,.0085,.0125),smoothstep(t,t+.10,y));float r=T.x*430.+T.y*16.,k=floor(r);c+=vec3(.010,.013,.017)*(1.+7.*pass)*step(.80,h(k))*smoothstep(.5,.1,abs(fract(r)-.5))*(.3+.7*fract(T.y*1.3+time*(2.+h(k+3.))+h(k)));c+=vec3(1.,.72,.40)*pass*exp(-pow((T.x-lx)*3.2,2.)*3.)*(.006+.06*exp(-pow((T.y-.80)*4.,2.)));c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}",{pass:{value:0},lx:{value:.5}})),0,1.55,-2.1);let e=wn(sp+"uniform float pass;void main(){float f=.5+.5*n(P.x*9.+P.y*3.)+.2*n(P.y*21.);vec3 c=vec3(.020,.026,.016)*f*(.5+2.6*pass*max(0.,1.-abs(P.z+1.1)));o=vec4(grade(c*.42),1.);}",{pass:{value:0}});n(new ze(Dt(7,.75),e),0,.52,-1.98),n(new ze(Dt(7,1.2),e),0,2.62,-1.96);for(let t of[-1.18,1.18])n(new ze(Dt(.09,2.2),e),t,1.5,-1.95);vn.cloth=e,vn.view=vn.children[0].material,n(new ze(Dt(3.2,.46),wn(sp+"uniform float pass,wetk;void main(){vec2 q=(T-vec2(.5,.45))*vec2(5.2,1.7);float d=length(q)+.25*n(T.x*30.)+.12*n(T.y*40.+T.x*9.);float w=smoothstep(.95,.7,d)*wetk;vec3 c=vec3(.030,.034,.024)*(.6+.5*n(T.x*40.))*(.5+3.*pass);c=mix(c,vec3(.006),w*.8);float g=exp(-pow((T.x-.5)*7.,2.))*exp(-pow((T.y-.62)*4.5,2.))*(.45+.55*n(T.x*34.+3.*n(T.y*12.)));c+=w*g*mix(vec3(.10,.15,.22)*.30,vec3(1.,.80,.5)*.55,pass);o=vec4(grade(c*.42),1.);}",{pass:{value:0},wetk:{value:0}})),.05,.66,-1.38,0,-1.25),vn.seat=vn.children[vn.children.length-1].material,n(new ze(Dt(3.4,.62),wn(sp+"uniform float pass;void main(){float b=smoothstep(.0,.35,T.y)*smoothstep(1.,.7,T.y);vec3 c=vec3(.034,.040,.026)*(.4+.6*b)*(.7+.3*n(T.x*23.+n(T.y*9.)*2.))*(.5+2.6*pass);o=vec4(grade(c*.42),1.);}",{pass:{value:0}})),0,.6,-.86,0,-1.1),vn.bed=vn.children[vn.children.length-1].material,vn.position.set(60,0,0),Ze.add(vn)}async function YE(n){for(let e=0;e<n;e++)G("jeep",{via:"head",g:.8}),await k(3.7)}async function nb(){vn||XE(),vn.visible=!0,wt(.5,.6),Je("zinc",.4,.6),Je("water",0,.6),Rg(!1),M.beam=0,M.expo=2.6,Cg({moon:.2,spill:0,amb:.7}),et.on=!1,et.k=0,tn("jeep"),dt.bow=dt.bowTo=.15,Ig(60.05,-1.42,.9,{y:-.4,gain:.4,lit:.5});let n=!0,e=!1,t=0;(async()=>{for(;n;)G("jeep",{via:"head",g:.85}),await k(3.6)})(),(async()=>{for(;n;)b.shake=Ag(b.shake,.05+ap()*.07),await k(.35+ap()*.5)})();let i=s=>{for(let a of[vn.view,vn.cloth,vn.seat,vn.bed])a.uniforms.pass.value=s},r=async(s=1)=>{for(let a=0;a<=1;a+=.022)t=s*Za(a*X_)**2,i(t),vn.view.uniforms.lx.value=-.1+1.2*a,M.beamAt.set(58.7+2.7*a,1.75,-.55),M.beamAim.set(60.05,1.12,-1.42),M.beam=M.beamTo=t*.8,await k(.03);i(0),M.beam=M.beamTo=0};vn.seat.uniforms.wetk.value=0,await zt(0,1.2),Se("On the way back, nobody said anything.",3),await r(),await k(1.2),rc(1.6,3),await r(),await k(.6),await Se("The medical centre was past our bunk.",2.8),Be.it.on=!1,vn.seat.uniforms.wetk.value=1,G("drip",{at:[60,.6,-1.3],g:1}),await r(1.1),G("drip",{at:[60,.6,-1.3],g:1}),await Se("When I looked at him again, his seat was empty. And wet.",3.6),await zt(1,1.4),n=!1,vn.visible=!1,await k(.4)}async function ZE(){await Se("It was cold.",2.2),Je("night",.1,1),await pt("s_there",[.6,1.6,-1.6],.4,{ref:2}),await Jn([{t:"\u201CHe\u2019s here, Sergeant.\u201D",id:"here"}]),await k(1.4),await Se("I couldn\u2019t say it.",2.8),await Se("The medic held his wrist for a long time. Then he took off his cap.",4),Wn();let e=dg(!0),t=e?e.at.clone():K(.117,.112,1.107),i=e?e.arm.clone():K(.62,.42,.62).normalize(),r=K(0,1,0);r.addScaledVector(i,-r.dot(i)).normalize(),e&&Object.assign(mt.other,{p:[t.x-.1,.74,t.z-.46],at:[t.x-.055,t.y-.02,t.z-.05]});let s=X_*.94;if(e){let l=K(...mt.other.p).sub(t),c=l.addScaledVector(i,-l.dot(i)).normalize().negate();s=nc(K(0,0,0).crossVectors(r,c).dot(i),r.dot(c))}let a=l=>{he.arm.copy(i),he.at.copy(t).addScaledVector(i,-.018),he.up.copy(r).applyAxisAngle(i,l)},o=ee.ravi_slump.geometry;o.setDrawRange(0,o.parts[1]),Object.assign(he,{on:!0,k:1,open:0,bare:!1,hold:null,pull:[-.9,-.9],show:[!1,!1]}),a(0),M.beamTo=.5,xt("other",1.6),await Se("His other hand was shut.",2.6);for(let l=1;l<=26;l++)a(s*ft(l/26)),await k(.03);he.show=[!0,!1],me.open=!0,me.tapped=!1,Un("Tap his hand to open it",()=>Jo()[0],{words:1.6}),await Xe(()=>me.tapped,14),me.open=!1,kt();for(let l=1;l<=34;l++)he.open=ft(l/34),await k(.03);He(14),await k(.8),await Se("His match. It was as long as mine.",3.2),await Se("He never broke one. He wanted me to go first.",4),await zt(1,1.8),he.on=!1,he.k=0,dg(!1),o.setDrawRange(0,o.parts[0])}var{random:Bh,hypot:JE,min:Dg,max:zh,PI:KE,sin:kg,abs:Ng}=Math,ib=K(0,1,0),Ja=[.2,1,.15],Ve={};async function qn(n,e=.45,t={}){let i=await On(n,"Ravi",{at:Ve.voice||Ja,g:2.1,wet:.15,ref:1.2,face:!!M.pose,...t},e);M.voice=i,await k(i.len+e),M.voice=null}var Fi=async(n,e=.35)=>{let t=await On(n,"You",{via:"head",g:1},e);await k(t.len+e)},Ug=(n,e=!0)=>{_.flash=n,k(.1).then(()=>{_.flash=n*.75}),k(.22).then(()=>{_.flash=zh(_.flash,n*.9)}),e&&G("thunder"+(Bh()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},rb=n=>{Object.assign(_.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},Lg=()=>Go(-.068+.03*Ve.k,-.132+.007*Ve.k,-.43);function $E(){let n=()=>(Ve.lit?K(-.42,.9,-.05):K(-.92,.34,-.12)).normalize().transformDirection(te.matrixWorld);M.stick=1,pn(()=>{let e=M.at.clone().addScaledVector(n(),-.046);return M.base=e,{at:e,up:Ve.lit?K(.75,.55,.35).transformDirection(te.matrixWorld):K(-.3,1,.2),sx:Ve.lit?.44:.3,sy:Ve.lit?-.56:-.46,sz:Ve.lit?-.12:-.02}},"pinch","i")}var jE=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!Ve.strike||(i=zh(i,Math.hypot(s-n.x0,a-n.y0)/e),Ve.k=.8-1.65*Rt(i),!r&&i>.18&&(r=!0,G("strike",{at:[.95,.95,.45],g:1,rate:.95+Bh()*.1}),He(10)),i>=1&&(t=!0,Ve.struck=!0))},up(s){if(!(t||!Ve.strike)){if(Ve.k=.8,pe.assist&&!s?.cancelled){t=!0,r||G("strike",{at:[.95,.95,.45],g:1}),Ve.struck=!0;return}s?.cancelled||!r||(Ve.tries++,M.flame=.95,He(12),si("Swipe farther across the box",1/0))}}}};Oa([{id:"strike",when:()=>M.on&&Ve.strike,hit:()=>.001,grab:jE},{id:"draw",when:()=>M.on&&Ve.draw,hit:()=>.001,grab:n=>{let e=s=>{let a=ys(s),o=Eo(a);return Math.hypot(o.x-n.x0,o.y-n.y0)},t=[e(0),e(1)],i=t[0]<t[1]?0:1;if(Ve.pick>=0||t[i]>86)return Ve.pick<0&&si("Touch either red match head",1/0),{move(){},up(){}};Ve.pick=i,e5(i),He(8),kt();let r=s=>{Ve.pulled=zh(Ve.pulled,s),he.pull[i]=Ve.pulled};return Ve.pulled=0,he.pull[1-i]=0,{move(s,a){Ve.draw&&r(Rt(JE(s-n.x0,a-n.y0)/Dg(96,innerHeight*.13),0,.98))},async up(s){if(Ve.draw){if(s.cancelled){he.pull[i]=Ve.pulled=0,Ve.pick=-1,Wn(),si("Touch either red match head",1/0);return}for(;Ve.draw&&Ve.pulled<1;)r(Dg(1,Ve.pulled+.08)),await k(.03)}}}}}]);async function cp(){for(let o in Ve)delete Ve[o];Object.assign(Ve,{k:.8,tries:0}),y.phase="hut";let n=$l(),e=!1;if(await xi("2145","Pulau Tekong, 1996. A night march. Ten minutes\u2019 rest.",3.6),n.then(o=>{e=o?"yes":"no"}),await Xe(()=>e,14),e!=="yes")return;Lh(),Ba(!0),Object.assign(M,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),Li("lean"),rb({moon:.3,spill:.22}),Object.assign(_.L,_.T),tn("hut"),Je("fan",0,.1),Je("zinc",1,1.2),Je("water",.35,1.2),Je("rain",.7,1),Je("rainOut",0,.1),Je("night",.8,1),b.onStep=()=>M.on&&G("mud"+(Ve.step=((Ve.step||0)+1)%3),{at:[b.p.x,.05,b.p.z],g:.9}),await zt(0,1.8),await Se("My buddy Ravi and I told Sergeant we had to pee.",3.2),await Se("Goh watched the rifles and the machine gun. We took the short cut to the hut, to smoke.",4.6),await qn("h_light",.3),M.box=!0;for(let o=0;o<=12;o++)M.boxK=o/12,await k(.03);M.at.copy(Lg()),Ve.lit=!1,$E(),Ve.strike=!0;let t=ce.now,i=!1;for(;!Ve.struck;)M.at.copy(Lg()),!i&&ce.now-t>.6&&!Ve.tries&&(i=!0,Un("Swipe across the box",()=>M.at,{first:0,words:1})),await Xe(()=>Ve.struck,.001);Ve.strike=!1,kt(),G("flare",{at:[.9,1,.45],g:1.1}),He([10,20,30]),M.flame=1.6,M.flameTo=1,Ve.lit=!0,M.expo=2;let r=Lg(),s=K(.375,.925,.285);await k(.45);for(let o=1;o<=40;o++)M.at.lerpVectors(r,s,ft(o/40)).y+=.05*kg(o/40*KE),o===8&&(M.box=!1),await k(.028);await k(.35),M.emberTo=1,G("puff",{at:Ja,g:.5,rate:1.5}),await k(1.1),M.emberTo=.5;let a=K(.6,1,.33);for(let o=1;o<=24;o++)M.at.lerpVectors(s,a,ft(o/24)),await k(.03);G("puff",{at:Ja,g:.8}),await Se("One match, two cigarettes. Two matches left in the box.",3.2),M.flameTo=.55,await k(.5),M.flame=0,M.flameTo=0,G("fizz",{at:[.6,1,.3],g:.8}),M.stick=0,Wn(),await k(.35),Li(""),await k(.6),Li("sit"),M.expo=2.5,G("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])_.tubeF=o,_.L.tube=_.T.tube=1,await k(.07);G("tap",{at:[-.3,.6,.5],g:.9}),await k(.4),_.tubeF=1,await k(.7),lb(),M.smile=.35,M.tilt=.035,M.arm=-.22,M.brow=.3,M.glance=.38,b.grab||At(...ee.hutphone.position.toArray(),1.3),Ot("(An old telephone on the wall. BUNK 44.)","",3,2),await k(1.4),await Fi("y_phone",.25),M.smile=.7,M.arm=-.5,await qn("h_phone",.5),M.glance=0,n5(),M.smile=0,M.brow=.5,M.tilt=-.07,M.rub=1,await Se("Ravi was rubbing his right shoulder again.",2.8),await Se("It was his turn to carry the machine gun. But if the medic saw that shoulder, he couldn\u2019t go home for the weekend.",5.6),M.rub=0,await Se("So I carried it the whole day.",2.6),await Fi("y_gun",.25),M.smile=.8,M.brow=-.2,M.tilt=.05,await qn("h_stupid",.7),M.smile=.35,M.brow=.5,M.nod=.1,await qn("h_thanks",.8),M.nod=0,M.emberTo=1,G("puff",{at:Ja,g:.5}),await k(1),M.emberTo=.45,M.smile=.85,M.arm=-.5,await qn("h_sunday",.8),M.smile=.3,M.brow=.4,M.arm=-.3,await qn("h_door",.3),await Fi("y_dont",.3),M.tilt=.05,await qn("h_last",.4),await Fi("y_then",.3),M.smile=0,M.brow=.2,M.glance=.3,await qn("h_found",.6),M.glance=0,await Fi("y_look",.3),M.brow=.6,await qn("h_look",.5),await Fi("y_then",.3),M.arm=-.6,M.tilt=-.06,Je("zinc",.55,1),Je("night",.3,1),await qn("h_face",.8),await Fi("y_who",.3),M.smile=1,M.brow=.8,await qn("h_batch",.5),await Fi("y_third",.4),M.smile=.1,M.brow=.1,M.glance=-.42,await qn("h_third",.7),M.glance=0,await Fi("y_shut",.5),await sb(),await ab(),await ob(),await cb()}async function sb(){Ve.listening=!0,M.smile=.2,M.glance=-.42,Je("zinc",.3,.5),Je("rain",.25,.5),await xt("field",1),await k(.6),M.near=M.extra=!0,Ug(1),He(22),await k(.95),pe.sway||await Xe(()=>Ne.flash.value<.09,3),M.extra=!1,await k(.5),await Fi("y_people",.2),M.glance=-.3,await qn("h_where",.5),Ug(.8),await k(1.3),M.near=!1,xt("talk",.9),M.glance=0,Je("zinc",1,.8),Je("rain",.7,.8),Ve.listening=!1,await k(.8)}async function ab(){M.smile=0,M.brow=.4,await Fi("y_plank",.3),M.glance=.6,await qn("h_twenty",.4),M.glance=0,await Se("The short cut was one plank over a deep drain. The rain was filling it up.",4),await Fi("y_first",.2),M.brow=-.3,await qn("h_first",.15),await Fi("y_you",.15),M.brow=.6,M.smile=.4,await qn("h_draw",.4),M.glance=-.8,M.arm=-.7,_.tubeF=.25,G("cloth",{at:Ja,g:.6}),G("tap",{at:Ja,g:.6,rate:1.9,delay:.7}),await Se("He turned away to break it.",2.4),_.tubeF=.7,M.glance=0}async function ob(){let n=K(.62,.84,.16),e=0;M.glance=0,M.brow=.2,_.tubeF=.42,b.drawn=!1,xt("draw",1.5),Object.assign(he,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),he.hold=()=>{let s=Ho(e,!0);he.at.copy(s.at).addScaledVector(s.arm,-.018),he.arm.copy(s.arm),he.up.copy(s.arm).cross(ib).normalize().lerp(ib,1-e)},G("cloth",{at:Ja,g:.5});for(let s=1;s<=24;s++)e=ft(s/24),await k(.03);QE(),await k(1.9),Ve.draw=!0,Ve.pick=-1,Ve.pulled=0,k(.6).then(()=>{Ve.draw&&Ve.pick<0&&Un("Pull out one match",()=>ys(0).lerp(ys(1),.5),{first:0,words:1.2})}),await Xe(()=>Ve.pulled>=1),Ve.draw=!1,kt(),M.gaze=he.at,b.drawn=!0;let t=Ve.pick,i=ys(t);he.show[t]=!1,He(16),G("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=Go(.015,-.024,-.38);M.at.copy(i),M.base=null,t5();for(let s=1;s<=20;s++)M.at.lerpVectors(i,r,ft(s/20)),await k(.03);he.pull[1-t]=-.9,await k(.5),G("cloth",{at:Ja,g:.4});for(let s=23;s>=0;s--)e=ft(s/24),await k(.03);M.gaze=null,await Se("Long. So I went first.",2.2),await qn("h_lucky",.3),M.gaze=K(.52,.3,.3),k(1).then(()=>{M.gaze=null}),await Se("He put the other one in his pocket, quickly. He didn\u2019t show me.",3.4);for(let s=1;s<=14;s++)M.at.lerpVectors(r,Go(.12,-.42,-.3),ft(s/14)),await k(.03);M.stick=0,Wn(),G("cloth",{via:"head",g:.3}),he.show=[!1,!1],he.on=!1,he.k=0,he.hold=null,Ho(0),await xt("hut",1.2)}async function QE(){let n=()=>te.position.clone(),e=K(3.6,1.3,-3.4),t=ce.now,i=()=>!he.on||b.drawn||Ve.pick>=0;M.gaze=he.at,await Xe(i,1.5);for(let r=0;!i()&&(M.gaze=n(),await Xe(i,r?1.6+Bh()*1.8:1.3),!i());r++)M.gaze=r%2?he.at:e,M.glance=r%2?0:.1,await Xe(i,r%2?.7:.55),M.glance=0;b.drawn||(M.gaze=he.at)}var e5=n=>pn(()=>({at:ys(n).add(K(0,.001,0)),up:K(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),t5=()=>{M.stick=1,pn(()=>{let n=K(-.3,.95,.05).normalize().transformDirection(te.matrixWorld);return M.base=M.at.clone().addScaledVector(n,-.046),{at:M.base,up:K(1,.25,.35).transformDirection(te.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},n5=()=>{b.grab||At(.19,.99,.2,1.25)};async function lb(){for(;M.on&&M.pose==="sit"&&_.T.tube&&(await k(5+Bh()*6),!!_.T.tube);)Ve.listening||(_.tubeF=.25,await k(.07),_.tubeF=1,await k(.09),_.tubeF=.5,await k(.05),_.tubeF=1)}async function i5(){for(let n=0;n<3.2&&M.on;n+=.03)I0(n<.3?n/.3:n<1.5?1:1-ft((n-1.5)/1.7)),await k(.03);I0(0)}async function cb(){G("whistle",{at:[11,1.5,-6],g:1.3,ref:4}),Ot("(A whistle, from the track.)","",2,2),M.smile=0,M.brow=-.6,M.glance=.65,await k(1.1),b.grab||At(4,1.1,-5,1.6),await pt("s_run",[11,1.5,-6],.2,{g:3,ref:4,wet:.5}),_.T.tube=0,_.tubeF=0,G("torch",{at:[-.3,.6,.5],g:.9}),M.emberTo=M.ember=0,M.torch=!1,Li(""),Ve.phase="cross",b.breath=2.4,M.expo=3,await xt("hutout",1.1),Je("zinc",.35,.6),Je("rain",1.6,.4),Je("water",1.1,.4),M.beamAt.set(3.6,1.35,-2.1),M.beamAim.set(4.3,.05,-2.3),M.beamTo=1.4,await Se("Ravi was right behind me.",2),await xt("plank",1.4),G("drag",{at:[4.2,0,-2.3],g:.6,rate:1.5}),await xt("across",1.5),Ug(1.2,!1),G("thunder0",{at:[9,5,-9],g:1.3,ref:5});for(let e of[3.2,2.4,2.9,1.7])_.flash=e,await k(.09);G("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),Ot("(Behind you, wood snaps.)","",2.4,2),b.shake=.5,He([30,40,60]),M.beamTo=0,Oh(!0),await k(1.1),Ve.voice=[4.1,-.7,-1.9],await qn("h_lee1",.6,{g:2.4,ref:1.8}),Un("Drag to look back",null,{words:.3,secs:7});let n=()=>Math.cos(b.yaw+b.ox-Math.atan2(b.p.x-4.1,b.p.z+1.9))>.45;await Xe(n,2.8),!n()&&(b.grab||Ng(b.ox)>.5)&&await Xe(n,3.6),n()&&(kt(),i5(),await Se("I couldn\u2019t see anything. Only white.",2.2)),await qn("h_lee2",.7,{g:2.7,ref:1.8,wet:.5}),kt(),xt("flee",9),await Se("I heard him. Both times.",2.6),await Se("I told myself it was only thunder. I told myself he was shouting at me to run.",4.4),await Se("I was scared. So I ran.",2.4),Zi(.2,.6),await r5()}var sc;function Fg(n){if(!n){sc?.forEach(r=>{r.visible=!1});return}if(!sc){let r=wn("void main(){vec3 n=normalize(N),v=normalize(eye-P);float r=pow(1.-abs(dot(n,v)),2.5);o=vec4(vec3(.010,.013,.017)+vec3(1.,.93,.78)*r*.05,1.);}");sc=[0,1,2,3].map(s=>{let a=new ze(ee.fig_ravi.geometry,r),o=new ze(new xa(.035,.98,.07),r);return o.position.set(s%2?.24:-.24,1.05,.16),o.rotation.set(.25,0,s%2?.5:-.5),a.add(o),a.traverse(l=>{l.layers.set(1),l.frustumCulled=!1}),Ze.add(a),a})}let e=K(et.x-b.p.x,0,et.z-b.p.z).normalize(),t=K(-e.z,0,e.x);sc.forEach((r,s)=>{let a=[[2,-.42],[2.5,.4],[2.9,-.1],[3.2,.72]][s];r.visible=!0,r.userData={d:a[0],s:a[1],off:[2.1,3,3.8,5.2][s],f:e,sd:t,base:b.p.clone()},r.rotation.y=Bh()*6});let i=ce.now;(async()=>{for(;sc[0].visible;){let r=ce.now-i;sc.forEach((s,a)=>{let o=s.userData,l=zh(0,r-o.off),c=o.base.clone().addScaledVector(o.f,o.d+l*1.6).addScaledVector(o.sd,o.s+l*(o.s<0?-.5:.5));s.position.set(c.x,-zh(0,.1-Ng(kg(r*1.3+a))*.1)+(l?Ng(kg(l*8))*.03-.34*Dg(1,l*1.2):0),c.z),s.visible=a===0||l<2.2,a===0&&l>2.2&&(s.position.y=-9),s.rotation.y+=((l?Math.atan2(o.f.x,o.f.z):Math.atan2(o.f.x,o.f.z)+(a%2?1.4:-1.4))-s.rotation.y)*.08,s.rotation.x=l?.16:.08}),await k(.03)}})()}async function r5(){for(let r=0;r<7;r++)G("mud"+r%3,{via:"head",g:.7,delay:r*.27});await zt(1,.5),await k(1.5),Ve.voice=null,tn("track"),et.on=!0,Object.assign(et,{x:b.p.x+4.4,y:1.62,z:b.p.z-.9}),et.k=1,Fg(!0);for(let r=0;r<4;r++)G("clack",{at:[b.p.x+1.4,.4,b.p.z+.5-r*.4],g:.5,delay:.3+r*.5,rate:.8});await zt(0,.6),Ot("(The track. Everybody is grabbing his rifle.)","",2.4,2),await k(1.2);let n=[b.p.x+2.2,1.6,b.p.z-.5];await pt("s_count",n,.15,{ref:3}),He(12),await pt("s_here",n,.1,{ref:3}),Zi(0,1),await Se("He was right behind me. He had to be.",2.2);let e=!1;(async()=>{for(;!e;)await Xe(()=>e,6),e||await pt("s_here",n,.1,{ref:3})})(),await Jn([{t:"\u201CHe\u2019s here, Sergeant!\u201D",id:"here"}]),e=!0,y.lied=!0,He(20),await Fi("y_here",.25),wt(.35,.3),Object.assign(Be.ravi,{on:!0,x:b.p.x-.98,z:b.p.z-.16,yaw:1.4,y:0,lit:1.4,warm:0,gain:.62,rx:0,rz:0}),ee.fig_ravi.layers.enable(1),_.stay=!0,_.beam=null,G("mud1",{at:[b.p.x-.9,.1,b.p.z-.1],g:1}),Un("Turn around",null,{words:.5});let i=()=>{let r=b.yaw+b.ox,s=Math.atan2(-(Be.ravi.x-b.p.x),-(Be.ravi.z-b.p.z));return Math.cos(r-s)>.86};await Xe(i,5)||At(Be.ravi.x,1.45,Be.ravi.z,1.5),await Xe(i,4),kt(),He([14,60,14]),Be.ravi.yaw=Math.atan2(b.p.x-Be.ravi.x,b.p.z-Be.ravi.z),M.beamAt.set(b.p.x+.9,1.75,b.p.z-.5),M.beamAim.set(Be.ravi.x,1.42,Be.ravi.z),M.beamTo=1.1,await k(.9),Ot("(Ravi. Soaking wet. He reaches past you and takes the last rifle.)","",3.2,0),G("cloth",{at:[Be.ravi.x,1,Be.ravi.z],g:.8}),G("clack",{at:[b.p.x+.3,.6,b.p.z],g:.8,rate:.8,delay:1}),await k(2.9),await pt("s_eight",n,.2,{ref:3}),wt(1,1),await zt(1,.8),Fg(!1),ee.fig_ravi.layers.disable(1),Be.ravi.on=!1,_.stay=!1,et.on=!1,et.k=0;for(let r=0;r<8;r++)G("mud"+r%3,{via:"head",g:.6-r*.05,delay:r*.26});lp(),await k(.5),await Se("He\u2019d made it across. I never asked him how.",2.8)}var hb=()=>{Fg(!1),M.on&&lp()},ub=()=>Ve.strike?M.at.clone():Ve.draw?ys(0).lerp(ys(1),.5):null;function lp(){he.hold=null,he.on=!1,he.k=0,Ba(!1),b.onStep=null,b.breath=1,xr(null),Wn(),M.stick=0,M.box=!1,M.near=M.extra=!1,M.beam=M.beamTo=0,_.tubeF=1,Li(""),Je("zinc",0,.4),Je("rain",1,.6),Je("rainOut",1,.4),Je("night",1,.6),Je("fan",1,.6),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(_.L,_.T)}async function fb(n){for(let t in Ve)delete Ve[t];Object.assign(Ve,{k:.8,tries:0}),y.phase="hut",await $l(),Lh(),Ba(!0),Object.assign(M,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:.4,emberTo:.4,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.5}),Li("sit"),rb({tube:1}),Object.assign(_.L,_.T),tn("hut"),Je("fan",0,.1),Ne.shut.value=0,lb();let e=[sb,ab,ob,cb];for(let t of e.slice(n))await t()}var la=n=>document.querySelector(n),hp=()=>{},db=n=>{hp=n},s5={wrong:["The wrong Ravi","On Monday they opened the range and found Ravi. His mum said cannot be, he was just here for dinner.","You believed the one beside you, and pulled the wire out."],nobody:["Nobody went looking","He shouted for me two times at the drain. He called me two times on the phone. I heard him every time.","You put the phone down both times."],present:["All present","On Monday they opened the range and found him. That phone has only one wire. It can\u2019t get a wrong number.","You let him answer the phone, both times."],both:["Both of us","He went back for his buddy after nine years. I went back for mine after nearly three hours. Both of us were late.","You only got Sergeant the second time Ravi called."],seven:["Seven at roll call","Ravi was in hospital for a month. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.","You got Sergeant the first time Ravi called."]},a5={match:" By then you knew which one was Ravi, because of the match.",asked:" You weren\u2019t sure which one was Ravi. You shouted anyway.",none:" You never asked them anything first."};function o5(n){let e=s=>pe.ways.includes(s),t=s=>pe.found.includes(s),i=y.asked?.size||y.caught;return{wrong:i?null:["I never asked either of them anything.","retry"],nobody:i?null:["I never asked either of them anything.","retry"],present:["I was awake both times. I could have climbed down.","retry"],both:[y.first==="let"?"I was awake the first time it rang. I could have climbed down.":"I only believed him the second time he called.","retry"]}[n]||[[!e("match"),"I still had my match. I never thought to ask about his.","retry"],[!e("tin"),"I never looked inside Ravi\u2019s locker.","bunkAgain"],[!e("third"),"There was one door I never tried.","bunkAgain"],[!t("present"),"He offered to answer the phone for me. I wonder what he would have said.","retry"],[!t("wrong")&&!t("nobody"),"I keep thinking about it. What if I\u2019d believed the one next to me?","retry"],[!t("both"),"If he had to call me twice, would we still have made it?","retry"]].filter(s=>s[0]).map(s=>s.slice(1))[0]||["","retry"]}function ac(n){if(y.ended)return;y.ended=!0;let[e,t,i]=s5[n];pe.nights++,po.includes(n)&&!pe.found.includes(n)&&pe.found.push(n),pe.resume={at:"phone",tin:!!y.tin},Gn(),ko(!1);let r=la("#outcome");r.querySelector("h1").textContent=e,r.querySelector("p").textContent=t,r.querySelector("aside").textContent=(n==="nobody"&&y.first==="let"?"You let him answer the first time, and put the phone down the second.":i)+(n==="seven"&&a5[y.how]||"");let s=Object.keys(Rl).filter(l=>y.noticed?.has(l)),[a,o]=o5(n);la("#clues").hidden=!s.length,la("#clues ul").innerHTML=s.map(l=>`<li>${Rl[l]}</li>`).join(""),la("#wonder").textContent=a;for(let l of r.querySelectorAll("button"))l.classList.toggle("next",l.id===o);Ma("end",{how:n,route:y.how,late:!!y.late,saw:s,ways:[...pe.ways]}),la("#archive").textContent=po.includes(n)?"ENDING "+pe.found.length+" OF "+po.length+" FOUND":"BUNK 44",r.hidden=!1,r.scrollTop=0,r.querySelector("#"+o).focus({preventScroll:!0})}var Og=n=>()=>{la("#outcome").hidden=!0,n()};la("#retry").onclick=Og(()=>{pe.resume={at:"phone",tin:!0},Gn(),hp(),zg()});la("#bunkAgain").onclick=Og(()=>{pe.resume={at:"bunk"},Gn(),hp(),zg()});la("#full").onclick=Og(()=>{pe.resume=null,Gn(),hp(),zg()});var zg=()=>Nn.begin?.();var{random:Ar,abs:up,max:qh,min:l5,PI:Bg,atan2:Gh,hypot:c5,sin:h5,cos:u5}=Math;yy(He);var As=(...n)=>e=>kn(e,n);async function gb(){for(;;){if(!y.ringing||_.held||!oa()){_.ring=0,await k(.12);continue}G("ring",{at:Xo,g:.85,wet:.6}),Ot("(The phone.)","",2,2),_.ring=1;let n=()=>_.held||!y.ringing;await Xe(n,1.65),_.ring=0,await Xe(n,1.2)}}async function xb(){for(;;)await k(20),(y.phase==="night"||y.phase==="call")&&_.minutes++,y.breaths.length>20&&y.breaths.splice(0,10)}var vb=()=>y.phase==="night"&&!y.busy&&!y.hold&&oa()&&ce.now>y.listen;async function f5(){for(;;)await k(22+Ar()*34),await Xe(vb,30)&&Xh(Ar()<.5?.5:.9)}function cc(n,e=.3){y.thunder?.gain(n*y.thunder.full,e);for(let t of y.breaths)t.gain(.5*n,e)}function Xh(n=1){_.flash=n,br(.11,()=>{_.flash=n*.8}),y.thunder=G("thunder"+(Ar()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6}),y.thunder.full=.35+n*.4}function yb(){j_(),hb(),Zo(),oy(),$v(),xy(),kd(),P_(),N_(),Ga(),pg(),Object.assign(_,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0,beam:null,stay:!1}),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Dl([]),ee.receiver.visible=!0,ee.ravicover.visible=ee.kitbag.visible=!0,ee.ravioff.visible=ee.ravishape.visible=!1,Ne.sat.value=1,Ne.shut.value=0,Ne.hut.value=0,y.breaths=[],Zi(0),wt(1,.5),Je("fan",1,.5)}var Yh=()=>X0([1,1,1,1,1,1,1,1]);function uc(){yb(),td(),y.breaths=[],y.phase="title",ko(!1),document.querySelector("#chapters").hidden=!1,document.querySelector("#outcome").hidden=!0,So([Yh(),Pl()[0]]),tn("cover"),si(pe.atRoll?"Tap to begin \xB7 Bunk 44, 2230":pe.resume?.at==="phone"?`Tap to resume \xB7 ${pe.resume.late?"0020":"2350"}`:pe.resume?.at==="range"?"Tap to resume \xB7 The range road":pe.resume?"Tap to resume \xB7 Bunk 44, 2230":"Tap the book to begin \xB7 Pulau Tekong, 1996",9999),qo()}db(uc);var pp=()=>{let n=je.sheets[0];n.f=n.to=1,n.bend(),je.top=1},Vg=async()=>{},_b=n=>{Vg=n};rt.title=async()=>{if(y.phase!=="title"||y.opening)return;y.opening=!0,kt(),Vg(),Xe(()=>Sn.missing,40).then(t=>t&&si("Some sounds could not load. Captions are on.",6)),G("cover",{at:[1.4,.78,.5],g:.9}),He(14),Mo(1),ko(!0),gb(),xb(),f5();let n=!1;qo().then(()=>{n=!0});let e=pe.resume;if(await k(1),await zt(1,.8),await Xe(()=>n&&E0(),2)||(si("One moment. The voices are still loading.",20),await Xe(()=>n&&E0(),13),kt()),e?.at==="phone")return y.tin=!!e.tin,e.late?Hg(e.late,!0):xp(!0);if(e?.at==="range")return Object.assign(y,{late:!!e.late,first:e.first,knows:!!e.knows,tin:!!e.tin,how:e.how}),Wg();e||pe.atRoll?(delete pe.atRoll,await d5()):(await cp(),pe.resume={at:"bunk"},Gn()),bb()};async function d5(){let n=ed();n&&si("Tap to move on",5),await xi("2230","Bunk 44. Tonight, on the march, Ravi and I sneaked off to smoke at the range hut.",4.6),n||(await Se("I\u2019d carried his machine gun the whole day, because of his right shoulder.",3.8),await Se("We pulled matches to see who\u2019d cross the drain first. I got the long one.",4),await Se("Behind me, the plank broke. He shouted my name two times. I was scared. I ran.",4.4)),await Se("Sergeant asked if my buddy was here. I said yes. Then I turned around, and he was.",4.6,n)}Nn.chapter=n=>{xv(n),uc(),n&&rt.title()};Nn.begin=()=>rt.title();Nn.again=()=>{pe.resume=null,Gn(),uc()};Nn.task=()=>y.phase==="hut"?Ve.strike?"Swipe across the matchbox to light a match.":Ve.draw?"Pull out one match.":"You\u2019re Lee. Listen to your buddy Ravi.":y.phase==="roll"?"Roll call. Answer when Sergeant calls your name.":y.phase==="night"?"Look around for as long as you like. Tap your bunk, above Ravi\u2019s, to go to sleep.":y.phase==="call"?y.truth?"Tell them the truth.":y.live?"Two Ravis. Ask them something, get Sergeant, or put the phone down.":"The phone is ringing. Only the range hut can call it.":y.phase==="rescue"?"Ravi is at the range hut. Tap ahead to walk, and look with the torch.":"Listen.";Nn.where=()=>y.phase==="hut"?ub():y.phase==="night"?K(...mt.upper.at):y.phase==="call"&&!_.held&&!y.live&&!y.truth?K(...Xo):y.phase==="rescue"?$_():null;Nn.face=()=>{let n=Nn.where();n&&At(n.x,n.y,n.z,1,!0)};var Vh=n=>ql.find(e=>e.n===n).at,oc={tan:[.45,1.55,5],wee:[.45,1.55,5.1],hafiz:[-.35,1.55,5],lim:[-.35,1.55,5],kumar:[-.35,1.55,3.1],goh:[-.35,1.55,3]},tr=(n,e,t=1.1,i=5)=>{_.beam||={at:K(...n),to:K(...e),k:0},_.beam.at.set(...n),_.beam.to.set(...e),_.beam.k=t,_.beam.speed=i,Object.assign(et,{on:t>0,x:n[0],y:n[1],z:n[2]})};async function hc(n,e,t,i={}){for(let r=0;r<n;r++){let s=r/qh(1,n-1);G("boot"+r%3,{at:e.map((a,o)=>a+(t[o]-a)*s),g:i.g??.75}),await k(i.gap??.42)}}async function bb(){y.phase="roll",_.minutes=1350,_.T.lamp=_.L.lamp=0,_.T.tube=0,So([Yh(),Pl()[0]]),pp(),je.sheets.forEach(a=>a.bend()),tn("parade"),Ki(""),sn("sit",{follow:!1}),D.glance=0,Ne.sat.value=.94,wt(.7,.5),tr([.45,1.55,5],[2.3,.8,5.5],1.1),D.eyes=1,pe.nights||await xi("2230","Bunk 44. Lights out.",2.6),await zt(0,1.4);let n=pe.seen.roll;n||await Se("He always checked every face himself.",2.6);let e=n?["hafiz","goh"]:["tan","wee","hafiz","lim","kumar","goh"];for(let[a,o]of e.entries()){let l=Vh(o);b.grab||At((l[0]+oc[o][0])*.5+l[0]*.12,1.2,(l[2]+oc[o][2])/2,a?.55:.8),tr(oc[o],[l[0],l[1]+.1,l[2]],1.2,7),await k(a?.28:.6),pt("s_"+o,oc[o],.05),await k(.62);let c=await On("r_"+o,"",{at:[l[0]*.85,l[1],l[2]],g:1.7,wet:.7},.05);await k(c.len+(a<2?.4:.12)),a%2&&G("boot"+a%3,{at:[0,.1,oc[o][2]-.5],g:.7})}let t=[.62,1.58,2.05];hc(3,[.1,.1,3],[.5,.1,2.2]),tr(t,[b.p.x,1.5,b.p.z],1.3,6),b.grab||At(...t,1.4),await k(.9),await pt("s_lee",t,.1),await Jn([{t:"\u201CHere, Sergeant.\u201D",id:"here"}]),await jt("present",.3);let i=jn();tr([.7,1.58,1.72],i.toArray(),1.15,4),b.grab||At(i.x,i.y,i.z,1.3),await pt("s_ravi",[.7,1.58,1.72],.1),Je("fan",.4,.8),wt(.4,.8),D.stare=1,D.glance=0;let r=K(.7,1.58,1.72),s=Gh(r.x-D.x,r.z-D.z)-Gh(.727,.687);D.glance=Math.atan2(Math.sin(s-D.yaw),Math.cos(s-D.yaw)),await k(3.2),D.voice=await On("r_ravi","Ravi",{at:i.toArray(),g:1.7,wet:.5,face:1},.1),await k(D.voice.len+1.5),D.voice=null,await pt("s_correct",[.7,1.58,1.72],.4),wt(.8,1),tr([.75,1.5,1],[1.4,.78,.48],1,6),G("cover",{at:[1.4,.78,.5],g:.9}),await k(.4),await pt("s_watch",[.4,1.6,.8],.2),tr([.1,1.5,.55],[0,1,-.6],1,6),G("latch",{at:[-.4,1,0],g:.9}),_.doorTo=1.15,_.T.spill=.55,G("door_open",{at:[0,1,0],g:.7,rate:1.1}),await hc(4,[.2,.1,.5],[.3,.1,-1.6]),_.beam.k=0,et.on=!1,_.doorTo=0,await k(.7),G("doorold",{at:[0,1,0],g:.6}),_.T.spill=0,await k(.6),_.beam=null,D.stare=0,D.follow=!1,D.glance=.25,_.T.lamp=1.2,G("tap",{at:[1.2,1,.3],g:.5}),await xt("him",1.6),await jt("y_heard",.6),await nr("i_relax",.9),await jt("y_scold",.8),D.follow=!0,await nr("i_thanks",.9),await Se("Ravi always scolds me.",2.6),await zt(1,.7),sn("lie",{eyes:0,turned:.4}),_.T.lamp=1.5,tn("desk"),Ki("desk"),await Se("After a night march, nothing wakes you. In two minutes everybody was asleep, except the two of us.",4.8),wb()}async function nr(n,e=.4,t="Ravi",i={}){y.phase==="night"&&(cc(.3,.2),y.listen=qh(y.listen,ce.now+5));let r=await On(n,t,{at:jn().toArray(),g:1.75,wet:.35,ref:1.3,face:1,...i},e);D.voice=r,await k(r.len+e),D.voice===r&&(D.voice=null),y.phase==="night"&&!y.hold&&cc(1,1)}var mp=(n,...e)=>D.state==="gone"?null:nr(n,...e);async function wb(){y.phase="night",pe.seen.roll=!0,Gn(),y.found=new Set,y.busy=!1,_.torch=_.torchOn=!0,wt(1,1.4),Je("fan",1,1),ql.forEach((n,e)=>{e!==1&&e!==4&&L_(n.at,e%3,()=>y.phase==="night"&&!y.hold)}),b.onStep=g5,m5(),await zt(0,1.2),p5(),v5(),si("Drag to look. Tap things to check them.",6)}var Es=n=>{y.found.has(n)||(y.found.add(n),y.foundAt=ce.now)};async function p5(){let n=ce.now;for(;y.phase==="night";){if(await k(.15),y.busy||y.hold)continue;let e=y.found.size;D.state==="lie"?(y.stage===0&&!D.eyes&&D.turned===1&&D.unseen>2&&ce.now>y.listen&&(D.turned=.4,D.mark=null),y.stage===0&&D.unseen>1&&(e>=2||ce.now-n>30)?(y.stage=1,D.eyes=1):y.stage===1&&D.unseen>1.6&&(e>=3||ce.now-n>50)?(y.stage=2,D.turned=1,D.turn=1,D.stare=1,G("sag",{at:Ts,g:.5})):y.stage===2&&D.unseen>1.6&&e>=4&&(y.stage=3,fp())):D.state==="sit"&&Jt(.7)&&!y.told&&ce.now-(y.sat||0)>6&&e>=3?(y.told=!0,await k(.8),y.phase==="night"&&!y.busy&&mp("i_keep",.3)):D.state==="stand"&&D.unseen>1.4&&fp()}}function fp(n={}){sn("sit",{stare:1,...n}),D.stare=1,y.sat=ce.now,G("blanket",{at:[1.6,.7,2.1],g:.55,rate:.8})}async function m5(){let n=()=>y.phase!=="night"||D.state!=="lie"||y.hold||ce.now<y.listen;for(;y.phase==="night";){if(n()){await k(.1);continue}let e=G("sleep1",{at:Ts,g:.62,ref:.9,roll:1.2,rate:.92});D.air=D.time,await Xe(n,(e.len||5.3)+.02)&&(e.stop(.12),D.air=null)}D.air=null}function g5(){y.phase==="night"&&(G("mine",{at:[b.p.x,.05,b.p.z]}),D.state==="lie"&&c5(b.p.x-Ts[0],b.p.z-Ts[2])<1.75&&(y.listen=qh(y.listen,ce.now+1.1)))}function gp(n){if(y.phase!=="night"||D.state==="gone")return .8;y.loud++;let e=mo("hold"+y.loud,[2.6,3.2,4]),t=!y.heard&&D.state==="lie";return D.state==="stand"?.8:(br(.18,()=>{y.listen=qh(y.listen,ce.now+e)}),D.mark=K(...n),D.ease=0,x5(e),t&&(y.heard=!0,br(.7,()=>{oa()&&Ot("(Ravi\u2019s breathing stops.)","",2.4,2)}),br(e+.5,()=>{vb()&&D.state==="lie"&&Ot("(It starts again.)","",2,2)})),t?2.6:.9)}async function x5(n){let e=y.look={},t=D.state;t==="lie"&&(D.eyes=1,D.turned=1);let i=()=>y.look!==e||D.state!==t,r=mo("eyes"+y.loud,[.6,.85,1.2]),s=ce.now+n+20,a=()=>t!=="lie"||te.position.distanceTo(jn())<2.1,o=0,l=ce.now;for(;o<r&&ce.now<s;){if(await k(.05),i())return;o=Jt(.5)&&a()?o+ce.now-l:0,l=ce.now}t==="lie"?y.stage===0&&(D.eyes=0):(D.ease=1.5,D.mark=null,await k(3),y.look===e&&(D.ease=0))}rt.noise=gp;async function v5(){if(await Xe(()=>y.phase!=="night"||y.found.size>=3||ce.now-(y.foundAt||y.t0||ce.now)>40,34),y.phase==="night"){for(let n=0;y.phase==="night"&&n<3;n++){if(await Xe(()=>!y.busy&&oa()||y.phase!=="night",60),y.phase!=="night")return;Un("Done looking? Tap your bunk, above his.",K(...mt.upper.at),{words:.8,secs:8}),await k(30)}await Xe(()=>!y.busy||y.phase!=="night",60),y.phase==="night"&&(y.busy=!0,await Se("I couldn\u2019t keep my eyes open any more.",2.4),xp(!1))}}var er=()=>y.phase==="night"&&!y.busy,Tr=n=>async e=>{if(er()){y.busy=!0,kt();try{await n(e)}finally{y.busy=!1}}},y5=[1.95,1.62,2.52,1.95,.62,1.02];Oa([{id:"myBunk",when:er,hit:As(...y5),tap:Tr(async()=>{if(kt(),y.found.size===0&&!y.sure){y.sure=!0,await Se("My bunk. I could sleep now. Or look around first.",3);return}xp(!1)})},{id:"him",when:()=>er()&&D.state!=="gone",hit:n=>{let e=jn();return D.state==="stand"?kn(n,[D.x,1,D.z,.6,1.7,.5]):D.state==="sit"?kn(n,[D.x,.8,D.z,.8,1.1,.7]):kn(n,[2,.72,2.5,1.9,.5,1])},tap:Tr(S5)},{id:"tin",when:()=>er()&&up(_.lockRavi)>1,at:["lockRavi","tin"],hit:n=>kn(n,[-.93,1.63,.42,.26,.26,.24])==null?null:.05,tap:Tr(_5)},{id:"slip",when:()=>er()&&up(_.lockRavi)>1,at:["lockRavi","tin"],hit:ka("p_note",.026),tap:Tr(async()=>{Uo("p_note"),Es("slip"),Hs("slip"),await k(1.1),await Se("His slip to go home for the weekend.",2.6),await Se("If the medic saw that shoulder, he couldn\u2019t go.",3.2),Eh(),await k(.6)})},{id:"third",when:er,hit:As(-2.98,1.05,1.36,.1,2.1,.95),tap:Tr(b5)},{id:"second",when:er,hit:As(2.98,1.05,1.46,.1,2.1,.95),tap:Tr(async()=>{b.at!=="desk"&&await xt("desk"),At(2.9,1.2,1.4,1.2),Es("second"),await Se("The way out. It was pouring.",2.6)})},{id:"first",when:er,hit:As(0,1.05,0,.95,2.1,.08),tap:Tr(async()=>{await xt("door"),Es("first"),G("rattle",{at:[-.35,1,.04],g:.6}),await k(gp([-.35,1,.04])),await Se("The way in. Sergeant had locked up for the night.",3)})},{id:"boots",when:()=>er()&&ge.boots.visible,hit:As(1.26,.1,1.8,.5,.3,.5),tap:Tr(async()=>{await xt("boots",1.1),Es("boots"),G("drip",{at:[1.3,.1,1.8],g:.8}),$n(K(1.18,.115,1.8),"point","i",1),await Se("His boots. Soaking wet.",2.6),await mp("i_fell",.4)})},{id:"phoneLook",when:er,hit:As(1.72,.92,.24,.36,.4,.3),tap:Tr(async()=>{await xt("cradle",1),Es("phone"),$n(K(1.7,.9,.3),"palm","p",.8),await Se("The other end of the one at the hut. One wire, going out under the door. Nobody else can call it.",4.8)})},{id:"matchLook",when:()=>er()&&["desk","cradle","cover"].includes(b.at),hit:As(1.585,.785,.545,.13,.06,.12),tap:Tr(async()=>{Es("match"),$n(K(1.585,.7735,.545),"pinch","i",1.1,K(.3,1,.2)),await Se("My match. The long one.",2.2),await Se("Ravi had the short one.",2.2)})},{id:"bookLook",when:()=>er()&&b.at!=="cover",hit:As(1.4,.78,.475,.27,.06,.37),tap:Tr(async()=>{await xt("cover",1),Es("book"),await Se("The roll call book. Eight names, eight ticks.",3)})},{id:"sleepers",when:er,hit:n=>{for(let e of ql){let t=kn(n,e.box);if(t!=null)return y.who=e,t}return null},tap:Tr(async()=>{let n=y.who;b.at!=="aisle"&&n.at[2]>4&&await xt("aisle"),At(...n.at,1.2),await Se({tan:"Tan",wee:"Wee",hafiz:"Hafiz",lim:"Lim",kumar:"Kumar",goh:"Goh"}[n.n]+". Fast asleep.",2)})}]);async function _5(){if(await xt("tin",1),y.tin||($n(K(-.95,1.73,.42),"grip","m",.8),G("lid_off",{at:[-.95,1.7,.4]}),ge.lidTo=1,await k(gp([-.95,1.7,.4]))),y.tin){await Se("Still one left.",1.8);return}y.tin=!0,Gs("tin"),Es("tin"),y.hold=!0,await Se("Pineapple tarts, from his mum. One left.",3),await Se("We fight over the last one every time.",2.8),y.busy=!0,cc(.15,.6),(D.state==="stand"||Jt(1))&&await Xe(()=>!Jt(1),3),await k(mo("tin",[.1,.7,1.5])),fp(),G("drip",{at:[1.5,.2,1.9],g:.9,delay:.5}),Ot("(Behind you, wet cloth moves.)","",2.8,2),wt(.45,.6),br(1.4,()=>{Jt(.8)||si("Turn around",6)}),await Xe(()=>Jt(.72),6)||(At(...jn().toArray(),1.5),await Xe(()=>Jt(.72),3)),kt(),He([12,50,12]),await k(1.5),await mp("i_looking",.5),y.sat=ce.now,wt(1,1),y.hold=!1,cc(1,1)}async function b5(){await xt("third",1.5),Es("third"),G("handle",{at:[-2.9,.95,1.5],g:.8}),He([10,40,10]),await k(gp([-2.9,.95,1.5])),await Se("The third door. Locked.",2),await Se("Somebody scratched a name in the paint, a long time ago.",3),Hs("name"),Gs("third"),y.hold=!0,cc(.1,.6),await Xe(()=>!Jt(1.05),2),wt(.2,.6),await k(mo("third",[.3,.9,1.7]));let n=(t,i,r)=>{y.wet=1-(y.wet||0),G("step"+y.wet,{at:[t,.05,i],g:r})},e=mo("steps",[.55,.7,.9]);Jt(1.05)||(D.state!=="stand"&&(G("sag",{at:Ts,g:.7}),await k(.8)),n(.7,1.9,.6),await k(e),n(.1,1.75,.7),await k(e)),Jt(1.05)||(sn("stand",{x:-.45,z:1.62,stare:1}),D.stare=1,n(-.4,1.6,.8)),await k(.7),ge.shade.on=!0,Xh(.9),br(.24,()=>{_.flash=qh(_.flash,.85)}),br(2.4,()=>{ge.shade.on=!1}),G("inhale",{at:[-.6,1.5,1.55],ref:.8}),await k(1.95),await mp("i_touch",.2),br(.5,()=>{!Jt(.75)&&y.hold&&Un("Turn around, or keep still",null,{words:0,secs:6})}),await Xe(()=>Jt(.7),7)?(kt(),He([14,60,14]),await k(1.8)):await w5(n,e),wt(1,1),y.hold=!1,cc(1,1)}async function w5(n,e){if(kt(),D.state==="stand"){Ot("(Wet steps, going back to his bed.)","",3.4,2);for(let[t,i,r]of[[.15,1.75,.7],[.75,1.9,.55]]){if(Jt(.9)){He([14,60,14]);return}sn("stand",{x:t,z:i,stare:1}),D.stare=1,n(t,i,r),await k(e)}Jt(.9)||(fp(),G("sag",{at:Ts,g:.8})),await k(1)}}async function S5(){for(D.state==="lie"?(D.turned=1,await xt("asleep",1.2)):D.state==="sit"?await xt("him",1.1):At(...jn().toArray()),Es("him");;){let n=[];if(y.askedShoulder||n.push({t:"\u201CShoulder still pain?\u201D",id:"shoulder"}),y.tin&&!y.askedTart&&n.push({t:"\u201CLast one. You want?\u201D",id:"tart"}),y.shone||n.push({t:"Shine the torch in his eyes",id:"torch",act:!0}),n.push({t:"Leave him",id:"leave",act:!0}),n.length===1){await Se(D.state==="lie"?"He was only pretending to sleep.":"He kept looking at me.",2.6);return}let e=await Jn(n);if(e==="leave"||!e)return;if(e==="shoulder"&&(y.askedShoulder=!0,await jt("y_shoulder",.5),D.eyes=1,await nr("i_pain",.5),D.rub=1,G("cloth",{at:jn().toArray(),g:.6}),await Se("He rubbed it. The left one.",2.8),Hs("shoulder"),D.rub=0),e==="tart"&&(y.askedTart=!0,await jt("y_tart",.6),D.eyes=1,await nr("i_tart",.6),await Se("He\u2019s never said no to that before.",2.6),Hs("tart")),e==="torch"){y.shone=!0;let t=jn();G("torch",{g:.7}),_.beam={at:K(b.p.x-.1,b.p.y-.12,b.p.z),to:t.clone(),k:1.25,speed:40},He(10),await k(.35),D.eyes=1,await nr("i_eyes",.4),D.stare=1,await k(1.6),await Se("It\u2019s Ravi. His face was still wet. It had been more than an hour.",3.8),Hs("face"),G("torch",{g:.6}),_.beam.k=0,await k(.5),_.beam=null,D.stare=0}}}async function M5(){let n=[-.95,1.6,.45],e=["lockRavi","lockLee"].filter(r=>up(_[r+"To"])>1),t=(r,s,a)=>{y.wet=1-(y.wet||0),G("step"+y.wet,{at:[r,.05,s],g:a})},i=mo("dark",[.5,.65,.85]);if(y.hold=!0,b.onStep=null,y.tin&&ge.lidTo&&(wt(.3,.5),await k(.6+i),ge.lidTo=0,G("lid_on",{at:n,g:1.2}),Ot("(The lid goes back on the tin.)","",3,2),await k(1.3)),e.length){wt(.3,.5),await k(.4+i);for(let r of e)_[r+"To"]=0;G("locker_shut",{at:n,g:.6}),y.tin||Ot("(A locker door closes.)","",3,2),await k(1.2)}e.length||y.tin?(t(-.2,1.3,.6),await k(i),t(.6,1.7,.55),await k(i+.2),G("sag",{at:Ts,g:.7}),await k(1.1)):y.loud||(await k(.5+i),G("step0",{at:[1.15,.05,1.5],g:.35}),Ot("(One wet step, next to your bunk.)","",2.6,2),await k(2.8)),y.hold=!1,wt(1,.6)}async function xp(n){if(y.phase==="call")return;if(y.phase="call",y.busy=!0,kt(),_.torch=_.torchOn=!1,n?(So([Yh(),Pl()[0]]),pp(),je.sheets.forEach(t=>t.bend()),Ki("desk"),pe.seen.call?await xi("2350","Bunk 44",1.4):await xi("2350","Bunk 44. I\u2019d told Sergeant my buddy was here. He was asleep in the bed below mine.",4.4)):(await xt("him",1),await zt(1,.9),await M5(),pe.resume={at:"phone",tin:!!y.tin},Gn(),await xi("2350","Bunk 44",2)),_.minutes=1430,_.T.lamp=1.35,tn("top"),sn("lie",{eyes:1}),D_(),wt(.8,1),y.ringing=!0,await zt(0,1.1),await k(1.6),pe.seen.call||(Ot("The label says RANGE HUT. The range is closed.","",3.4,0),await k(3.2)),await Xe(()=>!_.ring,2),await nr("i_take",.3,"Ravi, below you"),await Jn([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}])==="let")return Gs("let"),Mb(1);kt(),await xt("desk",2.2),await Sb(),Tb()}async function Sb(){_.held||qr(),await k(.7),y.ringing=!1}async function Mb(n){if(await k(.3),G("sag",{at:Ts,g:.9}),sn("stand",{x:1.02,z:2.02,yaw:Bg,follow:!1}),D.onStep=()=>{G("step"+(D.foot=1-(D.foot||0)),{at:[D.x,.05,D.z],g:.8}),G("drip",{at:[D.x,.05,D.z],g:.6,delay:.12})},b.grab||At(1.4,1.1,.8),await jl(1.34,1.04,.5),D.follow=!1,D.yaw=Bg*.93,await k(.4),y.ringing=!1,G("pick",{at:Xo,g:.9}),ee.receiver.visible=!1,await k(.7),G("p_lee",{at:Xo,g:.55,lp:1500}),Ot("(A small voice in the receiver. Too far to hear the words.)","",3.6,2),await k(4.8),n>1&&await k(1),await nr("i_every",.5),G("clack",{at:Xo,g:.8}),ee.receiver.visible=!0,await k(.9),await jt("y_whowas",.5),D.follow=!0,D.stare=1,await k(1.4),await nr(n>1?"i_wrong2":"i_wrong",.8),n>1)return Zh("present");await k(.6),await zt(1,1),Hg("let")}async function Hg(n,e){if(y.late=!0,y.first=n,y.busy=!0,pe.resume={at:"phone",tin:!!y.tin,late:n},Gn(),e?(y.phase="call",kt(),So([Yh(),Pl()[0]]),pp(),je.sheets.forEach(i=>i.bend()),Ki("desk"),_.T.lamp=1.35,await xi("0020",n==="let"?"Ravi had answered the phone. He said it was a wrong number.":"Ravi had called from the range hut. I\u2019d put the phone down.",3.6)):await xi("0020","Half an hour later",2),_.minutes=1460,n==="down")return A5();if(tn("top"),sn("lie",{eyes:0}),y.ringing=!0,await zt(0,1),await k(1.8),await Xe(()=>!_.ring,2),await nr("i_take",.3,"Ravi, below you"),await Jn([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}])==="let")return Mb(2);await xt("desk",2.2),await Sb(),Cb()}var Er=[.74,.77];async function Gg(){let n=[["stand",1.02,2.1],["stand",.92,1.62],["stand",.84,1.22]],e=0;for(D.path=n;y.live&&!y.beside;){if(await Xe(()=>!y.live||y.beside||D.unseen>2.2&&!y.hold&&!y.scare&&oa(),60),!y.live||y.beside)return;if(D.unseen<=2.2)continue;let[t,i,r]=n[l5(e,n.length-1)];e<n.length&&(sn(t,{x:i,z:r,stare:1}),D.stare=1,G("step0",{at:[i,.05,r],g:.35}),G("drip",{at:[i,.05,r],g:.5,delay:.3}),e++),D.unseen=0,await k(3)}}var En=(n,e=.4,t)=>bg(n,e,{who:"On the phone",...t}),bi=(n,e=.4)=>nr(n,e,y.beside?"Next to you":"Behind you"),Ko=(n=1.1)=>{b.grab||At(...jn().toArray(),n)},Wh=()=>{b.grab||At(1.7,.95,.25,1)};async function Tb(){xr("open"),await jt("y_bunk",.3),wt(.55,1),await En("p_lee",.3);let n=pe.seen.call;n||await En("p_leg",.5),G("sag",{at:Ts,g:1.2}),sn("sit",{stare:0}),await k(.5),y.live=!0,await bi("i_who",.5),br(.2,()=>{Jt(.8)||si("Drag to look behind you",5)}),await jt("y_hes",.7),Ko(),await Xe(()=>Jt(.8),1.6),await bi("i_dont",.4),kt(),n||(await jt("y_why",.4),await bi("i_forgot",.5),await En("p_who",.8),await En("p_voice",.5)),await En("p_notme",.3),await bi("i_good",.4),pe.seen.call=!0,Gn(),Gg(),Ab()}var pb={sun:{t:"\u201CWhat are we doing on Sunday?\u201D",ask:"q_sun",run:async()=>{await En("p_sun",.3),await bi("i_sun",.4)}},gun:{t:"\u201CWho carried the gun today?\u201D",ask:"q_gun",run:async()=>{await En("p_gun",.35),await bi("i_gun",.4)}},plank:{t:"\u201CWhat happened at the plank?\u201D",ask:"q_plank",run:async()=>{await En("p_plank",.4),await bi("i_plank",.5)}},sho:{t:"\u201CWhich shoulder?\u201D",ask:"q_sho",run:async()=>{await En("p_sho",.4),D.rub=1,await bi("i_sho",.6),await jt("y_sho",.4),await bi("i_sho2",.5),D.rub=0}},tart:{t:"\u201CWho gets the last tart?\u201D",ask:"q_tart",when:()=>y.tin,run:async()=>{await En("p_tart",.4),await bi("i_tart2",.5),await jt("y_tart2",.4),await bi("i_tart3",.5)}}};async function Ab(){y.asked||=new Set;let n="top",e=()=>ce.now-y.idle;for(y.idle=ce.now,T5();y.live;){let t=Object.entries(pb).filter(([o,l])=>!y.asked.has(o)&&(!l.when||l.when())),i=t.length&&y.asked.size<3,r=n==="ask"?[...t.map(([o,l])=>({t:l.t,id:o})),{t:"Not now",id:"back",act:!0}]:[...i?[{t:"Ask them something",id:"ask",act:!0}]:[],{t:"\u201CSergeant!\u201D",id:"sergeant"},{t:"Put the phone down",id:"down",act:!0},{t:"Pull the wire out",id:"wire",act:!0}];if(y.want)return y.want=!1,mb();if(y.scare){await Xe(()=>!y.scare);continue}let s=await Jn(r);if(!y.live)return;if(s==="wait"||!s){await Xe(()=>!y.scare);continue}if(s==="ask"||s==="back"){n=s==="ask"?"ask":"top";continue}if(s==="sergeant")return vp();if(s==="down")return dp();if(s==="wire")return R5();if(s==="match")return mb();n="top",y.talking=!0;let a=pb[s];y.asked.add(s),Gs("ask"),s==="sho"&&Hs("shoulder"),s==="tart"&&Hs("tart"),await jt(a.ask,.35),await a.run(),y.asked.size>=3&&await En("p_nomore",.5),y.talking=!1,y.idle=ce.now,y.asked.size>=2&&!y.both&&await Eb()}}async function T5(){let n=0;for(;y.live;){if(await k(.5),!y.live)return;if(y.talking||y.scare||!Sd()){y.idle=ce.now;continue}let e=ce.now-y.idle;if(e>9&&n<1&&(n=1,En("p_still",.3)),e>17&&!y.both&&(Ia("wait"),await Eb(),n=1),e>40&&y.both)return Ia("wait"),E5()}}async function Eb(){if(y.both=y.scare=!0,!_.held){y.scare=!1;return}Wh(),wt(.15,.5),await k(.5),bg("p_listen",.2,{who:"On the phone"}),await k(.34),G("i_listen",{at:jn().toArray(),g:1.6,wet:.4}),await k(1.7),D.state!=="gone"&&Jt(1)&&await Xe(()=>!Jt(1),2.2),D.y=-9,sn("stand",{x:Er[0],z:Er[1],gain:.72,stare:1}),D.y=-9,b.grab||At(1.5,.9,2.3,1.3),await k(1.1),Pb(1.9,2.3,.7)||Ot("(His bed is empty.)","",2,0),await k(.9),await En("p_down",.35),b.glance=null,y.beside=!0;let n=K(-.17,-.02,.03).applyMatrix4(te.matrixWorld);G("i_down",{at:n.toArray(),g:1.3,wet:0,ref:.5,lp:3600}),Ot("Put down.","In your other ear",2.4,0),He([10,30,60]),await k(.9),D.y=0,sn("stand",{x:Er[0],z:Er[1],gain:.72,stare:1}),D.stare=1,await Xe(()=>Jt(.6),1.6)||At(...jn().toArray(),1.6),await Xe(()=>Jt(.6),2.6),Zi(.35,.3),b.shake=.22,He([30,40,80]),Rb(),await k(1.7),Zi(.08,2),Wh(),await k(.8),y.live&&await Se("They both knew everything we\u2019d said out loud.",3),y.scare=!1,y.idle=ce.now}async function Rb(){for($i.drops=[];y.beside&&(y.live||y.truth)&&!D.boy;){let n=jn();if(n.y-=.1,n.x+=.3,n.z-=.16,await k(1.3+Ar()*1.6),!y.beside||D.boy)return;A_(n,.782,()=>{G("drip",{at:[1.35,.78,.5],g:oa()?.9:.3}),$i.drops.push([650+(Ar()-.5)*74,628+(Ar()-.5)*60,12+Ar()*20]),$i.drops.length>14&&$i.drops.shift(),Fa()})}}async function mb(){for(y.talking=!0,$n(K(1.585,.7735,.545),"pinch","i",1.2,K(.3,1,.2)),G("tap",{at:[1.58,.78,.54],g:.4,rate:1.7}),Ki(""),He(10),await k(.5),await jt("q_match",.4),await bi("i_match",.6),await En("p_match",.9),await En("p_long",.6),await jt("y_cannot",.5),await En("p_both",.8),await Se("I never heard it break.",2.4),Hs("match"),Gs("match"),y.beside||(y.beside=!0,sn("stand",{x:Er[0],z:Er[1],gain:.72,stare:1})),Ko(1.3),await Xe(()=>Jt(.7),2),y.stop=!0,wt(.2,.5),await jt("y_both",.4),D.stare=1,wt(0,.25),Je("fan",0,.3),await k(2.2),await bi("i_how",1.6),await jt("y_how",.4),await k(2.8),await bi("i_please",.9),wt(.5,1.2),Je("fan",1,1.5),y.caught=!0,y.talking=!1,Wh();;)if(await Jn([{t:"\u201CSergeant!\u201D",id:"sergeant"}])==="sergeant")return vp()}async function dp(){if(y.live=!1,Gs("down"),kt(),ta(),wt(.8,1),await k(1),Ko(),await Xe(()=>Jt(.8),2),await bi("i_sleep",.6),await Se("He was right there. So the one on the phone had to be the ghost.",4),y.late)return Zh("nobody");await zt(1,.9),Hg("down")}async function A5(){if(y.beside=!1,sn("sit",{eyes:1}),tn("desk"),y.ringing=!0,await zt(0,.9),await k(1.4),Un("Tap the phone to answer",K(...Xo),{words:1.8,secs:24}),y.canLift=!0,await Xe(()=>_.held||y.gaveUp,26),y.canLift=!1,kt(),!_.held)return y.ringing=!1,Zh("nobody");y.ringing=!1,await k(.6),Cb()}async function E5(){return y.live=!1,Ot("(A wet hand closes over yours, and puts the phone down.)","",3.4,0),He([40,60,90]),b.shake=.3,await k(.7),ta(),await k(1.8),dp()}async function R5(){y.live=!1,Gs("wire"),Wh(),await xt("cradle",.8),$n(K(1.86,.74,.05),"grip","m",1),await k(.55),ge.cut=!0,ge.wire.visible=!1,G("rattle",{at:[1.86,.6,.05],g:1}),G("crackle",{via:"phone",g:.9}),He([30,30,60]),b.jolt=.7,await k(.8),xr(null),ta(),wt(.7,1),await k(1.1),await xt("desk",.8),Ko(),await Xe(()=>Jt(.8),2.4),await bi("i_sleep",.7),await Se("He was right there. So the one on the phone had to be the ghost.",3.8),await Se("I slept very well.",2.4),Zh("wrong")}async function Cb(){xr("open"),wt(.5,1),await jt("y_bunk",.4),await En(y.first==="let"?"p_let1":"p_weak",1),await En(y.first==="let"?"p_let2":"p_weak2",.6),y.live=!0,D.state!=="sit"&&sn("sit",{}),y.late=!0,Gg();let n=0,e=Xe(()=>!y.live,30).then(t=>{!t&&y.live&&Ia("down")});for(;;){let t=await Jn([{t:"\u201CSergeant!\u201D",id:"sergeant"},{t:"Put the phone down",id:"down",act:!0}]);if(t==="sergeant")return vp();if(t==="down"||++n>6)return dp()}}async function vp(){y.live=!1,y.truth=!0,y.how=y.caught?"match":y.asked?.size?"asked":"none",Gs(y.late?"late":"first"),kt(),wt(.6,.6),Zi(0,.6),await jt("y_wake",.3),y.beside||(y.beside=!0,Jt(1)&&await Xe(()=>!Jt(1),1.5),sn("stand",{x:Er[0],z:Er[1],gain:.72,stare:1})),D.stare=1,Rb();for(let a of["tan","hafiz","lim"])G("blanket",{at:Vh(a),g:.8,delay:Ar()*.6});for(let a=0;a<6;a++)G("mine",{at:[0,.05,3.6-a*.6],g:1.6,delay:.5+a*.2});await On("t_who","Tan",{at:Vh("tan"),g:2.2,wet:.7},.3).then(a=>k(a.len+.5)),y.late?(await jt("y_ravi",.8),Ot("(Only rain.)","",2.4,2),await k(2.2),await Se("Somebody shouted, here. This time it was me.",3.4)):(Wh(),await En("p_tell",.5),await Jn([{t:"\u201CI said you\u2019re here.\u201D",id:"said"}]),await jt("y_said",1.8),await En("p_lee3",.5),await jt("y_what",.5),await En("p_story",1.4),await En("p_rahim",.9));let n=[.05,1.55,.35];G("latch",{at:[-.4,1,0],g:1.1}),_.doorTo=1.15,_.T.spill=.6,G("door_open",{at:[0,1,0],g:1,rate:1.25});for(let a=0;a<5;a++)G("boot"+a%3,{at:[.1,.1,-1.6+a*.4],g:.9,delay:a*.2});tr(n,[b.p.x,1.2,b.p.z],1.3,9),b.grab||At(...n,1.5),await k(1);let e=[.95,1.62,1.66];await pt("s_medic",[.02,1.6,.5],.3);for(let a=0;a<6;a++)G("boot"+a%3,{at:[.2-a*.3,.1,-.8-a*.4],g:.8-a*.1,delay:a*.22});for(let a=0;a<4;a++)G("boot"+a%3,{at:[.1+a*.25,.1,.6+a*.3],g:1,delay:a*.3});for(let a=1;a<=12;a++)br(a*.1,()=>{let o=a/12;tr([.05+.9*o,1.58,.35+1.31*o],[b.p.x,1.2,b.p.z],1.3,9)});b.grab||k(.7).then(()=>At(...e,1)),await k(1.3),await pt("s_who",e,.4),Ko(1.3),await nr("i_nobody",.5,"Next to you");let t=jn();tr(e,t.toArray(),1,5),await k(1.9),tr(e,[b.p.x,b.p.y-.05,b.p.z],1.1,4),b.grab||At(...e,1),await k(1.4),tr(e,t.toArray(),1,4),Ko(1),await k(1.5),D.stare=1,await pt("s_first",e,.4),await Jn([{t:"\u201CI said first, Sergeant. Then I looked.\u201D",id:"first"}]),await jt("y_said2",.7),await jt("y_nothere",.4),Ko(1.5),await Xe(()=>Jt(.8),1.5),_.beam.k=0,et.on=!1;for(let a of[.1,1,0])Ne.lamp.value.multiplyScalar(a),_.T.lamp=a,_.L.lamp=a,await k(.07);_.T.lamp=_.L.lamp=0,wt(0,.1),await k(.75),G("gasp",{at:Vh("tan"),g:1.6,rate:1.15}),sn("stand",{x:Er[0],z:Er[1],boy:!0,stare:1}),D.boy=!0,D.stare=1,tr(e,K(D.x,1.46,D.z).toArray(),1,40),_.beam.now=.9,_.T.lamp=.55,He([40,60,140]),b.shake=.4,Zi(.4,.15),y.beside=!1,await k(2.6),Zi(.05,2.5),wt(.4,2);let i=()=>[D.x,1.45,D.z];await Hh("a_came",1.1),await Hh("a_out",.5),await Hh("a_nobody",1.3),await pt("s_rahim",e,1.2,{g:1.7}),await pt("s_know",e,.8,{g:1.7}),G("handle",{at:[-2.9,1,1.4],g:1}),G("third",{at:[-2.9,1,1.4],g:1.2,delay:.5}),ge.thirdTo=1,Je("rainOut",2.2,.8),Je("rain",1.6,1),_.T.moon=1.3,await k(.7),Xh(.8),D.follow=!1,b.grab||At(-2.9,1.2,1.4,1.1),D.onStep=()=>G("step"+(D.foot=1-(D.foot||0)),{at:[D.x,.05,D.z],g:.9});let r=[],s=jl(-1.2,1.42,.62);for(let a=0;a<6;a++)br(.4+a*.5,()=>{r.push([a%2,.55-a*.32,.95+a*.09+(a%2?.07:-.07),-Bg/2]),Dl(r)});await s,await jl(-2.72,1.36,.62),await jl(-3.7,1.36,.62),Ga(),ee.ravioff.visible=ge.stain.visible=!0,ee.ravicover.visible=ee.kitbag.visible=!1,tr([-.6,1.6,1],[-2.9,1,1.36],1.2,5),await pt("s_wait",[-.6,1.6,1],.6,{g:2.6}),G("ring",{at:[-6,1,-4],g:0}),await pt("s_stay",[-.4,1.6,1],.4),await hc(4,[-.5,.1,1],[-2.6,.1,1.36],{gap:.26}),await zt(1,.8),y.knows=!!y.caught,pe.resume={at:"range",late:!!y.late,first:y.first,knows:y.knows,tin:!!y.tin,how:y.how},Gn(),Wg()}async function Wg(n){y.live=y.truth=!1,_.held=!1,xr(null),_.beam=null,et.on=!1,Ga(),await J_(n),y.phase="end",ko(!0),y.late?await Db():await Lb(),ac(y.late?"both":"seven")}var Hh=async(n,e)=>{let t=await On(n,"The boy",{at:[D.x,1.45,D.z],g:1.8,wet:.6,ref:1.3},e);await k(t.len+e)};async function Zh(n){y.phase="end",kt(),y.live=y.truth=!1,Ne.shut.value<.9&&await zt(1,.9),_.beam=null,et.on=!1,xr(null),n==="wrong"&&await C5(),n==="nobody"&&await I5(),n==="present"&&await P5(),ac(n)}async function C5(){Ga(),wt(0,.6),Je("fan",.5,1),await xi("Sunday","Ravi\u2019s house. A table full of food.",3);let n=[-.9,1.2,-1],e=[1.1,1.1,-.9],t=te.position,i=l=>[t.x+l[0],t.y+l[1]-1.2,t.z+l[2]];(async()=>{for(;y.phase==="end"&&!y.hushed;)G(Ar()<.5?"tap":"clack",{at:i([Ar()*1.4-.7,.8,-.8]),g:.22,rate:1.7+Ar()*.6}),await k(.5+Ar()*1.1)})();let s=async(l,c)=>{let u=await On(l,"Ravi\u2019s mum",{at:i(n),g:1.9,wet:.4,ref:1.4},c);await k(u.len+c)},a=l=>jt(l,.4);await s("m_eat",.5),await a("y_wash"),await s("m_wah",.4),await a("y_promise"),Ot("(She laughs.)","",1.8,2),await k(1.6),await s("m_quiet",.7),await s("m_nice",1.4);let o=await On("i_cooking","Ravi",{at:i(e),g:1.8,wet:.3,ref:1.4},.3);await k(o.len+.4),y.hushed=!0,Je("fan",0,.4),await k(1.3),Ot("(She stops chewing.)","",2,2),await k(1.6);for(let l=0;l<5;l++)G("drip",{at:i([1.1,.1,-.9]),g:1.1}),l||Ot("(Water is dripping from his chair.)","",3.4,2),await k(.95-l*.1);await k(.6)}async function I5(){Ga(),_.dawn=1,_.T.lamp=0,_.T.tube=0,_.T.moon=.9,await Se("In the morning I told Tan a ghost called me. He laughed. Ravi laughed also.",4.4),await Se("So I told myself I\u2019d been right.",2.8),await Se("On Saturday everybody went home. Ravi too.",3),ee.ravicover.visible=ee.kitbag.visible=ee.ravishape.visible=!1,ee.ravioff.visible=ge.stain.visible=!0,tn("him"),Dl([[2,1,1.7,0],[2,1.25,1.55,.3],[0,.7,1.45,1.2],[1,.4,1.3,1.4]]),wt(.4,.5),Je("rain",0,.5),Je("rainOut",0,.5),await xi("Monday","Bunk 44",2.2),await zt(0,1.4),G("drip",{at:[1.6,.1,2.1],g:1}),Ot("(His bed is empty. The mattress is soaking wet.)","",3.6,0),await k(1),G("drip",{at:[1.5,.1,2.1],g:1}),await k(2.8);let n=[.2,1.3,1.9];await pt("s_opened",n,.7,{g:1.6}),await pt("s_died",n,.9,{g:1.6}),await pt("s_counted",n,1.2,{g:1.6}),G("drip",{at:[1.6,.1,2.1],g:1}),await pt("s_call",n,1.6,{g:1.6}),await zt(1,1.2)}async function P5(){await Se("I was so tired. I was asleep before I thought about it.",3.4),_.dawn=1,_.T.lamp=0,wt(.35,.5),Je("rain",0,.5),Je("rainOut",0,.5),tn("top"),sn("stand",{x:1,z:1.15,follow:!0,stare:1}),D.stare=1,_.minutes=360,G("koel",{at:[2,3,12],g:.5,ref:4}),await xi("0600","Roll call",2),await zt(0,1.4),await k(.8);let n=[.1,1.6,.7];b.grab||At(D.x+.12,1.32,D.z,1.1),await pt("s_ravi",n,.8,{g:1.8}),await nr("r_ravi",.7),await pt("s_correct",n,1.4,{g:1.8}),await zt(1,1.2)}async function Ib(n,e){Ga(),pg(),Dl([]),kd(),_.held=!1,ee.receiver.visible=!0,_.door=_.doorTo=0,_.dawn=n,Object.assign(_.T,{lamp:n<1?.28:.34,corr:.4,tube:n<1?.3:.42,spill:0,moon:.9,amb:1.2}),Object.assign(_.L,_.T),_.tubeF=1,Ne.sat.value=1,_.minutes=360,wt(.35,.5),Je("rain",n<1?.8:0,.5),Je("rainOut",n<1?.8:0,.5),Je("fan",.6,.6),ee.ravicover.visible=ee.kitbag.visible=ee.ravishape.visible=!1,ee.ravioff.visible=ge.stain.visible=!0,tn("parade"),n===1&&G("koel",{at:[2,3,12],g:.5,ref:4,delay:1.5}),await xi("0600",e,3);let t=oc.kumar;hc(2,[.2,.1,4],[-.2,.1,3.2]),zt(0,1.6),await k(.5);for(let r of["kumar","goh"]){await pt("s_"+r,t,.1);let s=Vh(r),a=await On("r_"+r,"",{at:[s[0]*.85,s[1],s[2]],g:1.7,wet:.7},.05);await k(a.len+.4)}let i=[.45,1.6,2.2];return hc(2,[.1,.1,3],[.45,.1,2.3]),b.grab||At(...i,1),await pt("s_lee",i,.1),await Jn([{t:"\u201CHere, Sergeant.\u201D",id:"here"}]),await jt("present",.6),b.grab||At(1.9,.7,2.4,.9),await pt("s_ravi",i,.5),i}var lc=[-2.35,1.36],Pb=(n,e,t=.5)=>{let i=b.yaw+b.ox-Gh(-(n-b.p.x),-(e-b.p.z));return up(Gh(h5(i),u5(i)))<t};async function Lb(){let n=await Ib(1,"The rain had stopped. Ravi was in the operating theatre."),e=!1;k(8).then(()=>{e||pt("s_ravi2",n,.1)}),await Jn([{t:"\u201CIn hospital, Sergeant.\u201D",id:"hospital"}]),e=!0,await jt("y_hosp",.6),await pt("s_seven",n,.7),G("cover",{at:[n[0],1.2,n[2]],g:.9}),await k(1),await Se("He closed the book. He didn\u2019t leave.",2.6),await pt("s_rec",n,1),wt(.12,1),Je("fan",.1,1),await k(2.4),sn("stand",{x:lc[0],z:lc[1],boy:!0,follow:!1,bright:.85}),dt.bow=dt.bowTo=.8,await pt("s_rec2",n,1.4),await Hh("a_here",.4),He([12,50,20]),b.grab||At(lc[0],1.35,lc[1],1.2),await Xe(()=>Jt(.8),3),await k(1.2);let t=[-.9,1.55,1.9];hc(3,[.4,.1,2.2],[-.9,.1,1.9],{gap:.55}),await k(1.4),await pt("s_nine",t,.8,{g:1.9}),await pt("s_bed",t,.9,{g:1.9}),await pt("s_batch",t,1.6,{g:1.9}),await pt("s_sorry",t,1.8,{g:1.9}),dt.bowTo=0,await k(1.6),await Hh("a_home",1.1),await pt("s_can",t,.9,{g:1.9}),G("handle",{at:[-2.9,1,1.4],g:.8}),G("third",{at:[-2.9,1,1.4],g:1.1,delay:.4}),ge.thirdTo=1,_.T.moon=1.5,_.T.spill=.5,G("koel",{at:[-6,3,1.4],g:.7,ref:4,delay:1.4}),await k(1.8),D.onStep=()=>G("step"+(D.foot=1-(D.foot||0)),{at:[D.x,.05,D.z],g:.6}),await jl(-3.6,1.36,.5),Ga(),await k(.6),await Se("For the first time, there was sun outside.",3.4),await zt(1,1.8),Zo()}async function Db(){let n=await Ib(.3,"It was still raining. Nobody had slept.");await k(2.6),await Se("Nobody said he was here.",2.6),wt(.2,.6),G("handle",{at:[-2.9,1,1.4],g:1}),He([20,40,60]),await k(.9),_.stay=!0,dt.bow=dt.bowTo=.5;let e=[[Be.it,-2.55,1.74,"fig_it"],[Be.ravi,-2.62,1.1,"fig_ravi"]];for(let[r,s,a]of e)Object.assign(r,{on:!0,x:s,z:a,yaw:Gh(b.p.x-s,b.p.z-a),y:0,lit:1,warm:0,rx:0,rz:0,gain:r===Be.it?.8:.95});G("third",{at:[-2.9,1,1.4],g:1.2}),ge.thirdTo=1,Je("rainOut",2.2,.8),_.T.moon=1.2,b.grab||At(-2.6,1.25,1.42,1.1),await k(2.6),G("drip",{at:[-2.5,1,1.5],g:1}),await Se("Two boys were standing at the third door. One of them was Ravi.",3.4),await pt("s_shout",[-.6,1.55,2.2],1.4,{g:1.9}),dt.bowTo=0,await k(1.2),await Jn([{t:"\u201CSorry, bro.\u201D",id:"sorry"}]),await jt("y_sorry2",1.6);let i=await On("r_stupid","Ravi",{at:[-2.62,1.45,1.1],g:2,wet:.5,ref:1.6},.3);await k(i.len+1.8),await zt(1,.35),Be.it.on=Be.ravi.on=!1,_.stay=!1,Je("rain",0,1.2),Je("rainOut",0,1.2),_.dawn=1,Zo(),await k(.8),await zt(0,.8),G("drip",{at:[-2.5,.1,1.5],g:1}),await Se(Pb(lc[0],lc[1])?"The rain stopped.":"The rain stopped. When I looked again, there was nobody there.",3.4),await zt(1,1.6)}function L5(){if(y.canLift&&!_.held){qr();return}if(!(!_.held||ce.now-_.liftedAt<2.4)&&!(!y.live||y.talking||y.scare||!Sd())){if(!(ce.now<_.hangAsk)){_.hangAsk=ce.now+3.2,si("Tap once more to put it down",3);return}_.hangAsk=0,Ia("down")}}Oa([{id:"matchLive",when:()=>y.live&&_.held&&!y.scare&&!y.late&&!y.caught,hit:As(1.585,.785,.545,.16,.09,.15),tap:()=>{He(8),Sd()&&!y.talking?Ia("match"):y.want=!0}},{id:"phoneLive",when:()=>y.phase==="call"&&(_.held||y.canLift),hit:As(1.72,.87,.26,.34,.26,.3),tap:L5},{id:"title",when:()=>y.phase==="title",hit:()=>0,tap:()=>rt.title()}]);Y0(["myBunk","him","tin","slip","third","second","first","boots","phoneLook","matchLook","bookLook","sleepers","matchLive","phoneLive","title","strike","draw","onward","toRavi","takeHand","holdHand","openHand","offHand","lockRavi","putback","p_photo","window","torch","orders","directory"]);var kb=async(n,e={})=>{yb(),td(),Object.assign(y,e),ko(!0),document.querySelector("#chapters").hidden=!0,So([Yh(),Pl()[0]]),pp(),je.sheets.forEach(t=>t.bend()),Vg(),gb(),xb(),await qo(),n==="look"&&(sn("lie",{eyes:0,turned:.4}),_.T.lamp=1.5,tn("desk"),Ki("desk"),wb()),n==="phone"&&xp(!0),n==="rescue"&&(Ne.shut.value=1,Wg(e.from)),(n==="seven"||n==="both")&&(Ne.shut.value=1,y.phase="end",(n==="seven"?Lb:Db)().then(()=>ac(n))),n==="hut"&&fb(e.part).then(()=>{e.part<4&&bb()}),n==="call"&&(Ki("desk"),sn("lie",{eyes:1}),_.T.lamp=1.35,y.phase="call",y.busy=!0,tn("desk"),qr(),k(.4).then(Tb)),n==="ask"&&(Ki("desk"),_.T.lamp=1.35,y.phase="call",y.busy=!0,tn("desk"),qr(),sn("sit",{stare:0}),y.live=!0,k(2.6).then(()=>{Gg(),Ab()})),n==="truth"&&(y.phase="call",y.busy=!0,_.T.lamp=1.35,tn("desk"),qr(),y.beside=!0,sn("stand",{x:Er[0],z:Er[1],gain:.72,stare:1}),k(.4).then(vp)),["wrong","nobody","present"].includes(n)&&Zh(n)};var Nb=n=>document.querySelector(n);function Jh(n){Kv(n),Qd(n),$0(n),_.expo=pe.bright,o0(n),v0(n),B_(n),y_(n),E_(n,te),r_(n,Be,ee,D,dt),Py(n),k_(n),Av(n),Ra(n),ay(n)}var yp=0,qg=!1;function Ub(n){if(qg)return;if(requestAnimationFrame(Ub),window.HOLD){yp=n;return}let e=(n-yp)/1e3;if(yt.half&&e<.0265||(yp=n,Lo.on))return;let t=Math.min(.4,e);do{let i=Math.min(.05,t);Jh(i),t-=i}while(t>.002);Rn.render(Ze,te),uv(e)}function D5(){Os.addEventListener("pointerdown",n=>{jc("input"),n.preventDefault();try{Os.setPointerCapture(n.pointerId)}catch{}_d(),Z0(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),Os.addEventListener("pointermove",n=>J0(n.pointerId,n.clientX,n.clientY)),Os.addEventListener("pointerup",n=>K0(n.pointerId)),Os.addEventListener("pointercancel",n=>za(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>Sn.ctx&&_d(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||fv());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])Os.addEventListener(n,e=>e.preventDefault(),{passive:!1})}function k5(n){if(n.preventDefault(),qg)return;qg=!0,za(),Fl(!0);let e=gv()&&!Vs,t={roll:"roll",night:"roll",call:"bunk",rescue:"road"}[y.phase];Jc(e?"The picture stopped.<br>Your place is saved.<br>Tap to go back.":"The picture stopped.<br>Tap to start this chapter again.",()=>{if(!e&&t)try{let i=new URL(location.href);for(let r of["range","roll","bunk","road"])i.searchParams.delete(r);i.searchParams.set(t,""),location.replace(i);return}catch{}location.reload()})}async function N5(){let n=Nb("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!Rn.getContext())throw Error("webgl");ty(),await Promise.all([cv(r=>t(r*.95)),Tv(),Iv(),Cv()]),x0(),Iy(),T_();let i=innerWidth;addEventListener("resize",()=>{innerWidth!==i&&(i=innerWidth,za()),Al(),q0(),Lo.on&&(o0(0),Rn.render(Ze,te))}),Al(),Nn.release=()=>za(),Sn.lost=wy,_b(async()=>{await _d(),bd(pe.sound)}),uc(),Jh(1/60),Rn.compile(Ze,te);for(let r in ee)ee[r].userData.v=ee[r].visible,ee[r].visible=!0;Rn.render(Ze,te);for(let r in ee)ee[r].visible=ee[r].userData.v;Jh(1/60),Rn.render(Ze,te),t(1),D5(),Os.addEventListener("webglcontextlost",k5),Nb("#load").classList.add("gone"),jc("cover"),requestAnimationFrame(r=>{yp=r,Ub(r)}),qo()}catch(i){console.error(i),Jc("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={LOG:El,folk:nn,loadFolk:Zl,standing:Bd,sitting:Rh,cast:Bt,GAIN:Yl,drawRaw:()=>Rn.render(Ze,te),R:me,boy:dt,poseBoy:ip,armParts:V_,H:M,E:Ve,fist:he,him:D,put:sn,headAt:jn,seen:Jt,loadHim:qo,finish:ac,P:ge,headOf:ys,jump:kb,go:xt,turnTo:At,match:{lay:Ki,slide:Ad,carry:Dy},hut:{show:Ba,pose:Li,chest:Go,evening:cp,recruit:Yd},glare:et,reach:pn,drop:Wn,G:y,W:_,U:Ne,rig:b,reset:tn,ST:mt,world:_0,obj:ee,hand:Lt,cam:te,perf:yt,clock:ce,touch:j0,saved:pe,save:Gn,play:G,A:Sn,fig:Be,lightning:Xh,frame:Jh,title:uc,gl:Rn,scene:Ze,async run(n,e=1/30){for(let t=0;t<n;t+=e)Jh(e),await 0,await 0,await 0,await 0},draw:()=>Rn.render(Ze,te)});N5();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
