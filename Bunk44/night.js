(()=>{var Q_=Object.defineProperty;var Mg=(n,e)=>{for(var t in e)Q_(n,t,{get:e[t],enumerable:!0})};var Kg=0,Tp=1,Qg=2;var dc=1,jg=2,rl=3,ia=0,xi=1,hi=2,Va=0,sl=1,es=2,Ap=3,Ep=4,e1=5;var Ha=100,t1=101,n1=102,i1=103,r1=104,s1=200,a1=201,o1=202,l1=203,Rp=204,Cp=205,c1=206,h1=207,u1=208,f1=209,d1=210,p1=211,m1=212,g1=213,v1=214,Kh=0,Qh=1,jh=2,$o=3,eu=4,tu=5,nu=6,iu=7,Ip=0,x1=1,y1=2,ts=0,Pp=1,Lp=2,Dp=3,Np=4,Up=5,kp=6,Fp=7;var Op=300,Es=301,ra=302,pc=303,mc=304,Ko=1e3,Xr=1001,ru=1002,mn=1003,Au=1004;var zp=1005;var Qn=1006,_1=1007;var ns=1008;var Hi=1009,Bp=1010,Vp=1011,al=1012,Eu=1013,Cr=1014,ar=1015,Ir=1016,Ru=1017,Cu=1018,Ga=1020,Hp=35902,Gp=35899,Wp=1021,qp=1022,Gi=1023,Zr=1026,is=1027,Xp=1028,Iu=1029,sa=1030,Pu=1031;var Lu=1033,gc=33776,vc=33777,xc=33778,yc=33779,Du=35840,Nu=35841,Uu=35842,ku=35843,Fu=36196,Ou=37492,zu=37496,Bu=37488,Vu=37489,_c=37490,Hu=37491,Gu=37808,Wu=37809,qu=37810,Xu=37811,Yu=37812,Zu=37813,Ju=37814,$u=37815,Ku=37816,Qu=37817,ju=37818,ef=37819,tf=37820,nf=37821,rf=36492,sf=36494,af=36495,of=36283,lf=36284,bc=36285,cf=36286;var $l=2300,su=2301,Jh=2302,xp=2303,yp=2400,_p=2401,bp=2402;var b1=3200;var Yp=0,w1=1,or="",zi="srgb",Fa="srgb-linear",Kl="linear",Zt="srgb";var $h=7680;var S1=519,M1=512,T1=513,A1=514,Zp=515,E1=516,R1=517,Jp=518,$p=519,C1=35044;var Rs="300 es",rr=2e3,Ql=2001;function j_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var eb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(eb.Float16Array=Float16Array);function tb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function jl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function I1(){let n=jl("canvas");return n.style.display="block",n}var Tg={},Qo=null;function Kp(...n){let e="THREE."+n.shift();Qo?Qo("log",e,...n):console.log(e,...n)}function P1(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function lt(...n){n=P1(n);let e="THREE."+n.shift();if(Qo)Qo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=P1(n);let e="THREE."+n.shift();if(Qo)Qo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Yr(...n){let e=n.join(" ");e in Tg||(Tg[e]=!0,lt(...n))}function L1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var D1={[Kh]:Kh,[jh]:nu,[eu]:eu,[$o]:tu,[Qh]:Qh,[nu]:jh,[iu]:iu,[tu]:$o},Jr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jd=Math.PI/180,au=180/Math.PI;function wc(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[n&255]+li[n>>8&255]+li[n>>16&255]+li[n>>24&255]+"-"+li[e&255]+li[e>>8&255]+"-"+li[e>>16&15|64]+li[e>>24&255]+"-"+li[t&63|128]+li[t>>8&255]+"-"+li[t>>16&255]+li[t>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function Ut(n,e,t){return Math.max(e,Math.min(t,n))}function nb(n,e){return(n%e+e)%e}function $d(n,e,t){return(1-t)*n+t*e}function hf(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Qp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ib(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Qp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function rb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Qp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var im=class im{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};im.prototype.isVector2=!0;var At=im,Bt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[a+0],d=s[a+1],p=s[a+2],x=s[a+3];if(f!==x||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),C=Math.sin(b);g=Math.sin(g*b)/C,o=Math.sin(o*b)/C,l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+x*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+x*o;let b=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=b,c*=b,u*=b,f*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[a],h=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-o*d,e[t+2]=c*p+u*d+o*h-l*f,e[t+3]=u*p-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(s/2),h=l(i/2),d=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rm=class rm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ag.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ag.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kd.copy(this).projectOnVector(e),this.sub(Kd)}reflect(e){return this.sub(Kd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rm.prototype.isVector3=!0;var H=rm,Kd=new H,Ag=new Bt,sm=class sm{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],x=r[0],m=r[3],g=r[6],b=r[1],C=r[4],T=r[7],I=r[2],R=r[5],v=r[8];return s[0]=a*x+o*b+l*I,s[3]=a*m+o*C+l*R,s[6]=a*g+o*T+l*v,s[1]=c*x+u*b+f*I,s[4]=c*m+u*C+f*R,s[7]=c*g+u*T+f*v,s[2]=h*x+d*b+p*I,s[5]=h*m+d*C+p*R,s[8]=h*g+d*T+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*s,d=c*s-a*l,p=t*f+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=h*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qd.makeScale(e,t)),this}rotate(e){return Yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qd.makeRotation(-e)),this}translate(e,t){return Yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};sm.prototype.isMatrix3=!0;var ct=sm,Qd=new ct,Eg=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rg=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sb(){let n={enabled:!0,workingColorSpace:Fa,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Zt&&(r.r=Ts(r.r),r.g=Ts(r.g),r.b=Ts(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(r.r=Jo(r.r),r.g=Jo(r.g),r.b=Jo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===or?Kl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fa]:{primaries:e,whitePoint:i,transfer:Kl,toXYZ:Eg,fromXYZ:Rg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zi},outputColorSpaceConfig:{drawingBufferColorSpace:zi}},[zi]:{primaries:e,whitePoint:i,transfer:Zt,toXYZ:Eg,fromXYZ:Rg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zi}}}),n}var It=sb();function Ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ko,ou=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ko===void 0&&(ko=jl("canvas")),ko.width=e.width,ko.height=e.height;let r=ko.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ko}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ts(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ts(t[i]/255)*255):t[i]=Ts(t[i]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ab=0,jo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=wc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(jd(r[a].image)):s.push(jd(r[a]))}else s=jd(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function jd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ou.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var ob=0,ep=new H,jn=class n extends Jr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xr,r=Xr,s=Qn,a=ns,o=Gi,l=Hi,c=n.DEFAULT_ANISOTROPY,u=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=wc(),this.name="",this.source=new jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ep).x}get height(){return this.source.getSize(ep).y}get depth(){return this.source.getSize(ep).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Op)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ko:e.x=e.x-Math.floor(e.x);break;case Xr:e.x=e.x<0?0:1;break;case ru:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ko:e.y=e.y-Math.floor(e.y);break;case Xr:e.y=e.y<0?0:1;break;case ru:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Op;jn.DEFAULT_ANISOTROPY=1;var am=class am{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ut(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,T=(d+1)/2,I=(g+1)/2,R=(u+h)/4,v=(f+x)/4,E=(p+m)/4;return C>T&&C>I?C<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(C),r=R/i,s=v/i):T>I?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=R/r,s=E/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=v/s,r=E/s),this.set(i,r,s,t),this}let b=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(f-x)/b,this.z=(h-u)/b,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};am.prototype.isVector4=!0;var an=am,lu=class extends Jr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new jn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new jo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends lu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ec=class extends jn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cu=class extends jn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tu=class Tu{constructor(e,t,i,r,s,a,o,l,c,u,f,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,f,h,d,p,x,m)}set(e,t,i,r,s,a,o,l,c,u,f,h,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Fo.setFromMatrixColumn(e,0).length(),s=1/Fo.setFromMatrixColumn(e,1).length(),a=1/Fo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=a*u,d=a*f,p=o*u,x=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;t[0]=h+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;t[0]=h-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=o*u,x=o*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=x-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-x*f}else if(e.order==="XZY"){let h=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lb,e,cb)}lookAt(e,t,i){let r=this.elements;return Fi.subVectors(e,t),Fi.lengthSq()===0&&(Fi.z=1),Fi.normalize(),Xs.crossVectors(i,Fi),Xs.lengthSq()===0&&(Math.abs(i.z)===1?Fi.x+=1e-4:Fi.z+=1e-4,Fi.normalize(),Xs.crossVectors(i,Fi)),Xs.normalize(),Mh.crossVectors(Fi,Xs),r[0]=Xs.x,r[4]=Mh.x,r[8]=Fi.x,r[1]=Xs.y,r[5]=Mh.y,r[9]=Fi.y,r[2]=Xs.z,r[6]=Mh.z,r[10]=Fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],b=i[3],C=i[7],T=i[11],I=i[15],R=r[0],v=r[4],E=r[8],z=r[12],N=r[1],B=r[5],K=r[9],L=r[13],O=r[2],W=r[6],$=r[10],q=r[14],ie=r[3],G=r[7],oe=r[11],ge=r[15];return s[0]=a*R+o*N+l*O+c*ie,s[4]=a*v+o*B+l*W+c*G,s[8]=a*E+o*K+l*$+c*oe,s[12]=a*z+o*L+l*q+c*ge,s[1]=u*R+f*N+h*O+d*ie,s[5]=u*v+f*B+h*W+d*G,s[9]=u*E+f*K+h*$+d*oe,s[13]=u*z+f*L+h*q+d*ge,s[2]=p*R+x*N+m*O+g*ie,s[6]=p*v+x*B+m*W+g*G,s[10]=p*E+x*K+m*$+g*oe,s[14]=p*z+x*L+m*q+g*ge,s[3]=b*R+C*N+T*O+I*ie,s[7]=b*v+C*B+T*W+I*G,s[11]=b*E+C*K+T*$+I*oe,s[15]=b*z+C*L+T*q+I*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],b=l*d-c*h,C=o*d-c*f,T=o*h-l*f,I=a*d-c*u,R=a*h-l*u,v=a*f-o*u;return t*(x*b-m*C+g*T)-i*(p*b-m*I+g*R)+r*(p*C-x*I+g*v)-s*(p*T-x*R+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],b=t*o-i*a,C=t*l-r*a,T=t*c-s*a,I=i*l-r*o,R=i*c-s*o,v=r*c-s*l,E=u*x-f*p,z=u*m-h*p,N=u*g-d*p,B=f*m-h*x,K=f*g-d*x,L=h*g-d*m,O=b*L-C*K+T*B+I*N-R*z+v*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/O;return e[0]=(o*L-l*K+c*B)*W,e[1]=(r*K-i*L-s*B)*W,e[2]=(x*v-m*R+g*I)*W,e[3]=(h*R-f*v-d*I)*W,e[4]=(l*N-a*L-c*z)*W,e[5]=(t*L-r*N+s*z)*W,e[6]=(m*T-p*v-g*C)*W,e[7]=(u*v-h*T+d*C)*W,e[8]=(a*K-o*N+c*E)*W,e[9]=(i*N-t*K-s*E)*W,e[10]=(p*R-x*T+g*b)*W,e[11]=(f*T-u*R-d*b)*W,e[12]=(o*z-a*B-l*E)*W,e[13]=(t*B-i*z+r*E)*W,e[14]=(x*C-p*I-m*b)*W,e[15]=(u*I-f*C+h*b)*W,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,h=s*c,d=s*u,p=s*f,x=a*u,m=a*f,g=o*f,b=l*c,C=l*u,T=l*f,I=i.x,R=i.y,v=i.z;return r[0]=(1-(x+g))*I,r[1]=(d+T)*I,r[2]=(p-C)*I,r[3]=0,r[4]=(d-T)*R,r[5]=(1-(h+g))*R,r[6]=(m+b)*R,r[7]=0,r[8]=(p+C)*v,r[9]=(m-b)*v,r[10]=(1-(h+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Fo.set(r[0],r[1],r[2]).length(),o=Fo.set(r[4],r[5],r[6]).length(),l=Fo.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Mr.copy(this);let c=1/a,u=1/o,f=1/l;return Mr.elements[0]*=c,Mr.elements[1]*=c,Mr.elements[2]*=c,Mr.elements[4]*=u,Mr.elements[5]*=u,Mr.elements[6]*=u,Mr.elements[8]*=f,Mr.elements[9]*=f,Mr.elements[10]*=f,t.setFromRotationMatrix(Mr),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=rr,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===rr)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Ql)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=rr,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===rr)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===Ql)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Tu.prototype.isMatrix4=!0;var Mt=Tu,Fo=new H,Mr=new Mt,lb=new H(0,0,0),cb=new H(1,1,1),Xs=new H,Mh=new H,Fi=new H,Cg=new Mt,Ig=new Bt,$r=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ig.setFromEuler(this),this.setFromQuaternion(Ig,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$r.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hb=0,Pg=new H,Oo=new Bt,_s=new Mt,Th=new H,Xl=new H,ub=new H,fb=new Bt,Lg=new H(1,0,0),Dg=new H(0,1,0),Ng=new H(0,0,1),Ug={type:"added"},db={type:"removed"},zo={type:"childadded",child:null},tp={type:"childremoved",child:null},np=!0,ip=!0,Kr=class n extends Jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=wc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new $r,i=new Bt,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new ct}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=np,this.matrixWorldAutoUpdate=ip,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oo.setFromAxisAngle(e,t),this.quaternion.multiply(Oo),this}rotateOnWorldAxis(e,t){return Oo.setFromAxisAngle(e,t),this.quaternion.premultiply(Oo),this}rotateX(e){return this.rotateOnAxis(Lg,e)}rotateY(e){return this.rotateOnAxis(Dg,e)}rotateZ(e){return this.rotateOnAxis(Ng,e)}translateOnAxis(e,t){return Pg.copy(e).applyQuaternion(this.quaternion),this.position.add(Pg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lg,e)}translateY(e){return this.translateOnAxis(Dg,e)}translateZ(e){return this.translateOnAxis(Ng,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Th.copy(e):Th.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(Xl,Th,this.up):_s.lookAt(Th,Xl,this.up),this.quaternion.setFromRotationMatrix(_s),r&&(_s.extractRotation(r.matrixWorld),Oo.setFromRotationMatrix(_s),this.quaternion.premultiply(Oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ug),zo.child=e,this.dispatchEvent(zo),zo.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(db),tp.child=e,this.dispatchEvent(tp),tp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_s.multiply(e.parent.matrixWorld)),e.applyMatrix4(_s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ug),zo.child=e,this.dispatchEvent(zo),zo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xl,e,ub),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xl,fb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),np}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),np=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ip}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ip=e}};Kr.DEFAULT_UP=new H(0,1,0);var Kn=class extends Kr{constructor(){super(),this.isGroup=!0,this.type="Group"}},pb={type:"move"},el=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Kn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},N1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},La={h:0,s:0,l:0};function rp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ht=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=It.workingColorSpace){return this.r=e,this.g=t,this.b=i,It.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=It.workingColorSpace){if(e=nb(e,1),t=Ut(t,0,1),i=Ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=rp(a,s,e+1/3),this.g=rp(a,s,e),this.b=rp(a,s,e-1/3)}return It.colorSpaceToWorking(this,r),this}setStyle(e,t=zi){function i(s){s!==void 0&&parseFloat(s)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zi){let i=N1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}copyLinearToSRGB(e){return this.r=Jo(e.r),this.g=Jo(e.g),this.b=Jo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zi){return It.workingToColorSpace(ci.copy(this),e),Math.round(Ut(ci.r*255,0,255))*65536+Math.round(Ut(ci.g*255,0,255))*256+Math.round(Ut(ci.b*255,0,255))}getHexString(e=zi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(ci.copy(this),t);let i=ci.r,r=ci.g,s=ci.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(ci.copy(this),t),e.r=ci.r,e.g=ci.g,e.b=ci.b,e}getStyle(e=zi){It.workingToColorSpace(ci.copy(this),e);let t=ci.r,i=ci.g,r=ci.b;return e!==zi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+t,Tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tr),e.getHSL(La),Tr.s===0&&(Tr.h=La.h),La.s===0&&(La.h=Tr.h);let i=$d(Tr.h,La.h,t),r=$d(Tr.s,La.s,t),s=$d(Tr.l,La.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new Ht;Ht.NAMES=N1;var tc=class extends Kr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $r,this.environmentIntensity=1,this.environmentRotation=new $r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ar=new H,bs=new H,sp=new H,ws=new H,Bo=new H,Vo=new H,kg=new H,ap=new H,op=new H,lp=new H,cp=new an,hp=new an,up=new an,nc=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ar.subVectors(e,t),r.cross(Ar);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ar.subVectors(r,t),bs.subVectors(i,t),sp.subVectors(e,t);let a=Ar.dot(Ar),o=Ar.dot(bs),l=Ar.dot(sp),c=bs.dot(bs),u=bs.dot(sp),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ws.x),l.addScaledVector(a,ws.y),l.addScaledVector(o,ws.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return cp.setScalar(0),hp.setScalar(0),up.setScalar(0),cp.fromBufferAttribute(e,t),hp.fromBufferAttribute(e,i),up.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(cp,s.x),a.addScaledVector(hp,s.y),a.addScaledVector(up,s.z),a}static isFrontFacing(e,t,i,r){return Ar.subVectors(i,t),bs.subVectors(e,t),Ar.cross(bs).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ar.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Ar.cross(bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Bo.subVectors(r,i),Vo.subVectors(s,i),ap.subVectors(e,i);let l=Bo.dot(ap),c=Vo.dot(ap);if(l<=0&&c<=0)return t.copy(i);op.subVectors(e,r);let u=Bo.dot(op),f=Vo.dot(op);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Bo,a);lp.subVectors(e,s);let d=Bo.dot(lp),p=Vo.dot(lp);if(p>=0&&d<=p)return t.copy(s);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Vo,o);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return kg.subVectors(s,r),o=(f-u)/(f-u+(d-p)),t.copy(r).addScaledVector(kg,o);let g=1/(m+x+h);return a=x*g,o=h*g,t.copy(i).addScaledVector(Bo,a).addScaledVector(Vo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ks=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Er):Er.fromBufferAttribute(s,a),Er.applyMatrix4(e.matrixWorld),this.expandByPoint(Er);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ah.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ah.copy(i.boundingBox)),Ah.applyMatrix4(e.matrixWorld),this.union(Ah)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Er),Er.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Yl),Eh.subVectors(this.max,Yl),Ho.subVectors(e.a,Yl),Go.subVectors(e.b,Yl),Wo.subVectors(e.c,Yl),!fp(mb,Ho,Go,Wo,Eh)))return!1;Ys.subVectors(Go,Ho),Zs.subVectors(Wo,Go),Da.subVectors(Ho,Wo);let t=[0,-Ys.z,Ys.y,0,-Zs.z,Zs.y,0,-Da.z,Da.y,Ys.z,0,-Ys.x,Zs.z,0,-Zs.x,Da.z,0,-Da.x,-Ys.y,Ys.x,0,-Zs.y,Zs.x,0,-Da.y,Da.x,0];return fp(t,Ho,Go,Wo,Eh)?(Rh.crossVectors(Ys,Zs),t=[Rh.x,Rh.y,Rh.z],fp(t,Ho,Go,Wo,Eh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ss=[new H,new H,new H,new H,new H,new H,new H,new H],Er=new H,Ah=new Ks,Ho=new H,Go=new H,Wo=new H,Ys=new H,Zs=new H,Da=new H,Yl=new H,Eh=new H,Rh=new H,Na=new H,mb=[1,0,0,0,1,0,0,0,1];function fp(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Na.fromArray(n,s);let o=r.x*Math.abs(Na.x)+r.y*Math.abs(Na.y)+r.z*Math.abs(Na.z),l=e.dot(Na),c=t.dot(Na),u=i.dot(Na);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var In=new H,Ch=new At,gb=0,zt=class extends Jr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=C1,this.updateRanges=[],this.gpuType=ar,this.version=0,this._normalizationScale=e!==void 0?Qp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ch.fromBufferAttribute(this,t),Ch.applyMatrix3(e),this.setXY(t,Ch.x,Ch.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ib(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rb(e,this.array)}};var ic=class extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var rc=class extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var sr=class extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},vb=new Ks,Zl=new H,dp=new H,tl=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vb.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zl.subVectors(e,this.center);let t=Zl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Zl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zl.copy(e.center).add(dp)),this.expandByPoint(Zl.copy(e.center).sub(dp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xb=0,ir=new Mt,pp=new Kr,qo=new H,Oi=new Ks,Jl=new Ks,Wr=new H,Ih=new H,Ph=new H,Ci=class n extends Jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xb++}),this.uuid=wc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(j_(e)?rc:ic)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ir.makeRotationFromQuaternion(e),this.applyMatrix4(ir),this}rotateX(e){return ir.makeRotationX(e),this.applyMatrix4(ir),this}rotateY(e){return ir.makeRotationY(e),this.applyMatrix4(ir),this}rotateZ(e){return ir.makeRotationZ(e),this.applyMatrix4(ir),this}translate(e,t,i){return ir.makeTranslation(e,t,i),this.applyMatrix4(ir),this}scale(e,t,i){return ir.makeScale(e,t,i),this.applyMatrix4(ir),this}lookAt(e){return pp.lookAt(e),pp.updateMatrix(),this.applyMatrix4(pp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qo).negate(),this.translate(qo.x,qo.y,qo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new sr(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ks);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Oi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ih.addVectors(this.boundingBox.min,Oi.min),Ph.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(Ih),this.boundingBox.expandByPoint(Ph)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Oi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Jl.setFromBufferAttribute(o),this.morphTargetsRelative?(Ih.addVectors(Oi.min,Jl.min),Ph.addVectors(Oi.max,Jl.max),Oi.expandByPoint(Ih),Oi.expandByPoint(Ph)):(Oi.expandByPoint(Jl.min),Oi.expandByPoint(Jl.max))}Oi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Wr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Wr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Wr.fromBufferAttribute(o,c),l&&(qo.fromBufferAttribute(e,c),Wr.add(qo)),r=Math.max(r,i.distanceToSquared(Wr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new H,l[z]=new H;let u=new H,f=new H,h=new H,d=new At,p=new At,x=new At,m=new H,g=new H;function b(z,N,B){c[z]=c[N]=c[B]=1,u.fromBufferAttribute(i,z),f.fromBufferAttribute(i,N),h.fromBufferAttribute(i,B),d.fromBufferAttribute(s,z),p.fromBufferAttribute(s,N),x.fromBufferAttribute(s,B),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let K=1/(p.x*x.y-x.x*p.y);isFinite(K)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(K),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(K),o[z].add(m),o[N].add(m),o[B].add(m),l[z].add(g),l[N].add(g),l[B].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let z=0,N=C.length;z<N;++z){let B=C[z],K=B.start,L=B.count;for(let O=K,W=Math.min(e.count,K+L);O<W;O+=3)b(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let T=new H,I=new H,R=new H,v=new H;function E(z){R.fromBufferAttribute(r,z),v.copy(R);let N=o[z];T.copy(N),T.sub(R.multiplyScalar(R.dot(N))).normalize(),T.lengthSq()===0&&(Math.abs(v.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(v,T).normalize()),I.crossVectors(v,N);let K=I.dot(l[z])<0?-1:1;a.setXYZW(z,T.x,T.y,T.z,K)}for(let z=0,N=i.count;z<N;++z)c[z]&&E(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new H,s=new H,a=new H,o=new H,l=new H,c=new H,u=new H,f=new H;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wr.fromBufferAttribute(e,t),Wr.normalize(),e.setXYZ(t,Wr.x,Wr.y,Wr.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new zt(h,u,f)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mp=new H,yb=new H,_b=new ct,Rr=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=mp.subVectors(i,t).cross(yb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(mp),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_b.getNormalMatrix(e),r=this.coplanarPoint(mp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bb=0,Oa=class extends Jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bb++}),this.uuid=wc(),this.name="",this.type="Material",this.blending=sl,this.side=ia,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rp,this.blendDst=Cp,this.blendEquation=Ha,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=$o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=S1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$h,this.stencilZFail=$h,this.stencilZPass=$h,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Rr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new At().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ms=new H,gp=new H,Lh=new H,Dh=new H,sc=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){gp.copy(e).add(t).multiplyScalar(.5),Lh.copy(t).sub(e).normalize(),Dh.copy(this.origin).sub(gp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Lh),o=Dh.dot(this.direction),l=-Dh.dot(Lh),c=Dh.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=s*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(gp).addScaledVector(Lh,h),d}intersectSphere(e,t){if(e.radius<0)return null;Ms.subVectors(e.center,this.origin);let i=Ms.dot(this.direction),r=Ms.dot(Ms)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=i.x-a.x,b=i.y-a.y,C=i.z-a.z,T=Math.abs(l),I=Math.abs(c),R=Math.abs(u),v,E,z,N,B,K,L,O,W,$,q,ie;if(T>=I&&T>=R?(z=l,K=f,W=p,ie=g,l>=0?(v=c,E=u,N=h,B=d,L=x,O=m,$=b,q=C):(v=u,E=c,N=d,B=h,L=m,O=x,$=C,q=b)):I>=R?(z=c,K=h,W=x,ie=b,c>=0?(v=u,E=l,N=d,B=f,L=m,O=p,$=C,q=g):(v=l,E=u,N=f,B=d,L=p,O=m,$=g,q=C)):(z=u,K=d,W=m,ie=C,u>=0?(v=l,E=c,N=f,B=h,L=p,O=x,$=g,q=b):(v=c,E=l,N=h,B=f,L=x,O=p,$=b,q=g)),z===0)return null;let G=v/z,oe=E/z,ge=1/z,Te=N-G*K,at=B-oe*K,te=L-G*W,ve=O-oe*W,Fe=$-G*ie,Re=q-oe*ie,pe=Fe*ve-Re*te,nt=Te*Re-at*Fe,xn=te*at-ve*Te;if(r){if(pe<0||nt<0||xn<0)return null}else if((pe<0||nt<0||xn<0)&&(pe>0||nt>0||xn>0))return null;let je=pe+nt+xn;if(je===0)return null;let Wt=ge*(pe*K+nt*W+xn*ie);return(je>0?Wt<0:Wt>0)?null:this.at(Wt/je,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},za=class extends Oa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $r,this.combine=Ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fg=new Mt,Ua=new sc,Nh=new tl,Og=new H,Uh=new H,kh=new H,Fh=new H,zg=new H,Bg=new H,Vg=new H,Oh=new At,zh=new At,Bh=new At,vp=new an,Vh=new an,Hg=new H,Hh=new H,Oe=class extends Kr{constructor(e=new Ci,t=new za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){Vh.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(vp.fromBufferAttribute(a[c],t),o?Vh.addScaledVector(vp,f):Vh.addScaledVector(vp.sub(i),f))}i.add(Vh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nh.copy(i.boundingSphere),Nh.applyMatrix4(s),Ua.copy(e.ray).recast(e.near),!(Nh.containsPoint(Ua.origin)===!1&&(Ua.intersectSphere(Nh,Og)===null||Ua.origin.distanceToSquared(Og)>(e.far-e.near)**2))&&(Fg.copy(s).invert(),Ua.copy(e.ray).applyMatrix4(Fg),!(i.boundingBox!==null&&Ua.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ua)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),C=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let T=b,I=C;T<I;T+=3){let R=o.getX(T),v=o.getX(T+1),E=o.getX(T+2);r=Gh(this,g,e,i,c,u,f,R,v,E),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let b=o.getX(m),C=o.getX(m+1),T=o.getX(m+2);r=Gh(this,a,e,i,c,u,f,b,C,T),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),C=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let T=b,I=C;T<I;T+=3){let R=T,v=T+1,E=T+2;r=Gh(this,g,e,i,c,u,f,R,v,E),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let b=m,C=m+1,T=m+2;r=Gh(this,a,e,i,c,u,f,b,C,T),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function wb(n,e,t,i,r,s,a,o){let l;if(e.side===xi?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ia,o),l===null)return null;Hh.copy(o),Hh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Hh);return c<t.near||c>t.far?null:{distance:c,point:Hh.clone(),object:n}}function Gh(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,Uh),n.getVertexAttribute("position",l,kh),n.getVertexAttribute("position",c,Fh);let u=wb(n,e,t,i,Uh,kh,Fh,Hg);if(u){let f=new H;nc.getBarycoord(Hg,Uh,kh,Fh,f),r&&(n.getVertexAttribute("uv",o,Oh),n.getVertexAttribute("uv",l,zh),n.getVertexAttribute("uv",c,Bh),u.uv=new At().addScaledVector(Oh,f.x).addScaledVector(zh,f.y).addScaledVector(Bh,f.z)),s&&(n.getVertexAttribute("uv1",o,Oh),n.getVertexAttribute("uv1",l,zh),n.getVertexAttribute("uv1",c,Bh),u.uv1=new At().addScaledVector(Oh,f.x).addScaledVector(zh,f.y).addScaledVector(Bh,f.z)),a&&(n.getVertexAttribute("normal",o,zg),n.getVertexAttribute("normal",l,Bg),n.getVertexAttribute("normal",c,Vg),u.normal=new H().addScaledVector(zg,f.x).addScaledVector(Bg,f.y).addScaledVector(Vg,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new H,materialIndex:0};nc.getNormal(Uh,kh,Fh,h.normal),u.face=h,u.barycoord=f}return u}var nl=class extends jn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=mn,u=mn,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ka=new tl,Sb=new At(.5,.5),Wh=new H,Ba=class{constructor(e=new Rr,t=new Rr,i=new Rr,r=new Rr,s=new Rr,a=new Rr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=rr,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],b=s[12],C=s[13],T=s[14],I=s[15];if(r[0].setComponents(c-a,d-u,g-p,I-b).normalize(),r[1].setComponents(c+a,d+u,g+p,I+b).normalize(),r[2].setComponents(c+o,d+f,g+x,I+C).normalize(),r[3].setComponents(c-o,d-f,g-x,I-C).normalize(),i)r[4].setComponents(l,h,m,T).normalize(),r[5].setComponents(c-l,d-h,g-m,I-T).normalize();else if(r[4].setComponents(c-l,d-h,g-m,I-T).normalize(),t===rr)r[5].setComponents(c+l,d+h,g+m,I+T).normalize();else if(t===Ql)r[5].setComponents(l,h,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ka.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ka.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ka)}intersectsSprite(e){ka.center.set(0,0,0);let t=Sb.distanceTo(e.center);return ka.radius=.7071067811865476+t,ka.applyMatrix4(e.matrixWorld),this.intersectsSphere(ka)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Wh.x=r.normal.x>0?e.max.x:e.min.x,Wh.y=r.normal.y>0?e.max.y:e.min.y,Wh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gg=new Mt,hu=class n{constructor(){this.coordinateSystem=rr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Gg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ba),i[r].setFromProjectionMatrix(Gg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ba),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ac=class extends jn{constructor(e=[],t=Es,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qs=class extends jn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var As=class extends jn{constructor(e,t,i=Cr,r,s,a,o=mn,l=mn,c,u=Zr,f=1){if(u!==Zr&&u!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oc=class extends As{constructor(e,t=Cr,i=Es,r,s,a=mn,o=mn,l,c=Zr){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lc=class extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},js=class n extends Ci{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new sr(c,3)),this.setAttribute("normal",new sr(u,3)),this.setAttribute("uv",new sr(f,2));function p(x,m,g,b,C,T,I,R,v,E,z){let N=T/v,B=I/E,K=T/2,L=I/2,O=R/2,W=v+1,$=E+1,q=0,ie=0,G=new H;for(let oe=0;oe<$;oe++){let ge=oe*B-L;for(let Te=0;Te<W;Te++){let at=Te*N-K;G[x]=at*b,G[m]=ge*C,G[g]=O,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=R>0?1:-1,u.push(G.x,G.y,G.z),f.push(Te/v),f.push(1-oe/E),q+=1}}for(let oe=0;oe<E;oe++)for(let ge=0;ge<v;ge++){let Te=h+ge+W*oe,at=h+ge+W*(oe+1),te=h+(ge+1)+W*(oe+1),ve=h+(ge+1)+W*oe;l.push(Te,at,ve),l.push(at,te,ve),ie+=6}o.addGroup(d,ie,z),d+=ie,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var cc=class n extends Ci{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let b=g*h-a;for(let C=0;C<c;C++){let T=C*f-s;p.push(T,-b,0),x.push(0,0,1),m.push(C/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let C=b+c*g,T=b+c*(g+1),I=b+1+c*(g+1),R=b+1+c*g;d.push(C,T,R),d.push(T,I,R)}this.setIndex(d),this.setAttribute("position",new sr(p,3)),this.setAttribute("normal",new sr(x,3)),this.setAttribute("uv",new sr(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Wa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Wg(r))r.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Wg(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ui(n){let e={};for(let t=0;t<n.length;t++){let i=Wa(n[t]);for(let r in i)e[r]=i[r]}return e}function Wg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Mb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var U1={clone:Wa,merge:ui},Tb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ab=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qr=class extends Oa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tb,this.fragmentShader=Ab,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wa(e.uniforms),this.uniformsGroups=Mb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ht().setHex(r.value);break;case"v2":this.uniforms[i].value=new At().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new an().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ct().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Mt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jr=class extends Qr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var uu=class extends Oa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fu=class extends Oa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function qh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ea=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},du=class extends ea{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yp,endingEnd:yp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _p:s=e,o=2*t-i;break;case bp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _p:a=e,l=2*i-t;break;case bp:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,b=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,C=(-1-d)*m+(1.5+d)*x+.5*p,T=d*m-d*x;for(let I=0;I!==o;++I)s[I]=g*a[u+I]+b*a[c+I]+C*a[l+I]+T*a[f+I];return s}},pu=class extends ea{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),f=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*f+a[l+h]*u;return s}},mu=class extends ea{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gu=class extends ea{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-t)/(r-t),x=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*x+a[l+m]*p;return s}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*h+p*2,b=f[g],C=f[g+1],T=e*h+p*2,I=u[T],R=u[T+1],v=Rb(i,t,b,I,r);s[p]=k1(v,x,C,R,m)}return s}};function k1(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function Eb(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function Rb(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=k1(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=Eb(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Vi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xo(t,this.TimeBufferType),this.values=Xo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xo(e.times,Array),values:Xo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),qh(e.settings)&&(i.settings={inTangents:Xo(e.settings.inTangents,Array),outTangents:Xo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $l:t=this.InterpolantFactoryMethodDiscrete;break;case su:t=this.InterpolantFactoryMethodLinear;break;case Jh:t=this.InterpolantFactoryMethodSmooth;break;case xp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return lt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $l;case this.InterpolantFactoryMethodLinear:return su;case this.InterpolantFactoryMethodSmooth:return Jh;case this.InterpolantFactoryMethodBezier:return xp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;qh(this.settings)&&(qg(this.settings.inTangents,e),qg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;qh(this.settings)&&(Xg(this.settings.inTangents,e),Xg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){it("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&tb(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Jh,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let x=t[f+p];if(x!==t[h+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,qh(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function qg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Xg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Vi.prototype.ValueTypeName="";Vi.prototype.TimeBufferType=Float32Array;Vi.prototype.ValueBufferType=Float32Array;Vi.prototype.DefaultInterpolation=su;var ta=class extends Vi{constructor(e,t,i){super(e,t,i)}};ta.prototype.ValueTypeName="bool";ta.prototype.ValueBufferType=Array;ta.prototype.DefaultInterpolation=$l;ta.prototype.InterpolantFactoryMethodLinear=void 0;ta.prototype.InterpolantFactoryMethodSmooth=void 0;var vu=class extends Vi{constructor(e,t,i,r){super(e,t,i,r)}};vu.prototype.ValueTypeName="color";var xu=class extends Vi{constructor(e,t,i,r){super(e,t,i,r)}};xu.prototype.ValueTypeName="number";var yu=class extends ea{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Bt.slerpFlat(s,0,a,c-o,a,c,l);return s}},hc=class extends Vi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new yu(this.times,this.values,this.getValueSize(),e)}};hc.prototype.ValueTypeName="quaternion";hc.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends Vi{constructor(e,t,i){super(e,t,i)}};na.prototype.ValueTypeName="string";na.prototype.ValueBufferType=Array;na.prototype.DefaultInterpolation=$l;na.prototype.InterpolantFactoryMethodLinear=void 0;na.prototype.InterpolantFactoryMethodSmooth=void 0;var _u=class extends Vi{constructor(e,t,i,r){super(e,t,i,r)}};_u.prototype.ValueTypeName="vector";var bu=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},F1=new bu,wu=class{constructor(e){this.manager=e!==void 0?e:F1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xh=new H,Yh=new Bt,qr=new H,uc=class extends Kr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=rr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xh,Yh,qr),qr.x===1&&qr.y===1&&qr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xh,Yh,qr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Xh,Yh,qr),qr.x===1&&qr.y===1&&qr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xh,Yh,qr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Js=new H,Yg=new At,Zg=new At,vi=class extends uc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=au*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return au*2*Math.atan(Math.tan(Jd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Js.x,Js.y).multiplyScalar(-e/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Js.x,Js.y).multiplyScalar(-e/Js.z)}getViewSize(e,t){return this.getViewBounds(e,Yg,Zg),t.subVectors(Zg,Yg)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jd*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Su=class extends uc{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Yo=-90,Zo=1,il=class extends Kr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vi(Yo,Zo,e,t);r.layers=this.layers,this.add(r);let s=new vi(Yo,Zo,e,t);s.layers=this.layers,this.add(s);let a=new vi(Yo,Zo,e,t);a.layers=this.layers,this.add(a);let o=new vi(Yo,Zo,e,t);o.layers=this.layers,this.add(o);let l=new vi(Yo,Zo,e,t);l.layers=this.layers,this.add(l);let c=new vi(Yo,Zo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===rr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ql)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Mu=class extends vi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var em="\\[\\]\\.:\\/",Cb=new RegExp("["+em+"]","g"),tm="[^"+em+"]",Ib="[^"+em.replace("\\.","")+"]",Pb=/((?:WC+[\/:])*)/.source.replace("WC",tm),Lb=/(WCOD+)?/.source.replace("WCOD",Ib),Db=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tm),Nb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tm),Ub=new RegExp("^"+Pb+Lb+Db+Nb+"$"),kb=["material","materials","bones","map"],Zh=["__proto__","constructor","prototype"],wp=class{constructor(e,t,i){let r=i||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},sn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cb,"")}static parseTrackName(e){let t=Ub.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);kb.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zh.includes(i)||Zh.includes(t.objectIndex)||Zh.includes(r)||Zh.includes(s)){it("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){it("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=wp;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TE=new Float32Array(1);var Jg=new Mt,fc=class{constructor(e,t,i=0,r=1/0){this.ray=new sc(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new $s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jg),this}intersectObject(e,t=!0,i=[]){return Sp(e,this,i,t),i.sort($g),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Sp(e[r],this,i,t);return i.sort($g),i}};function $g(n,e){return n.distance-e.distance}function Sp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Sp(s[a],e,t,!0)}}var om=class om{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};om.prototype.isMatrix2=!0;var Mp=om;function nm(n,e,t,i){let r=Fb(i);switch(t){case Wp:return n*e;case Xp:return n*e/r.components*r.byteLength;case Iu:return n*e/r.components*r.byteLength;case sa:return n*e*2/r.components*r.byteLength;case Pu:return n*e*2/r.components*r.byteLength;case qp:return n*e*3/r.components*r.byteLength;case Gi:return n*e*4/r.components*r.byteLength;case Lu:return n*e*4/r.components*r.byteLength;case gc:case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xc:case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nu:case ku:return Math.max(n,16)*Math.max(e,8)/4;case Du:case Uu:return Math.max(n,8)*Math.max(e,8)/2;case Fu:case Ou:case Bu:case Vu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zu:case _c:case Hu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ju:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $u:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ku:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ju:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ef:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case rf:case sf:case af:return Math.ceil(n/4)*Math.ceil(e/4)*16;case of:case lf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bc:case cf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fb(n){switch(n){case Hi:case Bp:return{byteLength:1,components:1};case al:case Vp:case Ir:return{byteLength:2,components:1};case Ru:case Cu:return{byteLength:2,components:4};case Cr:case Eu:case ar:return{byteLength:4,components:1};case Hp:case Gp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sv(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function zb(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let p=1;p<h.length;p++){let x=h[d],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let m=h[p];n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var Bb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vb=`#ifdef USE_ALPHAHASH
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
#endif`,Hb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xb=`#ifdef USE_AOMAP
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
#endif`,Yb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zb=`#ifdef USE_BATCHING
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
#endif`,Jb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$b=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jb=`#ifdef USE_IRIDESCENCE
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
#endif`,ew=`#ifdef USE_BUMPMAP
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
#endif`,tw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,aw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ow=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cw=`#define PI 3.141592653589793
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
} // validated`,hw=`vec3 transformedNormal = objectNormal;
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
#endif`,uw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mw="gl_FragColor = linearToOutputTexel( gl_FragColor );",gw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vw=`#ifdef USE_ENVMAP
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
#endif`,xw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yw=`#ifdef USE_ENVMAP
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
#endif`,_w=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bw=`#ifdef USE_ENVMAP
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
#endif`,ww=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Aw=`#ifdef USE_GRADIENTMAP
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
}`,Ew=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pw=`#ifdef USE_ANISOTROPY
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
#endif`,Lw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kw=`PhysicalMaterial material;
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
#endif`,Fw=`uniform sampler2D dfgLUT;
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
}`,Ow=`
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
#endif`,zw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ww=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jw=`#if defined( USE_POINTS_UV )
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
#endif`,$w=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jw=`#if defined( USE_MORPHCOLORS )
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
#endif`,e2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t2=`#ifdef USE_MORPHTARGETS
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
#endif`,n2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l2=`#ifdef USE_NORMALMAP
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
#endif`,c2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M2=`float getShadowMask() {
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
}`,T2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A2=`#ifdef USE_SKINNING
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
#endif`,E2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R2=`#ifdef USE_SKINNING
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
#endif`,C2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D2=`#ifdef USE_TRANSMISSION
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
#endif`,N2=`#ifdef USE_TRANSMISSION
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
#endif`,U2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B2=`uniform sampler2D t2D;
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
}`,V2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H2=`uniform float backgroundBlurriness;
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
}`,G2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q2=`#include <common>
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
}`,X2=`#if DEPTH_PACKING == 3200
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
}`,Y2=`#define DISTANCE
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
}`,Z2=`#define DISTANCE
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
}`,J2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K2=`uniform float scale;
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
}`,Q2=`uniform vec3 diffuse;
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
}`,j2=`#include <common>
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
}`,eS=`uniform vec3 diffuse;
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
}`,tS=`#define LAMBERT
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
}`,nS=`#define LAMBERT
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
}`,iS=`#define MATCAP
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
}`,rS=`#define MATCAP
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
}`,sS=`#define NORMAL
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
}`,aS=`#define NORMAL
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
}`,oS=`#define PHONG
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
}`,lS=`#define PHONG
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
}`,cS=`#define STANDARD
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
}`,hS=`#define STANDARD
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
}`,uS=`#define TOON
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
}`,fS=`#define TOON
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
}`,dS=`uniform float size;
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
}`,pS=`uniform vec3 diffuse;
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
}`,mS=`#include <common>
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
}`,gS=`uniform vec3 color;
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
}`,vS=`uniform float rotation;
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
}`,xS=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Bb,alphahash_pars_fragment:Vb,alphamap_fragment:Hb,alphamap_pars_fragment:Gb,alphatest_fragment:Wb,alphatest_pars_fragment:qb,aomap_fragment:Xb,aomap_pars_fragment:Yb,batching_pars_vertex:Zb,batching_vertex:Jb,begin_vertex:$b,beginnormal_vertex:Kb,bsdfs:Qb,iridescence_fragment:jb,bumpmap_pars_fragment:ew,clipping_planes_fragment:tw,clipping_planes_pars_fragment:nw,clipping_planes_pars_vertex:iw,clipping_planes_vertex:rw,color_fragment:sw,color_pars_fragment:aw,color_pars_vertex:ow,color_vertex:lw,common:cw,defaultnormal_vertex:hw,displacementmap_pars_vertex:uw,displacementmap_vertex:fw,emissivemap_fragment:dw,emissivemap_pars_fragment:pw,colorspace_fragment:mw,colorspace_pars_fragment:gw,envmap_fragment:vw,envmap_common_pars_fragment:xw,envmap_pars_fragment:yw,envmap_pars_vertex:_w,envmap_physical_pars_fragment:Pw,envmap_vertex:bw,fog_vertex:ww,fog_pars_vertex:Sw,fog_fragment:Mw,fog_pars_fragment:Tw,gradientmap_pars_fragment:Aw,lightmap_pars_fragment:Ew,lights_lambert_fragment:Rw,lights_lambert_pars_fragment:Cw,lights_pars_begin:Iw,lights_toon_fragment:Lw,lights_toon_pars_fragment:Dw,lights_phong_fragment:Nw,lights_phong_pars_fragment:Uw,lights_physical_fragment:kw,lights_physical_pars_fragment:Fw,lights_fragment_begin:Ow,lights_fragment_maps:zw,lights_fragment_end:Bw,lightprobes_pars_fragment:Vw,logdepthbuf_fragment:Hw,logdepthbuf_pars_fragment:Gw,logdepthbuf_pars_vertex:Ww,logdepthbuf_vertex:qw,map_fragment:Xw,map_pars_fragment:Yw,map_particle_fragment:Zw,map_particle_pars_fragment:Jw,metalnessmap_fragment:$w,metalnessmap_pars_fragment:Kw,morphinstance_vertex:Qw,morphcolor_vertex:jw,morphnormal_vertex:e2,morphtarget_pars_vertex:t2,morphtarget_vertex:n2,normal_fragment_begin:i2,normal_fragment_maps:r2,normal_pars_fragment:s2,normal_pars_vertex:a2,normal_vertex:o2,normalmap_pars_fragment:l2,clearcoat_normal_fragment_begin:c2,clearcoat_normal_fragment_maps:h2,clearcoat_pars_fragment:u2,iridescence_pars_fragment:f2,opaque_fragment:d2,packing:p2,premultiplied_alpha_fragment:m2,project_vertex:g2,dithering_fragment:v2,dithering_pars_fragment:x2,roughnessmap_fragment:y2,roughnessmap_pars_fragment:_2,shadowmap_pars_fragment:b2,shadowmap_pars_vertex:w2,shadowmap_vertex:S2,shadowmask_pars_fragment:M2,skinbase_vertex:T2,skinning_pars_vertex:A2,skinning_vertex:E2,skinnormal_vertex:R2,specularmap_fragment:C2,specularmap_pars_fragment:I2,tonemapping_fragment:P2,tonemapping_pars_fragment:L2,transmission_fragment:D2,transmission_pars_fragment:N2,uv_pars_fragment:U2,uv_pars_vertex:k2,uv_vertex:F2,worldpos_vertex:O2,background_vert:z2,background_frag:B2,backgroundCube_vert:V2,backgroundCube_frag:H2,cube_vert:G2,cube_frag:W2,depth_vert:q2,depth_frag:X2,distance_vert:Y2,distance_frag:Z2,equirect_vert:J2,equirect_frag:$2,linedashed_vert:K2,linedashed_frag:Q2,meshbasic_vert:j2,meshbasic_frag:eS,meshlambert_vert:tS,meshlambert_frag:nS,meshmatcap_vert:iS,meshmatcap_frag:rS,meshnormal_vert:sS,meshnormal_frag:aS,meshphong_vert:oS,meshphong_frag:lS,meshphysical_vert:cS,meshphysical_frag:hS,meshtoon_vert:uS,meshtoon_frag:fS,points_vert:dS,points_frag:pS,shadow_vert:mS,shadow_frag:gS,sprite_vert:vS,sprite_frag:xS},Tc=class extends Bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ac(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new js(5,5,5),s=new Qr({name:"CubemapFromEquirect",uniforms:Wa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xi,blending:Va});s.uniforms.tEquirect.value=t;let a=new Oe(r,s),o=t.minFilter;return t.minFilter===ns&&(t.minFilter=Qn),new il(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},df=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new il(1,10,null),this._boxMesh=new Oe(new js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Es||e.mapping===ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=z1(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=O1(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=z1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=O1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pf(n,e,t){return new Tc(n,{minFilter:ns,generateMipmaps:e,type:Ir,colorSpace:Fa,depthBuffer:t})}function ll(n,e,t){return new Qr({name:n,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:xi,blending:Va,depthTest:!1,depthWrite:!1})}function O1(n){return ll(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function z1(n){return ll(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yS=256,B1=256,_S=512,hm=class{constructor(e){this._cubeMapGenerator=new df(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(hf(6/s),16),yS),o=Math.min(2*a,B1),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=pf(a,!1,!1),i.texture.minFilter=Qn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bS());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Es||e.mapping===ra?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(hf(r),B1),_S);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pf(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function bS(){return ll("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},ss={basic:{uniforms:ui([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:ui([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:ui([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:ui([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:ui([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:ui([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:ui([De.points,De.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:ui([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:ui([De.common,De.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:ui([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:ui([De.sprite,De.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:ui([De.common,De.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:ui([De.lights,De.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};ss.physical={uniforms:ui([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var uf={r:0,b:0,g:0},wS=new Mt,av=new ct;av.set(-1,0,0,0,1,0,0,0,1);function SS(n,e,t,i,r,s){let a=new Ht(0),o=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function x(I){let R=I.isScene===!0?I.background:null;if(R&&R.isTexture){let v=R.mapping;(v===Es||v===ra||v===pc||v===mc)&&I.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=m(I):R=e.get(R)}return R}function m(I){let R=I.background,v=d.get(I);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(I,v));let E=I.backgroundBlurriness;if(v.texture!==R||v.version!==R.pmremVersion||v.blurriness!==E){let z=R.image;if(!(z&&(R.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;p===null&&(p=new hm(n)),v.renderTarget=p.fromTexture(R,E,v.renderTarget),v.texture!==R&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),R.addEventListener("dispose",v.onTextureDispose),v.texture=R),v.version=R.pmremVersion,v.blurriness=E}return v.renderTarget.texture}function g(I){let R=!1,v=x(I);v===null?C(a,o):v&&v.isColor&&(C(v,1),R=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(I,R){let v=x(R);v&&v.isCubeTexture?(c===void 0&&(c=new Oe(new js(1,1,1),new Qr({name:"BackgroundCubeMaterial",uniforms:Wa(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,z,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wS.makeRotationFromEuler(R.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(av),c.material.toneMapped=It.getTransfer(v.colorSpace)!==Zt,(u!==v||f!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,h=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Oe(new cc(2,2),new Qr({name:"BackgroundMaterial",uniforms:Wa(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:ia,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=It.getTransfer(v.colorSpace)!==Zt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,h=n.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function C(I,R){I.getRGB(uf,jp(n)),t.buffers.color.setClear(uf.r,uf.g,uf.b,R,s)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(I,R=1){a.set(I),o=R,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,C(a,o)},render:g,addToRenderList:b,dispose:T}}function MS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,a=!1;function o(B,K,L,O,W){let $=!1,q=f(B,O,L,K);s!==q&&(s=q,c(s.object)),$=d(B,O,L,W),$&&p(B,O,L,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,T(B,K,L,O),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function u(B){return n.deleteVertexArray(B)}function f(B,K,L,O){let W=O.wireframe===!0,$=i[K.id];$===void 0&&($={},i[K.id]=$);let q=B.isInstancedMesh===!0?B.id:0,ie=$[q];ie===void 0&&(ie={},$[q]=ie);let G=ie[L.id];G===void 0&&(G={},ie[L.id]=G);let oe=G[W];return oe===void 0&&(oe=h(l()),G[W]=oe),oe}function h(B){let K=[],L=[],O=[];for(let W=0;W<t;W++)K[W]=0,L[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:L,attributeDivisors:O,object:B,attributes:{},index:null}}function d(B,K,L,O){let W=s.attributes,$=K.attributes,q=0,ie=L.getAttributes();for(let G in ie)if(ie[G].location>=0){let ge=W[G],Te=$[G];if(Te===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(Te=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(Te=B.instanceColor)),ge===void 0||ge.attribute!==Te||Te&&ge.data!==Te.data)return!0;q++}return s.attributesNum!==q||s.index!==O}function p(B,K,L,O){let W={},$=K.attributes,q=0,ie=L.getAttributes();for(let G in ie)if(ie[G].location>=0){let ge=$[G];ge===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(ge=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(ge=B.instanceColor));let Te={};Te.attribute=ge,ge&&ge.data&&(Te.data=ge.data),W[G]=Te,q++}s.attributes=W,s.attributesNum=q,s.index=O}function x(){let B=s.newAttributes;for(let K=0,L=B.length;K<L;K++)B[K]=0}function m(B){g(B,0)}function g(B,K){let L=s.newAttributes,O=s.enabledAttributes,W=s.attributeDivisors;L[B]=1,O[B]===0&&(n.enableVertexAttribArray(B),O[B]=1),W[B]!==K&&(n.vertexAttribDivisor(B,K),W[B]=K)}function b(){let B=s.newAttributes,K=s.enabledAttributes;for(let L=0,O=K.length;L<O;L++)K[L]!==B[L]&&(n.disableVertexAttribArray(L),K[L]=0)}function C(B,K,L,O,W,$,q){q===!0?n.vertexAttribIPointer(B,K,L,W,$):n.vertexAttribPointer(B,K,L,O,W,$)}function T(B,K,L,O){x();let W=O.attributes,$=L.getAttributes(),q=K.defaultAttributeValues;for(let ie in $){let G=$[ie];if(G.location>=0){let oe=W[ie];if(oe===void 0&&(ie==="instanceMatrix"&&B.instanceMatrix&&(oe=B.instanceMatrix),ie==="instanceColor"&&B.instanceColor&&(oe=B.instanceColor)),oe!==void 0){let ge=oe.normalized,Te=oe.itemSize,at=e.get(oe);if(at===void 0)continue;let te=at.buffer,ve=at.type,Fe=at.bytesPerElement,Re=ve===n.INT||ve===n.UNSIGNED_INT||oe.gpuType===Eu;if(oe.isInterleavedBufferAttribute){let pe=oe.data,nt=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,xn=oe.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let je=0;je<G.locationSize;je++)g(G.location+je,pe.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let je=0;je<G.locationSize;je++)m(G.location+je);n.bindBuffer(n.ARRAY_BUFFER,te);for(let je=0;je<G.locationSize;je++)C(G.location+je,Te/G.locationSize,ve,ge,nt*Fe,(xn+Te/G.locationSize*je)*Fe,Re)}else{if(oe.isInstancedBufferAttribute){for(let pe=0;pe<G.locationSize;pe++)g(G.location+pe,oe.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let pe=0;pe<G.locationSize;pe++)m(G.location+pe);n.bindBuffer(n.ARRAY_BUFFER,te);for(let pe=0;pe<G.locationSize;pe++)C(G.location+pe,Te/G.locationSize,ve,ge,Te*Fe,Te/G.locationSize*pe*Fe,Re)}}else if(q!==void 0){let ge=q[ie];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(G.location,ge);break;case 3:n.vertexAttrib3fv(G.location,ge);break;case 4:n.vertexAttrib4fv(G.location,ge);break;default:n.vertexAttrib1fv(G.location,ge)}}}}b()}function I(){z();for(let B in i){let K=i[B];for(let L in K){let O=K[L];for(let W in O){let $=O[W];for(let q in $)u($[q].object),delete $[q];delete O[W]}}delete i[B]}}function R(B){if(i[B.id]===void 0)return;let K=i[B.id];for(let L in K){let O=K[L];for(let W in O){let $=O[W];for(let q in $)u($[q].object),delete $[q];delete O[W]}}delete i[B.id]}function v(B){for(let K in i){let L=i[K];for(let O in L){let W=L[O];if(W[B.id]===void 0)continue;let $=W[B.id];for(let q in $)u($[q].object),delete $[q];delete W[B.id]}}}function E(B){for(let K in i){let L=i[K],O=B.isInstancedMesh===!0?B.id:0,W=L[O];if(W!==void 0){for(let $ in W){let q=W[$];for(let ie in q)u(q[ie].object),delete q[ie];delete W[$]}delete L[O],Object.keys(L).length===0&&delete i[K]}}}function z(){N(),a=!0,s!==r&&(s=r,c(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:z,resetDefaultState:N,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function TS(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function AS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Gi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let E=v===Ir&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Hi&&v!==ar&&!E&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(lt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:T,maxSamples:I,samples:R}}function ES(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Rr,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let b=s?0:i,C=b*4,T=g.clippingState||null;l.value=T,T=u(p,h,C,d);for(let I=0;I!==C;++I)T[I]=t[I];g.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,T=d;C!==x;++C,T+=4)a.copy(f[C]).applyMatrix4(b,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var V1=256,RS=3,CS=20,ov=256,lv=16,IS=3,PS=new H,LS=new Ht,mf=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new df(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=PS}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(LS));let m=new il(i,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(V1,hf(e))}_fromTexture(e,t){e.mapping===Es||e.mapping===ra?this._setSize(e.image.length===0?V1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=pf(e,!1,!1),i=Math.log2(e)-RS;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=DS(),this._integrationMaterial=NS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/lv);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-IS)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ov*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=US());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function DS(){return ll("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ov}u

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
	`)}function NS(){return ll("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lv}},`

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
	`)}function US(){return ll("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${CS}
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
	`)}function kS(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===pc||d===mc)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new Tc(p.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===pc||d===mc,x=d===Es||d===ra;if(p||x){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new mf(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return p&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new mf(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===pc?h.mapping=Es:d===mc&&(h.mapping=ra),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function FS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Yr("WebGLRenderer: "+i+" extension not supported."),r}}}function OS(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=x!==null?x.count:m.count-1,C=m.count>=65535?rc:ic,T=new C(Math.ceil(b/3)*6,1),I=T.array;if(x!==null){let v=x.array;g=x.version;for(let E=0,z=0;E<b;E+=3){let N=v[E+0],B=v[E+1],K=v[E+2];I[z++]=N,I[z++]=B,I[z++]=B,I[z++]=K,I[z++]=K,I[z++]=N}}else{g=m.version;for(let v=0,E=0;v<b;v+=3){let z=v+0,N=v+1,B=v+2;I[E++]=z,I[E++]=N,I[E++]=N,I[E++]=B,I[E++]=B,I[E++]=z}}T.version=g;let R=s.get(p);R&&e.remove(R),s.set(p,T)}function h(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function zS(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*a),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,f*a,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];t.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function BS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function VS(n,e,t){let i=new WeakMap,r=new an;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let z=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",z)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],C=0;d===!0&&(C=1),p===!0&&(C=2),x===!0&&(C=3);let T=o.attributes.position.count*C,I=1;T>e.maxTextureSize&&(I=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let R=new Float32Array(T*I*4*f),v=new ec(R,T,I,f);v.type=ar,v.needsUpdate=!0;let E=C*4;for(let N=0;N<f;N++){let B=m[N],K=g[N],L=b[N],O=T*I*4*N;for(let W=0;W<B.count;W++){let $=W*E;d===!0&&(r.fromBufferAttribute(B,W),R[O+$+0]=r.x,R[O+$+1]=r.y,R[O+$+2]=r.z,R[O+$+3]=0),p===!0&&(r.fromBufferAttribute(K,W),R[O+$+4]=r.x,R[O+$+5]=r.y,R[O+$+6]=r.z,R[O+$+7]=0),x===!0&&(r.fromBufferAttribute(L,W),R[O+$+8]=r.x,R[O+$+9]=r.y,R[O+$+10]=r.z,R[O+$+11]=L.itemSize===4?r.w:1)}}h={count:f,texture:v,size:new At(T,I)},i.set(o,h),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function HS(n,e,t,i,r){let s=new WeakMap;function a(c){let u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var GS={[Pp]:"LINEAR_TONE_MAPPING",[Lp]:"REINHARD_TONE_MAPPING",[Dp]:"CINEON_TONE_MAPPING",[Np]:"ACES_FILMIC_TONE_MAPPING",[kp]:"AGX_TONE_MAPPING",[Fp]:"NEUTRAL_TONE_MAPPING",[Up]:"CUSTOM_TONE_MAPPING"};function WS(n,e,t,i,r,s){let a=new Bi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ci;u.setAttribute("position",new sr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new sr([0,2,0,0,2,0],2));let f=new jr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Oe(u,f),d=new Su(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,b=null,C=[],T=!1,I=performance.now();this.setSize=function(R,v){a.setSize(R,v),o!==null&&o.setSize(R,v),l!==null&&l.setSize(R,v);for(let E=0;E<C.length;E++){let z=C[E];z.setSize&&z.setSize(R,v)}},this.setEffects=function(R){C=R,T=C.length>0&&C[0].isRenderPass===!0;let v=a.width,E=a.height;C.length>0&&o===null&&(o=new Bi(v,E,{type:Ir,depthBuffer:!1,stencilBuffer:!1}),l=new Bi(v,E,{type:Ir,depthBuffer:!1,stencilBuffer:!1}));let z=r===!0&&C.some(N=>N.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&c===null&&(c=new As(v,E),s===!0&&(c.format=is,c.type=Ga)),a.dispose(),a.depthTexture=z?c:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let N=0;N<C.length;N++){let B=C[N];B.setSize&&B.setSize(v,E),z&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(R,v){if(m||R.toneMapping===ts&&C.length===0)return!1;if(b=v,v!==null){let E=v.width,z=v.height;(a.width!==E||a.height!==z)&&this.setSize(E,z)}return T===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=ts,!0},this.hasRenderPass=function(){return T},this.end=function(R){R.toneMapping=g,m=!0;let v=performance.now(),E=(v-I)/1e3;I=v;let z=a,N=o;for(let B=0;B<C.length;B++){let K=C[B];K.enabled!==!1&&(K.render(R,N,z,E),K.needsSwap!==!1&&(z=N,N=N===o?l:o))}if(p!==R.outputColorSpace||x!==R.toneMapping){p=R.outputColorSpace,x=R.toneMapping,f.defines={},It.getTransfer(p)===Zt&&(f.defines.SRGB_TRANSFER="");let B=GS[x];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=z.texture,R.setRenderTarget(b),R.render(h,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var cv=new jn,hv=new As(1,1),uv=new oc(1),fv=new ec,dv=new cu,pv=new ac,H1=[],G1=[],W1=new Float32Array(16),q1=new Float32Array(9),X1=new Float32Array(4);function cl(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=H1[r];if(s===void 0&&(s=new Float32Array(r),H1[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function zn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vf(n,e){let t=G1[e];t===void 0&&(t=new Int32Array(e),G1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function XS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2fv(this.addr,e),Bn(t,e)}}function YS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zn(t,e))return;n.uniform3fv(this.addr,e),Bn(t,e)}}function ZS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4fv(this.addr,e),Bn(t,e)}}function JS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bn(t,e)}else{if(zn(t,i))return;X1.set(i),n.uniformMatrix2fv(this.addr,!1,X1),Bn(t,i)}}function $S(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bn(t,e)}else{if(zn(t,i))return;q1.set(i),n.uniformMatrix3fv(this.addr,!1,q1),Bn(t,i)}}function KS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bn(t,e)}else{if(zn(t,i))return;W1.set(i),n.uniformMatrix4fv(this.addr,!1,W1),Bn(t,i)}}function QS(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2iv(this.addr,e),Bn(t,e)}}function eM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;n.uniform3iv(this.addr,e),Bn(t,e)}}function tM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4iv(this.addr,e),Bn(t,e)}}function nM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function iM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2uiv(this.addr,e),Bn(t,e)}}function rM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;n.uniform3uiv(this.addr,e),Bn(t,e)}}function sM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4uiv(this.addr,e),Bn(t,e)}}function xf(n){return n.version===0&&(n.compareFunction=$p,n.needsUpdate=!0),n}function aM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=xf(hv):s=cv,t.setTexture2D(e||s,r)}function oM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||dv,r)}function lM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=xf(uv):s=pv,t.setTextureCube(e||s,r)}function cM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||fv,r)}function hM(n){switch(n){case 5126:return qS;case 35664:return XS;case 35665:return YS;case 35666:return ZS;case 35674:return JS;case 35675:return $S;case 35676:return KS;case 5124:case 35670:return QS;case 35667:case 35671:return jS;case 35668:case 35672:return eM;case 35669:case 35673:return tM;case 5125:return nM;case 36294:return iM;case 36295:return rM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return lM;case 36289:case 36303:case 36311:case 36292:return cM}}function uM(n,e){n.uniform1fv(this.addr,e)}function fM(n,e){let t=cl(e,this.size,2);n.uniform2fv(this.addr,t)}function dM(n,e){let t=cl(e,this.size,3);n.uniform3fv(this.addr,t)}function pM(n,e){let t=cl(e,this.size,4);n.uniform4fv(this.addr,t)}function mM(n,e){let t=cl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gM(n,e){let t=cl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function vM(n,e){let t=cl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function xM(n,e){n.uniform1iv(this.addr,e)}function yM(n,e){n.uniform2iv(this.addr,e)}function _M(n,e){n.uniform3iv(this.addr,e)}function bM(n,e){n.uniform4iv(this.addr,e)}function wM(n,e){n.uniform1uiv(this.addr,e)}function SM(n,e){n.uniform2uiv(this.addr,e)}function MM(n,e){n.uniform3uiv(this.addr,e)}function TM(n,e){n.uniform4uiv(this.addr,e)}function AM(n,e,t){let i=this.cache,r=e.length,s=vf(t,r);zn(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=xf(hv):a=cv;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function EM(n,e,t){let i=this.cache,r=e.length,s=vf(t,r);zn(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||dv,s[a])}function RM(n,e,t){let i=this.cache,r=e.length,s=vf(t,r);zn(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=xf(uv):a=pv;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function CM(n,e,t){let i=this.cache,r=e.length,s=vf(t,r);zn(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||fv,s[a])}function IM(n){switch(n){case 5126:return uM;case 35664:return fM;case 35665:return dM;case 35666:return pM;case 35674:return mM;case 35675:return gM;case 35676:return vM;case 5124:case 35670:return xM;case 35667:case 35671:return yM;case 35668:case 35672:return _M;case 35669:case 35673:return bM;case 5125:return wM;case 36294:return SM;case 36295:return MM;case 36296:return TM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return CM}}var um=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hM(t.type)}},fm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=IM(t.type)}},dm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},lm=/(\w+)(\])?(\[|\.)?/g;function Y1(n,e){n.seq.push(e),n.map[e.id]=e}function PM(n,e,t){let i=n.name,r=i.length;for(lm.lastIndex=0;;){let s=lm.exec(i),a=lm.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Y1(t,c===void 0?new um(o,n,e):new fm(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new dm(o),Y1(t,f)),t=f}}}var ol=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);PM(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Z1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var LM=37297,DM=0;function NM(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var J1=new ct;function UM(n){It._getMatrix(J1,It.workingColorSpace,n);let e=`mat3( ${J1.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(n)){case Kl:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+NM(n.getShaderSource(e),o)}else return s}function kM(n,e){let t=UM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var FM={[Pp]:"Linear",[Lp]:"Reinhard",[Dp]:"Cineon",[Np]:"ACESFilmic",[kp]:"AgX",[Fp]:"Neutral",[Up]:"Custom"};function OM(n,e){let t=FM[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ff=new H;function zM(){It.getLuminanceCoefficients(ff);let n=ff.x.toFixed(4),e=ff.y.toFixed(4),t=ff.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mc).join(`
`)}function VM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function HM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Mc(n){return n!==""}function K1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Q1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var GM=/^[ \t]*#include +<([\w\d./]+)>/gm;function pm(n){return n.replace(GM,WM)}function WM(n,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pm(t)}var qM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function j1(n){return n.replace(qM,XM)}function XM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ev(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var YM={[dc]:"SHADOWMAP_TYPE_PCF",[rl]:"SHADOWMAP_TYPE_VSM"};function ZM(n){return YM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var JM={[ra]:"ENVMAP_MODE_REFRACTION"};function $M(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":JM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var KM={[Ip]:"ENVMAP_BLENDING_MULTIPLY",[x1]:"ENVMAP_BLENDING_MIX",[y1]:"ENVMAP_BLENDING_ADD"};function QM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":KM[n.combine]||"ENVMAP_BLENDING_NONE"}function jM(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ZM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=$M(t),f=QM(t),h=BM(t),d=VM(s),p=r.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mc).join(`
`),m.length>0&&(m+=`
`)):(x=[ev(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mc).join(`
`),m=[ev(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?Tt.tonemapping_pars_fragment:"",t.toneMapping!==ts?OM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,kM("linearToOutputTexel",t.outputColorSpace),zM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mc).join(`
`)),a=pm(a),a=K1(a,t),a=Q1(a,t),o=pm(o),o=K1(o,t),o=Q1(o,t),a=j1(a),o=j1(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Rs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+x+a,C=g+m+o,T=Z1(r,r.VERTEX_SHADER,b),I=Z1(r,r.FRAGMENT_SHADER,C);r.attachShader(p,T),r.attachShader(p,I),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function R(N){if(n.debug.checkShaderErrors){let B=r.getProgramInfoLog(p)||"",K=r.getShaderInfoLog(T)||"",L=r.getShaderInfoLog(I)||"",O=B.trim(),W=K.trim(),$=L.trim(),q=!0,ie=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,T,I);else{let G=$1(r,T,"vertex"),oe=$1(r,I,"fragment");it("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+G+`
`+oe)}else O!==""?lt("WebGLProgram: Program Info Log:",O):(W===""||$==="")&&(ie=!1);ie&&(N.diagnostics={runnable:q,programLog:O,vertexShader:{log:W,prefix:x},fragmentShader:{log:$,prefix:m}})}r.deleteShader(T),r.deleteShader(I),v=new ol(r,p),E=HM(r,p)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(p,LM)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=DM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=I,this}var e3=0,mm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gm(e),t.set(e,i)),i}},gm=class{constructor(e){this.id=e3++,this.code=e,this.usedTimes=0}};function t3(n){return n===sa||n===_c||n===bc}function n3(n,e,t,i,r,s){let a=new $s,o=new mm,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,E,z,N,B,K){let L=N.fog,O=B.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,q=e.get(v.envMap||W,$),ie=h[v.type],G=i.precision;v.precision!==null&&(G=i.getMaxPrecision(v.precision),G!==v.precision&&lt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let oe=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ge=oe!==void 0?oe.length:0,Te=0;O.morphAttributes.position!==void 0&&(Te=1),O.morphAttributes.normal!==void 0&&(Te=2),O.morphAttributes.color!==void 0&&(Te=3);let at,te,ve,Fe;if(ie){let Le=ss[ie];at=Le.vertexShader,te=Le.fragmentShader}else{at=v.vertexShader,te=v.fragmentShader;let Le=o.getVertexShaderStage(v),St=o.getFragmentShaderStage(v);o.update(v,Le,St),ve=Le.id,Fe=St.id}let Re=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),nt=B.isInstancedMesh===!0,xn=B.isBatchedMesh===!0,je=!!v.map,Wt=!!v.matcap,jt=!!q,Dt=jt&&q.isPMREMTexture===!0,Jn=!!v.aoMap,yn=!!v.lightMap,ji=!!v.bumpMap&&v.wireframe===!1,hn=!!v.normalMap,br=!!v.displacementMap,$n=!!v.emissiveMap,ki=!!v.metalnessMap,er=!!v.roughnessMap,tr=v.anisotropy>0,V=v.clearcoat>0,nr=v.diffuseRoughness>0,un=v.dispersion>0,fn=v.retroreflectivity>0,be=v.iridescence>0,Fn=v.sheen>0,rt=v.transmission>0,mt=tr&&!!v.anisotropyMap,P=V&&!!v.clearcoatMap,y=V&&!!v.clearcoatNormalMap,Y=V&&!!v.clearcoatRoughnessMap,ce=nr&&!!v.diffuseRoughnessMap,le=be&&!!v.iridescenceMap,ye=be&&!!v.iridescenceThicknessMap,we=Fn&&!!v.sheenColorMap,se=Fn&&!!v.sheenRoughnessMap,ae=!!v.specularMap,_e=!!v.specularColorMap,Ge=!!v.specularIntensityMap,D=rt&&!!v.transmissionMap,ne=rt&&!!v.thicknessMap,he=!!v.gradientMap,me=!!v.alphaMap,Ae=v.alphaTest>0,Pe=!!v.alphaHash,st=!!v.extensions,ue=ts;v.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ue=n.toneMapping);let bt=Dt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ye={shaderID:ie,shaderType:v.type,shaderName:v.name,vertexShader:at,fragmentShader:te,defines:v.defines,customVertexShaderID:ve,customFragmentShaderID:Fe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:xn,batchingColor:xn&&B._colorsTexture!==null,instancing:nt,instancingColor:nt&&B.instanceColor!==null,instancingMorph:nt&&B.morphTexture!==null,outputColorSpace:Re===null?n.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:je,matcap:Wt,envMap:jt,envMapMode:jt&&q.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?bt.length-1:null,envMapSize:Dt?bt[0].width:null,aoMap:Jn,lightMap:yn,bumpMap:ji,normalMap:hn,displacementMap:br,emissiveMap:$n,normalMapObjectSpace:hn&&v.normalMapType===w1,normalMapTangentSpace:hn&&v.normalMapType===Yp,packedNormalMap:hn&&v.normalMapType===Yp&&t3(v.normalMap.format),metalnessMap:ki,roughnessMap:er,anisotropy:tr,anisotropyMap:mt,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:y,clearcoatRoughnessMap:Y,diffuseRoughness:nr,diffuseRoughnessMap:ce,dispersion:un,retroreflection:fn,iridescence:be,iridescenceMap:le,iridescenceThicknessMap:ye,sheen:Fn,sheenColorMap:we,sheenRoughnessMap:se,specularMap:ae,specularColorMap:_e,specularIntensityMap:Ge,transmission:rt,transmissionMap:D,thicknessMap:ne,gradientMap:he,opaque:v.transparent===!1&&v.blending===sl&&v.alphaToCoverage===!1,alphaMap:me,alphaTest:Ae,alphaHash:Pe,combine:v.combine,mapUv:je&&d(v.map.channel),aoMapUv:Jn&&d(v.aoMap.channel),lightMapUv:yn&&d(v.lightMap.channel),bumpMapUv:ji&&d(v.bumpMap.channel),normalMapUv:hn&&d(v.normalMap.channel),displacementMapUv:br&&d(v.displacementMap.channel),emissiveMapUv:$n&&d(v.emissiveMap.channel),metalnessMapUv:ki&&d(v.metalnessMap.channel),roughnessMapUv:er&&d(v.roughnessMap.channel),anisotropyMapUv:mt&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:se&&d(v.sheenRoughnessMap.channel),specularMapUv:ae&&d(v.specularMap.channel),specularColorMapUv:_e&&d(v.specularColorMap.channel),specularIntensityMapUv:Ge&&d(v.specularIntensityMap.channel),transmissionMapUv:D&&d(v.transmissionMap.channel),thicknessMapUv:ne&&d(v.thicknessMap.channel),alphaMapUv:me&&d(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(hn||tr),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(je||me),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&hn===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Te,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:K.filter(Le=>Le.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:je&&v.map.isVideoTexture===!0&&It.getTransfer(v.map.colorSpace)===Zt,decodeVideoTextureEmissive:$n&&v.emissiveMap.isVideoTexture===!0&&It.getTransfer(v.emissiveMap.colorSpace)===Zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===hi,flipSided:v.side===xi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:st&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&v.extensions.multiDraw===!0||xn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function x(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let z in v.defines)E.push(z),E.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(m(E,v),g(E,v)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function g(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let E=h[v.type],z;if(E){let N=ss[E];z=U1.clone(N.uniforms)}else z=v.uniforms;return z}function C(v,E){let z=u.get(E);return z!==void 0?++z.usedTimes:(z=new jM(n,E,v,r),c.push(z),u.set(E,z)),z}function T(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function I(v){o.remove(v)}function R(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:C,releaseProgram:T,releaseShaderCache:I,programs:c,dispose:R}}function i3(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function r3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function tv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nv(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,m,g){let b=n[e];return b===void 0?(b={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},n[e]=b):(b.id=h.id,b.object=h,b.geometry=d,b.material=p,b.materialVariant=a(h),b.groupOrder=x,b.renderOrder=h.renderOrder,b.z=m,b.group=g),e++,b}function l(h,d,p,x,m,g,b){b.reversedDepth===!0&&(m=-m);let C=o(h,d,p,x,m,g);p.transmission>0?i.push(C):p.transparent===!0?r.push(C):t.push(C)}function c(h,d,p,x,m,g){let b=o(h,d,p,x,m,g);p.transmission>0?i.unshift(b):p.transparent===!0?r.unshift(b):t.unshift(b)}function u(h,d){t.length>1&&t.sort(h||r3),i.length>1&&i.sort(d||tv),r.length>1&&r.sort(d||tv)}function f(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function s3(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new nv,n.set(i,[a])):r>=s.length?(a=new nv,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function a3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Ht};break;case"SpotLight":t={position:new H,direction:new H,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":t={color:new Ht,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function o3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var l3=0;function c3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function h3(n){let e=new a3,t=o3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new H,s=new Mt,a=new Mt;function o(c){let u=0,f=0,h=0,d=0,p=0,x=0,m=0,g=0,b=0,C=0,T=0,I=0,R=0,v=0,E=0,z=0;c.sort(c3);for(let B=0,K=c.length;B<K;B++){let L=c[B],O=L.color,W=L.intensity,$=L.distance,q=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===sa?q=L.shadow.map.texture:q=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=O.r*W,f+=O.g*W,h+=O.b*W;else if(L.isSunLight){let ie=e.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,oe=t.get(L);oe.shadowIntensity=G.intensity,oe.shadowBias=G.bias,oe.shadowNormalBias=G.normalBias,oe.shadowRadius=G.radius,oe.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=oe,i.sunShadowMap[p]=q;let ge=G.getViewportCount();for(let Te=0;Te<ge;Te++)i.sunShadowMatrix[x+Te]=G.getMatrix(Te),i.sunShadowCascade[x+Te]=G._cascadeData[Te];x+=ge,p++}i.sun[d]=ie,d++}else if(L.isDirectionalLight){let ie=e.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,oe=t.get(L);oe.shadowIntensity=G.intensity,oe.shadowBias=G.bias,oe.shadowNormalBias=G.normalBias,oe.shadowRadius=G.radius,oe.shadowMapSize=G.mapSize,i.directionalShadow[m]=oe,i.directionalShadowMap[m]=q,i.directionalShadowMatrix[m]=L.shadow.matrix,I++}i.directional[m]=ie,m++}else if(L.isSpotLight){let ie=e.get(L);ie.position.setFromMatrixPosition(L.matrixWorld),ie.color.copy(O).multiplyScalar(W),ie.distance=$,ie.coneCos=Math.cos(L.angle),ie.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ie.decay=L.decay,i.spot[b]=ie;let G=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,G.updateMatrices(L),L.castShadow&&z++),i.spotLightMatrix[b]=G.matrix,L.castShadow){let oe=t.get(L);oe.shadowIntensity=G.intensity,oe.shadowBias=G.bias,oe.shadowNormalBias=G.normalBias,oe.shadowRadius=G.radius,oe.shadowMapSize=G.mapSize,i.spotShadow[b]=oe,i.spotShadowMap[b]=q,v++}b++}else if(L.isRectAreaLight){let ie=e.get(L);ie.color.copy(O).multiplyScalar(W),ie.halfWidth.set(L.width*.5,0,0),ie.halfHeight.set(0,L.height*.5,0),i.rectArea[C]=ie,C++}else if(L.isPointLight){let ie=e.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity),ie.distance=L.distance,ie.decay=L.decay,L.castShadow){let G=L.shadow,oe=t.get(L);oe.shadowIntensity=G.intensity,oe.shadowBias=G.bias,oe.shadowNormalBias=G.normalBias,oe.shadowRadius=G.radius,oe.shadowMapSize=G.mapSize,oe.shadowCameraNear=G.camera.near,oe.shadowCameraFar=G.camera.far,i.pointShadow[g]=oe,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=L.shadow.matrix,R++}i.point[g]=ie,g++}else if(L.isHemisphereLight){let ie=e.get(L);ie.skyColor.copy(L.color).multiplyScalar(W),ie.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[T]=ie,T++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let N=i.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==b||N.rectAreaLength!==C||N.hemiLength!==T||N.numSunShadows!==p||N.numDirectionalShadows!==I||N.numPointShadows!==R||N.numSpotShadows!==v||N.numSpotMaps!==E)&&(i.sun.length=d,i.directional.length=m,i.spot.length=b,i.rectArea.length=C,i.point.length=g,i.hemi.length=T,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-z,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=z,N.sunLength=d,N.directionalLength=m,N.pointLength=g,N.spotLength=b,N.rectAreaLength=C,N.hemiLength=T,N.numSunShadows=p,N.numDirectionalShadows=I,N.numPointShadows=R,N.numSpotShadows=v,N.numSpotMaps=E,i.version=l3++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let b=0,C=c.length;b<C;b++){let T=c[b];if(T.isSunLight){let I=i.sun[f];I.direction.setFromMatrixPosition(T.matrixWorld),I.direction.transformDirection(g),f++}else if(T.isDirectionalLight){let I=i.directional[h];I.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(g),h++}else if(T.isSpotLight){let I=i.spot[p];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(g),p++}else if(T.isRectAreaLight){let I=i.rectArea[x];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(g),a.identity(),s.copy(T.matrixWorld),s.premultiply(g),a.extractRotation(s),I.halfWidth.set(T.width*.5,0,0),I.halfHeight.set(0,T.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let I=i.point[d];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(g),d++}else if(T.isHemisphereLight){let I=i.hemi[m];I.direction.setFromMatrixPosition(T.matrixWorld),I.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function iv(n){let e=new h3(n),t=[],i=[],r=[];function s(f){u.camera=f,t.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function u3(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new iv(n),e.set(r,[o])):s>=a.length?(o=new iv(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var f3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d3=`uniform sampler2D shadow_pass;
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
}`,p3=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],m3=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],rv=new Mt,Sc=new H,cm=new H;function g3(n,e,t){let i=new Ba,r=new At,s=new At,a=new an,o=new uu,l=new fu,c={},u=t.maxTextureSize,f={[ia]:xi,[xi]:ia,[hi]:hi},h=new Qr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:f3,fragmentShader:d3}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ci;p.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let g=this.type;this.render=function(R,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===jg&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dc);let z=n.getRenderTarget(),N=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),K=n.state;K.setBlending(Va),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let L=g!==this.type;L&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(W=>W.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,W=R.length;O<W;O++){let $=R[O],q=$.shadow;if(q===void 0){lt("WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let ie=q.getFrameExtents();r.multiply(ie),s.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ie.x),r.x=s.x*ie.x,q.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ie.y),r.y=s.y*ie.y,q.mapSize.y=s.y));let G=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=G,q.map===null||L===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===rl){if($.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Bi(r.x,r.y,{format:sa,type:Ir,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),q.map.texture.name=$.name+".shadowMap",q.map.depthTexture=new As(r.x,r.y,ar),q.map.depthTexture.name=$.name+".shadowMapDepth",q.map.depthTexture.format=Zr,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=mn,q.map.depthTexture.magFilter=mn}else $.isPointLight?(q.map=new Tc(r.x),q.map.depthTexture=new oc(r.x,Cr)):(q.map=new Bi(r.x,r.y),q.map.depthTexture=new As(r.x,r.y,Cr)),q.map.depthTexture.name=$.name+".shadowMap",q.map.depthTexture.format=Zr,this.type===dc?(q.map.depthTexture.compareFunction=G?Jp:Zp,q.map.depthTexture.minFilter=Qn,q.map.depthTexture.magFilter=Qn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=mn,q.map.depthTexture.magFilter=mn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);let oe=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();$.isPointLight!==!0&&q.updateMatrices($,E);let ge=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:E.layers;for(let Te=0;Te<oe;Te++){let at=q.getCamera(Te);if($.isPointLight){let te=q.camera,ve=q.matrix,Fe=$.distance||te.far;Fe!==te.far&&(te.far=Fe,te.updateProjectionMatrix()),Sc.setFromMatrixPosition($.matrixWorld),te.position.copy(Sc),cm.copy(te.position),cm.add(p3[Te]),te.up.copy(m3[Te]),te.lookAt(cm),te.updateMatrixWorld(),ve.makeTranslation(-Sc.x,-Sc.y,-Sc.z),rv.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),q._frustum.setFromProjectionMatrix(rv,te.coordinateSystem,te.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,Te),n.clear();else{Te===0&&(n.setRenderTarget(q.map),n.clear());let te=q.getViewport(Te);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),K.viewport(a)}i=q.getFrustum(Te),T(v,E,at,$,ge,this.type)}q.isPointLightShadow!==!0&&this.type===rl&&b(q,E),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(z,N,B)};function b(R,v){let E=e.update(x);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new Bi(r.x,r.y,{format:sa,type:Ir}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),h.uniforms.shadow_pass.value=R.map.depthTexture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(v,null,E,h,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(v,null,E,d,x,null)}function C(R,v,E,z){let N=null,B=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)N=B;else if(N=E.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let K=N.uuid,L=v.uuid,O=c[K];O===void 0&&(O={},c[K]=O);let W=O[L];W===void 0&&(W=N.clone(),O[L]=W,v.addEventListener("dispose",I)),N=W}if(N.visible=v.visible,N.wireframe=v.wireframe,z===rl?N.side=v.shadowSide!==null?v.shadowSide:v.side:N.side=v.shadowSide!==null?v.shadowSide:f[v.side],N.alphaMap=v.alphaMap,N.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,N.map=v.map,N.clipShadows=v.clipShadows,N.clippingPlanes=v.clippingPlanes,N.clipIntersection=v.clipIntersection,N.displacementMap=v.displacementMap,N.displacementScale=v.displacementScale,N.displacementBias=v.displacementBias,N.wireframeLinewidth=v.wireframeLinewidth,N.linewidth=v.linewidth,E.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let K=n.properties.get(N);K.light=E}return N}function T(R,v,E,z,N,B){if(R.visible===!1)return;if(R.layers.test(N)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&B===rl)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);let O=e.update(R),W=R.material;if(Array.isArray(W)){let $=O.groups;for(let q=0,ie=$.length;q<ie;q++){let G=$[q],oe=W[G.materialIndex];if(oe&&oe.visible){let ge=C(R,oe,z,B);R.onBeforeShadow(n,R,v,E,O,ge,G),n.renderBufferDirect(E,null,O,ge,R,G),R.onAfterShadow(n,R,v,E,O,ge,G)}}}else if(W.visible){let $=C(R,W,z,B);R.onBeforeShadow(n,R,v,E,O,$,null),n.renderBufferDirect(E,null,O,$,R,null),R.onAfterShadow(n,R,v,E,O,$,null)}}let L=R.children;for(let O=0,W=L.length;O<W;O++)T(L[O],v,E,z,N,B)}function I(R){R.target.removeEventListener("dispose",I);for(let E in c){let z=c[E],N=R.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function v3(n,e){function t(){let D=!1,ne=new an,he=null,me=new an(0,0,0,0);return{setMask:function(Ae){he!==Ae&&!D&&(n.colorMask(Ae,Ae,Ae,Ae),he=Ae)},setLocked:function(Ae){D=Ae},setClear:function(Ae,Pe,st,ue,bt){bt===!0&&(Ae*=ue,Pe*=ue,st*=ue),ne.set(Ae,Pe,st,ue),me.equals(ne)===!1&&(n.clearColor(Ae,Pe,st,ue),me.copy(ne))},reset:function(){D=!1,he=null,me.set(-1,0,0,0)}}}function i(){let D=!1,ne=!1,he=null,me=null,Ae=null;return{setReversed:function(Pe){if(ne!==Pe){let st=e.get("EXT_clip_control");Pe?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),ne=Pe;let ue=Ae;Ae=null,this.setClear(ue)}},getReversed:function(){return ne},setTest:function(Pe){Pe?pe(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(Pe){he!==Pe&&!D&&(n.depthMask(Pe),he=Pe)},setFunc:function(Pe){if(ne&&(Pe=D1[Pe]),me!==Pe){switch(Pe){case Kh:n.depthFunc(n.NEVER);break;case Qh:n.depthFunc(n.ALWAYS);break;case jh:n.depthFunc(n.LESS);break;case $o:n.depthFunc(n.LEQUAL);break;case eu:n.depthFunc(n.EQUAL);break;case tu:n.depthFunc(n.GEQUAL);break;case nu:n.depthFunc(n.GREATER);break;case iu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Pe}},setLocked:function(Pe){D=Pe},setClear:function(Pe){Ae!==Pe&&(Ae=Pe,ne&&(Pe=1-Pe),n.clearDepth(Pe))},reset:function(){D=!1,he=null,me=null,Ae=null,ne=!1}}}function r(){let D=!1,ne=null,he=null,me=null,Ae=null,Pe=null,st=null,ue=null,bt=null;return{setTest:function(Ye){D||(Ye?pe(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(Ye){ne!==Ye&&!D&&(n.stencilMask(Ye),ne=Ye)},setFunc:function(Ye,Le,St){(he!==Ye||me!==Le||Ae!==St)&&(n.stencilFunc(Ye,Le,St),he=Ye,me=Le,Ae=St)},setOp:function(Ye,Le,St){(Pe!==Ye||st!==Le||ue!==St)&&(n.stencilOp(Ye,Le,St),Pe=Ye,st=Le,ue=St)},setLocked:function(Ye){D=Ye},setClear:function(Ye){bt!==Ye&&(n.clearStencil(Ye),bt=Ye)},reset:function(){D=!1,ne=null,he=null,me=null,Ae=null,Pe=null,st=null,ue=null,bt=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,b=null,C=null,T=null,I=null,R=null,v=null,E=new Ht(0,0,0),z=0,N=!1,B=null,K=null,L=null,O=null,W=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ie=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(G)[1]),q=ie>=1):G.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),q=ie>=2);let oe=null,ge={},Te=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),te=new an().fromArray(Te),ve=new an().fromArray(at);function Fe(D,ne,he,me){let Ae=new Uint8Array(4),Pe=n.createTexture();n.bindTexture(D,Pe),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let st=0;st<he;st++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(ne+st,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return Pe}let Re={};Re[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(n.DEPTH_TEST),a.setFunc($o),hn(!1),br(Tp),pe(n.CULL_FACE),yn(Va);function pe(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function nt(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function xn(D,ne){return D===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ne&&h[n.READ_FRAMEBUFFER]===ne?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ne),h[n.DRAW_FRAMEBUFFER]=ne,h[n.READ_FRAMEBUFFER]=ne,!0):h[D]===ne?!1:(n.bindFramebuffer(D,ne),h[D]=ne,!0)}function je(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),h[D]||null}function Wt(D,ne){let he=p,me=!1;if(D){he=d.get(ne),he===void 0&&(he=[],d.set(ne,he));let Ae=D.textures;if(he.length!==Ae.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Pe=0,st=Ae.length;Pe<st;Pe++)he[Pe]=n.COLOR_ATTACHMENT0+Pe;he.length=Ae.length,me=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,me=!0);me&&n.drawBuffers(he)}function jt(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let Dt={[Ha]:n.FUNC_ADD,[t1]:n.FUNC_SUBTRACT,[n1]:n.FUNC_REVERSE_SUBTRACT};Dt[i1]=n.MIN,Dt[r1]=n.MAX;let Jn={[s1]:n.ZERO,[a1]:n.ONE,[o1]:n.SRC_COLOR,[Rp]:n.SRC_ALPHA,[d1]:n.SRC_ALPHA_SATURATE,[u1]:n.DST_COLOR,[c1]:n.DST_ALPHA,[l1]:n.ONE_MINUS_SRC_COLOR,[Cp]:n.ONE_MINUS_SRC_ALPHA,[f1]:n.ONE_MINUS_DST_COLOR,[h1]:n.ONE_MINUS_DST_ALPHA,[p1]:n.CONSTANT_COLOR,[m1]:n.ONE_MINUS_CONSTANT_COLOR,[g1]:n.CONSTANT_ALPHA,[v1]:n.ONE_MINUS_CONSTANT_ALPHA};function yn(D,ne,he,me,Ae,Pe,st,ue,bt,Ye){if(D===Va){m===!0&&(nt(n.BLEND),m=!1);return}if(m===!1&&(pe(n.BLEND),m=!0),D!==e1){if(D!==g||Ye!==N){if((b!==Ha||I!==Ha)&&(n.blendEquation(n.FUNC_ADD),b=Ha,I=Ha),Ye)switch(D){case sl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case es:n.blendFunc(n.ONE,n.ONE);break;case Ap:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ep:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",D);break}else switch(D){case sl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ap:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ep:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",D);break}C=null,T=null,R=null,v=null,E.set(0,0,0),z=0,g=D,N=Ye}return}Ae=Ae||ne,Pe=Pe||he,st=st||me,(ne!==b||Ae!==I)&&(n.blendEquationSeparate(Dt[ne],Dt[Ae]),b=ne,I=Ae),(he!==C||me!==T||Pe!==R||st!==v)&&(n.blendFuncSeparate(Jn[he],Jn[me],Jn[Pe],Jn[st]),C=he,T=me,R=Pe,v=st),(ue.equals(E)===!1||bt!==z)&&(n.blendColor(ue.r,ue.g,ue.b,bt),E.copy(ue),z=bt),g=D,N=!1}function ji(D,ne){D.side===hi?nt(n.CULL_FACE):pe(n.CULL_FACE);let he=D.side===xi;ne&&(he=!he),hn(he),D.blending===sl&&D.transparent===!1?yn(Va):yn(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let me=D.stencilWrite;o.setTest(me),me&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ki(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function hn(D){B!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),B=D)}function br(D){D!==Kg?(pe(n.CULL_FACE),D!==K&&(D===Tp?n.cullFace(n.BACK):D===Qg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),K=D}function $n(D){D!==L&&(q&&n.lineWidth(D),L=D)}function ki(D,ne,he){D?(pe(n.POLYGON_OFFSET_FILL),(O!==ne||W!==he)&&(O=ne,W=he,a.getReversed()&&(ne=-ne,he=-he),n.polygonOffset(ne,he))):nt(n.POLYGON_OFFSET_FILL)}function er(D){D?pe(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function tr(D){D===void 0&&(D=n.TEXTURE0+$-1),oe!==D&&(n.activeTexture(D),oe=D)}function V(D,ne,he){he===void 0&&(oe===null?he=n.TEXTURE0+$-1:he=oe);let me=ge[he];me===void 0&&(me={type:void 0,texture:void 0},ge[he]=me),(me.type!==D||me.texture!==ne)&&(oe!==he&&(n.activeTexture(he),oe=he),n.bindTexture(D,ne||Re[D]),me.type=D,me.texture=ne)}function nr(){let D=ge[oe];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function un(){try{n.compressedTexImage2D(...arguments)}catch(D){it("WebGLState:",D)}}function fn(){try{n.compressedTexImage3D(...arguments)}catch(D){it("WebGLState:",D)}}function be(){try{n.texSubImage2D(...arguments)}catch(D){it("WebGLState:",D)}}function Fn(){try{n.texSubImage3D(...arguments)}catch(D){it("WebGLState:",D)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){it("WebGLState:",D)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){it("WebGLState:",D)}}function P(){try{n.texStorage2D(...arguments)}catch(D){it("WebGLState:",D)}}function y(){try{n.texStorage3D(...arguments)}catch(D){it("WebGLState:",D)}}function Y(){try{n.texImage2D(...arguments)}catch(D){it("WebGLState:",D)}}function ce(){try{n.texImage3D(...arguments)}catch(D){it("WebGLState:",D)}}function le(D){return f[D]!==void 0?f[D]:n.getParameter(D)}function ye(D,ne){f[D]!==ne&&(n.pixelStorei(D,ne),f[D]=ne)}function we(D){te.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),te.copy(D))}function se(D){ve.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ve.copy(D))}function ae(D,ne){let he=c.get(ne);he===void 0&&(he=new WeakMap,c.set(ne,he));let me=he.get(D);me===void 0&&(me=n.getUniformBlockIndex(ne,D.name),n.uniformBlockBinding(ne,me,me),he.set(D,me))}function _e(D,ne,he){let Ae=c.get(ne).get(D);l[Ae]!==he&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,he),l[Ae]=he)}function Ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},oe=null,ge={},h={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,b=null,C=null,T=null,I=null,R=null,v=null,E=new Ht(0,0,0),z=0,N=!1,B=null,K=null,L=null,O=null,W=null,te.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:pe,disable:nt,bindFramebuffer:xn,getBoundFramebuffer:je,drawBuffers:Wt,useProgram:jt,setBlending:yn,setMaterial:ji,setFlipSided:hn,setCullFace:br,setLineWidth:$n,setPolygonOffset:ki,setScissorTest:er,activeTexture:tr,bindTexture:V,unbindTexture:nr,compressedTexImage2D:un,compressedTexImage3D:fn,texImage2D:Y,texImage3D:ce,pixelStorei:ye,getParameter:le,updateUBOMapping:ae,uniformBlockBinding:_e,texStorage2D:P,texStorage3D:y,texSubImage2D:be,texSubImage3D:Fn,compressedTexSubImage2D:rt,compressedTexSubImage3D:mt,scissor:we,viewport:se,reset:Ge}}function x3(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,y){return m?new OffscreenCanvas(P,y):jl("canvas")}function b(P,y,Y){let ce=1,le=mt(P);if((le.width>Y||le.height>Y)&&(ce=Y/Math.max(le.width,le.height)),ce<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ye=Math.floor(ce*le.width),we=Math.floor(ce*le.height);h===void 0&&(h=g(ye,we));let se=y?g(ye,we):h;return se.width=ye,se.height=we,se.getContext("2d").drawImage(P,0,0,ye,we),lt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ye+"x"+we+")."),se}else return"data"in P&&lt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function C(P){return P.type===ar&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function T(P){n.generateMipmap(P)}function I(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(P,y,Y,ce,le,ye=!1){if(P!==null){if(n[P]!==void 0)return n[P];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let we;ce&&(we=e.get("EXT_texture_norm16"),we||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=y;if(y===n.RED&&(Y===n.FLOAT&&(se=n.R32F),Y===n.HALF_FLOAT&&(se=n.R16F),Y===n.UNSIGNED_BYTE&&(se=n.R8),Y===n.UNSIGNED_SHORT&&we&&(se=we.R16_EXT),Y===n.SHORT&&we&&(se=we.R16_SNORM_EXT)),y===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(se=n.R8UI),Y===n.UNSIGNED_SHORT&&(se=n.R16UI),Y===n.UNSIGNED_INT&&(se=n.R32UI),Y===n.BYTE&&(se=n.R8I),Y===n.SHORT&&(se=n.R16I),Y===n.INT&&(se=n.R32I)),y===n.RG&&(Y===n.FLOAT&&(se=n.RG32F),Y===n.HALF_FLOAT&&(se=n.RG16F),Y===n.UNSIGNED_BYTE&&(se=n.RG8),Y===n.UNSIGNED_SHORT&&we&&(se=we.RG16_EXT),Y===n.SHORT&&we&&(se=we.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(se=n.RG8UI),Y===n.UNSIGNED_SHORT&&(se=n.RG16UI),Y===n.UNSIGNED_INT&&(se=n.RG32UI),Y===n.BYTE&&(se=n.RG8I),Y===n.SHORT&&(se=n.RG16I),Y===n.INT&&(se=n.RG32I)),y===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(se=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(se=n.RGB16UI),Y===n.UNSIGNED_INT&&(se=n.RGB32UI),Y===n.BYTE&&(se=n.RGB8I),Y===n.SHORT&&(se=n.RGB16I),Y===n.INT&&(se=n.RGB32I)),y===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),Y===n.UNSIGNED_INT&&(se=n.RGBA32UI),Y===n.BYTE&&(se=n.RGBA8I),Y===n.SHORT&&(se=n.RGBA16I),Y===n.INT&&(se=n.RGBA32I)),y===n.RGB&&(Y===n.UNSIGNED_SHORT&&we&&(se=we.RGB16_EXT),Y===n.SHORT&&we&&(se=we.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),y===n.RGBA){let ae=ye?Kl:It.getTransfer(le);Y===n.FLOAT&&(se=n.RGBA32F),Y===n.HALF_FLOAT&&(se=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(se=ae===Zt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&we&&(se=we.RGBA16_EXT),Y===n.SHORT&&we&&(se=we.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(P,y){let Y;return P?y===null||y===Cr||y===Ga?Y=n.DEPTH24_STENCIL8:y===ar?Y=n.DEPTH32F_STENCIL8:y===al&&(Y=n.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Cr||y===Ga?Y=n.DEPTH_COMPONENT24:y===ar?Y=n.DEPTH_COMPONENT32F:y===al&&(Y=n.DEPTH_COMPONENT16),Y}function E(P,y){return C(P)===!0||P.isFramebufferTexture&&P.minFilter!==mn&&P.minFilter!==Qn?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function z(P){let y=new WeakRef(P);i.get(P).__ref=y,p.add(y),x.register(P,y,y)}function N(P){let y=i.get(P).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function B(P){L(P.target)}function K(P){O(P.target)}function L(P){P.removeEventListener("dispose",B),N(P),$(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function O(P){P.removeEventListener("dispose",K),N(P),ie(P)}function W(){for(let P of p){let y=P.deref();y!==void 0&&(y.isRenderTarget===!0?O(y):L(y))}p.clear(),f.clear()}function $(P){let y=i.get(P);if(y.__webglInit===void 0)return;let Y=P.source,ce=d.get(Y);if(ce){let le=ce[y.__cacheKey];le.usedTimes--,le.usedTimes===0&&q(P),Object.keys(ce).length===0&&d.delete(Y)}i.remove(P)}function q(P){let y=i.get(P);n.deleteTexture(y.__webglTexture);let Y=P.source,ce=d.get(Y);delete ce[y.__cacheKey],a.memory.textures--}function ie(P){let y=i.get(P);y.__depthDisposeCallback&&y.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&L(Y),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(y.__webglFramebuffer[le]))for(let ye=0;ye<y.__webglFramebuffer[le].length;ye++)n.deleteFramebuffer(y.__webglFramebuffer[le][ye]);else n.deleteFramebuffer(y.__webglFramebuffer[le]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[le])}else{if(Array.isArray(y.__webglFramebuffer))for(let le=0;le<y.__webglFramebuffer.length;le++)n.deleteFramebuffer(y.__webglFramebuffer[le]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let le=0;le<y.__webglColorRenderbuffer.length;le++)y.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[le]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ce=P.textures;for(let le=0,ye=ce.length;le<ye;le++){let we=i.get(ce[le]);we.__webglTexture&&(n.deleteTexture(we.__webglTexture),a.memory.textures--),i.remove(ce[le])}i.remove(P)}let G=0;function oe(){G=0}function ge(){return G}function Te(P){G=P}function at(){let P=G;return P>=r.maxTextures&&lt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,P}function te(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.mipmapsAutoUpdate),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function ve(P,y){let Y=i.get(P);if(P.isVideoTexture&&Fn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let ce=P.image;if(ce===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{yn(Y,P,y);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+y)}function Fe(P,y){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){yn(Y,P,y);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+y)}function Re(P,y){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){yn(Y,P,y);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+y)}function pe(P,y){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){ji(Y,P,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+y)}let nt={[Ko]:n.REPEAT,[Xr]:n.CLAMP_TO_EDGE,[ru]:n.MIRRORED_REPEAT},xn={[mn]:n.NEAREST,[Au]:n.NEAREST_MIPMAP_NEAREST,[zp]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[_1]:n.LINEAR_MIPMAP_NEAREST,[ns]:n.LINEAR_MIPMAP_LINEAR},je={[M1]:n.NEVER,[$p]:n.ALWAYS,[T1]:n.LESS,[Zp]:n.LEQUAL,[A1]:n.EQUAL,[Jp]:n.GEQUAL,[E1]:n.GREATER,[R1]:n.NOTEQUAL};function Wt(P,y){let Y=y.magFilter,ce=y.minFilter;if(y.type===ar&&y.format!==Zr&&y.format!==is&&e.has("OES_texture_float_linear")===!1&&((Y!==mn||ce!==mn&&ce!==Au)&&Yr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=mn,ce=ce!==mn&&ce!==Qn&&y.mipmaps.length>0?Au:mn),n.texParameteri(P,n.TEXTURE_WRAP_S,nt[y.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,nt[y.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,nt[y.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,xn[Y]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,xn[ce]),y.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,je[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===mn||y.minFilter!==zp&&y.minFilter!==ns||y.type===ar&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function jt(P,y){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",B),z(y));let ce=y.source,le=d.get(ce);le===void 0&&(le={},d.set(ce,le));let ye=te(y);if(ye!==P.__cacheKey){le[ye]===void 0&&(le[ye]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),le[ye].usedTimes++;let we=le[P.__cacheKey];we!==void 0&&(le[P.__cacheKey].usedTimes--,we.usedTimes===0&&q(y)),P.__cacheKey=ye,P.__webglTexture=le[ye].texture}return Y}function Dt(P,y,Y){return Math.floor(Math.floor(P/Y)/y)}function Jn(P,y,Y,ce){let ye=P.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,Y,ce,y.data);else{ye.sort((Ge,D)=>Ge.start-D.start);let we=0;for(let Ge=1;Ge<ye.length;Ge++){let D=ye[we],ne=ye[Ge],he=D.start+D.count,me=Dt(ne.start,y.width,4),Ae=Dt(D.start,y.width,4);ne.start<=he+1&&me===Ae&&Dt(ne.start+ne.count-1,y.width,4)===me?D.count=Math.max(D.count,ne.start+ne.count-D.start):(++we,ye[we]=ne)}ye.length=we+1;let se=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Ge=0,D=ye.length;Ge<D;Ge++){let ne=ye[Ge],he=Math.floor(ne.start/4),me=Math.ceil(ne.count/4),Ae=he%y.width,Pe=Math.floor(he/y.width),st=me,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,Ae,Pe,st,ue,Y,ce,y.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function yn(P,y,Y){let ce=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ce=n.TEXTURE_3D);let le=jt(P,y),ye=y.source;t.bindTexture(ce,P.__webglTexture,n.TEXTURE0+Y);let we=i.get(ye);if(ye.version!==we.__version||le===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ue=It.getPrimaries(It.workingColorSpace),bt=y.colorSpace===or?null:It.getPrimaries(y.colorSpace),Ye=y.colorSpace===or||ue===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let ae=b(y.image,!1,r.maxTextureSize);ae=rt(y,ae);let _e=s.convert(y.format,y.colorSpace),Ge=s.convert(y.type),D=R(y.internalFormat,_e,Ge,y.normalized,y.colorSpace,y.isVideoTexture);Wt(ce,y);let ne,he=y.mipmaps,me=y.isVideoTexture!==!0,Ae=we.__version===void 0||le===!0,Pe=ye.dataReady,st=E(y,ae);if(y.isDepthTexture)D=v(y.format===is,y.type),Ae&&(me?t.texStorage2D(n.TEXTURE_2D,1,D,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,D,ae.width,ae.height,0,_e,Ge,null));else if(y.isDataTexture)if(he.length>0){me&&Ae&&t.texStorage2D(n.TEXTURE_2D,st,D,he[0].width,he[0].height);for(let ue=0,bt=he.length;ue<bt;ue++)ne=he[ue],me?Pe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,_e,Ge,ne.data):t.texImage2D(n.TEXTURE_2D,ue,D,ne.width,ne.height,0,_e,Ge,ne.data);y.generateMipmaps=!1}else me?(Ae&&t.texStorage2D(n.TEXTURE_2D,st,D,ae.width,ae.height),Pe&&Jn(y,ae,_e,Ge)):t.texImage2D(n.TEXTURE_2D,0,D,ae.width,ae.height,0,_e,Ge,ae.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){me&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,D,he[0].width,he[0].height,ae.depth);for(let ue=0,bt=he.length;ue<bt;ue++)if(ne=he[ue],y.format!==Gi)if(_e!==null)if(me){if(Pe)if(y.layerUpdates.size>0){let Ye=nm(ne.width,ne.height,y.format,y.type);for(let Le of y.layerUpdates){let St=ne.data.subarray(Le*Ye/ne.data.BYTES_PER_ELEMENT,(Le+1)*Ye/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Le,ne.width,ne.height,1,_e,St)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,ae.depth,_e,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,D,ne.width,ne.height,ae.depth,0,ne.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,ae.depth,_e,Ge,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,D,ne.width,ne.height,ae.depth,0,_e,Ge,ne.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{me&&Ae&&t.texStorage2D(n.TEXTURE_2D,st,D,he[0].width,he[0].height);for(let ue=0,bt=he.length;ue<bt;ue++)ne=he[ue],y.format!==Gi?_e!==null?me?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,_e,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,D,ne.width,ne.height,0,ne.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Pe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,_e,Ge,ne.data):t.texImage2D(n.TEXTURE_2D,ue,D,ne.width,ne.height,0,_e,Ge,ne.data)}else if(y.isDataArrayTexture)if(me){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,D,ae.width,ae.height,ae.depth),Pe)if(y.layerUpdates.size>0){let ue=nm(ae.width,ae.height,y.format,y.type);for(let bt of y.layerUpdates){let Ye=ae.data.subarray(bt*ue/ae.data.BYTES_PER_ELEMENT,(bt+1)*ue/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,bt,ae.width,ae.height,1,_e,Ge,Ye)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,_e,Ge,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,ae.width,ae.height,ae.depth,0,_e,Ge,ae.data);else if(y.isData3DTexture)me?(Ae&&t.texStorage3D(n.TEXTURE_3D,st,D,ae.width,ae.height,ae.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,_e,Ge,ae.data)):t.texImage3D(n.TEXTURE_3D,0,D,ae.width,ae.height,ae.depth,0,_e,Ge,ae.data);else if(y.isFramebufferTexture){if(Ae)if(me)t.texStorage2D(n.TEXTURE_2D,st,D,ae.width,ae.height);else{let ue=ae.width,bt=ae.height;for(let Ye=0;Ye<st;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,D,ue,bt,0,_e,Ge,null),ue>>=1,bt>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ue=n.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==ue){ue.appendChild(ae),f.add(y),ue.onpaint=St=>{let Cn=St.changedElements;for(let wr of f)Cn.includes(wr.image)&&(wr.needsUpdate=!0)},ue.requestPaint();return}let bt;try{bt=ue.getElementImageDefaultSize(ae)}catch(St){if(St.name!=="InvalidStateError")throw St;ue.requestPaint();return}let Ye=Math.ceil(bt.width),Le=Math.ceil(bt.height);if(Ye===0||Le===0)return;(Ae||P.__width!==Ye||P.__height!==Le)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ye,Le,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ye,P.__height=Le),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ae,{width:Ye,height:Le}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(me&&Ae){let ue=mt(he[0]);t.texStorage2D(n.TEXTURE_2D,st,D,ue.width,ue.height)}for(let ue=0,bt=he.length;ue<bt;ue++)ne=he[ue],me?Pe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,_e,Ge,ne):t.texImage2D(n.TEXTURE_2D,ue,D,_e,Ge,ne);y.generateMipmaps=!1}else if(me){if(Ae){let ue=mt(ae);t.texStorage2D(n.TEXTURE_2D,st,D,ue.width,ue.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Ge,ae)}else t.texImage2D(n.TEXTURE_2D,0,D,_e,Ge,ae);C(y)&&y.mipmapsAutoUpdate===!0&&T(ce),we.__version=ye.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function ji(P,y,Y){if(y.image.length!==6)return;let ce=jt(P,y),le=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let ye=i.get(le);if(le.version!==ye.__version||ce===!0){t.activeTexture(n.TEXTURE0+Y);let we=It.getPrimaries(It.workingColorSpace),se=y.colorSpace===or?null:It.getPrimaries(y.colorSpace),ae=y.colorSpace===or||we===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let _e=y.isCompressedTexture||y.image[0].isCompressedTexture,Ge=y.image[0]&&y.image[0].isDataTexture,D=[];for(let Le=0;Le<6;Le++)!_e&&!Ge?D[Le]=b(y.image[Le],!0,r.maxCubemapSize):D[Le]=Ge?y.image[Le].image:y.image[Le],D[Le]=rt(y,D[Le]);let ne=D[0],he=s.convert(y.format,y.colorSpace),me=s.convert(y.type),Ae=R(y.internalFormat,he,me,y.normalized,y.colorSpace),Pe=y.isVideoTexture!==!0,st=ye.__version===void 0||ce===!0,ue=le.dataReady,bt=E(y,ne);Wt(n.TEXTURE_CUBE_MAP,y);let Ye;if(y.isDepthTexture){if(Ae=v(y.format===is,y.type),st)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,ne.width,ne.height);else for(let Le=0;Le<6;Le++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ae,ne.width,ne.height,0,he,me,null)}else if(_e){Pe&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Ae,ne.width,ne.height);for(let Le=0;Le<6;Le++){Ye=D[Le].mipmaps;for(let St=0;St<Ye.length;St++){let Cn=Ye[St];y.format!==Gi?he!==null?Pe?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St,0,0,Cn.width,Cn.height,he,Cn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St,Ae,Cn.width,Cn.height,0,Cn.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St,0,0,Cn.width,Cn.height,he,me,Cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St,Ae,Cn.width,Cn.height,0,he,me,Cn.data)}}}else{if(Ye=y.mipmaps,Pe&&st){Ye.length>0&&bt++;let Le=mt(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Ae,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(Ge){Pe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,D[Le].width,D[Le].height,he,me,D[Le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ae,D[Le].width,D[Le].height,0,he,me,D[Le].data);for(let St=0;St<Ye.length;St++){let wr=Ye[St].image[Le].image;Pe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St+1,0,0,wr.width,wr.height,he,me,wr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St+1,Ae,wr.width,wr.height,0,he,me,wr.data)}}else{Pe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,he,me,D[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ae,he,me,D[Le]);for(let St=0;St<Ye.length;St++){let Cn=Ye[St];Pe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St+1,0,0,he,me,Cn.image[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,St+1,Ae,he,me,Cn.image[Le])}}}C(y)&&y.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),ye.__version=le.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function hn(P,y,Y,ce,le,ye){let we=s.convert(Y.format,Y.colorSpace),se=s.convert(Y.type),ae=R(Y.internalFormat,we,se,Y.normalized,Y.colorSpace),_e=i.get(y),Ge=i.get(Y);if(Ge.__renderTarget=y,!_e.__hasExternalTextures){let D=Math.max(1,y.width>>ye),ne=Math.max(1,y.height>>ye);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,ye,ae,D,ne,y.depth,0,we,se,null):t.texImage2D(le,ye,ae,D,ne,0,we,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),be(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,le,Ge.__webglTexture,0,fn(y)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,le,Ge.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function br(P,y,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),y.depthBuffer){let ce=y.depthTexture,le=ce&&ce.isDepthTexture?ce.type:null,ye=v(y.stencilBuffer,le),we=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fn(y),ye,y.width,y.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,fn(y),ye,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ye,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,P)}else{let ce=y.textures;for(let le=0;le<ce.length;le++){let ye=ce[le],we=s.convert(ye.format,ye.colorSpace),se=s.convert(ye.type),ae=R(ye.internalFormat,we,se,ye.normalized,ye.colorSpace);be(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fn(y),ae,y.width,y.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,fn(y),ae,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ae,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $n(P,y,Y){let ce=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(y.depthTexture);le.__renderTarget=y;let ye=ce?y.depthTexture.image[0]:y.depthTexture.image;(!le.__webglTexture||ye.width!==y.width||ye.height!==y.height)&&(ye.width=y.width,ye.height=y.height,y.depthTexture.needsUpdate=!0),ce?pe(y.depthTexture,0):ve(y.depthTexture,0);let we=le.__webglTexture,se=fn(y),ae=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,_e=y.depthTexture.format===is?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Zr)be(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,ae,we,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,_e,ae,we,0);else if(y.depthTexture.format===is)be(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,ae,we,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,_e,ae,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ki(P){let y=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let ce=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ce){let le=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ce.removeEventListener("dispose",le)};ce.addEventListener("dispose",le),y.__depthDisposeCallback=le}y.__boundDepthTexture=ce}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if(Y)for(let ce=0;ce<6;ce++)$n(y.__webglFramebuffer[ce],P,ce);else P.texture.mipmaps.length>0?$n(y.__webglFramebuffer[0],P,0):$n(y.__webglFramebuffer,P,0);else if(Y){y.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ce]),y.__webglDepthbuffer[ce]===void 0)y.__webglDepthbuffer[ce]=n.createRenderbuffer(),br(y.__webglDepthbuffer[ce],P,!1);else{let le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=y.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ye)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),br(y.__webglDepthbuffer,P,!1);else{let le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function er(P,y,Y){let ce=i.get(P);y!==void 0&&hn(ce.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ki(P)}function tr(P){let y=P.texture,Y=i.get(P),ce=i.get(y);P.addEventListener("dispose",K),z(P);let le=P.textures,ye=P.isWebGLCubeRenderTarget===!0,we=le.length>1;if(we||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=y.version,a.memory.textures++),ye){Y.__webglFramebuffer=[];for(let se=0;se<6;se++)if(y.mipmaps.length>0){Y.__webglFramebuffer[se]=[];for(let ae=0;ae<y.mipmaps.length;ae++)Y.__webglFramebuffer[se][ae]=n.createFramebuffer()}else Y.__webglFramebuffer[se]=n.createFramebuffer()}else{if(y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let se=0;se<y.mipmaps.length;se++)Y.__webglFramebuffer[se]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(we)for(let se=0,ae=le.length;se<ae;se++){let _e=i.get(le[se]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&be(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let se=0;se<le.length;se++){let ae=le[se];Y.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[se]);let _e=s.convert(ae.format,ae.colorSpace),Ge=s.convert(ae.type),D=R(ae.internalFormat,_e,Ge,ae.normalized,ae.colorSpace,P.isXRRenderTarget===!0),ne=fn(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,D,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,Y.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),br(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,y);for(let se=0;se<6;se++)if(y.mipmaps.length>0)for(let ae=0;ae<y.mipmaps.length;ae++)hn(Y.__webglFramebuffer[se][ae],P,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else hn(Y.__webglFramebuffer[se],P,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);C(y)?T(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(we){for(let se=0,ae=le.length;se<ae;se++){let _e=le[se],Ge=i.get(_e),D=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,Ge.__webglTexture),Wt(D,_e),hn(Y.__webglFramebuffer,P,_e,n.COLOR_ATTACHMENT0+se,D,0),C(_e)&&T(D)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,ce.__webglTexture),Wt(se,y),y.mipmaps.length>0)for(let ae=0;ae<y.mipmaps.length;ae++)hn(Y.__webglFramebuffer[ae],P,y,n.COLOR_ATTACHMENT0,se,ae);else hn(Y.__webglFramebuffer,P,y,n.COLOR_ATTACHMENT0,se,0);C(y)?T(se):y.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ki(P)}function V(P){let y=P.textures;for(let Y=0,ce=y.length;Y<ce;Y++){let le=y[Y];if(C(le)&&le.mipmapsAutoUpdate===!0){let ye=I(P),we=i.get(le).__webglTexture;t.bindTexture(ye,we),T(ye),t.unbindTexture()}}}let nr=[];function un(P){if(P.samples>0){if(be(P)===!1){let y=P.textures,Y=P.width,ce=P.height,le=n.COLOR_BUFFER_BIT,ye=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(P),se=y.length>1;if(se)for(let _e=0;_e<y.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let _e=0;_e<y.length;_e++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);let Ge=i.get(y[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ge,0)}n.blitFramebuffer(0,0,Y,ce,0,0,Y,ce,le,n.NEAREST),l===!0&&(nr.length=0,nr.push(n.COLOR_ATTACHMENT0+_e),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&nr.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nr))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let _e=0;_e<y.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);let Ge=i.get(y[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let y=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function fn(P){return Math.min(r.maxSamples,P.samples)}function be(P){let y=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Fn(P){let y=a.render.frame;u.get(P)!==y&&(u.set(P,y),P.update())}function rt(P,y){let Y=P.colorSpace,ce=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Fa&&Y!==or&&(It.getTransfer(Y)===Zt?(ce!==Gi||le!==Hi)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",Y)),y}function mt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=oe,this.getTextureUnits=ge,this.setTextureUnits=Te,this.setTexture2D=ve,this.setTexture2DArray=Fe,this.setTexture3D=Re,this.setTextureCube=pe,this.rebindTextures=er,this.setupRenderTarget=tr,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=un,this.setupDepthRenderbuffer=ki,this.setupFrameBufferTexture=hn,this.useMultisampledRTT=be,this.dispose=W}function y3(n,e){function t(i,r=or){let s,a=It.getTransfer(r);if(i===Hi)return n.UNSIGNED_BYTE;if(i===Ru)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bp)return n.BYTE;if(i===Vp)return n.SHORT;if(i===al)return n.UNSIGNED_SHORT;if(i===Eu)return n.INT;if(i===Cr)return n.UNSIGNED_INT;if(i===ar)return n.FLOAT;if(i===Ir)return n.HALF_FLOAT;if(i===Wp)return n.ALPHA;if(i===qp)return n.RGB;if(i===Gi)return n.RGBA;if(i===Zr)return n.DEPTH_COMPONENT;if(i===is)return n.DEPTH_STENCIL;if(i===Xp)return n.RED;if(i===Iu)return n.RED_INTEGER;if(i===sa)return n.RG;if(i===Pu)return n.RG_INTEGER;if(i===Lu)return n.RGBA_INTEGER;if(i===gc||i===vc||i===xc||i===yc)if(a===Zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===gc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===gc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Du||i===Nu||i===Uu||i===ku)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Du)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ku)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fu||i===Ou||i===zu||i===Bu||i===Vu||i===_c||i===Hu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fu||i===Ou)return a===Zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===zu)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bu)return s.COMPRESSED_R11_EAC;if(i===Vu)return s.COMPRESSED_SIGNED_R11_EAC;if(i===_c)return s.COMPRESSED_RG11_EAC;if(i===Hu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gu||i===Wu||i===qu||i===Xu||i===Yu||i===Zu||i===Ju||i===$u||i===Ku||i===Qu||i===ju||i===ef||i===tf||i===nf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Gu)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wu)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qu)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xu)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yu)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zu)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ju)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$u)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ku)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qu)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ju)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ef)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tf)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nf)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rf||i===sf||i===af)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===rf)return a===Zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===af)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===of||i===lf||i===bc||i===cf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===of)return s.COMPRESSED_RED_RGTC1_EXT;if(i===lf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ga?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var _3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b3=`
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

}`,vm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new lc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qr({vertexShader:_3,fragmentShader:b3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new cc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xm=class extends Jr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new vm,g={},b=t.getContextAttributes(),C=null,T=null,I=[],R=[],v=new At,E=null,z=null,N=new vi;N.viewport=new an;let B=new vi;B.viewport=new an;let K=[N,B],L=new Mu,O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ve=I[te];return ve===void 0&&(ve=new el,I[te]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(te){let ve=I[te];return ve===void 0&&(ve=new el,I[te]=ve),ve.getGripSpace()},this.getHand=function(te){let ve=I[te];return ve===void 0&&(ve=new el,I[te]=ve),ve.getHandSpace()};function $(te){let ve=R.indexOf(te.inputSource);if(ve===-1)return;let Fe=I[ve];Fe!==void 0&&(Fe.update(te.inputSource,te.frame,c||a),Fe.dispatchEvent({type:te.type,data:te.inputSource}))}function q(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",ie);for(let te=0;te<I.length;te++){let ve=R[te];ve!==null&&(R[te]=null,I[te].disconnect(ve))}O=null,W=null,m.reset();for(let te in g)delete g[te];if(e.setRenderTarget(C),d=null,h=null,f=null,r=null,T=null,at.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),z!==null){let te=z.camera;te.fov=z.fov,te.zoom=z.zoom,te.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",q),r.addEventListener("inputsourceschange",ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,Re=null,pe=null;b.depth&&(pe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=b.stencil?is:Zr,Re=b.stencil?Ga:Cr);let nt={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(nt),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new Bi(h.textureWidth,h.textureHeight,{format:Gi,type:Hi,depthTexture:new As(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Fe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Fe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Bi(d.framebufferWidth,d.framebufferHeight,{format:Gi,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),at.setContext(r),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(te){for(let ve=0;ve<te.removed.length;ve++){let Fe=te.removed[ve],Re=R.indexOf(Fe);Re>=0&&(R[Re]=null,I[Re].disconnect(Fe))}for(let ve=0;ve<te.added.length;ve++){let Fe=te.added[ve],Re=R.indexOf(Fe);if(Re===-1){for(let nt=0;nt<I.length;nt++)if(nt>=R.length){R.push(Fe),Re=nt;break}else if(R[nt]===null){R[nt]=Fe,Re=nt;break}if(Re===-1)break}let pe=I[Re];pe&&pe.connect(Fe)}}function G(te,ve){ve===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ve.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let ve=te.near,Fe=te.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(Fe=m.depthFar)),L.near=B.near=N.near=ve,L.far=B.far=N.far=Fe,(O!==L.near||W!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,W=L.far),L.layers.mask=te.layers.mask|6,N.layers.mask=L.layers.mask&-5,B.layers.mask=L.layers.mask&-3;let Re=te.parent,pe=L.cameras;G(L,Re);for(let nt=0;nt<pe.length;nt++)G(pe[nt],Re);L.projectionMatrix.copy(N.projectionMatrix),L.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&te.isPerspectiveCamera&&(z={camera:te,fov:te.fov,zoom:te.zoom}),oe(te,L,Re)};function oe(te,ve,Fe){Fe===null?te.matrix.copy(ve.matrixWorld):(te.matrix.copy(Fe.matrixWorld),te.matrix.invert(),te.matrix.multiply(ve.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ve.projectionMatrix),te.projectionMatrixInverse.copy(ve.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=au*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(te){return g[te]};let ge=null;function Te(te,ve){if(u=ve.getViewerPose(c||a),p=ve,u!==null){let Fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let Re=!1;Fe.length!==L.cameras.length&&(L.cameras.length=0,Re=!0);for(let je=0;je<Fe.length;je++){let Wt=Fe[je],jt=null;if(d!==null)jt=d.getViewport(Wt);else{let Jn=f.getViewSubImage(h,Wt);jt=Jn.viewport,je===0&&(e.setRenderTargetTextures(T,Jn.colorTexture,Jn.depthStencilTexture),e.setRenderTarget(T))}let Dt=K[je];Dt===void 0&&(Dt=new vi,Dt.layers.enable(je),Dt.viewport=new an,K[je]=Dt),Dt.matrix.fromArray(Wt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Wt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(jt.x,jt.y,jt.width,jt.height),je===0&&(L.matrix.copy(Dt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Re===!0&&L.cameras.push(Dt)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let je=f.getDepthInformation(Fe[0]);je&&je.isValid&&je.texture&&m.init(je,r.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let je=0;je<Fe.length;je++){let Wt=Fe[je].camera;if(Wt){let jt=g[Wt];jt||(jt=new lc,g[Wt]=jt);let Dt=f.getCameraImage(Wt);jt.sourceTexture=Dt}}}}for(let Fe=0;Fe<I.length;Fe++){let Re=R[Fe],pe=I[Fe];Re!==null&&pe!==void 0&&pe.update(Re,ve,c||a)}ge&&ge(te,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),p=null}let at=new sv;at.setAnimationLoop(Te),this.setAnimationLoop=function(te){ge=te},this.dispose=function(){}}},w3=new Mt,mv=new ct;mv.set(-1,0,0,0,1,0,0,0,1);function S3(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,jp(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,b,C,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,T)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,C):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===xi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===xi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),C=b.envMap,T=b.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(w3.makeRotationFromEuler(T)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mv),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=C*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function M3(n,e,t,i){let r={},s={};function a(b,C){let T=C.program;i.uniformBlockBinding(b,T,r[b.id])}function o(b,C){let T=r[b.id];T===void 0&&(p(b),T=l(b),r[b.id]=T,b.addEventListener("dispose",m));let I=C.program;i.updateUBOMapping(b,I);let R=e.render.frame;s[b.id]!==R&&(c(b),s[b.id]=R)}function l(b){let C=n.createBuffer(),T=b.__size,I=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,T,I),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(b){let C=r[b.id],T=b.uniforms,I=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let R=0,v=T.length;R<v;R++){let E=T[R];if(Array.isArray(E))for(let z=0,N=E.length;z<N;z++)u(E[z],R,z,I);else u(E,R,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,C,T,I){if(h(b,C,T,I)===!0){let R=b.__offset,v=b.value;if(Array.isArray(v)){let E=0;for(let z=0;z<v.length;z++){let N=v[z],B=x(N,!0);f(N,b.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,b.__data)}}function f(b,C,T){typeof b=="number"||typeof b=="boolean"?C[T]=b:b.isMatrix3?(C[T]=b.elements[0],C[T+1]=b.elements[1],C[T+2]=b.elements[2],C[T+3]=0,C[T+4]=b.elements[3],C[T+5]=b.elements[4],C[T+6]=b.elements[5],C[T+7]=0,C[T+8]=b.elements[6],C[T+9]=b.elements[7],C[T+10]=b.elements[8],C[T+11]=0):ArrayBuffer.isView(b)?C.set(b.subarray(0,C.length-T),T):b.toArray(C,T)}function h(b,C,T,I){let R=b.value,v=C+"_"+T;if(Array.isArray(R)){I[v]===void 0&&(I[v]=[]);let E=I[v],z=!1;for(let N=0;N<R.length;N++)d(R[N],E,N)===!0&&(z=!0);return z}return d(R,I,v)}function d(b,C,T){if(C[T]===void 0)return typeof b=="number"||typeof b=="boolean"?C[T]=b:ArrayBuffer.isView(b)?C[T]=b.slice():C[T]=b.clone(),!0;{let I=C[T];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return C[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(I.equals(b)===!1)return I.copy(b),!0}}return!1}function p(b){let C=b.uniforms,T=0,I=16;for(let v=0,E=C.length;v<E;v++){let z=Array.isArray(C[v])?C[v]:[C[v]];for(let N=0,B=z.length;N<B;N++){let K=z[N],L=Array.isArray(K.value)?K.value:[K.value],O=Array.isArray(C[v])||Array.isArray(K.value),W=T;for(let q=0,ie=L.length;q<ie;q++){let G=L[q],oe=x(G,O),ge=T%I,Te=ge%oe.boundary,at=ge+Te;T+=Te,at!==0&&I-at<oe.storage&&(T+=I-at),q===0&&(W=T),T+=oe.storage}let $=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new $((T-W)/Float32Array.BYTES_PER_ELEMENT),K.__offset=W}}let R=T%I;return R>0&&(T+=I-R),b.__size=T,b.__cache={},this}function x(b,C){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=16,T.storage=48):b.isMatrix4?(T.boundary=16,T.storage=64):b.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(T.boundary=16,T.storage=b.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",b),C===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(b){let C=b.target;C.removeEventListener("dispose",m),n.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function g(){for(let b in r)n.deleteBuffer(r[b]);r={},s={}}return{bind:a,update:o,dispose:g}}var T3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;function A3(){return rs===null&&(rs=new nl(T3,16,16,sa,Ir),rs.name="DFG_LUT",rs.minFilter=Qn,rs.magFilter=Qn,rs.wrapS=Xr,rs.wrapT=Xr,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var gf=class{constructor(e={}){let{canvas:t=I1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Hi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Lu,Pu,Iu]),g=new Set([Hi,Cr,al,Ga,Ru,Cu]),b=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,R=null,v=[],E=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,B=!1,K=null,L=null,O=null,W=null;this._outputColorSpace=zi;let $=0,q=0,ie=null,G=-1,oe=null,ge=new an,Te=new an,at=null,te=new Ht(0),ve=0,Fe=t.width,Re=t.height,pe=1,nt=null,xn=null,je=new an(0,0,Fe,Re),Wt=new an(0,0,Fe,Re),jt=!1,Dt=new Ba,Jn=new hu,yn=!1,ji=!1,hn=new Mt,br=new H,$n=new an,ki={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},er=!1;function tr(){return ie===null?pe:1}let V=i;function nr(w,F){return t.getContext(w,F)}let un,fn,be,Fn,rt,mt,P,y,Y,ce,le,ye,we,se,ae,_e,Ge,D,ne,he,me,Ae,Pe;try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",bt,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Le,!1),V===null){let F="webgl2";if(V=nr(F,w),V===null)throw nr(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(w){throw t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),it("WebGLRenderer: "+w.message),w}function st(){un=new FS(V),un.init(),me=new y3(V,un),fn=new AS(V,un,e,me),be=new v3(V,un),fn.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),L=V.createFramebuffer(),O=V.createFramebuffer(),W=V.createFramebuffer(),Fn=new BS(V),rt=new i3,mt=new x3(V,un,be,rt,fn,me,Fn),P=new kS(N),y=new zb(V),Ae=new MS(V,y),Y=new OS(V,y,Fn,Ae),ce=new HS(V,Y,y,Ae,Fn),D=new VS(V,fn,mt),ae=new ES(rt),le=new n3(N,P,un,fn,Ae,ae),ye=new S3(N,rt),we=new s3,se=new u3(un),Ge=new SS(N,P,be,ce,p,l),_e=new g3(N,ce,fn),Pe=new M3(V,Fn,fn,be),ne=new TS(V,un,Fn),he=new zS(V,un,Fn),Fn.programs=le.programs,N.capabilities=fn,N.extensions=un,N.properties=rt,N.renderLists=we,N.shadowMap=_e,N.state=be,N.info=Fn}x!==Hi&&(z=new WS(x,t.width,t.height,o,r,s));let ue=new xm(N,V);this.xr=ue,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=un.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=un.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(w){w===void 0||w===pe||(pe=w,this.setSize(Fe,Re,!1))},this.getSize=function(w){return w.set(Fe,Re)},this.setSize=function(w,F,Q=!0){if(ue.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=w,Re=F,t.width=Math.floor(w*pe),t.height=Math.floor(F*pe),Q===!0&&(t.style.width=w+"px",t.style.height=F+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Fe*pe,Re*pe).floor()},this.setDrawingBufferSize=function(w,F,Q){Fe=w,Re=F,pe=Q,t.width=Math.floor(w*Q),t.height=Math.floor(F*Q),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(x===Hi){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ge)},this.getViewport=function(w){return w.copy(je)},this.setViewport=function(w,F,Q,Z){w.isVector4?je.set(w.x,w.y,w.z,w.w):je.set(w,F,Q,Z),be.viewport(ge.copy(je).multiplyScalar(tr()).round())},this.getScissor=function(w){return w.copy(Wt)},this.setScissor=function(w,F,Q,Z){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,F,Q,Z),be.scissor(Te.copy(Wt).multiplyScalar(tr()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(w){be.setScissorTest(jt=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){xn=w},this.getClearColor=function(w){return w.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,Q=!0){let Z=0;if(w){let J=!1;if(ie!==null){let Se=ie.texture.format;J=m.has(Se)}if(J){let Se=ie.texture.type,We=g.has(Se),Me=Ge.getClearColor(),Ue=Ge.getClearAlpha(),Ke=Me.r,ot=Me.g,Nt=Me.b;We?(b[0]=Ke,b[1]=ot,b[2]=Nt,b[3]=Ue,V.clearBufferuiv(V.COLOR,0,b)):(C[0]=Ke,C[1]=ot,C[2]=Nt,C[3]=Ue,V.clearBufferiv(V.COLOR,0,C))}else Z|=V.COLOR_BUFFER_BIT}F&&(Z|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),K=w},this.dispose=function(){t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),z!==null&&z.dispose(),Ge.dispose(),we.dispose(),se.dispose(),mt.dispose(),rt.dispose(),P.dispose(),ce.dispose(),Y.dispose(),Ae.dispose(),Pe.dispose(),le.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",pg),ue.removeEventListener("sessionend",mg),Ca.stop()};function bt(w){w.preventDefault(),Kp("WebGLRenderer: Context Lost."),B=!0}function Ye(){Kp("WebGLRenderer: Context Restored."),B=!1;let w=Fn.autoReset,F=_e.enabled,Q=_e.autoUpdate,Z=_e.needsUpdate,J=_e.type;st(),Fn.autoReset=w,_e.enabled=F,_e.autoUpdate=Q,_e.needsUpdate=Z,_e.type=J}function Le(w){it("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function St(w){let F=w.target;F.removeEventListener("dispose",St),Cn(F)}function Cn(w){wr(w),rt.remove(w)}function wr(w){let F=rt.get(w).programs;F!==void 0&&(F.forEach(function(Q){le.releaseProgram(Q)}),(w.isShaderMaterial||w.isNodeMaterial)&&le.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,Q,Z,J,Se){F===null&&(F=ki);let We=J.isMesh&&J.matrixWorld.determinantAffine()<0,Me=J_(w,F,Q,Z,J);be.setMaterial(Z,We);let Ue=Q.index,Ke=1;if(Z.wireframe===!0){if(Ue=Y.getWireframeAttribute(Q),Ue===void 0)return;Ke=2}let ot=Q.drawRange,Nt=Q.attributes.position,Xe=ot.start*Ke,Ct=(ot.start+ot.count)*Ke;Se!==null&&(Xe=Math.max(Xe,Se.start*Ke),Ct=Math.min(Ct,(Se.start+Se.count)*Ke)),Ue!==null?(Xe=Math.max(Xe,0),Ct=Math.min(Ct,Ue.count)):Nt!=null&&(Xe=Math.max(Xe,0),Ct=Math.min(Ct,Nt.count));let _n=Ct-Xe;if(_n<0||_n===1/0)return;Ae.setup(J,Z,Me,Q,Ue);let nn,en=ne;if(Ue!==null&&(nn=y.get(Ue),en=he,en.setIndex(nn)),J.isMesh)Z.wireframe===!0?(be.setLineWidth(Z.wireframeLinewidth*tr()),en.setMode(V.LINES)):en.setMode(V.TRIANGLES);else if(J.isLine){let ai=Z.linewidth;ai===void 0&&(ai=1),be.setLineWidth(ai*tr()),J.isLineSegments?en.setMode(V.LINES):J.isLineLoop?en.setMode(V.LINE_LOOP):en.setMode(V.LINE_STRIP)}else J.isPoints?en.setMode(V.POINTS):J.isSprite&&en.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(un.get("WEBGL_multi_draw"))en.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let ai=J._multiDrawStarts,qe=J._multiDrawCounts,gi=J._multiDrawCount,qt=Ue?y.get(Ue).bytesPerElement:1,Ia=rt.get(Z).currentProgram.getUniforms();for(let oi=0;oi<gi;oi++)Ia.setValue(V,"_gl_DrawID",oi),en.render(ai[oi]/qt,qe[oi])}else if(J.isInstancedMesh)en.renderInstances(Xe,_n,J.count);else if(Q.isInstancedBufferGeometry){let ai=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,qe=Math.min(Q.instanceCount,ai);en.renderInstances(Xe,_n,qe)}else en.render(Xe,_n)};function dg(w,F,Q,Z){K!==null&&w.isNodeMaterial&&K.setObject(Z,w),yn===!0&&ae.setState(w,Q,!1),w.transparent===!0&&w.side===hi&&w.forceSinglePass===!1?(w.side=xi,w.needsUpdate=!0,ql(w,F,Z),w.side=ia,w.needsUpdate=!0,ql(w,F,Z),w.side=hi):ql(w,F,Z)}this.compile=function(w,F,Q=null){Q===null&&(Q=w),K!==null&&K.renderStart(w,F,Q),R=se.get(Q),R.init(F),E.push(R),Q.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(R.pushLight(J),J.castShadow&&R.pushShadow(J))}),w!==Q&&w.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(R.pushLight(J),J.castShadow&&R.pushShadow(J))}),R.setupLights(),K!==null&&K.updateLights(R.state.lightsArray),ji=this.localClippingEnabled,yn=ae.init(this.clippingPlanes,ji),yn===!0&&ae.setGlobalState(this.clippingPlanes,F),K!==null&&_e.render(R.state.shadowsArray,Q,F);let Z=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Se=J.material;if(Se)if(Array.isArray(Se))for(let We=0;We<Se.length;We++){let Me=Se[We];dg(Me,Q,F,J),Z.add(Me)}else dg(Se,Q,F,J),Z.add(Se)}),R=E.pop(),K!==null&&K.renderEnd(),Z},this.compileAsync=function(w,F,Q=null){let Z=this.compile(w,F,Q);return new Promise(J=>{function Se(){if(Z.forEach(function(We){let Ue=rt.get(We).currentProgram;(Ue===void 0||Ue.isReady())&&Z.delete(We)}),Z.size===0){J(w);return}setTimeout(Se,10)}un.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Yd=null;function Y_(w){Yd&&Yd(w)}function pg(){Ca.stop()}function mg(){Ca.start()}let Ca=new sv;Ca.setAnimationLoop(Y_),typeof self<"u"&&Ca.setContext(self),this.setAnimationLoop=function(w){Yd=w,ue.setAnimationLoop(w),w===null?Ca.stop():Ca.start()},ue.addEventListener("sessionstart",pg),ue.addEventListener("sessionend",mg),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;K!==null&&K.renderStart(w,F);let Q=ue.enabled===!0&&ue.isPresenting===!0,Z=z!==null&&(ie===null||Q)&&z.begin(N,ie);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(F),F=ue.getCamera()),w.isScene===!0&&w.onBeforeRender(N,w,F,ie),R=se.get(w,E.length),R.init(F),R.state.textureUnits=mt.getTextureUnits(),E.push(R),hn.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Jn.setFromArrayCamera(F):Dt.setFromProjectionMatrix(hn,rr,F.reversedDepth),ji=this.localClippingEnabled,yn=ae.init(this.clippingPlanes,ji),I=we.get(w,v.length),I.init(),v.push(I),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let We=N.xr.getDepthSensingMesh();We!==null&&Zd(We,F,-1/0,N.sortObjects)}Zd(w,F,0,N.sortObjects),I.finish(),K!==null&&K.updateLights(R.state.lightsArray),N.sortObjects===!0&&I.sort(nt,xn),er=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,er&&Ge.addToRenderList(I,w),this.info.autoReset===!0&&this.info.reset(),yn===!0&&ae.beginShadows();let J=R.state.shadowsArray;if(_e.render(J,w,F),yn===!0&&ae.endShadows(),(Z&&z.hasRenderPass())===!1){let We=I.opaque,Me=I.transmissive;if(R.setupLights(),F.isArrayCamera){let Ue=F.cameras;if(Me.length>0)for(let Ke=0,ot=Ue.length;Ke<ot;Ke++){let Nt=Ue[Ke];vg(We,Me,w,Nt)}er&&Ge.render(w);for(let Ke=0,ot=Ue.length;Ke<ot;Ke++){let Nt=Ue[Ke];gg(I,w,Nt,Nt.viewport)}}else Me.length>0&&vg(We,Me,w,F),er&&Ge.render(w),gg(I,w,F)}ie!==null&&q===0&&(mt.updateMultisampleRenderTarget(ie),mt.updateRenderTargetMipmap(ie)),Z&&z.end(N),w.isScene===!0&&w.onAfterRender(N,w,F),Ae.resetDefaultState(),G=-1,oe=null,E.pop(),E.length>0?(R=E[E.length-1],mt.setTextureUnits(R.state.textureUnits),yn===!0&&ae.setGlobalState(N.clippingPlanes,R.state.camera)):R=null,v.pop(),v.length>0?I=v[v.length-1]:I=null,K!==null&&K.renderEnd()};function Zd(w,F,Q,Z){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)R.pushLight(w),w.castShadow&&R.pushShadow(w);else if(w.isSprite){let We=F.isArrayCamera?Jn:Dt;if(!w.frustumCulled||w.intersectsFrustum(We)){Z&&$n.setFromMatrixPosition(w.matrixWorld).applyMatrix4(hn);let Me=ce.update(w),Ue=w.material;Ue.visible&&I.push(w,Me,Ue,Q,$n.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let We=F.isArrayCamera?Jn:Dt;if(!w.frustumCulled||w.intersectsFrustum(We)){let Me=ce.update(w),Ue=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),$n.copy(w.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),$n.copy(Me.boundingSphere.center)),$n.applyMatrix4(w.matrixWorld).applyMatrix4(hn)),Array.isArray(Ue)){let Ke=Me.groups;for(let ot=0,Nt=Ke.length;ot<Nt;ot++){let Xe=Ke[ot],Ct=Ue[Xe.materialIndex];Ct&&Ct.visible&&I.push(w,Me,Ct,Q,$n.z,Xe,F)}}else Ue.visible&&I.push(w,Me,Ue,Q,$n.z,null,F)}}}let Se=w.children;for(let We=0,Me=Se.length;We<Me;We++)Zd(Se[We],F,Q,Z)}function gg(w,F,Q,Z){let{opaque:J,transmissive:Se,transparent:We}=w;R.setupLightsView(Q),yn===!0&&ae.setGlobalState(N.clippingPlanes,Q),Z&&be.viewport(ge.copy(Z)),J.length>0&&wh(J,F,Q),Se.length>0&&wh(Se,F,Q),We.length>0&&wh(We,F,Q),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function vg(w,F,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Z.id]===void 0){let Xe=un.has("EXT_color_buffer_half_float")||un.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Z.id]=new Bi(1,1,{generateMipmaps:!0,type:Xe?Ir:Hi,minFilter:ns,samples:Math.max(4,fn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let Se=R.state.transmissionRenderTarget[Z.id],We=Z.viewport||ge;Se.setSize(We.z*N.transmissionResolutionScale,We.w*N.transmissionResolutionScale);let Me=N.getRenderTarget(),Ue=N.getActiveCubeFace(),Ke=N.getActiveMipmapLevel();N.setRenderTarget(Se),N.getClearColor(te),ve=N.getClearAlpha(),ve<1&&N.setClearColor(16777215,.5),N.clear(),er&&Ge.render(Q);let ot=N.toneMapping;N.toneMapping=ts;let Nt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),R.setupLightsView(Z),yn===!0&&ae.setGlobalState(N.clippingPlanes,Z),wh(w,Q,Z),mt.updateMultisampleRenderTarget(Se),mt.updateRenderTargetMipmap(Se),un.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ct=0,_n=F.length;Ct<_n;Ct++){let nn=F[Ct],{object:en,geometry:ai,material:qe,group:gi}=nn;if(qe.side===hi&&en.layers.test(Z.layers)){let qt=qe.side;qe.side=xi,qe.needsUpdate=!0,xg(en,Q,Z,ai,qe,gi),qe.side=qt,qe.needsUpdate=!0,Xe=!0}}Xe===!0&&(mt.updateMultisampleRenderTarget(Se),mt.updateRenderTargetMipmap(Se))}N.setRenderTarget(Me,Ue,Ke),N.setClearColor(te,ve),Nt!==void 0&&(Z.viewport=Nt),N.toneMapping=ot}function wh(w,F,Q){let Z=F.isScene===!0?F.overrideMaterial:null;for(let J=0,Se=w.length;J<Se;J++){let We=w[J],{object:Me,geometry:Ue,group:Ke}=We,ot=We.material;ot.allowOverride===!0&&Z!==null&&(ot=Z),Me.layers.test(Q.layers)&&xg(Me,F,Q,Ue,ot,Ke)}}function xg(w,F,Q,Z,J,Se){K!==null&&J.isNodeMaterial&&K.setObject(w,J),w.onBeforeRender(N,F,Q,Z,J,Se),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(N,F,Q,Z,w,Se),J.transparent===!0&&J.side===hi&&J.forceSinglePass===!1?(J.side=xi,J.needsUpdate=!0,N.renderBufferDirect(Q,F,Z,J,w,Se),J.side=ia,J.needsUpdate=!0,N.renderBufferDirect(Q,F,Z,J,w,Se),J.side=hi):N.renderBufferDirect(Q,F,Z,J,w,Se),w.onAfterRender(N,F,Q,Z,J,Se)}function yg(w){let F=0;for(let Q of w)Q.texture!==null&&F++;return F}function ql(w,F,Q){F.isScene!==!0&&(F=ki);let Z=rt.get(w),J=R.state.lights,Se=R.state.shadowsArray,We=J.state.version,Me=le.getParameters(w,J.state,Se,F,Q,R.state.lightProbeGridArray),Ue=le.getProgramCacheKey(Me),Ke=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,Z.fog=F.fog;let ot=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=P.get(w.envMap||Z.environment,ot),Z.envMapRotation=Z.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ke===void 0&&(w.addEventListener("dispose",St),Ke=new Map,Z.programs=Ke,Z.programVariants=new Map);let Nt=Ke.get(Ue);if(Nt!==void 0){if(Z.currentProgram===Nt&&Z.lightsStateVersion===We)return bg(w,Me),Nt}else Me.uniforms=le.getUniforms(w),K!==null&&w.isNodeMaterial&&K.build(w,Q,Me),w.onBeforeCompile(Me,N),Nt=le.acquireProgram(Me,Ue),Ke.set(Ue,Nt),Z.uniforms=Me.uniforms;let Xe=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xe.clippingPlanes=ae.uniform),bg(w,Me),Z.needsLights=K_(w),Z.lightsStateVersion=We,Z.needsLights&&(Xe.ambientLightColor.value=J.state.ambient,Xe.sunLights.value=J.state.sun,Xe.sunLightShadows.value=J.state.sunShadow,Xe.directionalLights.value=J.state.directional,Xe.directionalLightShadows.value=J.state.directionalShadow,Xe.spotLights.value=J.state.spot,Xe.spotLightShadows.value=J.state.spotShadow,Xe.rectAreaLights.value=J.state.rectArea,Xe.ltc_1.value=J.state.rectAreaLTC1,Xe.ltc_2.value=J.state.rectAreaLTC2,Xe.pointLights.value=J.state.point,Xe.pointLightShadows.value=J.state.pointShadow,Xe.hemisphereLights.value=J.state.hemi,Xe.sunShadowMatrix.value=J.state.sunShadowMatrix,Xe.sunShadowCascade.value=J.state.sunShadowCascade,Xe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Xe.spotLightMatrix.value=J.state.spotLightMatrix,Xe.spotLightMap.value=J.state.spotLightMap,Xe.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=yg(R.state.lightProbeGridArray),Z.currentProgram=Nt,Z.uniformsList=null,Nt}function Z_(w,F,Q,Z,J){let Se=rt.get(w),We=Se.currentProgram.id+","+Z+","+J,Me=Se.programVariants.get(We);return Me===void 0?(Me=ql(w,F,Q),Se.programVariants.set(We,Me)):(Se.currentProgram=Me,Se.uniformsList=null,Se.outputColorSpace=Z,Se.toneMapping=J),Me}function _g(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=ol.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function bg(w,F){let Q=rt.get(w);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function J_(w,F,Q,Z,J){F.isScene!==!0&&(F=ki),mt.resetTextureUnits();let Se=F.fog,We=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?F.environment:null,Me=ie===null?N.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:It.workingColorSpace,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ke=P.get(Z.envMap||We,Ue),ot=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Nt=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xe=!!Q.morphAttributes.position,Ct=!!Q.morphAttributes.normal,_n=!!Q.morphAttributes.color,nn=ts;Z.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(nn=N.toneMapping);let en=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ai=en!==void 0?en.length:0,qe=rt.get(Z),gi=R.state.lights;if(yn===!0&&(ji===!0||w!==oe)){let rn=w===oe&&Z.id===G;ae.setState(Z,w,rn)}let qt=!1,Ia=!1;Z.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==gi.state.version||J.isBatchedMesh&&qe.batching===!1||!J.isBatchedMesh&&qe.batching===!0||J.isBatchedMesh&&qe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&qe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&qe.instancing===!1||!J.isInstancedMesh&&qe.instancing===!0||J.isSkinnedMesh&&qe.skinning===!1||!J.isSkinnedMesh&&qe.skinning===!0||J.isInstancedMesh&&qe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&qe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&qe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&qe.instancingMorph===!1&&J.morphTexture!==null||qe.envMap!==Ke||Z.fog===!0&&qe.fog!==Se||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ae.numPlanes||qe.numIntersection!==ae.numIntersection)||qe.vertexAlphas!==ot||qe.vertexTangents!==Nt||qe.morphTargets!==Xe||qe.morphNormals!==Ct||qe.morphColors!==_n||qe.morphTargetsCount!==ai||qe.numLightProbeGrids!==yg(R.state.lightProbeGridArray)?qt=!0:(qe.outputColorSpace!==Me||qe.toneMapping!==nn)&&(Ia=!0):(qt=!0,qe.__version=Z.version);let oi=qe.currentProgram;(qt===!0||Ia===!0)&&(oi=Ia===!0?Z_(Z,F,J,Me,nn):ql(Z,F,J),K&&Z.isNodeMaterial&&K.onUpdateProgram(Z,oi,qe));let Sh=!1,qs=!1,Pa=!1,Vt=oi.getUniforms(),qn=qe.uniforms;if(be.useProgram(oi.program)&&(Sh=!0,qs=!0,Pa=!0),Z.id!==G&&(G=Z.id,qs=!0),Sh||oe!==w){be.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Vt.setValue(V,"projectionMatrix",w.projectionMatrix),Vt.setValue(V,"viewMatrix",w.matrixWorldInverse);let On=Vt.map.cameraPosition;On!==void 0&&On.setValue(V,br.setFromMatrixPosition(w.matrixWorld)),fn.logarithmicDepthBuffer&&Vt.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Vt.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),oe!==w&&(oe=w,qs=!0,Pa=!0)}if(qe.needsLights&&(gi.state.sunShadowMap.length>0&&Vt.setValue(V,"sunShadowMap",gi.state.sunShadowMap,mt),gi.state.directionalShadowMap.length>0&&Vt.setValue(V,"directionalShadowMap",gi.state.directionalShadowMap,mt),gi.state.spotShadowMap.length>0&&Vt.setValue(V,"spotShadowMap",gi.state.spotShadowMap,mt),gi.state.pointShadowMap.length>0&&Vt.setValue(V,"pointShadowMap",gi.state.pointShadowMap,mt)),J.isSkinnedMesh){Vt.setOptional(V,J,"bindMatrix"),Vt.setOptional(V,J,"bindMatrixInverse");let rn=J.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Vt.setValue(V,"boneTexture",rn.boneTexture,mt))}J.isBatchedMesh&&(Vt.setOptional(V,J,"batchingTexture"),Vt.setValue(V,"batchingTexture",J._matricesTexture,mt),Vt.setOptional(V,J,"batchingIdTexture"),Vt.setValue(V,"batchingIdTexture",J._indirectTexture,mt),Vt.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&Vt.setValue(V,"batchingColorTexture",J._colorsTexture,mt));let Sr=Q.morphAttributes;if((Sr.position!==void 0||Sr.normal!==void 0||Sr.color!==void 0)&&D.update(J,Q,oi),(qs||qe.receiveShadow!==J.receiveShadow)&&(qe.receiveShadow=J.receiveShadow,Vt.setValue(V,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&F.environment!==null&&(qn.envMapIntensity.value=F.environmentIntensity),qn.dfgLUT!==void 0&&(qn.dfgLUT.value=A3()),qs){if(Vt.setValue(V,"toneMappingExposure",N.toneMappingExposure),qe.needsLights&&$_(qn,Pa),Se&&Z.fog===!0&&ye.refreshFogUniforms(qn,Se),ye.refreshMaterialUniforms(qn,Z,pe,Re,R.state.transmissionRenderTarget[w.id]),qe.needsLights&&qe.numLightProbeGrids>0){let rn=T,On=0;for(let Gr of R.state.lightProbeGridArray)Gr.texture!==null&&(rn.textures[On]=Gr.texture,rn.min[On]=Gr.boundingBox.min,rn.max[On]=Gr.boundingBox.max,rn.resolution[On]=Gr.resolution,rn.intensity[On]=Gr.intensity,On++);for(let Gr in rn)rn[Gr].length=On;qn.probesSH.value=rn.textures,qn.probesMin.value=rn.min,qn.probesMax.value=rn.max,qn.probesResolution.value=rn.resolution,qn.probesIntensity.value=rn.intensity}ol.upload(V,_g(qe),qn,mt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ol.upload(V,_g(qe),qn,mt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Vt.setValue(V,"center",J.center),Vt.setValue(V,"modelViewMatrix",J.modelViewMatrix),Vt.setValue(V,"normalMatrix",J.normalMatrix),Vt.setValue(V,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let rn=Z.uniformsGroups;for(let On=0,Gr=rn.length;On<Gr;On++){let Sg=rn[On];Pe.update(Sg,oi),Pe.bind(Sg,oi)}}return oi}function $_(w,F){w.ambientLightColor.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function K_(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(w,F,Q){let Z=rt.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),rt.get(w.texture).__webglTexture=F,rt.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let Q=rt.get(w);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,Q=0){ie=w,$=F,q=Q;let Z=null,J=!1,Se=!1;if(w){let Me=rt.get(w);if(Me.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(V.FRAMEBUFFER,Me.__webglFramebuffer),ge.copy(w.viewport),Te.copy(w.scissor),at=w.scissorTest,be.viewport(ge),be.scissor(Te),be.setScissorTest(at),G=-1;return}else if(Me.__webglFramebuffer===void 0)mt.setupRenderTarget(w);else if(Me.__hasExternalTextures)mt.rebindTextures(w,rt.get(w.texture).__webglTexture,rt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ot=w.depthTexture;if(Me.__boundDepthTexture!==ot){if(ot!==null&&rt.has(ot)&&(w.width!==ot.image.width||w.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(w)}}let Ue=w.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Se=!0);let Ke=rt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ke[F])?Z=Ke[F][Q]:Z=Ke[F],J=!0):w.samples>0&&mt.useMultisampledRTT(w)===!1?Z=rt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ke)?Z=Ke[Q]:Z=Ke,ge.copy(w.viewport),Te.copy(w.scissor),at=w.scissorTest}else ge.copy(je).multiplyScalar(pe).round(),Te.copy(Wt).multiplyScalar(pe).round(),at=jt;if(Q!==0&&(Z=L),be.bindFramebuffer(V.FRAMEBUFFER,Z)&&be.drawBuffers(w,Z),be.viewport(ge),be.scissor(Te),be.setScissorTest(at),J){let Me=rt.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+F,Me.__webglTexture,Q)}else if(Se){let Me=F;for(let Ue=0;Ue<w.textures.length;Ue++){let Ke=rt.get(w.textures[Ue]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ue,Ke.__webglTexture,Q,Me)}}else if(w!==null&&Q!==0){let Me=rt.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Me.__webglTexture,Q)}G=-1};function wg(w){let F=rt.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=fn.textureFormatReadable(w.format),F.__typeReadable=fn.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,Q,Z,J,Se,We,Me=0){if(!(w&&w.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&We!==void 0&&(Ue=Ue[We]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Ke=be.getBoundFramebuffer(V.READ_FRAMEBUFFER);be.bindFramebuffer(V.READ_FRAMEBUFFER,Ue);try{let ot=w.textures[Me],Nt=ot.format,Xe=ot.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Me);let Ct=wg(ot);if(Ct.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-Z&&Q>=0&&Q<=w.height-J&&V.readPixels(F,Q,Z,J,me.convert(Nt),me.convert(Xe),Se)}finally{be.bindFramebuffer(V.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(w,F,Q,Z,J,Se,We,Me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&We!==void 0&&(Ue=Ue[We]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(F>=0&&F<=w.width-Z&&Q>=0&&Q<=w.height-J){let Ke=be.getBoundFramebuffer(V.READ_FRAMEBUFFER);be.bindFramebuffer(V.READ_FRAMEBUFFER,Ue);let ot=w.textures[Me],Nt=ot.format,Xe=ot.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Me);let Ct=wg(ot);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _n=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,_n),V.bufferData(V.PIXEL_PACK_BUFFER,Se.byteLength,V.STREAM_READ),V.readPixels(F,Q,Z,J,me.convert(Nt),me.convert(Xe),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(V.READ_FRAMEBUFFER,Ke);let nn=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await L1(V,nn,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,_n),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Se),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(_n),V.deleteSync(nn),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,Q=0){let Z=Math.pow(2,-Q),J=Math.floor(w.image.width*Z),Se=Math.floor(w.image.height*Z),We=F!==null?F.x:0,Me=F!==null?F.y:0;mt.setTexture2D(w,0),be.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,We,Me,J,Se),be.unbindTexture()},this.copyTextureToTexture=function(w,F,Q=null,Z=null,J=0,Se=0){let We,Me,Ue,Ke,ot,Nt,Xe,Ct,_n,nn=w.isCompressedTexture?w.mipmaps[Se]:w.image;if(Q!==null)We=Q.max.x-Q.min.x,Me=Q.max.y-Q.min.y,Ue=Q.isBox3?Q.max.z-Q.min.z:1,Ke=Q.min.x,ot=Q.min.y,Nt=Q.isBox3?Q.min.z:0;else{let Vt=Math.pow(2,-J);We=Math.floor(w.width*Vt),Me=Math.floor(w.height*Vt),w.isDataArrayTexture?Ue=nn.depth:w.isData3DTexture?Ue=Math.floor(nn.depth*Vt):Ue=1,Ke=0,ot=0,Nt=0}Z!==null?(Xe=Z.x,Ct=Z.y,_n=Z.z):(Xe=0,Ct=0,_n=0);let en=me.convert(F.format),ai=me.convert(F.type),qe;F.isData3DTexture?(mt.setTexture3D(F,0),qe=V.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(mt.setTexture2DArray(F,0),qe=V.TEXTURE_2D_ARRAY):(mt.setTexture2D(F,0),qe=V.TEXTURE_2D),be.activeTexture(V.TEXTURE0),be.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,F.flipY),be.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),be.pixelStorei(V.UNPACK_ALIGNMENT,F.unpackAlignment);let gi=be.getParameter(V.UNPACK_ROW_LENGTH),qt=be.getParameter(V.UNPACK_IMAGE_HEIGHT),Ia=be.getParameter(V.UNPACK_SKIP_PIXELS),oi=be.getParameter(V.UNPACK_SKIP_ROWS),Sh=be.getParameter(V.UNPACK_SKIP_IMAGES);be.pixelStorei(V.UNPACK_ROW_LENGTH,nn.width),be.pixelStorei(V.UNPACK_IMAGE_HEIGHT,nn.height),be.pixelStorei(V.UNPACK_SKIP_PIXELS,Ke),be.pixelStorei(V.UNPACK_SKIP_ROWS,ot),be.pixelStorei(V.UNPACK_SKIP_IMAGES,Nt);let qs=w.isDataArrayTexture||w.isData3DTexture,Pa=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Vt=rt.get(w),qn=rt.get(F),Sr=rt.get(Vt.__renderTarget),rn=rt.get(qn.__renderTarget);be.bindFramebuffer(V.READ_FRAMEBUFFER,Sr.__webglFramebuffer),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let On=0;On<Ue;On++)qs&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rt.get(w).__webglTexture,J,Nt+On),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rt.get(F).__webglTexture,Se,_n+On)),V.blitFramebuffer(Ke,ot,Ke+We,ot+Me,Xe,Ct,Xe+We,Ct+Me,V.DEPTH_BUFFER_BIT,V.NEAREST);be.bindFramebuffer(V.READ_FRAMEBUFFER,null),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||rt.has(w)){let Vt=rt.get(w),qn=rt.get(F);be.bindFramebuffer(V.READ_FRAMEBUFFER,O),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,W);for(let Sr=0;Sr<Ue;Sr++)qs?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Vt.__webglTexture,J,Nt+Sr):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Vt.__webglTexture,J),Pa?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qn.__webglTexture,Se,_n+Sr):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,qn.__webglTexture,Se),J!==0?V.blitFramebuffer(Ke,ot,Ke+We,ot+Me,Xe,Ct,Xe+We,Ct+Me,V.COLOR_BUFFER_BIT,V.NEAREST):Pa?V.copyTexSubImage3D(qe,Se,Xe,Ct,_n+Sr,Ke,ot,We,Me):V.copyTexSubImage2D(qe,Se,Xe,Ct,Ke,ot,We,Me);be.bindFramebuffer(V.READ_FRAMEBUFFER,null),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Pa?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(qe,Se,Xe,Ct,_n,We,Me,Ue,en,ai,nn.data):F.isCompressedArrayTexture?V.compressedTexSubImage3D(qe,Se,Xe,Ct,_n,nn.width,nn.height,Ue,en,nn.data):V.texSubImage3D(qe,Se,Xe,Ct,_n,We,Me,Ue,en,ai,nn):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Se,Xe,Ct,We,Me,en,ai,nn.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Se,Xe,Ct,nn.width,nn.height,en,nn.data):V.texSubImage2D(V.TEXTURE_2D,Se,Xe,Ct,We,Me,en,ai,nn);be.pixelStorei(V.UNPACK_ROW_LENGTH,gi),be.pixelStorei(V.UNPACK_IMAGE_HEIGHT,qt),be.pixelStorei(V.UNPACK_SKIP_PIXELS,Ia),be.pixelStorei(V.UNPACK_SKIP_ROWS,oi),be.pixelStorei(V.UNPACK_SKIP_IMAGES,Sh),Se===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&V.generateMipmap(qe),be.unbindTexture()},this.initRenderTarget=function(w){rt.get(w).__webglFramebuffer===void 0&&mt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?mt.setTextureCube(w,0):w.isData3DTexture?mt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?mt.setTexture2DArray(w,0):mt.setTexture2D(w,0),be.unbindTexture()},this.resetState=function(){$=0,q=0,ie=null,be.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var Wi=Uint8Array,hl=Uint16Array,E3=Int32Array,gv=new Wi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),vv=new Wi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),R3=new Wi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),xv=function(n,e){for(var t=new hl(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new E3(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},yv=xv(gv,2),_v=yv.b,C3=yv.r;_v[28]=258,C3[258]=28;var bv=xv(vv,0),I3=bv.b,p4=bv.r,bm=new hl(32768);for(Xt=0;Xt<32768;++Xt)Cs=(Xt&43690)>>1|(Xt&21845)<<1,Cs=(Cs&52428)>>2|(Cs&13107)<<2,Cs=(Cs&61680)>>4|(Cs&3855)<<4,bm[Xt]=((Cs&65280)>>8|(Cs&255)<<8)>>1;var Cs,Xt,Ac=(function(n,e,t){for(var i=n.length,r=0,s=new hl(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new hl(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new hl(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=e-n[r],f=a[n[r]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[bm[f]>>l]=c}else for(o=new hl(i),r=0;r<i;++r)n[r]&&(o[r]=bm[a[n[r]-1]++]>>15-n[r]);return o}),Ec=new Wi(288);for(Xt=0;Xt<144;++Xt)Ec[Xt]=8;var Xt;for(Xt=144;Xt<256;++Xt)Ec[Xt]=9;var Xt;for(Xt=256;Xt<280;++Xt)Ec[Xt]=7;var Xt;for(Xt=280;Xt<288;++Xt)Ec[Xt]=8;var Xt,wv=new Wi(32);for(Xt=0;Xt<32;++Xt)wv[Xt]=5;var Xt;var P3=Ac(Ec,9,1);var L3=Ac(wv,5,1),ym=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Pr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},_m=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},D3=function(n){return(n+7)/8|0},N3=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Wi(n.subarray(e,t))};var U3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Lr=function(n,e,t){var i=new Error(e||U3[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Lr),!t)throw i;return i},k3=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Wi(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Wi(r*3));var c=function(je){var Wt=t.length;if(je>Wt){var jt=new Wi(Math.max(Wt*2,je));jt.set(t),t=jt}},u=e.f||0,f=e.p||0,h=e.b||0,d=e.l,p=e.d,x=e.m,m=e.n,g=r*8;do{if(!d){u=Pr(n,f,1);var b=Pr(n,f+1,3);if(f+=3,b)if(b==1)d=P3,p=L3,x=9,m=5;else if(b==2){var R=Pr(n,f,31)+257,v=Pr(n,f+10,15)+4,E=R+Pr(n,f+5,31)+1;f+=14;for(var z=new Wi(E),N=new Wi(19),B=0;B<v;++B)N[R3[B]]=Pr(n,f+B*3,7);f+=v*3;for(var K=ym(N),L=(1<<K)-1,O=Ac(N,K,1),B=0;B<E;){var W=O[Pr(n,f,L)];f+=W&15;var C=W>>4;if(C<16)z[B++]=C;else{var $=0,q=0;for(C==16?(q=3+Pr(n,f,3),f+=2,$=z[B-1]):C==17?(q=3+Pr(n,f,7),f+=3):C==18&&(q=11+Pr(n,f,127),f+=7);q--;)z[B++]=$}}var ie=z.subarray(0,R),G=z.subarray(R);x=ym(ie),m=ym(G),d=Ac(ie,x,1),p=Ac(G,m,1)}else Lr(1);else{var C=D3(f)+4,T=n[C-4]|n[C-3]<<8,I=C+T;if(I>r){l&&Lr(0);break}o&&c(h+T),t.set(n.subarray(C,I),h),e.b=h+=T,e.p=f=I*8,e.f=u;continue}if(f>g){l&&Lr(0);break}}o&&c(h+131072);for(var oe=(1<<x)-1,ge=(1<<m)-1,Te=f;;Te=f){var $=d[_m(n,f)&oe],at=$>>4;if(f+=$&15,f>g){l&&Lr(0);break}if($||Lr(2),at<256)t[h++]=at;else if(at==256){Te=f,d=null;break}else{var te=at-254;if(at>264){var B=at-257,ve=gv[B];te=Pr(n,f,(1<<ve)-1)+_v[B],f+=ve}var Fe=p[_m(n,f)&ge],Re=Fe>>4;Fe||Lr(3),f+=Fe&15;var G=I3[Re];if(Re>3){var ve=vv[Re];G+=_m(n,f)&(1<<ve)-1,f+=ve}if(f>g){l&&Lr(0);break}o&&c(h+131072);var pe=h+te;if(h<G){var nt=s-G,xn=Math.min(G,pe);for(nt+h<0&&Lr(3);h<xn;++h)t[h]=i[nt+h]}for(;h<pe;++h)t[h]=t[h-G]}}e.l=d,e.p=Te,e.b=h,e.f=u,d&&(u=1,e.m=x,e.d=p,e.n=m)}while(!u);return h!=t.length&&a?N3(t,0,h):t.subarray(0,h)};var F3=new Wi(0);var O3=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Lr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},z3=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function yf(n,e){var t=O3(n);return t+8>n.length&&Lr(6,"invalid gzip data"),k3(n.subarray(t,-8),{i:2},e&&e.out||new Wi(z3(n)),e&&e.dictionary)}var B3=typeof TextDecoder<"u"&&new TextDecoder,V3=0;try{B3.decode(F3,{stream:!0}),V3=1}catch{}async function lr(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let c=await a.blob();return clearTimeout(r),c}let o=[],l=a.body.getReader();for(;;){let{done:c,value:u}=await l.read();if(c)break;s(),o.push(u)}return clearTimeout(r),new Blob(o,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(o=>setTimeout(o,500*t))}}}function _f(n){let e=document.querySelector("#load");e.classList.remove("gone"),e.innerHTML=`<p>${n}</p>`,e.style.pointerEvents="auto",e.onclick=()=>location.reload()}It.enabled=!1;var Is=document.querySelector("canvas"),An=(()=>{try{return new gf({canvas:Is,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw _f("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();An.outputColorSpace=Fa;var Ze=new tc,re=new vi(66,.5,.012,60);re.rotation.order="YXZ";Ze.add(re);var Pn=(n=0,e=0,t=0)=>new H(n,e,t),ke={lamp:{value:Pn()},corr:{value:Pn()},moon:{value:Pn()},tube:{value:Pn()},spill:{value:Pn()},amb:{value:Pn()},lampAt:{value:Pn(1.162,1.07,.292)},torchAt:{value:Pn()},torchTo:{value:Pn(0,0,-1)},torch:{value:0},medicAt:{value:Pn()},medicTo:{value:Pn(0,0,-1)},medic:{value:0},time:{value:0},eye:{value:Pn()},feet:{value:new H(-3,-3,0)},gap:{value:0},sil:{value:new H(9,0,.1)},glow:{value:Pn(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},own:{value:0},dawn:{value:0},away:{value:Pn(1,1,0)},res:{value:new H(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},wf=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform vec3 medicAt,medicTo;uniform float medic;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare,own;
`,Sf=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.22,.86,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.052-.03*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,Mf=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,H3=`precision highp float;in vec3 position,normal;in vec2 uv,ao;in vec4 skinIndex,skinWeight,eyes;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform mat4 bones[37];uniform vec3 look;
#ifdef HEAD_
in vec3 blink,open,brows,smile;uniform float grin;
#endif
out vec3 P,N,O,R;out vec2 T,AO;out vec4 S,EY;
void main(){vec3 p=position,n=normal;
#ifdef HEAD_
p+=(blink*look.x+open*look.y+brows*look.z+smile*grin)*.02;
#endif
ivec4 i=ivec4(skinIndex+.5);vec4 w=skinWeight/max(.001,dot(skinWeight,vec4(1.)));mat4 b=bones[i.x]*w.x+bones[i.y]*w.y+bones[i.z]*w.z+bones[i.w]*w.w;
vec4 q=modelMatrix*(b*vec4(p,1.));P=q.xyz;O=R=p;N=mat3(modelMatrix)*(mat3(b)*n);T=uv;S=vec4(.8,.1,0.,1.);AO=ao;EY=eyes;gl_Position=projectionMatrix*viewMatrix*q;}`,Mv=wf+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Sf+`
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
  spot*=.30;irr*=.72;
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
  o=vec4(grade(col*gain),1.);}`,G3=wf+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Sf+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,W3=wf+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+Sf+`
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
  o=vec4(grade(c),1.);}`,Rc=n=>{let e={};for(let t in ke)e[t]=ke[t];return Object.assign(e,n)};function gn({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:o,out:l=n==="C",hut:c=n==="D"||n==="Q",gain:u=1,probe:f=[.1,.1,.3]}){let h={};i&&(h.FLOOR=1),r&&(h.FIG=1),s&&(h.VCOL=1),a&&(h.PIC=1),o&&(h.MORPH=1),l&&(h.OUT=1),c&&(h.HUT=1),n==="Q"&&(h.HFIG=1);let d=n?bf[n]:{};return new jr({glslVersion:Rs,vertexShader:Mf,fragmentShader:Mv,defines:h,side:hi,uniforms:Rc({tCol:{value:e||d.col||null},tL1:{value:d.l1||null},tL2:{value:d.l2||null},live:{value:t},gain:{value:u},pic:{value:0},blend:{value:0},probe:{value:Pn(...f)}})})}function Tv({tex:n,nor:e,head:t,hut:i,bones:r,tone:s,look:a,grin:o=0}){let l={FOLK:1};return t&&(l.HEAD_=1),i&&(l.HUT=l.HFIG=1),new jr({glslVersion:Rs,vertexShader:H3,fragmentShader:Mv,defines:l,side:hi,uniforms:Rc({tCol:{value:n},tNor:{value:e},tL1:{value:null},tL2:{value:null},live:{value:1},gain:{value:1},pic:{value:0},probe:{value:Pn(.1,.1,.42)},bones:{value:r},tone:{value:s},look:{value:a},aim:{value:new At},grin:{value:o},soaked:{value:0},bump:{value:1},lidded:{value:1},shorn:{value:s.x>.55?Pn(.105,.074,.055):Pn(.026,.02,.016)},tan_:{value:s.x>.55?Pn(1,1,1):Pn(.74,.7,.68)}})})}var Av=n=>wm(n),q3=()=>new jr({glslVersion:Rs,vertexShader:Mf,fragmentShader:G3,side:hi,uniforms:Rc({})}),Cc=n=>new jr({glslVersion:Rs,vertexShader:Mf,fragmentShader:W3,side:hi,uniforms:Rc({side:{value:n}})}),En=(n,e={},t={})=>new jr({glslVersion:Rs,vertexShader:Mf,fragmentShader:wf+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Sf+n,side:hi,uniforms:Rc(e),...t}),bf={};function qa(n,e){return lr(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new jn(t);return i.flipY=!1,i.colorSpace=or,i.anisotropy=4,i.needsUpdate=!0,i})}function Ev(n){let e=new Qs(n);return e.colorSpace=or,e.anisotropy=8,e.minFilter=ns,e}function X3(){let e=new Uint8Array(1048576),t=(()=>{let u=7;return()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296})(),i=u=>{let f=Float32Array.from({length:u*u},t);return(h,d,p=u)=>{h*=u,d*=p;let x=Math.floor(h),m=Math.floor(d),g=h-x,b=d-m;g=g*g*(3-2*g),b=b*b*(3-2*b);let C=(T,I)=>f[(T%u+u)%u+(I%p+p)%p*u];return(C(x,m)*(1-g)+C(x+1,m)*g)*(1-b)+(C(x,m+1)*(1-g)+C(x+1,m+1)*g)*b}},r=i(8),s=i(31),a=i(97),o=i(211),l=i(256);for(let u=0,f=0;u<512;u++)for(let h=0;h<512;h++,f+=4){let d=h/512,p=u/512,x=s(d,p)*.16+a(d,p)*.4+o(d,p)*.44;e[f]=255*Math.min(1,Math.max(0,.5+(x-.5)*1.5+(r(d,p)-.5)*.1));let m=Math.sin(h*Math.PI/2+(u>>1)%2*1.57)*.22+Math.sin(u*Math.PI/2)*.22;e[f+1]=255*Math.min(1,Math.max(0,.5+m+(a(d,p)-.5)*.5+(s(d,p)-.5)*.3)),e[f+2]=255*Math.min(1,Math.max(0,.5+(o(d,p)-.5)*.5+(l(d,p,16)-.5)*.4+(a(d,p)>.84?.3:0))),e[f+3]=255*Math.min(1,Math.max(0,.5+(l(d,p,8)-.5)*.9+(o(d,p,13)-.5)*.5))}let c=new nl(e,512,512,Gi);return c.wrapS=c.wrapT=Ko,c.minFilter=ns,c.magFilter=Qn,c.generateMipmaps=!0,c.needsUpdate=!0,c}var ee={},Ps={};function ei(n,e,t,i,r){let s=new Ci;return s.setAttribute("position",new zt(n,3)),s.setAttribute("normal",e instanceof Int8Array?new zt(e,4,!0):new zt(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new zt(t,2,!0):new zt(t,2)),i&&s.setAttribute("prop",new zt(i,4,!0)),s.setIndex(new zt(r,1)),s}var wm=n=>n[0]===31&&n[1]===139?yf(n):n;function Rv(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let o=new Uint16Array(t,s+a.pos,a.nv*4),l=new Float32Array(a.nv*3);for(let f=0;f<a.nv;f++)for(let h=0;h<3;h++)l[f*3+h]=a.min[h]+o[f*4+h]/65535*a.ext[h];let c=ei(l,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni)),u=new Oe(c,e(a));u.name=a.name,u.position.set(...a.pivot),u.matrixAutoUpdate=!0,Ze.add(u),ee[a.name]=u}return r}async function Cv(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([lr(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp"].map(r=>qa(n+r,e))]);return bf.D={col:i[0],l1:i[1],l2:i[2]},bf.Q={col:i[3]},Rv(wm(new Uint8Array(t)),r=>gn({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}var Sv={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function Iv(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";ke.tDet.value=X3();let s=lr(r+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),wm(new Uint8Array(l)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([l,c,u])=>{let f=await qa(r+u,i);(bf[l]||={})[c]=f}));let o=Rv(await s,l=>l.name in Sv?En(`void main(){o=vec4(grade(${Sv[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?En("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):q3():gn({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)Ps[l]=o.pics[l]}function kt(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),l=new Uint8Array(r*4).fill(255),c=[];for(let u=0,f=0;u<=i;u++)for(let h=0;h<=t;h++,f++)s.set([(h/t-.5)*n,(.5-u/i)*e,0],f*3),a.set([0,0,1],f*3),o.set([h/t,1-u/i],f*2),u<i&&h<t&&c.push(f,f+t+1,f+1,f+1,f+t+1,f+t+2);return ei(s,a,o,l,new Uint16Array(c))}function Pv(n,e){let t=e.rot,i=new Mt().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var xt={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function ul(){let n=innerWidth,e=innerHeight;An.setPixelRatio(xt.scale),An.setSize(n,e,!1),re.aspect=n/e,re.userData.wide=n>e,ke.res.value.set(An.domElement.width,An.domElement.height,1),re.updateProjectionMatrix()}function Lv(n){if(n>.2||xt.lock)return;xt.ms+=(n*1e3-xt.ms)*.06,xt.fps=1e3/xt.ms;let e=xt.half?36:21.5,t=Math.abs(xt.ms-33.3)<1.6;if(xt.ms>e){if(xt.good=0,++xt.bad<46)return;if(xt.bad=0,t&&xt.step?.at30){xt.scale=xt.step.scale,xt.half=!0,xt.step=null,ul();return}xt.scale>.95?(xt.step={scale:xt.scale,at30:t},xt.scale=Math.max(.9,xt.scale*.84),ul()):xt.half||(xt.half=!0,xt.ms=33)}else xt.bad=0,!xt.half&&xt.ms<17.4&&xt.scale<xt.max&&++xt.good>600&&(xt.good=0,xt.scale=Math.min(xt.max,xt.scale*1.1),ul())}function Dv(){Object.assign(xt,{half:!1,bad:0,good:0,ms:16,step:null})}var fl=["present","wrong","nobody","both","seven"],Uv=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",Sm=3,kv=()=>{try{return JSON.parse(localStorage.getItem(Uv))||{}}catch{return{}}},Tf=()=>({nights:0,found:[],resume:null,met:!1}),Ic=new URLSearchParams(location.search),Mm=Ic.has("range")||Ic.has("bunk")||Ic.has("roll"),Xa=Mm,Tm=kv();Xa&&Object.assign(Tm,Tf(),{rhythm:null});var Y3=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},Ce=Object.assign({captions:2,bright:1,sound:1,sway:Y3()?0:1,assist:0},Tf(),Tm,Tm.edition===Sm?null:Tf(),{edition:Sm});Ic.has("bunk")?Ce.resume={at:"phone",tin:!0}:Ic.has("roll")&&(Ce.atRoll=!0);var Nv=JSON.stringify(Ce);function Fv(n){if(n)Xa=!0,Object.assign(Ce,Tf(),{atRoll:n==="roll",rhythm:null,resume:n==="bunk"?{at:"phone",tin:!0}:n==="road"?{at:"range",tin:!0}:null});else{Xa=Mm;let e=Mm?JSON.parse(Nv):kv();for(let t of Object.keys(Ce))delete Ce[t];Object.assign(Ce,JSON.parse(Nv),e.edition===Sm?e:{})}}var Ii=()=>{try{Xa||localStorage.setItem(Uv,JSON.stringify(Ce))}catch{}};var _={};function Af(){for(let n in _)delete _[n];Object.assign(_,{phase:"title",busy:!1,ringing:!1,lifted:null,found:new Set,breaths:[],rub:0})}Af();var{sin:as,cos:A4,PI:Dr,abs:Am,min:Em,max:dl,exp:Ls,hypot:Rm,atan2:Ov,asin:zv,sqrt:E4}=Math,Et=(n,e=0,t=1)=>dl(e,Em(t,n)),gt=n=>(n=Et(n),n*n*(3-2*n)),cr=(n,e,t)=>n+(e-n)*t,dt={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},reading:{p:[1.4,1.1,.5],at:[1.4,.78,.48],look:[.05,.05,.05],up:"book",v:.5},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},cradle:{p:[1.55,1.185,.91],at:[1.709,.958,.225],look:[.14,.24,.18],up:"desk"},behind:{p:[1.4,1.285,1.1],at:[1.95,.76,2.55],look:[.54,.42,.4]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},choice:{p:[.32,1.56,3.5],at:[.75,1.04,.2],look:[9,1,1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.16,.17,.15],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},signal:{p:[4.93,.68,-2.26],at:[4.4,.07,-2.21],look:[.32,.38,.3],hut:1},bank:{p:[6.35,1.55,-2.3],at:[1.2,.72,-2.85],look:[.4,.4,.3],hut:1},search:{p:[5.55,1.24,-2.06],at:[1.2,-.2,-2.72],look:[.12,.1,.1],hut:1},leaving:{p:[6.45,1.5,-1.95],at:[4.25,.16,-2.24],look:[.3,.3,.3],hut:1},leavingOn:{p:[7.35,1.52,-1.8],at:[4.25,.2,-2.24],look:[.3,.3,.3],hut:1},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[.5,.5,.5],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},upper:{p:[.42,1.71,.94],at:[2.08,1.5,2.55],look:[.6,.5,.5]},bedside:{p:[1.02,1.27,2.58],at:[1.36,.91,2.59],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},parade:{p:[.3,1.55,1.02],at:[1.25,1.05,3.3],look:[9,.9,.9],stand:1},him:{p:[1.02,1.36,1.02],at:[1.47,1.1,1.82],look:[9,1,1],stand:1},asleep:{p:[1.42,1.3,1.42],at:[2.42,.8,2.5],look:[9,1,1],stand:1},top:{p:[1.95,2.12,2.5],at:[1.24,.95,.25],look:[9,1,1.2]},third:{p:[-1.72,1.36,1.36],at:[-2.98,1,1.36],look:[9,1,1.1],stand:1},boots:{p:[1.02,.98,1.18],at:[1.26,.08,1.84],look:[.7,.9,.4],up:"asleep",stand:1},tin:{p:[-.93,1.87,.8],at:[-.94,1.63,.41],look:[9,.7,.7],up:"lockRavi",stand:1},flee:{p:[8.4,1.5,-5.4],at:[16,1.1,-8.6],look:[.4,.4,.5],hut:1},track:{p:[8.6,1.55,-7.5],at:[13,1.45,-8.4],look:[9,.8,.9],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},Cm=n=>Ov(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),Im=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return zv(e[1]/Rm(...e))},S={at:"cover",p:new H(...dt.cover.p),yaw:Cm(dt.cover),pitch:Im(dt.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new H,lock:0,stepped:0,looked:-9,trip:0},Bv=(n,e)=>{let t=(n-e)%(2*Dr);return e+(t>Dr?t-2*Dr:t<-Dr?t+2*Dr:t)};function yt(n,e){if(S.at===n&&S.t>=1)return S.ox*=.999,Promise.resolve(!0);S.glance=null;let t=dt[n],i=S.p.clone(),r=new H(...t.p),s=Rm(i.x-r.x,i.z-r.z),a=S.yaw+S.ox,o=Bv(Cm(t),a);if(S.from={a:i,b:r,yaw:a,pitch:S.pitch+S.oy,y1:o,p1:Im(t),mid:null,d:s,fov:S.fov,f1:t.fov||0},t.hut)t.mid&&(S.from.mid=new H(...t.mid));else if(i.z<-.3!=r.z<-.3)S.from.mid=new H(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let l=i.clone().lerp(r,.5);l.x=cr(l.x,.1,dl(i.z,r.z)>1.9?.9:.25),l.y=dl(i.y,r.y,1.5),S.from.mid=l}return S.trip++,S.dur=e||Et(.55+s*.62,.6,t.out?3.6:3),Ce.sway||(S.dur=dl(S.dur,1.1)),S.t=0,S.at=n,S.ox=S.oy=S.vx=S.vy=0,S.stepped=0,S.onArrive?.(!1),new Promise(l=>S.onArrive=l)}function Pm(n,e){let t=1.62/Math.max(480,innerHeight);S.ox+=n*t,S.oy+=e*t*.8,S.vx=Et(n*t,-.039,.039),S.looked=S.phase,S.glance?.on&&(S.glance=null)}function wt(n,e,t,i=1,r=!1){let[s,a,o]=dt[S.at].look,l=s<5,c=Bv(Ov(-(n-S.p.x),-(t-S.p.z)),S.yaw+S.ox)-S.yaw,u=zv(Et((e-S.p.y)/Rm(n-S.p.x,e-S.p.y,t-S.p.z),-1,1))-S.pitch;l&&(c=Et(c,-s*.8,s*.8),u=Et(u,-o*.8,a*.8)),S.glance={yaw:c,pitch:u,k:Ce.sway?i:Em(i,.7),t:l?1.2:3,on:!1,patience:2.6,quiet:r?0:i>=1.4?.4:1.6}}var Lm=()=>Ef()*(re.aspect>1?.8:1),Ef=()=>re.aspect>1?60:Et(66+(.46-re.aspect)*60,60,74);function Dm(n){let e=dt[S.at];if(S.phase+=n,S.t<1){let T=S.from;S.t=Em(1,S.t+n/S.dur);let I=gt(S.t);if(T.mid){let v=1-I;S.p.set(0,0,0).addScaledVector(T.a,v*v).addScaledVector(T.mid,2*v*I).addScaledVector(T.b,I*I)}else S.p.lerpVectors(T.a,T.b,I);let R=gt(S.t*(T.mid?1.05:1.25));if(S.yaw=cr(T.yaw,T.y1,R),S.pitch=cr(T.pitch,T.p1,gt(S.t*1.1-.1))-(T.d>1?.1*as(Dr*S.t):0),S.fov=I===1?T.f1:T.fov||T.f1?cr(T.fov||Ef(),T.f1||Ef(),I):0,T.d>.8){let v=dl(1,Math.round(T.d/.68)),E=S.t*v;S.bob=as(Dr*(E%1))*.026*as(Dr*Et(S.t*1.15)),Math.floor(E)>S.stepped&&(S.stepped=Math.floor(E),S.onStep?.())}if(S.t===1){let v=S.onArrive;S.onArrive=null,S.bob=0,v?.(!0)}}if(S.glance&&!S.glance.on&&(!S.grab&&S.phase-S.looked>=S.glance.quiet?S.glance.on=!0:(S.glance.patience-=n)<0&&(S.glance=null)),S.glance?.on&&(S.glance.t-=n)<0&&(S.glance=null),S.glance?.on&&!S.grab){let T=S.glance,I=1-Ls(-n*2.6*T.k);S.ox+=(T.yaw-S.ox)*I,S.oy+=(T.pitch-S.oy)*I,Am(T.yaw-S.ox)<.03&&(S.glance=null)}S.vx*=Ls(-n*12);let[t,i,r]=e.look,s=1-Ls(-n*9),a=S.t<1?S.from.p1:S.pitch,o=t<5?-r:-r-a,l=t<5?i:i-a;if(t<5&&Am(S.ox)>t&&(S.ox=cr(S.ox,Math.sign(S.ox)*t,s)),S.oy>l&&(S.oy=cr(S.oy,l,s)),S.oy<o&&(S.oy=cr(S.oy,o,s)),t<5){let T=Ls(-n*(S.grab?0:.9));S.ox*=T,S.oy*=T}let c=Ce.sway?1:0,u=S.at==="upper"?0:S.breath*c,f=S.phase,h=as(f*1.45)*u,d=(as(f*.61+1)*.6+as(f*.37)*.4)*c;S.shake*=Ls(-n*4.2),S.jolt*=Ls(-n*7),S.roll+=(S.rollTo-S.roll)*(1-Ls(-n*3));let p=S.shake*c,x=S.yaw+S.ox+.0065*d+p*.02*as(f*47),m=S.pitch+S.oy+.0042*h+p*.024*as(f*53)-S.jolt*.03*c;re.position.copy(S.p).add(S.extra),re.position.y+=.0042*h-S.bob*c+p*.006*as(f*61),re.position.x+=.004*d+as(Dr*S.stepped)*S.bob*c,re.rotation.set(m,x,S.roll*c+.004*d-S.vx*.22*c,"YXZ");let g=(S.fov||Ef())*(re.aspect>1?.8:1),b=S.at==="draw"&&!S.drawn?gt((S.t-.23)/.69):0;S.drawZoom=cr(S.drawZoom||0,b,1-Ls(-n*8)),g=cr(g,Et(360/Dr*Math.atan(innerHeight*335e-6),15,46),S.drawZoom),S.scanZoom=(S.scanZoom||0)+((S.at==="field"||S.at==="choice"?1:0)-(S.scanZoom||0))*(1-Ls(-n*5));let C=360/Dr*Math.atan(.405/re.aspect);g+=dl(0,C-g)*S.scanZoom,Am(re.fov-g)>.01&&(re.fov=g,re.updateProjectionMatrix()),re.updateMatrixWorld(),ke.eye.value.copy(re.position)}function dn(n){let e=dt[n];S.trip++,S.looked=-9,S.at=n,S.t=1,S.p.set(...e.p),S.yaw=Cm(e),S.pitch=Im(e),S.ox=S.oy=S.vx=S.vy=S.bob=0,S.drawn=!1,S.drawZoom=S.scanZoom=0,S.grab=!1,S.fov=e.fov||0,S.roll=S.rollTo=0,S.glance=null,S.onArrive=null,S.extra.set(0,0,0)}var Lt={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new H(0,.4,1),q:new Bt,tips:{},tap:0},hr,Ds,aa;async function qv(){let n=new Uint8Array(await(await lr("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=yf(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);aa=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=aa.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(aa.poses.length*i*6/4)*4+i*4,aa.tri*3),hr={},Ds={},aa.poses.forEach((l,c)=>{let u=new Int16Array(e,s+c*i*6,i*3),f=new Float32Array(i*3),h=new Float32Array(i*3);for(let d=0;d<i*3;d++)f[d]=u[d]/32767*aa.scale;for(let d=0;d<r.length;d+=3){let p=r[d]*3,x=r[d+1]*3,m=r[d+2]*3,g=f[x]-f[p],b=f[x+1]-f[p+1],C=f[x+2]-f[p+2],T=f[m]-f[p],I=f[m+1]-f[p+1],R=f[m+2]-f[p+2],v=b*R-C*I,E=C*T-g*R,z=g*I-b*T;for(let N of[p,x,m])h[N]+=v,h[N+1]+=E,h[N+2]+=z}for(let d=0;d<i*3;d+=3){let p=Math.hypot(h[d],h[d+1],h[d+2])||1;h[d]/=p,h[d+1]/=p,h[d+2]/=p}hr[l]=f,Ds[l]=h});let a=new Uint8Array(e,s+Math.ceil(aa.poses.length*i*6/4)*4,i*4);[a,r]=Z3(a,r),i=a.length/4;let o=ei(hr.relax.slice(),Ds.relax.slice(),new Float32Array(i*2),a,r);Lt.mesh=new Oe(o,gn({vcol:!0,live:1,probe:[.12,.08,.3]})),Lt.mesh.frustumCulled=!1,Lt.mesh.visible=!1,Lt.tips=aa.tips,Ze.add(Lt.mesh)}function Z3(n,e){let t=n.length/4,i=hr.relax,r=new Map,s=new Int32Array(t),a=new Map,o=[];for(let g=0;g<t;g++){let b=[0,1,2].map(C=>Math.round(i[g*3+C]*2e4)).join();r.has(b)||r.set(b,g),s[g]=r.get(b)}for(let g=0;g<e.length;g+=3)for(let b=0;b<3;b++){let C=e[g+b],T=e[g+(b+1)%3],I=s[C]<s[T]?s[C]+"_"+s[T]:s[T]+"_"+s[C];a.has(I)?a.set(I,null):a.set(I,[C,T])}let l=[...a.values()].filter(Boolean),c=Math.max(...l.map(([g])=>i[g*3+2]));l=l.filter(([g,b])=>i[g*3+2]>c-.065&&i[b*3+2]>c-.065);let u=[...new Set(l.flat())],f=new Map(u.map((g,b)=>[g,b])),h=Lt.ring=u.length,d=[[.1,1.12],[.62,1.7]],p=t+h*d.length,x=[...e];l.forEach(([g,b])=>{let C=[g,b],T=I=>I;d.forEach((I,R)=>{let v=N=>t+R*h+f.get(N),E=R?t+(R-1)*h+f.get(g):g,z=R?t+(R-1)*h+f.get(b):b;x.push(z,E,v(g),z,v(g),v(b))})});for(let g in hr){let b=new Float32Array(p*3),C=new Float32Array(p*3),T=[0,0,0];b.set(hr[g]),C.set(Ds[g]);for(let I of u)for(let R=0;R<3;R++)T[R]+=hr[g][I*3+R]/h;d.forEach(([I,R],v)=>u.forEach((E,z)=>{let N=(t+v*h+z)*3;for(let B=0;B<3;B++)b[N+B]=T[B]+(hr[g][E*3+B]-T[B])*(B<2?R:0)+(B===2?I:0),C[N+B]=Ds[g][E*3+B]})),hr[g]=b,Ds[g]=C}let m=new Uint8Array(p*4);return m.set(n),d.forEach((g,b)=>u.forEach((C,T)=>m.set(n.subarray(C*4,C*4+4),(t+b*h+T)*4))),[m,new Uint16Array(x)]}var Vv=new H,Pc=new H,oa=new H,Hv=new Mt,Ya=new H,Gv=new H,Rf=new Bt,Wv=new H;function pn(n,e,t="i"){Lt.mesh&&(Lt.pose!==e&&(J3(),Lt.pose=e,Lt.blend=0),Lt.target=n,Lt.tip=t,!Lt.on&&Lt.k<.02&&(Lt.k=0,Lt.fresh=!0),Lt.on=!0)}Lt.gripPose=()=>({p:hr.grip,n:Ds.grip});Lt.poses=()=>({P:hr,N:Ds});var Vn=()=>{Lt.on=!1},Cf,Nm;function J3(){let n=Lt.mesh.geometry;Cf=n.attributes.position.array.slice(),Nm=n.attributes.normal.array.slice()}function Xv(n){let e=Lt;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&Cf){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,o=a.attributes.position.array,l=a.attributes.normal.array,c=hr[e.pose],u=Ds[e.pose],f=e.blend*e.blend*(3-2*e.blend);for(let h=0;h<o.length;h++)o[h]=Cf[h]+(c[h]-Cf[h])*f,l[h]=Nm[h]+(u[h]-Nm[h])*f;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();Ya.copy(t.at),Wv.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(re.matrixWorld),t.arm?oa.copy(t.arm):oa.copy(Wv).sub(Ya),oa.normalize(),Pc.copy(t.up||re.up),Pc.addScaledVector(oa,-Pc.dot(oa)).normalize(),Vv.crossVectors(Pc,oa),Hv.makeBasis(Vv,Pc,oa),Rf.setFromRotationMatrix(Hv);let i=e.tips[e.pose][e.tip];Gv.set(i[0],i[1],i[2]).applyQuaternion(Rf),Ya.sub(Gv);let r=1-e.k;Ya.addScaledVector(oa,r*.34+e.tap*.035),Ya.y-=r*.16,e.fresh&&(e.pos.copy(Ya),e.q.copy(Rf),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(Ya,s),e.q.slerp(Rf,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var $3={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},Zv=[],Jv=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{Zv[e]=await createImageBitmap(await lr(`assets/${n}.jpg`))})),$v=()=>Promise.all(Object.entries($3).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),Yv=11,_t=()=>(Yv=Math.imul(Yv,1664525)+1013904223>>>0)/4294967296,Fm="#1b2450",K3="#3a3836",Um="#8c2420";function Ur(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=_t()*n,c=_t()*e,u=(.05+_t()*.3)*n,f=s.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,`rgba(${_t()<.5?"96,70,36":"225,215,185"},${.05*i})`),f.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=f,s.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)s.fillStyle=`rgba(80,55,30,${_t()*.22})`,s.beginPath(),s.arc(_t()*n,_t()*e,_t()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function pt(n,e,t,i,r,s="lee",a=Fm,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(s==="form"?0:(_t()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let l=0;for(let c of e.split(" "))n.globalAlpha=.82+_t()*.18,n.fillText(c,l,(_t()-.5)*r*.07),l+=n.measureText(c+" ").width}n.restore()}var la=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function Kv(n,e,t,i,r=Fm,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(_t()+.3)+(a/9%s-s/2)*2);n.stroke()}function pl(n,e,t,i=1,r=Fm,s=1,a=0){n.save(),n.translate(e,t),n.rotate(a),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let o=Math.min(1,i*2.6),l=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*o,-2+20*o),l&&n.lineTo(-5+33*l,18-46*l),n.stroke(),n.restore()}function Qv(n,e,t,i=1){n.save(),n.translate(e,t),n.rotate(-.35),n.globalAlpha=i;let r=n.createRadialGradient(0,0,8,0,0,50);r.addColorStop(0,"rgba(74,58,40,.50)"),r.addColorStop(.72,"rgba(74,58,40,.38)"),r.addColorStop(1,"rgba(74,58,40,0)"),n.fillStyle=r,n.beginPath(),n.ellipse(0,0,37,50,0,0,7),n.fill(),n.strokeStyle="rgba(226,214,184,.34)",n.lineWidth=2.4;for(let s=1;s<6;s++)n.beginPath(),n.ellipse(0,7,s*6.2,s*8.6,0,Math.PI*.92,Math.PI*2.08),n.stroke();n.fillStyle="rgba(27,36,80,.20)",n.beginPath(),n.ellipse(-6,26,15,26,.3,0,7),n.fill(),n.restore()}var Pi=768,Lc=1040,Om=[Pi,Lc],Q3=["KUMAR S/O R.","GOH B. H.","HAFIZ B. RAHMAN","LEE W. M.","LIM T. K.","RAVI S/O CHANDRAN","TAN J. W.","WEE C. H."],Ns=n=>330+n*62;function jv(n,e,t=!0){let[i,r]=Ur(Pi,Lc);if(t)for(let s of[Pi*.3,Pi*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return pt(r,n,56,122,40,"form","#22262c"),pt(r,e,56,164,25,"form","#3b3f45"),la(r,50,182,Pi-50,182,4),[i,r]}function ex(n=[],e=!1){let[t,i]=jv("ROLL CALL","BUNK 44    A COY    INF TRG DEPOT, P. TEKONG");return pt(i,"DATE",56,232,24,"form","#3b3f45"),pt(i,e?"31 Aug 96":"30 Aug 96",134,232,36),pt(i,e?"MORNING":"NIGHT",454,232,24,"form","#3b3f45"),e||pt(i,"Sun 1 Sep: home!",316,280,32,"lee",K3),pt(i,e?"0600 h":"2230 h",582,232,36),pt(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),pt(i,"PRESENT",596,282,23,"form","#3b3f45"),Q3.forEach((r,s)=>{la(i,50,Ns(s)+18,Pi-50,Ns(s)+18,1.5,"rgba(40,50,60,.35)"),pt(i,s+1+"",66,Ns(s),29,"form","#22262c"),pt(i,"REC "+r,126,Ns(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,Ns(s)-32,40,40)}),la(i,50,840,Pi-50,840,4),pt(i,"TOTAL",56,898,28,"form","#22262c"),pt(i,"PRESENT",300,898,28,"form","#22262c"),pt(i,"ABSENT",540,898,28,"form","#22262c"),pt(i,"8",176,902,50),pt(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),la(i,250,984,Pi-60,984,1.5),pt(i,"Lee W. M.",270,974,42),n.forEach((r,s)=>r&&pl(i,650,Ns(s)-12)),t}function Dc(n="NIGHT LOG",e="29 AUG 96    BUNK 44"){let[t,i]=jv(n,e);for(let r=0;r<12;r++)la(i,50,250+r*62,Pi-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function tx(){let[n,e]=Ur(Pi,Lc,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(_t()*Pi,_t()*Lc,1+_t()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),pt(e,"ROLL CALL BOOK",196,630,44,"form","#22262c"),pt(e,"A COY",160,700,27,"form","#3b3f45"),pt(e,"P. TEKONG",430,700,27,"form","#3b3f45"),pt(e,"From  Jul 96",160,768,40),pt(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",Pi/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",Pi/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${_t()*.7})`,e.beginPath(),e.ellipse(_t()*Pi,_t()*Lc*.5,_t()*9,_t()*3,_t()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var Nr=(n,e,t,i,r=1)=>{let[s,a]=Ur(n,e,t,r);return i(a,n,e),s},yi={p_orders:n=>Nr(512,708,"#d2ccb8",(e,t)=>{pt(e,"STANDING ORDERS",60,70,43,"form","#20242a"),pt(e,"BUNK 44",176,112,34,"form","#20242a"),la(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Two recruits watch the","   phone every night.","3. Third door stays","   locked.","4. NEVER LEAVE","   YOUR BUDDY."])pt(e,r,36,i,31,"form","#262a30"),i+=60;la(e,86,i-46,400,i-46,4,Um)}),p_card:()=>Nr(512,711,"#d8d2bd",(n,e)=>{n.textAlign="center",n.font="58px bform",n.fillStyle=Um,n.fillText("RANGE HUT",e/2,120),n.textAlign="left",la(n,30,160,e-30,160,4),["ONE WIRE.","RINGS HERE ONLY.","","IF IT RINGS,","SOMEBODY IS HURT."].forEach((t,i)=>pt(n,t,40,250+i*66,42,"form","#22262c")),pt(n,"Tonight: Lee + Ravi",38,640,46,"lee","#1b2450",-.02)}),p_calendar:n=>Nr(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n?"DECEMBER 1998":"AUGUST 1996",t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n?"11":"30",t/2,350),e.font="44px bform",e.fillText("FRIDAY",t/2,430),e.fillStyle=Um,e.font="38px serif",n||e.fillText("\u4E03\u6708\u5341\u4E03",t/2,510),e.textAlign="left"}),p_nameRavi:()=>Pf("REC RAVI"),p_nameLee:()=>Pf("REC LEE W M"),p_bunk1:()=>Pf("LEE"),p_bunk2:()=>Pf("RAVI"),p_torch:()=>Nr(384,82,"#b9ae8c",n=>pt(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>Nr(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>If(44),p_out42:()=>If(42),p_out43:()=>If(43),p_out44:()=>If(44),p_str42:()=>km(42,"7","1"),p_str43:()=>km(43,"8","-"),p_str44:()=>km(44,"8","-"),p_note:()=>Nr(512,512,"#d9cf6f",(n,e)=>{["Lee","If I\u2019m late on Sat,","pick up the cake.","Receipt in my wallet.","Don\u2019t let Amma pay","you back!"].forEach((t,i)=>pt(n,t,40,78+i*74,i?53:62,"ravi","#1c2a5c")),pt(n,"Ravi",350,494,46,"ravi","#1c2a5c")},.5),p_birthday:n=>Nr(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),pt(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),pt(e,"Amma",128,396,64,"ravi","#5b1f2c"),pt(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?pt(e,"Lee",236,488,46,"lee","#1b2450"):pt(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>Nr(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},If=n=>Nr(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),km=(n,e,t)=>Nr(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["TOTAL","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(s,34,l),i.fillRect(34,l+26,r-68,2),pt(i,a,262,l+8,78,"lee","#e9e6da")}),t==="1"&&pt(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(_t()*r,100+_t()*340),i.rotate(-.4+_t()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),Pf=n=>Nr(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function nx(){let[n,e]=Ur(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}var Za=n=>(62+n*29.5)*Math.PI/180;function ix(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=Za(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=Za(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var os=n=>Ev(n);function zm(n){let[e,t]=Ur(430,1015,n?"#33463a":"#3a4d40",1.7);t.strokeStyle="rgba(10,14,10,.55)",t.lineWidth=5;for(let[s,a]of[[70,380],[520,420]])t.strokeRect(58,s,314,a),t.strokeStyle="rgba(200,210,190,.10)",t.strokeRect(64,s+6,302,a-12),t.strokeStyle="rgba(10,14,10,.55)";for(let s=0;s<240;s++)t.fillStyle=_t()<.5?`rgba(12,16,12,${_t()*.35})`:`rgba(170,150,110,${_t()*.22})`,t.fillRect(_t()*430,_t()*1015,1+_t()*3,2+_t()*26);let i=t.createLinearGradient(0,860,0,1015);i.addColorStop(0,"rgba(70,36,16,0)"),i.addColorStop(1,"rgba(70,36,16,.6)"),t.fillStyle=i,t.fillRect(0,860,430,155),t.fillStyle="rgba(8,10,8,.5)",t.fillRect(356,490,38,84),t.fillStyle="#2b2820",t.fillRect(353,486,38,84);let r=t.createRadialGradient(367,512,1,372,519,17);if(r.addColorStop(0,"#8d8366"),r.addColorStop(.5,"#544c38"),r.addColorStop(1,"#17140e"),t.fillStyle=r,t.beginPath(),t.arc(372,519,15,0,7),t.fill(),t.fillStyle="#0a0907",t.fillRect(369,546,6,13),n){t.lineCap="round";for(let l=0;l<11;l++){let c=296+l*11.5,u=598+26*Math.sin(l/10*Math.PI),f=l%2?.75:-.1;for(let[h,d,p]of[[7,"rgba(6,7,5,.65)",3],[5,"#29261f",0],[1.6,"#6d6654",-1]])t.strokeStyle=d,t.lineWidth=h,t.beginPath(),t.ellipse(c+p,u+p,9,l%2?3:5.5,f,0,7),t.stroke()}t.fillStyle="rgba(6,7,5,.6)",t.fillRect(343,640,50,46),t.strokeStyle="#1d1a14",t.lineWidth=9,t.beginPath(),t.arc(362,634,16,Math.PI,0),t.stroke(),t.strokeStyle="#6f6852",t.lineWidth=3,t.beginPath(),t.arc(361,633,16,Math.PI,0),t.stroke();let s=t.createLinearGradient(338,0,388,0);s.addColorStop(0,"#5c4d28"),s.addColorStop(.3,"#7a6737"),s.addColorStop(1,"#2f2714"),t.fillStyle=s,t.fillRect(337,634,50,44),t.fillStyle="#0b0a07",t.beginPath(),t.arc(362,653,4.5,0,7),t.fill(),t.fillRect(360,654,4,12);let a=[[[0,60],[0,0],[26,8],[22,28],[0,32],[30,62]],[[0,62],[16,0],[32,60],[26,38],[6,40]],[[0,0],[2,62],[0,30],[28,28],[28,0],[30,62]],[[4,0],[6,62]],[[0,62],[4,0],[18,34],[34,0],[36,62]]],o=92;for(let[l,c]of a.entries()){for(let[u,f]of[[7,"rgba(8,10,8,.7)"],[3,"#9a957c"]])t.strokeStyle=f,t.lineWidth=u,t.lineJoin="bevel",t.beginPath(),c.forEach(([h,d],p)=>t[p?"lineTo":"moveTo"](o+h+(u>5?2:0),610+d+l*3)),t.stroke();o+=[46,48,46,24,40][l]}}return e}function Bm(){let[n,e]=Ur(256,512,"#3b2418",1.2);return e.fillStyle="rgba(0,0,0,.45)",e.fillRect(20,20,216,492),n}function rx(){let[n,e]=Ur(1024,360,"#1f3a26",.8);e.fillStyle="#d9c38a",e.fillRect(0,26,1024,12),e.fillRect(0,318,1024,12),e.fillStyle="#d8d0b4",e.save(),e.translate(18,104),e.rotate(-.02),e.fillRect(0,0,330,150),pt(e,"RAVI",26,66,66,"ravi","#15151a"),pt(e,"Don\u2019t touch!",26,128,50,"ravi","#8c2420"),e.restore(),e.fillStyle="rgba(80,40,16,.35)";for(let t=0;t<120;t++)e.fillRect(_t()*1024,_t()<.5?_t()*24:336+_t()*24,3+_t()*12,2+_t()*5);return n}function Vm(n){let[e,t]=Ur(256,n?256:32,"#b9a35c",.8);if(n){t.strokeStyle="rgba(60,40,10,.5)",t.lineWidth=5;for(let i of[116,92])t.beginPath(),t.arc(128,128,i,0,7),t.stroke();t.globalCompositeOperation="destination-in",t.beginPath(),t.arc(128,128,127,0,7),t.fill()}return e}function sx(){let[n,e]=Ur(256,256,"#cfc7b0",.8);for(let r=0;r<70;r++)e.fillStyle=`rgba(150,100,40,${.3+_t()*.5})`,e.beginPath(),e.arc(_t()*256,_t()*256,1+_t()*3,0,7),e.fill();let t=146,i=118;e.fillStyle="rgba(40,24,8,.5)",e.beginPath(),e.arc(t+6,i+8,47,0,7),e.fill(),e.fillStyle="#c98d3c",e.beginPath();for(let r=0;r<=40;r++){let s=r/40*6.283,a=44+3*Math.sin(s*10);e[r?"lineTo":"moveTo"](t+Math.cos(s)*a,i+Math.sin(s)*a)}e.fill(),e.fillStyle="#e3b15c",e.beginPath(),e.arc(t,i,36,0,7),e.fill(),e.fillStyle="#a4541a",e.beginPath(),e.arc(t,i,26,0,7),e.fill(),e.strokeStyle="#d9a24c",e.lineWidth=6;for(let r of[-10,8])e.beginPath(),e.moveTo(t+r-12,i-24),e.lineTo(t+r+12,i+24),e.stroke(),e.beginPath(),e.moveTo(t-24,i+r+10),e.lineTo(t+24,i+r-10),e.stroke();return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(128,128,126,0,7),e.fill(),n}function ax(){let[n,e]=Ur(512,512,"#141312",.3);return e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.strokeStyle="#17120e",e.lineWidth=7,e.beginPath(),e.arc(0,0,200,0,7),e.stroke(),e.fillStyle="#17120e",e.textAlign="center",e.font="92px bform",e.fillText("RANGE",0,-14),e.fillText("HUT",0,84),e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}function ox(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function lx(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+_t()*.3})`,e.fillRect(0,t,64,1);return n}function cx(n){let[e,t]=Ur(360,522,"#e4dfd0",.4),i=Zv[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),pt(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var Ym={};Mg(Ym,{V:()=>j,W:()=>M,across:()=>Hc,book:()=>$e,build:()=>Wm,closeBook:()=>nT,dialAt:()=>Wc,dialPoint:()=>Xm,fig:()=>Ve,flip:()=>eo,hitBox:()=>Ln,holdPencil:()=>to,nearest:()=>Gc,onPlane:()=>no,pagePoint:()=>us,pages:()=>vl,pic:()=>bn,rayAt:()=>qi,screen:()=>io,track:()=>gl,update:()=>qm});var{sin:on,cos:Li,PI:wi,abs:Vc,min:ks,max:ur,exp:Rn,atan2:j3,hypot:Ff}=Math,j=(n,e,t)=>new H(n,e,t),M={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},bn={},Uc={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},$e={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function ti(n,e,t,i=1,r=!1){let s=Ps[n],a=new Oe(kt(s.w,s.h),gn({tex:os(e),pic:!0,live:i,probe:t,out:r}));return Pv(a,s),n==="p_dial"&&a.translateZ(.0032),Ze.add(a),bn[n]=a,a}var Of=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=os(e),this.mesh=new Oe(kt($e.w*(i?1.04:1),$e.h*(i?1.03:1),1,r),gn({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set($e.x,$e.y+.013-t*.0012,$e.z-$e.h/2),this.mesh.frustumCulled=!1,Ze.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=$e.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,o=$e.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let c=0;c<=s;c++){let u=c/s,f=this.stiff?this.f*wi*.985:wi*.985*gt(Et(this.f*1.7-.7*(1-u)))+l*u*u*3;for(let h=0;h<2;h++)e.position.setXYZ(c*2+h,h?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(c*2+h,0,Li(f),-on(f));i+=on(f)*a,r+=Li(f)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&$e.top===this.i?1:0;t!==(this.l||0)&&(this.l=Vc(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-Rn(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-Rn(-e*30)):Vc(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-Rn(-e*7.5)),this.bend())}},us=(n,e,t=.002)=>j($e.x+(n-.5)*$e.w,$e.y+.013+t,$e.z-$e.h/2+e*$e.h),Bc,Fs,dx,px,Ka,Us,kc,Gm,Qa;function eT(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,o,l,c=0)=>{e.beginPath(),e.ellipse(s,a,o,l,c,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,o=s?-1:1;r(a+3*o,76,31,50,.06*o),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,o])=>r(s,a,o,o*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function gl(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,o,l,c=.3],u)=>{let f=s===3?.2:.125,h=Li(l),d=on(l);for(let[p,x]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let m=p*f,g=x*c;e.push(a-m*h+g*d,.003+u*2e-5,o+m*d+g*h),t.push(0,1,0),i.push((s+.5+p*.98)/4,.5+x)}r.push(u*4,u*4+1,u*4+2,u*4,u*4+2,u*4+3)}),Qa.geometry.dispose(),Qa.geometry=ei(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),Qa.visible=n.length>0}function tT(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,o)=>{let l=e.createRadialGradient(r,s,0,r,s,a);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new Oe(kt(.78,1.05),new za({map:new Qs(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-wi/2,i.visible=!1,Ze.add(i),i}function Wm(){let n=new Oe(kt(34,14),Cc(1));n.position.set(0,3,13),n.rotation.y=wi,Ze.add(n);let e=new Oe(kt(150,40),Cc(-1));e.position.set(0,3,-7),Ze.add(e),ti("p_orders",yi.p_orders(),[.35,.08,.4]),ti("p_card",yi.p_card(),[.25,.05,.4]),ti("p_calendar",yi.p_calendar(),[.3,.1,.4]),ti("p_44",yi.p_44(),[.05,.15,.4]),ti("p_nameRavi",yi.p_nameRavi(),[.12,.2,.4]),ti("p_nameLee",yi.p_nameLee(),[.12,.2,.4]),ti("p_bunk1",yi.p_bunk1(),[.05,.25,.4]),ti("p_bunk2",yi.p_bunk2(),[.05,.25,.4]),ti("p_torch",yi.p_torch(),[.2,.05,.4]),ti("p_cig",yi.p_cig(),[.02,.1,.2]),ti("p_clock",nx(),[.6,.2,.5]),ti("p_note",yi.p_note(),[.1,.1,.2]),ti("p_birthday",yi.p_birthday(),[.02,.08,.15]),ti("p_photo",cx(),[.1,.1,.2]),Ps.p_bag&&(ti("p_bag",yi.p_bag(),[.05,.15,.5]),ee.kitbag.attach(bn.p_bag),bn.p_bag.rotateZ(wi),M.bagY=ee.kitbag.position.y);let t=(h,d,p)=>{let x=kt(h,d);x.translate(0,d*.42,0);let m=new Oe(x,En("void main(){o=vec4(grade(vec3(.004)),1.);}"));return m.position.set(.2,2.79,.0445+p),Ze.add(m),m};dx=t(.01,.058,0),px=t(.007,.086,6e-4);let i=(h,d,p,x)=>{ee[d].attach(h),h.position.set(p,x,-.0112),h.rotation.set(0,wi,0)};i(bn.p_note,"lockRavi",-.155,.47),i(bn.p_photo,"lockRavi",-.125,.28),ee.lockRavi.attach(bn.p_nameRavi),ee.lockLee.attach(bn.p_nameLee),bn.p_nameRavi.position.set(-.138,.63,.0092),bn.p_nameLee.position.set(-.138,.63,.0092),ee.door.attach(ee.bolt),ee.door.attach(ee.handle),ee.door.attach(bn.p_44),ee.torch.attach(bn.p_torch),M.boltX=ee.bolt.position.x;let r=ti("p_dial",ax(),[.2,.04,.4]);Bc=new Oe(kt(.114,.114),gn({tex:os(ix()),pic:!0,live:1,probe:[.2,.04,.4]})),Bc.position.z=.0022,r.add(Bc),kc=new Oe(kt(.03,.006),gn({tex:os(ox()),pic:!0,live:1})),kc.position.set(Li(-.24)*.048,on(-.24)*.048,.0034),kc.rotation.z=-.24,r.add(kc),Bc.visible=kc.visible=!1,Fs=new Oe(sT(),En("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),Fs.frustumCulled=!1,Ze.add(Fs);let s=new Oe(iT($e.w*1.04,.012,$e.h*1.03),gn({tex:os(lx()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set($e.x,$e.y+2e-4,$e.z),Ze.add(s),$e.board=s,Ka=new Kn;let a=new Oe(rT(),gn({vcol:!0,live:1}));Ka.add(a),Ka.visible=!1,Ze.add(Ka);let o=Lt.mesh.geometry.clone(),l=Lt.gripPose(),c=o.attributes.position.array,u=o.attributes.normal.array;for(let h=0;h<c.length;h+=3)c[h]=-l.p[h],c[h+1]=l.p[h+1],c[h+2]=l.p[h+2],u[h]=-l.n[h],u[h+1]=l.n[h+1],u[h+2]=l.n[h+2];let f=o.index.array;for(let h=0;h<f.length;h+=3){let d=f[h];f[h]=f[h+1],f[h+1]=d}Us=new Oe(o,gn({vcol:!0,live:1,probe:[.11,.07,.24]})),Us.frustumCulled=!1,Us.visible=!1,Ze.add(Us),M.leftHand=Us;for(let h of[42,43,44])for(let d of["p_out","p_str"]){let p=ti(d+h,yi[d+h](),h===44?[.3,.01,0]:h===43?[.01,.34,.01]:[0,.01,.34],1,!0);d+h==="p_out44"&&ee.door.attach(p)}Qa=new Oe(kt(.01,.01),new za({map:new Qs(eT()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),Qa.frustumCulled=!1,Qa.visible=!1,Ze.add(Qa),ee.strayboot.visible=!1,M.home={recv:{p:ee.receiver.position.clone(),q:ee.receiver.quaternion.clone()},torch:{p:ee.torch.position.clone(),q:ee.torch.quaternion.clone()}};for(let h of["ravishape","ravioff","fig_it","fig_ravi"])ee[h].visible=!1;bn.p_note.visible=bn.p_birthday.visible=!1,Gm=tT()}function vl(n){for(let e of $e.sheets)Ze.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();$e.top=0,$e.sheets=[new Of(tx(),0,!0),...n.map((e,t)=>new Of(e,t+1))],$e.top=0}function eo(n){let e=$e,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function nT(){for(let n of $e.sheets)n.to=0;$e.top=0}function iT(n,e,t){let i=kt(1,1),r=[],s=[],a=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([c,u,f,h],d)=>{for(let[p,x]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c[0]+u[0]*p+f[0]*x,c[1]+u[1]*p+f[1]*x,c[2]+u[2]*p+f[2]*x),s.push(...h),a.push(p+.5,x+.5);o.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)}),ei(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function rT(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,o,l],c)=>{for(let u=0;u<s;u++){let f=u/s*2*wi;if(e.push(a*Li(f),o,a*on(f)),t.push(Li(f),0,on(f)),i.push(...l.map(h=>(h/255)**2*255),255),c){let h=(c-1)*s+u,d=(c-1)*s+(u+1)%s;r.push(h,h+s,d,d,h+s,d+s)}}}),ei(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var $a=300,bi=5;function sT(){let n=[];for(let e=0;e<$a-1;e++)for(let t=0;t<bi;t++){let i=e*bi+t,r=e*bi+(t+1)%bi;n.push(i,i+bi,r,r,i+bi,r+bi)}return ei(new Float32Array($a*bi*3),new Float32Array($a*bi*3),new Float32Array($a*bi*2),new Uint8Array($a*bi*4),new Uint16Array(n))}var Lf=j(),Df=j(),Fc=j(),Nf=j(),hx=j(),Oc=j(),Uf=j(),kf=j(),Hm=j(),Ja=j();function aT(){Lf.set(1.625+.235*gt(M.recv),.778,.19+.05*M.recv),Df.set(-.098,-.03,0).applyQuaternion(ee.receiver.quaternion).add(ee.receiver.position);let n=Lf.distanceTo(Df);Fc.addVectors(Lf,Df).multiplyScalar(.5),Fc.y-=ur(.02,.42-n*.5),Fc.z-=.02,Fc.x-=.16-.26*M.recv;let e=Fs.geometry.attributes.position,t=Fs.geometry.attributes.normal,i=(a,o)=>o.set(0,0,0).addScaledVector(Lf,(1-a)*(1-a)).addScaledVector(Fc,2*a*(1-a)).addScaledVector(Df,a*a),r=.0068,s=40;for(let a=0;a<$a;a++){let o=a/($a-1);i(o,Nf),i(ks(1,o+.01),hx),Uf.subVectors(hx,i(ur(0,o-.01),Oc)).normalize(),kf.set(0,0,1).cross(Uf).normalize(),Hm.crossVectors(Uf,kf);let l=o*s*2*wi,c=r*gt(o*14)*gt((1-o)*14);Nf.y=ur(Nf.y,.7725),Oc.copy(Nf).addScaledVector(kf,Li(l)*c).addScaledVector(Hm,on(l)*c);for(let u=0;u<bi;u++){let f=u/bi*2*wi;Ja.set(0,0,0).addScaledVector(kf,Li(l)*Li(f)).addScaledVector(Hm,on(l)*Li(f)).addScaledVector(Uf,on(f)),e.setXYZ(a*bi+u,Oc.x+Ja.x*.0021,Oc.y+Ja.y*.0021,Oc.z+Ja.z*.0021),t.setXYZ(a*bi+u,Ja.x,Ja.y,Ja.z)}}e.needsUpdate=t.needsUpdate=!0}var zc=new Bt,cs=j(),mx=new Mt,hs=j(),ja=j(),ml=j(),oT=(n,e,t,i)=>(hs.copy(e).normalize(),ja.copy(t).addScaledVector(hs,-t.dot(hs)).normalize(),ml.crossVectors(hs,ja),n.setFromRotationMatrix(mx.makeBasis(hs,ja,ml))),Ve={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},_i=0,ls={hold:0,k:0,tube:1};function lT(n){let e=M.flash||0;M.flash=e*Rn(-n*7),ls.hold=ur(e,ls.hold*Rn(-n*1.9));let t=ks(ls.hold,1.4)*.34;return ls.k+=(t-ls.k)*(1-Rn(-n*(t>ls.k?5:2))),ls.tube+=((M.tubeF??1)-ls.tube)*(1-Rn(-n*3)),ke.flash.value=Ce.sway?e:ls.k}function qm(n,e){_i+=n,ke.time.value=_i;for(let v in M.L)M.L[v]+=(M.T[v]-M.L[v])*(1-Rn(-n*(v==="spill"?9:5)));let t=M.L,i=1-.05*(on(_i*31)>.93?1:0)-.02*on(_i*7.3),r=M.flicker>0?Ce.sway?on(_i*43)+on(_i*71)>.1?1:.12:.6:1;M.flicker=ur(0,M.flicker-n),ke.lamp.value.set(...Uc.lamp).multiplyScalar(t.lamp*(1+.012*on(_i*13))*r),ke.corr.value.set(...Uc.corr).lerp(cs.set(1,.8,.58),M.dawn).multiplyScalar(t.corr*i*(M.corrF??1)*(M.dip>0?.03:1)),M.dip=ur(0,(M.dip||0)-n);let s=lT(n);ke.moon.value.set(...Uc.moon).lerp(cs.set(1,.93,.82),M.dawn).multiplyScalar(t.moon+s*(M.hut?.25:5)),ke.tube.value.set(...Uc.tube).multiplyScalar(t.tube*(Ce.sway?M.tubeF??1:ls.tube)),ke.spill.value.set(...Uc.spill).multiplyScalar(t.spill*i),ke.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(ke.moon.value,.012),ke.dawn.value=M.dawn,ke.away.value.set(ur(0,t.corr)*i*(M.midF??1)*(M.dip>0?.03:1),ur(0,t.corr)*i*(M.farF??1)*(M.dip>0?.03:1),gt(Vc(M.door)/1.2)),ke.gap.value=t.corr*.95*i*(1-gt(M.door*3));let a=-on(re.rotation.y)*Li(re.rotation.x),o=-Li(re.rotation.y)*Li(re.rotation.x),l=1.35-re.position.x,c=.25-re.position.z,u=Ff(l,c),f=gt(((a*l+o*c)/u-.35)/.5)*gt((3.2-u)/2)*ks(1,t.lamp);f=ur(f,gt(-re.rotation.x*1.4-.5)*(u<1?1:0),ks(1,t.tube),ks(1,t.spill*1.4)*(S.at==="open"?.85:.7),M.torch&&M.torchOn?.55:0),re.position.z<-.1&&(f=.3+.55*ks(1,re.position.x>-3.6?M.corrF??1:re.position.x>-9?M.midF??1:M.farF??1));let h=M.hut?M.hut*M.expo:M.expo*cr(4.1,1,f)*(!M.torch&&["lockRavi","lockLee","low"].includes(S.at)?1.7:1);ke.expo.value+=(h-ke.expo.value)*(1-Rn(-n*(h<ke.expo.value?4:1.3))),M.door+=(M.doorTo-M.door)*(1-Rn(-n*3.4)),M.rattle*=Rn(-n*7),ee.door.material?.uniforms&&(ee.door.material.uniforms.gain.value=cr(1,.26,gt(Vc(M.door)/1.2))),ee.door.rotation.y=M.door+M.rattle*.012*on(_i*58),ee.bolt.position.x=M.boltX+M.bolt*.083+M.rattle*.002*on(_i*77),ee.bolt.rotation.x=-M.boltTurn||0,ee.handle.rotation.z=-M.handle*.62-M.rattle*.03*on(_i*49);for(let v of["lockRavi","lockLee"])M[v]+=(M[v+"To"]-M[v])*(1-Rn(-n*5)),ee[v].rotation.y=M[v];M.fanV+=(M.fan-M.fanV)*(1-Rn(-n*.7)),M.fanA=(M.fanA||0)+n*4.4*M.fanV,ee.fan0.rotation.y=M.fanA,ee.fan1.rotation.y=-M.fanA*.93+1;let d=M.home.recv,p=ee.receiver;M.recv+=((M.held?1:0)-M.recv)*(1-Rn(-n*7));let x=gt(M.recv),m=re.aspect>1,g=S.at==="dial"?.022:0;if(cs.set((m?.125:.07)+g,-.047-g,-.128).applyMatrix4(re.matrixWorld),oT(zc,hs.set(-.2,-.62,-.74).transformDirection(re.matrixWorld).clone(),ja.set(.85,-.42,.1).transformDirection(re.matrixWorld).clone()),p.position.lerpVectors(d.p,cs,x),p.position.y+=on(x*wi)*.05,p.quaternion.slerpQuaternions(d.q,zc,x),M.ring&&!M.held&&(p.position.y+=Vc(on(_i*95))*.0016*M.ring,p.rotation.z+=on(_i*88)*.006*M.ring),p.material.uniforms.live.value=x,p.material.uniforms.probe.value.set(.15,.08,.3),M.held){let v=cs.set(0,0,-1).transformDirection(re.matrixWorld);Fs.visible=(1.72-re.position.x)*v.x+(.87-re.position.y)*v.y+(.26-re.position.z)*v.z>.62*Ff(1.72-re.position.x,.87-re.position.y,.26-re.position.z)}else Fs.visible=!0;(x>.002||M.ring||!Fs.done)&&(aT(),Fs.done=x<=.002&&!M.ring),bn.p_dial.material.uniforms.live.value=1,Bc.rotation.z=-M.dial;for(let v of $e.sheets)v.step(n);px.rotation.z=-M.minutes/60*2*wi,dx.rotation.z=-M.minutes/720*2*wi;let b=ee.torch,C=M.home.torch;M.torchK=(M.torchK||0)+((M.torch?1:0)-(M.torchK||0))*(1-Rn(-n*6));let T=gt(M.torchK);M.low=(M.low||0)+((["desk","book","dial","gap"].includes(S.at)||M.stow?1:0)-(M.low||0))*(1-Rn(-n*5)),cs.set((m?-.21:-.098)-.06*M.low,-.158-.17*M.low+.01*on(_i*1.4),-.335).applyMatrix4(re.matrixWorld);let I=ja.set(.02,.1,-1).transformDirection(re.matrixWorld).clone();if(M.aim||=I.clone(),M.aim.lerp(I,1-Rn(-n*9)).normalize(),ml.copy(M.aim),hs.set(0,1,0).cross(ml).normalize(),ja.crossVectors(ml,hs),zc.setFromRotationMatrix(mx.makeBasis(hs,ja,ml)),T>.001){let v=M.torchFix||=hT();zc.multiply(v),b.position.lerpVectors(C.p,cs,T),b.quaternion.slerpQuaternions(C.q,zc,T)}if(b.material.uniforms.live.value=T,b.material.uniforms.probe.value.set(.04,.03,.12),ke.torch.value+=((M.torch&&M.torchOn?1.25*(1-.75*M.low):0)*(M.torchF??1)-ke.torch.value)*(1-Rn(-n*22)),M.torchSelf&&!M.torch)ke.torch.value+=(.9*(M.torchF??1)-ke.torch.value)*(1-Rn(-n*30)),ke.torchAt.value.set(1.93,.83,.6),ke.torchTo.value.set(-.02,-.015,1).normalize();else if(M.beam){let v=M.beam;v.now=(v.now||0)+(v.k-(v.now||0))*(1-Rn(-n*16)),ke.torch.value=v.now*(.95+.05*on(_i*23)),(v.cur||=v.to.clone()).lerp(v.to,1-Rn(-n*(v.speed||5))),ke.torchAt.value.copy(v.at),ke.torchTo.value.copy(v.cur).sub(v.at).normalize()}else ke.torchTo.value.copy(M.aim),ke.torchAt.value.copy(cs.set(-.1,-.09,-.34).applyMatrix4(re.matrixWorld));Us.visible=T>.5,Us.visible&&(Us.position.set((m?-.245:-.128)-.06*M.low,-.222-.17*M.low+.01*on(_i*1.4),-.215).applyMatrix4(re.matrixWorld),Us.quaternion.copy(re.quaternion).multiply(cT));let R=Ve.it.on?Ve.it:Ve.ravi.on?Ve.ravi:null;Gm.visible=!!R&&R.z>-2,R&&Gm.position.set(R.x,.006,R.z+(M.foot??.27));for(let v in Ve){let E=Ve[v],z=ee["fig_"+v];z.visible=E.on,E.on&&(z.position.set(E.x,E.y||0,E.z),z.rotation.set(E.rx||0,E.yaw,E.rz||0),z.material.uniforms.probe.value.set(E.lit??1.1,.06,E.warm||0),z.material.uniforms.gain.value=E.gain??(v==="it"?.07:.5))}}var cT=new Bt().setFromAxisAngle(j(1,0,0),.38).multiply(new Bt().setFromAxisAngle(j(0,0,1),.95)).multiply(new Bt().setFromAxisAngle(j(0,1,0),-.22));function hT(){return new Bt().setFromAxisAngle(j(0,1,0),34*wi/180).multiply(new Bt().setFromAxisAngle(j(1,0,0),wi/2)).invert()}function to(n,e,t=!0){Ka.visible=t,n&&(Ka.position.copy(n),Ka.quaternion.setFromUnitVectors(cs.set(0,1,0),hs.copy(e).normalize()))}var ux=new fc,fx=new At,q4=j();function qi(n,e){return fx.set(n/innerWidth*2-1,1-e/innerHeight*2),ux.setFromCamera(fx,re),ux.ray}function no(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,j()):null}function Ln(n,[e,t,i,r,s,a]){let o=0,l=99;for(let[c,u,f,h]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let d=1/(u||1e-9),p=(f-h/2-c)*d,x=(f+h/2-c)*d;if(p>x&&([p,x]=[x,p]),o=ur(o,p),l=ks(l,x),o>l)return null}return o}function io(n){let e=n.clone().project(re);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}var Hc=(n,e)=>e*innerHeight/(2*Math.tan(re.fov*wi/360)*ur(.05,n.distanceTo(re.position)));function Gc(n,e,t){let i=t.map(io),r=1/0;for(let s=0;s<i.length;s++){let a=i[s],o=i[s+1]||a,l=o.x-a.x,c=o.y-a.y,u=l*l+c*c,f=u?ur(0,ks(1,((n-a.x)*l+(e-a.y)*c)/u)):0;a.front&&o.front&&(r=ks(r,Ff(n-a.x-l*f,e-a.y-c*f)))}return r}function Wc(n,e,t=qi(n,e)){let i=bn.p_dial,r=j(0,0,1).applyQuaternion(i.quaternion),s=cs.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,j()),o=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:j3(o.y,o.x),r:Ff(o.x,o.y),p:a}}var Xm=(n,e)=>{let t=Za(n)-e;return j(Li(t)*.0383,on(t)*.0383,.004).applyQuaternion(bn.p_dial.quaternion).add(bn.p_dial.position)};var xl=[],fe={now:0},k=n=>new Promise(e=>xl.push({at:fe.now+n,ok:e})),et=(n,e=1/0)=>new Promise(t=>xl.push({test:n,at:fe.now+e,ok:t}));function gx(n){fe.now+=n;let e=xl;xl=[];for(let t of e)t.test?.()?t.ok(!0):fe.now>=t.at?t.ok(!1):xl.push(t)}var vx=()=>{xl=[]};var xx={h_light:[0,.1,1.093],y_phone:[0,1.353,1.597],h_phone:[0,3.11,5.518],y_gun:[0,8.788,1.888],h_stupid:[0,10.836,1.994],h_thanks:[0,12.989,.997],h_sunday:[0,14.146,3.808],h_door:[0,18.114,2.733],y_dont:[0,21.007,.999],h_last:[0,22.167,2.31],y_then:[0,24.636,.674],h_found:[0,25.471,5.31],y_look:[0,30.941,2.3],h_look:[0,33.401,5.091],h_face:[0,38.652,4.278],y_who:[0,43.09,1.783],h_batch:[0,45.033,1.043],y_third:[0,46.235,1.507],h_third:[0,47.902,2.926],y_shut:[0,50.988,1.547],y_people:[0,52.694,1.695],h_where:[0,54.549,1.944],y_plank:[0,56.653,4.064],h_twenty:[0,60.877,4.612],y_first:[0,65.649,2.625],h_first:[0,68.434,.977],y_you:[0,69.571,.7],h_draw:[0,70.432,3.832],h_lucky:[0,74.423,.876],s_run:[0,75.459,2.742],h_lee1:[0,78.361,.554],h_lee2:[0,79.075,.706],s_count:[0,79.941,1.434],s_here:[0,81.535,2.113],y_here:[0,83.807,1.413],s_eight:[0,85.38,1.673],s_tan:[0,87.213,.558],s_lim:[0,87.932,.624],s_wee:[0,88.716,.503],s_hafiz:[0,89.379,.735],s_kumar:[0,90.274,.752],s_goh:[0,91.186,.622],s_lee:[0,91.968,.527],s_ravi:[0,92.655,.641],s_ravi2:[0,93.456,.733],r_tan:[0,94.349,.869],r_lim:[0,95.378,.96],r_wee:[0,96.498,.777],r_hafiz:[0,97.435,.755],r_kumar:[0,98.35,1.077],r_goh:[0,99.587,1.403],present:[0,101.15,1.291],r_ravi:[0,102.601,1.048],s_correct:[0,103.81,.95],s_watch:[0,104.919,2.69],y_heard:[0,107.769,3.192],i_relax:[0,111.121,1.324],y_scold:[0,112.605,1.618],i_thanks:[0,114.383,1.118],i_looking:[0,115.661,1.154],i_keep:[0,116.975,1.749],y_tart:[0,118.884,1.513],i_tart:[0,120.557,2.439],y_shoulder:[0,123.155,1.587],i_pain:[0,124.902,.638],i_eyes:[0,125.7,.966],i_fell:[0,126.826,1.312],i_touch:[0,128.298,1.155],i_take:[0,129.613,1.604],i_every:[0,131.377,2.53],y_whowas:[0,134.067,.957],i_wrong:[0,135.184,.902],i_wrong2:[0,136.246,2.279],y_bunk:[0,138.685,1.353],p_lee:[0,140.198,1.809],p_leg:[0,142.167,4.39],i_who:[0,146.717,.878],y_hes:[0,147.756,1.445],i_dont:[0,149.36,1.305],y_why:[0,150.826,.668],i_forgot:[0,151.654,7.5],p_who:[0,159.314,2.538],p_voice:[0,162.012,1.847],p_notme:[0,164.019,3.403],i_good:[0,167.582,1.827],q_sun:[0,169.569,1.723],p_sun:[0,171.452,2.084],i_sun:[0,173.696,2.71],q_gun:[0,176.565,1.676],p_gun:[0,178.401,.529],i_gun:[0,179.09,2.322],q_plank:[0,181.572,1.591],p_plank:[0,183.323,2.084],i_plank:[0,185.567,4.026],q_sho:[0,189.753,1.078],p_sho:[0,190.991,.783],i_sho:[0,191.934,.697],y_sho:[0,192.791,1.282],i_sho2:[0,194.233,2.897],q_tart:[0,197.29,1.614],p_tart:[0,199.064,2.386],i_tart2:[0,201.61,1.027],y_tart2:[0,202.796,1.594],i_tart3:[0,204.55,2.795],q_match:[0,207.505,1.257],i_match:[0,208.922,2.757],p_match:[0,211.839,1.113],p_long:[0,213.112,.926],y_cannot:[0,214.198,2.58],p_both:[0,216.938,7.22],y_both:[0,224.318,2.076],i_how:[0,226.555,1.328],y_how:[0,228.042,1.504],i_please:[0,229.706,2.028],p_nomore:[0,231.894,2.715],p_listen:[0,234.77,1.729],i_listen:[0,236.658,1.822],p_down:[0,238.64,1.118],i_down:[0,239.918,1.176],p_still:[0,241.254,1.718],i_sleep:[0,243.133,1.052],p_weak:[0,244.345,2.024],p_weak2:[0,246.529,3.972],y_wake:[0,250.661,6.114],t_who:[0,256.936,1.704],p_tell:[0,258.8,3.194],y_said:[0,262.154,4.403],p_lee3:[0,266.717,.672],y_what:[0,267.548,1.081],p_story:[0,268.789,2.082],p_rahim:[0,271.03,1.722],y_ravi:[0,272.912,.724],s_medic:[0,273.797,3.391],s_who:[0,277.348,1.524],i_nobody:[0,279.031,2.922],s_first:[0,282.113,3.71],y_said2:[0,285.983,2.938],y_nothere:[0,289.081,2.223],a_out:[0,291.464,3.011],a_nobody:[0,294.635,1.725],s_rahim:[0,296.52,.843],s_know:[0,297.523,2.245],s_wait:[0,299.929,1.776],s_stay:[0,301.864,3.729],m_eat:[0,305.753,2.248],y_wash:[0,308.161,1.518],m_wah:[0,309.839,2.371],y_promise:[0,312.37,1.554],m_quiet:[0,314.084,3.467],m_nice:[0,317.711,2.084],i_cooking:[0,319.955,2.623],s_opened:[0,322.738,5.717],s_died:[0,328.615,2.783],s_counted:[0,331.558,2.884],s_call:[0,334.602,1.891],s_go:[0,336.653,3.048],z_talk:[0,339.862,1.729],z_stay:[0,341.751,2.264],z_late:[0,344.175,1.672],s_back:[0,346.008,.961],s_where:[0,347.129,1.19],y_call:[0,348.479,.714],r_slow:[0,349.354,1.453],y_sorry:[0,350.967,4.239],r_later:[0,355.366,1.859],s_there:[0,357.385,1.733],y_sure:[0,359.277,1.503],y_broke:[0,360.941,1.387],r_carry:[0,362.488,5.018],d_hold:[0,367.666,1.972],d_lift:[0,369.799,2.361],r_plates:[0,372.32,2.837],s_eh:[0,375.317,.583],s_together:[0,376.06,1.876],y_hosp:[0,378.097,1.707],s_seven:[0,379.963,.628],s_rec:[0,380.751,1.267],s_rec2:[0,382.179,1.491],a_here:[0,383.829,1.681],s_nine:[0,385.671,5.846],s_bed:[0,391.676,5.866],s_batch:[0,397.702,3.938],s_sorry:[0,401.8,1.218],a_home:[0,403.178,1.783],s_can:[0,405.121,.634],s_shout:[0,405.915,5.993],y_sorry2:[0,412.068,1.361],r_stupid:[0,413.589,1.075],jeep:[0,414.824,4.2],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6]};var ze,Os,Yc,Xc,Km,ca,oo,yl,Zm,lo={},Bf={},zf=new Set,Dn={ready:!1,vol:1,muffle:0,inside:0},Jm={},yx=["voice","fx","rain","air","night","fan","dread","zinc"],uT={rain(){ro("rain",.19,{at:[0,2,9]}),ro("rain",.11,{via:Km,at:[0,1.5,-2.4],rate:.93})},night(){ro("night",.1,{at:[0,1.5,10]})},zinc(){ro("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){ro("air",.1,{})},fan(){ro("fan",.07,{at:[0,2.7,2.6]})},dread(){ro("dread",0,{},"dread")}},_x=n=>Promise.all(yx.map(e=>lr(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{Jm[e]=t,n?.(),bx(e)}).catch(()=>{Dn.missing=!0})));async function bx(n){let e=Jm[n];!ze||!e||(Jm[n]=null,await new Promise(t=>{ze.decodeAudioData(e,r=>{lo[n]=r,t()},t)?.catch?.(t)}),lo[n]&&uT[n]?.())}async function Vf(){if(ze){ze.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}ze=new(window.AudioContext||window.webkitAudioContext),Dn.ctx=ze,ze.resume();let n=ze.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,Os=ze.createGain(),Os.gain.value=0,Os.gain.linearRampToValueAtTime(1,ze.currentTime+1.2),Os.connect(n);let e=ze.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(ze.destination),Dn.out=n,Yc=ze.createGain(),Yc.connect(Os),Xc=ze.createConvolver(),Xc.buffer=fT(1.25,3.1,3600);let t=ze.createGain();t.gain.value=.55,Xc.connect(t),t.connect(Os),ca=ze.createBiquadFilter(),ca.type="lowpass",ca.frequency.value=900,ca.Q.value=.3,oo=ze.createGain(),oo.gain.value=.8,Km=ca,ca.connect(oo),oo.connect(Yc);let i=ze.createGain();i.gain.value=.5,oo.connect(i),i.connect(Xc),yl=ze.createBiquadFilter(),yl.type="highpass",yl.frequency.value=420;let r=ze.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=ze.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=ze.createWaveShaper();a.curve=Float32Array.from({length:1024},(c,u)=>Math.tanh((u/512-1)*2.6)*.7),Zm=ze.createGain();let o=ze.createStereoPanner?ze.createStereoPanner():ze.createGain();o.pan&&(o.pan.value=.72),yl.connect(r),r.connect(s),s.connect(a),a.connect(Zm),Zm.connect(o),o.connect(Os);let l=!1;ze.onstatechange=()=>{ze.state==="running"?l=!0:l&&!ze.asked&&Dn.lost?.()},yx.forEach(bx),Dn.ready=!0}function fT(n,e,t){let i=ze.sampleRate*n|0,r=ze.createBuffer(2,i,ze.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let l=0;l<i;l++){let c=l/i,u=Math.exp(-2*Math.PI*(t*(1-.75*c))/ze.sampleRate);o=o*u+(Math.random()*2-1)*(1-u),a[l]=o*Math.pow(1-c,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])a[l*(1+s*.13)*ze.sampleRate|0]+=.22}return r}function wx(n,e=1.1,t=1.15){let i=ze.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,Sx(i,n),i}var Sx=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function X(n,e={}){let t=xx[n],i=t?t[2]/(e.rate||1):0,r={len:i,stop(){},move(){},gain(){}};if(!ze||!t||!lo[t[0]?"fx":"voice"])return r;let s=ze.createBufferSource(),a=ze.createGain(),o=a,l,c=ze.currentTime+(e.delay||0)+.003;if(s.buffer=lo[t[0]?"fx":"voice"],s.playbackRate.value=e.rate||1,a.gain.value=e.g??1,s.connect(a),e.lp){let f=ze.createBiquadFilter();f.type="lowpass",f.frequency.value=e.lp,a.connect(f),o=f}if(e.at&&(l=wx(e.at,e.ref,e.roll),o.connect(l),o=l),e.via==="phone")o.connect(yl);else if(e.via==="out")o.connect(Km);else{o.connect(Yc);let f=e.wet??(e.via==="head"?0:.5);if(f){let h=ze.createGain();h.gain.value=f,(e.at?l:o).connect(h),h.connect(Xc)}}s.start(c,t[1],t[2]+.03);let u={len:i,stop(f=.08){try{a.gain.setTargetAtTime(0,ze.currentTime,f/3),s.stop(ze.currentTime+f)}catch{}},move(f){l&&Sx(l,f)},gain(f,h=.1){a.gain.setTargetAtTime(f,ze.currentTime,h)}};if(e.face&&s.buffer.copyFromChannel){let f=new Float32Array(960),h=s.buffer;u.energy=()=>{let d=ze.currentTime-c;if(d<0||d>=i||!zf.has(u))return 0;let p=Math.floor((t[1]+d)*h.sampleRate);if(p+f.length>h.length)return 0;h.copyFromChannel(f,0,p);let x=0;for(let m=0;m<f.length;m+=4)x+=f[m]**2;return Math.min(1,Math.sqrt(x/(f.length/4))*7)}}return zf.add(u),s.onended=()=>{zf.delete(u),s.disconnect(),a.disconnect(),l?.disconnect()},u}function ro(n,e,t,i){if(!lo[n])return;let r=ze.createBufferSource(),s=ze.createGain(),a=s;if(r.buffer=lo[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let l=wx(t.at,3,.8);s.connect(l),a=l}a.connect(t.via||Yc),r.start(0,Math.random()*lo[n].duration);let o=i||n+(t.via?"Out":"");$m[o]!=null&&(s.gain.value=e*$m[o]),Bf[o]={v:s,g:e,s:r}}var $m={zinc:0},tt=(n,e,t=.8)=>{$m[n]=e;let i=Bf[n];i&&i.v.gain.setTargetAtTime(e*i.g,ze.currentTime,t)},Xi=(n,e=1.6)=>{let t=Bf.dread;t&&t.v.gain.setTargetAtTime(n,ze.currentTime,e)};function Pt(n=0,e=.25,t=0){if(!ze)return;let i=ze.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=Bf[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var qc;function fr(n){if(!ze)return;if(qc){let c=qc;qc=null,c.g.gain.setTargetAtTime(0,ze.currentTime,.01),setTimeout(()=>{c.o.stop(),c.n?.stop()},90)}if(!n)return;let e=ze.createGain(),t=ze.createOscillator();t.frequency.value=425;let i=ze.currentTime,r=ze.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(yl),n==="ring"){r.gain.setValueAtTime(0,i);for(let c=0;c<12;c++)for(let[u,f]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+c*3+u),r.gain.setValueAtTime(0,i+.5+c*3+f)}if(n==="busy")for(let c=0;c<40;c++)r.gain.setValueAtTime(.055,i+c*1.5),r.gain.setValueAtTime(0,i+c*1.5+.75);t.start(),qc={g:e,o:t};let s=ze.createBufferSource(),a=ze.sampleRate*2,o=ze.createBuffer(1,a,ze.sampleRate),l=o.getChannelData(0);for(let c=0;c<a;c++)l[c]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=o,s.loop=!0,s.connect(e),s.start(),qc.n=s}var so=new H,ao=new H;function Mx(n){if(!ze)return;let e=ze.listener,t=re.position;so.set(0,0,-1).applyQuaternion(re.quaternion),ao.set(0,1,0).applyQuaternion(re.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=so.x,e.forwardY.value=so.y,e.forwardZ.value=so.z,e.upX.value=ao.x,e.upY.value=ao.y,e.upZ.value=ao.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(so.x,so.y,so.z,ao.x,ao.y,ao.z));let i=850+1700*Dn.muffle+9e3*Dn.inside,r=1-Math.exp(-n*8);ca.frequency.value+=(i-ca.frequency.value)*r,oo.gain.value+=(.8+.55*Dn.muffle+.3*Dn.inside-oo.gain.value)*r}var Hf=n=>{ze&&(ze.asked=n,n?ze.suspend():ze.resume())},Tx=()=>{for(let n of zf)n.stop(.05);fr(null)},Gf=n=>{Dn.vol=n,Os&&Os.gain.setTargetAtTime(n,ze.currentTime,.1)};var Hn=n=>document.querySelector(n),Yi=Hn("#cap"),fs=Hn("#hint"),Zc=Hn("#card"),ua=Hn("#mark"),_l=Hn("#form"),Ex=0,Wf=0;function Jt(n,e="",t=2.6,i=1){if(Ce.captions<i)return;if(Yi.innerHTML="",e){let s=document.createElement("b");s.textContent=e,Yi.append(s)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",Yi.append(r),Yi.className="on",Ex=fe.now+t}async function Ee(n,e=4){Jt(n,"",e-.25,0),await k(e)}function fi(n,e=6){Si=null,co.hidden=!0,fs.textContent=n,fs.className="on",Wf=fe.now+e}var co=Hn("#glint"),Si=null;function Gn(n,e,{first:t=.5,words:i=2.4,secs:r=1/0}={}){Gt(),Si={text:n,at:e,glintAt:fe.now+t,wordsAt:fe.now+i,end:fe.now+r}}function Rx(){Si&&(Si.glintAt=Si.wordsAt=fe.now)}var Gt=()=>{Wf=0,fs.className="",Si=null,co.hidden=!0};function dT(){if(!Si)return;if(fe.now>Si.end){Gt();return}if(fe.now>=Si.wordsAt&&!fs.className&&(fs.textContent=Si.text,fs.className="on",Wf=1/0),fe.now<Si.glintAt)return;let n=typeof Si.at=="function"?Si.at():Si.at;if(!n){co.hidden=!0;return}let e=n.clone().project(re),t=(e.x+1)/2*innerWidth,i=(1-e.y)/2*innerHeight,r=e.z<1&&t>14&&t<innerWidth-14&&i>14&&i<innerHeight-14;co.hidden=!r,r&&(co.style.left=t+"px",co.style.top=i+"px")}async function Mi(n,e,t=4.2){Zc.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,Zc.append(s)}Zc.className="on",await k(t),Zc.className="",await k(1.1)}var Di=null;function Ft(n,e=1.2){return Di={a:ke.shut.value,b:n,t:0,d:e},k(e)}function ha(n){let e=innerWidth>innerHeight,t=S.at==="cradle"||S.at==="dial"?"phone":S.at==="decide"?e?"margin":"page":["bank","signal","search"].includes(S.at)||["edge","bedside"].includes(S.at)&&e?"top":"";t!==ha.place&&(ha.place=t,fs.toggleAttribute("data-phone",t==="phone"),fs.dataset.place=Yi.dataset.place=t);let i=innerHeight<510&&e&&(S.at==="book"||S.at==="orders");i!==ha.reading&&(ha.reading=i,Yi.style.top=i?"env(safe-area-inset-top, 0px)":"",Yi.style.bottom=i?"auto":"",Yi.style.left=Yi.style.right=i?"max(58px, env(safe-area-inset-right))":""),fe.now>Ex&&(Yi.className=""),dT();let r=Yi.className?Yi.offsetHeight:0;if(r!==ha.tall&&(ha.tall=r,document.documentElement.style.setProperty("--cap",r+"px")),fe.now>Wf&&(fs.className=""),Di){Di.t=Math.min(1,Di.t+n/Di.d);let s=Di.t*Di.t*(3-2*Di.t);ke.shut.value=Di.a+(Di.b-Di.a)*s,Di.t===1&&(Di=null)}}var Cx=()=>{Jc=null,Hn("#say").hidden=!0,document.documentElement.style.setProperty("--say","0px"),co.hidden=!0,Si=null,Yi.className=fs.className=Zc.className="",Di=null},kr=Hn("#say"),Jc=null;function Xn(n){fa(null),kr.innerHTML="",kr.classList.toggle("long",n.length>4);for(let t of n){let i=document.createElement("button");i.type="button",i.textContent=t.t,i.className=t.act?"act":"",i.dataset.id=t.id,i.onclick=()=>{kr.dataset.live&&(Ix?.(10),fa(t.id))},kr.append(i)}kr.hidden=!1,delete kr.dataset.live,e0();let e=fe.now;return et(()=>fe.now-e>.35).then(()=>{kr.dataset.live=1}),new Promise(t=>{Jc=t})}function fa(n){let e=Jc;Jc=null,kr.hidden=!0,e0(),e?.(n)}var e0=()=>{let n=innerWidth>innerHeight&&innerHeight<=500,e=document.documentElement;e.classList.toggle("sayBeside",!kr.hidden&&n),e.style.setProperty("--say",kr.hidden||n?"0px":kr.offsetHeight+"px")};addEventListener("resize",()=>e0());var qf=()=>!!Jc,Ix=null,Px=n=>{Ix=n},Ax=0,Lx=n=>{clearTimeout(Ax),ua.classList.remove("rest"),Ax=setTimeout(()=>ua.classList.add("rest"),n)},fo=n=>{ua.hidden=!n,n&&(Hn("#chapters").hidden=!0,Lx(9e3))};addEventListener("pointerdown",n=>{!ua.hidden&&n.clientY<innerHeight*.16&&Lx(4e3)},!0);var ho={on:!1},Nn={again(){},release(){},face(){}},pT=[["Captions",()=>["off","voices","voices and sounds"][Ce.captions],()=>{Ce.captions=(Ce.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((Ce.bright-.75)/.25)]||"normal",()=>{Ce.bright=Ce.bright>=1.5?.75:Ce.bright+.25}],["Sound",()=>["off","half","full"][Math.round(Ce.sound*2)],()=>{Ce.sound=Ce.sound>=1?0:Ce.sound+.5,Gf(Ce.sound)}],["Movement and flashes",()=>Ce.sway?"full":"gentle",()=>{Ce.sway=Ce.sway?0:1}],["Touch",()=>Ce.assist?"easier":"normal",()=>{Ce.assist=Ce.assist?0:1}]];function Dx(){Hn("#task").textContent=Nn.task?.()||"Listen to Ravi.",Hn("#where").hidden=!Nn.where?.();let n=_l.querySelector("ul");n.innerHTML="";for(let[e,t,i]of pT){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),Ii(),Dx()},r.append(s),n.append(r)}Hn("#leaveChapter").hidden=!Xa,Hn("#found").textContent=(Xa?"Chapter replay \xB7 ":"Endings found \xB7 ")+Ce.found.length+" of "+fl.length}function zs(n){ho.on!==n&&(n&&Nn.release(),ho.on=n,_l.hidden=!n,Hf(n),n&&Dx())}var uo=Hn("#contents"),jm=Hn("#chapters");function Xf(n){uo.hidden=!n,jm.hidden=n,n?uo.querySelector("button").focus():jm.focus()}jm.onclick=()=>Xf(!0);Hn("#closeContents").onclick=()=>Xf(!1);uo.onclick=n=>{n.target===uo&&Xf(!1)};for(let n of uo.querySelectorAll("[data-start]"))n.onclick=()=>{uo.hidden=!0,Nn.chapter(n.dataset.start)};Hn("#leaveChapter").onclick=()=>{zs(!1),Nn.chapter(null)};ua.onclick=()=>zs(!0);_l.querySelector("#back").onclick=()=>zs(!1);Hn("#where").onclick=()=>{zs(!1),Nn.face()};_l.querySelector("#again").onclick=()=>{zs(!1),Nn.again()};_l.addEventListener("click",n=>{n.target===_l&&zs(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!ua.hidden?zs(!0):document.hidden?Hf(!0):ho.on||Hf(!1)});var Nx=()=>{!ua.hidden&&!document.hidden&&zs(!0)};addEventListener("blur",()=>Nn.release());addEventListener("keydown",n=>{n.key==="Escape"&&(uo.hidden?ua.hidden||zs(!ho.on):Xf(!1))});var Qm=/[?&]fps/.test(location.search)?Hn("#fps"):null;Qm&&(Qm.hidden=!1,setInterval(()=>{Qm.textContent=`${Math.round(xt.fps)} fps  ${xt.ms.toFixed(1)} ms  x${xt.scale.toFixed(2)}${xt.half?"  steady 30":""}`},400));var w0={};Mg(w0,{FOOT:()=>h0,SLEEPERS:()=>El,addTargets:()=>xa,bookPoint:()=>xo,boxAt:()=>Bs,buzz:()=>He,cancel:()=>_o,choiceAt:()=>ed,coverAt:()=>ga,down:()=>x0,drawRoll:()=>va,frameRow:()=>d0,hand5:()=>Jx,hangUp:()=>Vs,holeMax:()=>rh,inspect:()=>nh,keepTargets:()=>v0,lean:()=>wT,lift:()=>Fr,move:()=>y0,newRoll:()=>m0,on:()=>ht,pen:()=>Je,penHold:()=>nd,penRest:()=>sh,pencilAt:()=>Kx,pick:()=>iy,putBack:()=>g0,putDown:()=>td,reframe:()=>p0,resetTouch:()=>rd,rollPage:()=>Zi,stepTouch:()=>b0,touch:()=>Yn,up:()=>_0,walk:()=>ri,writeTick:()=>AT});var{PI:Ox,cos:Kc,sin:wl,exp:mT}=Math,da=(n,e,t)=>new H(n,e,t);function pa([n,e],t,i){let r=[],s=[],a=[],o=[],l=6;for(let[c,u]of[[n[1],0],[e[1],l]])for(let f=0;f<l;f++){let h=f/l*2*Ox;if(r.push(Kc(h)*t,c,wl(h)*t),s.push(Kc(h),0,wl(h)),a.push(...i.map(d=>(d/255)**2*255),255),!u){let d=(f+1)%l;o.push(f,f+l,d,d,f+l,d+l)}}return new Oe(ei(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(a),new Uint16Array(o)),gn({vcol:!0,live:1}))}var go=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function Zf(){let n=pa([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=pa([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var t0=n=>(n.layers.enable(1),n.frustumCulled=!1,n),xe={on:!1,at:da(0,0,0),arm:da(0,0,-1),up:da(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1},ni,s0,po,a0,Yf,zx,$c=[],Qc=[];function gT(){let n=[[.09,.025,.38],[.094,.041,.75],[.098,.046,1.15],[.106,.046,.95],[.108,.044,.65],[.116,.047,1.12],[.14,.05,.95],[.148,.047,.68],[.166,.051,1],[.198,.056,.94],[.215,.055,.7],[.235,.06,1],[.38,.067,.73]],e=[],t=[],i=[],r=[],s=32;n.forEach(([o,l,c],u)=>{for(let f=0;f<s;f++){let h=f*2*Ox/s,d=Kc(h),p=wl(h),x=wl(5*h+14*o)*.003+Kc(8*h-6*o)*.001;e.push(.009+.16*(o-.09)+d*(l+x),-.007-.06*(o-.09)+p*(l+x),o+.003*wl(3*h)),t.push(d,p,u<2?-.9:0);let m=c*(.94+x*40);if(i.push(20*m,24*m,14*m,255),u){let g=u*s+f,b=u*s+(f+1)%s;r.push(g-s,b-s,g,b-s,b,g)}}});let a=ei(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r));return new Oe(a,gn({vcol:!0,live:1,gain:.39,probe:[.4,.55,.6]}))}function Bx(){let{P:n,N:e}=Lt.poses(),t=Lt.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=n0[0],i[o+1]*=n0[1],i[o+2]*=n0[2];for(let o=0;o<r.length;o+=3){let l=r[o];r[o]=r[o+1],r[o+1]=l}let s=(o,l)=>{o=o.slice();let c=0,u=0,f=0;if(l)for(let h=0;h<o.length;h+=3)Math.abs(o[h+2]-i0+.006)<.006&&(c-=o[h],u+=o[h+1],f++);for(let h=0;h<o.length;h+=3)if(o[h]=-o[h],l&&o[h+2]>i0){let d=o[h]-c/f,p=o[h+1]-u/f,x=Math.min(1,.02/Math.hypot(d,p));o[h+2]=i0,o[h]=c/f+d*x,o[h+1]=u/f+p*x}return o},a=o=>{o=s(o);let l=Lt.ring*3;return o.copyWithin(o.length-l,o.length-2*l,o.length-l),o};po=[s(n.fist,!0),s(e.fist),a(n.fist)],a0=[s(n.relax,!0),s(e.relax),a(n.relax)],t.attributes.position.array.set(po[0]),t.attributes.normal.array.set(po[1]),zx=gn({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),Yf=gn({vcol:!0,live:1}),go(Yf),ni=t0(new Oe(t,Yf)),ni.visible=!1,Ze.add(ni),s0=gT(),ni.add(s0);for(let o=0;o<2;o++){let l=t0(Zf());t0(l.head),l.visible=!1,Ze.add(l),$c.push(l)}for(let o=0;o<2;o++){let l=Zf();l.visible=!1,l.frustumCulled=!1,Ze.add(l),Qc.push(l)}}var Ux=-1,n0=[.37,.335,.32],i0=.045,kx=da(),r0=da(),bl=da(),Fx=new Mt,mo=da(),Jf=da(0,1,0),vT=[[.04,-.026,-.047],[.04,-.012,-.05]],xT=[.018,-.033,-.062];function Vx(n){let e=xe.bare||xe.whole;s0.visible=!!xe.bare,ni.visible=xe.on||xe.k>.02,xe.k+=((xe.on?1:0)-xe.k)*(1-mT(-n*5));for(let t of $c)t.visible=!1;if(ni.visible){ni.material=ke.bare.value?Yf:zx;for(let t of $c)t.material=t.head.material=ni.material;if(xe.hold?.(),xe.open+(e?2:0)!==Ux){Ux=xe.open+(e?2:0);let t=e?2:0,i=ni.geometry.attributes.position,r=ni.geometry.attributes.normal,s=xe.open*xe.open*(3-2*xe.open);for(let a=0;a<i.array.length;a++)i.array[a]=po[t][a]+(a0[t][a]-po[t][a])*s,r.array[a]=po[1][a]+(a0[1][a]-po[1][a])*s;i.needsUpdate=r.needsUpdate=!0}bl.copy(xe.arm).normalize(),r0.copy(xe.up).addScaledVector(bl,-xe.up.dot(bl)).normalize(),kx.crossVectors(r0,bl),Fx.makeBasis(kx,r0,bl),ni.quaternion.setFromRotationMatrix(Fx),ni.position.copy(xe.at).addScaledVector(bl,xe.hold?0:(1-xe.k)*.3),ni.updateMatrixWorld(),$c.forEach((t,i)=>{if(!xe.show[i])return;if(t.visible=!0,xe.open>.5){t.position.copy(mo.set(...xT)).applyMatrix4(ni.matrixWorld),t.quaternion.setFromUnitVectors(Jf,mo.set(-.9,0,-.42).normalize().transformDirection(ni.matrixWorld));return}let r=mo.set(1,(xe.hold?.48:.1)*(i?1:-1),-.12).normalize().transformDirection(ni.matrixWorld).clone();t.quaternion.setFromUnitVectors(Jf,r),t.position.copy(mo.set(...vT[i])).applyMatrix4(ni.matrixWorld).addScaledVector(r,-.03+.016+(xe.hold&&!i?.009:0)+.034*xe.pull[i])})}}var ds=n=>$c[n].head.localToWorld(mo.set(0,.042,0)).clone(),Sl=[1.585,.7735,.545],Hx=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(Jf,mo.set(wl(r),0,Kc(r)))};function dr(n){for(let e of Qc)e.visible=!1;n==="desk"&&Hx(Qc[0],...Sl,2.2)}function Gx(n,e){let t=Qc[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(Jf,mo.copy(e).normalize())}function $f(n,e,t,i,r=0){for(let s=0;s<2;s++){let a=Qc[s];a.visible=s<n,s<n&&Hx(a,-.022+(n>1?s?.02:-.018:0),.0016,e+(t-e)*i,1.35+(s?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:Yt,min:zr,max:Br,exp:Tl,hypot:yo,PI:Al,floor:_I}=Math,ht={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){},retryCall(){}},He=n=>{try{navigator.vibrate?.(n)}catch{}},u0=j(0,1,0),f0={sx:.2,sy:-.42,sz:-.3},pi=0;function Yn(n,e,t,i=.55,r=u0){pn(()=>({at:n,up:r}),e,t),pi=fe.now+i}var Ti=(n=.12)=>{pi=fe.now+n};async function ri(n){_.hunt&&n==="d42"&&S.at!=="d43"&&(n="d43");let e=dt[S.at].out,t=dt[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(S.at)&&!await ri("d44")||n!=="open"&&!await ri("open"))||t&&!e&&!["door","open"].includes(S.at)&&!await ri("open"))return!1;M.held&&!["desk","dial"].includes(n)&&Vs(),_.lifted&&g0(),S.at!==n&&((dt[n].stand||dt[S.at].stand)&&X("cloth",{g:.25}),Vn(),ht.look(n));let i=await yt(n);return i&&e&&n==="open"&&S.at==="open"&&_.phase==="night"&&ht.returned(),i&&n==="book"&&S.at==="book"&&_.phase==="night"&&ht.page($e.top),i}var yT=n=>!n.at||n.at.includes(S.at)&&S.t>.8;function Fr(){M.held||(M.held=!0,M.liftedAt=fe.now,M.hangAsk=0,M.ring=0,X("pick",{at:[1.72,.9,.25],g:.8}),He(12),pn(()=>({at:j(.012,.012,.022).applyQuaternion(ee.receiver.quaternion).add(ee.receiver.position),up:j(1,.3,.55).transformDirection(re.matrixWorld)}),"grip","m"),pi=1/0,ht.lift())}function Vs(){M.held&&(M.held=!1,fr(null),X("clack",{at:[1.72,.85,.25],g:.7}),Ti(.4),ht.hang())}function td(){return!M.held||fe.now-M.liftedAt<2.4?!1:_.talking&&!(fe.now<M.hangAsk)?(M.hangAsk=fe.now+3.2,fi("Tap once more to hang up",3),!1):(Gt(),Vs(),!0)}var ms=null,rh=n=>Za(n)+.24;function _T(n,e){return ms={i:n,turn:0,full:!1,back:!1,last:0},pi=1/0,pn(()=>({at:Xm(n,M.dial),up:j(0,1,.3),...f0}),"point","i"),{move(t,i){let{a:r,r:s}=Wc(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));Zx(Et(ms.turn+a,0,rh(n)))}e=r},up(t){if(t.cancelled)ms.full=!1;else if(!t.moved){ms.auto=!0;return}ms.back=!0,Ti(.2)}}}function Zx(n){let e=ms;e.turn=n,M.dial=n,Yt(n-e.last)>.13&&(e.last=n,X("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>rh(e.i)-.07&&(e.full=!0,X("tap",{at:[1.71,.85,.33],g:.9}),He(10))}function bT(n){let e=ms;if(e&&(e.auto&&(Zx(zr(rh(e.i),e.turn+n*7)),e.full&&e.turn>=rh(e.i)-.001&&(e.auto=!1,e.back=!0,Ti(.1))),e.back&&(e.turn=Br(0,e.turn-n*5.6),M.dial=e.turn,Yt(e.turn-e.last)>.24&&(e.last=e.turn,X("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;ms=null,e.full&&ht.digit(t)}}var Or=Om[0],gs=Om[1],Bs=n=>({x:650,y:Ns(n)-12}),xo=n=>{let e=no(n,1,$e.y+.015);return e&&{u:(e.x-$e.x)/$e.w+.5,v:(e.z-$e.z)/$e.h+.5,p:e}},Zi={base:null,page:null,ticks:[],smudge:0,seven:0,thumb:0},Jx=()=>Ce.stroke||{tilt:0,hold:.3},jc=628,eh=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sa"+n))||0;function d0(){let n=innerWidth>innerHeight,e=Math.tan(Lm()*Al/360),t=$e.w/Or,i,r,s,a;if(n)i=.54,a=0,r=zr(Br(innerWidth*.32,150+eh("l")),innerWidth-748*i-eh("r")),s=innerHeight-24-eh("b"),document.documentElement.style.setProperty("--margin",r+"px");else{let d=62+eh("t"),p=innerHeight-88-eh("b");i=zr(innerWidth/668,(p-d)/850),a=384,r=innerWidth/2,s=p-.35*Br(0,p-d-860*i)}let o=1.351,l=j(0,-Math.sin(o),-Math.cos(o)),c=j(0,Math.cos(o),-Math.sin(o)),u=t*innerHeight/(2*e*i),f=l.clone().addScaledVector(j(1,0,0),(r/innerWidth*2-1)*e*re.aspect).addScaledVector(c,(1-2*s/innerHeight)*e),h=us(a/Or,898/gs).addScaledVector(f,-u);dt.decide={p:h.toArray(),at:h.clone().add(l).toArray(),look:[.05,.06,.05]}}var wT=(n=1.2)=>(d0(),yt("decide",n));function p0(){S.at==="decide"&&(d0(),S.p.set(...dt.decide.p),S.ox=S.oy=0,S.from&&S.from.b.copy(S.p))}function ed(n,e,t=0){let i=xo(qi(n,e));if(!i)return"";let r=(c,u)=>io(us(c/Or,u/gs)),s=(c,u,f)=>yo(c.x-u.x,c.y-u.y)/f,a=s(r(600,jc),r(700,jc),100),o=s(r(650,jc-50),r(650,jc+50),100),l=i.u*Or;return Yt(i.v*gs-jc)*o>zr(24,62*o*.72)+t?"":l>650-Br(34,23/a)-t/a&&l<Or+6?"box":l>44&&l<482+t/a?"name":""}var ma={on:""};function o0(n){if(ma.on!==n)if(ma.on=n,va(),n){let e=n==="box"?[654,624]:[470,634];nd(),Je.tu=e[0]/Or,Je.tv=e[1]/gs,Je.tup=.004}else sh()}var $x=()=>_.deciding&&!_.verdict||_.paradeChoice&&!_.morningAnswer;function ST(n){let e=ed(n.x0,n.y0),t=!!e;return t&&(o0(e),He(8),X("tap",{at:[1.46,.78,.45],g:.22,rate:1.4})),{move(i,r){t&&ed(i,r,9)!==e&&(t=!1,o0(""))},up(i){if(o0(""),!(!t||i?.cancelled||!$x())){if(_.paradeChoice)_.morningAnswer=e==="name"?"ask":"tick";else{_.verdict=e==="name"?"missing":"present";let r=Bs(5),s=io(us(r.x/Or,r.y/gs));Ce.stroke={tilt:+Et((i.x-s.x)/60,-.3,.3).toFixed(3),hold:+Et(fe.now-n.t0,.12,1.1).toFixed(2)}}He(18)}}}}var MT=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function m0(n,e=!1){let t=Zi;return t.base=ex([],e),t.total=n.every(i=>i),t.page=MT(t.base),t.ticks=n.slice(),t.smudge=t.seven=t.thumb=0,t.drops=[],va(),t.page}function va(n=-1,e=1){let t=Zi,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),(_.deciding||_.paradeChoice)&&(i.save(),i.fillStyle=ma.on==="name"?"rgba(120,34,12,.42)":"rgba(172,65,20,.15)",i.fillRect(102,599,400,56),ma.on==="name"&&(i.fillStyle="#5d1a0e",i.fillRect(122,650,346,5)),ma.on==="box"&&(i.fillStyle="rgba(120,34,12,.42)",i.fillRect(617,600,66,55)),i.strokeStyle=ma.on==="box"?"#5d1a0e":"#872f1b",i.lineWidth=ma.on==="box"?8:4,i.strokeRect(617,600,66,55),i.restore()),_.secondMark&&pl(i,578,Bs(5).y,_.secondMark,"#342b26"),_.phase==="roll"&&_.verdict==="missing"&&pt(i,"MISSING",476,638,25,"form","#84291f"),t.ticks.forEach((s,a)=>{if(s||a===n){let o=Bs(a);pl(i,o.x,o.y,a===n?e:1,void 0,1,a===5&&_.phase!=="last"?Jx().tilt:0)}}),t.thumb&&Qv(i,462,878,t.thumb),t.smudge&&!t.ticks[5]){let s=Bs(5);pl(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&pl(i,s.x,s.y)}t.total&&(pt(i,"8",440,904,54,"lee","#1b2450"),t.seven||pt(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(t.total&&Kv(i,432,886,44,"#3a3836",5),pt(i,"7",486,904,54,"lee","#3a3836"),pt(i,"1",658,904,50,"lee","#3a3836"));for(let[s,a,o]of t.drops||[]){let l=i.createRadialGradient(s,a,1,s,a,o*1.5);l.addColorStop(0,"rgba(46,50,72,.34)"),l.addColorStop(.7,"rgba(70,60,48,.30)"),l.addColorStop(.86,"rgba(60,48,34,.46)"),l.addColorStop(1,"rgba(70,58,40,0)"),i.fillStyle=l,i.beginPath(),i.ellipse(s,a,o*1.5,o*1.35,.3,0,7),i.fill()}let r=$e.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var jf=j(.8,.46,.6).normalize();function Kx(n,e,t=.002,i=!1){let r=us(n,e,t);return i?to(r.clone().addScaledVector(jf,.1695),jf.clone().negate()):to(r,jf),r}var Je={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function nd(n=!0){Je.on=n,n?(Je.lay=!1,pn(()=>({at:Je.p.clone().addScaledVector(jf,Je.rub?.07:.06),up:j(-.45,1,.25),...f0}),"pinch","i"),pi=1/0):Ti(0)}function sh(){Je.on=!1,Je.lay=!0,Ti(0)}var ih=null;function TT(){let n=_.phase==="night"&&!_.busy&&!_.corrected&&S.at==="book"&&S.t>=1&&$e.top===1&&$e.sheets[1]?.f<.05&&(_.reveal||_.read.has("faizal"))&&!di?.h&&!ii;if(n&&!Je.on){let e=Bs(5);Je.offer=Je.rub=!0,Je.tu=e.x/Or+.02,Je.tv=e.y/gs+.03,Je.tup=.012,nd()}else!n&&Je.offer&&(Je.offer=!1,di?.h?_.rubbing||(Je.on=Je.rub=!1,Je.lay=!0):(Je.rub=!1,sh()))}function AT(n){ih={i:n,k:0},X("tick",{at:[1.46,.78,.45],g:.8})}function ET(n){ii?.alone&&(S.at==="book"&&$e.top===1?jx(n):id()),TT();let e=1-Tl(-n*13);if(Je.u+=(Je.tu-Je.u)*e,Je.v+=(Je.tv-Je.v)*e,Je.up+=(Je.tup-Je.up)*e,ih){let t=ih;t.k=zr(1,t.k+n*2.6);let i=Bs(t.i),r=zr(1,t.k*2.6),s=Br(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),o=i.y-2+20*r-46*s;Je.u=Je.tu=a/Or,Je.v=Je.tv=o/gs,Je.up=6e-4,Je.tup=6e-4,va(t.i,t.k),t.k===1&&(Zi.ticks[t.i]=1,va(),ih=null,Je.tup=.018)}if(Je.on)Je.p=Kx(Je.u,Je.v,Je.up,Je.rub);else if(Je.lay){let t=$e.sheets[$e.top];t&&t.canvas===Zi.page&&t.f<.05?to(us(S.at==="decide"?.915:.93,.86,.005),j(-.04,.012,-1)):to(us(1.1,.86,-.012),j(.06,.01,-1))}else to(null,u0,!1)}var ii=null;function RT(n){let e=n.x0,t=n.y0,i=fe.now,r=0,s=null,a=Bs(5),o={u:a.x/Or,v:a.y/gs};return Je.offer=!1,ii={at:{...o},home:o,begun:!1,sound:0,alone:!1},_.rubbing=Je.rub=!0,nd(),Je.tup=.001,Je.tu=o.u,Je.tv=o.v,{step(l){!s&&(ii?.begun||fe.now-i>.4)&&jx(l)},move(l,c){if(s)return s.move(l,c);if(!ii)return;let u=xo(qi(l,c)),f=yo(l-e,c-t);if(e=l,t=c,r+=f,!u)return;let h=Yt(u.u-o.u)>.15||Yt(u.v-o.v)>.075;if(h&&!ii.begun)return ii=null,_.rubbing=Je.rub=!1,sh(),s=ey(n),s.move(l,c);ii.at.u=Et(u.u,o.u-.05,o.u+.05),ii.at.v=Et(u.v,o.v-.03,o.v+.03),!h&&(ii.begun||r+(_.scrubs||0)>(Yt(l-n.x0)>Yt(c-n.y0)?12:42))&&Qx(zr(f,40)/700)},up(l){if(s)return s.up(l);ii&&(ii.begun||(_.scrubs=(_.scrubs||0)+r,X("tap",{at:[1.46,.78,.47],g:.3}),ht.dab()),_.rub>.5&&!_.corrected&&!l?.cancelled?ii.alone=!0:id())}}}function id(){ii=null,_.rubbing=Je.rub=!1,_.corrected||sh()}function Qx(n){if(_.corrected||_.busy||_.phase!=="night")return;let e=ii;e.begun||(e.begun=!0,ht.pull("rub")),_.rub=zr(_.rubMax??1,_.rub+n),Zi.ticks[5]=0,Zi.smudge=Br(.1,_.rub),va(),fe.now>e.sound&&(e.sound=fe.now+.17,X("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),_.rub>=1&&(_.corrected=!0,id(),ht.rubbed())}function jx(n){let e=ii;if(!e)return;if(_.busy||_.phase!=="night"){id();return}let t=fe.now*15;Je.tu=e.at.u+.03*Math.sin(t),Je.tv=e.at.v+.012*Math.sin(t+.5),Qx(n*(e.alone?.36:.27))}function ey(n){let e=$e,t=e.sheets.length-1,i=0,r=null,s=!1,a=n.y0,o=xo(qi(n.x0,n.y0));return{step(){s||i||!o||e.top<2||_.phase!=="night"||S.at!=="book"||S.t<1||fe.now-n.t0<.3||(s=!0,He(8),Gt(),Wx(o.v),yt("reading",.45))},move(l,c){if(s){dt.reading.v=Et(dt.reading.v-(c-a)/innerHeight*.8,.16,.86),a=c,Wx(dt.reading.v),S.at==="reading"&&S.t>=1?S.p.set(...dt.reading.p):S.from&&S.from.b.set(...dt.reading.p);return}let u=(n.y0-c)/(innerHeight*.34);if(!i&&Yt(u)>.03){if(i=u>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,X("page",{at:[1.4,.78,.45],g:.55,rate:.95}),pn(()=>({at:us(.8,Et(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(Al*Et(r.f))),up:j(-.2,1,.2),...f0}),"pinch","i"),pi=1/0}r&&(r.to=i>0?Et(u):Et(1+u))},up(l){if(s){yt("book",.45);return}if(r){r.held=!1;let c=i>0?r.to:1-r.to;!l.cancelled&&c>.22?(eo(i),ht.page(e.top)):r.to=i>0?0:1,Ti(.1)}else if(!l.cancelled&&!l.moved&&!i){let c=xo(qi(l.x,l.y));c&&c.v>.55&&e.top<t?(eo(1),X("page",{at:[1.4,.78,.45],g:.55}),ht.page(e.top)):c&&c.v<.2&&e.top>1&&(eo(-1),X("page",{at:[1.4,.78,.45],g:.55}),ht.page(e.top))}}}}function Wx(n){let e=Math.tan(Lm()*Al/360),t=$e.w*(re.aspect>1?1.06:.86),i=Br(.13,t/(2*e*re.aspect)),r=us(re.aspect>1?.5:.46,n);dt.reading.v=n,dt.reading.p=[r.x,r.y+i,r.z+.012],dt.reading.at=r.toArray()}var vt=null,c0=new H,qx=new Bt;function nh(n){let e=bn[n];if(vt)return;vt={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},Ze.attach(e),vt.p1=e.position.clone(),vt.q1=e.quaternion.clone(),_.lifted=n,X("page",{g:.35,rate:1.25});let t=Ps[n].w,i=Ps[n].h,r=Math.tan(re.fov*Al/360);vt.d=Br(t/(2*r*re.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),pn(()=>({at:j(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:j(.5,.45,.7).transformDirection(re.matrixWorld)}),"pinch","t"),pi=1/0,ht.find(n)}function g0(){!vt||!vt.to||(vt.to=0,Ti(.05),X("page",{g:.25,rate:1.1}))}function CT(n){if(!vt)return;vt.k+=(vt.to-vt.k)*(1-Tl(-n*8));let e=gt(vt.k),t=vt.m;c0.set(0,.012+.002*Math.sin(fe.now*1.3),-vt.d).applyMatrix4(re.matrixWorld),qx.copy(re.quaternion),vt.to||(vt.parent.updateWorldMatrix(!0,!1),vt.p1.copy(vt.p0).applyMatrix4(vt.parent.matrixWorld),vt.parent.getWorldQuaternion(vt.q1),vt.q1.multiply(vt.q0)),t.position.lerpVectors(vt.p1,c0,e),t.quaternion.slerpQuaternions(vt.q1,qx,e),!vt.to&&vt.k<.02&&(vt.parent.add(t),t.position.copy(vt.p0),t.quaternion.copy(vt.q0),t.material.uniforms.probe.value.copy(vt.pr),vt=null,_.lifted=null)}var IT=(n,e)=>{let t=no(qi(n,e),2,.006);return t?j(Et(t.x,-.4,.42),Et(t.y,.5,1.95),.004):j(0,1.3,.004)};function PT(n){let e=IT(n.x0,n.y0),t=fe.now,i=!1,r=!1;return pn(()=>({at:e,up:u0,sx:.22,sy:-.34}),"fist","k"),pi=1/0,{step(){if(!i&&!r&&fe.now-t>.34){i=!0,_.pressing=!0,dt.press.p[0]=Et(e.x+.14,-.26,.3),dt.press.at[0]=Et(e.x-.12,-.45,.3);let s=j(Et(e.x,-.36,.3),Et(e.y,1.12,1.42),.032);pn(()=>({at:s,up:j(0,.25,1),arm:j(.42,-.75,.55)}),"palm","p"),X("cloth",{g:.3}),yt("press",.7),ht.press(!0)}},move(s,a,o,l){if(i)Pm(o*.5,l*.5);else if(yo(s-n.x0,a-n.y0)>22&&fe.now-t<.3)return r=!0,Vn(),"look"},up(s){r=!0,i?(_.pressing=!1,ht.press(!1),Ti(.05),S.at==="press"&&(_.choiceReady&&!_.opened&&!_.corrected?yt("choice",1.35):yt("door",.6))):S.at==="door"&&!s.cancelled&&(Lt.tap=1,X("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),M.rattle=Br(M.rattle,.12),He(14),Ti(.5),ht.knock(fe.now))}}}var LT=()=>j(-.385+M.bolt*.083,1.15,.058),Ml={at:[-.38,1.15,.05]};function DT(n){let e=no(qi(n.x0,n.y0),2,.05)?.x??0,t=M.bolt,i=M.bolt,r=M.bolt,s=0,a=M.bolt,o=fe.now;_.bolting=!0,pn(()=>({at:LT(),up:j(.1,1,.25)}),"pinch","i"),pi=1/0,X("bolt_move",{...Ml,g:.35,rate:1.2});let l=u=>{let f=M.bolt;M.bolt=u,Yt(u-r)>.16&&(r=u,X("bolt_move",{...Ml,g:.7,rate:.92+Math.random()*.16}),He(8)),(u===0&&f>0||u===1&&f<1)&&(X("bolt_clack",{...Ml,g:1}),He(22))},c=!1;return{step(u){if(c||!_.siege||!M.bolt||i>.97||fe.now-o<.15)return;let f=Br(0,M.bolt-.42*u);t-=M.bolt-f,l(f),a=f},move(u){Yt(u-n.x0)>6&&(c=!0);let f=no(qi(u,n.y0),2,.05);if(!f||!c)return;let h=t+(f.x-e)/.083*.82;!_.allowBolt&&h>.3&&(h=.3+(h-.3)*.16),h=Et(h,0,_.allowBolt?1:Br(.46,i)),s*(h-a)>0?a=h:Yt(h-a)>.07&&(s=Math.sign(h-a),a=h),l(h)},up(u){if(_.bolting=!1,Ti(.15),!c&&!u?.cancelled&&_.checkDoor&&!_.doorKnows&&!_.reveal&&fe.now-o<.34){X("knock_me",{...Ml,g:1}),He(14),M.rattle=.12,ht.knock(fe.now);return}!_.allowBolt&&c&&M.bolt>i&&!u?.cancelled&&(X("rattle",{...Ml,g:.6}),ht.locked("bolt"));let f=M.bolt,h=!_.allowBolt||u?.cancelled?f>.95&&_.allowBolt?1:0:f>.97?1:f<.1||s<=0?0:f>.4?1:0;h!==f&&(X("bolt_clack",{...Ml,g:.9}),He(18)),M.bolt=h,h||(M.creep=0),h===1&&i<.97&&ht.unbolt()}}}function NT(n){let e=0,t=!1,i=()=>{t||(t=!0,Ti(.25),He(10),ht.push())},r=()=>{$f(1,.3,.16,e)};return r(),pn(()=>({at:j(-.022,.012,.335-.14*e),up:j(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),pi=1/0,X("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(s,a){t||(e=Et((n.y0-a)/(innerHeight*.16)),e>=1&&i())},up(s){!t&&!s?.cancelled&&i()}}}function UT(){let n=fe.now,e=M.bolt>.9&&_.allowBolt,t=!1,i=0;pn(()=>({at:j(-.33,.995-.03*M.handle,.05),up:j(0,.5,1)}),"grip","m"),pi=1/0;let r=()=>{t||(t=!0,ht.open())};return{step(){t||(M.handle=zr(1,M.handle+.2),e?fe.now-n>.3&&r():fe.now>i&&(i=fe.now+1.1,M.rattle=.7,X("rattle",{at:[-.35,1,.04],g:.7}),He([10,40,10]),ht.locked()))},move(){},up(s){Ti(.3),e&&!s.cancelled&&r()}}}var ps=null,h0=.98;function ga(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=h0+(t-h0)*n.scale.x,n.scale.y=1+.1*Math.sin(e*Al),n===ee.ravicover&&kT(n.visible,e)}function kT(n,e){let t=ee.kitbag;t.position.y=M.bagY-(n?.1*(1-gt(Et(e*1.3))):0),n&&(t.visible=e>.08)}function FT(n){ps=null;let e=ee.ravishape.visible?ee.ravishape:ee.ravicover,t=0,i=!1;pn(()=>({at:j(2.38-1.2*t,.9-.12*t,2.42),up:j(0,1,0)}),"grip","m"),pi=1/0;let r=0,s=zr(170,innerHeight*.24);function a(){i=!0,Ti(.1),ga(e,0),ht.pull(e===ee.ravishape?"shape":"cover")}return{move(o,l){i||(t=Et(yo(o-n.x0,l-n.y0)/s),Yt(t-r)>.3&&(r=t,X("blanket",{at:[1.7,.8,2.5],g:.6})),ga(e,gt(t)*.9),t>=1&&a())},up(o){if(!i){if(!o?.cancelled&&t>=.6)return a();o?.cancelled||(ht.tug?.(),t<.3&&(t=.45,X("blanket",{at:[1.7,.8,2.5],g:.55}),ga(e,gt(t)*.9),He(9))),Ti(.1),ps={o:e,k:gt(t)*.9}}}}}var wn=(...n)=>e=>Ln(e,n),l0=new Bt,Kf=new H,Qf=new H,th=(n,e=.012)=>t=>{let i=bn[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(l0).invert(),Kf.copy(t.origin).sub(c0.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(l0),Qf.copy(t.direction).applyQuaternion(l0);let r=-Kf.z/Qf.z;if(!(r>0))return null;let s=Kf.x+Qf.x*r,a=Kf.y+Qf.y*r;return Yt(s)>=Ps[n].w/2+e||Yt(a)>=Ps[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},El=[["L",2.55,0,"kumar"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),OT=()=>_.phase==="night",Rt=()=>OT()&&!_.busy,ty=()=>Rt()&&M.door<.15,Xx=()=>ty()||_.morning===1&&M.door<.15,ny=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function zT(n,e,t){let i=n>=4,r="padlock"+n;if(dt[r]||(dt[r]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await ri(r)||!Rt())return;Yn(j(e,.99,t),"pinch","i",.54),X("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),He(14),ht.find("padlock"+n);let s=_.triedLocks||=new Set;if(s.add(n),s.size!==2||_.lockEcho||(_.lockEcho=!0,await k(1.3),!Rt()||S.at!==r||_.ringing||_.siege))return;let[a,o]=ny[[...s][0]];X("rattle",{at:[a,1,o],g:1.4,ref:3,rate:.87}),Jt("(The first padlock rattles again.)","",2.5,2)}async function BT(){if(!(!await ri("drawer")||!Rt())&&(Yn(j(1.72,.655,.69),"grip","m",.6),X("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),He([15,65,18]),ht.find("drawer"),S.shake=.12,Jt("(The drawer sticks.)","",1.6,2),await k(.82),!(!Rt()||S.at!=="drawer"||_.ringing||_.siege)&&!_.drawerEcho)){_.drawerEcho=!0;for(let n=0;n<2;n++)X("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await k(.4);Jt("(Two knocks from inside the drawer.)","",2.8,2)}}function VT(n){if(_.watch!=="drop")return null;let e=!1;return{move(){},step(){if(_.watch!=="drop"||n.moved||_.reported)return;let t=fe.now-n.t0;t>.32&&!e&&(e=!0,He(9),fi("Keep holding to report Ravi missing",1/0)),t>=.85&&(_.reported=!0,He(24))},up(){_.watch!=="drop"||_.reported||(n.cancelled||n.moved||fe.now-n.t0>.32?ht.retryCall():Vs())}}}var HT=()=>[.125,.055,-.05].map(n=>xe.at.clone().addScaledVector(xe.arm,-n)),GT=(n,e)=>{let t=HT();return Gc(n,e,t)<Et(Hc(t[1],.062),38,88)};function WT(){pi=1/0,pn(()=>({at:xe.at.clone().addScaledVector(xe.arm,-.1).addScaledVector(xe.up,.01),up:j(.6,.6,.6),sx:.12,sy:-.3,sz:.06}),"grip","i")}var vo=[{id:"drawer",when:Rt,hit:wn(1.72,.65,.675,.43,.13,.055),tap:BT},...ny.map(([n,e],t)=>({id:"padlock"+t,when:Rt,hit:wn(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>zT(t,n,e)})),{id:"checkHand",exact:!0,when:()=>_.checkHand,hit:(n,e,t)=>Ce.assist||GT(e,t)?.001:null,grab:()=>(_.openingHand=!0,WT(),He(9),{move(){},up(n){Ce.assist&&!n.cancelled||(_.openingHand=!1,Ti(.2))}})},{id:"offHand",when:()=>_.checkHand,hit:()=>.002,tap(){}},{id:"answerLee",when:()=>_.answerNow,hit:()=>0,tap:()=>{_.triedAnswer=!0,_.answerNow=!1,He(12)}},{id:"watchPhone",when:()=>_.watch==="lift"||_.watch==="drop",hit:wn(1.72,.87,.26,.36,.28,.34),grab:VT,tap:()=>{_.watch==="lift"&&Fr()}},{id:"tapping",when:()=>_.tapping&&M.held,hit:()=>.001,grab:n=>{let e=!1;return{move(){},step(){!e&&_.tapping&&_.taps.length<3&&M.held&&fe.now-n.t0>=.8&&(e=!0,He(18),Vs())},up(t){e||t.cancelled||t.moved||!_.tapping||!M.held||_.taps.length>=3||(Lt.tap=.8,X("tap",{via:"phone",g:1.6,rate:.8}),He(12),ht.tapped(fe.now),fi(["","Two more taps","One more tap","Listen"][_.taps.length],1/0))}}}},{id:"match",when:()=>Rt()&&_.phase==="night"&&_.match==="desk"&&(_.tested||["desk","book","dial"].includes(S.at)),hit:n=>Ln(n,[Sl[0],Sl[1],Sl[2]+.01,.085,.04,.075])&&.01,tap:async()=>{!["desk","book","dial"].includes(S.at)&&!await ri("desk")||_.opened||_.reveal||_.match!=="desk"||(Yn(j(...Sl),"pinch","i",.5,j(.3,1,.2)),ht.take())}},{id:"push",when:()=>Rt()&&_.match==="pocket",at:["gap"],hit:()=>.001,grab:NT},{id:"title",when:()=>_.phase==="title",hit:()=>0,tap:()=>ht.title()},{id:"putback",when:()=>vt&&vt.to,hit:()=>0,tap:g0},{id:"decision",exact:!0,when:$x,at:["decide"],hit:(n,e,t)=>ed(e,t)?.001:null,grab:ST},{id:"tick",when:()=>_.phase==="roll"||_.phase==="last"&&S.at==="book",at:["book"],hit:n=>{let e=xo(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*gs+12-Ns(0))/62);return t<0||t>7||e.v<.26?null:(vo.row=t,.01)},tap:()=>ht.tick(vo.row)},{id:"rub",when:()=>_.phase==="night"&&Rt()&&!_.corrected&&$e.sheets[$e.top]?.canvas===Zi.page&&$e.sheets[$e.top].f<.05,at:["book"],hit:n=>{let e=xo(n),t=Bs(5);return e&&Yt(e.u-t.x/Or)<.12&&Yt(e.v-t.y/gs)<.052?.01:null},grab:RT},{id:"page",when:()=>Rt()&&_.phase!=="last",at:["book"],hit:wn(1.4,.78,.475,.26,.04,.36),grab:ey},{id:"book",when:()=>Rt()&&S.at!=="book",hit:n=>S.at==="choice"?Ln(n,[1.39,.78,.48,.62,.36,.52]):Ln(n,[1.4,.78,.475,.26,.05,.36]),go:"book"},{id:"dial",when:()=>(Rt()||_.watch==="dial")&&!ms&&!(_.ringing&&!M.held),at:["dial"],hit:n=>{let{r:e}=Wc(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=Wc(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Yt(e.a-Za(r));s=zr(s,Yt(s-2*Al)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(M.held||Fr(),_T(t,e.a))}},{id:"phone",when:Rt,hit:wn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(M.held){td();return}if(He(8),S.at==="dial"||_.ringing&&S.at==="desk")Fr();else{let n=_.ringing;await ri(n?"desk":"dial")&&(n||_.ringing)&&Fr()}}},{id:"torch",when:()=>Rt()&&!M.torch,hit:wn(1.94,.77,.48,.17,.12,.22),tap:async()=>{S.at!=="desk"&&S.at!=="dial"&&!await ri("desk")||(M.torch=!0,M.torchOn=!0,X("torch",{g:.7}),X("cloth",{g:.3}),He(12),ht.find("torch"))}},{id:"leaf",when:()=>Rt()&&M.doorTo>.5&&M.door>.7,at:["open","door"],hit:wn(.43,1.03,.45,.12,2.02,.92),tap:()=>{Yn(j(.4,1,.8),"palm","p",.5),ht.shut()}},{id:"follow",at:["hall"],when:()=>Rt()&&_.hunt?.state==="lure",hit:n=>Ln(n,[_.hunt.x,1,-1.15,1.4,2.4,1.55]),go:"d43"},{id:"out",when:()=>Rt()&&M.door>.7,at:["open","door"],hit:wn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>Rt()&&M.door>.7&&dt[S.at].out,hit:wn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:Rt,at:["d"+n],hit:th("p_str"+n,.02),tap:()=>{let e=bn["p_str"+n].position;Yn(j(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),X("tap",{at:[e.x,e.y,e.z],g:.4}),ht.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>Rt()&&dt[S.at].out,hit:wn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(S.at!=="d"+n){ri("d"+n);return}let e=dt[S.at].at[0]+.5;Yn(j(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)X("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});ht.other(n)}})),{id:"bolt",when:Xx,at:["door"],hit:n=>{let e=Ln(n,[-.385+M.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:DT},{id:"handle",when:Xx,at:["door"],hit:n=>{let e=Ln(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:UT},{id:"switch",when:Rt,at:["door","lockRavi","orders"],hit:wn(-.66,1.32,.02,.13,.17,.06),tap:()=>{Yn(j(-.65,1.32,.035),"point","i",.5),X("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),ht.switch()}},{id:"gap",when:ty,at:["door"],hit:wn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:Rt,at:["door"],hit:n=>M.door<.1?Ln(n,[0,1.15,0,.92,1.8,.03]):null,grab:PT},{id:"knockout",when:()=>_.shutOut,hit:n=>Ln(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=j(Et(qi(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);Yn(e,"fist","k",.5),X("knock_me",{at:[e.x,1.3,-.1],g:1}),M.rattle=.12,He(14),ht.knock(fe.now)}},{id:"door",when:()=>Rt()&&S.at!=="door"&&!dt[S.at].out&&M.door<.7,hit:wn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>Rt()&&!["door","open"].includes(S.at)&&!dt[S.at].out&&M.door>.7,hit:wn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>Rt()&&!M.held,at:["desk","dial"],hit:th("p_card",.012),tap:()=>nh("p_card")},{id:"lever",when:Rt,at:["desk","dial"],hit:wn(1.575,1.66,.02,.12,.26,.08),tap:()=>{X("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),He(8),ht.lever()}},{id:"orders",when:Rt,hit:wn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_note","p_photo"].map(n=>({id:n,when:()=>Rt()&&Yt(M.lockRavi)>1,at:["lockRavi"],hit:th(n,.026),tap:()=>nh(n)})),{id:"p_birthday",when:()=>Rt()&&Yt(M.lockRavi)>1,at:["lockRavi"],hit:th("p_birthday",.03),tap:()=>nh("p_birthday")},{id:"p_cig",when:()=>Rt()&&Yt(M.lockLee)>1,at:["lockLee"],hit:th("p_cig",.03),tap:()=>nh("p_cig")},{id:"boots",when:()=>Rt()&&Yt(M.lockLee)>1,at:["lockLee","low"],hit:wn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{S.at!=="low"&&!await ri("low")||(Yn(j(-1.52,.2,.46),"point","i",.9),X("drip",{at:[-1.5,.2,.4],g:.8}),ht.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:Rt,hit:wn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(S.at!==n){let t=!["lockRavi","lockLee","low"].includes(S.at);if(!await ri(n))return;if(Yt(M[n+"To"])>1||t&&_.found.size<1){n==="lockRavi"&&Yt(M.lockRaviTo)>1&&wt(-.76,1.27,.5,.9);return}}Yt(M[n+"To"])<1?qT(n,e):n==="lockRavi"&&(X("page",{g:.25}),wt(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>Rt()&&!_.bare,at:["bed"],hit:wn(1.95,.68,2.55,1.95,.6,1),grab:FT},{id:"bedRavi",when:Rt,hit:wn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...El.map(n=>({id:"sleep",when:Rt,hit:wn(...n.box),tap:async()=>{yo(re.position.x-n.at[0],re.position.z-n.at[2])>2.9?await ri(n.at[2]>4?"aisle":"bed")&&wt(...n.at):ht.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:Rt,hit:wn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],xa=n=>vo.unshift(...n),v0=n=>{let e=new Set(n);for(let t=vo.length;t--;)e.has(vo[t].id)||vo.splice(t,1)};function qT(n,e){let t=Yt(M[n+"To"])<1;M[n+"To"]=t?2.6*(M.lockSign||1):0,Yn(j(e+.22,1.15,.56),"pinch","i",.5),X(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),He(12),t&&(ht.find(n),n==="lockRavi"&&wt(-.76,1.27,.5,.9))}var XT=["door","lockRavi","third","him","aisle","window","desk"];function YT(n,e){let t=no(qi(n,e),1,0);if(t&&dt[S.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Yt(t.x)>2.9)return null;let i=null,r=9;for(let s of XT){let a=yo(dt[s].p[0]-t.x,dt[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var ZT=new Set(["follow","in","count42","count43","count44","d42","d43","knockout","putback"]);function iy(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=qi(n+r,e+s);for(let l of vo){if(l.exact&&(r||s)||_.phase==="night"&&dt[S.at].out&&!ZT.has(l.id)||l.when&&!l.when()||l.at&&!yT(l))continue;let c=l.hit(o,n+r,e+s);c==null||c!==c||c+a<i&&(i=c+a,t=l)}if(t&&!r&&!s)break}return t}function Yx(n){M.held&&!td()||ri(n)}var di=null;function x0(n,e,t,i){if(ht.any(),di){if(!i)return;_o(di.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:fe.now,moved:!1,h:null,target:null,trip:S.trip};if(di=r,M.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(S.at)){r.target={tap(){M.torchOn=!M.torchOn,X("torch",{g:.6,rate:M.torchOn?1:.92}),He(8)}};return}r.target=iy(e,t),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function y0(n,e,t){let i=di;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,yo(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&_.phase!=="title"&&(S.grab=!0,Pm(r,s))}function _0(n){let e=di;if(!e||e.id!==n)return;if(di=null,S.grab=!1,!e.moved&&!e.h&&!_.opened&&["d42","d43"].includes(S.at)&&(_.hunt?.calls||_.hunt?.state==="retreat"||fe.now<_.backBy)&&!e.target?.id?.startsWith("count")){ri("open");return}if(e.h){e.h.up(e);return}if(e.trip!==S.trip)return;if(e.moved){let i=dt[S.at].up;i&&S.t>=1&&Rt()&&Yt(e.x-e.x0)>innerWidth*.3&&Yt(e.x-e.x0)>Yt(e.y-e.y0)*1.3&&Yx(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==S.at&&ri(t.go);else if(Rt()){let i=YT(e.x,e.y),r=dt[S.at].up;r?Yx(r):M.held?td():i&&i!==S.at&&ri(i)}}}var _o=n=>{if(di&&(n==null||n===di.id)){let e=di;di=null,S.grab=!1,e.cancelled=!0,e.h?.up(e)}};function b0(n){di?.h&&di.trip!==S.trip&&_o(),di?.h?.step?.(n),bT(n),ET(n),CT(n),M.handle>.01&&(M.handle*=Tl(-n*5)),ps&&(ps.k*=Tl(-n*7),ga(ps.o,ps.k),ps.k<.01&&(ga(ps.o,0),ps=null)),M.boltTurn=(M.boltTurn||0)+((_.bolting?.5:0)-(M.boltTurn||0))*(1-Tl(-n*12)),Dn.muffle+=((_.pressing?1:S.at==="gap"?.7:S.at==="door"?.25:0)-Dn.muffle)*(1-Tl(-n*6)),Dn.inside=gt(Yt(M.door)/1.2),fe.now>pi&&(Vn(),pi=1/0)}function rd(){di=null,ma.on="",ms=null,ih=null,ps=null,pi=0,dr(""),Je.on=Je.lay=Je.rub=Je.offer=!1,ii=null,M.dial=0,vt&&(vt.m.material.uniforms.probe.value.copy(vt.pr),vt.parent.add(vt.m),vt.m.position.copy(vt.p0),vt.m.quaternion.copy(vt.q0),vt=null),_.lifted=null,Vn(),M.held=!1}var Sn=(...n)=>new H(...n),sd={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},ad={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function T0([n,e,t,i]){let r=Sn(...t).normalize(),s=Sn(...i).cross(r).normalize(),a=r.clone().cross(s);return{origin:Sn(...n),pivot:Sn(...e),axes:new ct().set(r.x,s.x,a.x,r.y,s.y,a.y,r.z,s.z,a.z)}}var Ai=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function JT(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),r=new Map,s=l=>{for(;i[l]!==l;)l=i[l]=i[i[l]];return l};for(let l=0;l<e.count;l++){let c=Math.round(e.getX(l)*1e4)+","+Math.round(e.getY(l)*1e4)+","+Math.round(e.getZ(l)*1e4);r.has(c)||r.set(c,l),i[l]=r.get(c)}for(let l=0;l<t.length;l+=3){let c=s(t[l]);i[s(t[l+1])]=c,i[s(t[l+2])]=c}let a=new Map;for(let l=0;l<e.count;l++){let c=s(l);a.has(c)||a.set(c,{count:0,at:Sn()});let u=a.get(c);u.count++,u.at.add(Sn().fromBufferAttribute(e,l))}for(let l of a.values())l.at.divideScalar(l.count);let o=[...a.values()].sort((l,c)=>c.count-l.count);return{at:l=>a.get(s(l)),cloth:o[0],head:o[1]}}var ry={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},S0=Sn(0,1,0);function $T(n,e){let[t,i,r]=ry[e],s=Sn(...t),a=i*Math.PI/180,o=p=>p.clone().sub(s).applyAxisAngle(S0,-a);if(e==="slump")return o;let l=[],c=[],u=[],f=[];for(let p of[-1,1]){let x=l.length/3;for(let m=0;m<=6;m++)for(let g=0;g<=6;g++){let b=m/6,C=g/6,T=p*(.01+.049*b+C*(.052-.018*b)),I=.032*b-.062*C*(1-b)-.018*C*b,R=r-.076*b*b+.011*Math.sin(C*Math.PI)-.014*C*b+.002,v=Sn(T,I,R).applyAxisAngle(S0,a).add(s);if(l.push(...v.toArray()),c.push(C,b),f.push(T,I,R,4),m&&g){let E=x+m*7+g;u.push(E-8,E-7,E,E-8,E,E-1)}}}let h=new Ci;h.setAttribute("position",new zt(new Float32Array(l),3)),h.setAttribute("uv",new zt(new Float32Array(c),2)),h.setAttribute("prop",new zt(new Float32Array(l.length/3*4),4)),h.setAttribute("anatomy",new zt(new Float32Array(f),4)),h.setIndex(u),h.computeVertexNormals();let d=new Oe(h,n.material);return d.name="folded collar",d.layers.mask=n.layers.mask,n.add(d),o}var KT=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:Sn(...n),x:Sn(...e),y:Sn(...t),z:Sn(...e).cross(Sn(...t)).normalize()}));function QT(n,e,t){let{c:i,x:r,y:s,z:a}=KT[e],o=n.clone().sub(i),l=o.dot(s),c=Ai(-.006,.075,o.dot(r)),u=t*c*(e?1:.16+.84*Ai(.012,.043,l));n.addScaledVector(a,-.034*u).addScaledVector(r,-.021*u).addScaledVector(s,-.26*l*c);let f=(1-Ai(-.061,-.034,l))*(1-Ai(-.01,.013,o.dot(r)));n.addScaledVector(s,.023*f*t).addScaledVector(r,.012*f*t)}var M0=new WeakMap;function A0(n,e,t,i){let{geometry:r,material:s}=n,a=r.attributes.position;if(M0.has(r))throw Error("Use makeRecruit for a second character");M0.set(r,{pose:e,positions:a.array.slice()});let{origin:o,axes:l}=T0(ad[e]),c=l.clone().transpose(),u=$T(n,e),f=JT(r),h=new Float32Array(a.count*4),d=Sn(),p=Sn(),x=Sn();for(let m=0;m<a.count;m++){d.fromBufferAttribute(a,m),p.copy(d).sub(o).applyMatrix3(c);let{x:g,y:b,z:C}=p,T=Math.abs(g),I=f.at(m),R=0;if(I===f.head){R=1;let v=Ai(.04,.096,-b),E=Ai(-.068,.008,C),z=1-Ai(.009,.023,T),N=v*(1-Ai(.012,.048,T)),B=(t.jaw-1)*v+(t.cheek-1)*(1-Ai(.015,.062,Math.abs(b+.033)));x.set(g*B,-t.chin*N,t.chin*N+(t.nose-1)*Math.max(0,C-.018)*z*(1-Ai(.03,.05,Math.abs(b+.032)))+t.brow*(1-Ai(.006,.021,Math.abs(b-.02)))),d.addScaledVector(x.applyMatrix3(l),E*Ai(-.142,-.112,b))}else if(I===f.cloth){R=2,p.copy(u(d));let v=(1-Ai(.12,.22,Math.abs(p.y+.09)))*(1-Ai(.16,.25,Math.abs(p.x)))*(1-Ai(.13,.21,p.z)),E=.0028*Math.sin(162*p.y+19*p.x+1.5*Math.sin(44*p.x));x.set(p.x*(t.build-1),0,E),d.addScaledVector(x.applyAxisAngle(S0,ry[e][1]*Math.PI/180),v)}else e==="sit"&&I.count>550&&I.at.z>.32?(R=5,QT(d,I.at.y<.3?1:0,t.fingerCurl)):I.count>500&&I.count<1300&&e!=="slump"?R=5:I.count<100&&Math.abs(b)<.042&&T<.068&&C>-.02&&(R=3,x.copy(I.at).sub(o).applyMatrix3(c).y>.014&&d.addScaledVector(x.set(0,0,-.022).applyMatrix3(l),1));a.setXYZ(m,d.x,d.y,d.z),h.set([p.x,p.y,p.z,R],4*m)}a.needsUpdate=!0,r.computeBoundingSphere(),r.setAttribute("anatomy",new zt(h,4)),s.defines.RECRUIT=1,Object.assign(s.uniforms,{portrait:{value:i},eyeMap:{value:Sn(...t.eyes)},mouthMap:{value:Sn(...t.mouth)},complexion:{value:Sn(...t.skin)},crop:{value:Sn(...t.hair)},hairline:{value:t.hairline},fabric:{value:Sn(...t.shirt)}}),s.needsUpdate=!0}function sy(n,e={},t=n.material.uniforms.portrait?.value){let i=M0.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let r=n.geometry.clone();r.attributes.position.array.set(i.positions),r.setDrawRange(0,r.index.count);let s=n.material,a=new s.constructor({glslVersion:s.glslVersion,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,defines:{...s.defines},side:s.side,uniforms:{...s.uniforms}});for(let l of["gaze","gesture","focus","expression","offer"])a.uniforms[l]&&(a.uniforms[l]={value:new Float32Array(a.uniforms[l].value.length)});a.uniforms.probe={value:s.uniforms.probe.value.clone()},a.uniforms.gain={value:s.uniforms.gain.value};let o=new Oe(r,a);return o.layers.mask=n.layers.mask,o.position.copy(n.position),o.quaternion.copy(n.quaternion),A0(o,i.pose,{...sd,...e},t),o}var Hs=(n=0,e=0,t=0)=>new H(n,e,t),od=()=>new Bt;function ay(n){let e=n.map(L=>L[0]),t=Object.fromEntries(e.map((L,O)=>[L,O])),i=n.map(L=>L[1]),r=n.map(L=>Hs(L[2],L[3],L[4])),s=e.map(od),a=r.map(L=>L.clone()),o=new Float32Array(e.length*16),l=Hs(),c=Hs(),u=Hs(),f=Hs(),h=od(),d=od(),p=new Mt,x=new $r,m=(L,O)=>r[t[L]].distanceTo(r[t[O]]),g={},b={L:!1,R:!1};for(let L of"LR"){let O=r[t["hand"+L]],W=r[t["idxa"+L]],$=r[t["fina"+L]],q=W.clone().add($).multiplyScalar(.5).sub(O).normalize(),ie=W.clone().sub($);ie.addScaledVector(q,-ie.dot(q)).normalize();let G=Hs().crossVectors(q,ie),oe=r[t["thub"+L]].clone().sub(O);G.dot(oe)<0&&G.negate();let ge=Hs().crossVectors(q,G).normalize();g[L]={curl:ge,inv:new Mt().makeBasis(ge,q,G).transpose()}}let C=L=>{let O=t[L],W=i[O];return W<0?a[O]:a[O].copy(r[O]).sub(r[W]).applyQuaternion(s[W]).add(a[W])},T=(L,O)=>(s[t[L]].copy(O),C(L)),I=L=>T(L,s[i[t[L]]]),R=(L,O,W,$)=>{u.copy(W).applyQuaternion(O),d.setFromUnitVectors(u,$),L.multiplyQuaternions(d,O)};function v(L,O,W,$,q,ie){l.copy($).sub(L);let G=l.length(),oe=(O+W)*.998;G>oe&&(G=oe),G<.05&&(G=.05),l.normalize();let ge=(O*O-W*W+G*G)/(2*G),Te=Math.sqrt(Math.max(0,O*O-ge*ge));return c.copy(q).addScaledVector(l,-q.dot(l)).normalize(),ie.copy(L).addScaledVector(l,ge).addScaledVector(c,Te),f.copy(L).addScaledVector(l,G)}let E={};for(let L of"LR")for(let[O,W]of[["thigh","shin"],["shin","foot"],["arm","fore"],["fore","hand"]])E[O+L]=r[t[W+L]].clone().sub(r[t[O+L]]).normalize();let z=Hs(),N=Hs(),B=[m("thighL","shinL"),m("shinL","footL")],K=[m("armL","foreL"),m("foreL","handL")];return{I:t,W:s,P:a,rest:r,out:o,away:b,place:C,set:T,follow:I,legs:B,arms:K,turn:(L=0,O=0,W=0,$="YXZ")=>od().setFromEuler(x.set(L,O,W,$)),leg(L,O,W,$){let q=C("thigh"+L);N.copy(v(q,B[0],B[1],O,$,z)),h.copy(s[t.hips]).slerp(W,.5),R(s[t["thigh"+L]],h,E["thigh"+L],l.copy(z).sub(q).normalize()),C("shin"+L),R(s[t["shin"+L]],h,E["shin"+L],l.copy(N).sub(a[t["shin"+L]]).normalize()),T("foot"+L,W),I("toe"+L)},arm(L,O,W){let $=C("arm"+L);N.copy(v($,K[0],K[1],O,W,z)),h.copy(s[t["clav"+L]]),R(s[t["arm"+L]],h,E["arm"+L],l.copy(z).sub($).normalize()),C("fore"+L),R(s[t["fore"+L]],s[t["arm"+L]],E["fore"+L],l.copy(N).sub(a[t["fore"+L]]).normalize()),s[t["twist"+L]].copy(s[t["fore"+L]]),C("twist"+L),s[t["hand"+L]].copy(s[t["fore"+L]]),C("hand"+L)},palm(L,O,W){let $=l.copy(O).normalize(),q=c.copy(W).addScaledVector($,-W.dot($)).normalize();p.makeBasis(u.crossVectors($,q),$,q).multiply(g[L].inv),s[t["hand"+L]].setFromRotationMatrix(p);let ie=s[t["fore"+L]],G=u.copy(E["fore"+L]).applyQuaternion(ie);h.copy(s[t["hand"+L]]).multiply(d.copy(ie).invert());let oe=h.x*G.x+h.y*G.y+h.z*G.z;d.set(G.x*oe,G.y*oe,G.z*oe,h.w).normalize(),s[t["twist"+L]].copy(h.identity().slerp(d,.55)).multiply(ie),C("hand"+L)},fingers(L,O,W,$=O,q=.2){let ie=g[L].curl,G=(oe,ge,Te)=>{h.setFromAxisAngle(ie,Te),s[t[oe+L]].multiplyQuaternions(s[t[ge+L]],h),C(oe+L)};G("idxa","hand",$),G("idxb","idxa",$===O?W:$*.7),G("fina","hand",O),G("finb","fina",W),G("thua","hand",q*.5),G("thub","thua",q)},commit(){for(let L=0;L<e.length;L++){let O=r[L];p.makeRotationFromQuaternion(s[L]);let W=p.elements;l.copy(O).applyQuaternion(s[L]),W[12]=a[L].x-l.x,W[13]=a[L].y-l.y,W[14]=a[L].z-l.z,o.set(W,L*16)}for(let L of"LR")if(b[L]){for(let O of e)if(O.endsWith(L)&&!/^(clav|arm|eye|thigh|shin|foot|toe)/.test(O)){let W=t[O],$=O==="fore"+L||O==="twist"+L,q=r[t["fore"+L]],ie=r[t["hand"+L]],G=l.copy(ie).sub(q).normalize(),oe=$?.25:0,ge=p.fromArray(o,($?W:t["hand"+L])*16).elements,Te=ge.slice(),at=$?q:ie,te=[0,1,2].map(Re=>{let pe=[0,0,0];pe[Re]=oe;let nt=[G.x,G.y,G.z][Re]*($?1-oe:0);return[pe[0]+G.x*nt,pe[1]+G.y*nt,pe[2]+G.z*nt]});for(let Re=0;Re<3;Re++)for(let pe=0;pe<3;pe++)o[W*16+Re*4+pe]=Te[pe]*te[Re][0]+Te[4+pe]*te[Re][1]+Te[8+pe]*te[Re][2];let ve=[at.x,at.y,at.z],Fe=[0,1,2].map(Re=>ve[Re]-(te[0][Re]*ve[0]+te[1][Re]*ve[1]+te[2][Re]*ve[2]));for(let Re=0;Re<3;Re++)o[W*16+12+Re]=Te[Re]*Fe[0]+Te[4+Re]*Fe[1]+Te[8+Re]*Fe[2]+Te[12+Re]}}return o}}}var{sin:Ei,cos:oy,max:ya,min:P0,abs:R0,exp:bo,PI:Ji,atan2:ly,hypot:dy,random:ah}=Math,Ne=(n=0,e=0,t=0)=>new H(n,e,t),jT={u2:Uint16Array,i2:Int16Array,u1:Uint8Array,i1:Int8Array},tn={ok:!1,ready:null,ravi:null,boy:null},Cl=()=>tn.ready||=(async()=>{let n=()=>{},[e,t,i,r,s,a]=await Promise.all([lr("assets/folk.bin.gz").then(x=>x.arrayBuffer()),...["ravi_h","boy_h","folk_hn","folk_b","folk_bn"].map(x=>qa(`assets/${x}.webp`,n))]),o=Av(new Uint8Array(e)),l=o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength),c=new DataView(l).getUint32(0,!0),u=JSON.parse(new TextDecoder().decode(new Uint8Array(l,4,c))),f={};for(let x in u.arrays){let m=u.arrays[x];m.length===3&&typeof m[0]=="string"&&(f[x]=new jT[m[0]](l,4+c+m[1],m[2]))}let h=x=>{let m=f[x],g=u.arrays[x+"_lo"],b=u.arrays[x+"_hi"],C=new Float32Array(m.length);for(let T=0;T<m.length;T++)C[T]=g[T%3]+m[T]/65535*(b[T%3]-g[T%3]);return new zt(C,3)},d=(x,m,g,b)=>{let C=new Ci;return C.setAttribute("position",h(x)),C.setAttribute("normal",new zt(f[m],4,!0)),C.setAttribute("uv",new zt(f[g],2,!0)),C.setAttribute("ao",new zt(f[b+"_ao"],2,!0)),C.setAttribute("skinIndex",new zt(f[b+"_si"],4)),C.setAttribute("skinWeight",new zt(f[b+"_sw"],4)),C.setIndex(new zt(f[b+"_i"],1)),C},p=x=>{let m=d(x+"_p",x+"_n","h_uv","h");m.setAttribute("eyes",new zt(f.h_eye,4,!0));for(let g of["blink","open","brows","smile"])m.setAttribute(g,new zt(f[x+"_"+g],4,!0));return m};tn.ravi=cy(u,p("ravi"),d("b_p","b_n","b_uv","b"),{head:t,hn:r,body:s,bn:a},{tone:Ne(.47,.325,.235),size:1}),tn.boy=cy(u,p("boy"),d("b_p","b_n","b_uv2","b"),{head:i,hn:r,body:s,bn:a},{tone:Ne(.655,.52,.425),size:.945});for(let x of[t,i,r,s,a])An.initTexture(x);for(let x of[!0,!1])tn.ravi.place(x),tn.boy.place(x),An.compile(Ze,re);return tn.ok=!0})().catch(n=>(console.warn("folk",n),tn.ready=null,!1));function cy(n,e,t,i,{tone:r,size:s}){let a=ay(n.bones),o=new Kn,l=Ne(),c={},u={};for(let[h,d,p,x]of[["head",e,i.head,i.hn],["body",t,i.body,i.bn]]){c[h]=[!1,!0].map(g=>Tv({tex:p,nor:x,head:h==="head",hut:g,bones:a.out,tone:r,look:l}));let m=u[h]=new Oe(d,c[h][0]);m.frustumCulled=!1,o.add(m)}o.scale.setScalar(s),o.visible=!1,Ze.add(o);let f={root:o,b:a,look:l,size:s,meshes:u,mats:c,aim:c.head[0].uniforms.aim.value,hut:!1,each(h){for(let d in c)for(let p of c[d])h(p.uniforms)},place(h){f.hut=h;for(let d in c)u[d].material=c[d][+h],u[d].layers.set(h?1:0);o.layers.set(h?1:0)},pose(h){h(a),a.commit()}};return c.head[1].uniforms.aim.value=f.aim,f}function hd(n={}){return e=>{let{P:t,rest:i,I:r,turn:s,set:a,follow:o}=e,l=n.bow||0,c=n.lean||0,u=n.sway||0;t[r.hips].copy(i[r.hips]).add(Ne(u*.02,-.012-.02*l-(n.go||0)*(.022+.016*R0(Ei(n.phase||0))),-.02*l)),a("hips",s(.02,0,u*.02)),a("spine",s(.05+.1*l+c*.4,0,-u*.015)),a("chest",s(.02+.22*l+c,(n.turn||0)*.12,-u*.03)),a("neck",s(.1+.42*l+c+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4)),a("head",s(.02+.85*l+c+(n.nod||0),n.turn||0,n.tilt||0)),o("eyeL"),o("eyeR");for(let[f,h]of[["L",1],["R",-1]]){e.W[r["clav"+f]].copy(e.W[r.chest]),e.place("clav"+f);let d=e.place("arm"+f).clone(),p=n.droop||0,x=n.go||0,m=(n.phase||0)+(h<0?Ji:0),g=x*Ei(m),b=x*ya(0,oy(m));e.arm(f,d.clone().add(Ne(h*(.075-.02*l),-.505+.03*R0(g),.06+.05*l-.13*g)),Ne(h*.35,-.1,-1)),e.palm(f,Ne(h*.06,-1,.1+.1*l),Ne(-h*.9,0,-.25)),e.fingers(f,.28+p,.42,.2,.22),e.leg(f,Ne(h*(.105-.02*x),i[r.footL].y+.085*b,h*.015*(1-x)+.25*g-.03*x),s(.55*b-.28*ya(0,g)+.5*x*ya(0,-Ei(m))*(1-ya(0,oy(m))),h*.16*(1-.7*x),0),Ne(h*.12,0,1))}}}var py=n=>(n%=2*Ji,n>Ji?n-2*Ji:n<-Ji?n+2*Ji:n),Ri=(n,e,t)=>ya(e,P0(t,n)),ld=n=>(n=Ri(n,0,1),n*n*(3-2*n)),hy=new Bt,cd=Ne(),L0=Ne(),my=Ne();function eA(n,e,t,i){if(i<.002)return;let r=e==="L"?1:-1,s=n.P[n.I["arm"+e]],a=n.P[n.I["hand"+e]].clone().sub(s),o=cd.copy(t).normalize(),l=ld(i),c=(n.arms[0]+n.arms[1])*(.86+.11*l),u=a.clone().normalize().lerp(o,l).normalize().multiplyScalar(a.length()*(1-l)+c*l).add(s);n.arm(e,u,Ne(r*.5,-1,-.25));let f=u.clone().sub(n.P[n.I["fore"+e]]).normalize();n.palm(e,L0.copy(f).addScaledVector(o,l*.8).normalize().clone(),Ne(-r*(1-l)-r*.25*l,-.96*l,0).normalize()),n.fingers(e,.28+1.05*l,.42+.75*l,.2-.12*l,.22+.5*l)}function ud(n,e,t,i,r,s){if(t<.01)return;let{P:a,I:o,W:l}=n,c=e==="L"?1:-1,u=e==="L"?"R":"L",f=ld(t),h=l[o.chest],d=Ei(i*5.2)*.014,p=Ne(c*.055,.075+d,.085+.5*d).applyQuaternion(h).add(a[o["arm"+u]]);p.lerp(a[o["hand"+e]],1-f),p.addScaledVector(Ne(0,0,1).applyQuaternion(h),.16*f*(1-f)),n.arm(e,p,Ne(c*.6,-1,.35*f-.3)),n.palm(e,r.clone().normalize().lerp(Ne(-c*.86,.12,-.42).applyQuaternion(h),f),s.clone().normalize().lerp(Ne(-c*.3,-.62,-.72).applyQuaternion(h),f)),n.fingers(e,.28+.32*f+d*6,.42+.1*f,.2+.35*f,.2)}function oh(n={}){return e=>{let{P:t,rest:i,I:r,turn:s,set:a,follow:o}=e,l=n.h??.1,c=n.slump||0,u=n.foot??.52;t[r.hips].set(0,l,0),a("hips",s(-.2-.1*c,0,0));let f=n.fold||0;a("spine",s(.12+.25*c+.3*f,0,0)),a("chest",s(.36+.25*c+.62*f,(n.turn||0)*.15,.02)),a("neck",s(.3+.2*c+.55*f+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4)),a("head",s(.1+.5*c+(n.nod||0),n.turn||0,n.tilt||0)),o("eyeL"),o("eyeR");for(let[h,d]of[["L",1],["R",-1]]){let p=(n.spread||[.2,.24])[d<0?1:0],x=u+(d<0?.06:0),m=i[r.footL].y+(n.floor||0);e.leg(h,Ne(d*p,m,x),s(0,d*.3,0),Ne(d*.42,1,.5));let g=t[r["shin"+h]].clone();e.W[r["clav"+h]].copy(e.W[r.chest]),e.place("clav"+h),e.place("arm"+h);let b={at:g.clone().add(Ne(-d*.06,.06,.16)),f:Ne(-d*.35,-.45,.8),n:Ne(-d*.2,-.8,-.4),curl:.5},C=n["arm"+h],T=(typeof C=="function"?C(b,e):C)||b;e.arm(h,T.at,T.pole||Ne(d*.9,-.35,-.3)),e.palm(h,T.f,T.n),e.fingers(h,T.curl??.4,(T.curl??.4)+.15,T.idx??(T.curl??.4)*.8,T.thumb??.25)}}}function D0(n,e,t,i={},r=1){let s=my.copy(e),a=s.x-n.root.position.x,o=s.z-n.root.position.z,l=py(ly(a,o)-n.root.rotation.y),c=ly(n.root.position.y+t-s.y,dy(a,o));return i.turn=(i.turn||0)+(Ri(l,-1.05,1.05)-(i.turn||0))*r,i.nod=(i.nod||0)+(Ri(c,-.45,.5)-(i.nod||0))*r,i.ex=Ri(l-i.turn,-.5,.5),i.ey=Ri(c-i.nod,-.3,.3),i}var Ot={loom:.34,on:!0,t:0,ravi:{},it:{},blinkAt:0};function gy(n,e,t,i,r){if(!tn.ok||!Ot.on){tn.ok&&(tn.ravi.root.visible=tn.boy.root.visible=!1);return}Ot.t+=n;let s=Ot.t;M.foot=0,Ot.ravi.rub=(Ot.ravi.rub||0)+((i.rub?1:0)-(Ot.ravi.rub||0))*(1-bo(-n*4));for(let[a,o]of[["ravi",tn.ravi],["it",tn.boy]]){if(a==="ravi"){if(vy(!1),A.on&&A.pose){t.fig_ravi.visible=!1,rA(n,t);continue}o.b.away.L=!1}let l=e[a],c=t["fig_"+a],u=Ot[a];if(c.visible=!1,a==="ravi"&&!re.layers.test(C0)){if(o.meshes.body.visible=!Ot.nobody,i.state==="sit"){nA(n,i,!0);continue}if(i.state==="lie"){oA(i);continue}}else o.meshes.body.visible=!0;if(o.root.visible=!!l.on,!l.on){u.turn=u.nod=u.go=0,u.x=u.z=void 0;continue}let f=re.layers.test(C0);(o.hut!==f||!o.set)&&(o.place(f),o.set=!0);let h=n?dy(l.x-(u.x??l.x),l.z-(u.z??l.z)):0,d=h<.25&&n?P0(1,h/n/.45):0;u.x=l.x,u.z=l.z,u.go=(u.go||0)+(d-(u.go||0))*(1-bo(-n*7)),u.phase=(u.phase||0)+h*6.2,o.root.position.set(l.x,u.go>.1?0:l.y||0,l.z),o.root.rotation.set(l.rx||0,l.yaw,l.rz||0);let p=i.state==="stand",x=p&&i.follow,m=p&&i.stare&&a==="ravi"?.2:0,g=x?D0(o,re.position,1.6*o.size,u,n?1-bo(-n*(i.stare?6:2.4)):1):Object.assign(u,{turn:0,nod:0,ex:0,ey:0});u.loom=(u.loom||0)+((m?Ot.loom:0)-(u.loom||0))*(n?1-bo(-n*2.2):1);let b=a==="it"?r.bow:u.loom,C=Ei(s*1.5);o.pose(I=>{hd({bow:b,turn:g.turn,nod:g.nod+m+.008*C,lean:.01*C,sway:.35*Ei(s*.53),go:u.go,phase:u.phase,droop:a==="it"?.1:0})(I),a==="it"?eA(I,"L",r.aim,r.arm):ud(I,"R",u.rub,s,Ne(-.06,-1,.1),Ne(.9,0,-.25))}),s>Ot.blinkAt+.18&&(Ot.blinkAt=s+2.2+ah()*3.4);let T=i.stare||a==="it"?0:s>Ot.blinkAt&&s<Ot.blinkAt+.18?Ei((s-Ot.blinkAt)/.18*Ji):0;o.look.set(ya(T,a==="it"?b*.55:0),p?i.mouth*.9:0,0),o.each(I=>{I.grin.value=0}),o.aim.set(g.ex,-(g.ey-m-(a==="it"?0:.8*u.loom))),o.each(I=>{I.gain.value=(l.gain??.5)*(f?Rl.hut:Rl.bunk)[a],I.probe.value.set(l.lit??1.1,.06,l.warm||.3),I.soaked.value=a==="it"?1:.8})}}var tA=(n,e,t)=>(n.turn=(n.turn||0)+(Ri(e,-1.05,1.05)-(n.turn||0))*t,n.nod=(n.nod||0)+(.18-(n.nod||0))*t,n.ex=Ri(e-n.turn,-.4,.4),n.ey=0,n);function nA(n,e,t){let i=tn.ravi,r=Ot.sit||={};if(!t)return;i.root.visible=!0,(i.hut||!i.set)&&(i.place(!1),i.set=!0),i.root.position.set(e.x+.16,0,e.z),i.root.rotation.set(0,-Ji/2,0);let s=e.follow?D0(i,re.position,1.24,r,n?1-bo(-n*(e.stare?7:2.6)):1):tA(r,py((e.glance||0)+(e.face??-Ji/2)+Ji/2),n?1-bo(-n*3):1),a=e.stare&&e.follow?.16:0,o=Ei(Ot.t*1.4),l=h=>({at:Ne(h*.155,.7,.3),f:Ne(-h*.2,-.35,1),n:Ne(0,-1,-.3),curl:.42,thumb:.2});i.pose(h=>{oh({h:.575,foot:.4,turn:s.turn,nod:s.nod+a-.1+.008*o,slump:.25+.02*o,spread:[.17,.19],armL:l(1),armR:l(-1)})(h),ud(h,"R",Ot.ravi.rub,Ot.t,l(-1).f,l(-1).n)});let c=e.lids||0,u=Ot.t;u>Ot.blinkAt+.18&&(Ot.blinkAt=u+2.2+ah()*3.4);let f=e.stare?0:u>Ot.blinkAt&&u<Ot.blinkAt+.18?Ei((u-Ot.blinkAt)/.18*Ji):0;i.look.set(ya(c,f),e.mouth*.9,0),i.aim.set(s.ex,-(s.ey-a)),i.each(h=>{h.gain.value=Rl.bunk.ravi*.4,h.probe.value.set(1,.06,.3),h.soaked.value=.8})}var Rl={bunk:{ravi:1.5,it:2.4},hut:{ravi:1.5,it:2}},C0=new $s;C0.set(1);var fd={was:"",t:0,turn:0,nod:0,tilt:0,brow:0,smile:0,open:0,up:1,glance:0,bow:0,ex:0,ey:0,dart:0,next:0,blink:1,out:0,shut:!1,rub:0,face:{}},I0={at:Ne(),arm:Ne()},LI=new Mt,iA=Ne(.435,.475,.267),Vr=null;function vy(n){Vr&&(Vr.visible=n),n||(A.tip=null)}function uy(n,e,t){if(!Vr){Vr=pa([[0,0,0],[0,.021,0]],.0041,[206,150,88]);let r=pa([[0,.021,0],[0,.074,0]],.004,[226,222,210]),s=pa([[0,.074,0],[0,.079,0]],.0037,[70,62,58]);Vr.add(r,s),Vr.traverse(a=>{a.layers.set(1),a.frustumCulled=!1,go(a.material)}),Ze.add(Vr)}n.root.updateMatrixWorld(),Vr.position.copy(e).applyMatrix4(n.root.matrixWorld);let i=my.copy(t).transformDirection(n.root.matrixWorld);Vr.quaternion.setFromUnitVectors(L0.set(0,1,0),i),Vr.visible=!0,(A.tip||=Ne()).copy(Vr.position).addScaledVector(i,.08),A.follow?.()}var fy=(n,e,t)=>({at:n.at.clone().lerp(e.at,t),f:n.f.clone().normalize().lerp(e.f.clone().normalize(),t),n:n.n.clone().normalize().lerp(e.n.clone().normalize(),t),curl:n.curl+(e.curl-n.curl)*t,idx:(n.idx??n.curl*.8)+((e.idx??e.curl*.8)-(n.idx??n.curl*.8))*t,thumb:(n.thumb??.25)+((e.thumb??.25)-(n.thumb??.25))*t,pole:(n.pole||Ne(0,-1,-.3)).clone().lerp(e.pole||Ne(0,-1,-.3),t)});function xy(n){let e=fd,t=e.was!==A.pose;e.t+=n,t&&(e.was=A.pose,e.face={},e.out=0,e.shut=!1);let i=a=>n&&!t?1-bo(-n*a):t?1:0,r=(a,o,l)=>{e[a]+=(o-e[a])*i(l)},s=A.voice?.energy?.()||0;r("open",s,s>e.open?32:16),r("rub",A.rub||0,4),r("brow",A.brow+.32*s,4.6),r("smile",A.smile,4.6),r("glance",A.glance+.02*Ei(e.t*1.6),4.6),r("bow",A.nod+.017*Ei(e.t*2.3)+.05*e.open,4.6),r("tilt",A.tilt*1.4+.012*Ei(e.t*1.23),4.6),r("up",Ri((A.arm+.62)/.46,0,1)+.06*Ei(e.t*1.9),3.2),e.t>e.next&&(e.next=e.t+.55+ah()*1.8,e.dart=(ah()-.5)*.1),(e.t>e.blinkAt+.19||!e.blinkAt)&&(e.blinkAt=e.t+1.6+ah()*3),e.blink=e.t>e.blinkAt&&e.t<e.blinkAt+.18?Ei((e.t-e.blinkAt)/.18*Ji):0}function rA(n,e){let t=tn.ravi,i=fd,r=A.pose,s=e["ravi_"+r];for(let l of["lean","sit","fallen","slump"])e["ravi_"+l].visible=!1;(!t.hut||!t.set)&&(t.place(!0),t.set=!0),xy(n),t.root.visible=!0;let a=!!s.userData.turn;r==="slump"?(t.root.position.set(.42,0,1.25),t.root.rotation.set(0,Ji-.1,0)):(t.root.position.set(s.position.x,a?0:s.position.y,s.position.z),t.root.rotation.set(0,.814+(s.userData.turn||0),0)),yy(t);let o=r==="slump";t.look.set(o?1:ya(r==="lean"?.48:.12+.12*Ri(i.smile,0,1),i.blink),i.open*.9,i.brow*.7),t.aim.set(i.ex,-i.ey),t.each(l=>{l.grin.value=o?0:Ri(i.smile,0,1)*.75,l.gain.value=1.25,l.soaked.value=o||a?1:.35,l.probe.value.set(.5,.3,.3)})}function yy(n){let e=fd,t=A.pose,i=.01*Ei(e.t*1.3);if(t==="slump")return n.b.away.L=e.shut,n.pose(sA()),E0(n);let r=n.root,s=r.position.y===0,a=D0(n,re.position,.8,e.face,.08),o=1-P0(1,R0(e.glance)*2.2);if(e.turn=Ri(a.turn*o*.85+e.glance*1.5,-1.2,1.2),e.nod=a.nod*o*.7,e.ex=Ri(a.ex*o+e.dart+Ri(e.glance*.25,-.12,.12),-.5,.5),e.ey=Ri(a.ey*o+e.bow*.2,-.3,.3),n.b.away.L=e.shut,t==="lean"){e.ex=0,e.ey=.42;let p=C=>Ne(0,.008,.105).applyQuaternion(C.W[C.I.head]).add(C.P[C.I.head]),x=C=>(T,I)=>{let R=p(I),v=Ne(0,-.18,1).applyQuaternion(I.W[I.I.head]);return{at:R.clone().addScaledVector(v,.055).add(Ne(C*.085,-.125,-.02)),f:Ne(-C*.42,.78,.42),n:Ne(-C*.92,-.05,-.3),curl:.45,idx:.3,thumb:.15,pole:Ne(C,-.8,-.1)}};n.pose(oh({h:.115,foot:.5,floor:-.402,slump:.1,fold:.62+i,spread:[.2,.22],turn:.1,nod:-.18,armL:x(1),armR:x(-1)}));let m=n.b,g=p(m),b=m.W[m.I.head];return uy(n,g.addScaledVector(Ne(0,-.2,1).applyQuaternion(b).normalize(),-.012),Ne(.1,-.16,1).applyQuaternion(b).normalize()),E0(n)}let l=Ri(e.up,0,1.05),c={at:Ne(-.13,.115+.2,.4),f:Ne(.25,-.25,1),n:Ne(.35,-.9,-.1),curl:.55,idx:.3,thumb:.35,pole:Ne(-.9,-.5,-.3)},u={at:Ne(-.175,.115+.4,.34),f:Ne(.36,.8,.28),n:Ne(.62,-.1,-.72),curl:.55,idx:.28,thumb:.45,pole:Ne(-.75,-.9,-.1)},f=s?void 0:fy(c,u,ld(l)),h=iA,d=p=>{if(e.out<.002)return p;let x=n.root.worldToLocal(Ne(h.x,h.y,h.z).applyQuaternion(hy.setFromAxisAngle(cd.set(0,1,0),r.rotation.y-.814)).add(L0.set(r.position.x,s?-.04:r.position.y,r.position.z)));return fy(p,{at:x,f:Ne(-.12,.35,1),n:Ne(-1,-.05,0),curl:1.45,idx:1.35,thumb:.8,pole:Ne(.7,-1,-.2)},ld(e.out))};if(n.root.updateMatrixWorld(),n.pose(p=>{oh({h:s?.095:.115,foot:s?.44:.5,floor:s?0:-.402,slump:(s?.55:.3)+i,fold:s?0:.16,spread:s?[.17,.25]:[.2,.22],turn:e.turn,nod:e.nod+e.bow-(s?.32:.22),tilt:e.tilt,armL:d,armR:f})(p),e.rub>.01&&ud(p,"L",e.rub,e.t,Ne(-.35,-.45,.8),Ne(-.2,-.8,-.4))}),!s&&!A.nosmoke){let p=n.b,x=p.P[p.I.idxbR].clone().lerp(p.P[p.I.finbR],.5),m=x.clone().sub(p.P[p.I.handR]).normalize(),g=Ne(.62,-.1,-.72).applyQuaternion(hy.identity()),b=Ne().crossVectors(p.P[p.I.idxaR].clone().sub(p.P[p.I.finaR]).normalize(),m).normalize();b.dot(cd.set(0,.2,1))<0&&b.negate(),uy(n,x.addScaledVector(m,.012).addScaledVector(b,-.022),b.addScaledVector(m,.25).normalize())}else vy(!1);E0(n)}function E0(n){let e=n.b;n.root.updateMatrixWorld(),I0.at.copy(e.P[e.I.handL]).applyMatrix4(n.root.matrixWorld),I0.arm.copy(e.P[e.I.foreL]).sub(e.P[e.I.handL]).normalize().transformDirection(n.root.matrixWorld)}function N0(n,e){let t=fd;return t.was!==A.pose&&xy(0),t.out=n,t.shut=e,tn.ravi.root.visible&&A.pose&&yy(tn.ravi),I0}function sA(){return n=>{let{P:e,rest:t,I:i,turn:r,set:s,follow:a}=n;e[i.hips].set(0,.095,0),s("hips",r(-.34,0,.03)),s("spine",r(.16,0,.04)),s("chest",r(.42,.05,.09)),s("neck",r(.66,.1,.16)),s("head",r(.84,.2,.3)),a("eyeL"),a("eyeR"),n.leg("R",Ne(-.17,t[i.footL].y-.01,.8),r(-.45,-.45,0),Ne(-.4,1,.1)),n.leg("L",Ne(.27,t[i.footL].y,.8),r(-.35,.55,0),Ne(.45,1,.1));let o={R:[Ne(-.075,.205,.215),Ne(.55,-.18,.6),Ne(.05,-1,-.1),.55,.45,.3],L:[Ne(.185,.315,.265),Ne(-.25,-.1,1),Ne(-.3,-.95,.1),1.25,1.1,.7,Ne(1,-.35,-.3)]};for(let[l,c]of[["L",1],["R",-1]]){let u=o[l];n.W[i["clav"+l]].copy(n.W[i.chest]),n.place("clav"+l),n.place("arm"+l),n.arm(l,u[0],u[6]||Ne(c*.9,.1,-.5)),n.palm(l,u[1],u[2]),n.fingers(l,u[3],u[3]+.2,u[4],u[5])}}}var aA=hd({nod:-.05});function oA(n){let e=tn.ravi,t=n.pillow;if(!t)return;(e.hut||!e.set)&&(e.place(!1),e.set=!0),e.root.visible=!0,e.b.away.L=!1,e.pose(r=>{aA(r),ud(r,"R",Ot.ravi.rub,Ot.t,Ne(-.06,-1,.1),Ne(.9,0,-.25))}),e.root.quaternion.setFromRotationMatrix(t.m);let i=cd.copy(e.b.P[e.b.I.eyeL]).add(e.b.P[e.b.I.eyeR]).multiplyScalar(.5).applyQuaternion(e.root.quaternion);e.root.position.copy(t.at).sub(i),e.look.set(n.lidsNow||0,n.mouth*.9,0),e.aim.set(0,0),e.each(r=>{r.grin.value=0,r.gain.value=Rl.bunk.ravi*.42,r.probe.value.set(1,.06,.3),r.soaked.value=.8})}var{sin:Mn,cos:lA,exp:pr,random:xs,max:cA,min:qI,PI:wo,abs:XI}=Math,Un=(n,e,t)=>new H(n,e,t),_y=["lean","sit","fallen","slump"],A={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:Un(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:Un(4.42,-1.22,-1.46),beamAim:Un(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0,curl:0,curlTo:0,move:Un(0,0,0),moveTo:Un(0,0,0),seek:!1,lift:0,liftTo:0,medic:0,medicOn:0,own:!1,medicAt:Un(5.6,1.1,-1.5),medicAim:Un(4.3,.07,-2.25),jump:0},ch={lean:Un(),sit:Un()},ln={},pd=[];async function gd(n,e={}){if(!ad[n])throw Error("Unknown recruit pose");if(!await Ll())throw Error("Character assets unavailable");let t=ee[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await qa(e.texture,()=>{}):void 0;return sy(t,e,i)}var Ll=()=>A.ready||=Promise.all([Cv(),qa(sd.texture,()=>{}).catch(()=>null),Cl()]).then(([n,e])=>(pd=n,hA(e),A.ok=!0,!0)).catch(n=>(console.warn("hut",n),A.ready=null,!1));function vs(n,e){return n.layers.set(1),n.frustumCulled=!1,Ze.add(n),ln[e]=n,n}var Il=(n,e)=>En(n,e,{transparent:!0,depthWrite:!1,blending:es});function hA(n){for(let o of pd)ee[o].layers.set(1),ee[o].visible=!0;Lt.mesh.layers.enable(1);for(let[o,l,c]of[[0,-26,0],[24,0,-wo/2],[-24,0,wo/2],[0,26,wo]]){let u=new Oe(kt(90,40),Cc(-1));u.position.set(o,6,l),u.rotation.y=c,vs(u,"sky"+c)}let e="uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}";for(let[o,l,c]of[[-1.92,.62,5],[-3.4,.72,16],[-6.2,.7,26]]){let u=new Oe(kt(c,7),Il(o<-3?e.replace("i<3","i<2"):e,{dense:{value:l}}));u.position.set(0,2.6,o),vs(u,"rain"+o)}let t=new Oe(kt(9,7),Il(e.replace("i<3","i<2"),{dense:{value:.72}}));t.rotation.y=wo/2,t.position.set(7.5,2.4,-2),vs(t,"rainside");let i=Zf();go(i.material),go(i.head.material),vs(i,"stick"),i.head.layers.set(1),vs(new Oe(kt(.13,.17),Il("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),vs(new Oe(kt(.05,.05),Il("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new Oe(yA(.053,.015,.036),gn({tex:os(xA()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,vs(r,"box");let s=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[o,l,c,u]of s){let f=new Oe(kt(2.6*u,2.6*u),Il("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));f.position.set(o,l,c),vs(f,"camp"+o).face=!0}vs(dA(),"beads").visible=!1;let a=new Oe(kt(.07,.07),Il("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));a.position.set(-.35,.578,.52),a.rotation.x=-wo/2,vs(a,"lens");for(let o of["lean","sit"]){let l=ee["ravi_"+o];l.userData.q=l.quaternion.clone(),l.userData.y=l.position.y}ee.extra.userData.far=ee.extra.position.clone(),ee.extra.material.defines.RANGE_VISITOR=1;for(let[o,l]of Object.entries(ad)){let c=ee[o==="door"?"fig_ravi":"ravi_"+o];if(n&&A0(c,o,sd,n),o==="slump"||o==="door")continue;let u=c.material;u.defines.RAVI=u.defines["RAVI_"+o.toUpperCase()]=1;let{origin:f,pivot:h,axes:d}=T0(l);Object.assign(u.uniforms,{eyeMid:{value:f},neck:{value:h},faceAxes:{value:d},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}Object.values(ee).filter(o=>o.material===ee.ravi_slump.material).length>1&&(ee.ravi_slump.material=ee.ravi_slump.material.clone()),ee.ravi_slump.material.defines.SOAKED=1,ee.ravi_slump.material.needsUpdate=!0,mA(ee.ravi_sit.geometry,wy(ee.ravi_sit.geometry,[.432,.15,.44])),wy(ee.ravi_slump.geometry,[-.346,-.048,-.21]),ch.lean.set(...My.lean),ch.sit.set(...My.sit),A.follow=()=>{ln.ember.position.copy(A.tip),ln.ember.visible=A.ember>.02}}var uA=.07,by=[[4.15,-2.12,.87,.1225,.0213],[4.15,-2.39,.87,.1225,-.0282]];var fA=n=>{let e=(t,i)=>t[1]+(n-t[0])*Math.tan(t[4])+i*t[3];return(e(by[0],-1)+e(by[1],1))/2},Pl=64,md=[],hh=[[0,1,0],[0,-1,0]],lh=8;for(let n=0;n<lh;n++)hh.push([Math.cos(n*wo*2/lh),0,Math.sin(n*wo*2/lh)]);function dA(){let n=hh.length,e=new Float32Array(Pl*n*3),t=new Float32Array(Pl*n*3),i=new Uint8Array(Pl*n*4),r=[];for(let a=0;a<Pl;a++){let o=3.72+1.12*((a+xs()*.8)/Pl),l=a%2?1:-1,c=.0032+xs()*.0042,u=a%3?[112,126,136]:[84,72,55];md.push({x:o,z:fA(o)+l*(.03+xs()*xs()*.1),r:c,long:.85+xs()*.5,v:.45+xs()*.75,y:0,dy:0}),hh.forEach((f,h)=>{t.set(h>1?[f[0]*.8,.6,f[2]*.8]:f,(a*n+h)*3),i.set([...u.map(d=>d*(h?.58:1)),255],(a*n+h)*4)});for(let f=0;f<lh;f++){let h=a*n+2+f,d=a*n+2+(f+1)%lh;r.push(h,a*n,d,d,a*n+1,h)}}let s=new Oe(ei(e,t,new Float32Array(Pl*n*2),i,new Uint16Array(r)),gn({vcol:!0,live:1}));return go(s.material),Ay(s),s}function Ay(n){let e=n.geometry.attributes.position,t=hh.length;md.forEach((i,r)=>hh.forEach((s,a)=>e.setXYZ(r*t+a,i.x+s[0]*i.r*i.long,uA+i.r*.5+i.y+s[1]*i.r*(i.y>.004?1.5:.6),i.z+s[2]*i.r))),e.needsUpdate=!0}function pA(n){let e=ln.beads;if(!e?.visible)return;if(A.jump){for(let i of md){let r=Math.abs(i.x-4.36);i.dy=cA(i.dy,i.v*A.jump*pr(-r*1.7))}A.jump=0}let t=!1;for(let i of md)(i.dy||i.y)&&(t=!0,i.y+=i.dy*n,i.dy-=5.2*n,i.y<=0&&(i.y=0,i.dy=i.dy<-.25?-i.dy*.22:0));t&&Ay(e)}var Ey={sit:!0,lean:!0,fallen:!0};function wy(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,s=new Int32Array(r),a=new Map,o=[];for(let d=0;d<r;d++){let p=[0,1,2].map(x=>Math.round(t[d*3+x]*2e3)).join();a.has(p)||(a.set(p,o.length),o.push(o.length)),s[d]=a.get(p)}let l=d=>{for(;o[d]!==d;)d=o[d]=o[o[d]];return d};for(let d=0;d<i.length;d+=3){let p=l(s[i[d]]);o[l(s[i[d+1]])]=p,o[l(s[i[d+2]])]=p}let c=1,u=0;for(let d=0;d<r;d++){let p=Math.hypot(t[d*3]-e[0],t[d*3+1]-e[1],t[d*3+2]-e[2]);p<c&&(c=p,u=l(s[d]))}let f=[],h=[];for(let d=0;d<i.length;d+=3)(l(s[i[d]])===u?h:f).push(i[d],i[d+1],i[d+2]);return i.set([...f,...h]),n.index.needsUpdate=!0,n.parts=[i.length,f.length],{p:t,n:r,id:s,par:o,rest:f}}function mA(n,{p:e,n:t,id:i,par:r,rest:s}){let a=[],o=new Map,l=new Float32Array(r.length).fill(9);for(let p=0;p<t;p++)a[i[p]]=Un(e[p*3],e[p*3+1],e[p*3+2]);let c=new Map;for(let p=0;p<s.length;p+=3)for(let x=0;x<3;x++){let m=i[s[p+x]],g=i[s[p+(x+1)%3]],b=Math.min(m,g)*65536+Math.max(m,g);c.set(b,(c.get(b)||0)+1),o.has(m)||o.set(m,[]),o.has(g)||o.set(g,[]),o.get(m).push(g),o.get(g).push(m)}let u=[],f=Un(.43,.24,.305);for(let[p,x]of c)if(x===1)for(let m of[p%65536,p/65536|0])a[m].distanceTo(f)<.075&&l[m]&&(l[m]=0,u.push(m));for(;u.length;){let p=u.shift();for(let x of o.get(p)){let m=l[p]+a[p].distanceTo(a[x]);m<l[x]-1e-6&&m<.34&&(l[x]=m,u.push(x))}}let h=n.attributes.prop,d=h.array;for(let p=0;p<t;p++)d[p*4+3]=255*gt((.3-l[i[p]])/.14);h.needsUpdate=!0,n.cuffs=l.filter(p=>!p).length}var gA=Un(.35,.32,.07),U0=Un(.314,-.275,.909),Ry=Un(.32,.585,.74).normalize(),dd=U0.clone().cross(Ry).normalize(),Sy=Math.acos(U0.clone().normalize().dot(Ry)),vA=(n,e)=>{let t=ee["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])},k0=n=>(xe.whole=n&&Ot.on&&tn.ok,Ot.on&&tn.ok?N0(0,n):null);function So(n,e){if(Ot.on&&tn.ok){xe.whole=!0;let s=N0(n,e);return{at:s.at.clone(),arm:s.arm.clone()}}xe.whole=!1;let t=ee.ravi_sit,i=t.material.uniforms.offer.value;i[0]=dd.x,i[1]=dd.y,i[2]=dd.z,i[3]=Sy*n,vA("sit",e);let r=U0.clone().normalize().applyAxisAngle(dd,Sy*n);return t.updateMatrixWorld(),{at:gA.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var My={lean:[.31,.895,.23],sit:[.3,.99,.31]};function xA(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function yA(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],o=[];return i.forEach(([l,c,u,f,h,d,p,x,m],g)=>{let b=Un(f,h,d).cross(Un(p,x,m)).normalize(),C=g===2||g===3;for(let[T,I]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(l+f*T+p*I,c+h*T+x*I,u+d*T+m*I),s.push(b.x,b.y,b.z),a.push(C?T+.5:.5+T*.02,C?I+.5:.06);o.push(g*4,g*4+1,g*4+2,g*4,g*4+2,g*4+3)}),ei(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function _a(n){A.on=n,M.hut=n?A.expo:0,re.layers.set(n?1:0),re.far=60,ke.bare.value=n?1:0,ke.lampAt.value.set(1.162,1.07,.292),Lt.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Ve.it.on=Ve.ravi.on=!1,ke.gap.value=0)}function Ni(n){if(A.pose=n,A.voice=null,A.glance=A.nod=A.tilt=A.brow=A.smile=A.clasp=0,A.arm=-.12,A.rub=0,A.blinkAt=$t+1.35,A.shiftAt=$t+.6,A.eyeX=A.eyeY=0,A.curl=A.curlTo=A.lift=A.liftTo=0,A.seek=!1,A.move.set(0,0,0),A.moveTo.set(0,0,0),Ey[n]){let e=ee["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&So(0)}}function _A(n){let e=ee["ravi_"+A.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=A.pose==="fallen",o=A.pose==="sit",l=$t-A.blinkAt;i[0]=gt(l/.065)*(1-gt((l-.075)/.115)),l>.19&&(A.blinkAt=$t+(a?1.2:2.4)+xs()*2.6),$t>=A.shiftAt&&(A.shiftAt=$t+.55+xs()*1.8,A.eyeX=(xs()-.5)*.003,A.eyeY=(xs()-.7)*.002);let c=1-pr(-n*4.6),u=1-pr(-n*21),f=A.voice?.energy?.()||0;if(i[1]+=(f-i[1])*(1-pr(-n*(f>i[1]?32:16))),i[2]+=(A.brow+.32*f-i[2])*c,i[3]+=(A.smile-i[3])*c,s[0]+=(A.eyeX+Et(A.glance-t[0],-.4,.4)*.007-s[0])*u,s[1]+=(A.eyeY-.008*A.nod-s[1])*u,t[0]+=(A.glance+.02*Mn($t*1.6)-t[0])*c,t[1]+=(A.nod+.017*Mn($t*2.3)+.044*i[1]-t[1])*c,r[0]+=(A.arm+.035*Mn($t*1.9)-r[0])*(1-pr(-n*3.2)),r[1]+=((A.clasp?.05:.52+.27*Mn($t*4.3))-r[1])*c,r[2]+=(A.tilt+(a?.013:.009)*Mn($t*1.23)-r[2])*c,a){let h=e.offer.value,d=1-pr(-n*(A.curlTo>A.curl?15:7));A.curl+=(A.curlTo-A.curl)*d,A.move.lerp(A.moveTo,1-pr(-n*7)),h[0]=A.curl,h[1]=A.move.x+(A.seek?.022*Mn($t*3.1):0),h[2]=A.move.y+(A.seek?.02+.016*Mn($t*4.7+1):0),h[3]=A.move.z+(A.seek?.052*Mn($t*2.3):0),A.lift+=(A.liftTo-A.lift)*(1-pr(-n*5))}if(o){let h=lA(r[0]),d=Mn(r[0]);ch.sit.set(.04+h*.297-d*.261,.36+d*.297+h*.261,.432),ch.sit.applyQuaternion(ee.ravi_sit.quaternion).add(ee.ravi_sit.position)}}var bA=Un(0,1,0),Cy=Un(),Ty=Un(),wA=new Bt,$t=0,Mo=(n,e,t)=>Cy.set(n,e,t).applyMatrix4(re.matrixWorld).clone();function Iy(n){if(!A.on)return;$t+=n;for(let i of _y){let r=ee["ravi_"+i];if(r.visible=A.pose===i,r.visible&&r.userData.q){let s=.006*Mn($t*1.3)+.003*Mn($t*.53);r.rotation.set(s,r.userData.turn||0,.5*s),r.position.y=r.userData.y+.002*Mn($t*1.3)}if(i==="fallen"&&r.visible){let s=.01*Mn($t*2.1)+.006*Mn($t*5.3);r.rotation.set(s,.5*s,s),r.position.y=(r.userData.y0??=r.position.y)+A.lift}}Ey[A.pose]&&_A(n),A.near?ee.extra.position.set(-.35,-.12,-3.3):ee.extra.position.copy(ee.extra.userData.far),ee.extra.visible=A.extra,ee.hutphone.visible=A.handset,ee.morningphone.visible=!A.handset,ee.huttorch.visible=A.torch,ln.lens.visible=A.torch;for(let i in ln)i.startsWith("rain")&&(ln[i].visible=A.rain>.02);for(let i in ln)ln[i].face&&(ln[i].quaternion.copy(re.quaternion),ln[i].visible=!A.morning);A.flame+=(A.flameTo-A.flame)*(1-pr(-n*(A.flameTo>A.flame?16:9)));let e=A.flame*(.9+.07*Mn($t*19)+.05*Mn($t*31+1)+.03*Mn($t*47));M.L.lamp=M.T.lamp=0,ke.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),ke.lampAt.value.copy(A.at).add(Cy.set(.002*Mn($t*23),.022,.002*Mn($t*17))),ln.stick.visible=A.stick>0,ln.stick.visible&&(ln.stick.position.copy(A.base||=Un(1,1,.5)),ln.stick.quaternion.setFromUnitVectors(bA,Ty.copy(A.at).sub(A.base).normalize())),ln.flame.visible=A.flame>.02,ln.flame.position.copy(A.at).y+=.021,ln.flame.quaternion.copy(re.quaternion),ln.box.visible=A.box,A.box&&(ln.box.position.copy(Mo(-.068,-.145-.2*(1-gt(A.boxK??1)),-.44)),ln.box.quaternion.copy(re.quaternion).multiply(wA.setFromAxisAngle(Ty.set(1,.25,.1).normalize(),.75)));let t=Ot.on&&tn.ok?A.tip:ch[A.pose];A.ember+=(A.emberTo-A.ember)*(1-pr(-n*2.4)),ln.ember.visible=!!t&&A.ember>.02,t&&(ln.ember.position.copy(t),ln.ember.quaternion.copy(re.quaternion),ln.ember.material.uniforms.k.value=A.ember*(.8+.2*Mn($t*9))),A.beam+=(A.beamTo-A.beam)*(1-pr(-n*6)),ke.torch.value=(A.pose==="fallen"?.52:1)*A.beam*(.94+.06*Mn($t*27)),ke.own.value=A.own?1:0,A.own||(ke.torchAt.value.copy(A.beamAt),ke.torchTo.value.copy(A.beamAim).sub(A.beamAt).normalize()),A.medic+=(A.medicOn-A.medic)*(1-pr(-n*4)),ke.medic.value=A.medic*(.96+.04*Mn($t*21)),ke.medicAt.value.copy(A.medicAt),ke.medicTo.value.copy(A.medicAim).sub(A.medicAt).normalize(),pA(n);for(let i of _y)ee["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);ke.amb.value.multiplyScalar(1.4),M.hut=A.expo,ke.gap.value=0}var uh=()=>{let n=re.layers.mask,e={};re.layers.set(1);for(let t of pd)e[t]=ee[t].visible,ee[t].visible=!0;An.compile(Ze,re),An.render(Ze,re);for(let t of pd)ee[t].visible=e[t];re.layers.mask=n};var{sin:Py,cos:Ly,PI:To,exp:Dy,abs:QI,min:jI,max:eP}=Math,Ie={third:null,thirdTo:0,tin:null,lid:0,lidTo:0,boots:null,wire:null,cut:!1},vd=(n,e)=>gn({tex:os(n),pic:!0,live:1,probe:e});function Ny(n,e,t,i){let r=new Kn,s=.86,a=2.03,o=n*2.985,l=[.05,.16,.3],c=new Oe(kt(s+.16,a+.09),vd(i,l));c.position.set(o,(a+.09)/2,e),c.rotation.y=-n*To/2,Ze.add(c);let u=new Oe(kt(s,a),vd(t,l));return u.position.set(-s/2,a/2,0),r.add(u),r.position.set(o-n*.012,0,e-n*s/2*-1),r.rotation.y=-n*To/2,Ze.add(r),r.leaf=u,r.jamb=c,r.base=r.rotation.y,r}var SA=`float h(float p){return fract(sin(p*127.1)*43758.5);}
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
vec3 out_=mix(vec3(.40,.41,.31),sky,smoothstep(far-.03,far+.03,Q.y));out_=mix(trees,out_,smoothstep(near-.02,near+.03,Q.y));out_=mix(land,out_,smoothstep(.90,.95,Q.y+.03*f2(Q*vec2(40.,9.))));out_=mix(out_,vec3(dot(out_,vec3(.33)))*vec3(.42,.50,.58),rainy*.92);vec3 c=mix(vec3(.004,.006,.010),out_,day);c+=a*(vec3(.030,.040,.055)*max(1.-day,rainy*.9)+vec3(.35,.44,.6)*flash);c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}`;function Uy(n,e,t,i,r){let a=[],o=[],l=[],c=[];for(let h=0;h<=28;h++){let d=h/28*2*To;for(let p of[0,e])a.push(Py(d)*n,p,Ly(d)*n),o.push(Py(d),0,Ly(d)),l.push(h/28,p/e);if(h){let p=h*2;c.push(p-2,p,p-1,p-1,p,p+1)}}let u=h=>new Float32Array(h),f=new Oe(ei(u(a),u(o),u(l),new Uint8Array(a.length/3*4).fill(255),new Uint16Array(c)),vd(t,i));if(r){let h=new Oe(kt(n*2,n*2),vd(r,i));h.rotation.x=-To/2,h.position.y=e*.84,f.add(h),f.top=h}return f}function ky(){Ie.third=Ny(-1,1.36,zm(!0),Bm()),Ny(1,1.46,zm(!1),Bm());let n=new Oe(kt(.86,2.03),En(SA));n.position.set(-2.976,1.015,1.36),n.rotation.y=To/2,n.visible=!1,Ze.add(n),Ie.out=n,Ie.sun=new Oe(kt(2.3,1.5),En("uniform float k;void main(){vec2 q=T;float s=(q.y-.5)*1.5+(q.x-.0)*-.35;float a=smoothstep(.42,.36,abs(s))*smoothstep(1.,.55,q.x)*smoothstep(0.,.03,q.x);o=vec4(vec3(1.,.80,.46)*a*k*.16,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,blending:es})),Ie.sun.rotation.x=-To/2,Ie.sun.position.set(-1.8,.012,1.36),Ie.sun.renderOrder=2,Ie.sun.visible=!1,Ze.add(Ie.sun);let e=Ie.tin=Uy(.068,.15,rx(),[.1,.1,.35],sx());e.position.set(-.93,1.553,.42),e.rotation.y=-.95,Ze.add(e);let t=Ie.lidMesh=Uy(.07,.014,Vm(),[.12,.1,.35],Vm(!0));e.add(t),t.position.y=.148,Ie.boots=new Kn;for(let[r,s]of[[0,.12],[.15,-.05]]){let a=new Oe(ee.strayboot.geometry,gn({atlas:"C",live:1,out:!1,gain:.17,probe:[.1,.1,.3]}));a.position.set(r,0,0),a.rotation.y=1.45+s,Ie.boots.add(a)}Ie.boots.position.set(1.18,0,1.8),Ze.add(Ie.boots),Ie.boots.visible=!1,Ie.stain=new Oe(kt(1.55,.66),En(`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=(T-.5)*vec2(2.,2.);float d=length(q*vec2(.92,1.))+.38*(n(T*vec2(9.,4.))-.5)+.16*(n(T*vec2(31.,14.))-.5);float a=smoothstep(.98,.72,d);float rim=smoothstep(.70,.86,d)*a;vec3 r=reflect(normalize(P-eye),normalize(vec3(.05*(n(T*vec2(60.,26.))-.5),1.,.05*(n(T*vec2(52.,30.)+7.)-.5))));float s=pow(max(0.,dot(r,normalize(lampAt-P))),40.)*.5;o=vec4(vec3(.012,.014,.015)+s*lamp*.06,a*(.50+.22*rim));}`,null,{transparent:!0,depthWrite:!1})),Ie.stain.rotation.x=-To/2,Ie.stain.position.set(2.02,.578,2.52),Ie.stain.renderOrder=2,Ie.stain.visible=!1,Ze.add(Ie.stain);let i=[[1.8,.775,.16],[1.86,.79,.03],[1.86,.05,.025],[1.1,.045,.022],[.52,.045,.022],[.46,.02,.03],[.4,.012,-.05]];Ie.wire=new Kn;for(let r=1;r<i.length;r++){let s=j(...i[r-1]),a=j(...i[r]),o=a.clone().sub(s),l=pa([[0,0,0],[0,o.length(),0]],.0052,[70,66,60]);l.position.copy(s),l.quaternion.setFromUnitVectors(j(0,1,0),o.normalize()),Ie.wire.add(l)}Ze.add(Ie.wire),Ie.drop=new Oe(kt(.006,.02),En("void main(){float d=length((T-.5)*vec2(2.,2.));o=vec4(vec3(.62,.66,.66)*smoothstep(1.,.3,d)*.8,1.);}",{},{transparent:!0,depthWrite:!1,blending:es})),Ie.drop.visible=!1,Ze.add(Ie.drop)}function F0(){Object.assign(Ie,{thirdTo:0,lidTo:0,lid:0,cut:!1,falling:null}),Ie.third.rotation.y=Ie.third.base,Ie.third.k=0,Ie.out.visible=!1,Ie.wire.visible=!0,Ie.drop.visible=!1,Ie.boots.visible=!1,Ie.tin.visible=!0,Ie.stain.visible=!1}var Fy=(n,e,t)=>{Ie.falling={at:n.clone(),v:0,y:e,done:t}};function Oy(n,e){if(!Ie.third)return;let t=Ie.third;t.k=(t.k||0)+(Ie.thirdTo-(t.k||0))*(1-Dy(-n*2.2)),t.rotation.y=t.base+t.k*1.75,Ie.out.visible=t.k>.01;let i=ke.dawn.value>.95?t.k:0;Ie.sun.visible=i>.02,Ie.sun.material.uniforms.k.value=i,Ie.lid+=(Ie.lidTo-Ie.lid)*(1-Dy(-n*7)),Ie.lidMesh.position.set(.1*Ie.lid,.143+.1*Ie.lid,.1*Ie.lid),Ie.lidMesh.rotation.z=-.9*Ie.lid,Ie.lidMesh.visible=Ie.lid<.8;let r=Ie.falling;r&&(r.v+=9.8*n,r.at.y-=r.v*n,Ie.drop.visible=!0,Ie.drop.position.copy(r.at),Ie.drop.quaternion.copy(e.quaternion),r.at.y<=r.y&&(Ie.falling=null,Ie.drop.visible=!1,r.done?.()))}var{atan2:Ro,hypot:_d,max:Vy,min:Hy,abs:Gy,exp:Ao,sin:fh,PI:Eo,random:MA}=Math,zy=(n,e,t)=>Vy(e,Hy(t,n)),yd=n=>(n%=2*Eo,n>Eo?n-2*Eo:n<-Eo?n+2*Eo:n),U={state:"gone",x:0,z:0,yaw:0,eyes:1,lids:0,follow:!0,boy:!1,voice:null,mouth:0,turned:0,turn:0,unseen:0,ok:!1,at:j(0,0,0)},Gs,ba,bd=()=>Ot.on&&tn.ok,dh=j(.21935,.70285,.2398),z0=Ro(.727,.687);async function By(){let n=await gd("sit");n.traverse(t=>{t.layers.set(0),t.frustumCulled=!1});let e=n.material;return delete e.defines.HUT,delete e.defines.HFIG,e.defines.BUNKED=1,e.uniforms.live.value=1,e.uniforms.probe.value.set(.1,.1,.42),e.needsUpdate=!0,n.visible=!1,Ze.add(n),n}async function Co(){if(U.ok)return!0;await Cl(),Gs=await By(),ba=await By();let n=ba.geometry,e=n.attributes.position,t=n.index.array,i=[];for(let r=0;r<t.length;r+=3){let s=(e.getY(t[r])+e.getY(t[r+1])+e.getY(t[r+2]))/3,a=_d(e.getX(t[r])-.17,e.getY(t[r])-.7,e.getZ(t[r])-.19);s>.585&&a<.25&&i.push(t[r],t[r+1],t[r+2])}return n.setIndex(TA(e,i)),ba.children.forEach(r=>{r.visible=!1}),U.ok=!0}function TA(n,e){let t=new Map,i=[],r=u=>{let f=[n.getX(u),n.getY(u),n.getZ(u)].map(h=>Math.round(h*2e3)).join();return t.has(f)||(t.set(f,i.length),i.push(i.length)),t.get(f)},s=u=>{for(;i[u]!==u;)u=i[u]=i[i[u]];return u},a=e.map(r);for(let u=0;u<a.length;u+=3)i[s(a[u])]=s(a[u+1]),i[s(a[u+1])]=s(a[u+2]);let o=0,l=9;for(let u=0;u<e.length;u++){let f=_d(n.getX(e[u])-dh.x,n.getY(e[u])-dh.y,n.getZ(e[u])-dh.z);f<l&&(l=f,o=s(a[u]))}let c=[];for(let u=0;u<e.length;u+=3)s(a[u])===o&&c.push(e[u],e[u+1],e[u+2]);return c}var AA=new Mt,EA=new Mt,RA=new Mt,CA=j(2.6,.775,2.49);function IA(n){let e=j(.684,.092,-.724).normalize(),t=j(.727,0,.687).cross(e).normalize(),i=e.clone().cross(t),r=j(-.16-.3*n,.98-.62*n,-.1-.8*n).normalize(),s=j(1,.2,0),a=s.cross(r).normalize(),o=r.clone().cross(a).normalize();U.pillow={m:RA.makeBasis(a,o,r),at:CA},ba.quaternion.setFromRotationMatrix(EA.makeBasis(a,o,r).multiply(AA.makeBasis(e,t,i).invert())),ba.position.set(2.6,.775,2.49).sub(dh.clone().applyQuaternion(ba.quaternion))}function PA(){let n=U.state,e=ee.ravishape;ee.ravicover.visible=ee.kitbag.visible=!1,e.visible=n==="lie",ee.ravioff.visible=n!=="lie",Ie.stain.visible=n!=="lie",n==="lie"&&(ga(e,.235),e.scale.y=.8,e.position.y=.51)}function cn(n,e={}){Object.assign(U,{state:n,boy:!1,follow:!0,eyes:1,turned:0,stare:0,rub:0,gain:.5,bright:0},n==="sit"?{x:1.55,z:1.88}:n==="lie"?{x:2.6,z:2.5}:{},e),U.lids=1-U.eyes,U.turn=U.turned,U.ok&&(PA(),n==="sit"&&(Gs.rotation.y=U.yaw=Ro(re.position.x-U.x,re.position.z-U.z)-z0,U.face=U.yaw+z0),n==="stand"&&e.yaw==null&&(U.yaw=B0())),Ie.boots.visible=n==="lie",U.unseen=0,wd(0)}var B0=()=>Ro(re.position.x-U.x,re.position.z-U.z),Zn=()=>U.state==="stand"?j(U.x+fh(U.yaw)*.1,U.boy?1.5:bd()?1.56:1.45,U.z+Math.cos(U.yaw)*.1):U.state==="sit"&&bd()?j(U.x-.1,1.235,U.z):U.state==="sit"?(Gs.updateMatrixWorld(),dh.clone().applyMatrix4(Gs.matrixWorld)):j(2.6,.82,2.49),O0=new H,xd=new H;function Kt(n=1.12){if(U.state==="gone")return!1;O0.set(0,0,-1).applyQuaternion(re.quaternion);let e=Zn();xd.copy(e).sub(re.position);let t=xd.length(),i=Math.atan(.42/t),r=Math.atan(Math.tan(re.fov*Eo/360)*re.aspect);return Gy(yd(Ro(xd.x,xd.z)-Ro(O0.x,O0.z)))<r*n+i}function wd(n){if(!U.ok||M.stay)return;let e=U.state;U.unseen=Kt()?0:U.unseen+n,U.time=(U.time||0)+n,Gs.visible=e==="sit"&&!bd(),ba.visible=e==="lie"&&!bd(),Ve.ravi.on=e==="stand"&&!U.boy,Ve.it.on=e==="stand"&&U.boy,!U.stare&&U.eyes&&U.time>(U.blinkAt||0)&&(U.blinkAt=U.time+2.4+MA()*3.5);let t=U.stare?9:U.time-(U.blinkAt||0)+.2,i=t>0&&t<.2?fh(t/.2*Eo):0;U.lids+=(1-U.eyes-U.lids)*(1-Ao(-n*9));let r=U.voice?.energy?.()||0;if(U.mouth+=(r-U.mouth)*(1-Ao(-n*(r>U.mouth?32:14))),e==="sit"||e==="lie"){let s=(e==="sit"?Gs:ba).material.uniforms,a=s.expression.value;if(a[0]=U.lidsNow=Vy(U.lids,i),a[1]=U.mouth,a[2]=.12*U.mouth,a[3]=0,e==="sit"){Gs.position.set(U.x,.565,U.z);let o=U.follow?yd(B0()-z0-Gs.rotation.y):0;Gy(o)>.75&&(Gs.rotation.y+=(o-Math.sign(o)*.75)*(1-Ao(-n*1.2)));let l=Zn(),c=Ro(re.position.y-l.y,_d(re.position.x-l.x,re.position.z-l.z)),u=s.gaze.value,f=n?1-Ao(-n*(U.stare?7:2.6)):1;u[0]+=(zy(U.follow?o:U.glance||0,-.8,.8)-u[0])*f,u[1]+=(zy(U.follow?-c*.8:.22,-.4,.4)+.05*U.mouth-u[1])*f,s.gesture.value[0]=-.62+.02*fh(U.time*1.3),s.gesture.value[2]=.02*fh(U.time*.9)}else U.turn+=(U.turned-U.turn)*(1-Ao(-n*2)),IA(U.turn)}if(e==="stand"){if(U.to){let a=U.to[0]-U.x,o=U.to[1]-U.z,l=_d(a,o),c=Hy(l,n*(U.speed||.55));l>.01?(U.x+=a/l*c,U.z+=o/l*c,U.stride=(U.stride||0)+c,U.yaw+=yd(Ro(a,o)-U.yaw)*(1-Ao(-n*6)),U.stride>.42&&(U.stride=0,U.onStep?.())):(U.to=null,U.arrived?.())}else U.follow&&(U.yaw+=yd(B0()-U.yaw)*(1-Ao(-n*(U.stare?5:1.6))));let s=U.boy?Ve.it:Ve.ravi;Object.assign(s,{x:U.x,z:U.z,yaw:U.yaw,y:U.y||0,lit:1,warm:0,rx:(U.stoop||0)*Math.cos(U.yaw),rz:-(U.stoop||0)*fh(U.yaw),gain:U.boy?U.bright||.24:U.gain||.5})}}function wa(){Object.assign(U,{state:"gone",to:null,voice:null,stare:0,rub:0,boy:!1,stoop:0}),U.ok&&wd(0)}var Dl=(n,e,t=.55)=>new Promise(i=>{U.speed=t,U.to=[n,e],U.arrived=()=>{U.arrived=null,i()}});var Wy={h_light:"Eh, Lee. Got light or not?",y_phone:"That thing still works?",h_phone:"Still working lah. One wire, straight to our bunk. Tonight who got to answer? You and me, idiot.",y_gun:"That gun damn heavy, you know.",h_stupid:"Who ask you to take my turn? Stupid.",h_thanks:"Thanks, bro.",h_sunday:"Sunday come my house. My mum\u2019s cooking. You wash the plates.",h_door:"Eh. You know why our bunk got three doors?",y_dont:"Don\u2019t start.",h_last:"Last time got one recruit. Rahim. Same march as us. Sergeant asked, Rahim here or not? Somebody shouted, here!",y_then:"Then?",h_found:"Next morning they found him. In this drain. Until now nobody knows who shouted.",y_look:"That night nobody go and look for him?",h_look:"Look for what? Everybody\u2019s here, what. They say he still calls for help from the range.",h_face:"Then you go out and find him. And somebody else comes back, wearing your face.",y_who:"Who told you all this rubbish?",h_batch:"Last batch lah.",y_third:"Then the third door?",h_third:"For him lah. In case he follows us in.",y_shut:"Can shut up or not.",y_people:"Eh. Got people.",h_where:"Where? You need glasses lah.",y_plank:"That plank cracked just now, you know. Go round by the range road?",h_twenty:"Twenty minutes. Sergeant counts us in five. One by one should be okay lah.",y_first:"Then you go first. Before it breaks.",h_first:"You go first.",y_you:"You.",h_draw:"Aiyah, draw lah. I break one match. Long one goes first.",h_lucky:"Wah, lucky.",s_run:"Lightning! Everybody, back to the bunk! Run!",h_lee1:"Lee!",h_lee2:"LEE!",s_count:"Five. Six. Seven.",s_here:"Lee! Your buddy here or not?",y_here:"He\u2019s here, Sergeant!",s_eight:"Eight! Go, go, go!",s_tan:"Tan.",s_lim:"Lim.",s_wee:"Wee.",s_hafiz:"Hafiz.",s_kumar:"Kumar.",s_goh:"Goh.",s_lee:"Lee.",s_ravi:"Ravi.",s_ravi2:"Ravi?",r_tan:"Here, Sergeant.",r_lim:"Here, Sergeant.",r_wee:"Here, Sergeant.",r_hafiz:"Here, Sergeant.",r_kumar:"Here, Sergeant.",r_goh:"Here, Sergeant.",present:"Here, Sergeant.",r_ravi:"Here, Sergeant.",s_correct:"Eight. Correct.",s_watch:"Lee. Ravi. You two watch the phone tonight.",y_heard:"I heard you shout just now. I should have waited.",i_relax:"Relax lah.",y_scold:"You can scold me, you know.",i_thanks:"Thanks, bro.",i_looking:"Looking for what?",i_keep:"Why you keep looking at me?",y_tart:"Last one. You want?",i_tart:"You eat lah. My stomach pain.",y_shoulder:"Shoulder still pain?",i_pain:"Pain.",i_eyes:"Eh! My eyes!",i_fell:"I fell in, what.",i_touch:"Don\u2019t touch that.",i_take:"You sleep lah. I take.",i_every:"Bunk 44. Everybody\u2019s here.",y_whowas:"Who was it?",i_wrong:"Wrong number.",i_wrong2:"Wrong number again. Sleep lah.",y_bunk:"Bunk 44.",p_lee:"Lee? Lee! Come out here, faster! Bring the medic! It\u2019s Ravi! I\u2019m at the hut!",p_leg:"My leg kena trapped. I just got out. Lee, got a lot of blood.",i_who:"Who is it?",y_hes:"He says he\u2019s you.",i_dont:"Don\u2019t listen to him.",y_why:"Why?",i_forgot:"You forgot already? He still calls for help from the range. You send Sergeant out there, the one who comes back won\u2019t be Sergeant.",p_who:"Who\u2019s that?",p_voice:"Lee. That\u2019s my voice.",p_notme:"Lee, that\u2019s not me!",i_good:"See? He\u2019s good, right?",q_sun:"What are we doing on Sunday?",p_sun:"My house! You wash the plates!",i_sun:"My mum\u2019s cooking. You wash the plates.",q_gun:"Who carried the gun today?",p_gun:"You!",i_gun:"You lah. My turn, but you carried.",q_plank:"What happened at the plank?",p_plank:"It broke. I shouted for you.",i_plank:"I fell in. I climbed out. You never even wait for me.",q_sho:"Which shoulder?",p_sho:"Right lah!",i_sho:"Left.",y_sho:"Since when left?",i_sho2:"Both pain lah. Carry so much stuff today.",q_tart:"Who gets the last tart?",p_tart:"Me! You touch my tart, you die!",i_tart2:"You eat lah.",y_tart2:"You always fight me for it.",i_tart3:"I told you already. My stomach pain.",q_match:"Where\u2019s your match?",i_match:"The short one? Drop already, in the water.",p_match:"In my pocket.",p_long:"It\u2019s long.",y_cannot:"Cannot be. I pulled the long one.",p_both:"Both also long. I never broke any. You carried my gun the whole day. If I say you go first, you sure don\u2019t want.",y_both:"He says both matches were long.",i_how:"How would he know that?",y_how:"How would you not know?",i_please:"Don\u2019t tell Sergeant. Please.",p_nomore:"Lee. No more questions. Please.",p_listen:"Lee. Listen to me.",i_listen:"Lee. Listen to me.",p_down:"Don\u2019t put down.",i_down:"Put down.",p_still:"Lee? You still there?",i_sleep:"Good. Sleep.",p_weak:"Lee. I blacked out.",p_weak2:"Never mind if you don\u2019t believe me. Just don\u2019t put down, can?",y_wake:"Everybody wake up! Hafiz, get Sergeant and the medic! Somebody\u2019s bleeding at the range hut!",t_who:"Who? Everybody\u2019s here, what.",p_tell:"Lee. When Sergeant counted, what did you tell him?",y_said:"I said you\u2019re here. I heard you shout. I still said you\u2019re here.",p_lee3:"Lee.",y_what:"What?",p_story:"The story I told you just now.",p_rahim:"That\u2019s what happened to Rahim.",y_ravi:"Ravi? Ravi?",s_medic:"Medic, start the jeep! Range road, all the way round!",s_who:"Lee. Who\u2019s out there?",i_nobody:"Nobody, Sergeant. He had a bad dream.",s_first:"Lee. At the track. You looked first, or you said first?",y_said2:"I said first, Sergeant. Then I looked.",y_nothere:"He\u2019s not here. He\u2019s at the hut.",a_out:"Don\u2019t make me go out again. It\u2019s so cold.",a_nobody:"Nobody came back for me.",s_rahim:"Rahim.",s_know:"I know. I was supposed to.",s_wait:"Rahim. Wait for me.",s_stay:"Hafiz, stay on the phone, keep Ravi talking! Lee, with me!",m_eat:"Lee, eat more. You so skinny.",y_wash:"Auntie, later I wash.",m_wah:"Wah. Since when you so hardworking?",y_promise:"Ravi made me promise.",m_quiet:"This boy, ah. Since yesterday come home, so quiet.",m_nice:"Boy. Nice or not?",i_cooking:"Relax lah. My mum\u2019s cooking.",s_opened:"They opened the range just now. They found Ravi in the hut. The phone was still in his hand.",s_died:"The medic thinks he died early Saturday morning.",s_counted:"I counted him myself. I saw his face.",s_call:"Lee. Who did he call?",s_go:"Lee, you know the way. Go! I\u2019m right behind you.",z_talk:"Ravi. Ravi, talk to me.",z_stay:"Ravi. Don\u2019t sleep. They\u2019re coming.",z_late:"Ravi? Ravi, can you hear me?",s_back:"I came back.",s_where:"Where\u2019s his buddy?",y_call:"Ravi!",r_slow:"Damn slow, you all.",y_sorry:"Sorry, bro. I heard you. I heard you both times.",r_later:"Later then I scold you.",s_there:"Lee! He\u2019s there or not?",y_sure:"He\u2019s here, Sergeant.",y_broke:"You said you broke it.",r_carry:"You carried my gun the whole day. If I say you go first, you sure don\u2019t want.",d_hold:"Hold his hand! Keep him awake!",d_lift:"Okay. One, two, three. Lift.",r_plates:"You wash the plates. All the plates.",s_eh:"Eh.",s_together:"This time we go back together.",y_hosp:"In hospital, Sergeant.",s_seven:"Seven present. One in hospital. All accounted for.",s_rec:"Recruit Rahim.",s_rec2:"Recruit Rahim.",a_here:"Here, Sergeant.",s_nine:"Nine years ago, it was me who shouted. You were my buddy. I thought you were right behind me.",s_bed:"Then I saw your bed. Empty. I should have told them. Every hour it got harder to say.",s_batch:"Every batch tells your story. I never said it was me.",s_sorry:"Sorry, bro.",a_home:"Can go home already?",s_can:"Can.",s_shout:"Rahim. It was me who shouted. I thought you were right behind me. Sorry, bro.",y_sorry2:"Sorry, bro.",r_stupid:"Stupid."};var Md=[1.95,.75,2.55],Io=[1.72,.88,.24],Td=0,Sd=()=>fe.now>=Td,qy=()=>{Td=0};async function kn(n,e,t,i=.3){for(;!Sd();)await et(Sd);let r=X(n,t),s=r.len||1.5;return Td=fe.now+s+i,Jt(Wy[n],e,s+.7),r}var Qt=async(n,e=.3)=>{let t=await kn(n,"You",{via:"head",g:1,wet:.35},e);await k(t.len+e)},ft=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await kn(n,"Sergeant",{at:e,g:2.3,wet:.8,...i},t);await k(r.len+t)};async function V0(n,e=.5,t={}){if(!M.held)return!1;let i=await kn(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!M.held)return i.stop(),!1;let r=await et(()=>!M.held,i.len+e);return r&&(i.stop(),Td=fe.now),!r}async function Xy(n,e,t){for(await k(Math.random()*3);;)if(t()){let i=X("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});_.breaths.push(i),await k(i.len+.3+Math.random()*1.4)}else await k(.4)}var Yy=()=>{for(let n of _.breaths)n.stop(.25);_.breaths=[]},Po=async(n,e)=>{await k(n),e()};var Qe={on:!1,x:.1,y:1.45,z:-.7,k:0},$i;function Zy(n){$i||($i=new Oe(kt(3.4,3.4),En("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:es})),$i.frustumCulled=!1,$i.visible=!1,$i.layers.enable(1),Ze.add($i)),Qe.k+=((Qe.on?1:0)-Qe.k)*(1-Math.exp(-n*9)),$i.visible=Qe.k>.01,$i.visible&&($i.position.set(Qe.x,Qe.y,Qe.z),$i.quaternion.copy(re.quaternion),$i.material.uniforms.k.value=Qe.k*(.93+.07*Math.sin(fe.now*23)))}var Jy=()=>{Qe.on=!1,Qe.k=0,$i&&($i.visible=!1)};var{random:Ad,hypot:LA,min:G0,max:ph,PI:DA,sin:W0,abs:$y}=Math,Ky=j(0,1,0),Sa=[.2,1,.15],Be={};async function Wn(n,e=.45,t={}){let i=await kn(n,"Ravi",{at:Be.voice||Sa,g:2.1,wet:.15,ref:1.2,face:!!A.pose,...t},e);A.voice=i,await k(i.len+e),A.voice=null}var Ui=async(n,e=.35)=>{let t=await kn(n,"You",{via:"head",g:1},e);await k(t.len+e)},q0=(n,e=!0)=>{M.flash=n,k(.1).then(()=>{M.flash=n*.75}),k(.22).then(()=>{M.flash=ph(M.flash,n*.9)}),e&&X("thunder"+(Ad()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},Qy=n=>{Object.assign(M.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},H0=()=>Mo(-.068+.03*Be.k,-.132+.007*Be.k,-.43);function NA(){let n=()=>(Be.lit?j(-.42,.9,-.05):j(-.92,.34,-.12)).normalize().transformDirection(re.matrixWorld);A.stick=1,pn(()=>{let e=A.at.clone().addScaledVector(n(),-.046);return A.base=e,{at:e,up:Be.lit?j(.75,.55,.35).transformDirection(re.matrixWorld):j(-.3,1,.2),sx:Be.lit?.44:.3,sy:Be.lit?-.56:-.46,sz:Be.lit?-.12:-.02}},"pinch","i")}var UA=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!Be.strike||(i=ph(i,Math.hypot(s-n.x0,a-n.y0)/e),Be.k=.8-1.65*Et(i),!r&&i>.18&&(r=!0,X("strike",{at:[.95,.95,.45],g:1,rate:.95+Ad()*.1}),He(10)),i>=1&&(t=!0,Be.struck=!0))},up(s){if(!(t||!Be.strike)){if(Be.k=.8,Ce.assist&&!s?.cancelled){t=!0,r||X("strike",{at:[.95,.95,.45],g:1}),Be.struck=!0;return}s?.cancelled||!r||(Be.tries++,A.flame=.95,He(12),fi("Swipe farther across the box",1/0))}}}};xa([{id:"strike",when:()=>A.on&&Be.strike,hit:()=>.001,grab:UA},{id:"draw",when:()=>A.on&&Be.draw,hit:()=>.001,grab:n=>{let e=s=>{let a=ds(s),o=io(a);return Math.hypot(o.x-n.x0,o.y-n.y0)},t=[e(0),e(1)],i=t[0]<t[1]?0:1;if(Be.pick>=0||t[i]>86)return Be.pick<0&&fi("Touch either red match head",1/0),{move(){},up(){}};Be.pick=i,kA(i),He(8),Gt();let r=s=>{Be.pulled=ph(Be.pulled,s),xe.pull[i]=Be.pulled};return Be.pulled=0,xe.pull[1-i]=0,{move(s,a){Be.draw&&r(Et(LA(s-n.x0,a-n.y0)/G0(96,innerHeight*.13),0,.98))},async up(s){if(Be.draw){if(s.cancelled){xe.pull[i]=Be.pulled=0,Be.pick=-1,Vn(),fi("Touch either red match head",1/0);return}for(;Be.draw&&Be.pulled<1;)r(G0(1,Be.pulled+.08)),await k(.03)}}}}}]);async function Ed(){for(let o in Be)delete Be[o];Object.assign(Be,{k:.8,tries:0}),_.phase="hut";let n=Ll(),e=!1;if(await Mi("2145","Pulau Tekong, 1996. A night march. Ten minutes\u2019 rest.",3.6),n.then(o=>{e=o?"yes":"no"}),await et(()=>e,14),e!=="yes")return;uh(),_a(!0),Object.assign(A,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),Ni("lean"),Qy({moon:.3,spill:.22}),Object.assign(M.L,M.T),dn("hut"),tt("fan",0,.1),tt("zinc",1,1.2),tt("rain",.7,1),tt("rainOut",0,.1),tt("night",.8,1),S.onStep=()=>A.on&&X("mud"+(Be.step=((Be.step||0)+1)%3),{at:[S.p.x,.05,S.p.z],g:.9}),await Ft(0,1.8),await Ee("My buddy Ravi and I told Sergeant we had to pee.",3.2),await Ee("Goh watched our rifles. We took the short cut to the hut, to smoke.",4),await Wn("h_light",.3),A.box=!0;for(let o=0;o<=12;o++)A.boxK=o/12,await k(.03);A.at.copy(H0()),Be.lit=!1,NA(),Be.strike=!0;let t=fe.now,i=!1;for(;!Be.struck;)A.at.copy(H0()),!i&&fe.now-t>.6&&!Be.tries&&(i=!0,Gn("Swipe across the box",()=>A.at,{first:0,words:1})),await et(()=>Be.struck,.001);Be.strike=!1,Gt(),X("flare",{at:[.9,1,.45],g:1.1}),He([10,20,30]),A.flame=1.6,A.flameTo=1,Be.lit=!0,A.expo=2;let r=H0(),s=j(.375,.925,.285);await k(.45);for(let o=1;o<=40;o++)A.at.lerpVectors(r,s,gt(o/40)).y+=.05*W0(o/40*DA),o===8&&(A.box=!1),await k(.028);await k(.35),A.emberTo=1,X("puff",{at:Sa,g:.5,rate:1.5}),await k(1.1),A.emberTo=.5;let a=j(.6,1,.33);for(let o=1;o<=24;o++)A.at.lerpVectors(s,a,gt(o/24)),await k(.03);X("puff",{at:Sa,g:.8}),await Ee("One match, two cigarettes. Two matches left in the box.",3.2),A.flameTo=.55,await k(.5),A.flame=0,A.flameTo=0,X("fizz",{at:[.6,1,.3],g:.8}),A.stick=0,Vn(),await k(.35),Ni(""),await k(.6),Ni("sit"),A.expo=2.5,X("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])M.tubeF=o,M.L.tube=M.T.tube=1,await k(.07);X("tap",{at:[-.3,.6,.5],g:.9}),await k(.4),M.tubeF=1,await k(.7),n_(),A.smile=.35,A.tilt=.035,A.arm=-.22,A.brow=.3,A.glance=.38,S.grab||wt(...ee.hutphone.position.toArray(),1.3),Jt("(An old telephone on the wall. BUNK 44.)","",3,2),await k(1.4),await Ui("y_phone",.25),A.smile=.7,A.arm=-.5,await Wn("h_phone",.5),A.glance=0,OA(),A.smile=0,A.brow=.5,A.tilt=-.07,A.rub=1,await Ee("Ravi was rubbing his right shoulder again.",2.8),await Ee("It was his turn to carry the machine gun. But if the medic saw that shoulder, he couldn\u2019t go home for the weekend.",5.6),A.rub=0,await Ee("So I carried it the whole day.",2.6),await Ui("y_gun",.25),A.smile=.8,A.brow=-.2,A.tilt=.05,await Wn("h_stupid",.7),A.smile=.35,A.brow=.5,A.nod=.1,await Wn("h_thanks",.8),A.nod=0,A.emberTo=1,X("puff",{at:Sa,g:.5}),await k(1),A.emberTo=.45,A.smile=.85,A.arm=-.5,await Wn("h_sunday",.8),A.smile=.3,A.brow=.4,A.arm=-.3,await Wn("h_door",.3),await Ui("y_dont",.3),A.tilt=.05,await Wn("h_last",.4),await Ui("y_then",.3),A.smile=0,A.brow=.2,A.glance=.3,await Wn("h_found",.6),A.glance=0,await Ui("y_look",.3),A.brow=.6,await Wn("h_look",.5),await Ui("y_then",.3),A.arm=-.6,A.tilt=-.06,tt("zinc",.55,1),tt("night",.3,1),await Wn("h_face",.8),await Ui("y_who",.3),A.smile=1,A.brow=.8,await Wn("h_batch",.5),await Ui("y_third",.4),A.smile=.1,A.brow=.1,A.glance=-.42,await Wn("h_third",.7),A.glance=0,await Ui("y_shut",.5),await jy(),await e_(),await t_(),await i_()}async function jy(){Be.listening=!0,A.smile=.2,A.glance=-.42,tt("zinc",.3,.5),tt("rain",.25,.5),await yt("field",1),await k(.6),A.near=A.extra=!0,q0(1),He(22),await k(.95),Ce.sway||await et(()=>ke.flash.value<.09,3),A.extra=!1,await k(.5),await Ui("y_people",.2),A.glance=-.3,await Wn("h_where",.5),q0(.8),await k(1.3),A.near=!1,yt("talk",.9),A.glance=0,tt("zinc",1,.8),tt("rain",.7,.8),Be.listening=!1,await k(.8)}async function e_(){A.smile=0,A.brow=.4,await Ui("y_plank",.3),A.glance=.6,await Wn("h_twenty",.4),A.glance=0,await Ee("The short cut was one plank over a deep drain. The rain was filling it up.",4),await Ui("y_first",.2),A.brow=-.3,await Wn("h_first",.15),await Ui("y_you",.15),A.brow=.6,A.smile=.4,await Wn("h_draw",.4),A.glance=-.8,A.arm=-.7,M.tubeF=.25,X("cloth",{at:Sa,g:.6}),X("tap",{at:Sa,g:.6,rate:1.9,delay:.7}),await Ee("He turned away to break it.",2.4),M.tubeF=.7,A.glance=0}async function t_(){let n=j(.62,.84,.16),e=0;A.glance=0,A.brow=.2,M.tubeF=.42,S.drawn=!1,yt("draw",1.5),Object.assign(xe,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),xe.hold=()=>{let s=So(e,!0);xe.at.copy(s.at).addScaledVector(s.arm,-.018),xe.arm.copy(s.arm),xe.up.copy(s.arm).cross(Ky).normalize().lerp(Ky,1-e)},X("cloth",{at:Sa,g:.5});for(let s=1;s<=24;s++)e=gt(s/24),await k(.03);await Ee("He held out his fist. Two match heads.",2.4),Be.draw=!0,Be.pick=-1,Be.pulled=0,k(.6).then(()=>{Be.draw&&Be.pick<0&&Gn("Pull out one match",()=>ds(0).lerp(ds(1),.5),{first:0,words:1.2})}),await et(()=>Be.pulled>=1),Be.draw=!1,Gt(),S.drawn=!0;let t=Be.pick,i=ds(t);xe.show[t]=!1,He(16),X("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=Mo(.015,-.024,-.38);A.at.copy(i),A.base=null,FA();for(let s=1;s<=20;s++)A.at.lerpVectors(i,r,gt(s/20)),await k(.03);xe.pull[1-t]=-.9,await k(.5),X("cloth",{at:Sa,g:.4});for(let s=23;s>=0;s--)e=gt(s/24),await k(.03);await Ee("Long. So I went first.",2.2),await Wn("h_lucky",.3),await Ee("He put the other one in his pocket, quickly. He didn\u2019t show me.",3.4);for(let s=1;s<=14;s++)A.at.lerpVectors(r,Mo(.12,-.42,-.3),gt(s/14)),await k(.03);A.stick=0,Vn(),X("cloth",{via:"head",g:.3}),xe.show=[!1,!1],xe.on=!1,xe.k=0,xe.hold=null,So(0),await yt("hut",1.2)}var kA=n=>pn(()=>({at:ds(n).add(j(0,.001,0)),up:j(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),FA=()=>{A.stick=1,pn(()=>{let n=j(-.3,.95,.05).normalize().transformDirection(re.matrixWorld);return A.base=A.at.clone().addScaledVector(n,-.046),{at:A.base,up:j(1,.25,.35).transformDirection(re.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},OA=()=>{S.grab||wt(.19,.99,.2,1.25)};async function n_(){for(;A.on&&A.pose==="sit"&&M.T.tube&&(await k(5+Ad()*6),!!M.T.tube);)Be.listening||(M.tubeF=.25,await k(.07),M.tubeF=1,await k(.09),M.tubeF=.5,await k(.05),M.tubeF=1)}async function i_(){X("whistle",{at:[11,1.5,-6],g:1.3,ref:4}),Jt("(A whistle, from the track.)","",2,2),A.smile=0,A.brow=-.6,A.glance=.65,await k(1.1),S.grab||wt(4,1.1,-5,1.6),await ft("s_run",[11,1.5,-6],.2,{g:3,ref:4,wet:.5}),M.T.tube=0,M.tubeF=0,X("torch",{at:[-.3,.6,.5],g:.9}),A.emberTo=A.ember=0,A.torch=!1,Ni(""),Be.phase="cross",S.breath=2.4,A.expo=3,await yt("hutout",1.1),tt("zinc",.35,.6),tt("rain",1.6,.4),A.beamAt.set(3.6,1.35,-2.1),A.beamAim.set(4.3,.05,-2.3),A.beamTo=1.4,await Ee("Ravi was right behind me.",2),await yt("plank",1.4),X("drag",{at:[4.2,0,-2.3],g:.6,rate:1.5}),await yt("across",1.5),q0(1.2,!1),X("thunder0",{at:[9,5,-9],g:1.3,ref:5});for(let e of[3.2,2.4,2.9,1.7])M.flash=e,await k(.09);X("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),Jt("(Behind you, wood snaps.)","",2.4,2),S.shake=.5,He([30,40,60]),A.beamTo=0,await k(1.1),Be.voice=[4.1,-.7,-1.9],await Wn("h_lee1",.6,{g:2.4,ref:1.8}),Gn("Drag to look back",null,{words:.3,secs:3.4});let n=fe.now;await et(()=>Math.abs(S.ox)>1.2,2.6),Math.abs(S.ox)>1.2&&await Ee("I couldn\u2019t see anything. Only white.",1.9),await Wn("h_lee2",.7,{g:2.7,ref:1.8,wet:.5}),Gt(),yt("flee",9),await Ee("I heard him. Both times.",2.6),await Ee("I told myself it was only thunder. I told myself he was shouting at me to run.",4.4),await Ee("I was scared. So I ran.",2.4),Xi(.2,.6),await zA()}var Nl;function X0(n){if(!n){Nl?.forEach(r=>{r.visible=!1});return}if(!Nl){let r=En("void main(){vec3 n=normalize(N),v=normalize(eye-P);float r=pow(1.-abs(dot(n,v)),2.5);o=vec4(vec3(.010,.013,.017)+vec3(1.,.93,.78)*r*.05,1.);}");Nl=[0,1,2,3].map(s=>{let a=new Oe(ee.fig_ravi.geometry,r),o=new Oe(new js(.035,.98,.07),r);return o.position.set(s%2?.24:-.24,1.05,.16),o.rotation.set(.25,0,s%2?.5:-.5),a.add(o),a.traverse(l=>{l.layers.set(1),l.frustumCulled=!1}),Ze.add(a),a})}let e=j(Qe.x-S.p.x,0,Qe.z-S.p.z).normalize(),t=j(-e.z,0,e.x);Nl.forEach((r,s)=>{let a=[[2,-.42],[2.5,.4],[2.9,-.1],[3.2,.72]][s];r.visible=!0,r.userData={d:a[0],s:a[1],off:[2.1,3,3.8,5.2][s],f:e,sd:t,base:S.p.clone()},r.rotation.y=Ad()*6});let i=fe.now;(async()=>{for(;Nl[0].visible;){let r=fe.now-i;Nl.forEach((s,a)=>{let o=s.userData,l=ph(0,r-o.off),c=o.base.clone().addScaledVector(o.f,o.d+l*1.6).addScaledVector(o.sd,o.s+l*(o.s<0?-.5:.5));s.position.set(c.x,-ph(0,.1-$y(W0(r*1.3+a))*.1)+(l?$y(W0(l*8))*.03-.34*G0(1,l*1.2):0),c.z),s.visible=a===0||l<2.2,a===0&&l>2.2&&(s.position.y=-9),s.rotation.y+=((l?Math.atan2(o.f.x,o.f.z):Math.atan2(o.f.x,o.f.z)+(a%2?1.4:-1.4))-s.rotation.y)*.08,s.rotation.x=l?.16:.08}),await k(.03)}})()}async function zA(){for(let r=0;r<7;r++)X("mud"+r%3,{via:"head",g:.7,delay:r*.27});await Ft(1,.5),await k(1.5),Be.voice=null,dn("track"),Qe.on=!0,Object.assign(Qe,{x:S.p.x+4.4,y:1.62,z:S.p.z-.9}),Qe.k=1,X0(!0);for(let r=0;r<4;r++)X("clack",{at:[S.p.x+1.4,.4,S.p.z+.5-r*.4],g:.5,delay:.3+r*.5,rate:.8});await Ft(0,.6),Jt("(The track. Everybody is grabbing his rifle.)","",2.4,2),await k(1.2);let n=[S.p.x+2.2,1.6,S.p.z-.5];await ft("s_count",n,.15,{ref:3}),He(12),await ft("s_here",n,.1,{ref:3}),Xi(0,1),await Ee("He was right behind me. He had to be.",2.2);let e=!1;(async()=>{for(;!e;)await et(()=>e,6),e||await ft("s_here",n,.1,{ref:3})})(),await Xn([{t:"\u201CHe\u2019s here, Sergeant!\u201D",id:"here"}]),e=!0,_.lied=!0,He(20),await Ui("y_here",.25),Pt(.35,.3),Object.assign(Ve.ravi,{on:!0,x:S.p.x-.98,z:S.p.z-.16,yaw:1.4,y:0,lit:1.4,warm:0,gain:.62,rx:0,rz:0}),ee.fig_ravi.layers.enable(1),M.stay=!0,M.beam=null,X("mud1",{at:[S.p.x-.9,.1,S.p.z-.1],g:1}),Gn("Turn around",null,{words:.5});let i=()=>{let r=S.yaw+S.ox,s=Math.atan2(-(Ve.ravi.x-S.p.x),-(Ve.ravi.z-S.p.z));return Math.cos(r-s)>.86};await et(i,5)||wt(Ve.ravi.x,1.45,Ve.ravi.z,1.5),await et(i,4),Gt(),He([14,60,14]),Ve.ravi.yaw=Math.atan2(S.p.x-Ve.ravi.x,S.p.z-Ve.ravi.z),A.beamAt.set(S.p.x+.9,1.75,S.p.z-.5),A.beamAim.set(Ve.ravi.x,1.42,Ve.ravi.z),A.beamTo=1.1,await k(.9),Jt("(Ravi. Soaking wet. He reaches past you and takes the last rifle.)","",3.2,0),X("cloth",{at:[Ve.ravi.x,1,Ve.ravi.z],g:.8}),X("clack",{at:[S.p.x+.3,.6,S.p.z],g:.8,rate:.8,delay:1}),await k(2.9),await ft("s_eight",n,.2,{ref:3}),Pt(1,1),await Ft(1,.8),X0(!1),ee.fig_ravi.layers.disable(1),Ve.ravi.on=!1,M.stay=!1,Qe.on=!1,Qe.k=0;for(let r=0;r<8;r++)X("mud"+r%3,{via:"head",g:.6-r*.05,delay:r*.26});Rd(),await k(1.4)}var r_=()=>{X0(!1),A.on&&Rd()},s_=()=>Be.strike?A.at.clone():Be.draw?ds(0).lerp(ds(1),.5):null;function Rd(){xe.hold=null,xe.on=!1,xe.k=0,_a(!1),S.onStep=null,S.breath=1,fr(null),Vn(),A.stick=0,A.box=!1,A.near=A.extra=!1,A.beam=A.beamTo=0,M.tubeF=1,Ni(""),tt("zinc",0,.4),tt("rain",1,.6),tt("rainOut",1,.4),tt("night",1,.6),tt("fan",1,.6),Object.assign(M.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(M.L,M.T)}async function a_(n){for(let t in Be)delete Be[t];Object.assign(Be,{k:.8,tries:0}),_.phase="hut",await Ll(),uh(),_a(!0),Object.assign(A,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:.4,emberTo:.4,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.5}),Ni("sit"),Qy({tube:1}),Object.assign(M.L,M.T),dn("hut"),tt("fan",0,.1),ke.shut.value=0,n_();let e=[jy,e_,t_,i_];for(let t of e.slice(n))await t()}var Ul=n=>document.querySelector(n),Cd=()=>{},o_=n=>{Cd=n},BA={wrong:["The wrong Ravi","On Monday they opened the range and found Ravi. His mum said cannot be, he was just here for dinner.","You believed the one beside you, and pulled the wire out."],nobody:["Nobody went looking","He shouted for me two times at the drain. He called me two times on the phone. I heard him every time.","You put the phone down both times."],present:["All present","On Monday they opened the range and found him. That phone has only one wire. It can\u2019t get a wrong number.","You let him answer the phone, both times."],both:["Both of us","He went back for his buddy after nine years. I went back for mine after nearly three hours. Both of us were late.","You only got Sergeant the second time Ravi called."],seven:["Seven at roll call","Ravi was in hospital for a month. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.","You got Sergeant the first time Ravi called."]};function kl(n){if(_.ended)return;_.ended=!0;let[e,t,i]=BA[n];Ce.nights++,fl.includes(n)&&!Ce.found.includes(n)&&Ce.found.push(n),Ce.resume={at:"phone",tin:!!_.tin},Ii(),fo(!1);let r=Ul("#outcome");r.querySelector("h1").textContent=e,r.querySelector("p").textContent=t,r.querySelector("aside").textContent=i,Ul("#archive").textContent=fl.includes(n)?"ENDING "+Ce.found.length+" OF "+fl.length+" FOUND":"BUNK 44",r.hidden=!1,r.scrollTop=0,r.querySelector("#retry").focus({preventScroll:!0})}var Y0=n=>()=>{Ul("#outcome").hidden=!0,n()};Ul("#retry").onclick=Y0(()=>{Ce.resume={at:"phone",tin:!0},Ii(),Cd(),Z0()});Ul("#bunkAgain").onclick=Y0(()=>{Ce.resume={at:"bunk"},Ii(),Cd(),Z0()});Ul("#full").onclick=Y0(()=>{Ce.resume=null,Ii(),Cd(),Z0()});var Z0=()=>Nn.begin?.();var gr=(n,e,t)=>new H(n,e,t),VA=n=>Math.max(0,Math.min(1,n)),zl=n=>(n=VA(n),n*n*(3-2*n)),{hypot:QP}=Math,ut={bow:0,arm:0,aim:gr(1,0,0),bowTo:0,armTo:0},Aa=gr(.178,1.325,.005),Lo=gr(.205,1.03,.015),Pd=gr(.185,.84,.235),l_=gr(0,1.425,.025),mr=null,Id=[-1,-1,9];function u_(){let n=ee.fig_it.geometry,e=n.attributes.position.array,t=n.attributes.normal.array,i=n.index.array,r=e.length/3,s=new Int32Array(r),a=new Map,o=[],l=x=>{for(;o[x]!==x;)x=o[x]=o[o[x]];return x};for(let x=0;x<r;x++){let m=[0,1,2].map(g=>Math.round(e[x*3+g]*1e4)).join();a.has(m)||(a.set(m,o.length),o.push(o.length)),s[x]=a.get(m)}let c=1.195;for(let x=0;x<i.length;x+=3){let m=[i[x],i[x+1],i[x+2]];m.some(g=>e[g*3+1]>c)||(o[l(s[m[0]])]=l(s[m[1]]),o[l(s[m[1]])]=l(s[m[2]]))}let u=new Set;for(let x=0;x<r;x++)(e[x*3]>.1&&e[x*3+2]>.24&&e[x*3+1]>.7&&e[x*3+1]<.95||e[x*3]>.206&&e[x*3+1]<1.1)&&u.add(l(s[x]));for(let x of[...u])for(let m=0;m<r;m++)if(l(s[m])===x&&e[m*3]<0){u.delete(x);break}let f=new Float32Array(r),h=new Float32Array(r),d=new Float32Array(r),p=0;for(let x=0;x<r;x++){let m=e[x*3],g=e[x*3+1],b=e[x*3+2];if(g<=c+.001){if(u.has(l(s[x]))){f[x]=1,p++;let C=(m-Lo.x)*(Pd.x-Aa.x)+(g-Lo.y)*(Pd.y-Aa.y)+(b-Lo.z)*(Pd.z-Aa.z);h[x]=zl(C/.33/.16+.5)}}else g<1.42&&m>.08&&(f[x]=zl((m-.112)/.055)*zl((1.415-g)/.11));d[x]=zl((g-1.395)/.075)*zl((.135-Math.abs(m))/.03)}mr={p:e.slice(),n:t.slice(),a:f,f:h,b:d,c:r,count:p,stride:n.attributes.normal.itemSize}}var Fl=new Bt,mh=new Bt,HA=new Bt,c_=new Bt,Ma=gr(),Ta=gr(),Ol=gr(),h_=gr();function Ld(n){mr||u_();let e=ut.aim.x+ut.aim.y*3+ut.aim.z*7;if(!n&&Math.abs(ut.bow-Id[0])<.001&&Math.abs(ut.arm-Id[1])<.001&&(Math.abs(e-Id[2])<.001||ut.arm<.001))return;Id=[ut.bow,ut.arm,e];let t=ee.fig_it.geometry,i=t.attributes.position,r=t.attributes.normal,s=i.array,a=r.array,{a:o,f:l,b:c,c:u,stride:f}=mr,h=ut.aim.clone().normalize(),d=zl(ut.arm);Fl.setFromUnitVectors(Lo.clone().sub(Aa).normalize(),h),Fl.slerpQuaternions(c_,Fl.clone(),d),mh.setFromUnitVectors(Pd.clone().sub(Lo).normalize(),h),mh.slerpQuaternions(c_,mh.clone(),d),h_.copy(Lo).sub(Aa).applyQuaternion(Fl).add(Aa),HA.setFromAxisAngle(gr(1,0,0),.78*ut.bow);for(let p=0;p<u;p++){let x=p*3,m=p*f;if(!o[p]&&!c[p])continue;if(Ma.set(mr.p[x],mr.p[x+1],mr.p[x+2]),Ta.set(mr.n[m],mr.n[m+1],mr.n[m+2]),o[p]){let b=Ma.clone(),C=Ta.clone();Ol.copy(b).sub(Aa).applyQuaternion(Fl).add(Aa);let T=C.clone().applyQuaternion(Fl);l[p]&&(Ol.lerp(b.clone().sub(Lo).applyQuaternion(mh).add(h_),l[p]),T.lerp(C.clone().applyQuaternion(mh),l[p])),Ma.lerp(Ol,o[p]),Ta.lerp(T,o[p])}c[p]&&(Ol.copy(Ma).sub(l_).applyAxisAngle(gr(1,0,0),.78*ut.bow*c[p]).add(l_),Ol.z+=.012*ut.bow*c[p],Ma.copy(Ol),Ta.applyAxisAngle(gr(1,0,0),.78*ut.bow*c[p])),s[x]=Ma.x,s[x+1]=Ma.y,s[x+2]=Ma.z;let g=127/(Ta.length()||1);a[m]=Ta.x*g,a[m+1]=Ta.y*g,a[m+2]=Ta.z*g}i.needsUpdate=r.needsUpdate=!0}function f_(n){ut.bow+=(ut.bowTo-ut.bow)*(1-Math.exp(-n*1.6)),ut.arm+=Math.max(-n*.6,Math.min(n*.34,ut.armTo-ut.arm)),ee.fig_it.visible&&Ld()}function Do(){ut.bow=ut.bowTo=ut.arm=ut.armTo=0,mr&&Ld(!0)}var d_=()=>(mr||u_(),mr.count);var{random:Ud,hypot:K0,atan2:Bl,sin:Ra,cos:gh,max:j0,min:eg,abs:GA,PI:tg}=Math,de={walk:!1,hold:!1,held:!1,step:0,on:!1},si=[-.35,-3.3],vr=j(.43,.4,.97),Q0=["road0","road1","road2","road3","road4","road5"];Object.assign(dt,{road0:{p:[-9.6,1.55,-5.3],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road1:{p:[-7.5,1.55,-5],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road2:{p:[-5.5,1.55,-4.75],at:[-.5,1.12,-3],look:[9,.9,1],hut:1},road3:{p:[-3.8,1.55,-4.5],at:[-.4,1.12,-3.2],look:[9,.9,1],hut:1},road4:{p:[-2.35,1.55,-4.2],at:[-.35,1.18,-3.28],look:[9,.9,1],hut:1},road5:{p:[-1.32,1.55,-3.92],at:[-.35,1.3,-3.3],look:[9,.9,1],hut:1},within:{p:[.55,1.42,-2.05],at:[.42,.62,1],look:[.9,.6,.6],hut:1},kneel:{p:[.66,.8,.1],at:[.42,.4,.98],look:[.7,.6,.6],hut:1,mid:[.95,1.2,-.9]},face:{p:[.52,.8,.27],at:[.42,.6,1],look:[.5,.4,.4],hut:1},other:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},outside:{p:[.62,1.45,-1.15],at:[-1.6,1.12,-3.9],look:[.7,.4,.4],hut:1},jeep:{p:[60,1.18,0],at:[60.05,1.1,-1.2],look:[.75,.3,.35],hut:1}});var WA=()=>A.on&&X("mud"+(de.foot=((de.foot||0)+1)%3),{at:[S.p.x,.05,S.p.z],g:.9}),vh=async(n,e=.35)=>{let t=await kn(n,"You",{via:"head",g:1},e);await k(t.len+e)},v_=(n,e=!0)=>{M.flash=n,k(.1).then(()=>{M.flash=n*.7}),k(.22).then(()=>{M.flash=j0(M.flash,n*.9)}),e&&X("thunder"+(Ud()<.5?0:1),{at:[4,6,-14],g:.35+n*.3,delay:1.2-eg(1,n)*.5,ref:6})},kd=(n,e,t=.9)=>{let i=S.yaw+S.ox;return gh(i-Bl(-(n-S.p.x),-(e-S.p.z)))>t},Ea=null;function ng(n){let e=ee.staticD.geometry,t=e.attributes.position;if(!Ea){Ea={p:t.array.slice(),i:[]};for(let i=0;i<t.count;i++){let r=t.getX(i),s=t.getY(i),a=t.getZ(i);r>3.2&&r<5.1&&s>.012&&s<.085&&a>-2.56&&a<-1.94&&Ea.i.push(i)}}for(let i of Ea.i){let r=Ea.p[i*3],s=Ea.p[i*3+1],a=Ea.p[i*3+2];if(!n)t.setXYZ(i,r,s,a);else if(a>-2.255)t.setXYZ(i,4.9,-.6,-2.2);else{let l=r-4.98,c=s-.05;t.setXYZ(i,4.98+l*gh(.62)-c*Ra(.62),.05+l*Ra(.62)+c*gh(.62),a+.1*l)}}t.needsUpdate=!0}var ig=n=>{M.torch=M.torchOn=n,A.own=n,A.beamTo=n?1.75:0;for(let e of[ee.torch,...ee.torch.children])n?e.layers.enable(1):e.layers.disable(1);M.leftHand?.layers[n?"enable":"disable"](1)},rg=n=>{Object.assign(M.T,{lamp:0,corr:0,moon:.34,tube:0,spill:.16,amb:.85,...n}),Object.assign(M.L,M.T)};function sg(n,e,t,i={}){Object.assign(Ve.it,{on:!0,x:n,z:e,yaw:t,y:0,lit:1.3,warm:0,gain:.34,rx:0,rz:0,...i}),ee.fig_it.layers.enable(1)}var p_=()=>Bl(S.p.x-Ve.it.x,S.p.z-Ve.it.z);async function Vl(n,e){let t=Ve.it.yaw,i=Math.atan2(Ra(n-t),gh(n-t));for(let r=0;r<e;r+=.03)Ve.it.yaw=t+i*gt(r/e),await k(.03);Ve.it.yaw=t+i}function qA(n){let e=n.clone().sub(j(Ve.it.x,1.3,Ve.it.z)).normalize(),t=gh(Ve.it.yaw),i=Ra(Ve.it.yaw);ut.aim.set(e.x*t-e.z*i,e.y,e.x*i+e.z*t)}var x_=j(.47,.24,.98),No=()=>[.06,0,-.1].map(n=>xe.at.clone().addScaledVector(xe.arm,-n)),J0=(n,e,t)=>Ce.assist||Gc(e,t,n)<eg(140,j0(80,Hc(n[0],.1)))?.001:null;xa([{id:"onward",when:()=>A.on&&de.walk,hit:n=>{let e=n.direction,t=Ve.it.x-S.p.x,i=Ve.it.z-S.p.z;return(e.x*t+e.z*i)/(K0(e.x,e.z)*K0(t,i)||1)>.72?.5:null},tap:()=>{de.tapped=!0}},{id:"toRavi",when:()=>A.on&&de.see,hit:n=>Ln(n,[.42,.35,.95,1.3,1.2,1.2]),tap:()=>{de.tapped=!0}},{id:"takeHand",exact:!0,when:()=>A.on&&de.take,hit:(n,e,t)=>J0([x_],e,t),tap:()=>{de.tapped=!0}},{id:"holdHand",exact:!0,when:()=>A.on&&de.hold,hit:(n,e,t)=>J0(No(),e,t),grab:()=>(de.held=Ce.assist?!de.held:!0,{move(){},up(){Ce.assist||(de.held=!1)}})},{id:"openHand",exact:!0,when:()=>A.on&&de.open,hit:(n,e,t)=>J0(No(),e,t),tap:()=>{de.tapped=!0}},{id:"offHand",when:()=>A.on&&(de.take||de.open||de.hold&&!de.held),hit:()=>.9,tap:()=>{He(6),Rx()}}]);async function XA(){let n=0;for(;de.on&&!de.found;){let e=_.late?"z_late":n++%3===2?"z_stay":"z_talk";if(!de.quiet){let t=K0(S.p.x-.45,S.p.z-1);X(e,{at:[.45,.3,.95],g:2.2,ref:1.1,roll:.75,lp:2600,wet:.2}),t<7.5&&Jt(_.late?"Ravi? Ravi, can you hear me?":e==="z_stay"?"Ravi. Don\u2019t sleep. They\u2019re coming.":"Ravi. Ravi, talk to me.","Hafiz, from a telephone somewhere ahead",2.6,1)}await k(6.5+Ud()*3)}}async function YA(){for(;de.on&&!de.beside;){let n=j(S.p.x+1,0,S.p.z-.3).sub(j(-.5,0,-3)).normalize(),e=S.p.clone().add(j(-3.1,0,-.55));Qe.x+=(e.x-Qe.x)*.03,Qe.z+=(e.z-Qe.z)*.03,Qe.y=1.42+.05*Ra(fe.now*5),!de.looked&&de.step>0&&kd(Qe.x,Qe.z,.82)&&(de.looked=!0,Ee("I looked behind me. This time, somebody really was there.",3)),await k(.03)}}async function y_(n=0){for(let t in de)delete de[t];Object.assign(de,{step:0,on:!0}),_.phase="rescue",_.busy=!0,ke.shut.value<.9&&await Ft(1,.6),Pt(.35,.4),tt("fan",0,.2);let e=null;if(Ll().then(t=>{e=t?"yes":"no"}),nE(2),await Mi(_.late?"0035":"0005",_.late?"The range road. Nobody was answering the phone.":"The range road. Hafiz was still on the phone with Ravi.",4),await et(()=>e,14),e!=="yes"){await Ee("Sergeant found Ravi under the telephone.",3);return}uh(),_a(!0),Object.assign(A,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!1,torch:!1,morning:!1,stick:0,expo:2.7,medicOn:0}),Ni("slump"),rg(),ng(!0),Do(),M.stay=!0,dn(Q0[n]||Q0[0]),de.step=n,sg(...si,.25),ut.bow=ut.bowTo=1,ig(!0),S.onStep=WA,tt("zinc",.12,.6),tt("rain",1.7,.8),tt("rainOut",1.2,.8),tt("night",.7,1),Object.assign(Qe,{on:!0,x:S.p.x-3,y:1.45,z:S.p.z-.6}),X("clack",{at:[-11.5,.8,-5.6],g:.9,rate:.7}),await Ft(0,1.4),n||await ft("s_go",[Qe.x,1.55,Qe.z],.2,{g:2.4,ref:2.4}),XA(),YA(),n==="face"?(dn("kneel"),de.beside=de.found=!0,Qe.on=!1,A.beamTo=.6):n==="outside"||n==="jeep"?(de.beside=de.found=!0,Ni("")):(await ZA(),await JA(),await $A()),n==="outside"&&await M_(),n==="outside"||n==="jeep"?await T_():_.late?await iE():await QA(),de.on&&(de.on=!1,__())}var __=()=>{xe.hold=null,xe.on=!1,xe.k=0,ig(!1),ng(!1),Do(),ee.fig_it.layers.disable(1),Ve.it.on=!1,M.stay=!1,Qe.on=!1,Qe.k=0,A.medicOn=A.medic=0,A.own=!1,Vn(),Rd()},b_=()=>de.found?vr.clone():j(si[0],1.2,si[1]),w_=()=>{de.on&&(de.on=!1,__()),Ea&&ng(!1)};async function ZA(){let n=0;for(;;){de.walk=!0,de.tapped=!1;let e=fe.now;if(n||(n=1,k(.8).then(()=>{de.walk&&!de.tapped&&Gn("Tap ahead to walk to the hut",j(si[0],1.2,si[1]),{first:0,words:1})})),et(()=>de.tapped||!de.on,11).then(i=>{!i&&de.walk&&fe.now-e>10.5&&(Gn(de.step>2?"Tap him to go closer":"Tap ahead to walk to the hut",j(si[0],1.2,si[1]),{first:0,words:0}),kd(...si,.6)||wt(si[0],1.15,si[1],.7))}),await et(()=>de.tapped||!de.on,24),!de.on)return;de.walk=!1,Gt(),de.step++;let t=Q0[de.step];if(de.step===5&&(S.breath=2.2,Xi(.22,1.5)),await yt(t,de.step===5?2.2:1.9),de.step===1&&(await k(.4),v_(1.1),He(18),await k(.7),await Ee("Somebody was standing beside the hut.",2.4)),de.step===2&&(X("tap",{at:[4.4,-.2,-2.2],g:.8,rate:.6}),Jt("(Wood, knocking against the side of the drain.)","",2.6,2)),de.step===3&&(Pt(.75,1),await Ee("He was standing where we\u2019d seen him the first time. I had to go past him.",3.6)),de.step===4&&(Vl(p_(),3.6),tt("night",.1,1),await k(1.2),await Ee("He didn\u2019t move.",1.8)),de.step===5)break}de.quiet=!0,Pt(.35,.8),Vl(p_(),1.6),wt(si[0],1.42,si[1],1),X("drip",{at:[si[0],1.4,si[1]],g:1}),await k(1.4),X("drip",{at:[si[0],1.4,si[1]],g:1}),X("heart",{via:"head",g:.7}),await k(2.2)}async function JA(){de.beside=!0;let n=[S.p.x-.55,1.52,S.p.z-.62];for(let e=1;e<=20;e++)Qe.x+=(n[0]-Qe.x)*.16,Qe.z+=(n[2]-Qe.z)*.16,Qe.y=1.42,await k(.03);X("mud1",{at:[n[0],.1,n[2]],g:1}),await ft("s_back",n,1,{g:1.9}),Xi(0,2),ut.bowTo=.12,await Vl(Bl(n[0]-Ve.it.x,n[2]-Ve.it.z),2.2),await k(.8),await ft("s_where",n,.5,{g:1.9}),await k(1.6),await Vl(Bl(vr.x-Ve.it.x,vr.z-Ve.it.z)-1.35,1.5),qA(vr),ut.armTo=1,X("cloth",{at:[Ve.it.x,1.2,Ve.it.z],g:.9}),He([12,60,24]),S.grab||wt(.1,1.05,-2.6,.8),await k(3.4),de.quiet=!1,Gn("Shine the torch where he\u2019s pointing",null,{words:.8,secs:7}),await et(()=>kd(vr.x,vr.z,.96),6),kd(vr.x,vr.z,.96)||wt(vr.x,.75,vr.z,1),await k(.8),Gt()}async function $A(){de.see=!0,de.tapped=!1,S.breath=1.6,_.late||await vh("y_call",.1),Gn("Tap to go to him",j(vr.x,.72,vr.z),{words:1.6}),await et(()=>de.tapped,9),de.see=!1,Gt(),ut.armTo=0,await k(.9),await yt("within",1.5),Pt(.8,1),tt("zinc",.9,1),de.found=!0,Object.assign(Qe,{on:!1}),A.medicAt.set(1.6,1.7,-2.4),A.medicAim.set(.42,.3,1),A.medicOn=.35,A.beamTo=.62,await yt("kneel",1.7),await Ee(_.late?"Ravi was under the telephone. He was still holding it.":"Ravi. His eyes were closed.",2.6),de.take=!0,de.tapped=!1,Gn("Tap his hand to take it",x_,{words:1.6}),await et(()=>de.tapped,14),de.take=!1,Gt(),X("cloth",{via:"head",g:.5}),pn(()=>({at:j(.47,.24,.98),up:j(0,1,.3),sx:.2,sy:-.4,sz:-.1}),"grip","m"),He(16),await k(1)}var Fd=async(n,e=.5,t={})=>{let i=await kn(n,"Ravi",{at:[.44,.62,1],g:2,wet:.2,ref:1.2,face:!0,...t},e);A.voice=i,await k(i.len+e),A.voice=null},$0=null;function KA(n){let e=ee.ravi_sit.geometry.attributes.position;if(!Dd.cig){Dd.cig=[];for(let t=0;t<e.count;t++){let i=e.getX(t),r=e.getY(t),s=e.getZ(t);t>=m_[0]&&t<=m_[1]&&Dd.cig.push([t,i,r,s])}}for(let[t,i,r,s]of Dd.cig)n?e.setXYZ(t,.27,.56,.38):e.setXYZ(t,i,r,s);e.needsUpdate=!0}var Dd={},m_=[7448,7475];function S_(n){KA(n);let e=ee.ravi_sit;$0||={p:e.position.clone(),q:e.userData.q.clone(),y:e.userData.y},n?(e.position.set(.236,0,1.3),e.userData.y=-.04,e.userData.turn=1.8):(e.position.copy($0.p),e.userData.y=$0.y,e.userData.turn=0)}async function QA(){v_(1.6),await k(.05),S_(!0),Ni("sit"),A.brow=-.4,A.tilt=-.1,A.arm=-.5,A.nod=.25,Vn(),yt("face",.7),A.medicAt.set(1.7,1.5,-1.2),A.medicAim.set(.42,.55,1),A.medicOn=.32,A.beamTo=.55,await k(1.4),A.nod=0,A.smile=.35,await Fd("r_slow",.7),await vh("y_sorry",.6),A.smile=.5,await Fd("r_later",.8),A.smile=.1;let n=[.6,1.6,-1.6];await ft("s_there",n,.1,{ref:2}),A.glance=-.3;let e=!1;k(7).then(()=>{e||ft("s_there",n,.1,{ref:2})}),await Xn([{t:"\u201CHe\u2019s here, Sergeant.\u201D",id:"here"}]),e=!0,A.glance=0,await vh("y_sure",.5),await Ee("This time I was sure.",2.4),await jA(),await eE(),await M_(),await T_()}async function jA(){let n=0;Object.assign(xe,{on:!0,k:1,open:0,bare:!1,pull:[-.9,-.9],show:[!1,!1]}),xe.hold=()=>{let e=So(n,!0),t=e.arm;xe.at.copy(e.at).addScaledVector(t,-.018),xe.arm.copy(t),xe.up.copy(j(0,1,0)).addScaledVector(t,-t.y).normalize().applyAxisAngle(t,tg*.94*de.roll)},de.roll=0,X("cloth",{at:[.44,.5,.9],g:.5});for(let e=1;e<=24;e++)n=gt(e/24),await k(.03);A.nod=.25,await Ee("His other hand was shut.",2);for(let e=1;e<=22;e++)de.roll=gt(e/22),await k(.03);de.open=!0,de.tapped=!1,Gn("Tap his hand to open it",()=>No()[0],{words:1.6}),await et(()=>de.tapped,14),de.open=!1,Gt(),xe.show=[!0,!1];for(let e=1;e<=26;e++)xe.open=gt(e/26),await k(.03);He(14),X("tap",{g:.4,rate:1.8}),await Ee("His match. The short one.",2.2),g_(!0),await k(1.2),await Ee("It was as long as mine.",2.8),A.nod=0,_.knows||(await vh("y_broke",.5),A.smile=.3,await Fd("r_carry",1)),g_(!1);for(let e=25;e>=0;e--)xe.open=gt(e/26),de.roll=gt(e/26),await k(.02);xe.show=[!1,!1]}var g_=n=>{if(!n){A.stick=0,Vn();return}A.stick=1;let e=()=>xe.at.clone().addScaledVector(xe.arm,-.085).add(j(.02,.055,-.02));pn(()=>{let t=j(-.9,.25,0).transformDirection(re.matrixWorld);return A.at.copy(e()),A.base=A.at.clone().addScaledVector(t,-.046),{at:A.base,up:j(.6,1,.3).transformDirection(re.matrixWorld),sx:.16,sy:-.42,sz:-.05}},"pinch","i")};async function eE(){X("mud0",{at:[1.2,.1,-1],g:1}),X("clack",{at:[1,.2,-.4],g:.8,rate:.7,delay:.5}),A.medicOn=.7;let n=[1.1,1,.1],e=async(h,d=.3)=>{let p=await kn(h,"Medic",{at:n,g:1.9,wet:.4,ref:1.4},d);await k(p.len+d)};de.hold=!0,de.held=!1;let t=()=>Ce.assist?"Tap to hold Ravi\u2019s hand":"Press and hold Ravi\u2019s hand";Gn(t(),()=>No()[0],{first:.2,words:.8});let i=0,r=0,s=fe.now,a=!1,o=0,l=0,c=0,u=fe.now,f=()=>pn(()=>({at:xe.at.clone().addScaledVector(xe.arm,-.05).add(j(0,.035,0)),up:j(0,1,.2),sx:.26,sy:-.42,sz:-.12}),"grip","m");for(;i<8.5&&de.on;){await k(.04);let h=fe.now,d=h-s;s=h,de.held?(a||(a=!0,r=h,f(),Gt(),A.nod=0,A.brow=.3,He(14),o=0),i+=d,i>1.2&&l<1&&(l=1,vh("q_sun",.2).then(async()=>{A.smile=.6,await Fd("r_plates",.3),A.smile=.2})),i>2.4&&l<2&&(l=2,X("drag",{at:[.6,.1,.5],g:1,rate:.9}),Jt("(The stretcher slides under him.)","",2.4,2)),i>6.2&&l<3&&(l=3,X("drag",{at:[.6,.1,.5],g:1,rate:.8}))):(a&&(a=!1,Vn(),He(10),h-r<.7&&!Ce.assist&&Gn("Keep holding his hand",()=>No()[0],{first:0,words:0})),o+=d,A.nod=eg(.5,o*.22),A.brow=-.6,o>1.6&&h-c>6&&h-u>3&&(c=h,await e("d_hold",.1),s=fe.now,Gn(t(),()=>No()[0],{first:0,words:0})),h-u>26&&i<1&&(de.held=!0))}Gt(),await e("d_lift",.1),S.jolt=.5,X("grip",{at:[.5,.4,.8],g:.8}),He([20,40,60]),de.hold=!1,await Ft(1,.9),Vn(),xe.hold=null,xe.on=!1,xe.k=0,So(0),S_(!1),Ni("")}async function M_(){A.medicOn=0,A.medic=0,A.handset=!1,dn("outside"),Pt(1,.8),tt("zinc",.7,.6),sg(...si,-2.3),ut.bow=ut.bowTo=1,ut.arm=ut.armTo=0,Object.assign(Qe,{on:!0,x:-2.6,y:1.45,z:-4.3}),Qe.k=1,rg({moon:.5}),A.beamTo=.9,await Ft(0,1.2),await Ee("They carried Ravi to the jeep. The boy was still standing in the rain.",3.4);let n=[-2.5,1.55,-4.2];await ft("s_rahim",n,1.1,{g:2,ref:2.2}),ut.bowTo=0,await k(1.8),await ft("s_together",n,1.2,{g:2,ref:2.2}),await Vl(Bl(-2.4-Ve.it.x,-4.2-Ve.it.z),1.6);let e=!1;(async()=>{for(let t=0;!e;t++)X("mud"+t%3,{at:[Ve.it.x,.1,Ve.it.z],g:.9}),await k(.62)})();for(let t=0;t<6.5;t+=.03)Ve.it.x-=.03*.52,Ve.it.z-=.03*.2,Ve.it.y=.012*GA(Ra(t*5)),t>2&&(Qe.x-=.03*.56,Qe.z-=.03*.2,Qe.y=1.45+.04*Ra(t*5)),t>4.6&&!de.dark&&(de.dark=!0,Ft(1,1.8)),await k(.03);e=!0,await k(.3)}var vn=null,Nd="float h(float p){return fract(sin(p*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}";function tE(){vn=new Kn;let n=(t,i,r,s,a=0,o=0)=>(t.position.set(i,r,s),t.rotation.set(o,a,0),t.layers.set(1),t.frustumCulled=!1,vn.add(t),t);n(new Oe(kt(7,2.2),En(Nd+"uniform float pass,lx;void main(){float x=T.x*7.+time*5.5,y=T.y*2.2;float t=.75+.55*n(x*.9)+.25*n(x*2.7)+.10*n(x*7.);vec3 c=mix(vec3(.0016,.0026,.0030),vec3(.0058,.0085,.0125),smoothstep(t,t+.10,y));float r=T.x*430.+T.y*16.,k=floor(r);c+=vec3(.010,.013,.017)*(1.+7.*pass)*step(.80,h(k))*smoothstep(.5,.1,abs(fract(r)-.5))*(.3+.7*fract(T.y*1.3+time*(2.+h(k+3.))+h(k)));c+=vec3(1.,.72,.40)*pass*exp(-pow((T.x-lx)*3.2,2.)*3.)*(.006+.06*exp(-pow((T.y-.80)*4.,2.)));c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}",{pass:{value:0},lx:{value:.5}})),0,1.55,-2.1);let e=En(Nd+"uniform float pass;void main(){float f=.5+.5*n(P.x*9.+P.y*3.)+.2*n(P.y*21.);vec3 c=vec3(.020,.026,.016)*f*(.5+2.6*pass*max(0.,1.-abs(P.z+1.1)));o=vec4(grade(c*.42),1.);}",{pass:{value:0}});n(new Oe(kt(7,.75),e),0,.52,-1.98),n(new Oe(kt(7,1.2),e),0,2.62,-1.96);for(let t of[-1.18,1.18])n(new Oe(kt(.09,2.2),e),t,1.5,-1.95);vn.cloth=e,vn.view=vn.children[0].material,n(new Oe(kt(3.2,.46),En(Nd+"uniform float pass,wetk;void main(){vec2 q=(T-vec2(.5,.45))*vec2(5.2,1.7);float d=length(q)+.25*n(T.x*30.)+.12*n(T.y*40.+T.x*9.);float w=smoothstep(.95,.7,d)*wetk;vec3 c=vec3(.030,.034,.024)*(.6+.5*n(T.x*40.))*(.5+3.*pass);c=mix(c,vec3(.006),w*.8);float g=exp(-pow((T.x-.5)*7.,2.))*exp(-pow((T.y-.62)*4.5,2.))*(.45+.55*n(T.x*34.+3.*n(T.y*12.)));c+=w*g*mix(vec3(.10,.15,.22)*.30,vec3(1.,.80,.5)*.55,pass);o=vec4(grade(c*.42),1.);}",{pass:{value:0},wetk:{value:0}})),.05,.66,-1.38,0,-1.25),vn.seat=vn.children[vn.children.length-1].material,n(new Oe(kt(3.4,.62),En(Nd+"uniform float pass;void main(){float b=smoothstep(.0,.35,T.y)*smoothstep(1.,.7,T.y);vec3 c=vec3(.034,.040,.026)*(.4+.6*b)*(.7+.3*n(T.x*23.+n(T.y*9.)*2.))*(.5+2.6*pass);o=vec4(grade(c*.42),1.);}",{pass:{value:0}})),0,.6,-.86,0,-1.1),vn.bed=vn.children[vn.children.length-1].material,vn.position.set(60,0,0),Ze.add(vn)}async function nE(n){for(let e=0;e<n;e++)X("jeep",{via:"head",g:.8}),await k(3.7)}async function T_(){vn||tE(),vn.visible=!0,Pt(.5,.6),tt("zinc",.4,.6),ig(!1),A.beam=0,A.expo=2.6,rg({moon:.2,spill:0,amb:.7}),Qe.on=!1,Qe.k=0,dn("jeep"),ut.bow=ut.bowTo=.15,sg(60.05,-1.42,.9,{y:-.4,gain:.4,lit:.5});let n=!0,e=!1,t=0;(async()=>{for(;n;)X("jeep",{via:"head",g:.85}),await k(3.6)})(),(async()=>{for(;n;)S.shake=j0(S.shake,.05+Ud()*.07),await k(.35+Ud()*.5)})();let i=s=>{for(let a of[vn.view,vn.cloth,vn.seat,vn.bed])a.uniforms.pass.value=s},r=async(s=1)=>{for(let a=0;a<=1;a+=.022)t=s*Ra(a*tg)**2,i(t),vn.view.uniforms.lx.value=-.1+1.2*a,A.beamAt.set(58.7+2.7*a,1.75,-.55),A.beamAim.set(60.05,1.12,-1.42),A.beam=A.beamTo=t*.8,await k(.03);i(0),A.beam=A.beamTo=0};vn.seat.uniforms.wetk.value=0,await Ft(0,1.2),Ee("In the jeep, nobody said anything.",3),await r(),await k(1.2),Vl(1.6,3),await r(),await k(.6),await Ee("The medical centre was past our bunk.",2.8),Ve.it.on=!1,vn.seat.uniforms.wetk.value=1,X("drip",{at:[60,.6,-1.3],g:1}),await r(1.1),X("drip",{at:[60,.6,-1.3],g:1}),await Ee("When I looked at him again, his seat was empty. And wet.",3.6),await Ft(1,1.4),n=!1,vn.visible=!1,await k(.4)}async function iE(){await Ee("It was cold.",2.2),tt("night",.1,1),await ft("s_there",[.6,1.6,-1.6],.4,{ref:2}),await Xn([{t:"\u201CHe\u2019s here, Sergeant.\u201D",id:"here"}]),await k(1.4),await Ee("I couldn\u2019t say it.",2.8),await Ee("The medic held his wrist for a long time. Then he took off his beret.",4),Vn();let e=k0(!0),t=e?e.at.clone():j(.117,.112,1.107),i=e?e.arm.clone():j(.62,.42,.62).normalize(),r=j(0,1,0);r.addScaledVector(i,-r.dot(i)).normalize(),e&&Object.assign(dt.other,{p:[t.x-.1,.74,t.z-.46],at:[t.x-.055,t.y-.02,t.z-.05]});let s=tg*.94;if(e){let l=j(...dt.other.p).sub(t),c=l.addScaledVector(i,-l.dot(i)).normalize().negate();s=Bl(j(0,0,0).crossVectors(r,c).dot(i),r.dot(c))}let a=l=>{xe.arm.copy(i),xe.at.copy(t).addScaledVector(i,-.018),xe.up.copy(r).applyAxisAngle(i,l)},o=ee.ravi_slump.geometry;o.setDrawRange(0,o.parts[1]),Object.assign(xe,{on:!0,k:1,open:0,bare:!1,hold:null,pull:[-.9,-.9],show:[!1,!1]}),a(0),A.beamTo=.5,yt("other",1.6),await Ee("His other hand was shut.",2.6);for(let l=1;l<=26;l++)a(s*gt(l/26)),await k(.03);xe.show=[!0,!1],de.open=!0,de.tapped=!1,Gn("Tap his hand to open it",()=>No()[0],{words:1.6}),await et(()=>de.tapped,14),de.open=!1,Gt();for(let l=1;l<=34;l++)xe.open=gt(l/34),await k(.03);He(14),await k(.8),await Ee("His match. It was as long as mine.",3.2),await Ee("He never broke one. He wanted me to go first.",4),await Ft(1,1.8),xe.on=!1,xe.k=0,k0(!1),o.setDrawRange(0,o.parts[0])}var{random:yr,abs:rE,max:sE,min:aE,PI:ag,atan2:og,hypot:BL}=Math;Px(He);var ys=(...n)=>e=>Ln(e,n);async function R_(){for(;;){if(!_.ringing||M.held){M.ring=0,await k(.12);continue}X("ring",{at:Io,g:.85,wet:.6}),Jt("(The phone.)","",2,2),M.ring=1;let n=()=>M.held||!_.ringing;await et(n,1.65),M.ring=0,await et(n,1.2)}}async function C_(){for(;;)await k(20),(_.phase==="night"||_.phase==="call")&&M.minutes++,_.breaths.length>20&&_.breaths.splice(0,10)}async function oE(){for(;;)await k(22+yr()*34),_.phase==="night"&&!_.still&&Vd(yr()<.5?.5:.9)}function Vd(n=1){M.flash=n,Po(.11,()=>{M.flash=n*.8}),X("thunder"+(yr()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6})}function I_(){w_(),r_(),Do(),Tx(),vx(),Cx(),rd(),qy(),Jy(),wa(),F0(),Object.assign(M,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0,beam:null,stay:!1}),Object.assign(M.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),gl([]),ee.receiver.visible=!0,ee.ravicover.visible=ee.kitbag.visible=!0,ee.ravioff.visible=ee.ravishape.visible=!1,ke.sat.value=1,ke.shut.value=0,ke.hut.value=0,_.breaths=[],Xi(0),Pt(1,.5),tt("fan",1,.5)}var Hd=()=>m0([1,1,1,1,1,1,1,1]);function Wl(){I_(),Af(),_.breaths=[],_.phase="title",fo(!1),document.querySelector("#chapters").hidden=!1,document.querySelector("#outcome").hidden=!0,vl([Hd(),Dc()[0]]),dn("cover"),fi(Ce.atRoll?"Tap to begin \xB7 Bunk 44, 2230":Ce.resume?.at==="phone"?"Tap to resume \xB7 2350":Ce.resume?.at==="range"?"Tap to resume \xB7 The range road":Ce.resume?"Tap to resume \xB7 Bunk 44, 2230":"Tap the book to begin \xB7 Pulau Tekong, 1996",9999),Co()}o_(Wl);var cg=()=>{let n=$e.sheets[0];n.f=n.to=1,n.bend(),$e.top=1},hg=async()=>{},P_=n=>{hg=n};ht.title=async()=>{if(_.phase!=="title"||_.opening)return;_.opening=!0,Gt(),hg(),et(()=>Dn.missing,40).then(t=>t&&fi("Some sounds could not load. Captions are on.",6)),X("cover",{at:[1.4,.78,.5],g:.9}),He(14),eo(1),fo(!0),R_(),C_(),oE();let n=!1;Co().then(()=>{n=!0});let e=Ce.resume;if(await k(1),await Ft(1,.8),await et(()=>n,15),e?.at==="phone")return _.tin=!!e.tin,Wd(!0);if(e?.at==="range")return Object.assign(_,{late:!!e.late,knows:!!e.knows,tin:!!e.tin}),fg();e||Ce.atRoll?(delete Ce.atRoll,await lE()):(await Ed(),Ce.resume={at:"bunk"},Ii()),L_()};async function lE(){await Mi("2230","Bunk 44. Tonight, on the march, Ravi and I sneaked off to smoke at the range hut.",4.6),await Ee("I\u2019d carried his machine gun the whole day, because of his right shoulder.",3.8),await Ee("We pulled matches to see who\u2019d cross the drain first. I got the long one.",4),await Ee("Behind me, the plank broke. He shouted my name two times. I was scared. I ran.",4.4),await Ee("Sergeant asked if my buddy was here. I said yes. Then I turned around, and he was.",4.6)}Nn.chapter=n=>{Fv(n),Wl(),n&&ht.title()};Nn.begin=()=>ht.title();Nn.again=()=>{Ce.resume=null,Ii(),Wl()};Nn.task=()=>_.phase==="hut"?Be.strike?"Swipe across the matchbox to light a match.":Be.draw?"Pull out one match.":"You\u2019re Lee. Listen to your buddy Ravi.":_.phase==="roll"?"Roll call. Answer when Sergeant calls your name.":_.phase==="night"?"Look around for as long as you like. Tap your bunk, above Ravi\u2019s, to go to sleep.":_.phase==="call"?_.truth?"Tell them the truth.":_.live?"Two Ravis. Ask them something, get Sergeant, or put the phone down.":"The phone is ringing. Only the range hut can call it.":_.phase==="rescue"?"Ravi is at the range hut. Tap ahead to walk, and look with the torch.":"Listen.";Nn.where=()=>_.phase==="hut"?s_():_.phase==="night"?j(...dt.upper.at):_.phase==="call"&&!M.held&&!_.live&&!_.truth?j(...Io):_.phase==="rescue"?b_():null;Nn.face=()=>{let n=Nn.where();n&&wt(n.x,n.y,n.z,1,!0)};var xh=n=>El.find(e=>e.n===n).at,Hl={tan:[.45,1.55,5],wee:[.45,1.55,5.1],hafiz:[-.35,1.55,5],lim:[-.35,1.55,5],kumar:[-.35,1.55,3.1],goh:[-.35,1.55,3]},Ki=(n,e,t=1.1,i=5)=>{M.beam||={at:j(...n),to:j(...e),k:0},M.beam.at.set(...n),M.beam.to.set(...e),M.beam.k=t,M.beam.speed=i,Object.assign(Qe,{on:t>0,x:n[0],y:n[1],z:n[2]})};async function Gl(n,e,t,i={}){for(let r=0;r<n;r++){let s=r/sE(1,n-1);X("boot"+r%3,{at:e.map((a,o)=>a+(t[o]-a)*s),g:i.g??.75}),await k(i.gap??.42)}}async function L_(){_.phase="roll",M.minutes=1350,M.T.lamp=M.L.lamp=0,M.T.tube=0,vl([Hd(),Dc()[0]]),cg(),$e.sheets.forEach(s=>s.bend()),dn("parade"),dr(""),cn("sit",{follow:!1}),U.glance=0,ke.sat.value=.94,Pt(.7,.5),Ki([.45,1.55,5],[2.3,.8,5.5],1.1),U.eyes=1,Ce.nights||await Mi("2230","Bunk 44. Lights out.",2.6),await Ft(0,1.4),await Ee("He always checked every face himself.",2.6);let n=["tan","wee","hafiz","lim","kumar","goh"];for(let[s,a]of n.entries()){let o=xh(a);S.grab||wt((o[0]+Hl[a][0])*.5+o[0]*.12,1.2,(o[2]+Hl[a][2])/2,s?.55:.8),Ki(Hl[a],[o[0],o[1]+.1,o[2]],1.2,7),await k(s?.28:.6),ft("s_"+a,Hl[a],.05),await k(.62);let l=await kn("r_"+a,"",{at:[o[0]*.85,o[1],o[2]],g:1.7,wet:.7},.05);await k(l.len+(s<2?.4:.12)),s%2&&X("boot"+s%3,{at:[0,.1,Hl[a][2]-.5],g:.7})}let e=[.62,1.58,2.05];Gl(3,[.1,.1,3],[.5,.1,2.2]),Ki(e,[S.p.x,1.5,S.p.z],1.3,6),S.grab||wt(...e,1.4),await k(.9),await ft("s_lee",e,.1),await Xn([{t:"\u201CHere, Sergeant.\u201D",id:"here"}]),await Qt("present",.3);let t=Zn();Ki([.7,1.58,1.72],t.toArray(),1.15,4),S.grab||wt(t.x,t.y,t.z,1.3),await ft("s_ravi",[.7,1.58,1.72],.1),tt("fan",.4,.8),Pt(.4,.8),U.stare=1,U.glance=0;let i=j(.7,1.58,1.72),r=og(i.x-U.x,i.z-U.z)-og(.727,.687);U.glance=Math.atan2(Math.sin(r-U.yaw),Math.cos(r-U.yaw)),await k(3.2),U.voice=await kn("r_ravi","Ravi",{at:t.toArray(),g:1.7,wet:.5,face:1},.1),await k(U.voice.len+1.5),U.voice=null,await ft("s_correct",[.7,1.58,1.72],.4),Pt(.8,1),Ki([.75,1.5,1],[1.4,.78,.48],1,6),X("cover",{at:[1.4,.78,.5],g:.9}),await k(.4),await ft("s_watch",[.4,1.6,.8],.2),Ki([.1,1.5,.55],[0,1,-.6],1,6),X("latch",{at:[-.4,1,0],g:.9}),M.doorTo=1.15,M.T.spill=.55,X("door_open",{at:[0,1,0],g:.7,rate:1.1}),await Gl(4,[.2,.1,.5],[.3,.1,-1.6]),M.beam.k=0,Qe.on=!1,M.doorTo=0,await k(.7),X("doorold",{at:[0,1,0],g:.6}),M.T.spill=0,await k(.6),M.beam=null,U.stare=0,U.follow=!1,U.glance=.25,M.T.lamp=1.2,X("tap",{at:[1.2,1,.3],g:.5}),await yt("him",1.6),await Qt("y_heard",.6),await Qi("i_relax",.9),await Qt("y_scold",.8),U.follow=!0,await Qi("i_thanks",.9),await Ee("Ravi always scolds me.",2.6),await Ft(1,.7),cn("lie",{eyes:0,turned:.4}),M.T.lamp=1.5,dn("desk"),dr("desk"),await Ee("After a night march, nothing wakes you. In two minutes everybody was asleep, except the two of us.",4.8),D_()}async function Qi(n,e=.4,t="Ravi",i={}){let r=await kn(n,t,{at:Zn().toArray(),g:1.75,wet:.35,ref:1.3,face:1,...i},e);U.voice=r,await k(r.len+e),U.voice===r&&(U.voice=null)}var Gd=(n,...e)=>U.state==="gone"?null:Qi(n,...e);async function D_(){_.phase="night",_.found=new Set,_.busy=!1,M.torch=M.torchOn=!0,Pt(1,1.4),tt("fan",1,1),El.forEach((n,e)=>{e!==1&&e!==4&&Xy(n.at,e%3,()=>_.phase==="night")}),await Ft(0,1.2),cE(),hE(),fi("Drag to look. Tap things to check them.",6)}var Ws=n=>{_.found.has(n)||(_.found.add(n),_.foundAt=fe.now)};async function cE(){let n=0,e=fe.now;for(;_.phase==="night";){if(await k(.15),_.busy||_.hold)continue;let t=_.found.size;U.state==="lie"?n===0&&U.unseen>1&&(t>=1||fe.now-e>22)?(n=1,U.eyes=1):n===1&&U.unseen>1.6&&(t>=2||fe.now-e>45)?(n=2,U.turned=1,U.turn=1,U.stare=1,X("bed2",{at:Md,g:.5})):n===2&&U.unseen>1.6&&t>=4&&(n=3,lg()):U.state==="sit"&&Kt(.7)&&!_.told&&fe.now-(_.sat||0)>6&&t>=3?(_.told=!0,await k(.8),_.phase==="night"&&!_.busy&&Gd("i_keep",.3)):U.state==="stand"&&U.unseen>1.4&&lg()}}function lg(n={}){cn("sit",{stare:1,...n}),U.stare=1,_.sat=fe.now,X("blanket",{at:[1.6,.7,2.1],g:.55,rate:.8})}async function hE(){if(await et(()=>_.phase!=="night"||_.found.size>=3||fe.now-(_.foundAt||_.t0||fe.now)>40,34),_.phase==="night"){for(let n=0;_.phase==="night"&&n<3;n++){if(await et(()=>!_.busy&&Sd()||_.phase!=="night",60),_.phase!=="night")return;Gn("Done looking? Tap your bunk, above his.",j(...dt.upper.at),{words:.8,secs:8}),await k(30)}await et(()=>!_.busy||_.phase!=="night",60),_.phase==="night"&&(_.busy=!0,await Ee("I couldn\u2019t keep my eyes open any more.",2.4),Wd(!1))}}var xr=()=>_.phase==="night"&&!_.busy,Hr=n=>async e=>{if(xr()){_.busy=!0,Gt();try{await n(e)}finally{_.busy=!1}}},uE=[1.95,1.62,2.52,1.95,.62,1.02];xa([{id:"myBunk",when:xr,hit:ys(...uE),tap:Hr(async()=>{if(Gt(),_.found.size===0&&!_.sure){_.sure=!0,await Ee("My bunk. I could sleep now. Or look around first.",3);return}Wd(!1)})},{id:"him",when:()=>xr()&&U.state!=="gone",hit:n=>{let e=Zn();return U.state==="stand"?Ln(n,[U.x,1,U.z,.6,1.7,.5]):U.state==="sit"?Ln(n,[U.x,.8,U.z,.8,1.1,.7]):Ln(n,[2,.72,2.5,1.9,.5,1])},tap:Hr(pE)},{id:"tin",when:()=>xr()&&rE(M.lockRavi)>1,at:["lockRavi","tin"],hit:n=>Ln(n,[-.93,1.63,.42,.26,.26,.24])==null?null:.05,tap:Hr(fE)},{id:"third",when:xr,hit:ys(-2.98,1.05,1.36,.1,2.1,.95),tap:Hr(dE)},{id:"second",when:xr,hit:ys(2.98,1.05,1.46,.1,2.1,.95),tap:Hr(async()=>{S.at!=="desk"&&await yt("desk"),wt(2.9,1.2,1.4,1.2),Ws("second"),await Ee("The way out. It was pouring.",2.6)})},{id:"first",when:xr,hit:ys(0,1.05,0,.95,2.1,.08),tap:Hr(async()=>{await yt("door"),Ws("first"),X("rattle",{at:[-.35,1,.04],g:.6}),await Ee("The way in. Sergeant had locked up for the night.",3)})},{id:"boots",when:()=>xr()&&Ie.boots.visible,hit:ys(1.26,.1,1.8,.5,.3,.5),tap:Hr(async()=>{await yt("boots",1.1),Ws("boots"),X("drip",{at:[1.3,.1,1.8],g:.8}),Yn(j(1.18,.115,1.8),"point","i",1),await Ee("His boots. Soaking wet.",2.6),await Gd("i_fell",.4)})},{id:"phoneLook",when:xr,hit:ys(1.72,.92,.24,.36,.4,.3),tap:Hr(async()=>{await yt("cradle",1),Ws("phone"),Yn(j(1.7,.9,.3),"palm","p",.8),await Ee("The other end of the one at the hut. One wire, going out under the door. Nobody else can call it.",4.8)})},{id:"matchLook",when:()=>xr()&&["desk","cradle","cover"].includes(S.at),hit:ys(1.585,.785,.545,.13,.06,.12),tap:Hr(async()=>{Ws("match"),Yn(j(1.585,.7735,.545),"pinch","i",1.1,j(.3,1,.2)),await Ee("My match. The long one.",2.2),await Ee("Ravi had the short one.",2.2)})},{id:"bookLook",when:()=>xr()&&S.at!=="cover",hit:ys(1.4,.78,.475,.27,.06,.37),tap:Hr(async()=>{await yt("cover",1),Ws("book"),await Ee("The roll call book. Eight names, eight ticks.",3)})},{id:"sleepers",when:xr,hit:n=>{for(let e of El){let t=Ln(n,e.box);if(t!=null)return _.who=e,t}return null},tap:Hr(async()=>{let n=_.who;S.at!=="aisle"&&n.at[2]>4&&await yt("aisle"),wt(...n.at,1.2),await Ee({tan:"Tan",wee:"Wee",hafiz:"Hafiz",lim:"Lim",kumar:"Kumar",goh:"Goh"}[n.n]+". Fast asleep.",2)})}]);async function fE(){if(await yt("tin",1),_.tin||(Yn(j(-.95,1.73,.42),"grip","m",.8),X("tap",{at:[-.95,1.7,.4],g:.9,rate:.8}),Ie.lidTo=1,await k(.8)),_.tin){await Ee("Still one left.",1.8);return}_.tin=!0,Ws("tin"),_.hold=!0,await Ee("Pineapple tarts, from his mum. One left.",3),await Ee("We fight over the last one every time.",2.8),_.busy=!0,(U.state==="stand"||Kt(1))&&await et(()=>!Kt(1),3),lg(),X("drip",{at:[1.5,.2,1.9],g:.9,delay:.5}),Jt("(Behind you, wet cloth moves.)","",2.8,2),Pt(.45,.6),Po(1.4,()=>{Kt(.8)||fi("Turn around",6)}),await et(()=>Kt(.72),6)||(wt(...Zn().toArray(),1.5),await et(()=>Kt(.72),3)),Gt(),He([12,50,12]),await k(1.5),await Gd("i_looking",.5),_.sat=fe.now,Pt(1,1),_.hold=!1}async function dE(){await yt("third",1.5),Ws("third"),X("rattle",{at:[-2.9,.95,1.5],g:.8}),He([10,40,10]),await Ee("The third door. Locked.",2),await Ee("Somebody scratched a name in the paint, a long time ago.",3),_.hold=!0,await et(()=>!Kt(1.05),2),Kt(1.05)||(cn("stand",{x:-.45,z:1.62,stare:1}),U.stare=1),X("step0",{at:[-.4,.1,1.6],g:.7}),Pt(.35,.5),await k(.6),await Gd("i_touch",.2),Po(.5,()=>{Kt(.75)||fi("Turn around",6)}),await et(()=>Kt(.7),5.5)||wt(...Zn().toArray(),1.5),await et(()=>Kt(.7),3),Gt(),He([14,60,14]),await k(1.8),Pt(1,1),_.hold=!1}async function pE(){for(U.state==="lie"?(U.turned=1,await yt("asleep",1.2)):U.state==="sit"?await yt("him",1.1):wt(...Zn().toArray()),Ws("him");;){let n=[];if(_.askedShoulder||n.push({t:"\u201CShoulder still pain?\u201D",id:"shoulder"}),_.tin&&!_.askedTart&&n.push({t:"\u201CLast one. You want?\u201D",id:"tart"}),_.shone||n.push({t:"Shine the torch in his eyes",id:"torch",act:!0}),n.push({t:"Leave him",id:"leave",act:!0}),n.length===1){await Ee(U.state==="lie"?"He was only pretending to sleep.":"He kept looking at me.",2.6);return}let e=await Xn(n);if(e==="leave"||!e)return;if(e==="shoulder"&&(_.askedShoulder=!0,await Qt("y_shoulder",.5),U.eyes=1,await Qi("i_pain",.5),U.rub=1,X("cloth",{at:Zn().toArray(),g:.6}),await Ee("He rubbed it. The left one.",2.8),U.rub=0),e==="tart"&&(_.askedTart=!0,await Qt("y_tart",.6),U.eyes=1,await Qi("i_tart",.6),await Ee("He\u2019s never said no to that before.",2.6)),e==="torch"){_.shone=!0;let t=Zn();X("torch",{g:.7}),M.beam={at:j(S.p.x-.1,S.p.y-.12,S.p.z),to:t.clone(),k:1.25,speed:40},He(10),await k(.35),U.eyes=1,await Qi("i_eyes",.4),U.stare=1,await k(1.6),await Ee("It\u2019s Ravi. His face was still wet. It had been more than an hour.",3.8),X("torch",{g:.6}),M.beam.k=0,await k(.5),M.beam=null,U.stare=0}}}async function Wd(n){if(_.phase==="call")return;if(_.phase="call",_.busy=!0,Gt(),M.torch=M.torchOn=!1,n?(vl([Hd(),Dc()[0]]),cg(),$e.sheets.forEach(t=>t.bend()),dr("desk"),await Mi("2350","Bunk 44. I\u2019d told Sergeant my buddy was here. He was asleep in the bed below mine.",4.4)):(await yt("him",1),await Ft(1,.9),Ce.resume={at:"phone",tin:!!_.tin},Ii(),await Mi("2350","Bunk 44",2)),M.minutes=1430,M.T.lamp=1.35,dn("top"),cn("lie",{eyes:1}),Yy(),Pt(.8,1),_.ringing=!0,await Ft(0,1.1),await k(1.6),Jt("The label says RANGE HUT. The range is closed.","",3.4,0),await k(3.2),await Qi("i_take",.3,"Ravi, below you"),await Xn([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}])==="let")return U_(1);Gt(),await yt("desk",2.2),await N_(),k_()}async function N_(){M.held||Fr(),await k(.7),_.ringing=!1}async function U_(n){if(await k(.3),X("bed2",{at:Md,g:.9}),cn("stand",{x:1.02,z:2.02,yaw:ag,follow:!1}),U.onStep=()=>{X("step"+(U.foot=1-(U.foot||0)),{at:[U.x,.05,U.z],g:.8}),X("drip",{at:[U.x,.05,U.z],g:.6,delay:.12})},S.grab||wt(1.4,1.1,.8),await Dl(1.34,1.04,.5),U.follow=!1,U.yaw=ag*.93,await k(.4),_.ringing=!1,X("pick",{at:Io,g:.9}),ee.receiver.visible=!1,await k(.7),X("p_lee",{at:Io,g:.55,lp:1500}),Jt("(A small voice in the receiver. Too far to hear the words.)","",3.6,2),await k(4.8),n>1&&await k(1),await Qi("i_every",.5),X("clack",{at:Io,g:.8}),ee.receiver.visible=!0,await k(.9),await Qt("y_whowas",.5),U.follow=!0,U.stare=1,await k(1.4),await Qi(n>1?"i_wrong2":"i_wrong",.8),n>1)return _h("present");if(await k(.6),await Ft(1,1),cn("lie",{eyes:0}),_.late=!0,await Mi("0020","Half an hour later",2),M.minutes=1460,_.ringing=!0,await Ft(0,1),await k(1.8),await Qi("i_take",.3,"Ravi, below you"),await Xn([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}])==="let")return U_(2);await yt("desk",2.2),await N_(),B_()}var _r=[.74,.77];async function ug(){let n=[["stand",1.02,2.1],["stand",.92,1.62],["stand",.84,1.22]],e=0;for(U.path=n;_.live&&!_.beside;){if(await et(()=>!_.live||_.beside||U.unseen>2.2&&!_.hold,60),!_.live||_.beside)return;if(U.unseen<=2.2)continue;let[t,i,r]=n[aE(e,n.length-1)];e<n.length&&(cn(t,{x:i,z:r,stare:1}),U.stare=1,X("step0",{at:[i,.05,r],g:.35}),X("drip",{at:[i,.05,r],g:.5,delay:.3}),e++),U.unseen=0,await k(3)}}var Tn=(n,e=.4,t)=>V0(n,e,{who:"On the phone",...t}),mi=(n,e=.4)=>Qi(n,e,_.beside?"Ravi, next to you":"Ravi, behind you"),Uo=(n=1.1)=>{S.grab||wt(...Zn().toArray(),n)},yh=()=>{S.grab||wt(1.7,.95,.25,1)};async function k_(){fr("open"),await Qt("y_bunk",.3),Pt(.55,1),await Tn("p_lee",.3),await Tn("p_leg",.5),X("bed2",{at:Md,g:1.2}),cn("sit",{stare:0}),await k(.5),_.live=!0,await mi("i_who",.5),Po(.2,()=>{Kt(.8)||fi("Drag to look behind you",5)}),await Qt("y_hes",.7),Uo(),await et(()=>Kt(.8),1.6),await mi("i_dont",.4),await Qt("y_why",.4),Gt(),await mi("i_forgot",.5),await Tn("p_who",.8),await Tn("p_voice",.5),await Tn("p_notme",.3),await mi("i_good",.4),ug(),F_()}var A_={sun:{t:"\u201CWhat are we doing on Sunday?\u201D",ask:"q_sun",run:async()=>{await Tn("p_sun",.3),await mi("i_sun",.4)}},gun:{t:"\u201CWho carried the gun today?\u201D",ask:"q_gun",run:async()=>{await Tn("p_gun",.35),await mi("i_gun",.4)}},plank:{t:"\u201CWhat happened at the plank?\u201D",ask:"q_plank",run:async()=>{await Tn("p_plank",.4),await mi("i_plank",.5)}},sho:{t:"\u201CWhich shoulder?\u201D",ask:"q_sho",run:async()=>{await Tn("p_sho",.4),U.rub=1,await mi("i_sho",.6),await Qt("y_sho",.4),await mi("i_sho2",.5),U.rub=0}},tart:{t:"\u201CWho gets the last tart?\u201D",ask:"q_tart",when:()=>_.tin,run:async()=>{await Tn("p_tart",.4),await mi("i_tart2",.5),await Qt("y_tart2",.4),await mi("i_tart3",.5)}}};async function F_(){_.asked||=new Set;let n="top",e=()=>fe.now-_.idle;for(_.idle=fe.now,mE();_.live;){let t=Object.entries(A_).filter(([o,l])=>!_.asked.has(o)&&(!l.when||l.when())),i=t.length&&_.asked.size<3,r=n==="ask"?[...t.map(([o,l])=>({t:l.t,id:o})),{t:"Not now",id:"back",act:!0}]:[...i?[{t:"Ask them something",id:"ask",act:!0}]:[],{t:"\u201CSergeant!\u201D",id:"sergeant"},{t:"Put the phone down",id:"down",act:!0},{t:"Pull the wire out",id:"wire",act:!0}];if(_.want)return _.want=!1,E_();if(_.scare){await et(()=>!_.scare);continue}let s=await Xn(r);if(!_.live)return;if(s==="wait"||!s){await et(()=>!_.scare);continue}if(s==="ask"||s==="back"){n=s==="ask"?"ask":"top";continue}if(s==="sergeant")return qd();if(s==="down")return zd();if(s==="wire")return vE();if(s==="match")return E_();n="top",_.talking=!0;let a=A_[s];_.asked.add(s),await Qt(a.ask,.35),await a.run(),_.asked.size>=3&&await Tn("p_nomore",.5),_.talking=!1,_.idle=fe.now,_.asked.size>=2&&!_.both&&await O_()}}async function mE(){let n=0;for(;_.live;){if(await k(.5),!_.live)return;if(_.talking||_.scare||!qf()){_.idle=fe.now;continue}let e=fe.now-_.idle;if(e>9&&n<1&&(n=1,Tn("p_still",.3)),e>17&&!_.both&&(fa("wait"),await O_(),n=1),e>40&&_.both)return fa("wait"),gE()}}async function O_(){if(_.both=_.scare=!0,!M.held){_.scare=!1;return}yh(),Pt(.15,.5),await k(.5),V0("p_listen",.2,{who:"On the phone"}),await k(.34),X("i_listen",{at:Zn().toArray(),g:1.6,wet:.4}),await k(1.7),U.state!=="gone"&&Kt(1)&&await et(()=>!Kt(1),2.2),U.y=-9,cn("stand",{x:_r[0],z:_r[1],gain:.72,stare:1}),U.y=-9,S.grab||wt(1.5,.9,2.3,1.3),Jt("(His bed is empty.)","",2,2),await k(1.7),await Tn("p_down",.35),S.glance=null,_.beside=!0;let n=j(-.17,-.02,.03).applyMatrix4(re.matrixWorld);X("i_down",{at:n.toArray(),g:1.3,wet:0,ref:.5,lp:3600}),Jt("Put down.","In your other ear",2.4,0),He([10,30,60]),await k(.9),U.y=0,cn("stand",{x:_r[0],z:_r[1],gain:.72,stare:1}),U.stare=1,await et(()=>Kt(.6),1.6)||wt(...Zn().toArray(),1.6),await et(()=>Kt(.6),2.6),Xi(.35,.3),S.shake=.22,He([30,40,80]),z_(),await k(1.7),Xi(.08,2),yh(),await k(.8),_.live&&await Ee("They both knew everything we\u2019d said out loud.",3),_.scare=!1,_.idle=fe.now}async function z_(){for(Zi.drops=[];_.beside&&(_.live||_.truth)&&!U.boy;){let n=Zn();if(n.y-=.1,n.x+=.3,n.z-=.16,await k(1.3+yr()*1.6),!_.beside||U.boy)return;Fy(n,.782,()=>{X("drip",{at:[1.35,.78,.5],g:.9}),Zi.drops.push([650+(yr()-.5)*74,628+(yr()-.5)*60,12+yr()*20]),Zi.drops.length>14&&Zi.drops.shift(),va()})}}async function E_(){for(_.talking=!0,Yn(j(1.585,.7735,.545),"pinch","i",1.2,j(.3,1,.2)),X("tap",{at:[1.58,.78,.54],g:.4,rate:1.7}),dr(""),He(10),await k(.5),await Qt("q_match",.4),await mi("i_match",.6),await Tn("p_match",.9),await Tn("p_long",.6),await Qt("y_cannot",.5),await Tn("p_both",.8),_.beside||(_.beside=!0,cn("stand",{x:_r[0],z:_r[1],gain:.72,stare:1})),Uo(1.3),await et(()=>Kt(.7),2),_.stop=!0,Pt(.2,.5),await Qt("y_both",.4),U.stare=1,Pt(0,.25),tt("fan",0,.3),await k(2.2),await mi("i_how",1.6),await Qt("y_how",.4),await k(2.8),await mi("i_please",.9),Pt(.5,1.2),tt("fan",1,1.5),_.caught=!0,_.talking=!1,yh();;)if(await Xn([{t:"\u201CSergeant!\u201D",id:"sergeant"}])==="sergeant")return qd()}async function zd(){if(_.live=!1,Gt(),Vs(),Pt(.8,1),await k(1),Uo(),await et(()=>Kt(.8),2),await mi("i_sleep",.6),await Ee("He was right there. So the one on the phone had to be the ghost.",4),_.late)return _h("nobody");if(await Ft(1,.9),_.beside=!1,cn("sit",{eyes:1}),_.late=!0,dn("desk"),await Mi("0020","Half an hour later",2.2),M.minutes=1460,_.ringing=!0,await Ft(0,.9),await k(1.4),Gn("Tap the phone to answer",j(...Io),{words:1.8,secs:24}),_.canLift=!0,await et(()=>M.held||_.gaveUp,26),_.canLift=!1,Gt(),!M.held)return _.ringing=!1,_h("nobody");_.ringing=!1,await k(.6),B_()}async function gE(){return _.live=!1,Jt("(A wet hand closes over yours, and puts the phone down.)","",3.4,0),He([40,60,90]),S.shake=.3,await k(.7),Vs(),await k(1.8),zd()}async function vE(){_.live=!1,yh(),await yt("cradle",.8),Yn(j(1.86,.74,.05),"grip","m",1),await k(.55),Ie.cut=!0,Ie.wire.visible=!1,X("rattle",{at:[1.86,.6,.05],g:1}),X("crackle",{via:"phone",g:.9}),He([30,30,60]),S.jolt=.7,await k(.8),fr(null),Vs(),Pt(.7,1),await k(1.1),await yt("desk",.8),Uo(),await et(()=>Kt(.8),2.4),await mi("i_sleep",.7),await Ee("He was right there. So the one on the phone had to be the ghost.",3.8),await Ee("I slept very well.",2.4),_h("wrong")}async function B_(){fr("open"),Pt(.5,1),await Qt("y_bunk",.4),await Tn("p_weak",1),await Tn("p_weak2",.6),_.live=!0,U.state!=="sit"&&cn("sit",{}),_.late=!0,ug();let n=0,e=et(()=>!_.live,30).then(t=>{!t&&_.live&&fa("down")});for(;;){let t=await Xn([{t:"\u201CSergeant!\u201D",id:"sergeant"},{t:"Put the phone down",id:"down",act:!0}]);if(t==="sergeant")return qd();if(t==="down"||++n>6)return zd()}}async function qd(){_.live=!1,_.truth=!0,Gt(),Pt(.6,.6),Xi(0,.6),await Qt("y_wake",.3),_.beside||(_.beside=!0,Kt(1)&&await et(()=>!Kt(1),1.5),cn("stand",{x:_r[0],z:_r[1],gain:.72,stare:1})),U.stare=1,z_();for(let a of["tan","hafiz","lim"])X("blanket",{at:xh(a),g:.8,delay:yr()*.6});for(let a=0;a<6;a++)X("step"+a%2,{at:[0,.05,3.6-a*.6],g:.8,delay:.5+a*.2});await kn("t_who","Tan",{at:xh("tan"),g:2.2,wet:.7},.3).then(a=>k(a.len+.5)),_.late?(await Qt("y_ravi",.8),Jt("(Only rain.)","",2.4,2),await k(2.2),await Ee("Somebody shouted, here. This time it was me.",3.4)):(yh(),await Tn("p_tell",.5),await Xn([{t:"\u201CI said you\u2019re here.\u201D",id:"said"}]),await Qt("y_said",1.8),await Tn("p_lee3",.5),await Qt("y_what",.5),await Tn("p_story",1.4),await Tn("p_rahim",.9));let n=[.05,1.55,.35];X("latch",{at:[-.4,1,0],g:1.1}),M.doorTo=1.15,M.T.spill=.6,X("door_open",{at:[0,1,0],g:1,rate:1.25});for(let a=0;a<5;a++)X("boot"+a%3,{at:[.1,.1,-1.6+a*.4],g:.9,delay:a*.2});Ki(n,[S.p.x,1.2,S.p.z],1.3,9),S.grab||wt(...n,1.5),await k(1);let e=[.95,1.62,1.66];await ft("s_medic",[.02,1.6,.5],.3);for(let a=0;a<6;a++)X("boot"+a%3,{at:[.2-a*.3,.1,-.8-a*.4],g:.8-a*.1,delay:a*.22});for(let a=0;a<4;a++)X("boot"+a%3,{at:[.1+a*.25,.1,.6+a*.3],g:1,delay:a*.3});for(let a=1;a<=12;a++)Po(a*.1,()=>{let o=a/12;Ki([.05+.9*o,1.58,.35+1.31*o],[S.p.x,1.2,S.p.z],1.3,9)});S.grab||k(.7).then(()=>wt(...e,1)),await k(1.3),await ft("s_who",e,.4),Uo(1.3),await Qi("i_nobody",.5,"Ravi, next to you");let t=Zn();Ki(e,t.toArray(),1,5),await k(1.9),Ki(e,[S.p.x,S.p.y-.05,S.p.z],1.1,4),S.grab||wt(...e,1),await k(1.4),Ki(e,t.toArray(),1,4),Uo(1),await k(1.5),U.stare=1,await ft("s_first",e,.4),await Xn([{t:"\u201CI said first, Sergeant. Then I looked.\u201D",id:"first"}]),await Qt("y_said2",.7),await Qt("y_nothere",.4),Uo(1.5),await et(()=>Kt(.8),1.5),M.beam.k=0,Qe.on=!1;for(let a of[.1,1,0])ke.lamp.value.multiplyScalar(a),M.T.lamp=a,M.L.lamp=a,await k(.07);M.T.lamp=M.L.lamp=0,Pt(0,.1),await k(.75),X("gasp",{at:xh("tan"),g:1.6,rate:1.15}),cn("stand",{x:_r[0],z:_r[1],boy:!0,stare:1}),U.boy=!0,U.stare=1,Ki(e,j(U.x,1.46,U.z).toArray(),1,40),M.beam.now=.9,M.T.lamp=.55,He([40,60,140]),S.shake=.4,Xi(.4,.15),_.beside=!1,await k(2.6),Xi(.05,2.5),Pt(.4,2);let i=()=>[U.x,1.45,U.z];await Bd("a_out",.5),await Bd("a_nobody",1.3),await ft("s_rahim",e,1.2,{g:1.7}),await ft("s_know",e,.8,{g:1.7}),X("rattle",{at:[-2.9,1,1.4],g:1}),X("doorold",{at:[-2.9,1,1.4],g:1.2,rate:.8,delay:.5}),Ie.thirdTo=1,tt("rainOut",2.2,.8),tt("rain",1.6,1),M.T.moon=1.3,await k(.7),Vd(.8),U.follow=!1,S.grab||wt(-2.9,1.2,1.4,1.1),U.onStep=()=>X("step"+(U.foot=1-(U.foot||0)),{at:[U.x,.05,U.z],g:.9});let r=[],s=Dl(-1.2,1.42,.62);for(let a=0;a<6;a++)Po(.4+a*.5,()=>{r.push([a%2,.55-a*.32,.95+a*.09+(a%2?.07:-.07),-ag/2]),gl(r)});await s,await Dl(-2.72,1.36,.62),await Dl(-3.7,1.36,.62),wa(),ee.ravioff.visible=Ie.stain.visible=!0,ee.ravicover.visible=ee.kitbag.visible=!1,Ki([-.6,1.6,1],[-2.9,1,1.36],1.2,5),await ft("s_wait",[-.6,1.6,1],.6,{g:2.6}),X("ring",{at:[-6,1,-4],g:0}),await ft("s_stay",[-.4,1.6,1],.4),await Gl(4,[-.5,.1,1],[-2.6,.1,1.36],{gap:.26}),await Ft(1,.8),_.knows=!!_.caught,Ce.resume={at:"range",late:!!_.late,knows:_.knows,tin:!!_.tin},Ii(),fg()}async function fg(n){_.live=_.truth=!1,M.held=!1,fr(null),M.beam=null,Qe.on=!1,wa(),await y_(n),_.phase="end",fo(!0),_.late?await G_():await H_(),kl(_.late?"both":"seven")}var Bd=async(n,e)=>{let t=await kn(n,"The boy",{at:[U.x,1.45,U.z],g:1.8,wet:.6,ref:1.3},e);await k(t.len+e)};async function _h(n){_.phase="end",Gt(),_.live=_.truth=!1,ke.shut.value<.9&&await Ft(1,.9),M.beam=null,Qe.on=!1,fr(null),n==="wrong"&&await xE(),n==="nobody"&&await yE(),n==="present"&&await _E(),kl(n)}async function xE(){wa(),Pt(0,.6),tt("fan",.5,1),await Mi("Sunday","Ravi\u2019s house. A table full of food.",3);let n=[-.9,1.2,-1],e=[1.1,1.1,-.9],t=re.position,i=l=>[t.x+l[0],t.y+l[1]-1.2,t.z+l[2]];(async()=>{for(;_.phase==="end"&&!_.hushed;)X(yr()<.5?"tap":"clack",{at:i([yr()*1.4-.7,.8,-.8]),g:.22,rate:1.7+yr()*.6}),await k(.5+yr()*1.1)})();let s=async(l,c)=>{let u=await kn(l,"Ravi\u2019s mum",{at:i(n),g:1.9,wet:.4,ref:1.4},c);await k(u.len+c)},a=l=>Qt(l,.4);await s("m_eat",.5),await a("y_wash"),await s("m_wah",.4),await a("y_promise"),Jt("(She laughs.)","",1.8,2),await k(1.6),await s("m_quiet",.7),await s("m_nice",1.4);let o=await kn("i_cooking","Ravi",{at:i(e),g:1.8,wet:.3,ref:1.4},.3);await k(o.len+.4),_.hushed=!0,tt("fan",0,.4),await k(1.3),Jt("(She stops chewing.)","",2,2),await k(1.6);for(let l=0;l<5;l++)X("drip",{at:i([1.1,.1,-.9]),g:1.1}),l||Jt("(Water is dripping from his chair.)","",3.4,2),await k(.95-l*.1);await k(.6)}async function yE(){wa(),M.dawn=1,M.T.lamp=0,M.T.tube=0,M.T.moon=.9,await Ee("In the morning I told Tan a ghost called me. He laughed. Ravi laughed also.",4.4),await Ee("So I told myself I\u2019d been right.",2.8),ee.ravicover.visible=ee.kitbag.visible=ee.ravishape.visible=!1,ee.ravioff.visible=Ie.stain.visible=!0,dn("him"),gl([[2,1,1.7,0],[2,1.25,1.55,.3],[0,.7,1.45,1.2],[1,.4,1.3,1.4]]),Pt(.4,.5),tt("rain",0,.5),tt("rainOut",0,.5),await Mi("Monday","Bunk 44",2.2),await Ft(0,1.4),X("drip",{at:[1.6,.1,2.1],g:1}),Jt("(His bed is empty. The mattress is soaking wet.)","",3.6,0),await k(1),X("drip",{at:[1.5,.1,2.1],g:1}),await k(2.8);let n=[.2,1.3,1.9];await ft("s_opened",n,.7,{g:1.6}),await ft("s_died",n,.9,{g:1.6}),await ft("s_counted",n,1.2,{g:1.6}),X("drip",{at:[1.6,.1,2.1],g:1}),await ft("s_call",n,1.6,{g:1.6}),await Ft(1,1.2)}async function _E(){await Ee("I was so tired. I was asleep before I thought about it.",3.4),M.dawn=1,M.T.lamp=0,Pt(.35,.5),tt("rain",0,.5),tt("rainOut",0,.5),dn("top"),cn("stand",{x:1,z:1.15,follow:!0,stare:1}),U.stare=1,M.minutes=360,X("koel",{at:[2,3,12],g:.5,ref:4}),await Mi("0600","Roll call",2),await Ft(0,1.4),await k(.8);let n=[.1,1.6,.7];S.grab||wt(U.x+.12,1.32,U.z,1.1),await ft("s_ravi",n,.8,{g:1.8}),await Qi("r_ravi",.7),await ft("s_correct",n,1.4,{g:1.8}),await Ft(1,1.2)}async function V_(n,e){wa(),F0(),gl([]),rd(),M.held=!1,ee.receiver.visible=!0,M.door=M.doorTo=0,M.dawn=n,Object.assign(M.T,{lamp:n<1?.28:.34,corr:.4,tube:n<1?.3:.42,spill:0,moon:.9,amb:1.2}),Object.assign(M.L,M.T),M.tubeF=1,ke.sat.value=1,M.minutes=360,Pt(.35,.5),tt("rain",n<1?.8:0,.5),tt("rainOut",n<1?.8:0,.5),tt("fan",.6,.6),ee.ravicover.visible=ee.kitbag.visible=ee.ravishape.visible=!1,ee.ravioff.visible=Ie.stain.visible=!0,dn("parade"),n===1&&X("koel",{at:[2,3,12],g:.5,ref:4,delay:1.5}),await Mi("0600",e,3);let t=Hl.kumar;Gl(2,[.2,.1,4],[-.2,.1,3.2]),Ft(0,1.6),await k(.5);for(let r of["kumar","goh"]){await ft("s_"+r,t,.1);let s=xh(r),a=await kn("r_"+r,"",{at:[s[0]*.85,s[1],s[2]],g:1.7,wet:.7},.05);await k(a.len+.4)}let i=[.45,1.6,2.2];return Gl(2,[.1,.1,3],[.45,.1,2.3]),S.grab||wt(...i,1),await ft("s_lee",i,.1),await Xn([{t:"\u201CHere, Sergeant.\u201D",id:"here"}]),await Qt("present",.6),S.grab||wt(1.9,.7,2.4,.9),await ft("s_ravi",i,.5),i}var Od=[-2.35,1.36];async function H_(){let n=await V_(1,"The rain had stopped. Ravi was in the operating theatre."),e=!1;k(8).then(()=>{e||ft("s_ravi2",n,.1)}),await Xn([{t:"\u201CIn hospital, Sergeant.\u201D",id:"hospital"}]),e=!0,await Qt("y_hosp",.6),await ft("s_seven",n,.7),X("cover",{at:[n[0],1.2,n[2]],g:.9}),await k(1),await Ee("He closed the book. He didn\u2019t leave.",2.6),await ft("s_rec",n,1),Pt(.12,1),tt("fan",.1,1),await k(2.4),cn("stand",{x:Od[0],z:Od[1],boy:!0,follow:!1,bright:.85}),ut.bow=ut.bowTo=.8,await ft("s_rec2",n,1.4),await Bd("a_here",.4),He([12,50,20]),S.grab||wt(Od[0],1.35,Od[1],1.2),await et(()=>Kt(.8),3),await k(1.2);let t=[-.9,1.55,1.9];Gl(3,[.4,.1,2.2],[-.9,.1,1.9],{gap:.55}),await k(1.4),await ft("s_nine",t,.8,{g:1.9}),await ft("s_bed",t,.9,{g:1.9}),await ft("s_batch",t,1.6,{g:1.9}),await ft("s_sorry",t,1.8,{g:1.9}),ut.bowTo=0,await k(1.6),await Bd("a_home",1.1),await ft("s_can",t,.9,{g:1.9}),X("rattle",{at:[-2.9,1,1.4],g:.8}),X("doorold",{at:[-2.9,1,1.4],g:1.1,rate:.8,delay:.4}),Ie.thirdTo=1,M.T.moon=1.5,M.T.spill=.5,X("koel",{at:[-6,3,1.4],g:.7,ref:4,delay:1.4}),await k(1.8),U.onStep=()=>X("step"+(U.foot=1-(U.foot||0)),{at:[U.x,.05,U.z],g:.6}),await Dl(-3.6,1.36,.5),wa(),await k(.6),await Ee("For the first time, there was sun outside.",3.4),await Ft(1,1.8),Do()}async function G_(){let n=await V_(.3,"It was still raining. Nobody had slept.");await k(2.6),await Ee("Nobody said he was here.",2.6),Pt(.2,.6),X("rattle",{at:[-2.9,1,1.4],g:1}),He([20,40,60]),await k(.9),M.stay=!0,ut.bow=ut.bowTo=.5;let e=[[Ve.it,-2.55,1.74,"fig_it"],[Ve.ravi,-2.62,1.1,"fig_ravi"]];for(let[r,s,a]of e)Object.assign(r,{on:!0,x:s,z:a,yaw:og(S.p.x-s,S.p.z-a),y:0,lit:1,warm:0,rx:0,rz:0,gain:r===Ve.it?.8:.95});X("doorold",{at:[-2.9,1,1.4],g:1.2,rate:.75}),Ie.thirdTo=1,tt("rainOut",2.2,.8),M.T.moon=1.2,S.grab||wt(-2.6,1.25,1.42,1.1),await k(2.6),X("drip",{at:[-2.5,1,1.5],g:1}),await Ee("Two boys were standing at the third door. One of them was Ravi.",3.4),await ft("s_shout",[-.6,1.55,2.2],1.4,{g:1.9}),ut.bowTo=0,await k(1.2),await Xn([{t:"\u201CSorry, bro.\u201D",id:"sorry"}]),await Qt("y_sorry2",1.6);let i=await kn("r_stupid","Ravi",{at:[-2.62,1.45,1.1],g:2,wet:.5,ref:1.6},.3);await k(i.len+1.8),await Ft(1,.35),Ve.it.on=Ve.ravi.on=!1,M.stay=!1,tt("rain",0,1.2),tt("rainOut",0,1.2),M.dawn=1,Do(),await k(.8),await Ft(0,.8),X("drip",{at:[-2.5,.1,1.5],g:1}),await Ee("The rain stopped. When I looked again, there was nobody there.",3.8),await Ft(1,1.6)}function bE(){if(_.canLift&&!M.held){Fr();return}if(!(!M.held||fe.now-M.liftedAt<2.4)&&!(!_.live||_.talking||_.scare||!qf())){if(!(fe.now<M.hangAsk)){M.hangAsk=fe.now+3.2,fi("Tap once more to put it down",3);return}M.hangAsk=0,fa("down")}}xa([{id:"matchLive",when:()=>_.live&&M.held&&!_.scare&&!_.late&&!_.caught,hit:ys(1.585,.785,.545,.16,.09,.15),tap:()=>{He(8),qf()&&!_.talking?fa("match"):_.want=!0}},{id:"phoneLive",when:()=>_.phase==="call"&&(M.held||_.canLift),hit:ys(1.72,.87,.26,.34,.26,.3),tap:bE},{id:"title",when:()=>_.phase==="title",hit:()=>0,tap:()=>ht.title()}]);v0(["myBunk","him","tin","third","second","first","boots","phoneLook","matchLook","bookLook","sleepers","matchLive","phoneLive","title","strike","draw","onward","toRavi","takeHand","holdHand","openHand","offHand","lockRavi","putback","p_photo","window","torch","orders","directory"]);var W_=async(n,e={})=>{I_(),Af(),Object.assign(_,e),fo(!0),document.querySelector("#chapters").hidden=!0,vl([Hd(),Dc()[0]]),cg(),$e.sheets.forEach(t=>t.bend()),hg(),R_(),C_(),await Co(),n==="look"&&(cn("lie",{eyes:0,turned:.4}),M.T.lamp=1.5,dn("desk"),dr("desk"),D_()),n==="phone"&&Wd(!0),n==="rescue"&&(ke.shut.value=1,fg(e.from)),(n==="seven"||n==="both")&&(ke.shut.value=1,_.phase="end",(n==="seven"?H_:G_)().then(()=>kl(n))),n==="hut"&&a_(e.part).then(()=>{e.part<4&&L_()}),n==="call"&&(dr("desk"),cn("lie",{eyes:1}),M.T.lamp=1.35,_.phase="call",_.busy=!0,dn("desk"),Fr(),k(.4).then(k_)),n==="ask"&&(dr("desk"),M.T.lamp=1.35,_.phase="call",_.busy=!0,dn("desk"),Fr(),cn("sit",{stare:0}),_.live=!0,k(2.6).then(()=>{ug(),F_()})),n==="truth"&&(_.phase="call",_.busy=!0,M.T.lamp=1.35,dn("desk"),Fr(),_.beside=!0,cn("stand",{x:_r[0],z:_r[1],gain:.72,stare:1}),k(.4).then(qd)),["wrong","nobody","present"].includes(n)&&_h(n)};var q_=n=>document.querySelector(n);function bh(n){gx(n),wd(n),b0(n),M.expo=Ce.bright,Dm(n),qm(n),f_(n),Iy(n),Oy(n,re),gy(n,Ve,ee,U,ut),Vx(n),Zy(n),Xv(n),ha(n),Mx(n)}var Xd=0;function X_(n){if(requestAnimationFrame(X_),window.HOLD){Xd=n;return}let e=(n-Xd)/1e3;xt.half&&e<.0265||(Xd=n,!ho.on&&(bh(Math.min(.05,e)),An.render(Ze,re),Lv(e)))}function wE(){Is.addEventListener("pointerdown",n=>{n.preventDefault();try{Is.setPointerCapture(n.pointerId)}catch{}Vf(),x0(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),Is.addEventListener("pointermove",n=>y0(n.pointerId,n.clientX,n.clientY)),Is.addEventListener("pointerup",n=>_0(n.pointerId)),Is.addEventListener("pointercancel",n=>_o(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>Dn.ctx&&Vf(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||Dv());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])Is.addEventListener(n,e=>e.preventDefault(),{passive:!1})}async function SE(){let n=q_("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!An.getContext())throw Error("webgl");_x(),await Promise.all([Iv(r=>t(r*.95)),qv(),$v(),Jv()]),Wm(),Bx(),ky();let i=innerWidth;addEventListener("resize",()=>{innerWidth!==i&&(i=innerWidth,_o()),ul(),p0(),ho.on&&(Dm(0),An.render(Ze,re))}),ul(),Nn.release=()=>_o(),Dn.lost=Nx,P_(async()=>{await Vf(),Gf(Ce.sound)}),Wl(),bh(1/60),An.compile(Ze,re);for(let r in ee)ee[r].userData.v=ee[r].visible,ee[r].visible=!0;An.render(Ze,re);for(let r in ee)ee[r].visible=ee[r].userData.v;bh(1/60),An.render(Ze,re),t(1),wE(),Is.addEventListener("webglcontextlost",r=>{r.preventDefault(),location.reload()}),q_("#load").classList.add("gone"),requestAnimationFrame(r=>{Xd=r,X_(r)}),Co()}catch(i){console.error(i),_f("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={folk:tn,loadFolk:Cl,standing:hd,sitting:oh,cast:Ot,GAIN:Rl,drawRaw:()=>An.render(Ze,re),R:de,boy:ut,poseBoy:Ld,armParts:d_,H:A,E:Be,fist:xe,him:U,put:cn,headAt:Zn,seen:Kt,loadHim:Co,finish:kl,P:Ie,headOf:ds,jump:W_,go:yt,turnTo:wt,match:{lay:dr,slide:$f,carry:Gx},hut:{show:_a,pose:Ni,chest:Mo,evening:Ed,recruit:gd},glare:Qe,reach:pn,drop:Vn,G:_,W:M,U:ke,rig:S,reset:dn,ST:dt,world:Ym,obj:ee,hand:Lt,cam:re,perf:xt,clock:fe,touch:w0,saved:Ce,save:Ii,play:X,A:Dn,fig:Ve,lightning:Vd,frame:bh,title:Wl,gl:An,scene:Ze,async run(n,e=1/30){for(let t=0;t<n;t+=e)bh(e),await 0,await 0,await 0,await 0},draw:()=>An.render(Ze,re)});SE();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
