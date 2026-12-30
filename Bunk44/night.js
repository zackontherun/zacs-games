(()=>{var V_=Object.defineProperty;var mg=(n,e)=>{for(var t in e)V_(n,t,{get:e[t],enumerable:!0})};var Hg=0,vp=1,Gg=2;var ac=1,Wg=2,Jo=3,$s=0,pi=1,li=2,Da=0,$o=1,Kr=2,xp=3,yp=4,qg=5;var Na=100,Xg=101,Yg=102,Zg=103,Jg=104,$g=200,Kg=201,Qg=202,jg=203,_p=204,bp=205,e1=206,t1=207,n1=208,i1=209,r1=210,s1=211,a1=212,o1=213,l1=214,Wh=0,qh=1,Xh=2,Vo=3,Yh=4,Zh=5,Jh=6,$h=7,wp=0,c1=1,h1=2,Qr=0,Sp=1,Mp=2,Tp=3,Ap=4,Ep=5,Rp=6,Cp=7;var Ip=300,bs=301,Ks=302,oc=303,lc=304,Ho=1e3,Gr=1001,Kh=1002,gn=1003,yu=1004;var Pp=1005;var $n=1006,u1=1007;var jr=1008;var zi=1009,Lp=1010,Dp=1011,Ko=1012,_u=1013,Sr=1014,nr=1015,Mr=1016,bu=1017,wu=1018,Ua=1020,Np=35902,Up=35899,kp=1021,Fp=1022,Bi=1023,qr=1026,es=1027,Op=1028,Su=1029,Qs=1030,Mu=1031;var Tu=1033,cc=33776,hc=33777,uc=33778,fc=33779,Au=35840,Eu=35841,Ru=35842,Cu=35843,Iu=36196,Pu=37492,Lu=37496,Du=37488,Nu=37489,dc=37490,Uu=37491,ku=37808,Fu=37809,Ou=37810,zu=37811,Bu=37812,Vu=37813,Hu=37814,Gu=37815,Wu=37816,qu=37817,Xu=37818,Yu=37819,Zu=37820,Ju=37821,$u=36492,Ku=36494,Qu=36495,ju=36283,ef=36284,pc=36285,tf=36286;var Gl=2300,Qh=2301,Hh=2302,hp=2303,up=2400,fp=2401,dp=2402;var f1=3200;var zp=0,d1=1,ir="",ki="srgb",Ca="srgb-linear",Wl="linear",Jt="srgb";var Gh=7680;var p1=519,m1=512,g1=513,v1=514,Bp=515,x1=516,y1=517,Vp=518,Hp=519,_1=35044;var ws="300 es",er=2e3,ql=2001;function H_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var G_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(G_.Float16Array=Float16Array);function W_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Xl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function b1(){let n=Xl("canvas");return n.style.display="block",n}var gg={},Go=null;function Gp(...n){let e="THREE."+n.shift();Go?Go("log",e,...n):console.log(e,...n)}function w1(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function lt(...n){n=w1(n);let e="THREE."+n.shift();if(Go)Go("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=w1(n);let e="THREE."+n.shift();if(Go)Go("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Wr(...n){let e=n.join(" ");e in gg||(gg[e]=!0,lt(...n))}function S1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var M1={[Wh]:Wh,[Xh]:Jh,[Yh]:Yh,[Vo]:Zh,[qh]:qh,[Jh]:Xh,[$h]:$h,[Zh]:Vo},Xr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vd=Math.PI/180,jh=180/Math.PI;function mc(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[n&255]+ai[n>>8&255]+ai[n>>16&255]+ai[n>>24&255]+"-"+ai[e&255]+ai[e>>8&255]+"-"+ai[e>>16&15|64]+ai[e>>24&255]+"-"+ai[t&63|128]+ai[t>>8&255]+"-"+ai[t>>16&255]+ai[t>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function Ut(n,e,t){return Math.max(e,Math.min(t,n))}function q_(n,e){return(n%e+e)%e}function Hd(n,e,t){return(1-t)*n+t*e}function nf(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Wp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function X_(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Y_(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Jp=class Jp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jp.prototype.isVector2=!0;var At=Jp,Bt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[a+0],d=s[a+1],p=s[a+2],x=s[a+3];if(f!==x||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),A=Math.sin(_);g=Math.sin(g*_)/A,o=Math.sin(o*_)/A,l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+x*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[a],h=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-o*d,e[t+2]=c*p+u*d+o*h-l*f,e[t+3]=u*p-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(s/2),h=l(i/2),d=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$p=class $p{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gd.copy(this).projectOnVector(e),this.sub(Gd)}reflect(e){return this.sub(Gd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$p.prototype.isVector3=!0;var H=$p,Gd=new H,vg=new Bt,Kp=class Kp{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],x=r[0],m=r[3],g=r[6],_=r[1],A=r[4],R=r[7],L=r[2],E=r[5],v=r[8];return s[0]=a*x+o*_+l*L,s[3]=a*m+o*A+l*E,s[6]=a*g+o*R+l*v,s[1]=c*x+u*_+f*L,s[4]=c*m+u*A+f*E,s[7]=c*g+u*R+f*v,s[2]=h*x+d*_+p*L,s[5]=h*m+d*A+p*E,s[8]=h*g+d*R+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*s,d=c*s-a*l,p=t*f+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=h*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wd.makeScale(e,t)),this}rotate(e){return Wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wd.makeRotation(-e)),this}translate(e,t){return Wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kp.prototype.isMatrix3=!0;var ct=Kp,Wd=new ct,xg=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yg=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z_(){let n={enabled:!0,workingColorSpace:Ca,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Jt&&(r.r=ys(r.r),r.g=ys(r.g),r.b=ys(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(r.r=Bo(r.r),r.g=Bo(r.g),r.b=Bo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ir?Wl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ca]:{primaries:e,whitePoint:i,transfer:Wl,toXYZ:xg,fromXYZ:yg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ki},outputColorSpaceConfig:{drawingBufferColorSpace:ki}},[ki]:{primaries:e,whitePoint:i,transfer:Jt,toXYZ:xg,fromXYZ:yg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ki}}}),n}var It=Z_();function ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Eo,eu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Eo===void 0&&(Eo=Xl("canvas")),Eo.width=e.width,Eo.height=e.height;let r=Eo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Eo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ys(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ys(t[i]/255)*255):t[i]=ys(t[i]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},J_=0,Wo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=mc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(qd(r[a].image)):s.push(qd(r[a]))}else s=qd(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function qd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?eu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var $_=0,Xd=new H,Kn=class n extends Xr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gr,r=Gr,s=$n,a=jr,o=Bi,l=zi,c=n.DEFAULT_ANISOTROPY,u=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=mc(),this.name="",this.source=new Wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xd).x}get height(){return this.source.getSize(Xd).y}get depth(){return this.source.getSize(Xd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ip)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ho:e.x=e.x-Math.floor(e.x);break;case Gr:e.x=e.x<0?0:1;break;case Kh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ho:e.y=e.y-Math.floor(e.y);break;case Gr:e.y=e.y<0?0:1;break;case Kh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Ip;Kn.DEFAULT_ANISOTROPY=1;var Qp=class Qp{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ut(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,R=(d+1)/2,L=(g+1)/2,E=(u+h)/4,v=(f+x)/4,C=(p+m)/4;return A>R&&A>L?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=E/i,s=v/i):R>L?R<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(R),i=E/r,s=C/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=v/s,r=C/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-x)/_,this.z=(h-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qp.prototype.isVector4=!0;var on=Qp,tu=class extends Xr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new on(0,0,e,t),this.scissorTest=!1,this.viewport=new on(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Kn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Wo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends tu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Yl=class extends Kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nu=class extends Kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xu=class xu{constructor(e,t,i,r,s,a,o,l,c,u,f,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,f,h,d,p,x,m)}set(e,t,i,r,s,a,o,l,c,u,f,h,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Ro.setFromMatrixColumn(e,0).length(),s=1/Ro.setFromMatrixColumn(e,1).length(),a=1/Ro.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=a*u,d=a*f,p=o*u,x=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;t[0]=h+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;t[0]=h-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=o*u,x=o*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=x-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-x*f}else if(e.order==="XZY"){let h=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K_,e,Q_)}lookAt(e,t,i){let r=this.elements;return Ni.subVectors(e,t),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),zs.crossVectors(i,Ni),zs.lengthSq()===0&&(Math.abs(i.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),zs.crossVectors(i,Ni)),zs.normalize(),vh.crossVectors(Ni,zs),r[0]=zs.x,r[4]=vh.x,r[8]=Ni.x,r[1]=zs.y,r[5]=vh.y,r[9]=Ni.y,r[2]=zs.z,r[6]=vh.z,r[10]=Ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],A=i[7],R=i[11],L=i[15],E=r[0],v=r[4],C=r[8],z=r[12],N=r[1],B=r[5],K=r[9],P=r[13],O=r[2],W=r[6],$=r[10],q=r[14],ie=r[3],G=r[7],oe=r[11],ge=r[15];return s[0]=a*E+o*N+l*O+c*ie,s[4]=a*v+o*B+l*W+c*G,s[8]=a*C+o*K+l*$+c*oe,s[12]=a*z+o*P+l*q+c*ge,s[1]=u*E+f*N+h*O+d*ie,s[5]=u*v+f*B+h*W+d*G,s[9]=u*C+f*K+h*$+d*oe,s[13]=u*z+f*P+h*q+d*ge,s[2]=p*E+x*N+m*O+g*ie,s[6]=p*v+x*B+m*W+g*G,s[10]=p*C+x*K+m*$+g*oe,s[14]=p*z+x*P+m*q+g*ge,s[3]=_*E+A*N+R*O+L*ie,s[7]=_*v+A*B+R*W+L*G,s[11]=_*C+A*K+R*$+L*oe,s[15]=_*z+A*P+R*q+L*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],_=l*d-c*h,A=o*d-c*f,R=o*h-l*f,L=a*d-c*u,E=a*h-l*u,v=a*f-o*u;return t*(x*_-m*A+g*R)-i*(p*_-m*L+g*E)+r*(p*A-x*L+g*v)-s*(p*R-x*E+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=t*o-i*a,A=t*l-r*a,R=t*c-s*a,L=i*l-r*o,E=i*c-s*o,v=r*c-s*l,C=u*x-f*p,z=u*m-h*p,N=u*g-d*p,B=f*m-h*x,K=f*g-d*x,P=h*g-d*m,O=_*P-A*K+R*B+L*N-E*z+v*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/O;return e[0]=(o*P-l*K+c*B)*W,e[1]=(r*K-i*P-s*B)*W,e[2]=(x*v-m*E+g*L)*W,e[3]=(h*E-f*v-d*L)*W,e[4]=(l*N-a*P-c*z)*W,e[5]=(t*P-r*N+s*z)*W,e[6]=(m*R-p*v-g*A)*W,e[7]=(u*v-h*R+d*A)*W,e[8]=(a*K-o*N+c*C)*W,e[9]=(i*N-t*K-s*C)*W,e[10]=(p*E-x*R+g*_)*W,e[11]=(f*R-u*E-d*_)*W,e[12]=(o*z-a*B-l*C)*W,e[13]=(t*B-i*z+r*C)*W,e[14]=(x*A-p*L-m*_)*W,e[15]=(u*L-f*A+h*_)*W,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,h=s*c,d=s*u,p=s*f,x=a*u,m=a*f,g=o*f,_=l*c,A=l*u,R=l*f,L=i.x,E=i.y,v=i.z;return r[0]=(1-(x+g))*L,r[1]=(d+R)*L,r[2]=(p-A)*L,r[3]=0,r[4]=(d-R)*E,r[5]=(1-(h+g))*E,r[6]=(m+_)*E,r[7]=0,r[8]=(p+A)*v,r[9]=(m-_)*v,r[10]=(1-(h+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Ro.set(r[0],r[1],r[2]).length(),o=Ro.set(r[4],r[5],r[6]).length(),l=Ro.set(r[8],r[9],r[10]).length();s<0&&(a=-a),xr.copy(this);let c=1/a,u=1/o,f=1/l;return xr.elements[0]*=c,xr.elements[1]*=c,xr.elements[2]*=c,xr.elements[4]*=u,xr.elements[5]*=u,xr.elements[6]*=u,xr.elements[8]*=f,xr.elements[9]*=f,xr.elements[10]*=f,t.setFromRotationMatrix(xr),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=er,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===er)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===ql)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=er,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===er)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===ql)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};xu.prototype.isMatrix4=!0;var St=xu,Ro=new H,xr=new St,K_=new H(0,0,0),Q_=new H(1,1,1),zs=new H,vh=new H,Ni=new H,_g=new St,bg=new Bt,Yr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _g.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_g,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bg.setFromEuler(this),this.setFromQuaternion(bg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yr.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},j_=0,wg=new H,Co=new Bt,ps=new St,xh=new H,zl=new H,eb=new H,tb=new Bt,Sg=new H(1,0,0),Mg=new H(0,1,0),Tg=new H(0,0,1),Ag={type:"added"},nb={type:"removed"},Io={type:"childadded",child:null},Yd={type:"childremoved",child:null},Zd=!0,Jd=!0,Zr=class n extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j_++}),this.uuid=mc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Yr,i=new Bt,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new ct}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Zd,this.matrixWorldAutoUpdate=Jd,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Co.setFromAxisAngle(e,t),this.quaternion.multiply(Co),this}rotateOnWorldAxis(e,t){return Co.setFromAxisAngle(e,t),this.quaternion.premultiply(Co),this}rotateX(e){return this.rotateOnAxis(Sg,e)}rotateY(e){return this.rotateOnAxis(Mg,e)}rotateZ(e){return this.rotateOnAxis(Tg,e)}translateOnAxis(e,t){return wg.copy(e).applyQuaternion(this.quaternion),this.position.add(wg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sg,e)}translateY(e){return this.translateOnAxis(Mg,e)}translateZ(e){return this.translateOnAxis(Tg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xh.copy(e):xh.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),zl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(zl,xh,this.up):ps.lookAt(xh,zl,this.up),this.quaternion.setFromRotationMatrix(ps),r&&(ps.extractRotation(r.matrixWorld),Co.setFromRotationMatrix(ps),this.quaternion.premultiply(Co.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ag),Io.child=e,this.dispatchEvent(Io),Io.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nb),Yd.child=e,this.dispatchEvent(Yd),Yd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ag),Io.child=e,this.dispatchEvent(Io),Io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zl,e,eb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zl,tb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jd=e}};Zr.DEFAULT_UP=new H(0,1,0);var Jn=class extends Zr{constructor(){super(),this.isGroup=!0,this.type="Group"}},ib={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ib)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},T1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function $d(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ht=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ki){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=It.workingColorSpace){return this.r=e,this.g=t,this.b=i,It.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=It.workingColorSpace){if(e=q_(e,1),t=Ut(t,0,1),i=Ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=$d(a,s,e+1/3),this.g=$d(a,s,e),this.b=$d(a,s,e-1/3)}return It.colorSpaceToWorking(this,r),this}setStyle(e,t=ki){function i(s){s!==void 0&&parseFloat(s)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ki){let i=T1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=Bo(e.r),this.g=Bo(e.g),this.b=Bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ki){return It.workingToColorSpace(oi.copy(this),e),Math.round(Ut(oi.r*255,0,255))*65536+Math.round(Ut(oi.g*255,0,255))*256+Math.round(Ut(oi.b*255,0,255))}getHexString(e=ki){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(oi.copy(this),t);let i=oi.r,r=oi.g,s=oi.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(oi.copy(this),t),e.r=oi.r,e.g=oi.g,e.b=oi.b,e}getStyle(e=ki){It.workingToColorSpace(oi.copy(this),e);let t=oi.r,i=oi.g,r=oi.b;return e!==ki?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(yr),this.setHSL(yr.h+e,yr.s+t,yr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(yr),e.getHSL(Ma),yr.s===0&&(yr.h=Ma.h),Ma.s===0&&(Ma.h=yr.h);let i=Hd(yr.h,Ma.h,t),r=Hd(yr.s,Ma.s,t),s=Hd(yr.l,Ma.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new Ht;Ht.NAMES=T1;var Zl=class extends Zr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yr,this.environmentIntensity=1,this.environmentRotation=new Yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_r=new H,ms=new H,Kd=new H,gs=new H,Po=new H,Lo=new H,Eg=new H,Qd=new H,jd=new H,ep=new H,tp=new on,np=new on,ip=new on,Jl=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),_r.subVectors(e,t),r.cross(_r);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){_r.subVectors(r,t),ms.subVectors(i,t),Kd.subVectors(e,t);let a=_r.dot(_r),o=_r.dot(ms),l=_r.dot(Kd),c=ms.dot(ms),u=ms.dot(Kd),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gs.x),l.addScaledVector(a,gs.y),l.addScaledVector(o,gs.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return tp.setScalar(0),np.setScalar(0),ip.setScalar(0),tp.fromBufferAttribute(e,t),np.fromBufferAttribute(e,i),ip.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(tp,s.x),a.addScaledVector(np,s.y),a.addScaledVector(ip,s.z),a}static isFrontFacing(e,t,i,r){return _r.subVectors(i,t),ms.subVectors(e,t),_r.cross(ms).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _r.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),_r.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Po.subVectors(r,i),Lo.subVectors(s,i),Qd.subVectors(e,i);let l=Po.dot(Qd),c=Lo.dot(Qd);if(l<=0&&c<=0)return t.copy(i);jd.subVectors(e,r);let u=Po.dot(jd),f=Lo.dot(jd);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Po,a);ep.subVectors(e,s);let d=Po.dot(ep),p=Lo.dot(ep);if(p>=0&&d<=p)return t.copy(s);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Lo,o);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return Eg.subVectors(s,r),o=(f-u)/(f-u+(d-p)),t.copy(r).addScaledVector(Eg,o);let g=1/(m+x+h);return a=x*g,o=h*g,t.copy(i).addScaledVector(Po,a).addScaledVector(Lo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ws=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(br.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(br.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=br.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,br):br.fromBufferAttribute(s,a),br.applyMatrix4(e.matrixWorld),this.expandByPoint(br);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yh.copy(i.boundingBox)),yh.applyMatrix4(e.matrixWorld),this.union(yh)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,br),br.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Bl),_h.subVectors(this.max,Bl),Do.subVectors(e.a,Bl),No.subVectors(e.b,Bl),Uo.subVectors(e.c,Bl),!rp(rb,Do,No,Uo,_h)))return!1;Bs.subVectors(No,Do),Vs.subVectors(Uo,No),Ta.subVectors(Do,Uo);let t=[0,-Bs.z,Bs.y,0,-Vs.z,Vs.y,0,-Ta.z,Ta.y,Bs.z,0,-Bs.x,Vs.z,0,-Vs.x,Ta.z,0,-Ta.x,-Bs.y,Bs.x,0,-Vs.y,Vs.x,0,-Ta.y,Ta.x,0];return rp(t,Do,No,Uo,_h)?(bh.crossVectors(Bs,Vs),t=[bh.x,bh.y,bh.z],rp(t,Do,No,Uo,_h)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,br).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(br).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vs=[new H,new H,new H,new H,new H,new H,new H,new H],br=new H,yh=new Ws,Do=new H,No=new H,Uo=new H,Bs=new H,Vs=new H,Ta=new H,Bl=new H,_h=new H,bh=new H,Aa=new H,rb=[1,0,0,0,1,0,0,0,1];function rp(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Aa.fromArray(n,s);let o=r.x*Math.abs(Aa.x)+r.y*Math.abs(Aa.y)+r.z*Math.abs(Aa.z),l=e.dot(Aa),c=t.dot(Aa),u=i.dot(Aa);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var In=new H,wh=new At,sb=0,zt=class extends Xr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_1,this.updateRanges=[],this.gpuType=nr,this.version=0,this._normalizationScale=e!==void 0?Wp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wh.fromBufferAttribute(this,t),wh.applyMatrix3(e),this.setXY(t,wh.x,wh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):X_(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Y_(e,this.array)}};var $l=class extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Kl=class extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tr=class extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},ab=new Ws,Vl=new H,sp=new H,Xo=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ab.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vl.subVectors(e,this.center);let t=Vl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Vl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vl.copy(e.center).add(sp)),this.expandByPoint(Vl.copy(e.center).sub(sp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ob=0,ji=new St,ap=new Zr,ko=new H,Ui=new Ws,Hl=new Ws,Vr=new H,Sh=new H,Mh=new H,Mi=class n extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=mc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(H_(e)?Kl:$l)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ji.makeRotationFromQuaternion(e),this.applyMatrix4(ji),this}rotateX(e){return ji.makeRotationX(e),this.applyMatrix4(ji),this}rotateY(e){return ji.makeRotationY(e),this.applyMatrix4(ji),this}rotateZ(e){return ji.makeRotationZ(e),this.applyMatrix4(ji),this}translate(e,t,i){return ji.makeTranslation(e,t,i),this.applyMatrix4(ji),this}scale(e,t,i){return ji.makeScale(e,t,i),this.applyMatrix4(ji),this}lookAt(e){return ap.lookAt(e),ap.updateMatrix(),this.applyMatrix4(ap.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ko).negate(),this.translate(ko.x,ko.y,ko.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tr(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Ui.setFromBufferAttribute(s),this.morphTargetsRelative?(Sh.addVectors(this.boundingBox.min,Ui.min),Mh.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(Sh),this.boundingBox.expandByPoint(Mh)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Ui.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Hl.setFromBufferAttribute(o),this.morphTargetsRelative?(Sh.addVectors(Ui.min,Hl.min),Mh.addVectors(Ui.max,Hl.max),Ui.expandByPoint(Sh),Ui.expandByPoint(Mh)):(Ui.expandByPoint(Hl.min),Ui.expandByPoint(Hl.max))}Ui.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Vr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Vr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Vr.fromBufferAttribute(o,c),l&&(ko.fromBufferAttribute(e,c),Vr.add(ko)),r=Math.max(r,i.distanceToSquared(Vr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new H,l[z]=new H;let u=new H,f=new H,h=new H,d=new At,p=new At,x=new At,m=new H,g=new H;function _(z,N,B){c[z]=c[N]=c[B]=1,u.fromBufferAttribute(i,z),f.fromBufferAttribute(i,N),h.fromBufferAttribute(i,B),d.fromBufferAttribute(s,z),p.fromBufferAttribute(s,N),x.fromBufferAttribute(s,B),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let K=1/(p.x*x.y-x.x*p.y);isFinite(K)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(K),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(K),o[z].add(m),o[N].add(m),o[B].add(m),l[z].add(g),l[N].add(g),l[B].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let z=0,N=A.length;z<N;++z){let B=A[z],K=B.start,P=B.count;for(let O=K,W=Math.min(e.count,K+P);O<W;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let R=new H,L=new H,E=new H,v=new H;function C(z){E.fromBufferAttribute(r,z),v.copy(E);let N=o[z];R.copy(N),R.sub(E.multiplyScalar(E.dot(N))).normalize(),R.lengthSq()===0&&(Math.abs(v.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(v,R).normalize()),L.crossVectors(v,N);let K=L.dot(l[z])<0?-1:1;a.setXYZW(z,R.x,R.y,R.z,K)}for(let z=0,N=i.count;z<N;++z)c[z]&&C(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new H,s=new H,a=new H,o=new H,l=new H,c=new H,u=new H,f=new H;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vr.fromBufferAttribute(e,t),Vr.normalize(),e.setXYZ(t,Vr.x,Vr.y,Vr.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new zt(h,u,f)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var op=new H,lb=new H,cb=new ct,wr=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=op.subVectors(i,t).cross(lb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(op),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cb.getNormalMatrix(e),r=this.coplanarPoint(op).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hb=0,Ia=class extends Xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=mc(),this.name="",this.type="Material",this.blending=$o,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_p,this.blendDst=bp,this.blendEquation=Na,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gh,this.stencilZFail=Gh,this.stencilZPass=Gh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new At().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xs=new H,lp=new H,Th=new H,Ah=new H,Ql=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,t),xs.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){lp.copy(e).add(t).multiplyScalar(.5),Th.copy(t).sub(e).normalize(),Ah.copy(this.origin).sub(lp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Th),o=Ah.dot(this.direction),l=-Ah.dot(Th),c=Ah.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=s*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(lp).addScaledVector(Th,h),d}intersectSphere(e,t){if(e.radius<0)return null;xs.subVectors(e.center,this.origin);let i=xs.dot(this.direction),r=xs.dot(xs)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=i.x-a.x,_=i.y-a.y,A=i.z-a.z,R=Math.abs(l),L=Math.abs(c),E=Math.abs(u),v,C,z,N,B,K,P,O,W,$,q,ie;if(R>=L&&R>=E?(z=l,K=f,W=p,ie=g,l>=0?(v=c,C=u,N=h,B=d,P=x,O=m,$=_,q=A):(v=u,C=c,N=d,B=h,P=m,O=x,$=A,q=_)):L>=E?(z=c,K=h,W=x,ie=_,c>=0?(v=u,C=l,N=d,B=f,P=m,O=p,$=A,q=g):(v=l,C=u,N=f,B=d,P=p,O=m,$=g,q=A)):(z=u,K=d,W=m,ie=A,u>=0?(v=l,C=c,N=f,B=h,P=p,O=x,$=g,q=_):(v=c,C=l,N=h,B=f,P=x,O=p,$=_,q=g)),z===0)return null;let G=v/z,oe=C/z,ge=1/z,Ae=N-G*K,at=B-oe*K,ee=P-G*W,ve=O-oe*W,ke=$-G*ie,Ce=q-oe*ie,fe=ke*ve-Ce*ee,nt=Ae*Ce-at*ke,yn=ee*at-ve*Ae;if(r){if(fe<0||nt<0||yn<0)return null}else if((fe<0||nt<0||yn<0)&&(fe>0||nt>0||yn>0))return null;let je=fe+nt+yn;if(je===0)return null;let Gt=ge*(fe*K+nt*W+yn*ie);return(je>0?Gt<0:Gt>0)?null:this.at(Gt/je,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pa=class extends Ia{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yr,this.combine=wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rg=new St,Ea=new Ql,Eh=new Xo,Cg=new H,Rh=new H,Ch=new H,Ih=new H,Ig=new H,Pg=new H,Lg=new H,Ph=new At,Lh=new At,Dh=new At,cp=new on,Nh=new on,Dg=new H,Uh=new H,Fe=class extends Zr{constructor(e=new Mi,t=new Pa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){Nh.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(cp.fromBufferAttribute(a[c],t),o?Nh.addScaledVector(cp,f):Nh.addScaledVector(cp.sub(i),f))}i.add(Nh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eh.copy(i.boundingSphere),Eh.applyMatrix4(s),Ea.copy(e.ray).recast(e.near),!(Eh.containsPoint(Ea.origin)===!1&&(Ea.intersectSphere(Eh,Cg)===null||Ea.origin.distanceToSquared(Cg)>(e.far-e.near)**2))&&(Rg.copy(s).invert(),Ea.copy(e.ray).applyMatrix4(Rg),!(i.boundingBox!==null&&Ea.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ea)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),A=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let R=_,L=A;R<L;R+=3){let E=o.getX(R),v=o.getX(R+1),C=o.getX(R+2);r=kh(this,g,e,i,c,u,f,E,v,C),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),A=o.getX(m+1),R=o.getX(m+2);r=kh(this,a,e,i,c,u,f,_,A,R),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),A=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let R=_,L=A;R<L;R+=3){let E=R,v=R+1,C=R+2;r=kh(this,g,e,i,c,u,f,E,v,C),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,A=m+1,R=m+2;r=kh(this,a,e,i,c,u,f,_,A,R),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function ub(n,e,t,i,r,s,a,o){let l;if(e.side===pi?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===$s,o),l===null)return null;Uh.copy(o),Uh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Uh);return c<t.near||c>t.far?null:{distance:c,point:Uh.clone(),object:n}}function kh(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,Rh),n.getVertexAttribute("position",l,Ch),n.getVertexAttribute("position",c,Ih);let u=ub(n,e,t,i,Rh,Ch,Ih,Dg);if(u){let f=new H;Jl.getBarycoord(Dg,Rh,Ch,Ih,f),r&&(n.getVertexAttribute("uv",o,Ph),n.getVertexAttribute("uv",l,Lh),n.getVertexAttribute("uv",c,Dh),u.uv=new At().addScaledVector(Ph,f.x).addScaledVector(Lh,f.y).addScaledVector(Dh,f.z)),s&&(n.getVertexAttribute("uv1",o,Ph),n.getVertexAttribute("uv1",l,Lh),n.getVertexAttribute("uv1",c,Dh),u.uv1=new At().addScaledVector(Ph,f.x).addScaledVector(Lh,f.y).addScaledVector(Dh,f.z)),a&&(n.getVertexAttribute("normal",o,Ig),n.getVertexAttribute("normal",l,Pg),n.getVertexAttribute("normal",c,Lg),u.normal=new H().addScaledVector(Ig,f.x).addScaledVector(Pg,f.y).addScaledVector(Lg,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new H,materialIndex:0};Jl.getNormal(Rh,Ch,Ih,h.normal),u.face=h,u.barycoord=f}return u}var Yo=class extends Kn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=gn,u=gn,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ra=new Xo,fb=new At(.5,.5),Fh=new H,La=class{constructor(e=new wr,t=new wr,i=new wr,r=new wr,s=new wr,a=new wr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=er,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],_=s[12],A=s[13],R=s[14],L=s[15];if(r[0].setComponents(c-a,d-u,g-p,L-_).normalize(),r[1].setComponents(c+a,d+u,g+p,L+_).normalize(),r[2].setComponents(c+o,d+f,g+x,L+A).normalize(),r[3].setComponents(c-o,d-f,g-x,L-A).normalize(),i)r[4].setComponents(l,h,m,R).normalize(),r[5].setComponents(c-l,d-h,g-m,L-R).normalize();else if(r[4].setComponents(c-l,d-h,g-m,L-R).normalize(),t===er)r[5].setComponents(c+l,d+h,g+m,L+R).normalize();else if(t===ql)r[5].setComponents(l,h,m,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ra.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ra.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ra)}intersectsSprite(e){Ra.center.set(0,0,0);let t=fb.distanceTo(e.center);return Ra.radius=.7071067811865476+t,Ra.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ra)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Fh.x=r.normal.x>0?e.max.x:e.min.x,Fh.y=r.normal.y>0?e.max.y:e.min.y,Fh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ng=new St,iu=class n{constructor(){this.coordinateSystem=er,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Ng.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new La),i[r].setFromProjectionMatrix(Ng,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new La),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var jl=class extends Kn{constructor(e=[],t=bs,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qs=class extends Kn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _s=class extends Kn{constructor(e,t,i=Sr,r,s,a,o=gn,l=gn,c,u=qr,f=1){if(u!==qr&&u!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ec=class extends _s{constructor(e,t=Sr,i=bs,r,s,a=gn,o=gn,l,c=qr){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tc=class extends Kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xs=class n extends Mi{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new tr(c,3)),this.setAttribute("normal",new tr(u,3)),this.setAttribute("uv",new tr(f,2));function p(x,m,g,_,A,R,L,E,v,C,z){let N=R/v,B=L/C,K=R/2,P=L/2,O=E/2,W=v+1,$=C+1,q=0,ie=0,G=new H;for(let oe=0;oe<$;oe++){let ge=oe*B-P;for(let Ae=0;Ae<W;Ae++){let at=Ae*N-K;G[x]=at*_,G[m]=ge*A,G[g]=O,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=E>0?1:-1,u.push(G.x,G.y,G.z),f.push(Ae/v),f.push(1-oe/C),q+=1}}for(let oe=0;oe<C;oe++)for(let ge=0;ge<v;ge++){let Ae=h+ge+W*oe,at=h+ge+W*(oe+1),ee=h+(ge+1)+W*(oe+1),ve=h+(ge+1)+W*oe;l.push(Ae,at,ve),l.push(at,ee,ve),ie+=6}o.addGroup(d,ie,z),d+=ie,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var nc=class n extends Mi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*h-a;for(let A=0;A<c;A++){let R=A*f-s;p.push(R,-_,0),x.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let A=_+c*g,R=_+c*(g+1),L=_+1+c*(g+1),E=_+1+c*g;d.push(A,R,E),d.push(R,L,E)}this.setIndex(d),this.setAttribute("position",new tr(p,3)),this.setAttribute("normal",new tr(x,3)),this.setAttribute("uv",new tr(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function ka(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Ug(r))r.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Ug(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ci(n){let e={};for(let t=0;t<n.length;t++){let i=ka(n[t]);for(let r in i)e[r]=i[r]}return e}function Ug(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function db(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var A1={clone:ka,merge:ci},pb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jr=class extends Ia{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pb,this.fragmentShader=mb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ka(e.uniforms),this.uniformsGroups=db(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ht().setHex(r.value);break;case"v2":this.uniforms[i].value=new At().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new on().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ct().fromArray(r.value);break;case"m4":this.uniforms[i].value=new St().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$r=class extends Jr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ru=class extends Ia{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},su=class extends Ia{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Oh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ys=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},au=class extends Ys{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:up,endingEnd:up}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case fp:s=e,o=2*t-i;break;case dp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fp:a=e,l=2*i-t;break;case dp:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,_=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,A=(-1-d)*m+(1.5+d)*x+.5*p,R=d*m-d*x;for(let L=0;L!==o;++L)s[L]=g*a[u+L]+_*a[c+L]+A*a[l+L]+R*a[f+L];return s}},ou=class extends Ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),f=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*f+a[l+h]*u;return s}},lu=class extends Ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cu=class extends Ys{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-t)/(r-t),x=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*x+a[l+m]*p;return s}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*h+p*2,_=f[g],A=f[g+1],R=e*h+p*2,L=u[R],E=u[R+1],v=vb(i,t,_,L,r);s[p]=E1(v,x,A,E,m)}return s}};function E1(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function gb(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function vb(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=E1(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=gb(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Oi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fo(t,this.TimeBufferType),this.values=Fo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fo(e.times,Array),values:Fo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Oh(e.settings)&&(i.settings={inTangents:Fo(e.settings.inTangents,Array),outTangents:Fo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gl:t=this.InterpolantFactoryMethodDiscrete;break;case Qh:t=this.InterpolantFactoryMethodLinear;break;case Hh:t=this.InterpolantFactoryMethodSmooth;break;case hp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return lt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gl;case this.InterpolantFactoryMethodLinear:return Qh;case this.InterpolantFactoryMethodSmooth:return Hh;case this.InterpolantFactoryMethodBezier:return hp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Oh(this.settings)&&(kg(this.settings.inTangents,e),kg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Oh(this.settings)&&(Fg(this.settings.inTangents,e),Fg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){it("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&W_(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Hh,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let x=t[f+p];if(x!==t[h+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Oh(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function kg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Fg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Qh;var Zs=class extends Oi{constructor(e,t,i){super(e,t,i)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Gl;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var hu=class extends Oi{constructor(e,t,i,r){super(e,t,i,r)}};hu.prototype.ValueTypeName="color";var uu=class extends Oi{constructor(e,t,i,r){super(e,t,i,r)}};uu.prototype.ValueTypeName="number";var fu=class extends Ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Bt.slerpFlat(s,0,a,c-o,a,c,l);return s}},ic=class extends Oi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new fu(this.times,this.values,this.getValueSize(),e)}};ic.prototype.ValueTypeName="quaternion";ic.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Oi{constructor(e,t,i){super(e,t,i)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Gl;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var du=class extends Oi{constructor(e,t,i,r){super(e,t,i,r)}};du.prototype.ValueTypeName="vector";var pu=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},R1=new pu,mu=class{constructor(e){this.manager=e!==void 0?e:R1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mu.DEFAULT_MATERIAL_NAME="__DEFAULT";var zh=new H,Bh=new Bt,Hr=new H,rc=class extends Zr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zh,Bh,Hr),Hr.x===1&&Hr.y===1&&Hr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zh,Bh,Hr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(zh,Bh,Hr),Hr.x===1&&Hr.y===1&&Hr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zh,Bh,Hr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Hs=new H,Og=new At,zg=new At,di=class extends rc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=jh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jh*2*Math.atan(Math.tan(Vd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z)}getViewSize(e,t){return this.getViewBounds(e,Og,zg),t.subVectors(zg,Og)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vd*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var gu=class extends rc{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Oo=-90,zo=1,Zo=class extends Zr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new di(Oo,zo,e,t);r.layers=this.layers,this.add(r);let s=new di(Oo,zo,e,t);s.layers=this.layers,this.add(s);let a=new di(Oo,zo,e,t);a.layers=this.layers,this.add(a);let o=new di(Oo,zo,e,t);o.layers=this.layers,this.add(o);let l=new di(Oo,zo,e,t);l.layers=this.layers,this.add(l);let c=new di(Oo,zo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===er)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ql)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},vu=class extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xp="\\[\\]\\.:\\/",xb=new RegExp("["+Xp+"]","g"),Yp="[^"+Xp+"]",yb="[^"+Xp.replace("\\.","")+"]",_b=/((?:WC+[\/:])*)/.source.replace("WC",Yp),bb=/(WCOD+)?/.source.replace("WCOD",yb),wb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yp),Sb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yp),Mb=new RegExp("^"+_b+bb+wb+Sb+"$"),Tb=["material","materials","bones","map"],Vh=["__proto__","constructor","prototype"],pp=class{constructor(e,t,i){let r=i||an.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},an=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xb,"")}static parseTrackName(e){let t=Mb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Tb.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vh.includes(i)||Vh.includes(t.objectIndex)||Vh.includes(r)||Vh.includes(s)){it("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){it("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=pp;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uE=new Float32Array(1);var Bg=new St,sc=class{constructor(e,t,i=0,r=1/0){this.ray=new Ql(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bg),this}intersectObject(e,t=!0,i=[]){return mp(e,this,i,t),i.sort(Vg),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)mp(e[r],this,i,t);return i.sort(Vg),i}};function Vg(n,e){return n.distance-e.distance}function mp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)mp(s[a],e,t,!0)}}var jp=class jp{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};jp.prototype.isMatrix2=!0;var gp=jp;function Zp(n,e,t,i){let r=Ab(i);switch(t){case kp:return n*e;case Op:return n*e/r.components*r.byteLength;case Su:return n*e/r.components*r.byteLength;case Qs:return n*e*2/r.components*r.byteLength;case Mu:return n*e*2/r.components*r.byteLength;case Fp:return n*e*3/r.components*r.byteLength;case Bi:return n*e*4/r.components*r.byteLength;case Tu:return n*e*4/r.components*r.byteLength;case cc:case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uc:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eu:case Cu:return Math.max(n,16)*Math.max(e,8)/4;case Au:case Ru:return Math.max(n,8)*Math.max(e,8)/2;case Iu:case Pu:case Du:case Nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lu:case dc:case Uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ou:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case qu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Xu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Zu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ju:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $u:case Ku:case Qu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ju:case ef:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pc:case tf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ab(n){switch(n){case zi:case Lp:return{byteLength:1,components:1};case Ko:case Dp:case Mr:return{byteLength:2,components:1};case bu:case wu:return{byteLength:2,components:4};case Sr:case _u:case nr:return{byteLength:4,components:1};case Np:case Up:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $1(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Rb(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let p=1;p<h.length;p++){let x=h[d],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let m=h[p];n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var Cb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ib=`#ifdef USE_ALPHAHASH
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
#endif`,Pb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Db=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ub=`#ifdef USE_AOMAP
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
#endif`,kb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fb=`#ifdef USE_BATCHING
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
#endif`,Ob=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hb=`#ifdef USE_IRIDESCENCE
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
#endif`,Gb=`#ifdef USE_BUMPMAP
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
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qb=`#define PI 3.141592653589793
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
} // validated`,jb=`vec3 transformedNormal = objectNormal;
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
#endif`,ew=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rw="gl_FragColor = linearToOutputTexel( gl_FragColor );",sw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aw=`#ifdef USE_ENVMAP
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
#endif`,ow=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lw=`#ifdef USE_ENVMAP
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
#endif`,cw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hw=`#ifdef USE_ENVMAP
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
#endif`,uw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mw=`#ifdef USE_GRADIENTMAP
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
}`,gw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_w=`#ifdef USE_ANISOTROPY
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
#endif`,bw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ww=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tw=`PhysicalMaterial material;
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
#endif`,Aw=`uniform sampler2D dfgLUT;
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
}`,Ew=`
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
#endif`,Rw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ow=`#if defined( USE_POINTS_UV )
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
#endif`,zw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hw=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ww=`#ifdef USE_MORPHTARGETS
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
#endif`,qw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$w=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kw=`#ifdef USE_NORMALMAP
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
#endif`,Qw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d2=`float getShadowMask() {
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
}`,p2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m2=`#ifdef USE_SKINNING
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
#endif`,g2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v2=`#ifdef USE_SKINNING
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
#endif`,x2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w2=`#ifdef USE_TRANSMISSION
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
#endif`,S2=`#ifdef USE_TRANSMISSION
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
#endif`,M2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C2=`uniform sampler2D t2D;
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
}`,I2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P2=`uniform float backgroundBlurriness;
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
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N2=`#include <common>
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
}`,U2=`#if DEPTH_PACKING == 3200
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
}`,k2=`#define DISTANCE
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
}`,F2=`#define DISTANCE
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
}`,O2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B2=`uniform float scale;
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
}`,V2=`uniform vec3 diffuse;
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
}`,H2=`#include <common>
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
}`,G2=`uniform vec3 diffuse;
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
}`,W2=`#define LAMBERT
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
}`,q2=`#define LAMBERT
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
}`,X2=`#define MATCAP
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
}`,Y2=`#define MATCAP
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
}`,Z2=`#define NORMAL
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
}`,J2=`#define NORMAL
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
}`,$2=`#define PHONG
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
}`,K2=`#define PHONG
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
}`,Q2=`#define STANDARD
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
}`,j2=`#define STANDARD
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
}`,eS=`#define TOON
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
}`,tS=`#define TOON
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
}`,nS=`uniform float size;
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
}`,iS=`uniform vec3 diffuse;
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
}`,rS=`#include <common>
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
}`,sS=`uniform vec3 color;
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
}`,aS=`uniform float rotation;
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
}`,oS=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:Cb,alphahash_pars_fragment:Ib,alphamap_fragment:Pb,alphamap_pars_fragment:Lb,alphatest_fragment:Db,alphatest_pars_fragment:Nb,aomap_fragment:Ub,aomap_pars_fragment:kb,batching_pars_vertex:Fb,batching_vertex:Ob,begin_vertex:zb,beginnormal_vertex:Bb,bsdfs:Vb,iridescence_fragment:Hb,bumpmap_pars_fragment:Gb,clipping_planes_fragment:Wb,clipping_planes_pars_fragment:qb,clipping_planes_pars_vertex:Xb,clipping_planes_vertex:Yb,color_fragment:Zb,color_pars_fragment:Jb,color_pars_vertex:$b,color_vertex:Kb,common:Qb,defaultnormal_vertex:jb,displacementmap_pars_vertex:ew,displacementmap_vertex:tw,emissivemap_fragment:nw,emissivemap_pars_fragment:iw,colorspace_fragment:rw,colorspace_pars_fragment:sw,envmap_fragment:aw,envmap_common_pars_fragment:ow,envmap_pars_fragment:lw,envmap_pars_vertex:cw,envmap_physical_pars_fragment:_w,envmap_vertex:hw,fog_vertex:uw,fog_pars_vertex:fw,fog_fragment:dw,fog_pars_fragment:pw,gradientmap_pars_fragment:mw,lightmap_pars_fragment:gw,lights_lambert_fragment:vw,lights_lambert_pars_fragment:xw,lights_pars_begin:yw,lights_toon_fragment:bw,lights_toon_pars_fragment:ww,lights_phong_fragment:Sw,lights_phong_pars_fragment:Mw,lights_physical_fragment:Tw,lights_physical_pars_fragment:Aw,lights_fragment_begin:Ew,lights_fragment_maps:Rw,lights_fragment_end:Cw,lightprobes_pars_fragment:Iw,logdepthbuf_fragment:Pw,logdepthbuf_pars_fragment:Lw,logdepthbuf_pars_vertex:Dw,logdepthbuf_vertex:Nw,map_fragment:Uw,map_pars_fragment:kw,map_particle_fragment:Fw,map_particle_pars_fragment:Ow,metalnessmap_fragment:zw,metalnessmap_pars_fragment:Bw,morphinstance_vertex:Vw,morphcolor_vertex:Hw,morphnormal_vertex:Gw,morphtarget_pars_vertex:Ww,morphtarget_vertex:qw,normal_fragment_begin:Xw,normal_fragment_maps:Yw,normal_pars_fragment:Zw,normal_pars_vertex:Jw,normal_vertex:$w,normalmap_pars_fragment:Kw,clearcoat_normal_fragment_begin:Qw,clearcoat_normal_fragment_maps:jw,clearcoat_pars_fragment:e2,iridescence_pars_fragment:t2,opaque_fragment:n2,packing:i2,premultiplied_alpha_fragment:r2,project_vertex:s2,dithering_fragment:a2,dithering_pars_fragment:o2,roughnessmap_fragment:l2,roughnessmap_pars_fragment:c2,shadowmap_pars_fragment:h2,shadowmap_pars_vertex:u2,shadowmap_vertex:f2,shadowmask_pars_fragment:d2,skinbase_vertex:p2,skinning_pars_vertex:m2,skinning_vertex:g2,skinnormal_vertex:v2,specularmap_fragment:x2,specularmap_pars_fragment:y2,tonemapping_fragment:_2,tonemapping_pars_fragment:b2,transmission_fragment:w2,transmission_pars_fragment:S2,uv_pars_fragment:M2,uv_pars_vertex:T2,uv_vertex:A2,worldpos_vertex:E2,background_vert:R2,background_frag:C2,backgroundCube_vert:I2,backgroundCube_frag:P2,cube_vert:L2,cube_frag:D2,depth_vert:N2,depth_frag:U2,distance_vert:k2,distance_frag:F2,equirect_vert:O2,equirect_frag:z2,linedashed_vert:B2,linedashed_frag:V2,meshbasic_vert:H2,meshbasic_frag:G2,meshlambert_vert:W2,meshlambert_frag:q2,meshmatcap_vert:X2,meshmatcap_frag:Y2,meshnormal_vert:Z2,meshnormal_frag:J2,meshphong_vert:$2,meshphong_frag:K2,meshphysical_vert:Q2,meshphysical_frag:j2,meshtoon_vert:eS,meshtoon_frag:tS,points_vert:nS,points_frag:iS,shadow_vert:rS,shadow_frag:sS,sprite_vert:aS,sprite_frag:oS},xc=class extends Fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new jl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xs(5,5,5),s=new Jr({name:"CubemapFromEquirect",uniforms:ka(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pi,blending:Da});s.uniforms.tEquirect.value=t;let a=new Fe(r,s),o=t.minFilter;return t.minFilter===jr&&(t.minFilter=$n),new Zo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},af=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Zo(1,10,null),this._boxMesh=new Fe(new Xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===bs||e.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=I1(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=C1(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=C1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function of(n,e,t){return new xc(n,{minFilter:jr,generateMipmaps:e,type:Mr,colorSpace:Ca,depthBuffer:t})}function jo(n,e,t){return new Jr({name:n,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:pi,blending:Da,depthTest:!1,depthWrite:!1})}function C1(n){return jo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function I1(n){return jo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lS=256,P1=256,cS=512,nm=class{constructor(e){this._cubeMapGenerator=new af(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(nf(6/s),16),lS),o=Math.min(2*a,P1),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=of(a,!1,!1),i.texture.minFilter=$n);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hS());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===bs||e.mapping===Ks?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(nf(r),P1),cS);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=of(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hS(){return jo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},ns={basic:{uniforms:ci([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:ci([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:ci([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:ci([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:ci([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:ci([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:ci([De.points,De.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:ci([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:ci([De.common,De.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:ci([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:ci([De.sprite,De.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:ci([De.common,De.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:ci([De.lights,De.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};ns.physical={uniforms:ci([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var rf={r:0,b:0,g:0},uS=new St,K1=new ct;K1.set(-1,0,0,0,1,0,0,0,1);function fS(n,e,t,i,r,s){let a=new Ht(0),o=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function x(L){let E=L.isScene===!0?L.background:null;if(E&&E.isTexture){let v=E.mapping;(v===bs||v===Ks||v===oc||v===lc)&&L.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(L):E=e.get(E)}return E}function m(L){let E=L.background,v=d.get(L);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(L,v));let C=L.backgroundBlurriness;if(v.texture!==E||v.version!==E.pmremVersion||v.blurriness!==C){let z=E.image;if(!(z&&(E.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;p===null&&(p=new nm(n)),v.renderTarget=p.fromTexture(E,C,v.renderTarget),v.texture!==E&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),E.addEventListener("dispose",v.onTextureDispose),v.texture=E),v.version=E.pmremVersion,v.blurriness=C}return v.renderTarget.texture}function g(L){let E=!1,v=x(L);v===null?A(a,o):v&&v.isColor&&(A(v,1),E=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(L,E){let v=x(E);v&&v.isCubeTexture?(c===void 0&&(c=new Fe(new Xs(1,1,1),new Jr({name:"BackgroundCubeMaterial",uniforms:ka(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,z,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(uS.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(K1),c.material.toneMapped=It.getTransfer(v.colorSpace)!==Jt,(u!==v||f!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,h=n.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Fe(new nc(2,2),new Jr({name:"BackgroundMaterial",uniforms:ka(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=It.getTransfer(v.colorSpace)!==Jt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,h=n.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function A(L,E){L.getRGB(rf,qp(n)),t.buffers.color.setClear(rf.r,rf.g,rf.b,E,s)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(L,E=1){a.set(L),o=E,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(L){o=L,A(a,o)},render:g,addToRenderList:_,dispose:R}}function dS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,a=!1;function o(B,K,P,O,W){let $=!1,q=f(B,O,P,K);s!==q&&(s=q,c(s.object)),$=d(B,O,P,W),$&&p(B,O,P,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,R(B,K,P,O),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function u(B){return n.deleteVertexArray(B)}function f(B,K,P,O){let W=O.wireframe===!0,$=i[K.id];$===void 0&&($={},i[K.id]=$);let q=B.isInstancedMesh===!0?B.id:0,ie=$[q];ie===void 0&&(ie={},$[q]=ie);let G=ie[P.id];G===void 0&&(G={},ie[P.id]=G);let oe=G[W];return oe===void 0&&(oe=h(l()),G[W]=oe),oe}function h(B){let K=[],P=[],O=[];for(let W=0;W<t;W++)K[W]=0,P[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:P,attributeDivisors:O,object:B,attributes:{},index:null}}function d(B,K,P,O){let W=s.attributes,$=K.attributes,q=0,ie=P.getAttributes();for(let G in ie)if(ie[G].location>=0){let ge=W[G],Ae=$[G];if(Ae===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(Ae=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(Ae=B.instanceColor)),ge===void 0||ge.attribute!==Ae||Ae&&ge.data!==Ae.data)return!0;q++}return s.attributesNum!==q||s.index!==O}function p(B,K,P,O){let W={},$=K.attributes,q=0,ie=P.getAttributes();for(let G in ie)if(ie[G].location>=0){let ge=$[G];ge===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(ge=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(ge=B.instanceColor));let Ae={};Ae.attribute=ge,ge&&ge.data&&(Ae.data=ge.data),W[G]=Ae,q++}s.attributes=W,s.attributesNum=q,s.index=O}function x(){let B=s.newAttributes;for(let K=0,P=B.length;K<P;K++)B[K]=0}function m(B){g(B,0)}function g(B,K){let P=s.newAttributes,O=s.enabledAttributes,W=s.attributeDivisors;P[B]=1,O[B]===0&&(n.enableVertexAttribArray(B),O[B]=1),W[B]!==K&&(n.vertexAttribDivisor(B,K),W[B]=K)}function _(){let B=s.newAttributes,K=s.enabledAttributes;for(let P=0,O=K.length;P<O;P++)K[P]!==B[P]&&(n.disableVertexAttribArray(P),K[P]=0)}function A(B,K,P,O,W,$,q){q===!0?n.vertexAttribIPointer(B,K,P,W,$):n.vertexAttribPointer(B,K,P,O,W,$)}function R(B,K,P,O){x();let W=O.attributes,$=P.getAttributes(),q=K.defaultAttributeValues;for(let ie in $){let G=$[ie];if(G.location>=0){let oe=W[ie];if(oe===void 0&&(ie==="instanceMatrix"&&B.instanceMatrix&&(oe=B.instanceMatrix),ie==="instanceColor"&&B.instanceColor&&(oe=B.instanceColor)),oe!==void 0){let ge=oe.normalized,Ae=oe.itemSize,at=e.get(oe);if(at===void 0)continue;let ee=at.buffer,ve=at.type,ke=at.bytesPerElement,Ce=ve===n.INT||ve===n.UNSIGNED_INT||oe.gpuType===_u;if(oe.isInterleavedBufferAttribute){let fe=oe.data,nt=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,yn=oe.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let je=0;je<G.locationSize;je++)g(G.location+je,fe.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let je=0;je<G.locationSize;je++)m(G.location+je);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let je=0;je<G.locationSize;je++)A(G.location+je,Ae/G.locationSize,ve,ge,nt*ke,(yn+Ae/G.locationSize*je)*ke,Ce)}else{if(oe.isInstancedBufferAttribute){for(let fe=0;fe<G.locationSize;fe++)g(G.location+fe,oe.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let fe=0;fe<G.locationSize;fe++)m(G.location+fe);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let fe=0;fe<G.locationSize;fe++)A(G.location+fe,Ae/G.locationSize,ve,ge,Ae*ke,Ae/G.locationSize*fe*ke,Ce)}}else if(q!==void 0){let ge=q[ie];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(G.location,ge);break;case 3:n.vertexAttrib3fv(G.location,ge);break;case 4:n.vertexAttrib4fv(G.location,ge);break;default:n.vertexAttrib1fv(G.location,ge)}}}}_()}function L(){z();for(let B in i){let K=i[B];for(let P in K){let O=K[P];for(let W in O){let $=O[W];for(let q in $)u($[q].object),delete $[q];delete O[W]}}delete i[B]}}function E(B){if(i[B.id]===void 0)return;let K=i[B.id];for(let P in K){let O=K[P];for(let W in O){let $=O[W];for(let q in $)u($[q].object),delete $[q];delete O[W]}}delete i[B.id]}function v(B){for(let K in i){let P=i[K];for(let O in P){let W=P[O];if(W[B.id]===void 0)continue;let $=W[B.id];for(let q in $)u($[q].object),delete $[q];delete W[B.id]}}}function C(B){for(let K in i){let P=i[K],O=B.isInstancedMesh===!0?B.id:0,W=P[O];if(W!==void 0){for(let $ in W){let q=W[$];for(let ie in q)u(q[ie].object),delete q[ie];delete W[$]}delete P[O],Object.keys(P).length===0&&delete i[K]}}}function z(){N(),a=!0,s!==r&&(s=r,c(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:z,resetDefaultState:N,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfObject:C,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function pS(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function mS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Bi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let C=v===Mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==zi&&v!==nr&&!C&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(lt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:R,maxSamples:L,samples:E}}function gS(n){let e=this,t=null,i=0,r=!1,s=!1,a=new wr,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let _=s?0:i,A=_*4,R=g.clippingState||null;l.value=R,R=u(p,h,A,d);for(let L=0;L!==A;++L)R[L]=t[L];g.clippingState=R,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,R=d;A!==x;++A,R+=4)a.copy(f[A]).applyMatrix4(_,o),a.normal.toArray(m,R),m[R+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var L1=256,vS=3,xS=20,Q1=256,j1=16,yS=3,_S=new H,bS=new Ht,lf=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new af(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=_S}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(bS));let m=new Zo(i,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(L1,nf(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===Ks?this._setSize(e.image.length===0?L1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=of(e,!1,!1),i=Math.log2(e)-vS;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=of(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wS(),this._integrationMaterial=SS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/j1);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-yS)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Q1*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=MS());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function wS(){return jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Q1}u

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
	`)}function SS(){return jo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:j1}},`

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
	`)}function MS(){return jo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xS}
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
	`)}function TS(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===oc||d===lc)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new xc(p.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===oc||d===lc,x=d===bs||d===Ks;if(p||x){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new lf(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new lf(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===oc?h.mapping=bs:d===lc&&(h.mapping=Ks),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function AS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Wr("WebGLRenderer: "+i+" extension not supported."),r}}}function ES(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,A=m.count>=65535?Kl:$l,R=new A(Math.ceil(_/3)*6,1),L=R.array;if(x!==null){let v=x.array;g=x.version;for(let C=0,z=0;C<_;C+=3){let N=v[C+0],B=v[C+1],K=v[C+2];L[z++]=N,L[z++]=B,L[z++]=B,L[z++]=K,L[z++]=K,L[z++]=N}}else{g=m.version;for(let v=0,C=0;v<_;v+=3){let z=v+0,N=v+1,B=v+2;L[C++]=z,L[C++]=N,L[C++]=N,L[C++]=B,L[C++]=B,L[C++]=z}}R.version=g;let E=s.get(p);E&&e.remove(E),s.set(p,R)}function h(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function RS(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*a),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,f*a,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];t.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function CS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function IS(n,e,t){let i=new WeakMap,r=new on;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let z=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",z)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;d===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let R=o.attributes.position.count*A,L=1;R>e.maxTextureSize&&(L=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let E=new Float32Array(R*L*4*f),v=new Yl(E,R,L,f);v.type=nr,v.needsUpdate=!0;let C=A*4;for(let N=0;N<f;N++){let B=m[N],K=g[N],P=_[N],O=R*L*4*N;for(let W=0;W<B.count;W++){let $=W*C;d===!0&&(r.fromBufferAttribute(B,W),E[O+$+0]=r.x,E[O+$+1]=r.y,E[O+$+2]=r.z,E[O+$+3]=0),p===!0&&(r.fromBufferAttribute(K,W),E[O+$+4]=r.x,E[O+$+5]=r.y,E[O+$+6]=r.z,E[O+$+7]=0),x===!0&&(r.fromBufferAttribute(P,W),E[O+$+8]=r.x,E[O+$+9]=r.y,E[O+$+10]=r.z,E[O+$+11]=P.itemSize===4?r.w:1)}}h={count:f,texture:v,size:new At(R,L)},i.set(o,h),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function PS(n,e,t,i,r){let s=new WeakMap;function a(c){let u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var LS={[Sp]:"LINEAR_TONE_MAPPING",[Mp]:"REINHARD_TONE_MAPPING",[Tp]:"CINEON_TONE_MAPPING",[Ap]:"ACES_FILMIC_TONE_MAPPING",[Rp]:"AGX_TONE_MAPPING",[Cp]:"NEUTRAL_TONE_MAPPING",[Ep]:"CUSTOM_TONE_MAPPING"};function DS(n,e,t,i,r,s){let a=new Fi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Mi;u.setAttribute("position",new tr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new tr([0,2,0,0,2,0],2));let f=new $r({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Fe(u,f),d=new gu(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,A=[],R=!1,L=performance.now();this.setSize=function(E,v){a.setSize(E,v),o!==null&&o.setSize(E,v),l!==null&&l.setSize(E,v);for(let C=0;C<A.length;C++){let z=A[C];z.setSize&&z.setSize(E,v)}},this.setEffects=function(E){A=E,R=A.length>0&&A[0].isRenderPass===!0;let v=a.width,C=a.height;A.length>0&&o===null&&(o=new Fi(v,C,{type:Mr,depthBuffer:!1,stencilBuffer:!1}),l=new Fi(v,C,{type:Mr,depthBuffer:!1,stencilBuffer:!1}));let z=r===!0&&A.some(N=>N.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&c===null&&(c=new _s(v,C),s===!0&&(c.format=es,c.type=Ua)),a.dispose(),a.depthTexture=z?c:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let N=0;N<A.length;N++){let B=A[N];B.setSize&&B.setSize(v,C),z&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(E,v){if(m||E.toneMapping===Qr&&A.length===0)return!1;if(_=v,v!==null){let C=v.width,z=v.height;(a.width!==C||a.height!==z)&&this.setSize(C,z)}return R===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Qr,!0},this.hasRenderPass=function(){return R},this.end=function(E){E.toneMapping=g,m=!0;let v=performance.now(),C=(v-L)/1e3;L=v;let z=a,N=o;for(let B=0;B<A.length;B++){let K=A[B];K.enabled!==!1&&(K.render(E,N,z,C),K.needsSwap!==!1&&(z=N,N=N===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,f.defines={},It.getTransfer(p)===Jt&&(f.defines.SRGB_TRANSFER="");let B=LS[x];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=z.texture,E.setRenderTarget(_),E.render(h,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var ev=new Kn,tv=new _s(1,1),nv=new ec(1),iv=new Yl,rv=new nu,sv=new jl,D1=[],N1=[],U1=new Float32Array(16),k1=new Float32Array(9),F1=new Float32Array(4);function el(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=D1[r];if(s===void 0&&(s=new Float32Array(r),D1[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function On(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hf(n,e){let t=N1[e];t===void 0&&(t=new Int32Array(e),N1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function NS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function US(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2fv(this.addr,e),On(t,e)}}function kS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;n.uniform3fv(this.addr,e),On(t,e)}}function FS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4fv(this.addr,e),On(t,e)}}function OS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,i))return;F1.set(i),n.uniformMatrix2fv(this.addr,!1,F1),On(t,i)}}function zS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,i))return;k1.set(i),n.uniformMatrix3fv(this.addr,!1,k1),On(t,i)}}function BS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,i))return;U1.set(i),n.uniformMatrix4fv(this.addr,!1,U1),On(t,i)}}function VS(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function HS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2iv(this.addr,e),On(t,e)}}function GS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3iv(this.addr,e),On(t,e)}}function WS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4iv(this.addr,e),On(t,e)}}function qS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function XS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2uiv(this.addr,e),On(t,e)}}function YS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3uiv(this.addr,e),On(t,e)}}function ZS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4uiv(this.addr,e),On(t,e)}}function uf(n){return n.version===0&&(n.compareFunction=Hp,n.needsUpdate=!0),n}function JS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=uf(tv):s=ev,t.setTexture2D(e||s,r)}function $S(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||rv,r)}function KS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=uf(nv):s=sv,t.setTextureCube(e||s,r)}function QS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||iv,r)}function jS(n){switch(n){case 5126:return NS;case 35664:return US;case 35665:return kS;case 35666:return FS;case 35674:return OS;case 35675:return zS;case 35676:return BS;case 5124:case 35670:return VS;case 35667:case 35671:return HS;case 35668:case 35672:return GS;case 35669:case 35673:return WS;case 5125:return qS;case 36294:return XS;case 36295:return YS;case 36296:return ZS;case 35678:case 36198:case 36298:case 36306:case 35682:return JS;case 35679:case 36299:case 36307:return $S;case 35680:case 36300:case 36308:case 36293:return KS;case 36289:case 36303:case 36311:case 36292:return QS}}function eM(n,e){n.uniform1fv(this.addr,e)}function tM(n,e){let t=el(e,this.size,2);n.uniform2fv(this.addr,t)}function nM(n,e){let t=el(e,this.size,3);n.uniform3fv(this.addr,t)}function iM(n,e){let t=el(e,this.size,4);n.uniform4fv(this.addr,t)}function rM(n,e){let t=el(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sM(n,e){let t=el(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function aM(n,e){let t=el(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function oM(n,e){n.uniform1iv(this.addr,e)}function lM(n,e){n.uniform2iv(this.addr,e)}function cM(n,e){n.uniform3iv(this.addr,e)}function hM(n,e){n.uniform4iv(this.addr,e)}function uM(n,e){n.uniform1uiv(this.addr,e)}function fM(n,e){n.uniform2uiv(this.addr,e)}function dM(n,e){n.uniform3uiv(this.addr,e)}function pM(n,e){n.uniform4uiv(this.addr,e)}function mM(n,e,t){let i=this.cache,r=e.length,s=hf(t,r);Fn(i,s)||(n.uniform1iv(this.addr,s),On(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=uf(tv):a=ev;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function gM(n,e,t){let i=this.cache,r=e.length,s=hf(t,r);Fn(i,s)||(n.uniform1iv(this.addr,s),On(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||rv,s[a])}function vM(n,e,t){let i=this.cache,r=e.length,s=hf(t,r);Fn(i,s)||(n.uniform1iv(this.addr,s),On(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=uf(nv):a=sv;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function xM(n,e,t){let i=this.cache,r=e.length,s=hf(t,r);Fn(i,s)||(n.uniform1iv(this.addr,s),On(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||iv,s[a])}function yM(n){switch(n){case 5126:return eM;case 35664:return tM;case 35665:return nM;case 35666:return iM;case 35674:return rM;case 35675:return sM;case 35676:return aM;case 5124:case 35670:return oM;case 35667:case 35671:return lM;case 35668:case 35672:return cM;case 35669:case 35673:return hM;case 5125:return uM;case 36294:return fM;case 36295:return dM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return vM;case 36289:case 36303:case 36311:case 36292:return xM}}var im=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jS(t.type)}},rm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yM(t.type)}},sm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},em=/(\w+)(\])?(\[|\.)?/g;function O1(n,e){n.seq.push(e),n.map[e.id]=e}function _M(n,e,t){let i=n.name,r=i.length;for(em.lastIndex=0;;){let s=em.exec(i),a=em.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){O1(t,c===void 0?new im(o,n,e):new rm(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new sm(o),O1(t,f)),t=f}}}var Qo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);_M(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function z1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var bM=37297,wM=0;function SM(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var B1=new ct;function MM(n){It._getMatrix(B1,It.workingColorSpace,n);let e=`mat3( ${B1.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(n)){case Wl:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function V1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+SM(n.getShaderSource(e),o)}else return s}function TM(n,e){let t=MM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var AM={[Sp]:"Linear",[Mp]:"Reinhard",[Tp]:"Cineon",[Ap]:"ACESFilmic",[Rp]:"AgX",[Cp]:"Neutral",[Ep]:"Custom"};function EM(n,e){let t=AM[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sf=new H;function RM(){It.getLuminanceCoefficients(sf);let n=sf.x.toFixed(4),e=sf.y.toFixed(4),t=sf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vc).join(`
`)}function IM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function PM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function vc(n){return n!==""}function H1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function G1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var LM=/^[ \t]*#include +<([\w\d./]+)>/gm;function am(n){return n.replace(LM,DM)}function DM(n,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return am(t)}var NM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function W1(n){return n.replace(NM,UM)}function UM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function q1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var kM={[ac]:"SHADOWMAP_TYPE_PCF",[Jo]:"SHADOWMAP_TYPE_VSM"};function FM(n){return kM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var OM={[Ks]:"ENVMAP_MODE_REFRACTION"};function zM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":OM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var BM={[wp]:"ENVMAP_BLENDING_MULTIPLY",[c1]:"ENVMAP_BLENDING_MIX",[h1]:"ENVMAP_BLENDING_ADD"};function VM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":BM[n.combine]||"ENVMAP_BLENDING_NONE"}function HM(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=FM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zM(t),f=VM(t),h=CM(t),d=IM(s),p=r.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(vc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(vc).join(`
`),m.length>0&&(m+=`
`)):(x=[q1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vc).join(`
`),m=[q1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qr?"#define TONE_MAPPING":"",t.toneMapping!==Qr?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Qr?EM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,TM("linearToOutputTexel",t.outputColorSpace),RM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vc).join(`
`)),a=am(a),a=H1(a,t),a=G1(a,t),o=am(o),o=H1(o,t),o=G1(o,t),a=W1(a),o=W1(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ws?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ws?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,A=g+m+o,R=z1(r,r.VERTEX_SHADER,_),L=z1(r,r.FRAGMENT_SHADER,A);r.attachShader(p,R),r.attachShader(p,L),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function E(N){if(n.debug.checkShaderErrors){let B=r.getProgramInfoLog(p)||"",K=r.getShaderInfoLog(R)||"",P=r.getShaderInfoLog(L)||"",O=B.trim(),W=K.trim(),$=P.trim(),q=!0,ie=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,R,L);else{let G=V1(r,R,"vertex"),oe=V1(r,L,"fragment");it("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+G+`
`+oe)}else O!==""?lt("WebGLProgram: Program Info Log:",O):(W===""||$==="")&&(ie=!1);ie&&(N.diagnostics={runnable:q,programLog:O,vertexShader:{log:W,prefix:x},fragmentShader:{log:$,prefix:m}})}r.deleteShader(R),r.deleteShader(L),v=new Qo(r,p),C=PM(r,p)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let C;this.getAttributes=function(){return C===void 0&&E(this),C};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(p,bM)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=L,this}var GM=0,om=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new lm(e),t.set(e,i)),i}},lm=class{constructor(e){this.id=GM++,this.code=e,this.usedTimes=0}};function WM(n){return n===Qs||n===dc||n===pc}function qM(n,e,t,i,r,s){let a=new Gs,o=new om,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,C,z,N,B,K){let P=N.fog,O=B.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,q=e.get(v.envMap||W,$),ie=h[v.type],G=i.precision;v.precision!==null&&(G=i.getMaxPrecision(v.precision),G!==v.precision&&lt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let oe=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ge=oe!==void 0?oe.length:0,Ae=0;O.morphAttributes.position!==void 0&&(Ae=1),O.morphAttributes.normal!==void 0&&(Ae=2),O.morphAttributes.color!==void 0&&(Ae=3);let at,ee,ve,ke;if(ie){let Le=ns[ie];at=Le.vertexShader,ee=Le.fragmentShader}else{at=v.vertexShader,ee=v.fragmentShader;let Le=o.getVertexShaderStage(v),wt=o.getFragmentShaderStage(v);o.update(v,Le,wt),ve=Le.id,ke=wt.id}let Ce=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),nt=B.isInstancedMesh===!0,yn=B.isBatchedMesh===!0,je=!!v.map,Gt=!!v.matcap,en=!!q,Dt=en&&q.isPMREMTexture===!0,Yn=!!v.aoMap,_n=!!v.lightMap,Ji=!!v.bumpMap&&v.wireframe===!1,un=!!v.normalMap,mr=!!v.displacementMap,Zn=!!v.emissiveMap,Di=!!v.metalnessMap,$i=!!v.roughnessMap,Ki=v.anisotropy>0,V=v.clearcoat>0,Qi=v.diffuseRoughness>0,fn=v.dispersion>0,dn=v.retroreflectivity>0,we=v.iridescence>0,Un=v.sheen>0,rt=v.transmission>0,pt=Ki&&!!v.anisotropyMap,I=V&&!!v.clearcoatMap,y=V&&!!v.clearcoatNormalMap,Y=V&&!!v.clearcoatRoughnessMap,ce=Qi&&!!v.diffuseRoughnessMap,le=we&&!!v.iridescenceMap,xe=we&&!!v.iridescenceThicknessMap,Se=Un&&!!v.sheenColorMap,re=Un&&!!v.sheenRoughnessMap,se=!!v.specularMap,ye=!!v.specularColorMap,ze=!!v.specularIntensityMap,D=rt&&!!v.transmissionMap,te=rt&&!!v.thicknessMap,he=!!v.gradientMap,de=!!v.alphaMap,Ee=v.alphaTest>0,Pe=!!v.alphaHash,st=!!v.extensions,ue=Qr;v.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ue=n.toneMapping);let bt=Dt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ye={shaderID:ie,shaderType:v.type,shaderName:v.name,vertexShader:at,fragmentShader:ee,defines:v.defines,customVertexShaderID:ve,customFragmentShaderID:ke,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:yn,batchingColor:yn&&B._colorsTexture!==null,instancing:nt,instancingColor:nt&&B.instanceColor!==null,instancingMorph:nt&&B.morphTexture!==null,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:je,matcap:Gt,envMap:en,envMapMode:en&&q.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?bt.length-1:null,envMapSize:Dt?bt[0].width:null,aoMap:Yn,lightMap:_n,bumpMap:Ji,normalMap:un,displacementMap:mr,emissiveMap:Zn,normalMapObjectSpace:un&&v.normalMapType===d1,normalMapTangentSpace:un&&v.normalMapType===zp,packedNormalMap:un&&v.normalMapType===zp&&WM(v.normalMap.format),metalnessMap:Di,roughnessMap:$i,anisotropy:Ki,anisotropyMap:pt,clearcoat:V,clearcoatMap:I,clearcoatNormalMap:y,clearcoatRoughnessMap:Y,diffuseRoughness:Qi,diffuseRoughnessMap:ce,dispersion:fn,retroreflection:dn,iridescence:we,iridescenceMap:le,iridescenceThicknessMap:xe,sheen:Un,sheenColorMap:Se,sheenRoughnessMap:re,specularMap:se,specularColorMap:ye,specularIntensityMap:ze,transmission:rt,transmissionMap:D,thicknessMap:te,gradientMap:he,opaque:v.transparent===!1&&v.blending===$o&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:Ee,alphaHash:Pe,combine:v.combine,mapUv:je&&d(v.map.channel),aoMapUv:Yn&&d(v.aoMap.channel),lightMapUv:_n&&d(v.lightMap.channel),bumpMapUv:Ji&&d(v.bumpMap.channel),normalMapUv:un&&d(v.normalMap.channel),displacementMapUv:mr&&d(v.displacementMap.channel),emissiveMapUv:Zn&&d(v.emissiveMap.channel),metalnessMapUv:Di&&d(v.metalnessMap.channel),roughnessMapUv:$i&&d(v.roughnessMap.channel),anisotropyMapUv:pt&&d(v.anisotropyMap.channel),clearcoatMapUv:I&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:re&&d(v.sheenRoughnessMap.channel),specularMapUv:se&&d(v.specularMap.channel),specularColorMapUv:ye&&d(v.specularColorMap.channel),specularIntensityMapUv:ze&&d(v.specularIntensityMap.channel),transmissionMapUv:D&&d(v.transmissionMap.channel),thicknessMapUv:te&&d(v.thicknessMap.channel),alphaMapUv:de&&d(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(un||Ki),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(je||de),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&un===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Ae,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:K.filter(Le=>Le.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:je&&v.map.isVideoTexture===!0&&It.getTransfer(v.map.colorSpace)===Jt,decodeVideoTextureEmissive:Zn&&v.emissiveMap.isVideoTexture===!0&&It.getTransfer(v.emissiveMap.colorSpace)===Jt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===li,flipSided:v.side===pi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:st&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&v.extensions.multiDraw===!0||yn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function x(v){let C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(let z in v.defines)C.push(z),C.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(m(C,v),g(C,v)),C.push(v.customProgramCacheKey),C.join()}function m(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapPMREM),v.push(C.envMapMaxLod),v.push(C.envMapSize),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.diffuseRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.numSunLights),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numSunLightShadows),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbeGrids),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function g(v,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let C=h[v.type],z;if(C){let N=ns[C];z=A1.clone(N.uniforms)}else z=v.uniforms;return z}function A(v,C){let z=u.get(C);return z!==void 0?++z.usedTimes:(z=new HM(n,C,v,r),c.push(z),u.set(C,z)),z}function R(v){if(--v.usedTimes===0){let C=c.indexOf(v);c[C]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function L(v){o.remove(v)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:A,releaseProgram:R,releaseShaderCache:L,programs:c,dispose:E}}function XM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function YM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function X1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Y1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,m,g){let _=n[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},n[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=p,_.materialVariant=a(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=m,_.group=g),e++,_}function l(h,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let A=o(h,d,p,x,m,g);p.transmission>0?i.push(A):p.transparent===!0?r.push(A):t.push(A)}function c(h,d,p,x,m,g){let _=o(h,d,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):t.unshift(_)}function u(h,d){t.length>1&&t.sort(h||YM),i.length>1&&i.sort(d||X1),r.length>1&&r.sort(d||X1)}function f(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function ZM(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Y1,n.set(i,[a])):r>=s.length?(a=new Y1,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function JM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Ht};break;case"SpotLight":t={position:new H,direction:new H,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":t={color:new Ht,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function $M(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var KM=0;function QM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function jM(n){let e=new JM,t=$M(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new H,s=new St,a=new St;function o(c){let u=0,f=0,h=0,d=0,p=0,x=0,m=0,g=0,_=0,A=0,R=0,L=0,E=0,v=0,C=0,z=0;c.sort(QM);for(let B=0,K=c.length;B<K;B++){let P=c[B],O=P.color,W=P.intensity,$=P.distance,q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Qs?q=P.shadow.map.texture:q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=O.r*W,f+=O.g*W,h+=O.b*W;else if(P.isSunLight){let ie=e.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,oe=t.get(P);oe.shadowIntensity=G.intensity,oe.shadowBias=G.bias,oe.shadowNormalBias=G.normalBias,oe.shadowRadius=G.radius,oe.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=oe,i.sunShadowMap[p]=q;let ge=G.getViewportCount();for(let Ae=0;Ae<ge;Ae++)i.sunShadowMatrix[x+Ae]=G.getMatrix(Ae),i.sunShadowCascade[x+Ae]=G._cascadeData[Ae];x+=ge,p++}i.sun[d]=ie,d++}else if(P.isDirectionalLight){let ie=e.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,oe=t.get(P);oe.shadowIntensity=G.intensity,oe.shadowBias=G.bias,oe.shadowNormalBias=G.normalBias,oe.shadowRadius=G.radius,oe.shadowMapSize=G.mapSize,i.directionalShadow[m]=oe,i.directionalShadowMap[m]=q,i.directionalShadowMatrix[m]=P.shadow.matrix,L++}i.directional[m]=ie,m++}else if(P.isSpotLight){let ie=e.get(P);ie.position.setFromMatrixPosition(P.matrixWorld),ie.color.copy(O).multiplyScalar(W),ie.distance=$,ie.coneCos=Math.cos(P.angle),ie.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ie.decay=P.decay,i.spot[_]=ie;let G=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,G.updateMatrices(P),P.castShadow&&z++),i.spotLightMatrix[_]=G.matrix,P.castShadow){let oe=t.get(P);oe.shadowIntensity=G.intensity,oe.shadowBias=G.bias,oe.shadowNormalBias=G.normalBias,oe.shadowRadius=G.radius,oe.shadowMapSize=G.mapSize,i.spotShadow[_]=oe,i.spotShadowMap[_]=q,v++}_++}else if(P.isRectAreaLight){let ie=e.get(P);ie.color.copy(O).multiplyScalar(W),ie.halfWidth.set(P.width*.5,0,0),ie.halfHeight.set(0,P.height*.5,0),i.rectArea[A]=ie,A++}else if(P.isPointLight){let ie=e.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity),ie.distance=P.distance,ie.decay=P.decay,P.castShadow){let G=P.shadow,oe=t.get(P);oe.shadowIntensity=G.intensity,oe.shadowBias=G.bias,oe.shadowNormalBias=G.normalBias,oe.shadowRadius=G.radius,oe.shadowMapSize=G.mapSize,oe.shadowCameraNear=G.camera.near,oe.shadowCameraFar=G.camera.far,i.pointShadow[g]=oe,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=P.shadow.matrix,E++}i.point[g]=ie,g++}else if(P.isHemisphereLight){let ie=e.get(P);ie.skyColor.copy(P.color).multiplyScalar(W),ie.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[R]=ie,R++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let N=i.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==A||N.hemiLength!==R||N.numSunShadows!==p||N.numDirectionalShadows!==L||N.numPointShadows!==E||N.numSpotShadows!==v||N.numSpotMaps!==C)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=A,i.point.length=g,i.hemi.length=R,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+C-z,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=z,N.sunLength=d,N.directionalLength=m,N.pointLength=g,N.spotLength=_,N.rectAreaLength=A,N.hemiLength=R,N.numSunShadows=p,N.numDirectionalShadows=L,N.numPointShadows=E,N.numSpotShadows=v,N.numSpotMaps=C,i.version=KM++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let R=c[_];if(R.isSunLight){let L=i.sun[f];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(g),f++}else if(R.isDirectionalLight){let L=i.directional[h];L.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(g),h++}else if(R.isSpotLight){let L=i.spot[p];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(g),L.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(g),p++}else if(R.isRectAreaLight){let L=i.rectArea[x];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(g),a.identity(),s.copy(R.matrixWorld),s.premultiply(g),a.extractRotation(s),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),x++}else if(R.isPointLight){let L=i.point[d];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(g),d++}else if(R.isHemisphereLight){let L=i.hemi[m];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Z1(n){let e=new jM(n),t=[],i=[],r=[];function s(f){u.camera=f,t.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function e3(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Z1(n),e.set(r,[o])):s>=a.length?(o=new Z1(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var t3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n3=`uniform sampler2D shadow_pass;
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
}`,i3=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],r3=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],J1=new St,gc=new H,tm=new H;function s3(n,e,t){let i=new La,r=new At,s=new At,a=new on,o=new ru,l=new su,c={},u=t.maxTextureSize,f={[$s]:pi,[pi]:$s,[li]:li},h=new Jr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:t3,fragmentShader:n3}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Mi;p.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Fe(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ac;let g=this.type;this.render=function(E,v,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Wg&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ac);let z=n.getRenderTarget(),N=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),K=n.state;K.setBlending(Da),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let P=g!==this.type;P&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(W=>W.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,W=E.length;O<W;O++){let $=E[O],q=$.shadow;if(q===void 0){lt("WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let ie=q.getFrameExtents();r.multiply(ie),s.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ie.x),r.x=s.x*ie.x,q.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ie.y),r.y=s.y*ie.y,q.mapSize.y=s.y));let G=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=G,q.map===null||P===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Jo){if($.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Fi(r.x,r.y,{format:Qs,type:Mr,minFilter:$n,magFilter:$n,generateMipmaps:!1}),q.map.texture.name=$.name+".shadowMap",q.map.depthTexture=new _s(r.x,r.y,nr),q.map.depthTexture.name=$.name+".shadowMapDepth",q.map.depthTexture.format=qr,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=gn,q.map.depthTexture.magFilter=gn}else $.isPointLight?(q.map=new xc(r.x),q.map.depthTexture=new ec(r.x,Sr)):(q.map=new Fi(r.x,r.y),q.map.depthTexture=new _s(r.x,r.y,Sr)),q.map.depthTexture.name=$.name+".shadowMap",q.map.depthTexture.format=qr,this.type===ac?(q.map.depthTexture.compareFunction=G?Vp:Bp,q.map.depthTexture.minFilter=$n,q.map.depthTexture.magFilter=$n):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=gn,q.map.depthTexture.magFilter=gn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);let oe=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();$.isPointLight!==!0&&q.updateMatrices($,C);let ge=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:C.layers;for(let Ae=0;Ae<oe;Ae++){let at=q.getCamera(Ae);if($.isPointLight){let ee=q.camera,ve=q.matrix,ke=$.distance||ee.far;ke!==ee.far&&(ee.far=ke,ee.updateProjectionMatrix()),gc.setFromMatrixPosition($.matrixWorld),ee.position.copy(gc),tm.copy(ee.position),tm.add(i3[Ae]),ee.up.copy(r3[Ae]),ee.lookAt(tm),ee.updateMatrixWorld(),ve.makeTranslation(-gc.x,-gc.y,-gc.z),J1.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),q._frustum.setFromProjectionMatrix(J1,ee.coordinateSystem,ee.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,Ae),n.clear();else{Ae===0&&(n.setRenderTarget(q.map),n.clear());let ee=q.getViewport(Ae);a.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),K.viewport(a)}i=q.getFrustum(Ae),R(v,C,at,$,ge,this.type)}q.isPointLightShadow!==!0&&this.type===Jo&&_(q,C),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(z,N,B)};function _(E,v){let C=e.update(x);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Fi(r.x,r.y,{format:Qs,type:Mr}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(v,null,C,h,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(v,null,C,d,x,null)}function A(E,v,C,z){let N=null,B=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(B!==void 0)N=B;else if(N=C.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let K=N.uuid,P=v.uuid,O=c[K];O===void 0&&(O={},c[K]=O);let W=O[P];W===void 0&&(W=N.clone(),O[P]=W,v.addEventListener("dispose",L)),N=W}if(N.visible=v.visible,N.wireframe=v.wireframe,z===Jo?N.side=v.shadowSide!==null?v.shadowSide:v.side:N.side=v.shadowSide!==null?v.shadowSide:f[v.side],N.alphaMap=v.alphaMap,N.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,N.map=v.map,N.clipShadows=v.clipShadows,N.clippingPlanes=v.clippingPlanes,N.clipIntersection=v.clipIntersection,N.displacementMap=v.displacementMap,N.displacementScale=v.displacementScale,N.displacementBias=v.displacementBias,N.wireframeLinewidth=v.wireframeLinewidth,N.linewidth=v.linewidth,C.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let K=n.properties.get(N);K.light=C}return N}function R(E,v,C,z,N,B){if(E.visible===!1)return;if(E.layers.test(N)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&B===Jo)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let O=e.update(E),W=E.material;if(Array.isArray(W)){let $=O.groups;for(let q=0,ie=$.length;q<ie;q++){let G=$[q],oe=W[G.materialIndex];if(oe&&oe.visible){let ge=A(E,oe,z,B);E.onBeforeShadow(n,E,v,C,O,ge,G),n.renderBufferDirect(C,null,O,ge,E,G),E.onAfterShadow(n,E,v,C,O,ge,G)}}}else if(W.visible){let $=A(E,W,z,B);E.onBeforeShadow(n,E,v,C,O,$,null),n.renderBufferDirect(C,null,O,$,E,null),E.onAfterShadow(n,E,v,C,O,$,null)}}let P=E.children;for(let O=0,W=P.length;O<W;O++)R(P[O],v,C,z,N,B)}function L(E){E.target.removeEventListener("dispose",L);for(let C in c){let z=c[C],N=E.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function a3(n,e){function t(){let D=!1,te=new on,he=null,de=new on(0,0,0,0);return{setMask:function(Ee){he!==Ee&&!D&&(n.colorMask(Ee,Ee,Ee,Ee),he=Ee)},setLocked:function(Ee){D=Ee},setClear:function(Ee,Pe,st,ue,bt){bt===!0&&(Ee*=ue,Pe*=ue,st*=ue),te.set(Ee,Pe,st,ue),de.equals(te)===!1&&(n.clearColor(Ee,Pe,st,ue),de.copy(te))},reset:function(){D=!1,he=null,de.set(-1,0,0,0)}}}function i(){let D=!1,te=!1,he=null,de=null,Ee=null;return{setReversed:function(Pe){if(te!==Pe){let st=e.get("EXT_clip_control");Pe?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),te=Pe;let ue=Ee;Ee=null,this.setClear(ue)}},getReversed:function(){return te},setTest:function(Pe){Pe?fe(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(Pe){he!==Pe&&!D&&(n.depthMask(Pe),he=Pe)},setFunc:function(Pe){if(te&&(Pe=M1[Pe]),de!==Pe){switch(Pe){case Wh:n.depthFunc(n.NEVER);break;case qh:n.depthFunc(n.ALWAYS);break;case Xh:n.depthFunc(n.LESS);break;case Vo:n.depthFunc(n.LEQUAL);break;case Yh:n.depthFunc(n.EQUAL);break;case Zh:n.depthFunc(n.GEQUAL);break;case Jh:n.depthFunc(n.GREATER);break;case $h:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=Pe}},setLocked:function(Pe){D=Pe},setClear:function(Pe){Ee!==Pe&&(Ee=Pe,te&&(Pe=1-Pe),n.clearDepth(Pe))},reset:function(){D=!1,he=null,de=null,Ee=null,te=!1}}}function r(){let D=!1,te=null,he=null,de=null,Ee=null,Pe=null,st=null,ue=null,bt=null;return{setTest:function(Ye){D||(Ye?fe(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(Ye){te!==Ye&&!D&&(n.stencilMask(Ye),te=Ye)},setFunc:function(Ye,Le,wt){(he!==Ye||de!==Le||Ee!==wt)&&(n.stencilFunc(Ye,Le,wt),he=Ye,de=Le,Ee=wt)},setOp:function(Ye,Le,wt){(Pe!==Ye||st!==Le||ue!==wt)&&(n.stencilOp(Ye,Le,wt),Pe=Ye,st=Le,ue=wt)},setLocked:function(Ye){D=Ye},setClear:function(Ye){bt!==Ye&&(n.clearStencil(Ye),bt=Ye)},reset:function(){D=!1,te=null,he=null,de=null,Ee=null,Pe=null,st=null,ue=null,bt=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,A=null,R=null,L=null,E=null,v=null,C=new Ht(0,0,0),z=0,N=!1,B=null,K=null,P=null,O=null,W=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ie=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(G)[1]),q=ie>=1):G.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),q=ie>=2);let oe=null,ge={},Ae=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),ee=new on().fromArray(Ae),ve=new on().fromArray(at);function ke(D,te,he,de){let Ee=new Uint8Array(4),Pe=n.createTexture();n.bindTexture(D,Pe),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let st=0;st<he;st++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(te+st,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return Pe}let Ce={};Ce[n.TEXTURE_2D]=ke(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=ke(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=ke(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=ke(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),a.setFunc(Vo),un(!1),mr(vp),fe(n.CULL_FACE),_n(Da);function fe(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function nt(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function yn(D,te){return D===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===te&&h[n.READ_FRAMEBUFFER]===te?!1:(n.bindFramebuffer(n.FRAMEBUFFER,te),h[n.DRAW_FRAMEBUFFER]=te,h[n.READ_FRAMEBUFFER]=te,!0):h[D]===te?!1:(n.bindFramebuffer(D,te),h[D]=te,!0)}function je(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),h[D]||null}function Gt(D,te){let he=p,de=!1;if(D){he=d.get(te),he===void 0&&(he=[],d.set(te,he));let Ee=D.textures;if(he.length!==Ee.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Pe=0,st=Ee.length;Pe<st;Pe++)he[Pe]=n.COLOR_ATTACHMENT0+Pe;he.length=Ee.length,de=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,de=!0);de&&n.drawBuffers(he)}function en(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let Dt={[Na]:n.FUNC_ADD,[Xg]:n.FUNC_SUBTRACT,[Yg]:n.FUNC_REVERSE_SUBTRACT};Dt[Zg]=n.MIN,Dt[Jg]=n.MAX;let Yn={[$g]:n.ZERO,[Kg]:n.ONE,[Qg]:n.SRC_COLOR,[_p]:n.SRC_ALPHA,[r1]:n.SRC_ALPHA_SATURATE,[n1]:n.DST_COLOR,[e1]:n.DST_ALPHA,[jg]:n.ONE_MINUS_SRC_COLOR,[bp]:n.ONE_MINUS_SRC_ALPHA,[i1]:n.ONE_MINUS_DST_COLOR,[t1]:n.ONE_MINUS_DST_ALPHA,[s1]:n.CONSTANT_COLOR,[a1]:n.ONE_MINUS_CONSTANT_COLOR,[o1]:n.CONSTANT_ALPHA,[l1]:n.ONE_MINUS_CONSTANT_ALPHA};function _n(D,te,he,de,Ee,Pe,st,ue,bt,Ye){if(D===Da){m===!0&&(nt(n.BLEND),m=!1);return}if(m===!1&&(fe(n.BLEND),m=!0),D!==qg){if(D!==g||Ye!==N){if((_!==Na||L!==Na)&&(n.blendEquation(n.FUNC_ADD),_=Na,L=Na),Ye)switch(D){case $o:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kr:n.blendFunc(n.ONE,n.ONE);break;case xp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",D);break}else switch(D){case $o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xp:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yp:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",D);break}A=null,R=null,E=null,v=null,C.set(0,0,0),z=0,g=D,N=Ye}return}Ee=Ee||te,Pe=Pe||he,st=st||de,(te!==_||Ee!==L)&&(n.blendEquationSeparate(Dt[te],Dt[Ee]),_=te,L=Ee),(he!==A||de!==R||Pe!==E||st!==v)&&(n.blendFuncSeparate(Yn[he],Yn[de],Yn[Pe],Yn[st]),A=he,R=de,E=Pe,v=st),(ue.equals(C)===!1||bt!==z)&&(n.blendColor(ue.r,ue.g,ue.b,bt),C.copy(ue),z=bt),g=D,N=!1}function Ji(D,te){D.side===li?nt(n.CULL_FACE):fe(n.CULL_FACE);let he=D.side===pi;te&&(he=!he),un(he),D.blending===$o&&D.transparent===!1?_n(Da):_n(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let de=D.stencilWrite;o.setTest(de),de&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Di(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function un(D){B!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),B=D)}function mr(D){D!==Hg?(fe(n.CULL_FACE),D!==K&&(D===vp?n.cullFace(n.BACK):D===Gg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),K=D}function Zn(D){D!==P&&(q&&n.lineWidth(D),P=D)}function Di(D,te,he){D?(fe(n.POLYGON_OFFSET_FILL),(O!==te||W!==he)&&(O=te,W=he,a.getReversed()&&(te=-te,he=-he),n.polygonOffset(te,he))):nt(n.POLYGON_OFFSET_FILL)}function $i(D){D?fe(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function Ki(D){D===void 0&&(D=n.TEXTURE0+$-1),oe!==D&&(n.activeTexture(D),oe=D)}function V(D,te,he){he===void 0&&(oe===null?he=n.TEXTURE0+$-1:he=oe);let de=ge[he];de===void 0&&(de={type:void 0,texture:void 0},ge[he]=de),(de.type!==D||de.texture!==te)&&(oe!==he&&(n.activeTexture(he),oe=he),n.bindTexture(D,te||Ce[D]),de.type=D,de.texture=te)}function Qi(){let D=ge[oe];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function fn(){try{n.compressedTexImage2D(...arguments)}catch(D){it("WebGLState:",D)}}function dn(){try{n.compressedTexImage3D(...arguments)}catch(D){it("WebGLState:",D)}}function we(){try{n.texSubImage2D(...arguments)}catch(D){it("WebGLState:",D)}}function Un(){try{n.texSubImage3D(...arguments)}catch(D){it("WebGLState:",D)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){it("WebGLState:",D)}}function pt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){it("WebGLState:",D)}}function I(){try{n.texStorage2D(...arguments)}catch(D){it("WebGLState:",D)}}function y(){try{n.texStorage3D(...arguments)}catch(D){it("WebGLState:",D)}}function Y(){try{n.texImage2D(...arguments)}catch(D){it("WebGLState:",D)}}function ce(){try{n.texImage3D(...arguments)}catch(D){it("WebGLState:",D)}}function le(D){return f[D]!==void 0?f[D]:n.getParameter(D)}function xe(D,te){f[D]!==te&&(n.pixelStorei(D,te),f[D]=te)}function Se(D){ee.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ee.copy(D))}function re(D){ve.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ve.copy(D))}function se(D,te){let he=c.get(te);he===void 0&&(he=new WeakMap,c.set(te,he));let de=he.get(D);de===void 0&&(de=n.getUniformBlockIndex(te,D.name),n.uniformBlockBinding(te,de,de),he.set(D,de))}function ye(D,te,he){let Ee=c.get(te).get(D);l[Ee]!==he&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,he),l[Ee]=he)}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},oe=null,ge={},h={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,A=null,R=null,L=null,E=null,v=null,C=new Ht(0,0,0),z=0,N=!1,B=null,K=null,P=null,O=null,W=null,ee.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:fe,disable:nt,bindFramebuffer:yn,getBoundFramebuffer:je,drawBuffers:Gt,useProgram:en,setBlending:_n,setMaterial:Ji,setFlipSided:un,setCullFace:mr,setLineWidth:Zn,setPolygonOffset:Di,setScissorTest:$i,activeTexture:Ki,bindTexture:V,unbindTexture:Qi,compressedTexImage2D:fn,compressedTexImage3D:dn,texImage2D:Y,texImage3D:ce,pixelStorei:xe,getParameter:le,updateUBOMapping:se,uniformBlockBinding:ye,texStorage2D:I,texStorage3D:y,texSubImage2D:we,texSubImage3D:Un,compressedTexSubImage2D:rt,compressedTexSubImage3D:pt,scissor:Se,viewport:re,reset:ze}}function o3(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,y){return m?new OffscreenCanvas(I,y):Xl("canvas")}function _(I,y,Y){let ce=1,le=pt(I);if((le.width>Y||le.height>Y)&&(ce=Y/Math.max(le.width,le.height)),ce<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let xe=Math.floor(ce*le.width),Se=Math.floor(ce*le.height);h===void 0&&(h=g(xe,Se));let re=y?g(xe,Se):h;return re.width=xe,re.height=Se,re.getContext("2d").drawImage(I,0,0,xe,Se),lt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+xe+"x"+Se+")."),re}else return"data"in I&&lt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function A(I){return I.type===nr&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function R(I){n.generateMipmap(I)}function L(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(I,y,Y,ce,le,xe=!1){if(I!==null){if(n[I]!==void 0)return n[I];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Se;ce&&(Se=e.get("EXT_texture_norm16"),Se||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=y;if(y===n.RED&&(Y===n.FLOAT&&(re=n.R32F),Y===n.HALF_FLOAT&&(re=n.R16F),Y===n.UNSIGNED_BYTE&&(re=n.R8),Y===n.UNSIGNED_SHORT&&Se&&(re=Se.R16_EXT),Y===n.SHORT&&Se&&(re=Se.R16_SNORM_EXT)),y===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(re=n.R8UI),Y===n.UNSIGNED_SHORT&&(re=n.R16UI),Y===n.UNSIGNED_INT&&(re=n.R32UI),Y===n.BYTE&&(re=n.R8I),Y===n.SHORT&&(re=n.R16I),Y===n.INT&&(re=n.R32I)),y===n.RG&&(Y===n.FLOAT&&(re=n.RG32F),Y===n.HALF_FLOAT&&(re=n.RG16F),Y===n.UNSIGNED_BYTE&&(re=n.RG8),Y===n.UNSIGNED_SHORT&&Se&&(re=Se.RG16_EXT),Y===n.SHORT&&Se&&(re=Se.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(re=n.RG8UI),Y===n.UNSIGNED_SHORT&&(re=n.RG16UI),Y===n.UNSIGNED_INT&&(re=n.RG32UI),Y===n.BYTE&&(re=n.RG8I),Y===n.SHORT&&(re=n.RG16I),Y===n.INT&&(re=n.RG32I)),y===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(re=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(re=n.RGB16UI),Y===n.UNSIGNED_INT&&(re=n.RGB32UI),Y===n.BYTE&&(re=n.RGB8I),Y===n.SHORT&&(re=n.RGB16I),Y===n.INT&&(re=n.RGB32I)),y===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),Y===n.UNSIGNED_INT&&(re=n.RGBA32UI),Y===n.BYTE&&(re=n.RGBA8I),Y===n.SHORT&&(re=n.RGBA16I),Y===n.INT&&(re=n.RGBA32I)),y===n.RGB&&(Y===n.UNSIGNED_SHORT&&Se&&(re=Se.RGB16_EXT),Y===n.SHORT&&Se&&(re=Se.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),y===n.RGBA){let se=xe?Wl:It.getTransfer(le);Y===n.FLOAT&&(re=n.RGBA32F),Y===n.HALF_FLOAT&&(re=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(re=se===Jt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Se&&(re=Se.RGBA16_EXT),Y===n.SHORT&&Se&&(re=Se.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(I,y){let Y;return I?y===null||y===Sr||y===Ua?Y=n.DEPTH24_STENCIL8:y===nr?Y=n.DEPTH32F_STENCIL8:y===Ko&&(Y=n.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Sr||y===Ua?Y=n.DEPTH_COMPONENT24:y===nr?Y=n.DEPTH_COMPONENT32F:y===Ko&&(Y=n.DEPTH_COMPONENT16),Y}function C(I,y){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==gn&&I.minFilter!==$n?Math.log2(Math.max(y.width,y.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?y.mipmaps.length:1}function z(I){let y=new WeakRef(I);i.get(I).__ref=y,p.add(y),x.register(I,y,y)}function N(I){let y=i.get(I).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function B(I){P(I.target)}function K(I){O(I.target)}function P(I){I.removeEventListener("dispose",B),N(I),$(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&f.delete(I)}function O(I){I.removeEventListener("dispose",K),N(I),ie(I)}function W(){for(let I of p){let y=I.deref();y!==void 0&&(y.isRenderTarget===!0?O(y):P(y))}p.clear(),f.clear()}function $(I){let y=i.get(I);if(y.__webglInit===void 0)return;let Y=I.source,ce=d.get(Y);if(ce){let le=ce[y.__cacheKey];le.usedTimes--,le.usedTimes===0&&q(I),Object.keys(ce).length===0&&d.delete(Y)}i.remove(I)}function q(I){let y=i.get(I);n.deleteTexture(y.__webglTexture);let Y=I.source,ce=d.get(Y);delete ce[y.__cacheKey],a.memory.textures--}function ie(I){let y=i.get(I);y.__depthDisposeCallback&&y.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&P(Y),I.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(y.__webglFramebuffer[le]))for(let xe=0;xe<y.__webglFramebuffer[le].length;xe++)n.deleteFramebuffer(y.__webglFramebuffer[le][xe]);else n.deleteFramebuffer(y.__webglFramebuffer[le]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[le])}else{if(Array.isArray(y.__webglFramebuffer))for(let le=0;le<y.__webglFramebuffer.length;le++)n.deleteFramebuffer(y.__webglFramebuffer[le]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let le=0;le<y.__webglColorRenderbuffer.length;le++)y.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[le]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ce=I.textures;for(let le=0,xe=ce.length;le<xe;le++){let Se=i.get(ce[le]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),a.memory.textures--),i.remove(ce[le])}i.remove(I)}let G=0;function oe(){G=0}function ge(){return G}function Ae(I){G=I}function at(){let I=G;return I>=r.maxTextures&&lt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,I}function ee(I){let y=[];return y.push(I.wrapS),y.push(I.wrapT),y.push(I.wrapR||0),y.push(I.magFilter),y.push(I.minFilter),y.push(I.anisotropy),y.push(I.internalFormat),y.push(I.format),y.push(I.type),y.push(I.generateMipmaps),y.push(I.mipmapsAutoUpdate),y.push(I.premultiplyAlpha),y.push(I.flipY),y.push(I.unpackAlignment),y.push(I.colorSpace),y.join()}function ve(I,y){let Y=i.get(I);if(I.isVideoTexture&&Un(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let ce=I.image;if(ce===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{_n(Y,I,y);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+y)}function ke(I,y){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){_n(Y,I,y);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+y)}function Ce(I,y){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){_n(Y,I,y);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+y)}function fe(I,y){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){Ji(Y,I,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+y)}let nt={[Ho]:n.REPEAT,[Gr]:n.CLAMP_TO_EDGE,[Kh]:n.MIRRORED_REPEAT},yn={[gn]:n.NEAREST,[yu]:n.NEAREST_MIPMAP_NEAREST,[Pp]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[u1]:n.LINEAR_MIPMAP_NEAREST,[jr]:n.LINEAR_MIPMAP_LINEAR},je={[m1]:n.NEVER,[Hp]:n.ALWAYS,[g1]:n.LESS,[Bp]:n.LEQUAL,[v1]:n.EQUAL,[Vp]:n.GEQUAL,[x1]:n.GREATER,[y1]:n.NOTEQUAL};function Gt(I,y){let Y=y.magFilter,ce=y.minFilter;if(y.type===nr&&y.format!==qr&&y.format!==es&&e.has("OES_texture_float_linear")===!1&&((Y!==gn||ce!==gn&&ce!==yu)&&Wr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=gn,ce=ce!==gn&&ce!==$n&&y.mipmaps.length>0?yu:gn),n.texParameteri(I,n.TEXTURE_WRAP_S,nt[y.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,nt[y.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,nt[y.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,yn[Y]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,yn[ce]),y.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,je[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===gn||y.minFilter!==Pp&&y.minFilter!==jr||y.type===nr&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function en(I,y){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,y.addEventListener("dispose",B),z(y));let ce=y.source,le=d.get(ce);le===void 0&&(le={},d.set(ce,le));let xe=ee(y);if(xe!==I.__cacheKey){le[xe]===void 0&&(le[xe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),le[xe].usedTimes++;let Se=le[I.__cacheKey];Se!==void 0&&(le[I.__cacheKey].usedTimes--,Se.usedTimes===0&&q(y)),I.__cacheKey=xe,I.__webglTexture=le[xe].texture}return Y}function Dt(I,y,Y){return Math.floor(Math.floor(I/Y)/y)}function Yn(I,y,Y,ce){let xe=I.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,Y,ce,y.data);else{xe.sort((ze,D)=>ze.start-D.start);let Se=0;for(let ze=1;ze<xe.length;ze++){let D=xe[Se],te=xe[ze],he=D.start+D.count,de=Dt(te.start,y.width,4),Ee=Dt(D.start,y.width,4);te.start<=he+1&&de===Ee&&Dt(te.start+te.count-1,y.width,4)===de?D.count=Math.max(D.count,te.start+te.count-D.start):(++Se,xe[Se]=te)}xe.length=Se+1;let re=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),ye=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ze=0,D=xe.length;ze<D;ze++){let te=xe[ze],he=Math.floor(te.start/4),de=Math.ceil(te.count/4),Ee=he%y.width,Pe=Math.floor(he/y.width),st=de,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,Ee,Pe,st,ue,Y,ce,y.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function _n(I,y,Y){let ce=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ce=n.TEXTURE_3D);let le=en(I,y),xe=y.source;t.bindTexture(ce,I.__webglTexture,n.TEXTURE0+Y);let Se=i.get(xe);if(xe.version!==Se.__version||le===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ue=It.getPrimaries(It.workingColorSpace),bt=y.colorSpace===ir?null:It.getPrimaries(y.colorSpace),Ye=y.colorSpace===ir||ue===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let se=_(y.image,!1,r.maxTextureSize);se=rt(y,se);let ye=s.convert(y.format,y.colorSpace),ze=s.convert(y.type),D=E(y.internalFormat,ye,ze,y.normalized,y.colorSpace,y.isVideoTexture);Gt(ce,y);let te,he=y.mipmaps,de=y.isVideoTexture!==!0,Ee=Se.__version===void 0||le===!0,Pe=xe.dataReady,st=C(y,se);if(y.isDepthTexture)D=v(y.format===es,y.type),Ee&&(de?t.texStorage2D(n.TEXTURE_2D,1,D,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,D,se.width,se.height,0,ye,ze,null));else if(y.isDataTexture)if(he.length>0){de&&Ee&&t.texStorage2D(n.TEXTURE_2D,st,D,he[0].width,he[0].height);for(let ue=0,bt=he.length;ue<bt;ue++)te=he[ue],de?Pe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,te.width,te.height,ye,ze,te.data):t.texImage2D(n.TEXTURE_2D,ue,D,te.width,te.height,0,ye,ze,te.data);y.generateMipmaps=!1}else de?(Ee&&t.texStorage2D(n.TEXTURE_2D,st,D,se.width,se.height),Pe&&Yn(y,se,ye,ze)):t.texImage2D(n.TEXTURE_2D,0,D,se.width,se.height,0,ye,ze,se.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){de&&Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,D,he[0].width,he[0].height,se.depth);for(let ue=0,bt=he.length;ue<bt;ue++)if(te=he[ue],y.format!==Bi)if(ye!==null)if(de){if(Pe)if(y.layerUpdates.size>0){let Ye=Zp(te.width,te.height,y.format,y.type);for(let Le of y.layerUpdates){let wt=te.data.subarray(Le*Ye/te.data.BYTES_PER_ELEMENT,(Le+1)*Ye/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Le,te.width,te.height,1,ye,wt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,se.depth,ye,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,D,te.width,te.height,se.depth,0,te.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,se.depth,ye,ze,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,D,te.width,te.height,se.depth,0,ye,ze,te.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{de&&Ee&&t.texStorage2D(n.TEXTURE_2D,st,D,he[0].width,he[0].height);for(let ue=0,bt=he.length;ue<bt;ue++)te=he[ue],y.format!==Bi?ye!==null?de?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,te.width,te.height,ye,te.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,D,te.width,te.height,0,te.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Pe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,te.width,te.height,ye,ze,te.data):t.texImage2D(n.TEXTURE_2D,ue,D,te.width,te.height,0,ye,ze,te.data)}else if(y.isDataArrayTexture)if(de){if(Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,D,se.width,se.height,se.depth),Pe)if(y.layerUpdates.size>0){let ue=Zp(se.width,se.height,y.format,y.type);for(let bt of y.layerUpdates){let Ye=se.data.subarray(bt*ue/se.data.BYTES_PER_ELEMENT,(bt+1)*ue/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,bt,se.width,se.height,1,ye,ze,Ye)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ye,ze,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,se.width,se.height,se.depth,0,ye,ze,se.data);else if(y.isData3DTexture)de?(Ee&&t.texStorage3D(n.TEXTURE_3D,st,D,se.width,se.height,se.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ye,ze,se.data)):t.texImage3D(n.TEXTURE_3D,0,D,se.width,se.height,se.depth,0,ye,ze,se.data);else if(y.isFramebufferTexture){if(Ee)if(de)t.texStorage2D(n.TEXTURE_2D,st,D,se.width,se.height);else{let ue=se.width,bt=se.height;for(let Ye=0;Ye<st;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,D,ue,bt,0,ye,ze,null),ue>>=1,bt>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ue=n.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==ue){ue.appendChild(se),f.add(y),ue.onpaint=wt=>{let Cn=wt.changedElements;for(let gr of f)Cn.includes(gr.image)&&(gr.needsUpdate=!0)},ue.requestPaint();return}let bt;try{bt=ue.getElementImageDefaultSize(se)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;ue.requestPaint();return}let Ye=Math.ceil(bt.width),Le=Math.ceil(bt.height);if(Ye===0||Le===0)return;(Ee||I.__width!==Ye||I.__height!==Le)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ye,Le,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Ye,I.__height=Le),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,se,{width:Ye,height:Le}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(de&&Ee){let ue=pt(he[0]);t.texStorage2D(n.TEXTURE_2D,st,D,ue.width,ue.height)}for(let ue=0,bt=he.length;ue<bt;ue++)te=he[ue],de?Pe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ye,ze,te):t.texImage2D(n.TEXTURE_2D,ue,D,ye,ze,te);y.generateMipmaps=!1}else if(de){if(Ee){let ue=pt(se);t.texStorage2D(n.TEXTURE_2D,st,D,ue.width,ue.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,ze,se)}else t.texImage2D(n.TEXTURE_2D,0,D,ye,ze,se);A(y)&&y.mipmapsAutoUpdate===!0&&R(ce),Se.__version=xe.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function Ji(I,y,Y){if(y.image.length!==6)return;let ce=en(I,y),le=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Y);let xe=i.get(le);if(le.version!==xe.__version||ce===!0){t.activeTexture(n.TEXTURE0+Y);let Se=It.getPrimaries(It.workingColorSpace),re=y.colorSpace===ir?null:It.getPrimaries(y.colorSpace),se=y.colorSpace===ir||Se===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ye=y.isCompressedTexture||y.image[0].isCompressedTexture,ze=y.image[0]&&y.image[0].isDataTexture,D=[];for(let Le=0;Le<6;Le++)!ye&&!ze?D[Le]=_(y.image[Le],!0,r.maxCubemapSize):D[Le]=ze?y.image[Le].image:y.image[Le],D[Le]=rt(y,D[Le]);let te=D[0],he=s.convert(y.format,y.colorSpace),de=s.convert(y.type),Ee=E(y.internalFormat,he,de,y.normalized,y.colorSpace),Pe=y.isVideoTexture!==!0,st=xe.__version===void 0||ce===!0,ue=le.dataReady,bt=C(y,te);Gt(n.TEXTURE_CUBE_MAP,y);let Ye;if(y.isDepthTexture){if(Ee=v(y.format===es,y.type),st)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ee,te.width,te.height);else for(let Le=0;Le<6;Le++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ee,te.width,te.height,0,he,de,null)}else if(ye){Pe&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Ee,te.width,te.height);for(let Le=0;Le<6;Le++){Ye=D[Le].mipmaps;for(let wt=0;wt<Ye.length;wt++){let Cn=Ye[wt];y.format!==Bi?he!==null?Pe?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt,0,0,Cn.width,Cn.height,he,Cn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt,Ee,Cn.width,Cn.height,0,Cn.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt,0,0,Cn.width,Cn.height,he,de,Cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt,Ee,Cn.width,Cn.height,0,he,de,Cn.data)}}}else{if(Ye=y.mipmaps,Pe&&st){Ye.length>0&&bt++;let Le=pt(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Ee,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(ze){Pe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,D[Le].width,D[Le].height,he,de,D[Le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ee,D[Le].width,D[Le].height,0,he,de,D[Le].data);for(let wt=0;wt<Ye.length;wt++){let gr=Ye[wt].image[Le].image;Pe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt+1,0,0,gr.width,gr.height,he,de,gr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt+1,Ee,gr.width,gr.height,0,he,de,gr.data)}}else{Pe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,he,de,D[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ee,he,de,D[Le]);for(let wt=0;wt<Ye.length;wt++){let Cn=Ye[wt];Pe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt+1,0,0,he,de,Cn.image[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt+1,Ee,he,de,Cn.image[Le])}}}A(y)&&y.mipmapsAutoUpdate===!0&&R(n.TEXTURE_CUBE_MAP),xe.__version=le.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function un(I,y,Y,ce,le,xe){let Se=s.convert(Y.format,Y.colorSpace),re=s.convert(Y.type),se=E(Y.internalFormat,Se,re,Y.normalized,Y.colorSpace),ye=i.get(y),ze=i.get(Y);if(ze.__renderTarget=y,!ye.__hasExternalTextures){let D=Math.max(1,y.width>>xe),te=Math.max(1,y.height>>xe);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,xe,se,D,te,y.depth,0,Se,re,null):t.texImage2D(le,xe,se,D,te,0,Se,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),we(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,le,ze.__webglTexture,0,dn(y)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,le,ze.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function mr(I,y,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,I),y.depthBuffer){let ce=y.depthTexture,le=ce&&ce.isDepthTexture?ce.type:null,xe=v(y.stencilBuffer,le),Se=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;we(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dn(y),xe,y.width,y.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,dn(y),xe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,xe,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,I)}else{let ce=y.textures;for(let le=0;le<ce.length;le++){let xe=ce[le],Se=s.convert(xe.format,xe.colorSpace),re=s.convert(xe.type),se=E(xe.internalFormat,Se,re,xe.normalized,xe.colorSpace);we(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dn(y),se,y.width,y.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,dn(y),se,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,se,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Zn(I,y,Y){let ce=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(y.depthTexture);le.__renderTarget=y;let xe=ce?y.depthTexture.image[0]:y.depthTexture.image;(!le.__webglTexture||xe.width!==y.width||xe.height!==y.height)&&(xe.width=y.width,xe.height=y.height,y.depthTexture.needsUpdate=!0),ce?fe(y.depthTexture,0):ve(y.depthTexture,0);let Se=le.__webglTexture,re=dn(y),se=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,ye=y.depthTexture.format===es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===qr)we(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,se,Se,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,ye,se,Se,0);else if(y.depthTexture.format===es)we(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,se,Se,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,ye,se,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Di(I){let y=i.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==I.depthTexture){let ce=I.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ce){let le=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ce.removeEventListener("dispose",le)};ce.addEventListener("dispose",le),y.__depthDisposeCallback=le}y.__boundDepthTexture=ce}if(I.depthTexture&&!y.__autoAllocateDepthBuffer)if(Y)for(let ce=0;ce<6;ce++)Zn(y.__webglFramebuffer[ce],I,ce);else I.texture.mipmaps.length>0?Zn(y.__webglFramebuffer[0],I,0):Zn(y.__webglFramebuffer,I,0);else if(Y){y.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ce]),y.__webglDepthbuffer[ce]===void 0)y.__webglDepthbuffer[ce]=n.createRenderbuffer(),mr(y.__webglDepthbuffer[ce],I,!1);else{let le=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=y.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,xe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),mr(y.__webglDepthbuffer,I,!1);else{let le=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $i(I,y,Y){let ce=i.get(I);y!==void 0&&un(ce.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Di(I)}function Ki(I){let y=I.texture,Y=i.get(I),ce=i.get(y);I.addEventListener("dispose",K),z(I);let le=I.textures,xe=I.isWebGLCubeRenderTarget===!0,Se=le.length>1;if(Se||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=y.version,a.memory.textures++),xe){Y.__webglFramebuffer=[];for(let re=0;re<6;re++)if(y.mipmaps.length>0){Y.__webglFramebuffer[re]=[];for(let se=0;se<y.mipmaps.length;se++)Y.__webglFramebuffer[re][se]=n.createFramebuffer()}else Y.__webglFramebuffer[re]=n.createFramebuffer()}else{if(y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let re=0;re<y.mipmaps.length;re++)Y.__webglFramebuffer[re]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Se)for(let re=0,se=le.length;re<se;re++){let ye=i.get(le[re]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&we(I)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let re=0;re<le.length;re++){let se=le[re];Y.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[re]);let ye=s.convert(se.format,se.colorSpace),ze=s.convert(se.type),D=E(se.internalFormat,ye,ze,se.normalized,se.colorSpace,I.isXRRenderTarget===!0),te=dn(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,D,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,Y.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),mr(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Gt(n.TEXTURE_CUBE_MAP,y);for(let re=0;re<6;re++)if(y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)un(Y.__webglFramebuffer[re][se],I,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,se);else un(Y.__webglFramebuffer[re],I,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);A(y)?R(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let re=0,se=le.length;re<se;re++){let ye=le[re],ze=i.get(ye),D=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,ze.__webglTexture),Gt(D,ye),un(Y.__webglFramebuffer,I,ye,n.COLOR_ATTACHMENT0+re,D,0),A(ye)&&R(D)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(re=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,ce.__webglTexture),Gt(re,y),y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)un(Y.__webglFramebuffer[se],I,y,n.COLOR_ATTACHMENT0,re,se);else un(Y.__webglFramebuffer,I,y,n.COLOR_ATTACHMENT0,re,0);A(y)?R(re):y.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Di(I)}function V(I){let y=I.textures;for(let Y=0,ce=y.length;Y<ce;Y++){let le=y[Y];if(A(le)&&le.mipmapsAutoUpdate===!0){let xe=L(I),Se=i.get(le).__webglTexture;t.bindTexture(xe,Se),R(xe),t.unbindTexture()}}}let Qi=[];function fn(I){if(I.samples>0){if(we(I)===!1){let y=I.textures,Y=I.width,ce=I.height,le=n.COLOR_BUFFER_BIT,xe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(I),re=y.length>1;if(re)for(let ye=0;ye<y.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ye=0;ye<y.length;ye++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);let ze=i.get(y[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ze,0)}n.blitFramebuffer(0,0,Y,ce,0,0,Y,ce,le,n.NEAREST),l===!0&&(Qi.length=0,Qi.push(n.COLOR_ATTACHMENT0+ye),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Qi.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let ye=0;ye<y.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);let ze=i.get(y[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,ze,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let y=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function dn(I){return Math.min(r.maxSamples,I.samples)}function we(I){let y=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Un(I){let y=a.render.frame;u.get(I)!==y&&(u.set(I,y),I.update())}function rt(I,y){let Y=I.colorSpace,ce=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Ca&&Y!==ir&&(It.getTransfer(Y)===Jt?(ce!==Bi||le!==zi)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",Y)),y}function pt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=oe,this.getTextureUnits=ge,this.setTextureUnits=Ae,this.setTexture2D=ve,this.setTexture2DArray=ke,this.setTexture3D=Ce,this.setTextureCube=fe,this.rebindTextures=$i,this.setupRenderTarget=Ki,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=fn,this.setupDepthRenderbuffer=Di,this.setupFrameBufferTexture=un,this.useMultisampledRTT=we,this.dispose=W}function l3(n,e){function t(i,r=ir){let s,a=It.getTransfer(r);if(i===zi)return n.UNSIGNED_BYTE;if(i===bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Np)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Up)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lp)return n.BYTE;if(i===Dp)return n.SHORT;if(i===Ko)return n.UNSIGNED_SHORT;if(i===_u)return n.INT;if(i===Sr)return n.UNSIGNED_INT;if(i===nr)return n.FLOAT;if(i===Mr)return n.HALF_FLOAT;if(i===kp)return n.ALPHA;if(i===Fp)return n.RGB;if(i===Bi)return n.RGBA;if(i===qr)return n.DEPTH_COMPONENT;if(i===es)return n.DEPTH_STENCIL;if(i===Op)return n.RED;if(i===Su)return n.RED_INTEGER;if(i===Qs)return n.RG;if(i===Mu)return n.RG_INTEGER;if(i===Tu)return n.RGBA_INTEGER;if(i===cc||i===hc||i===uc||i===fc)if(a===Jt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===cc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===cc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Au||i===Eu||i===Ru||i===Cu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Au)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ru)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Iu||i===Pu||i===Lu||i===Du||i===Nu||i===dc||i===Uu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Iu||i===Pu)return a===Jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Lu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Du)return s.COMPRESSED_R11_EAC;if(i===Nu)return s.COMPRESSED_SIGNED_R11_EAC;if(i===dc)return s.COMPRESSED_RG11_EAC;if(i===Uu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ku||i===Fu||i===Ou||i===zu||i===Bu||i===Vu||i===Hu||i===Gu||i===Wu||i===qu||i===Xu||i===Yu||i===Zu||i===Ju)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ku)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ou)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ju)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$u||i===Ku||i===Qu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===$u)return a===Jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ku)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ju||i===ef||i===pc||i===tf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ju)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ef)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ua?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var c3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h3=`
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

}`,cm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new tc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jr({vertexShader:c3,fragmentShader:h3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new nc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hm=class extends Xr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new cm,g={},_=t.getContextAttributes(),A=null,R=null,L=[],E=[],v=new At,C=null,z=null,N=new di;N.viewport=new on;let B=new di;B.viewport=new on;let K=[N,B],P=new vu,O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ve=L[ee];return ve===void 0&&(ve=new qo,L[ee]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ee){let ve=L[ee];return ve===void 0&&(ve=new qo,L[ee]=ve),ve.getGripSpace()},this.getHand=function(ee){let ve=L[ee];return ve===void 0&&(ve=new qo,L[ee]=ve),ve.getHandSpace()};function $(ee){let ve=E.indexOf(ee.inputSource);if(ve===-1)return;let ke=L[ve];ke!==void 0&&(ke.update(ee.inputSource,ee.frame,c||a),ke.dispatchEvent({type:ee.type,data:ee.inputSource}))}function q(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",ie);for(let ee=0;ee<L.length;ee++){let ve=E[ee];ve!==null&&(E[ee]=null,L[ee].disconnect(ve))}O=null,W=null,m.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(A),d=null,h=null,f=null,r=null,R=null,at.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(v.width,v.height,!1),z!==null){let ee=z.camera;ee.fov=z.fov,ee.zoom=z.zoom,ee.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",q),r.addEventListener("inputsourceschange",ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,Ce=null,fe=null;_.depth&&(fe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=_.stencil?es:qr,Ce=_.stencil?Ua:Sr);let nt={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(nt),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),R=new Fi(h.textureWidth,h.textureHeight,{format:Bi,type:zi,depthTexture:new _s(h.textureWidth,h.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ke={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ke),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),R=new Fi(d.framebufferWidth,d.framebufferHeight,{format:Bi,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),at.setContext(r),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(ee){for(let ve=0;ve<ee.removed.length;ve++){let ke=ee.removed[ve],Ce=E.indexOf(ke);Ce>=0&&(E[Ce]=null,L[Ce].disconnect(ke))}for(let ve=0;ve<ee.added.length;ve++){let ke=ee.added[ve],Ce=E.indexOf(ke);if(Ce===-1){for(let nt=0;nt<L.length;nt++)if(nt>=E.length){E.push(ke),Ce=nt;break}else if(E[nt]===null){E[nt]=ke,Ce=nt;break}if(Ce===-1)break}let fe=L[Ce];fe&&fe.connect(ke)}}function G(ee,ve){ve===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ve.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let ve=ee.near,ke=ee.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(ke=m.depthFar)),P.near=B.near=N.near=ve,P.far=B.far=N.far=ke,(O!==P.near||W!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,W=P.far),P.layers.mask=ee.layers.mask|6,N.layers.mask=P.layers.mask&-5,B.layers.mask=P.layers.mask&-3;let Ce=ee.parent,fe=P.cameras;G(P,Ce);for(let nt=0;nt<fe.length;nt++)G(fe[nt],Ce);P.projectionMatrix.copy(N.projectionMatrix),P.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&ee.isPerspectiveCamera&&(z={camera:ee,fov:ee.fov,zoom:ee.zoom}),oe(ee,P,Ce)};function oe(ee,ve,ke){ke===null?ee.matrix.copy(ve.matrixWorld):(ee.matrix.copy(ke.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ve.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ve.projectionMatrix),ee.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=jh*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(ee){return g[ee]};let ge=null;function Ae(ee,ve){if(u=ve.getViewerPose(c||a),p=ve,u!==null){let ke=u.views;d!==null&&(e.setRenderTargetFramebuffer(R,d.framebuffer),e.setRenderTarget(R));let Ce=!1;ke.length!==P.cameras.length&&(P.cameras.length=0,Ce=!0);for(let je=0;je<ke.length;je++){let Gt=ke[je],en=null;if(d!==null)en=d.getViewport(Gt);else{let Yn=f.getViewSubImage(h,Gt);en=Yn.viewport,je===0&&(e.setRenderTargetTextures(R,Yn.colorTexture,Yn.depthStencilTexture),e.setRenderTarget(R))}let Dt=K[je];Dt===void 0&&(Dt=new di,Dt.layers.enable(je),Dt.viewport=new on,K[je]=Dt),Dt.matrix.fromArray(Gt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Gt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(en.x,en.y,en.width,en.height),je===0&&(P.matrix.copy(Dt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ce===!0&&P.cameras.push(Dt)}let fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let je=f.getDepthInformation(ke[0]);je&&je.isValid&&je.texture&&m.init(je,r.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let je=0;je<ke.length;je++){let Gt=ke[je].camera;if(Gt){let en=g[Gt];en||(en=new tc,g[Gt]=en);let Dt=f.getCameraImage(Gt);en.sourceTexture=Dt}}}}for(let ke=0;ke<L.length;ke++){let Ce=E[ke],fe=L[ke];Ce!==null&&fe!==void 0&&fe.update(Ce,ve,c||a)}ge&&ge(ee,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),p=null}let at=new $1;at.setAnimationLoop(Ae),this.setAnimationLoop=function(ee){ge=ee},this.dispose=function(){}}},u3=new St,av=new ct;av.set(-1,0,0,0,1,0,0,0,1);function f3(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,qp(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,_,A,R){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,R)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===pi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===pi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),A=_.envMap,R=_.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(u3.makeRotationFromEuler(R)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(av),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function d3(n,e,t,i){let r={},s={};function a(_,A){let R=A.program;i.uniformBlockBinding(_,R,r[_.id])}function o(_,A){let R=r[_.id];R===void 0&&(p(_),R=l(_),r[_.id]=R,_.addEventListener("dispose",m));let L=A.program;i.updateUBOMapping(_,L);let E=e.render.frame;s[_.id]!==E&&(c(_),s[_.id]=E)}function l(_){let A=n.createBuffer(),R=_.__size,L=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,R,L),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(_){let A=r[_.id],R=_.uniforms,L=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let E=0,v=R.length;E<v;E++){let C=R[E];if(Array.isArray(C))for(let z=0,N=C.length;z<N;z++)u(C[z],E,z,L);else u(C,E,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,A,R,L){if(h(_,A,R,L)===!0){let E=_.__offset,v=_.value;if(Array.isArray(v)){let C=0;for(let z=0;z<v.length;z++){let N=v[z],B=x(N,!0);f(N,_.__data,C),C+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,_.__data)}}function f(_,A,R){typeof _=="number"||typeof _=="boolean"?A[R]=_:_.isMatrix3?(A[R]=_.elements[0],A[R+1]=_.elements[1],A[R+2]=_.elements[2],A[R+3]=0,A[R+4]=_.elements[3],A[R+5]=_.elements[4],A[R+6]=_.elements[5],A[R+7]=0,A[R+8]=_.elements[6],A[R+9]=_.elements[7],A[R+10]=_.elements[8],A[R+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-R),R):_.toArray(A,R)}function h(_,A,R,L){let E=_.value,v=A+"_"+R;if(Array.isArray(E)){L[v]===void 0&&(L[v]=[]);let C=L[v],z=!1;for(let N=0;N<E.length;N++)d(E[N],C,N)===!0&&(z=!0);return z}return d(E,L,v)}function d(_,A,R){if(A[R]===void 0)return typeof _=="number"||typeof _=="boolean"?A[R]=_:ArrayBuffer.isView(_)?A[R]=_.slice():A[R]=_.clone(),!0;{let L=A[R];if(typeof _=="number"||typeof _=="boolean"){if(L!==_)return A[R]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(L.equals(_)===!1)return L.copy(_),!0}}return!1}function p(_){let A=_.uniforms,R=0,L=16;for(let v=0,C=A.length;v<C;v++){let z=Array.isArray(A[v])?A[v]:[A[v]];for(let N=0,B=z.length;N<B;N++){let K=z[N],P=Array.isArray(K.value)?K.value:[K.value],O=Array.isArray(A[v])||Array.isArray(K.value),W=R;for(let q=0,ie=P.length;q<ie;q++){let G=P[q],oe=x(G,O),ge=R%L,Ae=ge%oe.boundary,at=ge+Ae;R+=Ae,at!==0&&L-at<oe.storage&&(R+=L-at),q===0&&(W=R),R+=oe.storage}let $=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new $((R-W)/Float32Array.BYTES_PER_ELEMENT),K.__offset=W}}let E=R%L;return E>0&&(R+=L-E),_.__size=R,_.__cache={},this}function x(_,A){let R={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(R.boundary=4,R.storage=4):_.isVector2?(R.boundary=8,R.storage=8):_.isVector3||_.isColor?(R.boundary=16,R.storage=12):_.isVector4?(R.boundary=16,R.storage=16):_.isMatrix3?(R.boundary=16,R.storage=48):_.isMatrix4?(R.boundary=16,R.storage=64):_.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(R.boundary=16,R.storage=_.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function m(_){let A=_.target;A.removeEventListener("dispose",m),n.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function g(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:g}}var p3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function m3(){return ts===null&&(ts=new Yo(p3,16,16,Qs,Mr),ts.name="DFG_LUT",ts.minFilter=$n,ts.magFilter=$n,ts.wrapS=Gr,ts.wrapT=Gr,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var cf=class{constructor(e={}){let{canvas:t=b1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=zi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Tu,Mu,Su]),g=new Set([zi,Sr,Ko,Ua,bu,wu]),_=new Uint32Array(4),A=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,E=null,v=[],C=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,B=!1,K=null,P=null,O=null,W=null;this._outputColorSpace=ki;let $=0,q=0,ie=null,G=-1,oe=null,ge=new on,Ae=new on,at=null,ee=new Ht(0),ve=0,ke=t.width,Ce=t.height,fe=1,nt=null,yn=null,je=new on(0,0,ke,Ce),Gt=new on(0,0,ke,Ce),en=!1,Dt=new La,Yn=new iu,_n=!1,Ji=!1,un=new St,mr=new H,Zn=new on,Di={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$i=!1;function Ki(){return ie===null?fe:1}let V=i;function Qi(w,F){return t.getContext(w,F)}let fn,dn,we,Un,rt,pt,I,y,Y,ce,le,xe,Se,re,se,ye,ze,D,te,he,de,Ee,Pe;try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",bt,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Le,!1),V===null){let F="webgl2";if(V=Qi(F,w),V===null)throw Qi(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(w){throw t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),it("WebGLRenderer: "+w.message),w}function st(){fn=new AS(V),fn.init(),de=new l3(V,fn),dn=new mS(V,fn,e,de),we=new a3(V,fn),dn.reversedDepthBuffer&&h&&we.buffers.depth.setReversed(!0),P=V.createFramebuffer(),O=V.createFramebuffer(),W=V.createFramebuffer(),Un=new CS(V),rt=new XM,pt=new o3(V,fn,we,rt,dn,de,Un),I=new TS(N),y=new Rb(V),Ee=new dS(V,y),Y=new ES(V,y,Un,Ee),ce=new PS(V,Y,y,Ee,Un),D=new IS(V,dn,pt),se=new gS(rt),le=new qM(N,I,fn,dn,Ee,se),xe=new f3(N,rt),Se=new ZM,re=new e3(fn),ze=new fS(N,I,we,ce,p,l),ye=new s3(N,ce,dn),Pe=new d3(V,Un,dn,we),te=new pS(V,fn,Un),he=new RS(V,fn,Un),Un.programs=le.programs,N.capabilities=dn,N.extensions=fn,N.properties=rt,N.renderLists=Se,N.shadowMap=ye,N.state=we,N.info=Un}x!==zi&&(z=new DS(x,t.width,t.height,o,r,s));let ue=new hm(N,V);this.xr=ue,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=fn.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=fn.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(w){w===void 0||w===fe||(fe=w,this.setSize(ke,Ce,!1))},this.getSize=function(w){return w.set(ke,Ce)},this.setSize=function(w,F,Q=!0){if(ue.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=w,Ce=F,t.width=Math.floor(w*fe),t.height=Math.floor(F*fe),Q===!0&&(t.style.width=w+"px",t.style.height=F+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(ke*fe,Ce*fe).floor()},this.setDrawingBufferSize=function(w,F,Q){ke=w,Ce=F,fe=Q,t.width=Math.floor(w*Q),t.height=Math.floor(F*Q),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(x===zi){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ge)},this.getViewport=function(w){return w.copy(je)},this.setViewport=function(w,F,Q,Z){w.isVector4?je.set(w.x,w.y,w.z,w.w):je.set(w,F,Q,Z),we.viewport(ge.copy(je).multiplyScalar(Ki()).round())},this.getScissor=function(w){return w.copy(Gt)},this.setScissor=function(w,F,Q,Z){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,F,Q,Z),we.scissor(Ae.copy(Gt).multiplyScalar(Ki()).round())},this.getScissorTest=function(){return en},this.setScissorTest=function(w){we.setScissorTest(en=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){yn=w},this.getClearColor=function(w){return w.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,Q=!0){let Z=0;if(w){let J=!1;if(ie!==null){let Me=ie.texture.format;J=m.has(Me)}if(J){let Me=ie.texture.type,Ge=g.has(Me),Te=ze.getClearColor(),Ue=ze.getClearAlpha(),Ke=Te.r,ot=Te.g,Nt=Te.b;Ge?(_[0]=Ke,_[1]=ot,_[2]=Nt,_[3]=Ue,V.clearBufferuiv(V.COLOR,0,_)):(A[0]=Ke,A[1]=ot,A[2]=Nt,A[3]=Ue,V.clearBufferiv(V.COLOR,0,A))}else Z|=V.COLOR_BUFFER_BIT}F&&(Z|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),K=w},this.dispose=function(){t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),z!==null&&z.dispose(),ze.dispose(),Se.dispose(),re.dispose(),pt.dispose(),rt.dispose(),I.dispose(),ce.dispose(),Y.dispose(),Ee.dispose(),Pe.dispose(),le.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",sg),ue.removeEventListener("sessionend",ag),ba.stop()};function bt(w){w.preventDefault(),Gp("WebGLRenderer: Context Lost."),B=!0}function Ye(){Gp("WebGLRenderer: Context Restored."),B=!1;let w=Un.autoReset,F=ye.enabled,Q=ye.autoUpdate,Z=ye.needsUpdate,J=ye.type;st(),Un.autoReset=w,ye.enabled=F,ye.autoUpdate=Q,ye.needsUpdate=Z,ye.type=J}function Le(w){it("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function wt(w){let F=w.target;F.removeEventListener("dispose",wt),Cn(F)}function Cn(w){gr(w),rt.remove(w)}function gr(w){let F=rt.get(w).programs;F!==void 0&&(F.forEach(function(Q){le.releaseProgram(Q)}),(w.isShaderMaterial||w.isNodeMaterial)&&le.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,Q,Z,J,Me){F===null&&(F=Di);let Ge=J.isMesh&&J.matrixWorld.determinantAffine()<0,Te=O_(w,F,Q,Z,J);we.setMaterial(Z,Ge);let Ue=Q.index,Ke=1;if(Z.wireframe===!0){if(Ue=Y.getWireframeAttribute(Q),Ue===void 0)return;Ke=2}let ot=Q.drawRange,Nt=Q.attributes.position,Xe=ot.start*Ke,Ct=(ot.start+ot.count)*Ke;Me!==null&&(Xe=Math.max(Xe,Me.start*Ke),Ct=Math.min(Ct,(Me.start+Me.count)*Ke)),Ue!==null?(Xe=Math.max(Xe,0),Ct=Math.min(Ct,Ue.count)):Nt!=null&&(Xe=Math.max(Xe,0),Ct=Math.min(Ct,Nt.count));let bn=Ct-Xe;if(bn<0||bn===1/0)return;Ee.setup(J,Z,Te,Q,Ue);let rn,tn=te;if(Ue!==null&&(rn=y.get(Ue),tn=he,tn.setIndex(rn)),J.isMesh)Z.wireframe===!0?(we.setLineWidth(Z.wireframeLinewidth*Ki()),tn.setMode(V.LINES)):tn.setMode(V.TRIANGLES);else if(J.isLine){let ri=Z.linewidth;ri===void 0&&(ri=1),we.setLineWidth(ri*Ki()),J.isLineSegments?tn.setMode(V.LINES):J.isLineLoop?tn.setMode(V.LINE_LOOP):tn.setMode(V.LINE_STRIP)}else J.isPoints?tn.setMode(V.POINTS):J.isSprite&&tn.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(fn.get("WEBGL_multi_draw"))tn.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let ri=J._multiDrawStarts,We=J._multiDrawCounts,fi=J._multiDrawCount,qt=Ue?y.get(Ue).bytesPerElement:1,wa=rt.get(Z).currentProgram.getUniforms();for(let si=0;si<fi;si++)wa.setValue(V,"_gl_DrawID",si),tn.render(ri[si]/qt,We[si])}else if(J.isInstancedMesh)tn.renderInstances(Xe,bn,J.count);else if(Q.isInstancedBufferGeometry){let ri=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,We=Math.min(Q.instanceCount,ri);tn.renderInstances(Xe,bn,We)}else tn.render(Xe,bn)};function rg(w,F,Q,Z){K!==null&&w.isNodeMaterial&&K.setObject(Z,w),_n===!0&&se.setState(w,Q,!1),w.transparent===!0&&w.side===li&&w.forceSinglePass===!1?(w.side=pi,w.needsUpdate=!0,Ol(w,F,Z),w.side=$s,w.needsUpdate=!0,Ol(w,F,Z),w.side=li):Ol(w,F,Z)}this.compile=function(w,F,Q=null){Q===null&&(Q=w),K!==null&&K.renderStart(w,F,Q),E=re.get(Q),E.init(F),C.push(E),Q.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),w!==Q&&w.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),E.setupLights(),K!==null&&K.updateLights(E.state.lightsArray),Ji=this.localClippingEnabled,_n=se.init(this.clippingPlanes,Ji),_n===!0&&se.setGlobalState(this.clippingPlanes,F),K!==null&&ye.render(E.state.shadowsArray,Q,F);let Z=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Me=J.material;if(Me)if(Array.isArray(Me))for(let Ge=0;Ge<Me.length;Ge++){let Te=Me[Ge];rg(Te,Q,F,J),Z.add(Te)}else rg(Me,Q,F,J),Z.add(Me)}),E=C.pop(),K!==null&&K.renderEnd(),Z},this.compileAsync=function(w,F,Q=null){let Z=this.compile(w,F,Q);return new Promise(J=>{function Me(){if(Z.forEach(function(Ge){let Ue=rt.get(Ge).currentProgram;(Ue===void 0||Ue.isReady())&&Z.delete(Ge)}),Z.size===0){J(w);return}setTimeout(Me,10)}fn.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let zd=null;function k_(w){zd&&zd(w)}function sg(){ba.stop()}function ag(){ba.start()}let ba=new $1;ba.setAnimationLoop(k_),typeof self<"u"&&ba.setContext(self),this.setAnimationLoop=function(w){zd=w,ue.setAnimationLoop(w),w===null?ba.stop():ba.start()},ue.addEventListener("sessionstart",sg),ue.addEventListener("sessionend",ag),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;K!==null&&K.renderStart(w,F);let Q=ue.enabled===!0&&ue.isPresenting===!0,Z=z!==null&&(ie===null||Q)&&z.begin(N,ie);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(F),F=ue.getCamera()),w.isScene===!0&&w.onBeforeRender(N,w,F,ie),E=re.get(w,C.length),E.init(F),E.state.textureUnits=pt.getTextureUnits(),C.push(E),un.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Yn.setFromArrayCamera(F):Dt.setFromProjectionMatrix(un,er,F.reversedDepth),Ji=this.localClippingEnabled,_n=se.init(this.clippingPlanes,Ji),L=Se.get(w,v.length),L.init(),v.push(L),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ge=N.xr.getDepthSensingMesh();Ge!==null&&Bd(Ge,F,-1/0,N.sortObjects)}Bd(w,F,0,N.sortObjects),L.finish(),K!==null&&K.updateLights(E.state.lightsArray),N.sortObjects===!0&&L.sort(nt,yn),$i=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,$i&&ze.addToRenderList(L,w),this.info.autoReset===!0&&this.info.reset(),_n===!0&&se.beginShadows();let J=E.state.shadowsArray;if(ye.render(J,w,F),_n===!0&&se.endShadows(),(Z&&z.hasRenderPass())===!1){let Ge=L.opaque,Te=L.transmissive;if(E.setupLights(),F.isArrayCamera){let Ue=F.cameras;if(Te.length>0)for(let Ke=0,ot=Ue.length;Ke<ot;Ke++){let Nt=Ue[Ke];lg(Ge,Te,w,Nt)}$i&&ze.render(w);for(let Ke=0,ot=Ue.length;Ke<ot;Ke++){let Nt=Ue[Ke];og(L,w,Nt,Nt.viewport)}}else Te.length>0&&lg(Ge,Te,w,F),$i&&ze.render(w),og(L,w,F)}ie!==null&&q===0&&(pt.updateMultisampleRenderTarget(ie),pt.updateRenderTargetMipmap(ie)),Z&&z.end(N),w.isScene===!0&&w.onAfterRender(N,w,F),Ee.resetDefaultState(),G=-1,oe=null,C.pop(),C.length>0?(E=C[C.length-1],pt.setTextureUnits(E.state.textureUnits),_n===!0&&se.setGlobalState(N.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?L=v[v.length-1]:L=null,K!==null&&K.renderEnd()};function Bd(w,F,Q,Z){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ge=F.isArrayCamera?Yn:Dt;if(!w.frustumCulled||w.intersectsFrustum(Ge)){Z&&Zn.setFromMatrixPosition(w.matrixWorld).applyMatrix4(un);let Te=ce.update(w),Ue=w.material;Ue.visible&&L.push(w,Te,Ue,Q,Zn.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Ge=F.isArrayCamera?Yn:Dt;if(!w.frustumCulled||w.intersectsFrustum(Ge)){let Te=ce.update(w),Ue=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Zn.copy(w.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Zn.copy(Te.boundingSphere.center)),Zn.applyMatrix4(w.matrixWorld).applyMatrix4(un)),Array.isArray(Ue)){let Ke=Te.groups;for(let ot=0,Nt=Ke.length;ot<Nt;ot++){let Xe=Ke[ot],Ct=Ue[Xe.materialIndex];Ct&&Ct.visible&&L.push(w,Te,Ct,Q,Zn.z,Xe,F)}}else Ue.visible&&L.push(w,Te,Ue,Q,Zn.z,null,F)}}}let Me=w.children;for(let Ge=0,Te=Me.length;Ge<Te;Ge++)Bd(Me[Ge],F,Q,Z)}function og(w,F,Q,Z){let{opaque:J,transmissive:Me,transparent:Ge}=w;E.setupLightsView(Q),_n===!0&&se.setGlobalState(N.clippingPlanes,Q),Z&&we.viewport(ge.copy(Z)),J.length>0&&mh(J,F,Q),Me.length>0&&mh(Me,F,Q),Ge.length>0&&mh(Ge,F,Q),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function lg(w,F,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){let Xe=fn.has("EXT_color_buffer_half_float")||fn.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new Fi(1,1,{generateMipmaps:!0,type:Xe?Mr:zi,minFilter:jr,samples:Math.max(4,dn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let Me=E.state.transmissionRenderTarget[Z.id],Ge=Z.viewport||ge;Me.setSize(Ge.z*N.transmissionResolutionScale,Ge.w*N.transmissionResolutionScale);let Te=N.getRenderTarget(),Ue=N.getActiveCubeFace(),Ke=N.getActiveMipmapLevel();N.setRenderTarget(Me),N.getClearColor(ee),ve=N.getClearAlpha(),ve<1&&N.setClearColor(16777215,.5),N.clear(),$i&&ze.render(Q);let ot=N.toneMapping;N.toneMapping=Qr;let Nt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),_n===!0&&se.setGlobalState(N.clippingPlanes,Z),mh(w,Q,Z),pt.updateMultisampleRenderTarget(Me),pt.updateRenderTargetMipmap(Me),fn.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ct=0,bn=F.length;Ct<bn;Ct++){let rn=F[Ct],{object:tn,geometry:ri,material:We,group:fi}=rn;if(We.side===li&&tn.layers.test(Z.layers)){let qt=We.side;We.side=pi,We.needsUpdate=!0,cg(tn,Q,Z,ri,We,fi),We.side=qt,We.needsUpdate=!0,Xe=!0}}Xe===!0&&(pt.updateMultisampleRenderTarget(Me),pt.updateRenderTargetMipmap(Me))}N.setRenderTarget(Te,Ue,Ke),N.setClearColor(ee,ve),Nt!==void 0&&(Z.viewport=Nt),N.toneMapping=ot}function mh(w,F,Q){let Z=F.isScene===!0?F.overrideMaterial:null;for(let J=0,Me=w.length;J<Me;J++){let Ge=w[J],{object:Te,geometry:Ue,group:Ke}=Ge,ot=Ge.material;ot.allowOverride===!0&&Z!==null&&(ot=Z),Te.layers.test(Q.layers)&&cg(Te,F,Q,Ue,ot,Ke)}}function cg(w,F,Q,Z,J,Me){K!==null&&J.isNodeMaterial&&K.setObject(w,J),w.onBeforeRender(N,F,Q,Z,J,Me),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(N,F,Q,Z,w,Me),J.transparent===!0&&J.side===li&&J.forceSinglePass===!1?(J.side=pi,J.needsUpdate=!0,N.renderBufferDirect(Q,F,Z,J,w,Me),J.side=$s,J.needsUpdate=!0,N.renderBufferDirect(Q,F,Z,J,w,Me),J.side=li):N.renderBufferDirect(Q,F,Z,J,w,Me),w.onAfterRender(N,F,Q,Z,J,Me)}function hg(w){let F=0;for(let Q of w)Q.texture!==null&&F++;return F}function Ol(w,F,Q){F.isScene!==!0&&(F=Di);let Z=rt.get(w),J=E.state.lights,Me=E.state.shadowsArray,Ge=J.state.version,Te=le.getParameters(w,J.state,Me,F,Q,E.state.lightProbeGridArray),Ue=le.getProgramCacheKey(Te),Ke=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,Z.fog=F.fog;let ot=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=I.get(w.envMap||Z.environment,ot),Z.envMapRotation=Z.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ke===void 0&&(w.addEventListener("dispose",wt),Ke=new Map,Z.programs=Ke,Z.programVariants=new Map);let Nt=Ke.get(Ue);if(Nt!==void 0){if(Z.currentProgram===Nt&&Z.lightsStateVersion===Ge)return fg(w,Te),Nt}else Te.uniforms=le.getUniforms(w),K!==null&&w.isNodeMaterial&&K.build(w,Q,Te),w.onBeforeCompile(Te,N),Nt=le.acquireProgram(Te,Ue),Ke.set(Ue,Nt),Z.uniforms=Te.uniforms;let Xe=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xe.clippingPlanes=se.uniform),fg(w,Te),Z.needsLights=B_(w),Z.lightsStateVersion=Ge,Z.needsLights&&(Xe.ambientLightColor.value=J.state.ambient,Xe.sunLights.value=J.state.sun,Xe.sunLightShadows.value=J.state.sunShadow,Xe.directionalLights.value=J.state.directional,Xe.directionalLightShadows.value=J.state.directionalShadow,Xe.spotLights.value=J.state.spot,Xe.spotLightShadows.value=J.state.spotShadow,Xe.rectAreaLights.value=J.state.rectArea,Xe.ltc_1.value=J.state.rectAreaLTC1,Xe.ltc_2.value=J.state.rectAreaLTC2,Xe.pointLights.value=J.state.point,Xe.pointLightShadows.value=J.state.pointShadow,Xe.hemisphereLights.value=J.state.hemi,Xe.sunShadowMatrix.value=J.state.sunShadowMatrix,Xe.sunShadowCascade.value=J.state.sunShadowCascade,Xe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Xe.spotLightMatrix.value=J.state.spotLightMatrix,Xe.spotLightMap.value=J.state.spotLightMap,Xe.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=hg(E.state.lightProbeGridArray),Z.currentProgram=Nt,Z.uniformsList=null,Nt}function F_(w,F,Q,Z,J){let Me=rt.get(w),Ge=Me.currentProgram.id+","+Z+","+J,Te=Me.programVariants.get(Ge);return Te===void 0?(Te=Ol(w,F,Q),Me.programVariants.set(Ge,Te)):(Me.currentProgram=Te,Me.uniformsList=null,Me.outputColorSpace=Z,Me.toneMapping=J),Te}function ug(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Qo.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function fg(w,F){let Q=rt.get(w);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function O_(w,F,Q,Z,J){F.isScene!==!0&&(F=Di),pt.resetTextureUnits();let Me=F.fog,Ge=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?F.environment:null,Te=ie===null?N.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:It.workingColorSpace,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ke=I.get(Z.envMap||Ge,Ue),ot=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Nt=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xe=!!Q.morphAttributes.position,Ct=!!Q.morphAttributes.normal,bn=!!Q.morphAttributes.color,rn=Qr;Z.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(rn=N.toneMapping);let tn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ri=tn!==void 0?tn.length:0,We=rt.get(Z),fi=E.state.lights;if(_n===!0&&(Ji===!0||w!==oe)){let sn=w===oe&&Z.id===G;se.setState(Z,w,sn)}let qt=!1,wa=!1;Z.version===We.__version?We.needsLights&&We.lightsStateVersion!==fi.state.version||J.isBatchedMesh&&We.batching===!1||!J.isBatchedMesh&&We.batching===!0||J.isBatchedMesh&&We.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&We.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&We.instancing===!1||!J.isInstancedMesh&&We.instancing===!0||J.isSkinnedMesh&&We.skinning===!1||!J.isSkinnedMesh&&We.skinning===!0||J.isInstancedMesh&&We.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&We.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&We.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&We.instancingMorph===!1&&J.morphTexture!==null||We.envMap!==Ke||Z.fog===!0&&We.fog!==Me||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==se.numPlanes||We.numIntersection!==se.numIntersection)||We.vertexAlphas!==ot||We.vertexTangents!==Nt||We.morphTargets!==Xe||We.morphNormals!==Ct||We.morphColors!==bn||We.morphTargetsCount!==ri||We.numLightProbeGrids!==hg(E.state.lightProbeGridArray)?qt=!0:(We.outputColorSpace!==Te||We.toneMapping!==rn)&&(wa=!0):(qt=!0,We.__version=Z.version);let si=We.currentProgram;(qt===!0||wa===!0)&&(si=wa===!0?F_(Z,F,J,Te,rn):Ol(Z,F,J),K&&Z.isNodeMaterial&&K.onUpdateProgram(Z,si,We));let gh=!1,Os=!1,Sa=!1,Vt=si.getUniforms(),Vn=We.uniforms;if(we.useProgram(si.program)&&(gh=!0,Os=!0,Sa=!0),Z.id!==G&&(G=Z.id,Os=!0),gh||oe!==w){we.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Vt.setValue(V,"projectionMatrix",w.projectionMatrix),Vt.setValue(V,"viewMatrix",w.matrixWorldInverse);let kn=Vt.map.cameraPosition;kn!==void 0&&kn.setValue(V,mr.setFromMatrixPosition(w.matrixWorld)),dn.logarithmicDepthBuffer&&Vt.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Vt.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),oe!==w&&(oe=w,Os=!0,Sa=!0)}if(We.needsLights&&(fi.state.sunShadowMap.length>0&&Vt.setValue(V,"sunShadowMap",fi.state.sunShadowMap,pt),fi.state.directionalShadowMap.length>0&&Vt.setValue(V,"directionalShadowMap",fi.state.directionalShadowMap,pt),fi.state.spotShadowMap.length>0&&Vt.setValue(V,"spotShadowMap",fi.state.spotShadowMap,pt),fi.state.pointShadowMap.length>0&&Vt.setValue(V,"pointShadowMap",fi.state.pointShadowMap,pt)),J.isSkinnedMesh){Vt.setOptional(V,J,"bindMatrix"),Vt.setOptional(V,J,"bindMatrixInverse");let sn=J.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Vt.setValue(V,"boneTexture",sn.boneTexture,pt))}J.isBatchedMesh&&(Vt.setOptional(V,J,"batchingTexture"),Vt.setValue(V,"batchingTexture",J._matricesTexture,pt),Vt.setOptional(V,J,"batchingIdTexture"),Vt.setValue(V,"batchingIdTexture",J._indirectTexture,pt),Vt.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&Vt.setValue(V,"batchingColorTexture",J._colorsTexture,pt));let vr=Q.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&D.update(J,Q,si),(Os||We.receiveShadow!==J.receiveShadow)&&(We.receiveShadow=J.receiveShadow,Vt.setValue(V,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&F.environment!==null&&(Vn.envMapIntensity.value=F.environmentIntensity),Vn.dfgLUT!==void 0&&(Vn.dfgLUT.value=m3()),Os){if(Vt.setValue(V,"toneMappingExposure",N.toneMappingExposure),We.needsLights&&z_(Vn,Sa),Me&&Z.fog===!0&&xe.refreshFogUniforms(Vn,Me),xe.refreshMaterialUniforms(Vn,Z,fe,Ce,E.state.transmissionRenderTarget[w.id]),We.needsLights&&We.numLightProbeGrids>0){let sn=R,kn=0;for(let Br of E.state.lightProbeGridArray)Br.texture!==null&&(sn.textures[kn]=Br.texture,sn.min[kn]=Br.boundingBox.min,sn.max[kn]=Br.boundingBox.max,sn.resolution[kn]=Br.resolution,sn.intensity[kn]=Br.intensity,kn++);for(let Br in sn)sn[Br].length=kn;Vn.probesSH.value=sn.textures,Vn.probesMin.value=sn.min,Vn.probesMax.value=sn.max,Vn.probesResolution.value=sn.resolution,Vn.probesIntensity.value=sn.intensity}Qo.upload(V,ug(We),Vn,pt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Qo.upload(V,ug(We),Vn,pt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Vt.setValue(V,"center",J.center),Vt.setValue(V,"modelViewMatrix",J.modelViewMatrix),Vt.setValue(V,"normalMatrix",J.normalMatrix),Vt.setValue(V,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let sn=Z.uniformsGroups;for(let kn=0,Br=sn.length;kn<Br;kn++){let pg=sn[kn];Pe.update(pg,si),Pe.bind(pg,si)}}return si}function z_(w,F){w.ambientLightColor.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function B_(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(w,F,Q){let Z=rt.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),rt.get(w.texture).__webglTexture=F,rt.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let Q=rt.get(w);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,Q=0){ie=w,$=F,q=Q;let Z=null,J=!1,Me=!1;if(w){let Te=rt.get(w);if(Te.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(V.FRAMEBUFFER,Te.__webglFramebuffer),ge.copy(w.viewport),Ae.copy(w.scissor),at=w.scissorTest,we.viewport(ge),we.scissor(Ae),we.setScissorTest(at),G=-1;return}else if(Te.__webglFramebuffer===void 0)pt.setupRenderTarget(w);else if(Te.__hasExternalTextures)pt.rebindTextures(w,rt.get(w.texture).__webglTexture,rt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ot=w.depthTexture;if(Te.__boundDepthTexture!==ot){if(ot!==null&&rt.has(ot)&&(w.width!==ot.image.width||w.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(w)}}let Ue=w.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Me=!0);let Ke=rt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ke[F])?Z=Ke[F][Q]:Z=Ke[F],J=!0):w.samples>0&&pt.useMultisampledRTT(w)===!1?Z=rt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ke)?Z=Ke[Q]:Z=Ke,ge.copy(w.viewport),Ae.copy(w.scissor),at=w.scissorTest}else ge.copy(je).multiplyScalar(fe).round(),Ae.copy(Gt).multiplyScalar(fe).round(),at=en;if(Q!==0&&(Z=P),we.bindFramebuffer(V.FRAMEBUFFER,Z)&&we.drawBuffers(w,Z),we.viewport(ge),we.scissor(Ae),we.setScissorTest(at),J){let Te=rt.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te.__webglTexture,Q)}else if(Me){let Te=F;for(let Ue=0;Ue<w.textures.length;Ue++){let Ke=rt.get(w.textures[Ue]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ue,Ke.__webglTexture,Q,Te)}}else if(w!==null&&Q!==0){let Te=rt.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Te.__webglTexture,Q)}G=-1};function dg(w){let F=rt.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=dn.textureFormatReadable(w.format),F.__typeReadable=dn.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,Q,Z,J,Me,Ge,Te=0){if(!(w&&w.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Ke=we.getBoundFramebuffer(V.READ_FRAMEBUFFER);we.bindFramebuffer(V.READ_FRAMEBUFFER,Ue);try{let ot=w.textures[Te],Nt=ot.format,Xe=ot.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Te);let Ct=dg(ot);if(Ct.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-Z&&Q>=0&&Q<=w.height-J&&V.readPixels(F,Q,Z,J,de.convert(Nt),de.convert(Xe),Me)}finally{we.bindFramebuffer(V.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(w,F,Q,Z,J,Me,Ge,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(F>=0&&F<=w.width-Z&&Q>=0&&Q<=w.height-J){let Ke=we.getBoundFramebuffer(V.READ_FRAMEBUFFER);we.bindFramebuffer(V.READ_FRAMEBUFFER,Ue);let ot=w.textures[Te],Nt=ot.format,Xe=ot.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Te);let Ct=dg(ot);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bn=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,bn),V.bufferData(V.PIXEL_PACK_BUFFER,Me.byteLength,V.STREAM_READ),V.readPixels(F,Q,Z,J,de.convert(Nt),de.convert(Xe),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),we.bindFramebuffer(V.READ_FRAMEBUFFER,Ke);let rn=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await S1(V,rn,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,bn),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Me),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(bn),V.deleteSync(rn),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,Q=0){let Z=Math.pow(2,-Q),J=Math.floor(w.image.width*Z),Me=Math.floor(w.image.height*Z),Ge=F!==null?F.x:0,Te=F!==null?F.y:0;pt.setTexture2D(w,0),we.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,Ge,Te,J,Me),we.unbindTexture()},this.copyTextureToTexture=function(w,F,Q=null,Z=null,J=0,Me=0){let Ge,Te,Ue,Ke,ot,Nt,Xe,Ct,bn,rn=w.isCompressedTexture?w.mipmaps[Me]:w.image;if(Q!==null)Ge=Q.max.x-Q.min.x,Te=Q.max.y-Q.min.y,Ue=Q.isBox3?Q.max.z-Q.min.z:1,Ke=Q.min.x,ot=Q.min.y,Nt=Q.isBox3?Q.min.z:0;else{let Vt=Math.pow(2,-J);Ge=Math.floor(w.width*Vt),Te=Math.floor(w.height*Vt),w.isDataArrayTexture?Ue=rn.depth:w.isData3DTexture?Ue=Math.floor(rn.depth*Vt):Ue=1,Ke=0,ot=0,Nt=0}Z!==null?(Xe=Z.x,Ct=Z.y,bn=Z.z):(Xe=0,Ct=0,bn=0);let tn=de.convert(F.format),ri=de.convert(F.type),We;F.isData3DTexture?(pt.setTexture3D(F,0),We=V.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(pt.setTexture2DArray(F,0),We=V.TEXTURE_2D_ARRAY):(pt.setTexture2D(F,0),We=V.TEXTURE_2D),we.activeTexture(V.TEXTURE0),we.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,F.flipY),we.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),we.pixelStorei(V.UNPACK_ALIGNMENT,F.unpackAlignment);let fi=we.getParameter(V.UNPACK_ROW_LENGTH),qt=we.getParameter(V.UNPACK_IMAGE_HEIGHT),wa=we.getParameter(V.UNPACK_SKIP_PIXELS),si=we.getParameter(V.UNPACK_SKIP_ROWS),gh=we.getParameter(V.UNPACK_SKIP_IMAGES);we.pixelStorei(V.UNPACK_ROW_LENGTH,rn.width),we.pixelStorei(V.UNPACK_IMAGE_HEIGHT,rn.height),we.pixelStorei(V.UNPACK_SKIP_PIXELS,Ke),we.pixelStorei(V.UNPACK_SKIP_ROWS,ot),we.pixelStorei(V.UNPACK_SKIP_IMAGES,Nt);let Os=w.isDataArrayTexture||w.isData3DTexture,Sa=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Vt=rt.get(w),Vn=rt.get(F),vr=rt.get(Vt.__renderTarget),sn=rt.get(Vn.__renderTarget);we.bindFramebuffer(V.READ_FRAMEBUFFER,vr.__webglFramebuffer),we.bindFramebuffer(V.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let kn=0;kn<Ue;kn++)Os&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rt.get(w).__webglTexture,J,Nt+kn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rt.get(F).__webglTexture,Me,bn+kn)),V.blitFramebuffer(Ke,ot,Ke+Ge,ot+Te,Xe,Ct,Xe+Ge,Ct+Te,V.DEPTH_BUFFER_BIT,V.NEAREST);we.bindFramebuffer(V.READ_FRAMEBUFFER,null),we.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||rt.has(w)){let Vt=rt.get(w),Vn=rt.get(F);we.bindFramebuffer(V.READ_FRAMEBUFFER,O),we.bindFramebuffer(V.DRAW_FRAMEBUFFER,W);for(let vr=0;vr<Ue;vr++)Os?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Vt.__webglTexture,J,Nt+vr):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Vt.__webglTexture,J),Sa?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Vn.__webglTexture,Me,bn+vr):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Vn.__webglTexture,Me),J!==0?V.blitFramebuffer(Ke,ot,Ke+Ge,ot+Te,Xe,Ct,Xe+Ge,Ct+Te,V.COLOR_BUFFER_BIT,V.NEAREST):Sa?V.copyTexSubImage3D(We,Me,Xe,Ct,bn+vr,Ke,ot,Ge,Te):V.copyTexSubImage2D(We,Me,Xe,Ct,Ke,ot,Ge,Te);we.bindFramebuffer(V.READ_FRAMEBUFFER,null),we.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Sa?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(We,Me,Xe,Ct,bn,Ge,Te,Ue,tn,ri,rn.data):F.isCompressedArrayTexture?V.compressedTexSubImage3D(We,Me,Xe,Ct,bn,rn.width,rn.height,Ue,tn,rn.data):V.texSubImage3D(We,Me,Xe,Ct,bn,Ge,Te,Ue,tn,ri,rn):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Me,Xe,Ct,Ge,Te,tn,ri,rn.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Me,Xe,Ct,rn.width,rn.height,tn,rn.data):V.texSubImage2D(V.TEXTURE_2D,Me,Xe,Ct,Ge,Te,tn,ri,rn);we.pixelStorei(V.UNPACK_ROW_LENGTH,fi),we.pixelStorei(V.UNPACK_IMAGE_HEIGHT,qt),we.pixelStorei(V.UNPACK_SKIP_PIXELS,wa),we.pixelStorei(V.UNPACK_SKIP_ROWS,si),we.pixelStorei(V.UNPACK_SKIP_IMAGES,gh),Me===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&V.generateMipmap(We),we.unbindTexture()},this.initRenderTarget=function(w){rt.get(w).__webglFramebuffer===void 0&&pt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?pt.setTextureCube(w,0):w.isData3DTexture?pt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?pt.setTexture2DArray(w,0):pt.setTexture2D(w,0),we.unbindTexture()},this.resetState=function(){$=0,q=0,ie=null,we.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var Vi=Uint8Array,tl=Uint16Array,g3=Int32Array,ov=new Vi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),lv=new Vi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),v3=new Vi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),cv=function(n,e){for(var t=new tl(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new g3(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},hv=cv(ov,2),uv=hv.b,x3=hv.r;uv[28]=258,x3[258]=28;var fv=cv(lv,0),y3=fv.b,e4=fv.r,dm=new tl(32768);for(Xt=0;Xt<32768;++Xt)Ss=(Xt&43690)>>1|(Xt&21845)<<1,Ss=(Ss&52428)>>2|(Ss&13107)<<2,Ss=(Ss&61680)>>4|(Ss&3855)<<4,dm[Xt]=((Ss&65280)>>8|(Ss&255)<<8)>>1;var Ss,Xt,yc=(function(n,e,t){for(var i=n.length,r=0,s=new tl(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new tl(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new tl(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=e-n[r],f=a[n[r]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[dm[f]>>l]=c}else for(o=new tl(i),r=0;r<i;++r)n[r]&&(o[r]=dm[a[n[r]-1]++]>>15-n[r]);return o}),_c=new Vi(288);for(Xt=0;Xt<144;++Xt)_c[Xt]=8;var Xt;for(Xt=144;Xt<256;++Xt)_c[Xt]=9;var Xt;for(Xt=256;Xt<280;++Xt)_c[Xt]=7;var Xt;for(Xt=280;Xt<288;++Xt)_c[Xt]=8;var Xt,dv=new Vi(32);for(Xt=0;Xt<32;++Xt)dv[Xt]=5;var Xt;var _3=yc(_c,9,1);var b3=yc(dv,5,1),um=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Tr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},fm=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},w3=function(n){return(n+7)/8|0},S3=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Vi(n.subarray(e,t))};var M3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ar=function(n,e,t){var i=new Error(e||M3[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Ar),!t)throw i;return i},T3=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Vi(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Vi(r*3));var c=function(je){var Gt=t.length;if(je>Gt){var en=new Vi(Math.max(Gt*2,je));en.set(t),t=en}},u=e.f||0,f=e.p||0,h=e.b||0,d=e.l,p=e.d,x=e.m,m=e.n,g=r*8;do{if(!d){u=Tr(n,f,1);var _=Tr(n,f+1,3);if(f+=3,_)if(_==1)d=_3,p=b3,x=9,m=5;else if(_==2){var E=Tr(n,f,31)+257,v=Tr(n,f+10,15)+4,C=E+Tr(n,f+5,31)+1;f+=14;for(var z=new Vi(C),N=new Vi(19),B=0;B<v;++B)N[v3[B]]=Tr(n,f+B*3,7);f+=v*3;for(var K=um(N),P=(1<<K)-1,O=yc(N,K,1),B=0;B<C;){var W=O[Tr(n,f,P)];f+=W&15;var A=W>>4;if(A<16)z[B++]=A;else{var $=0,q=0;for(A==16?(q=3+Tr(n,f,3),f+=2,$=z[B-1]):A==17?(q=3+Tr(n,f,7),f+=3):A==18&&(q=11+Tr(n,f,127),f+=7);q--;)z[B++]=$}}var ie=z.subarray(0,E),G=z.subarray(E);x=um(ie),m=um(G),d=yc(ie,x,1),p=yc(G,m,1)}else Ar(1);else{var A=w3(f)+4,R=n[A-4]|n[A-3]<<8,L=A+R;if(L>r){l&&Ar(0);break}o&&c(h+R),t.set(n.subarray(A,L),h),e.b=h+=R,e.p=f=L*8,e.f=u;continue}if(f>g){l&&Ar(0);break}}o&&c(h+131072);for(var oe=(1<<x)-1,ge=(1<<m)-1,Ae=f;;Ae=f){var $=d[fm(n,f)&oe],at=$>>4;if(f+=$&15,f>g){l&&Ar(0);break}if($||Ar(2),at<256)t[h++]=at;else if(at==256){Ae=f,d=null;break}else{var ee=at-254;if(at>264){var B=at-257,ve=ov[B];ee=Tr(n,f,(1<<ve)-1)+uv[B],f+=ve}var ke=p[fm(n,f)&ge],Ce=ke>>4;ke||Ar(3),f+=ke&15;var G=y3[Ce];if(Ce>3){var ve=lv[Ce];G+=fm(n,f)&(1<<ve)-1,f+=ve}if(f>g){l&&Ar(0);break}o&&c(h+131072);var fe=h+ee;if(h<G){var nt=s-G,yn=Math.min(G,fe);for(nt+h<0&&Ar(3);h<yn;++h)t[h]=i[nt+h]}for(;h<fe;++h)t[h]=t[h-G]}}e.l=d,e.p=Ae,e.b=h,e.f=u,d&&(u=1,e.m=x,e.d=p,e.n=m)}while(!u);return h!=t.length&&a?S3(t,0,h):t.subarray(0,h)};var A3=new Vi(0);var E3=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Ar(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},R3=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function ff(n,e){var t=E3(n);return t+8>n.length&&Ar(6,"invalid gzip data"),T3(n.subarray(t,-8),{i:2},e&&e.out||new Vi(R3(n)),e&&e.dictionary)}var C3=typeof TextDecoder<"u"&&new TextDecoder,I3=0;try{C3.decode(A3,{stream:!0}),I3=1}catch{}async function rr(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let c=await a.blob();return clearTimeout(r),c}let o=[],l=a.body.getReader();for(;;){let{done:c,value:u}=await l.read();if(c)break;s(),o.push(u)}return clearTimeout(r),new Blob(o,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(o=>setTimeout(o,500*t))}}}function df(n){let e=document.querySelector("#load");e.classList.remove("gone"),e.innerHTML=`<p>${n}</p>`,e.style.pointerEvents="auto",e.onclick=()=>location.reload()}It.enabled=!1;var Ms=document.querySelector("canvas"),En=(()=>{try{return new cf({canvas:Ms,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw df("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();En.outputColorSpace=Ca;var Ze=new Zl,ae=new di(66,.5,.012,60);ae.rotation.order="YXZ";Ze.add(ae);var Pn=(n=0,e=0,t=0)=>new H(n,e,t),_e={lamp:{value:Pn()},corr:{value:Pn()},moon:{value:Pn()},tube:{value:Pn()},spill:{value:Pn()},amb:{value:Pn()},lampAt:{value:Pn(1.162,1.07,.292)},torchAt:{value:Pn()},torchTo:{value:Pn(0,0,-1)},torch:{value:0},medicAt:{value:Pn()},medicTo:{value:Pn(0,0,-1)},medic:{value:0},time:{value:0},eye:{value:Pn()},feet:{value:new H(-3,-3,0)},gap:{value:0},sil:{value:new H(9,0,.1)},glow:{value:Pn(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},own:{value:0},dawn:{value:0},away:{value:Pn(1,1,0)},res:{value:new H(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},mf=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform vec3 medicAt,medicTo;uniform float medic;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare,own;
`,gf=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.22,.86,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.052-.03*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,vf=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,P3=`precision highp float;in vec3 position,normal;in vec2 uv,ao;in vec4 skinIndex,skinWeight,eyes;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform mat4 bones[37];uniform vec3 look;
#ifdef HEAD_
in vec3 blink,open,brows,smile;uniform float grin;
#endif
out vec3 P,N,O,R;out vec2 T,AO;out vec4 S,EY;
void main(){vec3 p=position,n=normal;
#ifdef HEAD_
p+=(blink*look.x+open*look.y+brows*look.z+smile*grin)*.02;
#endif
ivec4 i=ivec4(skinIndex+.5);vec4 w=skinWeight/max(.001,dot(skinWeight,vec4(1.)));mat4 b=bones[i.x]*w.x+bones[i.y]*w.y+bones[i.z]*w.z+bones[i.w]*w.w;
vec4 q=modelMatrix*(b*vec4(p,1.));P=q.xyz;O=R=p;N=mat3(modelMatrix)*(mat3(b)*n);T=uv;S=vec4(.8,.1,0.,1.);AO=ao;EY=eyes;gl_Position=projectionMatrix*viewMatrix*q;}`,mv=mf+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+gf+`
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
  o=vec4(grade(col*gain),1.);}`,L3=mf+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+gf+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,D3=mf+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+gf+`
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
  o=vec4(grade(c),1.);}`,bc=n=>{let e={};for(let t in _e)e[t]=_e[t];return Object.assign(e,n)};function vn({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:o,out:l=n==="C",hut:c=n==="D"||n==="Q",gain:u=1,probe:f=[.1,.1,.3]}){let h={};i&&(h.FLOOR=1),r&&(h.FIG=1),s&&(h.VCOL=1),a&&(h.PIC=1),o&&(h.MORPH=1),l&&(h.OUT=1),c&&(h.HUT=1),n==="Q"&&(h.HFIG=1);let d=n?pf[n]:{};return new $r({glslVersion:ws,vertexShader:vf,fragmentShader:mv,defines:h,side:li,uniforms:bc({tCol:{value:e||d.col||null},tL1:{value:d.l1||null},tL2:{value:d.l2||null},live:{value:t},gain:{value:u},pic:{value:0},blend:{value:0},probe:{value:Pn(...f)}})})}function gv({tex:n,nor:e,head:t,hut:i,bones:r,tone:s,look:a,grin:o=0}){let l={FOLK:1};return t&&(l.HEAD_=1),i&&(l.HUT=l.HFIG=1),new $r({glslVersion:ws,vertexShader:P3,fragmentShader:mv,defines:l,side:li,uniforms:bc({tCol:{value:n},tNor:{value:e},tL1:{value:null},tL2:{value:null},live:{value:1},gain:{value:1},pic:{value:0},probe:{value:Pn(.1,.1,.42)},bones:{value:r},tone:{value:s},look:{value:a},aim:{value:new At},grin:{value:o},soaked:{value:0},bump:{value:1},lidded:{value:1},shorn:{value:s.x>.55?Pn(.105,.074,.055):Pn(.026,.02,.016)},tan_:{value:s.x>.55?Pn(1,1,1):Pn(.74,.7,.68)}})})}var vv=n=>pm(n),N3=()=>new $r({glslVersion:ws,vertexShader:vf,fragmentShader:L3,side:li,uniforms:bc({})}),wc=n=>new $r({glslVersion:ws,vertexShader:vf,fragmentShader:D3,side:li,uniforms:bc({side:{value:n}})}),Rn=(n,e={},t={})=>new $r({glslVersion:ws,vertexShader:vf,fragmentShader:mf+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+gf+n,side:li,uniforms:bc(e),...t}),pf={};function Fa(n,e){return rr(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new Kn(t);return i.flipY=!1,i.colorSpace=ir,i.anisotropy=4,i.needsUpdate=!0,i})}function xv(n){let e=new qs(n);return e.colorSpace=ir,e.anisotropy=8,e.minFilter=jr,e}function U3(){let e=new Uint8Array(1048576),t=(()=>{let u=7;return()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296})(),i=u=>{let f=Float32Array.from({length:u*u},t);return(h,d,p=u)=>{h*=u,d*=p;let x=Math.floor(h),m=Math.floor(d),g=h-x,_=d-m;g=g*g*(3-2*g),_=_*_*(3-2*_);let A=(R,L)=>f[(R%u+u)%u+(L%p+p)%p*u];return(A(x,m)*(1-g)+A(x+1,m)*g)*(1-_)+(A(x,m+1)*(1-g)+A(x+1,m+1)*g)*_}},r=i(8),s=i(31),a=i(97),o=i(211),l=i(256);for(let u=0,f=0;u<512;u++)for(let h=0;h<512;h++,f+=4){let d=h/512,p=u/512,x=s(d,p)*.16+a(d,p)*.4+o(d,p)*.44;e[f]=255*Math.min(1,Math.max(0,.5+(x-.5)*1.5+(r(d,p)-.5)*.1));let m=Math.sin(h*Math.PI/2+(u>>1)%2*1.57)*.22+Math.sin(u*Math.PI/2)*.22;e[f+1]=255*Math.min(1,Math.max(0,.5+m+(a(d,p)-.5)*.5+(s(d,p)-.5)*.3)),e[f+2]=255*Math.min(1,Math.max(0,.5+(o(d,p)-.5)*.5+(l(d,p,16)-.5)*.4+(a(d,p)>.84?.3:0))),e[f+3]=255*Math.min(1,Math.max(0,.5+(l(d,p,8)-.5)*.9+(o(d,p,13)-.5)*.5))}let c=new Yo(e,512,512,Bi);return c.wrapS=c.wrapT=Ho,c.minFilter=jr,c.magFilter=$n,c.generateMipmaps=!0,c.needsUpdate=!0,c}var j={},Ts={};function Qn(n,e,t,i,r){let s=new Mi;return s.setAttribute("position",new zt(n,3)),s.setAttribute("normal",e instanceof Int8Array?new zt(e,4,!0):new zt(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new zt(t,2,!0):new zt(t,2)),i&&s.setAttribute("prop",new zt(i,4,!0)),s.setIndex(new zt(r,1)),s}var pm=n=>n[0]===31&&n[1]===139?ff(n):n;function yv(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let o=new Uint16Array(t,s+a.pos,a.nv*4),l=new Float32Array(a.nv*3);for(let f=0;f<a.nv;f++)for(let h=0;h<3;h++)l[f*3+h]=a.min[h]+o[f*4+h]/65535*a.ext[h];let c=Qn(l,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni)),u=new Fe(c,e(a));u.name=a.name,u.position.set(...a.pivot),u.matrixAutoUpdate=!0,Ze.add(u),j[a.name]=u}return r}async function _v(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([rr(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp"].map(r=>Fa(n+r,e))]);return pf.D={col:i[0],l1:i[1],l2:i[2]},pf.Q={col:i[3]},yv(pm(new Uint8Array(t)),r=>vn({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}var pv={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function bv(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";_e.tDet.value=U3();let s=rr(r+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),pm(new Uint8Array(l)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([l,c,u])=>{let f=await Fa(r+u,i);(pf[l]||={})[c]=f}));let o=yv(await s,l=>l.name in pv?Rn(`void main(){o=vec4(grade(${pv[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?Rn("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):N3():vn({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)Ts[l]=o.pics[l]}function kt(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),l=new Uint8Array(r*4).fill(255),c=[];for(let u=0,f=0;u<=i;u++)for(let h=0;h<=t;h++,f++)s.set([(h/t-.5)*n,(.5-u/i)*e,0],f*3),a.set([0,0,1],f*3),o.set([h/t,1-u/i],f*2),u<i&&h<t&&c.push(f,f+t+1,f+1,f+1,f+t+1,f+t+2);return Qn(s,a,o,l,new Uint16Array(c))}function wv(n,e){let t=e.rot,i=new St().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var vt={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function nl(){let n=innerWidth,e=innerHeight;En.setPixelRatio(vt.scale),En.setSize(n,e,!1),ae.aspect=n/e,ae.userData.wide=n>e,_e.res.value.set(En.domElement.width,En.domElement.height,1),ae.updateProjectionMatrix()}function Sv(n){if(n>.2||vt.lock)return;vt.ms+=(n*1e3-vt.ms)*.06,vt.fps=1e3/vt.ms;let e=vt.half?36:21.5,t=Math.abs(vt.ms-33.3)<1.6;if(vt.ms>e){if(vt.good=0,++vt.bad<46)return;if(vt.bad=0,t&&vt.step?.at30){vt.scale=vt.step.scale,vt.half=!0,vt.step=null,nl();return}vt.scale>.95?(vt.step={scale:vt.scale,at30:t},vt.scale=Math.max(.9,vt.scale*.84),nl()):vt.half||(vt.half=!0,vt.ms=33)}else vt.bad=0,!vt.half&&vt.ms<17.4&&vt.scale<vt.max&&++vt.good>600&&(vt.good=0,vt.scale=Math.min(vt.max,vt.scale*1.1),nl())}function Mv(){Object.assign(vt,{half:!1,bad:0,good:0,ms:16,step:null})}var{sin:is,cos:h4,PI:Er,abs:mm,min:Tv,max:Sc,exp:As,hypot:gm,atan2:Av,asin:Ev,sqrt:u4}=Math,Et=(n,e=0,t=1)=>Sc(e,Tv(t,n)),mt=n=>(n=Et(n),n*n*(3-2*n)),sr=(n,e,t)=>n+(e-n)*t,xt={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},reading:{p:[1.4,1.1,.5],at:[1.4,.78,.48],look:[.05,.05,.05],up:"book",v:.5},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},cradle:{p:[1.55,1.185,.91],at:[1.709,.958,.225],look:[.14,.24,.18],up:"desk"},behind:{p:[1.4,1.285,1.1],at:[1.95,.76,2.55],look:[.54,.42,.4]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},choice:{p:[.32,1.56,3.5],at:[.75,1.04,.2],look:[9,1,1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.16,.17,.15],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},signal:{p:[4.93,.68,-2.26],at:[4.4,.07,-2.21],look:[.32,.38,.3],hut:1},bank:{p:[6.35,1.55,-2.3],at:[1.2,.72,-2.85],look:[.4,.4,.3],hut:1},search:{p:[5.55,1.24,-2.06],at:[1.2,-.2,-2.72],look:[.12,.1,.1],hut:1},leaving:{p:[6.45,1.5,-1.95],at:[4.25,.16,-2.24],look:[.3,.3,.3],hut:1},leavingOn:{p:[7.35,1.52,-1.8],at:[4.25,.2,-2.24],look:[.3,.3,.3],hut:1},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[.5,.5,.5],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},upper:{p:[.42,1.71,.94],at:[2.08,1.5,2.55],look:[.6,.5,.5]},bedside:{p:[1.02,1.27,2.58],at:[1.36,.91,2.59],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},parade:{p:[.3,1.55,1.02],at:[1.25,1.05,3.3],look:[9,.9,.9],stand:1},him:{p:[1.02,1.36,1.02],at:[1.47,1.1,1.82],look:[9,1,1],stand:1},asleep:{p:[1.42,1.3,1.42],at:[2.42,.8,2.5],look:[9,1,1],stand:1},top:{p:[1.95,2.12,2.5],at:[1.24,.95,.25],look:[9,1,1.2]},third:{p:[-1.72,1.36,1.36],at:[-2.98,1,1.36],look:[9,1,1.1],stand:1},boots:{p:[1.02,.98,1.18],at:[1.26,.08,1.84],look:[.7,.9,.4],up:"asleep",stand:1},tin:{p:[-.93,1.87,.8],at:[-.94,1.63,.41],look:[9,.7,.7],up:"lockRavi",stand:1},flee:{p:[8.4,1.5,-5.4],at:[16,1.1,-8.6],look:[.4,.4,.5],hut:1},track:{p:[8.6,1.55,-7.5],at:[13,1.45,-8.4],look:[9,.8,.9],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},vm=n=>Av(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),xm=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return Ev(e[1]/gm(...e))},S={at:"cover",p:new H(...xt.cover.p),yaw:vm(xt.cover),pitch:xm(xt.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new H,lock:0,stepped:0},Rv=(n,e)=>{let t=(n-e)%(2*Er);return e+(t>Er?t-2*Er:t<-Er?t+2*Er:t)};function yt(n,e){if(S.at===n&&S.t>=1)return S.ox*=.999,Promise.resolve(!0);S.glance=null;let t=xt[n],i=S.p.clone(),r=new H(...t.p),s=gm(i.x-r.x,i.z-r.z),a=S.yaw+S.ox,o=Rv(vm(t),a);if(S.from={a:i,b:r,yaw:a,pitch:S.pitch+S.oy,y1:o,p1:xm(t),mid:null,d:s,fov:S.fov,f1:t.fov||0},t.hut)t.mid&&(S.from.mid=new H(...t.mid));else if(i.z<-.3!=r.z<-.3)S.from.mid=new H(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let l=i.clone().lerp(r,.5);l.x=sr(l.x,.1,Sc(i.z,r.z)>1.9?.9:.25),l.y=Sc(i.y,r.y,1.5),S.from.mid=l}return S.dur=e||Et(.55+s*.62,.6,t.out?3.6:3),S.t=0,S.at=n,S.ox=S.oy=S.vx=S.vy=0,S.stepped=0,S.onArrive?.(!1),new Promise(l=>S.onArrive=l)}function ym(n,e){let t=1.62/Math.max(480,innerHeight);S.ox+=n*t,S.oy+=e*t*.8,S.vx=Et(n*t,-.039,.039),S.glance=null}function Tt(n,e,t,i=1){let[r,s,a]=xt[S.at].look,o=r<5,l=Rv(Av(-(n-S.p.x),-(t-S.p.z)),S.yaw+S.ox)-S.yaw,c=Ev(Et((e-S.p.y)/gm(n-S.p.x,e-S.p.y,t-S.p.z),-1,1))-S.pitch;o&&(l=Et(l,-r*.8,r*.8),c=Et(c,-a*.8,s*.8)),S.glance={yaw:l,pitch:c,k:i,t:o?1.2:3}}var _m=()=>xf()*(ae.aspect>1?.8:1),xf=()=>ae.aspect>1?60:Et(66+(.46-ae.aspect)*60,60,74);function bm(n){let e=xt[S.at];if(S.phase+=n,S.t<1){let A=S.from;S.t=Tv(1,S.t+n/S.dur);let R=mt(S.t);if(A.mid){let E=1-R;S.p.set(0,0,0).addScaledVector(A.a,E*E).addScaledVector(A.mid,2*E*R).addScaledVector(A.b,R*R)}else S.p.lerpVectors(A.a,A.b,R);let L=mt(S.t*(A.mid?1.05:1.25));if(S.yaw=sr(A.yaw,A.y1,L),S.pitch=sr(A.pitch,A.p1,mt(S.t*1.1-.1))-(A.d>1?.1*is(Er*S.t):0),S.fov=R===1?A.f1:A.fov||A.f1?sr(A.fov||xf(),A.f1||xf(),R):0,A.d>.8){let E=Sc(1,Math.round(A.d/.68)),v=S.t*E;S.bob=is(Er*(v%1))*.026*is(Er*Et(S.t*1.15)),Math.floor(v)>S.stepped&&(S.stepped=Math.floor(v),S.onStep?.())}if(S.t===1){let E=S.onArrive;S.onArrive=null,S.bob=0,E?.(!0)}}if(S.glance&&(S.glance.t-=n)<0&&(S.glance=null),S.glance&&!S.grab){let A=S.glance,R=1-As(-n*2.6*A.k);S.ox+=(A.yaw-S.ox)*R,S.oy+=(A.pitch-S.oy)*R,mm(A.yaw-S.ox)<.03&&(S.glance=null)}S.grab&&(S.glance=null),S.vx*=As(-n*12);let[t,i,r]=e.look,s=1-As(-n*9),a=S.t<1?S.from.p1:S.pitch,o=t<5?-r:-r-a,l=t<5?i:i-a;if(t<5&&mm(S.ox)>t&&(S.ox=sr(S.ox,Math.sign(S.ox)*t,s)),S.oy>l&&(S.oy=sr(S.oy,l,s)),S.oy<o&&(S.oy=sr(S.oy,o,s)),t<5){let A=As(-n*(S.grab?0:.9));S.ox*=A,S.oy*=A}let c=S.at==="upper"?0:S.breath,u=S.phase,f=is(u*1.45)*c,h=is(u*.61+1)*.6+is(u*.37)*.4;S.shake*=As(-n*4.2),S.jolt*=As(-n*7),S.roll+=(S.rollTo-S.roll)*(1-As(-n*3));let d=S.shake,p=S.yaw+S.ox+.0065*h+d*.02*is(u*47),x=S.pitch+S.oy+.0042*f+d*.024*is(u*53)-S.jolt*.03;ae.position.copy(S.p).add(S.extra),ae.position.y+=.0042*f-S.bob+d*.006*is(u*61),ae.position.x+=.004*h+is(Er*S.stepped)*S.bob,ae.rotation.set(x,p,S.roll+.004*h-S.vx*.22,"YXZ");let m=(S.fov||xf())*(ae.aspect>1?.8:1),g=S.at==="draw"&&!S.drawn?mt((S.t-.23)/.69):0;S.drawZoom=sr(S.drawZoom||0,g,1-As(-n*8)),m=sr(m,Et(360/Er*Math.atan(innerHeight*335e-6),15,46),S.drawZoom),S.scanZoom=(S.scanZoom||0)+((S.at==="field"||S.at==="choice"?1:0)-(S.scanZoom||0))*(1-As(-n*5));let _=360/Er*Math.atan(.405/ae.aspect);m+=Sc(0,_-m)*S.scanZoom,mm(ae.fov-m)>.01&&(ae.fov=m,ae.updateProjectionMatrix()),ae.updateMatrixWorld(),_e.eye.value.copy(ae.position)}function pn(n){let e=xt[n];S.at=n,S.t=1,S.p.set(...e.p),S.yaw=vm(e),S.pitch=xm(e),S.ox=S.oy=S.vx=S.vy=S.bob=0,S.drawn=!1,S.drawZoom=S.scanZoom=0,S.grab=!1,S.fov=e.fov||0,S.roll=S.rollTo=0,S.glance=null,S.onArrive=null,S.extra.set(0,0,0)}var Lt={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new H(0,.4,1),q:new Bt,tips:{},tap:0},ar,Es,js;async function Dv(){let n=new Uint8Array(await(await rr("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=ff(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);js=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=js.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(js.poses.length*i*6/4)*4+i*4,js.tri*3),ar={},Es={},js.poses.forEach((l,c)=>{let u=new Int16Array(e,s+c*i*6,i*3),f=new Float32Array(i*3),h=new Float32Array(i*3);for(let d=0;d<i*3;d++)f[d]=u[d]/32767*js.scale;for(let d=0;d<r.length;d+=3){let p=r[d]*3,x=r[d+1]*3,m=r[d+2]*3,g=f[x]-f[p],_=f[x+1]-f[p+1],A=f[x+2]-f[p+2],R=f[m]-f[p],L=f[m+1]-f[p+1],E=f[m+2]-f[p+2],v=_*E-A*L,C=A*R-g*E,z=g*L-_*R;for(let N of[p,x,m])h[N]+=v,h[N+1]+=C,h[N+2]+=z}for(let d=0;d<i*3;d+=3){let p=Math.hypot(h[d],h[d+1],h[d+2])||1;h[d]/=p,h[d+1]/=p,h[d+2]/=p}ar[l]=f,Es[l]=h});let a=new Uint8Array(e,s+Math.ceil(js.poses.length*i*6/4)*4,i*4);[a,r]=k3(a,r),i=a.length/4;let o=Qn(ar.relax.slice(),Es.relax.slice(),new Float32Array(i*2),a,r);Lt.mesh=new Fe(o,vn({vcol:!0,live:1,probe:[.12,.08,.3]})),Lt.mesh.frustumCulled=!1,Lt.mesh.visible=!1,Lt.tips=js.tips,Ze.add(Lt.mesh)}function k3(n,e){let t=n.length/4,i=ar.relax,r=new Map,s=new Int32Array(t),a=new Map,o=[];for(let g=0;g<t;g++){let _=[0,1,2].map(A=>Math.round(i[g*3+A]*2e4)).join();r.has(_)||r.set(_,g),s[g]=r.get(_)}for(let g=0;g<e.length;g+=3)for(let _=0;_<3;_++){let A=e[g+_],R=e[g+(_+1)%3],L=s[A]<s[R]?s[A]+"_"+s[R]:s[R]+"_"+s[A];a.has(L)?a.set(L,null):a.set(L,[A,R])}let l=[...a.values()].filter(Boolean),c=Math.max(...l.map(([g])=>i[g*3+2]));l=l.filter(([g,_])=>i[g*3+2]>c-.065&&i[_*3+2]>c-.065);let u=[...new Set(l.flat())],f=new Map(u.map((g,_)=>[g,_])),h=Lt.ring=u.length,d=[[.1,1.12],[.62,1.7]],p=t+h*d.length,x=[...e];l.forEach(([g,_])=>{let A=[g,_],R=L=>L;d.forEach((L,E)=>{let v=N=>t+E*h+f.get(N),C=E?t+(E-1)*h+f.get(g):g,z=E?t+(E-1)*h+f.get(_):_;x.push(z,C,v(g),z,v(g),v(_))})});for(let g in ar){let _=new Float32Array(p*3),A=new Float32Array(p*3),R=[0,0,0];_.set(ar[g]),A.set(Es[g]);for(let L of u)for(let E=0;E<3;E++)R[E]+=ar[g][L*3+E]/h;d.forEach(([L,E],v)=>u.forEach((C,z)=>{let N=(t+v*h+z)*3;for(let B=0;B<3;B++)_[N+B]=R[B]+(ar[g][C*3+B]-R[B])*(B<2?E:0)+(B===2?L:0),A[N+B]=Es[g][C*3+B]})),ar[g]=_,Es[g]=A}let m=new Uint8Array(p*4);return m.set(n),d.forEach((g,_)=>u.forEach((A,R)=>m.set(n.subarray(A*4,A*4+4),(t+_*h+R)*4))),[m,new Uint16Array(x)]}var Cv=new H,Mc=new H,ea=new H,Iv=new St,Oa=new H,Pv=new H,yf=new Bt,Lv=new H;function mn(n,e,t="i"){Lt.mesh&&(Lt.pose!==e&&(F3(),Lt.pose=e,Lt.blend=0),Lt.target=n,Lt.tip=t,!Lt.on&&Lt.k<.02&&(Lt.k=0,Lt.fresh=!0),Lt.on=!0)}Lt.gripPose=()=>({p:ar.grip,n:Es.grip});Lt.poses=()=>({P:ar,N:Es});var zn=()=>{Lt.on=!1},_f,wm;function F3(){let n=Lt.mesh.geometry;_f=n.attributes.position.array.slice(),wm=n.attributes.normal.array.slice()}function Nv(n){let e=Lt;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&_f){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,o=a.attributes.position.array,l=a.attributes.normal.array,c=ar[e.pose],u=Es[e.pose],f=e.blend*e.blend*(3-2*e.blend);for(let h=0;h<o.length;h++)o[h]=_f[h]+(c[h]-_f[h])*f,l[h]=wm[h]+(u[h]-wm[h])*f;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();Oa.copy(t.at),Lv.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(ae.matrixWorld),t.arm?ea.copy(t.arm):ea.copy(Lv).sub(Oa),ea.normalize(),Mc.copy(t.up||ae.up),Mc.addScaledVector(ea,-Mc.dot(ea)).normalize(),Cv.crossVectors(Mc,ea),Iv.makeBasis(Cv,Mc,ea),yf.setFromRotationMatrix(Iv);let i=e.tips[e.pose][e.tip];Pv.set(i[0],i[1],i[2]).applyQuaternion(yf),Oa.sub(Pv);let r=1-e.k;Oa.addScaledVector(ea,r*.34+e.tap*.035),Oa.y-=r*.16,e.fresh&&(e.pos.copy(Oa),e.q.copy(yf),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(Oa,s),e.q.slerp(yf,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var O3={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},kv=[],Fv=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{kv[e]=await createImageBitmap(await rr(`assets/${n}.jpg`))})),Ov=()=>Promise.all(Object.entries(O3).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),Uv=11,_t=()=>(Uv=Math.imul(Uv,1664525)+1013904223>>>0)/4294967296,Tm="#1b2450",z3="#3a3836",Sm="#8c2420";function Cr(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=_t()*n,c=_t()*e,u=(.05+_t()*.3)*n,f=s.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,`rgba(${_t()<.5?"96,70,36":"225,215,185"},${.05*i})`),f.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=f,s.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)s.fillStyle=`rgba(80,55,30,${_t()*.22})`,s.beginPath(),s.arc(_t()*n,_t()*e,_t()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function dt(n,e,t,i,r,s="lee",a=Tm,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(s==="form"?0:(_t()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let l=0;for(let c of e.split(" "))n.globalAlpha=.82+_t()*.18,n.fillText(c,l,(_t()-.5)*r*.07),l+=n.measureText(c+" ").width}n.restore()}var ta=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function zv(n,e,t,i,r=Tm,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(_t()+.3)+(a/9%s-s/2)*2);n.stroke()}function il(n,e,t,i=1,r=Tm,s=1,a=0){n.save(),n.translate(e,t),n.rotate(a),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let o=Math.min(1,i*2.6),l=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*o,-2+20*o),l&&n.lineTo(-5+33*l,18-46*l),n.stroke(),n.restore()}function Bv(n,e,t,i=1){n.save(),n.translate(e,t),n.rotate(-.35),n.globalAlpha=i;let r=n.createRadialGradient(0,0,8,0,0,50);r.addColorStop(0,"rgba(74,58,40,.50)"),r.addColorStop(.72,"rgba(74,58,40,.38)"),r.addColorStop(1,"rgba(74,58,40,0)"),n.fillStyle=r,n.beginPath(),n.ellipse(0,0,37,50,0,0,7),n.fill(),n.strokeStyle="rgba(226,214,184,.34)",n.lineWidth=2.4;for(let s=1;s<6;s++)n.beginPath(),n.ellipse(0,7,s*6.2,s*8.6,0,Math.PI*.92,Math.PI*2.08),n.stroke();n.fillStyle="rgba(27,36,80,.20)",n.beginPath(),n.ellipse(-6,26,15,26,.3,0,7),n.fill(),n.restore()}var Ti=768,Tc=1040,Am=[Ti,Tc],B3=["KUMAR S/O R.","GOH B. H.","HAFIZ B. RAHMAN","LEE W. M.","LIM T. K.","RAVI S/O CHANDRAN","TAN J. W.","WEE C. H."],Rs=n=>330+n*62;function Vv(n,e,t=!0){let[i,r]=Cr(Ti,Tc);if(t)for(let s of[Ti*.3,Ti*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return dt(r,n,56,122,40,"form","#22262c"),dt(r,e,56,164,25,"form","#3b3f45"),ta(r,50,182,Ti-50,182,4),[i,r]}function Hv(n=[],e=!1){let[t,i]=Vv("ROLL CALL","BUNK 44    A COY    INF TRG DEPOT, P. TEKONG");return dt(i,"DATE",56,232,24,"form","#3b3f45"),dt(i,e?"31 Aug 96":"30 Aug 96",134,232,36),dt(i,e?"MORNING":"NIGHT",454,232,24,"form","#3b3f45"),e||dt(i,"Sun 1 Sep: home!",316,280,32,"lee",z3),dt(i,e?"0600 h":"2230 h",582,232,36),dt(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),dt(i,"PRESENT",596,282,23,"form","#3b3f45"),B3.forEach((r,s)=>{ta(i,50,Rs(s)+18,Ti-50,Rs(s)+18,1.5,"rgba(40,50,60,.35)"),dt(i,s+1+"",66,Rs(s),29,"form","#22262c"),dt(i,"REC "+r,126,Rs(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,Rs(s)-32,40,40)}),ta(i,50,840,Ti-50,840,4),dt(i,"TOTAL",56,898,28,"form","#22262c"),dt(i,"PRESENT",300,898,28,"form","#22262c"),dt(i,"ABSENT",540,898,28,"form","#22262c"),dt(i,"8",176,902,50),dt(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),ta(i,250,984,Ti-60,984,1.5),dt(i,"Lee W. M.",270,974,42),n.forEach((r,s)=>r&&il(i,650,Rs(s)-12)),t}function Ac(n="NIGHT LOG",e="29 AUG 96    BUNK 44"){let[t,i]=Vv(n,e);for(let r=0;r<12;r++)ta(i,50,250+r*62,Ti-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function Gv(){let[n,e]=Cr(Ti,Tc,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(_t()*Ti,_t()*Tc,1+_t()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),dt(e,"ROLL CALL BOOK",196,630,44,"form","#22262c"),dt(e,"A COY",160,700,27,"form","#3b3f45"),dt(e,"P. TEKONG",430,700,27,"form","#3b3f45"),dt(e,"From  Jul 96",160,768,40),dt(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",Ti/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",Ti/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${_t()*.7})`,e.beginPath(),e.ellipse(_t()*Ti,_t()*Tc*.5,_t()*9,_t()*3,_t()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var Rr=(n,e,t,i,r=1)=>{let[s,a]=Cr(n,e,t,r);return i(a,n,e),s},mi={p_orders:n=>Rr(512,708,"#d2ccb8",(e,t)=>{dt(e,"STANDING ORDERS",60,70,43,"form","#20242a"),dt(e,"BUNK 44",176,112,34,"form","#20242a"),ta(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Two recruits watch the","   phone every night.","3. Third door stays","   locked.","4. NEVER LEAVE","   YOUR BUDDY."])dt(e,r,36,i,31,"form","#262a30"),i+=60;ta(e,86,i-46,400,i-46,4,Sm)}),p_card:()=>Rr(512,711,"#d8d2bd",(n,e)=>{n.textAlign="center",n.font="58px bform",n.fillStyle=Sm,n.fillText("RANGE HUT",e/2,120),n.textAlign="left",ta(n,30,160,e-30,160,4),["ONE WIRE.","RINGS HERE ONLY.","","IF IT RINGS,","SOMEBODY IS HURT."].forEach((t,i)=>dt(n,t,40,250+i*66,42,"form","#22262c")),dt(n,"Tonight: Lee + Ravi",38,640,46,"lee","#1b2450",-.02)}),p_calendar:n=>Rr(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n?"DECEMBER 1998":"AUGUST 1996",t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n?"11":"30",t/2,350),e.font="44px bform",e.fillText("FRIDAY",t/2,430),e.fillStyle=Sm,e.font="38px serif",n||e.fillText("\u4E03\u6708\u5341\u4E03",t/2,510),e.textAlign="left"}),p_nameRavi:()=>wf("REC RAVI"),p_nameLee:()=>wf("REC LEE W M"),p_bunk1:()=>wf("LEE"),p_bunk2:()=>wf("RAVI"),p_torch:()=>Rr(384,82,"#b9ae8c",n=>dt(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>Rr(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>bf(44),p_out42:()=>bf(42),p_out43:()=>bf(43),p_out44:()=>bf(44),p_str42:()=>Mm(42,"7","1"),p_str43:()=>Mm(43,"8","-"),p_str44:()=>Mm(44,"8","-"),p_note:()=>Rr(512,512,"#d9cf6f",(n,e)=>{["Lee","If I\u2019m late on Sat,","pick up the cake.","Receipt in my wallet.","Don\u2019t let Amma pay","you back!"].forEach((t,i)=>dt(n,t,40,78+i*74,i?53:62,"ravi","#1c2a5c")),dt(n,"Ravi",350,494,46,"ravi","#1c2a5c")},.5),p_birthday:n=>Rr(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),dt(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),dt(e,"Amma",128,396,64,"ravi","#5b1f2c"),dt(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?dt(e,"Lee",236,488,46,"lee","#1b2450"):dt(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>Rr(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},bf=n=>Rr(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),Mm=(n,e,t)=>Rr(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["TOTAL","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(s,34,l),i.fillRect(34,l+26,r-68,2),dt(i,a,262,l+8,78,"lee","#e9e6da")}),t==="1"&&dt(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(_t()*r,100+_t()*340),i.rotate(-.4+_t()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),wf=n=>Rr(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function Wv(){let[n,e]=Cr(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}var za=n=>(62+n*29.5)*Math.PI/180;function qv(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=za(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=za(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var rs=n=>xv(n);function Em(n){let[e,t]=Cr(430,1015,n?"#33463a":"#3a4d40",1.7);t.strokeStyle="rgba(10,14,10,.55)",t.lineWidth=5;for(let[s,a]of[[70,380],[520,420]])t.strokeRect(58,s,314,a),t.strokeStyle="rgba(200,210,190,.10)",t.strokeRect(64,s+6,302,a-12),t.strokeStyle="rgba(10,14,10,.55)";for(let s=0;s<240;s++)t.fillStyle=_t()<.5?`rgba(12,16,12,${_t()*.35})`:`rgba(170,150,110,${_t()*.22})`,t.fillRect(_t()*430,_t()*1015,1+_t()*3,2+_t()*26);let i=t.createLinearGradient(0,860,0,1015);i.addColorStop(0,"rgba(70,36,16,0)"),i.addColorStop(1,"rgba(70,36,16,.6)"),t.fillStyle=i,t.fillRect(0,860,430,155),t.fillStyle="rgba(8,10,8,.5)",t.fillRect(356,490,38,84),t.fillStyle="#2b2820",t.fillRect(353,486,38,84);let r=t.createRadialGradient(367,512,1,372,519,17);if(r.addColorStop(0,"#8d8366"),r.addColorStop(.5,"#544c38"),r.addColorStop(1,"#17140e"),t.fillStyle=r,t.beginPath(),t.arc(372,519,15,0,7),t.fill(),t.fillStyle="#0a0907",t.fillRect(369,546,6,13),n){t.lineCap="round";for(let l=0;l<11;l++){let c=296+l*11.5,u=598+26*Math.sin(l/10*Math.PI),f=l%2?.75:-.1;for(let[h,d,p]of[[7,"rgba(6,7,5,.65)",3],[5,"#29261f",0],[1.6,"#6d6654",-1]])t.strokeStyle=d,t.lineWidth=h,t.beginPath(),t.ellipse(c+p,u+p,9,l%2?3:5.5,f,0,7),t.stroke()}t.fillStyle="rgba(6,7,5,.6)",t.fillRect(343,640,50,46),t.strokeStyle="#1d1a14",t.lineWidth=9,t.beginPath(),t.arc(362,634,16,Math.PI,0),t.stroke(),t.strokeStyle="#6f6852",t.lineWidth=3,t.beginPath(),t.arc(361,633,16,Math.PI,0),t.stroke();let s=t.createLinearGradient(338,0,388,0);s.addColorStop(0,"#5c4d28"),s.addColorStop(.3,"#7a6737"),s.addColorStop(1,"#2f2714"),t.fillStyle=s,t.fillRect(337,634,50,44),t.fillStyle="#0b0a07",t.beginPath(),t.arc(362,653,4.5,0,7),t.fill(),t.fillRect(360,654,4,12);let a=[[[0,60],[0,0],[26,8],[22,28],[0,32],[30,62]],[[0,62],[16,0],[32,60],[26,38],[6,40]],[[0,0],[2,62],[0,30],[28,28],[28,0],[30,62]],[[4,0],[6,62]],[[0,62],[4,0],[18,34],[34,0],[36,62]]],o=92;for(let[l,c]of a.entries()){for(let[u,f]of[[7,"rgba(8,10,8,.7)"],[3,"#9a957c"]])t.strokeStyle=f,t.lineWidth=u,t.lineJoin="bevel",t.beginPath(),c.forEach(([h,d],p)=>t[p?"lineTo":"moveTo"](o+h+(u>5?2:0),610+d+l*3)),t.stroke();o+=[46,48,46,24,40][l]}}return e}function Rm(){let[n,e]=Cr(256,512,"#3b2418",1.2);return e.fillStyle="rgba(0,0,0,.45)",e.fillRect(20,20,216,492),n}function Xv(){let[n,e]=Cr(1024,360,"#1f3a26",.8);e.fillStyle="#d9c38a",e.fillRect(0,26,1024,12),e.fillRect(0,318,1024,12),e.fillStyle="#d8d0b4",e.save(),e.translate(18,104),e.rotate(-.02),e.fillRect(0,0,330,150),dt(e,"RAVI",26,66,66,"ravi","#15151a"),dt(e,"Don\u2019t touch!",26,128,50,"ravi","#8c2420"),e.restore(),e.fillStyle="rgba(80,40,16,.35)";for(let t=0;t<120;t++)e.fillRect(_t()*1024,_t()<.5?_t()*24:336+_t()*24,3+_t()*12,2+_t()*5);return n}function Cm(n){let[e,t]=Cr(256,n?256:32,"#b9a35c",.8);if(n){t.strokeStyle="rgba(60,40,10,.5)",t.lineWidth=5;for(let i of[116,92])t.beginPath(),t.arc(128,128,i,0,7),t.stroke();t.globalCompositeOperation="destination-in",t.beginPath(),t.arc(128,128,127,0,7),t.fill()}return e}function Yv(){let[n,e]=Cr(256,256,"#cfc7b0",.8);for(let r=0;r<70;r++)e.fillStyle=`rgba(150,100,40,${.3+_t()*.5})`,e.beginPath(),e.arc(_t()*256,_t()*256,1+_t()*3,0,7),e.fill();let t=146,i=118;e.fillStyle="rgba(40,24,8,.5)",e.beginPath(),e.arc(t+6,i+8,47,0,7),e.fill(),e.fillStyle="#c98d3c",e.beginPath();for(let r=0;r<=40;r++){let s=r/40*6.283,a=44+3*Math.sin(s*10);e[r?"lineTo":"moveTo"](t+Math.cos(s)*a,i+Math.sin(s)*a)}e.fill(),e.fillStyle="#e3b15c",e.beginPath(),e.arc(t,i,36,0,7),e.fill(),e.fillStyle="#a4541a",e.beginPath(),e.arc(t,i,26,0,7),e.fill(),e.strokeStyle="#d9a24c",e.lineWidth=6;for(let r of[-10,8])e.beginPath(),e.moveTo(t+r-12,i-24),e.lineTo(t+r+12,i+24),e.stroke(),e.beginPath(),e.moveTo(t-24,i+r+10),e.lineTo(t+24,i+r-10),e.stroke();return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(128,128,126,0,7),e.fill(),n}function Zv(){let[n,e]=Cr(512,512,"#141312",.3);return e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.strokeStyle="#17120e",e.lineWidth=7,e.beginPath(),e.arc(0,0,200,0,7),e.stroke(),e.fillStyle="#17120e",e.textAlign="center",e.font="92px bform",e.fillText("RANGE",0,-14),e.fillText("HUT",0,84),e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}function Jv(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function $v(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+_t()*.3})`,e.fillRect(0,t,64,1);return n}function Kv(n){let[e,t]=Cr(360,522,"#e4dfd0",.4),i=kv[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),dt(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var Fm={};mg(Fm,{V:()=>ne,W:()=>M,across:()=>Nm,book:()=>$e,build:()=>Lm,closeBook:()=>W3,dialAt:()=>Uc,dialPoint:()=>km,fig:()=>Oe,flip:()=>qa,hitBox:()=>Ln,holdPencil:()=>Xa,nearest:()=>Um,onPlane:()=>Ya,pagePoint:()=>os,pages:()=>al,pic:()=>wn,rayAt:()=>Hi,screen:()=>Za,track:()=>sl,update:()=>Dm});var{sin:ln,cos:Ai,PI:xi,abs:Nc,min:na,max:Ir,exp:Hn,atan2:V3,hypot:Rf}=Math,ne=(n,e,t)=>new H(n,e,t),M={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},wn={},Rc={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},$e={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function jn(n,e,t,i=1,r=!1){let s=Ts[n],a=new Fe(kt(s.w,s.h),vn({tex:rs(e),pic:!0,live:i,probe:t,out:r}));return wv(a,s),n==="p_dial"&&a.translateZ(.0032),Ze.add(a),wn[n]=a,a}var Cf=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=rs(e),this.mesh=new Fe(kt($e.w*(i?1.04:1),$e.h*(i?1.03:1),1,r),vn({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set($e.x,$e.y+.013-t*.0012,$e.z-$e.h/2),this.mesh.frustumCulled=!1,Ze.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=$e.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,o=$e.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let c=0;c<=s;c++){let u=c/s,f=this.stiff?this.f*xi*.985:xi*.985*mt(Et(this.f*1.7-.7*(1-u)))+l*u*u*3;for(let h=0;h<2;h++)e.position.setXYZ(c*2+h,h?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(c*2+h,0,Ai(f),-ln(f));i+=ln(f)*a,r+=Ai(f)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&$e.top===this.i?1:0;t!==(this.l||0)&&(this.l=Nc(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-Hn(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-Hn(-e*30)):Nc(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-Hn(-e*7.5)),this.bend())}},os=(n,e,t=.002)=>ne($e.x+(n-.5)*$e.w,$e.y+.013+t,$e.z-$e.h/2+e*$e.h),Dc,Is,tx,nx,Ha,Cs,Cc,Pm,Ga;function H3(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,o,l,c=0)=>{e.beginPath(),e.ellipse(s,a,o,l,c,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,o=s?-1:1;r(a+3*o,76,31,50,.06*o),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,o])=>r(s,a,o,o*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function sl(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,o,l,c=.3],u)=>{let f=s===3?.2:.125,h=Ai(l),d=ln(l);for(let[p,x]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let m=p*f,g=x*c;e.push(a-m*h+g*d,.003+u*2e-5,o+m*d+g*h),t.push(0,1,0),i.push((s+.5+p*.98)/4,.5+x)}r.push(u*4,u*4+1,u*4+2,u*4,u*4+2,u*4+3)}),Ga.geometry.dispose(),Ga.geometry=Qn(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),Ga.visible=n.length>0}function G3(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,o)=>{let l=e.createRadialGradient(r,s,0,r,s,a);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new Fe(kt(.78,1.05),new Pa({map:new qs(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-xi/2,i.visible=!1,Ze.add(i),i}function Lm(){let n=new Fe(kt(34,14),wc(1));n.position.set(0,3,13),n.rotation.y=xi,Ze.add(n);let e=new Fe(kt(150,40),wc(-1));e.position.set(0,3,-7),Ze.add(e),jn("p_orders",mi.p_orders(),[.35,.08,.4]),jn("p_card",mi.p_card(),[.25,.05,.4]),jn("p_calendar",mi.p_calendar(),[.3,.1,.4]),jn("p_44",mi.p_44(),[.05,.15,.4]),jn("p_nameRavi",mi.p_nameRavi(),[.12,.2,.4]),jn("p_nameLee",mi.p_nameLee(),[.12,.2,.4]),jn("p_bunk1",mi.p_bunk1(),[.05,.25,.4]),jn("p_bunk2",mi.p_bunk2(),[.05,.25,.4]),jn("p_torch",mi.p_torch(),[.2,.05,.4]),jn("p_cig",mi.p_cig(),[.02,.1,.2]),jn("p_clock",Wv(),[.6,.2,.5]),jn("p_note",mi.p_note(),[.1,.1,.2]),jn("p_birthday",mi.p_birthday(),[.02,.08,.15]),jn("p_photo",Kv(),[.1,.1,.2]),Ts.p_bag&&(jn("p_bag",mi.p_bag(),[.05,.15,.5]),j.kitbag.attach(wn.p_bag),wn.p_bag.rotateZ(xi),M.bagY=j.kitbag.position.y);let t=(h,d,p)=>{let x=kt(h,d);x.translate(0,d*.42,0);let m=new Fe(x,Rn("void main(){o=vec4(grade(vec3(.004)),1.);}"));return m.position.set(.2,2.79,.0445+p),Ze.add(m),m};tx=t(.01,.058,0),nx=t(.007,.086,6e-4);let i=(h,d,p,x)=>{j[d].attach(h),h.position.set(p,x,-.0112),h.rotation.set(0,xi,0)};i(wn.p_note,"lockRavi",-.155,.47),i(wn.p_photo,"lockRavi",-.125,.28),j.lockRavi.attach(wn.p_nameRavi),j.lockLee.attach(wn.p_nameLee),wn.p_nameRavi.position.set(-.138,.63,.0092),wn.p_nameLee.position.set(-.138,.63,.0092),j.door.attach(j.bolt),j.door.attach(j.handle),j.door.attach(wn.p_44),j.torch.attach(wn.p_torch),M.boltX=j.bolt.position.x;let r=jn("p_dial",Zv(),[.2,.04,.4]);Dc=new Fe(kt(.114,.114),vn({tex:rs(qv()),pic:!0,live:1,probe:[.2,.04,.4]})),Dc.position.z=.0022,r.add(Dc),Cc=new Fe(kt(.03,.006),vn({tex:rs(Jv()),pic:!0,live:1})),Cc.position.set(Ai(-.24)*.048,ln(-.24)*.048,.0034),Cc.rotation.z=-.24,r.add(Cc),Dc.visible=Cc.visible=!1,Is=new Fe(Y3(),Rn("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),Is.frustumCulled=!1,Ze.add(Is);let s=new Fe(q3($e.w*1.04,.012,$e.h*1.03),vn({tex:rs($v()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set($e.x,$e.y+2e-4,$e.z),Ze.add(s),$e.board=s,Ha=new Jn;let a=new Fe(X3(),vn({vcol:!0,live:1}));Ha.add(a),Ha.visible=!1,Ze.add(Ha);let o=Lt.mesh.geometry.clone(),l=Lt.gripPose(),c=o.attributes.position.array,u=o.attributes.normal.array;for(let h=0;h<c.length;h+=3)c[h]=-l.p[h],c[h+1]=l.p[h+1],c[h+2]=l.p[h+2],u[h]=-l.n[h],u[h+1]=l.n[h+1],u[h+2]=l.n[h+2];let f=o.index.array;for(let h=0;h<f.length;h+=3){let d=f[h];f[h]=f[h+1],f[h+1]=d}Cs=new Fe(o,vn({vcol:!0,live:1,probe:[.11,.07,.24]})),Cs.frustumCulled=!1,Cs.visible=!1,Ze.add(Cs),M.leftHand=Cs;for(let h of[42,43,44])for(let d of["p_out","p_str"]){let p=jn(d+h,mi[d+h](),h===44?[.3,.01,0]:h===43?[.01,.34,.01]:[0,.01,.34],1,!0);d+h==="p_out44"&&j.door.attach(p)}Ga=new Fe(kt(.01,.01),new Pa({map:new qs(H3()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),Ga.frustumCulled=!1,Ga.visible=!1,Ze.add(Ga),j.strayboot.visible=!1,M.home={recv:{p:j.receiver.position.clone(),q:j.receiver.quaternion.clone()},torch:{p:j.torch.position.clone(),q:j.torch.quaternion.clone()}};for(let h of["ravishape","ravioff","fig_it","fig_ravi"])j[h].visible=!1;wn.p_note.visible=wn.p_birthday.visible=!1,Pm=G3()}function al(n){for(let e of $e.sheets)Ze.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();$e.top=0,$e.sheets=[new Cf(Gv(),0,!0),...n.map((e,t)=>new Cf(e,t+1))],$e.top=0}function qa(n){let e=$e,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function W3(){for(let n of $e.sheets)n.to=0;$e.top=0}function q3(n,e,t){let i=kt(1,1),r=[],s=[],a=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([c,u,f,h],d)=>{for(let[p,x]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c[0]+u[0]*p+f[0]*x,c[1]+u[1]*p+f[1]*x,c[2]+u[2]*p+f[2]*x),s.push(...h),a.push(p+.5,x+.5);o.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)}),Qn(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function X3(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,o,l],c)=>{for(let u=0;u<s;u++){let f=u/s*2*xi;if(e.push(a*Ai(f),o,a*ln(f)),t.push(Ai(f),0,ln(f)),i.push(...l.map(h=>(h/255)**2*255),255),c){let h=(c-1)*s+u,d=(c-1)*s+(u+1)%s;r.push(h,h+s,d,d,h+s,d+s)}}}),Qn(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var Va=300,vi=5;function Y3(){let n=[];for(let e=0;e<Va-1;e++)for(let t=0;t<vi;t++){let i=e*vi+t,r=e*vi+(t+1)%vi;n.push(i,i+vi,r,r,i+vi,r+vi)}return Qn(new Float32Array(Va*vi*3),new Float32Array(Va*vi*3),new Float32Array(Va*vi*2),new Uint8Array(Va*vi*4),new Uint16Array(n))}var Sf=ne(),Mf=ne(),Ic=ne(),Tf=ne(),Qv=ne(),Pc=ne(),Af=ne(),Ef=ne(),Im=ne(),Ba=ne();function Z3(){Sf.set(1.625+.235*mt(M.recv),.778,.19+.05*M.recv),Mf.set(-.098,-.03,0).applyQuaternion(j.receiver.quaternion).add(j.receiver.position);let n=Sf.distanceTo(Mf);Ic.addVectors(Sf,Mf).multiplyScalar(.5),Ic.y-=Ir(.02,.42-n*.5),Ic.z-=.02,Ic.x-=.16-.26*M.recv;let e=Is.geometry.attributes.position,t=Is.geometry.attributes.normal,i=(a,o)=>o.set(0,0,0).addScaledVector(Sf,(1-a)*(1-a)).addScaledVector(Ic,2*a*(1-a)).addScaledVector(Mf,a*a),r=.0068,s=40;for(let a=0;a<Va;a++){let o=a/(Va-1);i(o,Tf),i(na(1,o+.01),Qv),Af.subVectors(Qv,i(Ir(0,o-.01),Pc)).normalize(),Ef.set(0,0,1).cross(Af).normalize(),Im.crossVectors(Af,Ef);let l=o*s*2*xi,c=r*mt(o*14)*mt((1-o)*14);Tf.y=Ir(Tf.y,.7725),Pc.copy(Tf).addScaledVector(Ef,Ai(l)*c).addScaledVector(Im,ln(l)*c);for(let u=0;u<vi;u++){let f=u/vi*2*xi;Ba.set(0,0,0).addScaledVector(Ef,Ai(l)*Ai(f)).addScaledVector(Im,ln(l)*Ai(f)).addScaledVector(Af,ln(f)),e.setXYZ(a*vi+u,Pc.x+Ba.x*.0021,Pc.y+Ba.y*.0021,Pc.z+Ba.z*.0021),t.setXYZ(a*vi+u,Ba.x,Ba.y,Ba.z)}}e.needsUpdate=t.needsUpdate=!0}var Lc=new Bt,ss=ne(),ix=new St,as=ne(),Wa=ne(),rl=ne(),J3=(n,e,t,i)=>(as.copy(e).normalize(),Wa.copy(t).addScaledVector(as,-t.dot(as)).normalize(),rl.crossVectors(as,Wa),n.setFromRotationMatrix(ix.makeBasis(as,Wa,rl))),Oe={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},gi=0;function Dm(n,e){gi+=n,_e.time.value=gi;for(let v in M.L)M.L[v]+=(M.T[v]-M.L[v])*(1-Hn(-n*(v==="spill"?9:5)));let t=M.L,i=1-.05*(ln(gi*31)>.93?1:0)-.02*ln(gi*7.3),r=M.flicker>0?ln(gi*43)+ln(gi*71)>.1?1:.12:1;M.flicker=Ir(0,M.flicker-n),_e.lamp.value.set(...Rc.lamp).multiplyScalar(t.lamp*(1+.012*ln(gi*13))*r),_e.corr.value.set(...Rc.corr).lerp(ss.set(1,.8,.58),M.dawn).multiplyScalar(t.corr*i*(M.corrF??1)*(M.dip>0?.03:1)),M.dip=Ir(0,(M.dip||0)-n);let s=_e.flash.value;_e.moon.value.set(...Rc.moon).lerp(ss.set(1,.93,.82),M.dawn).multiplyScalar(t.moon+s*(M.hut?.25:5)),_e.tube.value.set(...Rc.tube).multiplyScalar(t.tube*(M.tubeF??1)),_e.spill.value.set(...Rc.spill).multiplyScalar(t.spill*i),_e.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(_e.moon.value,.012),_e.dawn.value=M.dawn,_e.away.value.set(Ir(0,t.corr)*i*(M.midF??1)*(M.dip>0?.03:1),Ir(0,t.corr)*i*(M.farF??1)*(M.dip>0?.03:1),mt(Nc(M.door)/1.2)),_e.gap.value=t.corr*.95*i*(1-mt(M.door*3)),_e.flash.value*=Hn(-n*7);let a=-ln(ae.rotation.y)*Ai(ae.rotation.x),o=-Ai(ae.rotation.y)*Ai(ae.rotation.x),l=1.35-ae.position.x,c=.25-ae.position.z,u=Rf(l,c),f=mt(((a*l+o*c)/u-.35)/.5)*mt((3.2-u)/2)*na(1,t.lamp);f=Ir(f,mt(-ae.rotation.x*1.4-.5)*(u<1?1:0),na(1,t.tube),na(1,t.spill*1.4)*(S.at==="open"?.85:.7),M.torch&&M.torchOn?.55:0),ae.position.z<-.1&&(f=.3+.55*na(1,ae.position.x>-3.6?M.corrF??1:ae.position.x>-9?M.midF??1:M.farF??1));let h=M.hut?M.hut*M.expo:M.expo*sr(4.1,1,f)*(!M.torch&&["lockRavi","lockLee","low"].includes(S.at)?1.7:1);_e.expo.value+=(h-_e.expo.value)*(1-Hn(-n*(h<_e.expo.value?4:1.3))),M.door+=(M.doorTo-M.door)*(1-Hn(-n*3.4)),M.rattle*=Hn(-n*7),j.door.material?.uniforms&&(j.door.material.uniforms.gain.value=sr(1,.26,mt(Nc(M.door)/1.2))),j.door.rotation.y=M.door+M.rattle*.012*ln(gi*58),j.bolt.position.x=M.boltX+M.bolt*.083+M.rattle*.002*ln(gi*77),j.bolt.rotation.x=-M.boltTurn||0,j.handle.rotation.z=-M.handle*.62-M.rattle*.03*ln(gi*49);for(let v of["lockRavi","lockLee"])M[v]+=(M[v+"To"]-M[v])*(1-Hn(-n*5)),j[v].rotation.y=M[v];M.fanV+=(M.fan-M.fanV)*(1-Hn(-n*.7)),M.fanA=(M.fanA||0)+n*4.4*M.fanV,j.fan0.rotation.y=M.fanA,j.fan1.rotation.y=-M.fanA*.93+1;let d=M.home.recv,p=j.receiver;M.recv+=((M.held?1:0)-M.recv)*(1-Hn(-n*7));let x=mt(M.recv),m=ae.aspect>1,g=S.at==="dial"?.022:0;if(ss.set((m?.125:.07)+g,-.047-g,-.128).applyMatrix4(ae.matrixWorld),J3(Lc,as.set(-.2,-.62,-.74).transformDirection(ae.matrixWorld).clone(),Wa.set(.85,-.42,.1).transformDirection(ae.matrixWorld).clone()),p.position.lerpVectors(d.p,ss,x),p.position.y+=ln(x*xi)*.05,p.quaternion.slerpQuaternions(d.q,Lc,x),M.ring&&!M.held&&(p.position.y+=Nc(ln(gi*95))*.0016*M.ring,p.rotation.z+=ln(gi*88)*.006*M.ring),p.material.uniforms.live.value=x,p.material.uniforms.probe.value.set(.15,.08,.3),M.held){let v=ss.set(0,0,-1).transformDirection(ae.matrixWorld);Is.visible=(1.72-ae.position.x)*v.x+(.87-ae.position.y)*v.y+(.26-ae.position.z)*v.z>.62*Rf(1.72-ae.position.x,.87-ae.position.y,.26-ae.position.z)}else Is.visible=!0;(x>.002||M.ring||!Is.done)&&(Z3(),Is.done=x<=.002&&!M.ring),wn.p_dial.material.uniforms.live.value=1,Dc.rotation.z=-M.dial;for(let v of $e.sheets)v.step(n);nx.rotation.z=-M.minutes/60*2*xi,tx.rotation.z=-M.minutes/720*2*xi;let _=j.torch,A=M.home.torch;M.torchK=(M.torchK||0)+((M.torch?1:0)-(M.torchK||0))*(1-Hn(-n*6));let R=mt(M.torchK);M.low=(M.low||0)+((["desk","book","dial","gap"].includes(S.at)||M.stow?1:0)-(M.low||0))*(1-Hn(-n*5)),ss.set((m?-.21:-.098)-.06*M.low,-.158-.17*M.low+.01*ln(gi*1.4),-.335).applyMatrix4(ae.matrixWorld);let L=Wa.set(.02,.1,-1).transformDirection(ae.matrixWorld).clone();if(M.aim||=L.clone(),M.aim.lerp(L,1-Hn(-n*9)).normalize(),rl.copy(M.aim),as.set(0,1,0).cross(rl).normalize(),Wa.crossVectors(rl,as),Lc.setFromRotationMatrix(ix.makeBasis(as,Wa,rl)),R>.001){let v=M.torchFix||=K3();Lc.multiply(v),_.position.lerpVectors(A.p,ss,R),_.quaternion.slerpQuaternions(A.q,Lc,R)}if(_.material.uniforms.live.value=R,_.material.uniforms.probe.value.set(.04,.03,.12),_e.torch.value+=((M.torch&&M.torchOn?1.25*(1-.75*M.low):0)*(M.torchF??1)-_e.torch.value)*(1-Hn(-n*22)),M.torchSelf&&!M.torch)_e.torch.value+=(.9*(M.torchF??1)-_e.torch.value)*(1-Hn(-n*30)),_e.torchAt.value.set(1.93,.83,.6),_e.torchTo.value.set(-.02,-.015,1).normalize();else if(M.beam){let v=M.beam;v.now=(v.now||0)+(v.k-(v.now||0))*(1-Hn(-n*16)),_e.torch.value=v.now*(.95+.05*ln(gi*23)),(v.cur||=v.to.clone()).lerp(v.to,1-Hn(-n*(v.speed||5))),_e.torchAt.value.copy(v.at),_e.torchTo.value.copy(v.cur).sub(v.at).normalize()}else _e.torchTo.value.copy(M.aim),_e.torchAt.value.copy(ss.set(-.1,-.09,-.34).applyMatrix4(ae.matrixWorld));Cs.visible=R>.5,Cs.visible&&(Cs.position.set((m?-.245:-.128)-.06*M.low,-.222-.17*M.low+.01*ln(gi*1.4),-.215).applyMatrix4(ae.matrixWorld),Cs.quaternion.copy(ae.quaternion).multiply($3));let E=Oe.it.on?Oe.it:Oe.ravi.on?Oe.ravi:null;Pm.visible=!!E&&E.z>-2,E&&Pm.position.set(E.x,.006,E.z+(M.foot??.27));for(let v in Oe){let C=Oe[v],z=j["fig_"+v];z.visible=C.on,C.on&&(z.position.set(C.x,C.y||0,C.z),z.rotation.set(C.rx||0,C.yaw,C.rz||0),z.material.uniforms.probe.value.set(C.lit??1.1,.06,C.warm||0),z.material.uniforms.gain.value=C.gain??(v==="it"?.07:.5))}}var $3=new Bt().setFromAxisAngle(ne(1,0,0),.38).multiply(new Bt().setFromAxisAngle(ne(0,0,1),.95)).multiply(new Bt().setFromAxisAngle(ne(0,1,0),-.22));function K3(){return new Bt().setFromAxisAngle(ne(0,1,0),34*xi/180).multiply(new Bt().setFromAxisAngle(ne(1,0,0),xi/2)).invert()}function Xa(n,e,t=!0){Ha.visible=t,n&&(Ha.position.copy(n),Ha.quaternion.setFromUnitVectors(ss.set(0,1,0),as.copy(e).normalize()))}var jv=new sc,ex=new At,R4=ne();function Hi(n,e){return ex.set(n/innerWidth*2-1,1-e/innerHeight*2),jv.setFromCamera(ex,ae),jv.ray}function Ya(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,ne()):null}function Ln(n,[e,t,i,r,s,a]){let o=0,l=99;for(let[c,u,f,h]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let d=1/(u||1e-9),p=(f-h/2-c)*d,x=(f+h/2-c)*d;if(p>x&&([p,x]=[x,p]),o=Ir(o,p),l=na(l,x),o>l)return null}return o}function Za(n){let e=n.clone().project(ae);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}var Nm=(n,e)=>e*innerHeight/(2*Math.tan(ae.fov*xi/360)*Ir(.05,n.distanceTo(ae.position)));function Um(n,e,t){let i=t.map(Za),r=1/0;for(let s=0;s<i.length;s++){let a=i[s],o=i[s+1]||a,l=o.x-a.x,c=o.y-a.y,u=l*l+c*c,f=u?Ir(0,na(1,((n-a.x)*l+(e-a.y)*c)/u)):0;a.front&&o.front&&(r=na(r,Rf(n-a.x-l*f,e-a.y-c*f)))}return r}function Uc(n,e,t=Hi(n,e)){let i=wn.p_dial,r=ne(0,0,1).applyQuaternion(i.quaternion),s=ss.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,ne()),o=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:V3(o.y,o.x),r:Rf(o.x,o.y),p:a}}var km=(n,e)=>{let t=za(n)-e;return ne(Ai(t)*.0383,ln(t)*.0383,.004).applyQuaternion(wn.p_dial.quaternion).add(wn.p_dial.position)};var ol=[],me={now:0},k=n=>new Promise(e=>ol.push({at:me.now+n,ok:e})),tt=(n,e=1/0)=>new Promise(t=>ol.push({test:n,at:me.now+e,ok:t}));function rx(n){me.now+=n;let e=ol;ol=[];for(let t of e)t.test?.()?t.ok(!0):me.now>=t.at?t.ok(!1):ol.push(t)}var sx=()=>{ol=[]};var ll=["present","wrong","nobody","both","seven"],ox=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",Om=3,lx=()=>{try{return JSON.parse(localStorage.getItem(ox))||{}}catch{return{}}},If=()=>({nights:0,found:[],resume:null,met:!1}),kc=new URLSearchParams(location.search),zm=kc.has("range")||kc.has("bunk")||kc.has("roll"),Ja=zm,Bm=lx();Ja&&Object.assign(Bm,If(),{rhythm:null});var qe=Object.assign({captions:2,bright:1,sound:1,sway:1,assist:0},If(),Bm,Bm.edition===Om?null:If(),{edition:Om});kc.has("bunk")?qe.resume={at:"phone",tin:!0}:kc.has("roll")&&(qe.atRoll=!0);var ax=JSON.stringify(qe);function cx(n){if(n)Ja=!0,Object.assign(qe,If(),{atRoll:n==="roll",rhythm:null,resume:n==="bunk"?{at:"phone",tin:!0}:n==="road"?{at:"range",tin:!0}:null});else{Ja=zm;let e=zm?JSON.parse(ax):lx();for(let t of Object.keys(qe))delete qe[t];Object.assign(qe,JSON.parse(ax),e.edition===Om?e:{})}}var Ei=()=>{try{Ja||localStorage.setItem(ox,JSON.stringify(qe))}catch{}};var b={};function Pf(){for(let n in b)delete b[n];Object.assign(b,{phase:"title",busy:!1,ringing:!1,lifted:null,found:new Set,breaths:[],rub:0})}Pf();var hx={h_light:[0,.1,1.093],y_phone:[0,1.353,1.597],h_phone:[0,3.11,5.518],y_gun:[0,8.788,1.888],h_stupid:[0,10.836,1.994],h_thanks:[0,12.989,.997],h_sunday:[0,14.146,3.808],h_door:[0,18.114,2.733],y_dont:[0,21.007,.999],h_last:[0,22.167,2.31],y_then:[0,24.636,.674],h_found:[0,25.471,5.31],y_look:[0,30.941,2.3],h_look:[0,33.401,5.091],h_face:[0,38.652,4.278],y_who:[0,43.09,1.783],h_batch:[0,45.033,1.043],y_third:[0,46.235,1.507],h_third:[0,47.902,2.926],y_shut:[0,50.988,1.547],y_people:[0,52.694,1.695],h_where:[0,54.549,1.944],y_plank:[0,56.653,4.064],h_twenty:[0,60.877,4.612],y_first:[0,65.649,2.625],h_first:[0,68.434,.977],y_you:[0,69.571,.7],h_draw:[0,70.432,3.832],h_lucky:[0,74.423,.876],s_run:[0,75.459,2.742],h_lee1:[0,78.361,.554],h_lee2:[0,79.075,.706],s_count:[0,79.941,1.434],s_here:[0,81.535,2.113],y_here:[0,83.807,1.413],s_eight:[0,85.38,1.673],s_tan:[0,87.213,.558],s_lim:[0,87.932,.624],s_wee:[0,88.716,.503],s_hafiz:[0,89.379,.735],s_kumar:[0,90.274,.752],s_goh:[0,91.186,.622],s_lee:[0,91.968,.527],s_ravi:[0,92.655,.641],s_ravi2:[0,93.456,.733],r_tan:[0,94.349,.869],r_lim:[0,95.378,.96],r_wee:[0,96.498,.777],r_hafiz:[0,97.435,.755],r_kumar:[0,98.35,1.077],r_goh:[0,99.587,1.403],present:[0,101.15,1.291],r_ravi:[0,102.601,1.048],s_correct:[0,103.81,.95],s_watch:[0,104.919,2.69],y_heard:[0,107.769,3.192],i_relax:[0,111.121,1.324],y_scold:[0,112.605,1.618],i_thanks:[0,114.383,1.118],i_looking:[0,115.661,1.154],i_keep:[0,116.975,1.749],y_tart:[0,118.884,1.513],i_tart:[0,120.557,2.439],y_shoulder:[0,123.155,1.587],i_pain:[0,124.902,.638],i_eyes:[0,125.7,.966],i_fell:[0,126.826,1.312],i_touch:[0,128.298,1.155],i_take:[0,129.613,1.604],i_every:[0,131.377,2.53],y_whowas:[0,134.067,.957],i_wrong:[0,135.184,.902],i_wrong2:[0,136.246,2.279],y_bunk:[0,138.685,1.353],p_lee:[0,140.198,1.809],p_leg:[0,142.167,4.39],i_who:[0,146.717,.878],y_hes:[0,147.756,1.445],i_dont:[0,149.36,1.305],y_why:[0,150.826,.668],i_forgot:[0,151.654,7.5],p_who:[0,159.314,2.538],p_voice:[0,162.012,1.847],p_notme:[0,164.019,3.403],i_good:[0,167.582,1.827],q_sun:[0,169.569,1.723],p_sun:[0,171.452,2.084],i_sun:[0,173.696,2.71],q_gun:[0,176.565,1.676],p_gun:[0,178.401,.529],i_gun:[0,179.09,2.322],q_plank:[0,181.572,1.591],p_plank:[0,183.323,2.084],i_plank:[0,185.567,4.026],q_sho:[0,189.753,1.078],p_sho:[0,190.991,.783],i_sho:[0,191.934,.697],y_sho:[0,192.791,1.282],i_sho2:[0,194.233,2.897],q_tart:[0,197.29,1.614],p_tart:[0,199.064,2.386],i_tart2:[0,201.61,1.027],y_tart2:[0,202.796,1.594],i_tart3:[0,204.55,2.795],q_match:[0,207.505,1.257],i_match:[0,208.922,2.757],p_match:[0,211.839,1.113],p_long:[0,213.112,.926],y_cannot:[0,214.198,2.58],p_both:[0,216.938,7.22],y_both:[0,224.318,2.076],i_how:[0,226.555,1.328],y_how:[0,228.042,1.504],i_please:[0,229.706,2.028],p_nomore:[0,231.894,2.715],p_listen:[0,234.77,1.729],i_listen:[0,236.658,1.822],p_down:[0,238.64,1.118],i_down:[0,239.918,1.176],p_still:[0,241.254,1.718],i_sleep:[0,243.133,1.052],p_weak:[0,244.345,2.024],p_weak2:[0,246.529,3.972],y_wake:[0,250.661,6.114],t_who:[0,256.936,1.704],p_tell:[0,258.8,3.194],y_said:[0,262.154,4.403],p_lee3:[0,266.717,.672],y_what:[0,267.548,1.081],p_story:[0,268.789,2.082],p_rahim:[0,271.03,1.722],y_ravi:[0,272.912,.724],s_medic:[0,273.797,3.391],s_who:[0,277.348,1.524],i_nobody:[0,279.031,2.922],s_first:[0,282.113,3.71],y_said2:[0,285.983,2.938],y_nothere:[0,289.081,2.223],a_out:[0,291.464,3.011],a_nobody:[0,294.635,1.725],s_rahim:[0,296.52,.843],s_know:[0,297.523,2.245],s_wait:[0,299.929,1.776],s_stay:[0,301.864,3.729],m_eat:[0,305.753,2.248],y_wash:[0,308.161,1.518],m_wah:[0,309.839,2.371],y_promise:[0,312.37,1.554],m_quiet:[0,314.084,3.467],m_nice:[0,317.711,2.084],i_cooking:[0,319.955,2.623],s_opened:[0,322.738,5.717],s_died:[0,328.615,2.783],s_counted:[0,331.558,2.884],s_call:[0,334.602,1.891],s_go:[0,336.653,3.048],z_talk:[0,339.862,1.729],z_stay:[0,341.751,2.264],z_late:[0,344.175,1.672],s_back:[0,346.008,.961],s_where:[0,347.129,1.19],y_call:[0,348.479,.714],r_slow:[0,349.354,1.453],y_sorry:[0,350.967,4.239],r_later:[0,355.366,1.859],s_there:[0,357.385,1.733],y_sure:[0,359.277,1.503],y_broke:[0,360.941,1.387],r_carry:[0,362.488,5.018],d_hold:[0,367.666,1.972],d_lift:[0,369.799,2.361],r_plates:[0,372.32,2.837],s_eh:[0,375.317,.583],s_together:[0,376.06,1.876],y_hosp:[0,378.097,1.707],s_seven:[0,379.963,.628],s_rec:[0,380.751,1.267],s_rec2:[0,382.179,1.491],a_here:[0,383.829,1.681],s_nine:[0,385.671,5.846],s_bed:[0,391.676,5.866],s_batch:[0,397.702,3.938],s_sorry:[0,401.8,1.218],a_home:[0,403.178,1.783],s_can:[0,405.121,.634],s_shout:[0,405.915,5.993],y_sorry2:[0,412.068,1.361],r_stupid:[0,413.589,1.075],jeep:[0,414.824,4.2],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6]};var Be,Ps,zc,Oc,Wm,ia,ja,cl,Vm,eo={},Df={},Lf=new Set,Gn={ready:!1,vol:1,muffle:0,inside:0},Hm={},ux=["voice","fx","rain","air","night","fan","dread","zinc"],Q3={rain(){$a("rain",.19,{at:[0,2,9]}),$a("rain",.11,{via:Wm,at:[0,1.5,-2.4],rate:.93})},night(){$a("night",.1,{at:[0,1.5,10]})},zinc(){$a("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){$a("air",.1,{})},fan(){$a("fan",.07,{at:[0,2.7,2.6]})},dread(){$a("dread",0,{},"dread")}},fx=n=>Promise.all(ux.map(e=>rr(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{Hm[e]=t,n?.(),dx(e)}).catch(()=>{Gn.missing=!0})));async function dx(n){let e=Hm[n];!Be||!e||(Hm[n]=null,await new Promise(t=>{Be.decodeAudioData(e,r=>{eo[n]=r,t()},t)?.catch?.(t)}),eo[n]&&Q3[n]?.())}async function Nf(){if(Be){Be.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Be=new(window.AudioContext||window.webkitAudioContext),Gn.ctx=Be,Be.resume();let n=Be.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,Ps=Be.createGain(),Ps.gain.value=0,Ps.gain.linearRampToValueAtTime(1,Be.currentTime+1.2),Ps.connect(n);let e=Be.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(Be.destination),Gn.out=n,zc=Be.createGain(),zc.connect(Ps),Oc=Be.createConvolver(),Oc.buffer=j3(1.25,3.1,3600);let t=Be.createGain();t.gain.value=.55,Oc.connect(t),t.connect(Ps),ia=Be.createBiquadFilter(),ia.type="lowpass",ia.frequency.value=900,ia.Q.value=.3,ja=Be.createGain(),ja.gain.value=.8,Wm=ia,ia.connect(ja),ja.connect(zc);let i=Be.createGain();i.gain.value=.5,ja.connect(i),i.connect(Oc),cl=Be.createBiquadFilter(),cl.type="highpass",cl.frequency.value=420;let r=Be.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=Be.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=Be.createWaveShaper();a.curve=Float32Array.from({length:1024},(l,c)=>Math.tanh((c/512-1)*2.6)*.7),Vm=Be.createGain();let o=Be.createStereoPanner?Be.createStereoPanner():Be.createGain();o.pan&&(o.pan.value=.72),cl.connect(r),r.connect(s),s.connect(a),a.connect(Vm),Vm.connect(o),o.connect(Ps),ux.forEach(dx),Gn.ready=!0}function j3(n,e,t){let i=Be.sampleRate*n|0,r=Be.createBuffer(2,i,Be.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let l=0;l<i;l++){let c=l/i,u=Math.exp(-2*Math.PI*(t*(1-.75*c))/Be.sampleRate);o=o*u+(Math.random()*2-1)*(1-u),a[l]=o*Math.pow(1-c,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])a[l*(1+s*.13)*Be.sampleRate|0]+=.22}return r}function px(n,e=1.1,t=1.15){let i=Be.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,mx(i,n),i}var mx=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function X(n,e={}){let t=hx[n],i=t?t[2]/(e.rate||1):0,r={len:i,stop(){},move(){},gain(){}};if(!Be||!t||!eo[t[0]?"fx":"voice"])return r;let s=Be.createBufferSource(),a=Be.createGain(),o=a,l,c=Be.currentTime+(e.delay||0)+.003;if(s.buffer=eo[t[0]?"fx":"voice"],s.playbackRate.value=e.rate||1,a.gain.value=e.g??1,s.connect(a),e.lp){let f=Be.createBiquadFilter();f.type="lowpass",f.frequency.value=e.lp,a.connect(f),o=f}if(e.at&&(l=px(e.at,e.ref,e.roll),o.connect(l),o=l),e.via==="phone")o.connect(cl);else if(e.via==="out")o.connect(Wm);else{o.connect(zc);let f=e.wet??(e.via==="head"?0:.5);if(f){let h=Be.createGain();h.gain.value=f,(e.at?l:o).connect(h),h.connect(Oc)}}s.start(c,t[1],t[2]+.03);let u={len:i,stop(f=.08){try{a.gain.setTargetAtTime(0,Be.currentTime,f/3),s.stop(Be.currentTime+f)}catch{}},move(f){l&&mx(l,f)},gain(f,h=.1){a.gain.setTargetAtTime(f,Be.currentTime,h)}};if(e.face&&s.buffer.copyFromChannel){let f=new Float32Array(960),h=s.buffer;u.energy=()=>{let d=Be.currentTime-c;if(d<0||d>=i||!Lf.has(u))return 0;let p=Math.floor((t[1]+d)*h.sampleRate);if(p+f.length>h.length)return 0;h.copyFromChannel(f,0,p);let x=0;for(let m=0;m<f.length;m+=4)x+=f[m]**2;return Math.min(1,Math.sqrt(x/(f.length/4))*7)}}return Lf.add(u),s.onended=()=>{Lf.delete(u),s.disconnect(),a.disconnect(),l?.disconnect()},u}function $a(n,e,t,i){if(!eo[n])return;let r=Be.createBufferSource(),s=Be.createGain(),a=s;if(r.buffer=eo[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let l=px(t.at,3,.8);s.connect(l),a=l}a.connect(t.via||zc),r.start(0,Math.random()*eo[n].duration);let o=i||n+(t.via?"Out":"");Gm[o]!=null&&(s.gain.value=e*Gm[o]),Df[o]={v:s,g:e,s:r}}var Gm={zinc:0},et=(n,e,t=.8)=>{Gm[n]=e;let i=Df[n];i&&i.v.gain.setTargetAtTime(e*i.g,Be.currentTime,t)},Gi=(n,e=1.6)=>{let t=Df.dread;t&&t.v.gain.setTargetAtTime(n,Be.currentTime,e)};function Pt(n=0,e=.25,t=0){if(!Be)return;let i=Be.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=Df[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var Fc;function or(n){if(!Be)return;if(Fc){let c=Fc;Fc=null,c.g.gain.setTargetAtTime(0,Be.currentTime,.01),setTimeout(()=>{c.o.stop(),c.n?.stop()},90)}if(!n)return;let e=Be.createGain(),t=Be.createOscillator();t.frequency.value=425;let i=Be.currentTime,r=Be.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(cl),n==="ring"){r.gain.setValueAtTime(0,i);for(let c=0;c<12;c++)for(let[u,f]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+c*3+u),r.gain.setValueAtTime(0,i+.5+c*3+f)}if(n==="busy")for(let c=0;c<40;c++)r.gain.setValueAtTime(.055,i+c*1.5),r.gain.setValueAtTime(0,i+c*1.5+.75);t.start(),Fc={g:e,o:t};let s=Be.createBufferSource(),a=Be.sampleRate*2,o=Be.createBuffer(1,a,Be.sampleRate),l=o.getChannelData(0);for(let c=0;c<a;c++)l[c]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=o,s.loop=!0,s.connect(e),s.start(),Fc.n=s}var Ka=new H,Qa=new H;function gx(n){if(!Be)return;let e=Be.listener,t=ae.position;Ka.set(0,0,-1).applyQuaternion(ae.quaternion),Qa.set(0,1,0).applyQuaternion(ae.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=Ka.x,e.forwardY.value=Ka.y,e.forwardZ.value=Ka.z,e.upX.value=Qa.x,e.upY.value=Qa.y,e.upZ.value=Qa.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(Ka.x,Ka.y,Ka.z,Qa.x,Qa.y,Qa.z));let i=850+1700*Gn.muffle+9e3*Gn.inside,r=1-Math.exp(-n*8);ia.frequency.value+=(i-ia.frequency.value)*r,ja.gain.value+=(.8+.55*Gn.muffle+.3*Gn.inside-ja.gain.value)*r}var Uf=n=>{Be&&(n?Be.suspend():Be.resume())},vx=()=>{for(let n of Lf)n.stop(.05);or(null)},kf=n=>{Gn.vol=n,Ps&&Ps.gain.setTargetAtTime(n,Be.currentTime,.1)};var ei=n=>document.querySelector(n),Lr=ei("#cap"),to=ei("#hint"),Bc=ei("#card"),no=ei("#mark"),ul=ei("#form"),yx=0,Ym=0;function $t(n,e="",t=2.6,i=1){if(qe.captions<i)return;if(Lr.innerHTML="",e){let s=document.createElement("b");s.textContent=e,Lr.append(s)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",Lr.append(r),Lr.className="on",yx=me.now+t}async function Re(n,e=4){$t(n,"",e-.25,0),await k(e)}function Wt(n,e=6){to.textContent=n,to.className="on",Ym=me.now+e}var Yt=()=>{Ym=0,to.className=""};async function yi(n,e,t=4.2){Bc.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,Bc.append(s)}Bc.className="on",await k(t),Bc.className="",await k(1.1)}var Ri=null;function Ft(n,e=1.2){return Ri={a:_e.shut.value,b:n,t:0,d:e},k(e)}function hl(n){let e=innerWidth>innerHeight,t=S.at==="cradle"||S.at==="dial"?"phone":S.at==="decide"?e?"margin":"page":["bank","signal","search"].includes(S.at)||["edge","bedside"].includes(S.at)&&e?"top":"";t!==hl.place&&(hl.place=t,to.toggleAttribute("data-phone",t==="phone"),to.dataset.place=Lr.dataset.place=t);let i=innerHeight<510&&e&&(S.at==="book"||S.at==="orders");if(i!==hl.reading&&(hl.reading=i,Lr.style.top=i?"env(safe-area-inset-top, 0px)":"",Lr.style.bottom=i?"auto":"",Lr.style.left=Lr.style.right=i?"max(58px, env(safe-area-inset-right))":""),me.now>yx&&(Lr.className=""),me.now>Ym&&(to.className=""),Ri){Ri.t=Math.min(1,Ri.t+n/Ri.d);let r=Ri.t*Ri.t*(3-2*Ri.t);_e.shut.value=Ri.a+(Ri.b-Ri.a)*r,Ri.t===1&&(Ri=null)}}var _x=()=>{Vc=null,ei("#say").hidden=!0,document.documentElement.style.setProperty("--say","0px"),ei("#glint").hidden=!0,Lr.className=to.className=Bc.className="",Ri=null},Pr=ei("#say"),Vc=null;function Wn(n){ra(null),Pr.innerHTML="",Pr.classList.toggle("long",n.length>4);for(let t of n){let i=document.createElement("button");i.type="button",i.textContent=t.t,i.className=t.act?"act":"",i.dataset.id=t.id,i.onclick=()=>{Pr.dataset.live&&(bx?.(10),ra(t.id))},Pr.append(i)}Pr.hidden=!1,delete Pr.dataset.live,Zm();let e=me.now;return tt(()=>me.now-e>.35).then(()=>{Pr.dataset.live=1}),new Promise(t=>{Vc=t})}function ra(n){let e=Vc;Vc=null,Pr.hidden=!0,Zm(),e?.(n)}var Zm=()=>{let n=innerWidth>innerHeight&&innerHeight<=500,e=document.documentElement;e.classList.toggle("sayBeside",!Pr.hidden&&n),e.style.setProperty("--say",Pr.hidden||n?"0px":Pr.offsetHeight+"px")};addEventListener("resize",()=>Zm());var Ff=()=>!!Vc,bx=null,wx=n=>{bx=n},xx=0,Sx=n=>{clearTimeout(xx),no.classList.remove("rest"),xx=setTimeout(()=>no.classList.add("rest"),n)},so=n=>{no.hidden=!n,n&&(ei("#chapters").hidden=!0,Sx(9e3))};addEventListener("pointerdown",n=>{!no.hidden&&n.clientY<innerHeight*.16&&Sx(4e3)},!0);var io={on:!1},Ci={again(){},release(){}},eT=[["Captions",()=>["off","voices","voices and sounds"][qe.captions],()=>{qe.captions=(qe.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((qe.bright-.75)/.25)]||"normal",()=>{qe.bright=qe.bright>=1.5?.75:qe.bright+.25}],["Sound",()=>["off","half","full"][Math.round(qe.sound*2)],()=>{qe.sound=qe.sound>=1?0:qe.sound+.5,kf(qe.sound)}],["Head movement",()=>qe.sway?"natural":"steady",()=>{qe.sway=qe.sway?0:1}]];function Mx(){ei("#task").textContent=Ci.task?.()||"Listen to Ravi.";let n=ul.querySelector("ul");n.innerHTML="";for(let[e,t,i]of eT){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),Ei(),Mx()},r.append(s),n.append(r)}ei("#leaveChapter").hidden=!Ja,ei("#found").textContent=(Ja?"Chapter replay \xB7 ":"Endings found \xB7 ")+qe.found.length+" of "+ll.length}function ao(n){io.on!==n&&(n&&Ci.release(),io.on=n,ul.hidden=!n,Uf(n),n&&Mx())}var ro=ei("#contents"),Xm=ei("#chapters");function Of(n){ro.hidden=!n,Xm.hidden=n,n?ro.querySelector("button").focus():Xm.focus()}Xm.onclick=()=>Of(!0);ei("#closeContents").onclick=()=>Of(!1);ro.onclick=n=>{n.target===ro&&Of(!1)};for(let n of ro.querySelectorAll("[data-start]"))n.onclick=()=>{ro.hidden=!0,Ci.chapter(n.dataset.start)};ei("#leaveChapter").onclick=()=>{ao(!1),Ci.chapter(null)};no.onclick=()=>ao(!0);ul.querySelector("#back").onclick=()=>ao(!1);ul.querySelector("#again").onclick=()=>{ao(!1),Ci.again()};ul.addEventListener("click",n=>{n.target===ul&&ao(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!no.hidden?ao(!0):document.hidden?Uf(!0):io.on||Uf(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&(ro.hidden?no.hidden||ao(!io.on):Of(!1))});var qm=/[?&]fps/.test(location.search)?ei("#fps"):null;qm&&(qm.hidden=!1,setInterval(()=>{qm.textContent=`${Math.round(vt.fps)} fps  ${vt.ms.toFixed(1)} ms  x${vt.scale.toFixed(2)}${vt.half?"  steady 30":""}`},400));var g0={};mg(g0,{FOOT:()=>r0,SLEEPERS:()=>yl,addTargets:()=>ha,bookPoint:()=>uo,boxAt:()=>Ls,buzz:()=>Ve,cancel:()=>_l,choiceAt:()=>Xf,coverAt:()=>la,down:()=>f0,drawRoll:()=>ca,frameRow:()=>o0,hand5:()=>zx,hangUp:()=>Ds,holeMax:()=>$c,inspect:()=>Zc,keepTargets:()=>u0,lean:()=>lT,lift:()=>Dr,move:()=>d0,newRoll:()=>c0,on:()=>ht,pen:()=>Je,penHold:()=>Zf,penRest:()=>Kc,pencilAt:()=>Vx,pick:()=>Yx,putBack:()=>h0,putDown:()=>Yf,reframe:()=>l0,resetTouch:()=>$f,rollPage:()=>Wi,stepTouch:()=>m0,touch:()=>qn,up:()=>p0,walk:()=>ii,writeTick:()=>fT});var{PI:Rx,cos:Gc,sin:dl,exp:tT}=Math,sa=(n,e,t)=>new H(n,e,t);function aa([n,e],t,i){let r=[],s=[],a=[],o=[],l=6;for(let[c,u]of[[n[1],0],[e[1],l]])for(let f=0;f<l;f++){let h=f/l*2*Rx;if(r.push(Gc(h)*t,c,dl(h)*t),s.push(Gc(h),0,dl(h)),a.push(...i.map(d=>(d/255)**2*255),255),!u){let d=(f+1)%l;o.push(f,f+l,d,d,f+l,d+l)}}return new Fe(Qn(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(a),new Uint16Array(o)),vn({vcol:!0,live:1}))}var co=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function Bf(){let n=aa([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=aa([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var Jm=n=>(n.layers.enable(1),n.frustumCulled=!1,n),be={on:!1,at:sa(0,0,0),arm:sa(0,0,-1),up:sa(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1},ti,jm,oo,e0,zf,Cx,Hc=[],Wc=[];function nT(){let n=[[.09,.025,.38],[.094,.041,.75],[.098,.046,1.15],[.106,.046,.95],[.108,.044,.65],[.116,.047,1.12],[.14,.05,.95],[.148,.047,.68],[.166,.051,1],[.198,.056,.94],[.215,.055,.7],[.235,.06,1],[.38,.067,.73]],e=[],t=[],i=[],r=[],s=32;n.forEach(([o,l,c],u)=>{for(let f=0;f<s;f++){let h=f*2*Rx/s,d=Gc(h),p=dl(h),x=dl(5*h+14*o)*.003+Gc(8*h-6*o)*.001;e.push(.009+.16*(o-.09)+d*(l+x),-.007-.06*(o-.09)+p*(l+x),o+.003*dl(3*h)),t.push(d,p,u<2?-.9:0);let m=c*(.94+x*40);if(i.push(20*m,24*m,14*m,255),u){let g=u*s+f,_=u*s+(f+1)%s;r.push(g-s,_-s,g,_-s,_,g)}}});let a=Qn(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r));return new Fe(a,vn({vcol:!0,live:1,gain:.39,probe:[.4,.55,.6]}))}function Ix(){let{P:n,N:e}=Lt.poses(),t=Lt.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=$m[0],i[o+1]*=$m[1],i[o+2]*=$m[2];for(let o=0;o<r.length;o+=3){let l=r[o];r[o]=r[o+1],r[o+1]=l}let s=(o,l)=>{o=o.slice();let c=0,u=0,f=0;if(l)for(let h=0;h<o.length;h+=3)Math.abs(o[h+2]-Km+.006)<.006&&(c-=o[h],u+=o[h+1],f++);for(let h=0;h<o.length;h+=3)if(o[h]=-o[h],l&&o[h+2]>Km){let d=o[h]-c/f,p=o[h+1]-u/f,x=Math.min(1,.02/Math.hypot(d,p));o[h+2]=Km,o[h]=c/f+d*x,o[h+1]=u/f+p*x}return o},a=o=>{o=s(o);let l=Lt.ring*3;return o.copyWithin(o.length-l,o.length-2*l,o.length-l),o};oo=[s(n.fist,!0),s(e.fist),a(n.fist)],e0=[s(n.relax,!0),s(e.relax),a(n.relax)],t.attributes.position.array.set(oo[0]),t.attributes.normal.array.set(oo[1]),Cx=vn({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),zf=vn({vcol:!0,live:1}),co(zf),ti=Jm(new Fe(t,zf)),ti.visible=!1,Ze.add(ti),jm=nT(),ti.add(jm);for(let o=0;o<2;o++){let l=Jm(Bf());Jm(l.head),l.visible=!1,Ze.add(l),Hc.push(l)}for(let o=0;o<2;o++){let l=Bf();l.visible=!1,l.frustumCulled=!1,Ze.add(l),Wc.push(l)}}var Tx=-1,$m=[.37,.335,.32],Km=.045,Ax=sa(),Qm=sa(),fl=sa(),Ex=new St,lo=sa(),Vf=sa(0,1,0),iT=[[.04,-.026,-.047],[.04,-.012,-.05]],rT=[.018,-.033,-.062];function Px(n){let e=be.bare||be.whole;jm.visible=!!be.bare,ti.visible=be.on||be.k>.02,be.k+=((be.on?1:0)-be.k)*(1-tT(-n*5));for(let t of Hc)t.visible=!1;if(ti.visible){ti.material=_e.bare.value?zf:Cx;for(let t of Hc)t.material=t.head.material=ti.material;if(be.hold?.(),be.open+(e?2:0)!==Tx){Tx=be.open+(e?2:0);let t=e?2:0,i=ti.geometry.attributes.position,r=ti.geometry.attributes.normal,s=be.open*be.open*(3-2*be.open);for(let a=0;a<i.array.length;a++)i.array[a]=oo[t][a]+(e0[t][a]-oo[t][a])*s,r.array[a]=oo[1][a]+(e0[1][a]-oo[1][a])*s;i.needsUpdate=r.needsUpdate=!0}fl.copy(be.arm).normalize(),Qm.copy(be.up).addScaledVector(fl,-be.up.dot(fl)).normalize(),Ax.crossVectors(Qm,fl),Ex.makeBasis(Ax,Qm,fl),ti.quaternion.setFromRotationMatrix(Ex),ti.position.copy(be.at).addScaledVector(fl,be.hold?0:(1-be.k)*.3),ti.updateMatrixWorld(),Hc.forEach((t,i)=>{if(!be.show[i])return;if(t.visible=!0,be.open>.5){t.position.copy(lo.set(...rT)).applyMatrix4(ti.matrixWorld),t.quaternion.setFromUnitVectors(Vf,lo.set(-.9,0,-.42).normalize().transformDirection(ti.matrixWorld));return}let r=lo.set(1,(be.hold?.48:.1)*(i?1:-1),-.12).normalize().transformDirection(ti.matrixWorld).clone();t.quaternion.setFromUnitVectors(Vf,r),t.position.copy(lo.set(...iT[i])).applyMatrix4(ti.matrixWorld).addScaledVector(r,-.03+.016+(be.hold&&!i?.009:0)+.034*be.pull[i])})}}var pl=n=>Hc[n].head.localToWorld(lo.set(0,.042,0)).clone(),ml=[1.585,.7735,.545],Lx=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(Vf,lo.set(dl(r),0,Gc(r)))};function lr(n){for(let e of Wc)e.visible=!1;n==="desk"&&Lx(Wc[0],...ml,2.2)}function Dx(n,e){let t=Wc[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(Vf,lo.copy(e).normalize())}function Hf(n,e,t,i,r=0){for(let s=0;s<2;s++){let a=Wc[s];a.visible=s<n,s<n&&Lx(a,-.022+(n>1?s?.02:-.018:0),.0016,e+(t-e)*i,1.35+(s?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:Zt,min:Ur,max:kr,exp:vl,hypot:fo,PI:xl,floor:rI}=Math,ht={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){},retryCall(){}},Ve=n=>{try{navigator.vibrate?.(n)}catch{}},s0=ne(0,1,0),a0={sx:.2,sy:-.42,sz:-.3},hi=0;function qn(n,e,t,i=.55,r=s0){mn(()=>({at:n,up:r}),e,t),hi=me.now+i}var _i=(n=.12)=>{hi=me.now+n};async function ii(n){b.hunt&&n==="d42"&&S.at!=="d43"&&(n="d43");let e=xt[S.at].out,t=xt[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(S.at)&&!await ii("d44")||n!=="open"&&!await ii("open"))||t&&!e&&!["door","open"].includes(S.at)&&!await ii("open"))return!1;M.held&&!["desk","dial"].includes(n)&&Ds(),b.lifted&&h0(),S.at!==n&&((xt[n].stand||xt[S.at].stand)&&X("cloth",{g:.25}),zn(),ht.look(n));let i=await yt(n);return i&&e&&n==="open"&&S.at==="open"&&b.phase==="night"&&ht.returned(),i&&n==="book"&&S.at==="book"&&b.phase==="night"&&ht.page($e.top),i}var sT=n=>!n.at||n.at.includes(S.at)&&S.t>.8;function Dr(){M.held||(M.held=!0,M.liftedAt=me.now,M.hangAsk=0,M.ring=0,X("pick",{at:[1.72,.9,.25],g:.8}),Ve(12),mn(()=>({at:ne(.012,.012,.022).applyQuaternion(j.receiver.quaternion).add(j.receiver.position),up:ne(1,.3,.55).transformDirection(ae.matrixWorld)}),"grip","m"),hi=1/0,ht.lift())}function Ds(){M.held&&(M.held=!1,or(null),X("clack",{at:[1.72,.85,.25],g:.7}),_i(.4),ht.hang())}function Yf(){return!M.held||me.now-M.liftedAt<2.4?!1:b.talking&&!(me.now<M.hangAsk)?(M.hangAsk=me.now+3.2,Wt("Tap once more to hang up",3),!1):(Yt(),Ds(),!0)}var cs=null,$c=n=>za(n)+.24;function aT(n,e){return cs={i:n,turn:0,full:!1,back:!1,last:0},hi=1/0,mn(()=>({at:km(n,M.dial),up:ne(0,1,.3),...a0}),"point","i"),{move(t,i){let{a:r,r:s}=Uc(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));Ox(Et(cs.turn+a,0,$c(n)))}e=r},up(t){if(t.cancelled)cs.full=!1;else if(!t.moved){cs.auto=!0;return}cs.back=!0,_i(.2)}}}function Ox(n){let e=cs;e.turn=n,M.dial=n,Zt(n-e.last)>.13&&(e.last=n,X("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>$c(e.i)-.07&&(e.full=!0,X("tap",{at:[1.71,.85,.33],g:.9}),Ve(10))}function oT(n){let e=cs;if(e&&(e.auto&&(Ox(Ur($c(e.i),e.turn+n*7)),e.full&&e.turn>=$c(e.i)-.001&&(e.auto=!1,e.back=!0,_i(.1))),e.back&&(e.turn=kr(0,e.turn-n*5.6),M.dial=e.turn,Zt(e.turn-e.last)>.24&&(e.last=e.turn,X("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;cs=null,e.full&&ht.digit(t)}}var Nr=Am[0],hs=Am[1],Ls=n=>({x:650,y:Rs(n)-12}),uo=n=>{let e=Ya(n,1,$e.y+.015);return e&&{u:(e.x-$e.x)/$e.w+.5,v:(e.z-$e.z)/$e.h+.5,p:e}},Wi={base:null,page:null,ticks:[],smudge:0,seven:0,thumb:0},zx=()=>qe.stroke||{tilt:0,hold:.3},qc=628,Xc=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sa"+n))||0;function o0(){let n=innerWidth>innerHeight,e=Math.tan(_m()*xl/360),t=$e.w/Nr,i,r,s,a;if(n)i=.54,a=0,r=Ur(kr(innerWidth*.32,150+Xc("l")),innerWidth-748*i-Xc("r")),s=innerHeight-24-Xc("b"),document.documentElement.style.setProperty("--margin",r+"px");else{let d=62+Xc("t"),p=innerHeight-88-Xc("b");i=Ur(innerWidth/668,(p-d)/850),a=384,r=innerWidth/2,s=p-.35*kr(0,p-d-860*i)}let o=1.351,l=ne(0,-Math.sin(o),-Math.cos(o)),c=ne(0,Math.cos(o),-Math.sin(o)),u=t*innerHeight/(2*e*i),f=l.clone().addScaledVector(ne(1,0,0),(r/innerWidth*2-1)*e*ae.aspect).addScaledVector(c,(1-2*s/innerHeight)*e),h=os(a/Nr,898/hs).addScaledVector(f,-u);xt.decide={p:h.toArray(),at:h.clone().add(l).toArray(),look:[.05,.06,.05]}}var lT=(n=1.2)=>(o0(),yt("decide",n));function l0(){S.at==="decide"&&(o0(),S.p.set(...xt.decide.p),S.ox=S.oy=0,S.from&&S.from.b.copy(S.p))}function Xf(n,e,t=0){let i=uo(Hi(n,e));if(!i)return"";let r=(c,u)=>Za(os(c/Nr,u/hs)),s=(c,u,f)=>fo(c.x-u.x,c.y-u.y)/f,a=s(r(600,qc),r(700,qc),100),o=s(r(650,qc-50),r(650,qc+50),100),l=i.u*Nr;return Zt(i.v*hs-qc)*o>Ur(24,62*o*.72)+t?"":l>650-kr(34,23/a)-t/a&&l<Nr+6?"box":l>44&&l<482+t/a?"name":""}var oa={on:""};function t0(n){if(oa.on!==n)if(oa.on=n,ca(),n){let e=n==="box"?[654,624]:[470,634];Zf(),Je.tu=e[0]/Nr,Je.tv=e[1]/hs,Je.tup=.004}else Kc()}var Bx=()=>b.deciding&&!b.verdict||b.paradeChoice&&!b.morningAnswer;function cT(n){let e=Xf(n.x0,n.y0),t=!!e;return t&&(t0(e),Ve(8),X("tap",{at:[1.46,.78,.45],g:.22,rate:1.4})),{move(i,r){t&&Xf(i,r,9)!==e&&(t=!1,t0(""))},up(i){if(t0(""),!(!t||i?.cancelled||!Bx())){if(b.paradeChoice)b.morningAnswer=e==="name"?"ask":"tick";else{b.verdict=e==="name"?"missing":"present";let r=Ls(5),s=Za(os(r.x/Nr,r.y/hs));qe.stroke={tilt:+Et((i.x-s.x)/60,-.3,.3).toFixed(3),hold:+Et(me.now-n.t0,.12,1.1).toFixed(2)}}Ve(18)}}}}var hT=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function c0(n,e=!1){let t=Wi;return t.base=Hv([],e),t.total=n.every(i=>i),t.page=hT(t.base),t.ticks=n.slice(),t.smudge=t.seven=t.thumb=0,t.drops=[],ca(),t.page}function ca(n=-1,e=1){let t=Wi,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),(b.deciding||b.paradeChoice)&&(i.save(),i.fillStyle=oa.on==="name"?"rgba(120,34,12,.42)":"rgba(172,65,20,.15)",i.fillRect(102,599,400,56),oa.on==="name"&&(i.fillStyle="#5d1a0e",i.fillRect(122,650,346,5)),oa.on==="box"&&(i.fillStyle="rgba(120,34,12,.42)",i.fillRect(617,600,66,55)),i.strokeStyle=oa.on==="box"?"#5d1a0e":"#872f1b",i.lineWidth=oa.on==="box"?8:4,i.strokeRect(617,600,66,55),i.restore()),b.secondMark&&il(i,578,Ls(5).y,b.secondMark,"#342b26"),b.phase==="roll"&&b.verdict==="missing"&&dt(i,"MISSING",476,638,25,"form","#84291f"),t.ticks.forEach((s,a)=>{if(s||a===n){let o=Ls(a);il(i,o.x,o.y,a===n?e:1,void 0,1,a===5&&b.phase!=="last"?zx().tilt:0)}}),t.thumb&&Bv(i,462,878,t.thumb),t.smudge&&!t.ticks[5]){let s=Ls(5);il(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&il(i,s.x,s.y)}t.total&&(dt(i,"8",440,904,54,"lee","#1b2450"),t.seven||dt(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(t.total&&zv(i,432,886,44,"#3a3836",5),dt(i,"7",486,904,54,"lee","#3a3836"),dt(i,"1",658,904,50,"lee","#3a3836"));for(let[s,a,o]of t.drops||[]){let l=i.createRadialGradient(s,a,1,s,a,o*1.5);l.addColorStop(0,"rgba(46,50,72,.34)"),l.addColorStop(.7,"rgba(70,60,48,.30)"),l.addColorStop(.86,"rgba(60,48,34,.46)"),l.addColorStop(1,"rgba(70,58,40,0)"),i.fillStyle=l,i.beginPath(),i.ellipse(s,a,o*1.5,o*1.35,.3,0,7),i.fill()}let r=$e.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var qf=ne(.8,.46,.6).normalize();function Vx(n,e,t=.002,i=!1){let r=os(n,e,t);return i?Xa(r.clone().addScaledVector(qf,.1695),qf.clone().negate()):Xa(r,qf),r}var Je={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function Zf(n=!0){Je.on=n,n?(Je.lay=!1,mn(()=>({at:Je.p.clone().addScaledVector(qf,Je.rub?.07:.06),up:ne(-.45,1,.25),...a0}),"pinch","i"),hi=1/0):_i(0)}function Kc(){Je.on=!1,Je.lay=!0,_i(0)}var Jc=null;function uT(){let n=b.phase==="night"&&!b.busy&&!b.corrected&&S.at==="book"&&S.t>=1&&$e.top===1&&$e.sheets[1]?.f<.05&&(b.reveal||b.read.has("faizal"))&&!Ii?.h&&!ni;if(n&&!Je.on){let e=Ls(5);Je.offer=Je.rub=!0,Je.tu=e.x/Nr+.02,Je.tv=e.y/hs+.03,Je.tup=.012,Zf()}else!n&&Je.offer&&(Je.offer=!1,Ii?.h?b.rubbing||(Je.on=Je.rub=!1,Je.lay=!0):(Je.rub=!1,Kc()))}function fT(n){Jc={i:n,k:0},X("tick",{at:[1.46,.78,.45],g:.8})}function dT(n){ni?.alone&&(S.at==="book"&&$e.top===1?Gx(n):Jf()),uT();let e=1-vl(-n*13);if(Je.u+=(Je.tu-Je.u)*e,Je.v+=(Je.tv-Je.v)*e,Je.up+=(Je.tup-Je.up)*e,Jc){let t=Jc;t.k=Ur(1,t.k+n*2.6);let i=Ls(t.i),r=Ur(1,t.k*2.6),s=kr(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),o=i.y-2+20*r-46*s;Je.u=Je.tu=a/Nr,Je.v=Je.tv=o/hs,Je.up=6e-4,Je.tup=6e-4,ca(t.i,t.k),t.k===1&&(Wi.ticks[t.i]=1,ca(),Jc=null,Je.tup=.018)}if(Je.on)Je.p=Vx(Je.u,Je.v,Je.up,Je.rub);else if(Je.lay){let t=$e.sheets[$e.top];t&&t.canvas===Wi.page&&t.f<.05?Xa(os(S.at==="decide"?.915:.93,.86,.005),ne(-.04,.012,-1)):Xa(os(1.1,.86,-.012),ne(.06,.01,-1))}else Xa(null,s0,!1)}var ni=null;function pT(n){let e=n.x0,t=n.y0,i=me.now,r=0,s=null,a=Ls(5),o={u:a.x/Nr,v:a.y/hs};return Je.offer=!1,ni={at:{...o},home:o,begun:!1,sound:0,alone:!1},b.rubbing=Je.rub=!0,Zf(),Je.tup=.001,Je.tu=o.u,Je.tv=o.v,{step(l){!s&&(ni?.begun||me.now-i>.4)&&Gx(l)},move(l,c){if(s)return s.move(l,c);if(!ni)return;let u=uo(Hi(l,c)),f=fo(l-e,c-t);if(e=l,t=c,r+=f,!u)return;let h=Zt(u.u-o.u)>.15||Zt(u.v-o.v)>.075;if(h&&!ni.begun)return ni=null,b.rubbing=Je.rub=!1,Kc(),s=Wx(n),s.move(l,c);ni.at.u=Et(u.u,o.u-.05,o.u+.05),ni.at.v=Et(u.v,o.v-.03,o.v+.03),!h&&(ni.begun||r+(b.scrubs||0)>(Zt(l-n.x0)>Zt(c-n.y0)?12:42))&&Hx(Ur(f,40)/700)},up(l){if(s)return s.up(l);ni&&(ni.begun||(b.scrubs=(b.scrubs||0)+r,X("tap",{at:[1.46,.78,.47],g:.3}),ht.dab()),b.rub>.5&&!b.corrected&&!l?.cancelled?ni.alone=!0:Jf())}}}function Jf(){ni=null,b.rubbing=Je.rub=!1,b.corrected||Kc()}function Hx(n){if(b.corrected||b.busy||b.phase!=="night")return;let e=ni;e.begun||(e.begun=!0,ht.pull("rub")),b.rub=Ur(b.rubMax??1,b.rub+n),Wi.ticks[5]=0,Wi.smudge=kr(.1,b.rub),ca(),me.now>e.sound&&(e.sound=me.now+.17,X("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),b.rub>=1&&(b.corrected=!0,Jf(),ht.rubbed())}function Gx(n){let e=ni;if(!e)return;if(b.busy||b.phase!=="night"){Jf();return}let t=me.now*15;Je.tu=e.at.u+.03*Math.sin(t),Je.tv=e.at.v+.012*Math.sin(t+.5),Hx(n*(e.alone?.36:.27))}function Wx(n){let e=$e,t=e.sheets.length-1,i=0,r=null,s=!1,a=n.y0,o=uo(Hi(n.x0,n.y0));return{step(){s||i||!o||e.top<2||b.phase!=="night"||S.at!=="book"||S.t<1||me.now-n.t0<.3||(s=!0,Ve(8),Yt(),Nx(o.v),yt("reading",.45))},move(l,c){if(s){xt.reading.v=Et(xt.reading.v-(c-a)/innerHeight*.8,.16,.86),a=c,Nx(xt.reading.v),S.at==="reading"&&S.t>=1?S.p.set(...xt.reading.p):S.from&&S.from.b.set(...xt.reading.p);return}let u=(n.y0-c)/(innerHeight*.34);if(!i&&Zt(u)>.03){if(i=u>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,X("page",{at:[1.4,.78,.45],g:.55,rate:.95}),mn(()=>({at:os(.8,Et(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(xl*Et(r.f))),up:ne(-.2,1,.2),...a0}),"pinch","i"),hi=1/0}r&&(r.to=i>0?Et(u):Et(1+u))},up(l){if(s){yt("book",.45);return}if(r){r.held=!1;let c=i>0?r.to:1-r.to;!l.cancelled&&c>.22?(qa(i),ht.page(e.top)):r.to=i>0?0:1,_i(.1)}else if(!l.cancelled&&!l.moved&&!i){let c=uo(Hi(l.x,l.y));c&&c.v>.55&&e.top<t?(qa(1),X("page",{at:[1.4,.78,.45],g:.55}),ht.page(e.top)):c&&c.v<.2&&e.top>1&&(qa(-1),X("page",{at:[1.4,.78,.45],g:.55}),ht.page(e.top))}}}}function Nx(n){let e=Math.tan(_m()*xl/360),t=$e.w*(ae.aspect>1?1.06:.86),i=kr(.13,t/(2*e*ae.aspect)),r=os(ae.aspect>1?.5:.46,n);xt.reading.v=n,xt.reading.p=[r.x,r.y+i,r.z+.012],xt.reading.at=r.toArray()}var gt=null,i0=new H,Ux=new Bt;function Zc(n){let e=wn[n];if(gt)return;gt={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},Ze.attach(e),gt.p1=e.position.clone(),gt.q1=e.quaternion.clone(),b.lifted=n,X("page",{g:.35,rate:1.25});let t=Ts[n].w,i=Ts[n].h,r=Math.tan(ae.fov*xl/360);gt.d=kr(t/(2*r*ae.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),mn(()=>({at:ne(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:ne(.5,.45,.7).transformDirection(ae.matrixWorld)}),"pinch","t"),hi=1/0,ht.find(n)}function h0(){!gt||!gt.to||(gt.to=0,_i(.05),X("page",{g:.25,rate:1.1}))}function mT(n){if(!gt)return;gt.k+=(gt.to-gt.k)*(1-vl(-n*8));let e=mt(gt.k),t=gt.m;i0.set(0,.012+.002*Math.sin(me.now*1.3),-gt.d).applyMatrix4(ae.matrixWorld),Ux.copy(ae.quaternion),gt.to||(gt.parent.updateWorldMatrix(!0,!1),gt.p1.copy(gt.p0).applyMatrix4(gt.parent.matrixWorld),gt.parent.getWorldQuaternion(gt.q1),gt.q1.multiply(gt.q0)),t.position.lerpVectors(gt.p1,i0,e),t.quaternion.slerpQuaternions(gt.q1,Ux,e),!gt.to&&gt.k<.02&&(gt.parent.add(t),t.position.copy(gt.p0),t.quaternion.copy(gt.q0),t.material.uniforms.probe.value.copy(gt.pr),gt=null,b.lifted=null)}var gT=(n,e)=>{let t=Ya(Hi(n,e),2,.006);return t?ne(Et(t.x,-.4,.42),Et(t.y,.5,1.95),.004):ne(0,1.3,.004)};function vT(n){let e=gT(n.x0,n.y0),t=me.now,i=!1,r=!1;return mn(()=>({at:e,up:s0,sx:.22,sy:-.34}),"fist","k"),hi=1/0,{step(){if(!i&&!r&&me.now-t>.34){i=!0,b.pressing=!0,xt.press.p[0]=Et(e.x+.14,-.26,.3),xt.press.at[0]=Et(e.x-.12,-.45,.3);let s=ne(Et(e.x,-.36,.3),Et(e.y,1.12,1.42),.032);mn(()=>({at:s,up:ne(0,.25,1),arm:ne(.42,-.75,.55)}),"palm","p"),X("cloth",{g:.3}),yt("press",.7),ht.press(!0)}},move(s,a,o,l){if(i)ym(o*.5,l*.5);else if(fo(s-n.x0,a-n.y0)>22&&me.now-t<.3)return r=!0,zn(),"look"},up(s){r=!0,i?(b.pressing=!1,ht.press(!1),_i(.05),S.at==="press"&&(b.choiceReady&&!b.opened&&!b.corrected?yt("choice",1.35):yt("door",.6))):S.at==="door"&&!s.cancelled&&(Lt.tap=1,X("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),M.rattle=kr(M.rattle,.12),Ve(14),_i(.5),ht.knock(me.now))}}}var xT=()=>ne(-.385+M.bolt*.083,1.15,.058),gl={at:[-.38,1.15,.05]};function yT(n){let e=Ya(Hi(n.x0,n.y0),2,.05)?.x??0,t=M.bolt,i=M.bolt,r=M.bolt,s=0,a=M.bolt,o=me.now;b.bolting=!0,mn(()=>({at:xT(),up:ne(.1,1,.25)}),"pinch","i"),hi=1/0,X("bolt_move",{...gl,g:.35,rate:1.2});let l=u=>{let f=M.bolt;M.bolt=u,Zt(u-r)>.16&&(r=u,X("bolt_move",{...gl,g:.7,rate:.92+Math.random()*.16}),Ve(8)),(u===0&&f>0||u===1&&f<1)&&(X("bolt_clack",{...gl,g:1}),Ve(22))},c=!1;return{step(u){if(c||!b.siege||!M.bolt||i>.97||me.now-o<.15)return;let f=kr(0,M.bolt-.42*u);t-=M.bolt-f,l(f),a=f},move(u){Zt(u-n.x0)>6&&(c=!0);let f=Ya(Hi(u,n.y0),2,.05);if(!f||!c)return;let h=t+(f.x-e)/.083*.82;!b.allowBolt&&h>.3&&(h=.3+(h-.3)*.16),h=Et(h,0,b.allowBolt?1:kr(.46,i)),s*(h-a)>0?a=h:Zt(h-a)>.07&&(s=Math.sign(h-a),a=h),l(h)},up(u){if(b.bolting=!1,_i(.15),!c&&!u?.cancelled&&b.checkDoor&&!b.doorKnows&&!b.reveal&&me.now-o<.34){X("knock_me",{...gl,g:1}),Ve(14),M.rattle=.12,ht.knock(me.now);return}!b.allowBolt&&c&&M.bolt>i&&!u?.cancelled&&(X("rattle",{...gl,g:.6}),ht.locked("bolt"));let f=M.bolt,h=!b.allowBolt||u?.cancelled?f>.95&&b.allowBolt?1:0:f>.97?1:f<.1||s<=0?0:f>.4?1:0;h!==f&&(X("bolt_clack",{...gl,g:.9}),Ve(18)),M.bolt=h,h||(M.creep=0),h===1&&i<.97&&ht.unbolt()}}}function _T(n){let e=0,t=!1,i=()=>{t||(t=!0,_i(.25),Ve(10),ht.push())},r=()=>{Hf(1,.3,.16,e)};return r(),mn(()=>({at:ne(-.022,.012,.335-.14*e),up:ne(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),hi=1/0,X("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(s,a){t||(e=Et((n.y0-a)/(innerHeight*.16)),e>=1&&i())},up(s){!t&&!s?.cancelled&&i()}}}function bT(){let n=me.now,e=M.bolt>.9&&b.allowBolt,t=!1,i=0;mn(()=>({at:ne(-.33,.995-.03*M.handle,.05),up:ne(0,.5,1)}),"grip","m"),hi=1/0;let r=()=>{t||(t=!0,ht.open())};return{step(){t||(M.handle=Ur(1,M.handle+.2),e?me.now-n>.3&&r():me.now>i&&(i=me.now+1.1,M.rattle=.7,X("rattle",{at:[-.35,1,.04],g:.7}),Ve([10,40,10]),ht.locked()))},move(){},up(s){_i(.3),e&&!s.cancelled&&r()}}}var ls=null,r0=.98;function la(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=r0+(t-r0)*n.scale.x,n.scale.y=1+.1*Math.sin(e*xl),n===j.ravicover&&wT(n.visible,e)}function wT(n,e){let t=j.kitbag;t.position.y=M.bagY-(n?.1*(1-mt(Et(e*1.3))):0),n&&(t.visible=e>.08)}function ST(n){ls=null;let e=j.ravishape.visible?j.ravishape:j.ravicover,t=0,i=!1;mn(()=>({at:ne(2.38-1.2*t,.9-.12*t,2.42),up:ne(0,1,0)}),"grip","m"),hi=1/0;let r=0,s=Ur(170,innerHeight*.24);function a(){i=!0,_i(.1),la(e,0),ht.pull(e===j.ravishape?"shape":"cover")}return{move(o,l){i||(t=Et(fo(o-n.x0,l-n.y0)/s),Zt(t-r)>.3&&(r=t,X("blanket",{at:[1.7,.8,2.5],g:.6})),la(e,mt(t)*.9),t>=1&&a())},up(o){if(!i){if(!o?.cancelled&&t>=.6)return a();o?.cancelled||(ht.tug?.(),t<.3&&(t=.45,X("blanket",{at:[1.7,.8,2.5],g:.55}),la(e,mt(t)*.9),Ve(9))),_i(.1),ls={o:e,k:mt(t)*.9}}}}}var Sn=(...n)=>e=>Ln(e,n),n0=new Bt,Gf=new H,Wf=new H,Yc=(n,e=.012)=>t=>{let i=wn[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(n0).invert(),Gf.copy(t.origin).sub(i0.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(n0),Wf.copy(t.direction).applyQuaternion(n0);let r=-Gf.z/Wf.z;if(!(r>0))return null;let s=Gf.x+Wf.x*r,a=Gf.y+Wf.y*r;return Zt(s)>=Ts[n].w/2+e||Zt(a)>=Ts[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},yl=[["L",2.55,0,"kumar"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),MT=()=>b.phase==="night",Rt=()=>MT()&&!b.busy,qx=()=>Rt()&&M.door<.15,kx=()=>qx()||b.morning===1&&M.door<.15,Xx=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function TT(n,e,t){let i=n>=4,r="padlock"+n;if(xt[r]||(xt[r]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await ii(r)||!Rt())return;qn(ne(e,.99,t),"pinch","i",.54),X("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),Ve(14),ht.find("padlock"+n);let s=b.triedLocks||=new Set;if(s.add(n),s.size!==2||b.lockEcho||(b.lockEcho=!0,await k(1.3),!Rt()||S.at!==r||b.ringing||b.siege))return;let[a,o]=Xx[[...s][0]];X("rattle",{at:[a,1,o],g:1.4,ref:3,rate:.87}),$t("(The first padlock rattles again.)","",2.5,2)}async function AT(){if(!(!await ii("drawer")||!Rt())&&(qn(ne(1.72,.655,.69),"grip","m",.6),X("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),Ve([15,65,18]),ht.find("drawer"),S.shake=.12,$t("(The drawer sticks.)","",1.6,2),await k(.82),!(!Rt()||S.at!=="drawer"||b.ringing||b.siege)&&!b.drawerEcho)){b.drawerEcho=!0;for(let n=0;n<2;n++)X("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await k(.4);$t("(Two knocks from inside the drawer.)","",2.8,2)}}function ET(n){if(b.watch!=="drop")return null;let e=!1;return{move(){},step(){if(b.watch!=="drop"||n.moved||b.reported)return;let t=me.now-n.t0;t>.32&&!e&&(e=!0,Ve(9),Wt("Keep holding to report Ravi missing",1/0)),t>=.85&&(b.reported=!0,Ve(24))},up(){b.watch!=="drop"||b.reported||(n.cancelled||n.moved||me.now-n.t0>.32?ht.retryCall():Ds())}}}var RT=()=>[.125,.055,-.05].map(n=>be.at.clone().addScaledVector(be.arm,-n)),CT=(n,e)=>{let t=RT();return Um(n,e,t)<Et(Nm(t[1],.062),38,88)};function IT(){hi=1/0,mn(()=>({at:be.at.clone().addScaledVector(be.arm,-.1).addScaledVector(be.up,.01),up:ne(.6,.6,.6),sx:.12,sy:-.3,sz:.06}),"grip","i")}var ho=[{id:"drawer",when:Rt,hit:Sn(1.72,.65,.675,.43,.13,.055),tap:AT},...Xx.map(([n,e],t)=>({id:"padlock"+t,when:Rt,hit:Sn(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>TT(t,n,e)})),{id:"checkHand",exact:!0,when:()=>b.checkHand,hit:(n,e,t)=>qe.assist||CT(e,t)?.001:null,grab:()=>(b.openingHand=!0,IT(),Ve(9),{move(){},up(n){qe.assist&&!n.cancelled||(b.openingHand=!1,_i(.2))}})},{id:"offHand",when:()=>b.checkHand,hit:()=>.002,tap(){}},{id:"answerLee",when:()=>b.answerNow,hit:()=>0,tap:()=>{b.triedAnswer=!0,b.answerNow=!1,Ve(12)}},{id:"watchPhone",when:()=>b.watch==="lift"||b.watch==="drop",hit:Sn(1.72,.87,.26,.36,.28,.34),grab:ET,tap:()=>{b.watch==="lift"&&Dr()}},{id:"tapping",when:()=>b.tapping&&M.held,hit:()=>.001,grab:n=>{let e=!1;return{move(){},step(){!e&&b.tapping&&b.taps.length<3&&M.held&&me.now-n.t0>=.8&&(e=!0,Ve(18),Ds())},up(t){e||t.cancelled||t.moved||!b.tapping||!M.held||b.taps.length>=3||(Lt.tap=.8,X("tap",{via:"phone",g:1.6,rate:.8}),Ve(12),ht.tapped(me.now),Wt(["","Two more taps","One more tap","Listen"][b.taps.length],1/0))}}}},{id:"match",when:()=>Rt()&&b.phase==="night"&&b.match==="desk"&&(b.tested||["desk","book","dial"].includes(S.at)),hit:n=>Ln(n,[ml[0],ml[1],ml[2]+.01,.085,.04,.075])&&.01,tap:async()=>{!["desk","book","dial"].includes(S.at)&&!await ii("desk")||b.opened||b.reveal||b.match!=="desk"||(qn(ne(...ml),"pinch","i",.5,ne(.3,1,.2)),ht.take())}},{id:"push",when:()=>Rt()&&b.match==="pocket",at:["gap"],hit:()=>.001,grab:_T},{id:"title",when:()=>b.phase==="title",hit:()=>0,tap:()=>ht.title()},{id:"putback",when:()=>gt&&gt.to,hit:()=>0,tap:h0},{id:"decision",exact:!0,when:Bx,at:["decide"],hit:(n,e,t)=>Xf(e,t)?.001:null,grab:cT},{id:"tick",when:()=>b.phase==="roll"||b.phase==="last"&&S.at==="book",at:["book"],hit:n=>{let e=uo(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*hs+12-Rs(0))/62);return t<0||t>7||e.v<.26?null:(ho.row=t,.01)},tap:()=>ht.tick(ho.row)},{id:"rub",when:()=>b.phase==="night"&&Rt()&&!b.corrected&&$e.sheets[$e.top]?.canvas===Wi.page&&$e.sheets[$e.top].f<.05,at:["book"],hit:n=>{let e=uo(n),t=Ls(5);return e&&Zt(e.u-t.x/Nr)<.12&&Zt(e.v-t.y/hs)<.052?.01:null},grab:pT},{id:"page",when:()=>Rt()&&b.phase!=="last",at:["book"],hit:Sn(1.4,.78,.475,.26,.04,.36),grab:Wx},{id:"book",when:()=>Rt()&&S.at!=="book",hit:n=>S.at==="choice"?Ln(n,[1.39,.78,.48,.62,.36,.52]):Ln(n,[1.4,.78,.475,.26,.05,.36]),go:"book"},{id:"dial",when:()=>(Rt()||b.watch==="dial")&&!cs&&!(b.ringing&&!M.held),at:["dial"],hit:n=>{let{r:e}=Uc(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=Uc(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Zt(e.a-za(r));s=Ur(s,Zt(s-2*xl)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(M.held||Dr(),aT(t,e.a))}},{id:"phone",when:Rt,hit:Sn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(M.held){Yf();return}if(Ve(8),S.at==="dial"||b.ringing&&S.at==="desk")Dr();else{let n=b.ringing;await ii(n?"desk":"dial")&&(n||b.ringing)&&Dr()}}},{id:"torch",when:()=>Rt()&&!M.torch,hit:Sn(1.94,.77,.48,.17,.12,.22),tap:async()=>{S.at!=="desk"&&S.at!=="dial"&&!await ii("desk")||(M.torch=!0,M.torchOn=!0,X("torch",{g:.7}),X("cloth",{g:.3}),Ve(12),ht.find("torch"))}},{id:"leaf",when:()=>Rt()&&M.doorTo>.5&&M.door>.7,at:["open","door"],hit:Sn(.43,1.03,.45,.12,2.02,.92),tap:()=>{qn(ne(.4,1,.8),"palm","p",.5),ht.shut()}},{id:"follow",at:["hall"],when:()=>Rt()&&b.hunt?.state==="lure",hit:n=>Ln(n,[b.hunt.x,1,-1.15,1.4,2.4,1.55]),go:"d43"},{id:"out",when:()=>Rt()&&M.door>.7,at:["open","door"],hit:Sn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>Rt()&&M.door>.7&&xt[S.at].out,hit:Sn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:Rt,at:["d"+n],hit:Yc("p_str"+n,.02),tap:()=>{let e=wn["p_str"+n].position;qn(ne(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),X("tap",{at:[e.x,e.y,e.z],g:.4}),ht.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>Rt()&&xt[S.at].out,hit:Sn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(S.at!=="d"+n){ii("d"+n);return}let e=xt[S.at].at[0]+.5;qn(ne(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)X("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});ht.other(n)}})),{id:"bolt",when:kx,at:["door"],hit:n=>{let e=Ln(n,[-.385+M.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:yT},{id:"handle",when:kx,at:["door"],hit:n=>{let e=Ln(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:bT},{id:"switch",when:Rt,at:["door","lockRavi","orders"],hit:Sn(-.66,1.32,.02,.13,.17,.06),tap:()=>{qn(ne(-.65,1.32,.035),"point","i",.5),X("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),ht.switch()}},{id:"gap",when:qx,at:["door"],hit:Sn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:Rt,at:["door"],hit:n=>M.door<.1?Ln(n,[0,1.15,0,.92,1.8,.03]):null,grab:vT},{id:"knockout",when:()=>b.shutOut,hit:n=>Ln(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=ne(Et(Hi(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);qn(e,"fist","k",.5),X("knock_me",{at:[e.x,1.3,-.1],g:1}),M.rattle=.12,Ve(14),ht.knock(me.now)}},{id:"door",when:()=>Rt()&&S.at!=="door"&&!xt[S.at].out&&M.door<.7,hit:Sn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>Rt()&&!["door","open"].includes(S.at)&&!xt[S.at].out&&M.door>.7,hit:Sn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>Rt()&&!M.held,at:["desk","dial"],hit:Yc("p_card",.012),tap:()=>Zc("p_card")},{id:"lever",when:Rt,at:["desk","dial"],hit:Sn(1.575,1.66,.02,.12,.26,.08),tap:()=>{X("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),Ve(8),ht.lever()}},{id:"orders",when:Rt,hit:Sn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_note","p_photo"].map(n=>({id:n,when:()=>Rt()&&Zt(M.lockRavi)>1,at:["lockRavi"],hit:Yc(n,.026),tap:()=>Zc(n)})),{id:"p_birthday",when:()=>Rt()&&Zt(M.lockRavi)>1,at:["lockRavi"],hit:Yc("p_birthday",.03),tap:()=>Zc("p_birthday")},{id:"p_cig",when:()=>Rt()&&Zt(M.lockLee)>1,at:["lockLee"],hit:Yc("p_cig",.03),tap:()=>Zc("p_cig")},{id:"boots",when:()=>Rt()&&Zt(M.lockLee)>1,at:["lockLee","low"],hit:Sn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{S.at!=="low"&&!await ii("low")||(qn(ne(-1.52,.2,.46),"point","i",.9),X("drip",{at:[-1.5,.2,.4],g:.8}),ht.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:Rt,hit:Sn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(S.at!==n){let t=!["lockRavi","lockLee","low"].includes(S.at);if(!await ii(n))return;if(Zt(M[n+"To"])>1||t&&b.found.size<1){n==="lockRavi"&&Zt(M.lockRaviTo)>1&&Tt(-.76,1.27,.5,.9);return}}Zt(M[n+"To"])<1?PT(n,e):n==="lockRavi"&&(X("page",{g:.25}),Tt(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>Rt()&&!b.bare,at:["bed"],hit:Sn(1.95,.68,2.55,1.95,.6,1),grab:ST},{id:"bedRavi",when:Rt,hit:Sn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...yl.map(n=>({id:"sleep",when:Rt,hit:Sn(...n.box),tap:async()=>{fo(ae.position.x-n.at[0],ae.position.z-n.at[2])>2.9?await ii(n.at[2]>4?"aisle":"bed")&&Tt(...n.at):ht.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:Rt,hit:Sn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],ha=n=>ho.unshift(...n),u0=n=>{let e=new Set(n);for(let t=ho.length;t--;)e.has(ho[t].id)||ho.splice(t,1)};function PT(n,e){let t=Zt(M[n+"To"])<1;M[n+"To"]=t?2.6*(M.lockSign||1):0,qn(ne(e+.22,1.15,.56),"pinch","i",.5),X(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),Ve(12),t&&(ht.find(n),n==="lockRavi"&&Tt(-.76,1.27,.5,.9))}var LT=["door","lockRavi","third","him","aisle","window","desk"];function DT(n,e){let t=Ya(Hi(n,e),1,0);if(t&&xt[S.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Zt(t.x)>2.9)return null;let i=null,r=9;for(let s of LT){let a=fo(xt[s].p[0]-t.x,xt[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var NT=new Set(["follow","in","count42","count43","count44","d42","d43","knockout","putback"]);function Yx(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=Hi(n+r,e+s);for(let l of ho){if(l.exact&&(r||s)||b.phase==="night"&&xt[S.at].out&&!NT.has(l.id)||l.when&&!l.when()||l.at&&!sT(l))continue;let c=l.hit(o,n+r,e+s);c==null||c!==c||c+a<i&&(i=c+a,t=l)}if(t&&!r&&!s)break}return t}function Fx(n){M.held&&!Yf()||ii(n)}var Ii=null;function f0(n,e,t,i){if(ht.any(),Ii){if(!i)return;_l(Ii.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:me.now,moved:!1,h:null,target:null};if(Ii=r,M.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(S.at)){r.target={tap(){M.torchOn=!M.torchOn,X("torch",{g:.6,rate:M.torchOn?1:.92}),Ve(8)}};return}r.target=Yx(e,t),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function d0(n,e,t){let i=Ii;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,fo(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&b.phase!=="title"&&(S.grab=!0,ym(r,s))}function p0(n){let e=Ii;if(!e||e.id!==n)return;if(Ii=null,S.grab=!1,!e.moved&&!e.h&&!b.opened&&["d42","d43"].includes(S.at)&&(b.hunt?.calls||b.hunt?.state==="retreat"||me.now<b.backBy)&&!e.target?.id?.startsWith("count")){ii("open");return}if(e.h){e.h.up(e);return}if(e.moved){let i=xt[S.at].up;i&&S.t>=1&&Rt()&&Zt(e.x-e.x0)>innerWidth*.3&&Zt(e.x-e.x0)>Zt(e.y-e.y0)*1.3&&Fx(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==S.at&&ii(t.go);else if(Rt()){let i=DT(e.x,e.y),r=xt[S.at].up;r?Fx(r):M.held?Yf():i&&i!==S.at&&ii(i)}}}var _l=n=>{if(Ii&&(n==null||n===Ii.id)){let e=Ii;Ii=null,S.grab=!1,e.cancelled=!0,e.h?.up(e)}};function m0(n){Ii?.h?.step?.(n),oT(n),dT(n),mT(n),M.handle>.01&&(M.handle*=vl(-n*5)),ls&&(ls.k*=vl(-n*7),la(ls.o,ls.k),ls.k<.01&&(la(ls.o,0),ls=null)),M.boltTurn=(M.boltTurn||0)+((b.bolting?.5:0)-(M.boltTurn||0))*(1-vl(-n*12)),Gn.muffle+=((b.pressing?1:S.at==="gap"?.7:S.at==="door"?.25:0)-Gn.muffle)*(1-vl(-n*6)),Gn.inside=mt(Zt(M.door)/1.2),me.now>hi&&(zn(),hi=1/0)}function $f(){Ii=null,oa.on="",cs=null,Jc=null,ls=null,hi=0,lr(""),Je.on=Je.lay=Je.rub=Je.offer=!1,ni=null,M.dial=0,gt&&(gt.m.material.uniforms.probe.value.copy(gt.pr),gt.parent.add(gt.m),gt.m.position.copy(gt.p0),gt.m.quaternion.copy(gt.q0),gt=null),b.lifted=null,zn(),M.held=!1}var Mn=(...n)=>new H(...n),Kf={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},Qf={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function y0([n,e,t,i]){let r=Mn(...t).normalize(),s=Mn(...i).cross(r).normalize(),a=r.clone().cross(s);return{origin:Mn(...n),pivot:Mn(...e),axes:new ct().set(r.x,s.x,a.x,r.y,s.y,a.y,r.z,s.z,a.z)}}var bi=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function UT(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),r=new Map,s=l=>{for(;i[l]!==l;)l=i[l]=i[i[l]];return l};for(let l=0;l<e.count;l++){let c=Math.round(e.getX(l)*1e4)+","+Math.round(e.getY(l)*1e4)+","+Math.round(e.getZ(l)*1e4);r.has(c)||r.set(c,l),i[l]=r.get(c)}for(let l=0;l<t.length;l+=3){let c=s(t[l]);i[s(t[l+1])]=c,i[s(t[l+2])]=c}let a=new Map;for(let l=0;l<e.count;l++){let c=s(l);a.has(c)||a.set(c,{count:0,at:Mn()});let u=a.get(c);u.count++,u.at.add(Mn().fromBufferAttribute(e,l))}for(let l of a.values())l.at.divideScalar(l.count);let o=[...a.values()].sort((l,c)=>c.count-l.count);return{at:l=>a.get(s(l)),cloth:o[0],head:o[1]}}var Zx={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},v0=Mn(0,1,0);function kT(n,e){let[t,i,r]=Zx[e],s=Mn(...t),a=i*Math.PI/180,o=p=>p.clone().sub(s).applyAxisAngle(v0,-a);if(e==="slump")return o;let l=[],c=[],u=[],f=[];for(let p of[-1,1]){let x=l.length/3;for(let m=0;m<=6;m++)for(let g=0;g<=6;g++){let _=m/6,A=g/6,R=p*(.01+.049*_+A*(.052-.018*_)),L=.032*_-.062*A*(1-_)-.018*A*_,E=r-.076*_*_+.011*Math.sin(A*Math.PI)-.014*A*_+.002,v=Mn(R,L,E).applyAxisAngle(v0,a).add(s);if(l.push(...v.toArray()),c.push(A,_),f.push(R,L,E,4),m&&g){let C=x+m*7+g;u.push(C-8,C-7,C,C-8,C,C-1)}}}let h=new Mi;h.setAttribute("position",new zt(new Float32Array(l),3)),h.setAttribute("uv",new zt(new Float32Array(c),2)),h.setAttribute("prop",new zt(new Float32Array(l.length/3*4),4)),h.setAttribute("anatomy",new zt(new Float32Array(f),4)),h.setIndex(u),h.computeVertexNormals();let d=new Fe(h,n.material);return d.name="folded collar",d.layers.mask=n.layers.mask,n.add(d),o}var FT=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:Mn(...n),x:Mn(...e),y:Mn(...t),z:Mn(...e).cross(Mn(...t)).normalize()}));function OT(n,e,t){let{c:i,x:r,y:s,z:a}=FT[e],o=n.clone().sub(i),l=o.dot(s),c=bi(-.006,.075,o.dot(r)),u=t*c*(e?1:.16+.84*bi(.012,.043,l));n.addScaledVector(a,-.034*u).addScaledVector(r,-.021*u).addScaledVector(s,-.26*l*c);let f=(1-bi(-.061,-.034,l))*(1-bi(-.01,.013,o.dot(r)));n.addScaledVector(s,.023*f*t).addScaledVector(r,.012*f*t)}var x0=new WeakMap;function _0(n,e,t,i){let{geometry:r,material:s}=n,a=r.attributes.position;if(x0.has(r))throw Error("Use makeRecruit for a second character");x0.set(r,{pose:e,positions:a.array.slice()});let{origin:o,axes:l}=y0(Qf[e]),c=l.clone().transpose(),u=kT(n,e),f=UT(r),h=new Float32Array(a.count*4),d=Mn(),p=Mn(),x=Mn();for(let m=0;m<a.count;m++){d.fromBufferAttribute(a,m),p.copy(d).sub(o).applyMatrix3(c);let{x:g,y:_,z:A}=p,R=Math.abs(g),L=f.at(m),E=0;if(L===f.head){E=1;let v=bi(.04,.096,-_),C=bi(-.068,.008,A),z=1-bi(.009,.023,R),N=v*(1-bi(.012,.048,R)),B=(t.jaw-1)*v+(t.cheek-1)*(1-bi(.015,.062,Math.abs(_+.033)));x.set(g*B,-t.chin*N,t.chin*N+(t.nose-1)*Math.max(0,A-.018)*z*(1-bi(.03,.05,Math.abs(_+.032)))+t.brow*(1-bi(.006,.021,Math.abs(_-.02)))),d.addScaledVector(x.applyMatrix3(l),C*bi(-.142,-.112,_))}else if(L===f.cloth){E=2,p.copy(u(d));let v=(1-bi(.12,.22,Math.abs(p.y+.09)))*(1-bi(.16,.25,Math.abs(p.x)))*(1-bi(.13,.21,p.z)),C=.0028*Math.sin(162*p.y+19*p.x+1.5*Math.sin(44*p.x));x.set(p.x*(t.build-1),0,C),d.addScaledVector(x.applyAxisAngle(v0,Zx[e][1]*Math.PI/180),v)}else e==="sit"&&L.count>550&&L.at.z>.32?(E=5,OT(d,L.at.y<.3?1:0,t.fingerCurl)):L.count>500&&L.count<1300&&e!=="slump"?E=5:L.count<100&&Math.abs(_)<.042&&R<.068&&A>-.02&&(E=3,x.copy(L.at).sub(o).applyMatrix3(c).y>.014&&d.addScaledVector(x.set(0,0,-.022).applyMatrix3(l),1));a.setXYZ(m,d.x,d.y,d.z),h.set([p.x,p.y,p.z,E],4*m)}a.needsUpdate=!0,r.computeBoundingSphere(),r.setAttribute("anatomy",new zt(h,4)),s.defines.RECRUIT=1,Object.assign(s.uniforms,{portrait:{value:i},eyeMap:{value:Mn(...t.eyes)},mouthMap:{value:Mn(...t.mouth)},complexion:{value:Mn(...t.skin)},crop:{value:Mn(...t.hair)},hairline:{value:t.hairline},fabric:{value:Mn(...t.shirt)}}),s.needsUpdate=!0}function Jx(n,e={},t=n.material.uniforms.portrait?.value){let i=x0.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let r=n.geometry.clone();r.attributes.position.array.set(i.positions),r.setDrawRange(0,r.index.count);let s=n.material,a=new s.constructor({glslVersion:s.glslVersion,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,defines:{...s.defines},side:s.side,uniforms:{...s.uniforms}});for(let l of["gaze","gesture","focus","expression","offer"])a.uniforms[l]&&(a.uniforms[l]={value:new Float32Array(a.uniforms[l].value.length)});a.uniforms.probe={value:s.uniforms.probe.value.clone()},a.uniforms.gain={value:s.uniforms.gain.value};let o=new Fe(r,a);return o.layers.mask=n.layers.mask,o.position.copy(n.position),o.quaternion.copy(n.quaternion),_0(o,i.pose,{...Kf,...e},t),o}var Ns=(n=0,e=0,t=0)=>new H(n,e,t),jf=()=>new Bt;function $x(n){let e=n.map(P=>P[0]),t=Object.fromEntries(e.map((P,O)=>[P,O])),i=n.map(P=>P[1]),r=n.map(P=>Ns(P[2],P[3],P[4])),s=e.map(jf),a=r.map(P=>P.clone()),o=new Float32Array(e.length*16),l=Ns(),c=Ns(),u=Ns(),f=Ns(),h=jf(),d=jf(),p=new St,x=new Yr,m=(P,O)=>r[t[P]].distanceTo(r[t[O]]),g={},_={L:!1,R:!1};for(let P of"LR"){let O=r[t["hand"+P]],W=r[t["idxa"+P]],$=r[t["fina"+P]],q=W.clone().add($).multiplyScalar(.5).sub(O).normalize(),ie=W.clone().sub($);ie.addScaledVector(q,-ie.dot(q)).normalize();let G=Ns().crossVectors(q,ie),oe=r[t["thub"+P]].clone().sub(O);G.dot(oe)<0&&G.negate();let ge=Ns().crossVectors(q,G).normalize();g[P]={curl:ge,inv:new St().makeBasis(ge,q,G).transpose()}}let A=P=>{let O=t[P],W=i[O];return W<0?a[O]:a[O].copy(r[O]).sub(r[W]).applyQuaternion(s[W]).add(a[W])},R=(P,O)=>(s[t[P]].copy(O),A(P)),L=P=>R(P,s[i[t[P]]]),E=(P,O,W,$)=>{u.copy(W).applyQuaternion(O),d.setFromUnitVectors(u,$),P.multiplyQuaternions(d,O)};function v(P,O,W,$,q,ie){l.copy($).sub(P);let G=l.length(),oe=(O+W)*.998;G>oe&&(G=oe),G<.05&&(G=.05),l.normalize();let ge=(O*O-W*W+G*G)/(2*G),Ae=Math.sqrt(Math.max(0,O*O-ge*ge));return c.copy(q).addScaledVector(l,-q.dot(l)).normalize(),ie.copy(P).addScaledVector(l,ge).addScaledVector(c,Ae),f.copy(P).addScaledVector(l,G)}let C={};for(let P of"LR")for(let[O,W]of[["thigh","shin"],["shin","foot"],["arm","fore"],["fore","hand"]])C[O+P]=r[t[W+P]].clone().sub(r[t[O+P]]).normalize();let z=Ns(),N=Ns(),B=[m("thighL","shinL"),m("shinL","footL")],K=[m("armL","foreL"),m("foreL","handL")];return{I:t,W:s,P:a,rest:r,out:o,away:_,place:A,set:R,follow:L,legs:B,arms:K,turn:(P=0,O=0,W=0,$="YXZ")=>jf().setFromEuler(x.set(P,O,W,$)),leg(P,O,W,$){let q=A("thigh"+P);N.copy(v(q,B[0],B[1],O,$,z)),h.copy(s[t.hips]).slerp(W,.5),E(s[t["thigh"+P]],h,C["thigh"+P],l.copy(z).sub(q).normalize()),A("shin"+P),E(s[t["shin"+P]],h,C["shin"+P],l.copy(N).sub(a[t["shin"+P]]).normalize()),R("foot"+P,W),L("toe"+P)},arm(P,O,W){let $=A("arm"+P);N.copy(v($,K[0],K[1],O,W,z)),h.copy(s[t["clav"+P]]),E(s[t["arm"+P]],h,C["arm"+P],l.copy(z).sub($).normalize()),A("fore"+P),E(s[t["fore"+P]],s[t["arm"+P]],C["fore"+P],l.copy(N).sub(a[t["fore"+P]]).normalize()),s[t["twist"+P]].copy(s[t["fore"+P]]),A("twist"+P),s[t["hand"+P]].copy(s[t["fore"+P]]),A("hand"+P)},palm(P,O,W){let $=l.copy(O).normalize(),q=c.copy(W).addScaledVector($,-W.dot($)).normalize();p.makeBasis(u.crossVectors($,q),$,q).multiply(g[P].inv),s[t["hand"+P]].setFromRotationMatrix(p);let ie=s[t["fore"+P]],G=u.copy(C["fore"+P]).applyQuaternion(ie);h.copy(s[t["hand"+P]]).multiply(d.copy(ie).invert());let oe=h.x*G.x+h.y*G.y+h.z*G.z;d.set(G.x*oe,G.y*oe,G.z*oe,h.w).normalize(),s[t["twist"+P]].copy(h.identity().slerp(d,.55)).multiply(ie),A("hand"+P)},fingers(P,O,W,$=O,q=.2){let ie=g[P].curl,G=(oe,ge,Ae)=>{h.setFromAxisAngle(ie,Ae),s[t[oe+P]].multiplyQuaternions(s[t[ge+P]],h),A(oe+P)};G("idxa","hand",$),G("idxb","idxa",$===O?W:$*.7),G("fina","hand",O),G("finb","fina",W),G("thua","hand",q*.5),G("thub","thua",q)},commit(){for(let P=0;P<e.length;P++){let O=r[P];p.makeRotationFromQuaternion(s[P]);let W=p.elements;l.copy(O).applyQuaternion(s[P]),W[12]=a[P].x-l.x,W[13]=a[P].y-l.y,W[14]=a[P].z-l.z,o.set(W,P*16)}for(let P of"LR")if(_[P]){for(let O of e)if(O.endsWith(P)&&!/^(clav|arm|eye|thigh|shin|foot|toe)/.test(O)){let W=t[O],$=O==="fore"+P||O==="twist"+P,q=r[t["fore"+P]],ie=r[t["hand"+P]],G=l.copy(ie).sub(q).normalize(),oe=$?.25:0,ge=p.fromArray(o,($?W:t["hand"+P])*16).elements,Ae=ge.slice(),at=$?q:ie,ee=[0,1,2].map(Ce=>{let fe=[0,0,0];fe[Ce]=oe;let nt=[G.x,G.y,G.z][Ce]*($?1-oe:0);return[fe[0]+G.x*nt,fe[1]+G.y*nt,fe[2]+G.z*nt]});for(let Ce=0;Ce<3;Ce++)for(let fe=0;fe<3;fe++)o[W*16+Ce*4+fe]=Ae[fe]*ee[Ce][0]+Ae[4+fe]*ee[Ce][1]+Ae[8+fe]*ee[Ce][2];let ve=[at.x,at.y,at.z],ke=[0,1,2].map(Ce=>ve[Ce]-(ee[0][Ce]*ve[0]+ee[1][Ce]*ve[1]+ee[2][Ce]*ve[2]));for(let Ce=0;Ce<3;Ce++)o[W*16+12+Ce]=Ae[Ce]*ke[0]+Ae[4+Ce]*ke[1]+Ae[8+Ce]*ke[2]+Ae[12+Ce]}}return o}}}var{sin:wi,cos:Kx,max:ua,min:T0,abs:w0,exp:po,PI:qi,atan2:Qx,hypot:iy,random:Qc}=Math,Ne=(n=0,e=0,t=0)=>new H(n,e,t),zT={u2:Uint16Array,i2:Int16Array,u1:Uint8Array,i1:Int8Array},nn={ok:!1,ready:null,ravi:null,boy:null},wl=()=>nn.ready||=(async()=>{let n=()=>{},[e,t,i,r,s,a]=await Promise.all([rr("assets/folk.bin.gz").then(x=>x.arrayBuffer()),...["ravi_h","boy_h","folk_hn","folk_b","folk_bn"].map(x=>Fa(`assets/${x}.webp`,n))]),o=vv(new Uint8Array(e)),l=o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength),c=new DataView(l).getUint32(0,!0),u=JSON.parse(new TextDecoder().decode(new Uint8Array(l,4,c))),f={};for(let x in u.arrays){let m=u.arrays[x];m.length===3&&typeof m[0]=="string"&&(f[x]=new zT[m[0]](l,4+c+m[1],m[2]))}let h=x=>{let m=f[x],g=u.arrays[x+"_lo"],_=u.arrays[x+"_hi"],A=new Float32Array(m.length);for(let R=0;R<m.length;R++)A[R]=g[R%3]+m[R]/65535*(_[R%3]-g[R%3]);return new zt(A,3)},d=(x,m,g,_)=>{let A=new Mi;return A.setAttribute("position",h(x)),A.setAttribute("normal",new zt(f[m],4,!0)),A.setAttribute("uv",new zt(f[g],2,!0)),A.setAttribute("ao",new zt(f[_+"_ao"],2,!0)),A.setAttribute("skinIndex",new zt(f[_+"_si"],4)),A.setAttribute("skinWeight",new zt(f[_+"_sw"],4)),A.setIndex(new zt(f[_+"_i"],1)),A},p=x=>{let m=d(x+"_p",x+"_n","h_uv","h");m.setAttribute("eyes",new zt(f.h_eye,4,!0));for(let g of["blink","open","brows","smile"])m.setAttribute(g,new zt(f[x+"_"+g],4,!0));return m};nn.ravi=jx(u,p("ravi"),d("b_p","b_n","b_uv","b"),{head:t,hn:r,body:s,bn:a},{tone:Ne(.47,.325,.235),size:1}),nn.boy=jx(u,p("boy"),d("b_p","b_n","b_uv2","b"),{head:i,hn:r,body:s,bn:a},{tone:Ne(.655,.52,.425),size:.945});for(let x of[t,i,r,s,a])En.initTexture(x);for(let x of[!0,!1])nn.ravi.place(x),nn.boy.place(x),En.compile(Ze,ae);return nn.ok=!0})().catch(n=>(console.warn("folk",n),nn.ready=null,!1));function jx(n,e,t,i,{tone:r,size:s}){let a=$x(n.bones),o=new Jn,l=Ne(),c={},u={};for(let[h,d,p,x]of[["head",e,i.head,i.hn],["body",t,i.body,i.bn]]){c[h]=[!1,!0].map(g=>gv({tex:p,nor:x,head:h==="head",hut:g,bones:a.out,tone:r,look:l}));let m=u[h]=new Fe(d,c[h][0]);m.frustumCulled=!1,o.add(m)}o.scale.setScalar(s),o.visible=!1,Ze.add(o);let f={root:o,b:a,look:l,size:s,meshes:u,mats:c,aim:c.head[0].uniforms.aim.value,hut:!1,each(h){for(let d in c)for(let p of c[d])h(p.uniforms)},place(h){f.hut=h;for(let d in c)u[d].material=c[d][+h],u[d].layers.set(h?1:0);o.layers.set(h?1:0)},pose(h){h(a),a.commit()}};return c.head[1].uniforms.aim.value=f.aim,f}function nd(n={}){return e=>{let{P:t,rest:i,I:r,turn:s,set:a,follow:o}=e,l=n.bow||0,c=n.lean||0,u=n.sway||0;t[r.hips].copy(i[r.hips]).add(Ne(u*.02,-.012-.02*l-(n.go||0)*(.022+.016*w0(wi(n.phase||0))),-.02*l)),a("hips",s(.02,0,u*.02)),a("spine",s(.05+.1*l+c*.4,0,-u*.015)),a("chest",s(.02+.22*l+c,(n.turn||0)*.12,-u*.03)),a("neck",s(.1+.42*l+c+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4)),a("head",s(.02+.85*l+c+(n.nod||0),n.turn||0,n.tilt||0)),o("eyeL"),o("eyeR");for(let[f,h]of[["L",1],["R",-1]]){e.W[r["clav"+f]].copy(e.W[r.chest]),e.place("clav"+f);let d=e.place("arm"+f).clone(),p=n.droop||0,x=n.go||0,m=(n.phase||0)+(h<0?qi:0),g=x*wi(m),_=x*ua(0,Kx(m));e.arm(f,d.clone().add(Ne(h*(.075-.02*l),-.505+.03*w0(g),.06+.05*l-.13*g)),Ne(h*.35,-.1,-1)),e.palm(f,Ne(h*.06,-1,.1+.1*l),Ne(-h*.9,0,-.25)),e.fingers(f,.28+p,.42,.2,.22),e.leg(f,Ne(h*(.105-.02*x),i[r.footL].y+.085*_,h*.015*(1-x)+.25*g-.03*x),s(.55*_-.28*ua(0,g)+.5*x*ua(0,-wi(m))*(1-ua(0,Kx(m))),h*.16*(1-.7*x),0),Ne(h*.12,0,1))}}}var ry=n=>(n%=2*qi,n>qi?n-2*qi:n<-qi?n+2*qi:n),Si=(n,e,t)=>ua(e,T0(t,n)),ed=n=>(n=Si(n,0,1),n*n*(3-2*n)),ey=new Bt,td=Ne(),A0=Ne(),sy=Ne();function BT(n,e,t,i){if(i<.002)return;let r=e==="L"?1:-1,s=n.P[n.I["arm"+e]],a=n.P[n.I["hand"+e]].clone().sub(s),o=td.copy(t).normalize(),l=ed(i),c=(n.arms[0]+n.arms[1])*(.86+.11*l),u=a.clone().normalize().lerp(o,l).normalize().multiplyScalar(a.length()*(1-l)+c*l).add(s);n.arm(e,u,Ne(r*.5,-1,-.25));let f=u.clone().sub(n.P[n.I["fore"+e]]).normalize();n.palm(e,A0.copy(f).addScaledVector(o,l*.8).normalize().clone(),Ne(-r*(1-l)-r*.25*l,-.96*l,0).normalize()),n.fingers(e,.28+1.05*l,.42+.75*l,.2-.12*l,.22+.5*l)}function id(n,e,t,i,r,s){if(t<.01)return;let{P:a,I:o,W:l}=n,c=e==="L"?1:-1,u=e==="L"?"R":"L",f=ed(t),h=l[o.chest],d=wi(i*5.2)*.014,p=Ne(c*.055,.075+d,.085+.5*d).applyQuaternion(h).add(a[o["arm"+u]]);p.lerp(a[o["hand"+e]],1-f),p.addScaledVector(Ne(0,0,1).applyQuaternion(h),.16*f*(1-f)),n.arm(e,p,Ne(c*.6,-1,.35*f-.3)),n.palm(e,r.clone().normalize().lerp(Ne(-c*.86,.12,-.42).applyQuaternion(h),f),s.clone().normalize().lerp(Ne(-c*.3,-.62,-.72).applyQuaternion(h),f)),n.fingers(e,.28+.32*f+d*6,.42+.1*f,.2+.35*f,.2)}function jc(n={}){return e=>{let{P:t,rest:i,I:r,turn:s,set:a,follow:o}=e,l=n.h??.1,c=n.slump||0,u=n.foot??.52;t[r.hips].set(0,l,0),a("hips",s(-.2-.1*c,0,0));let f=n.fold||0;a("spine",s(.12+.25*c+.3*f,0,0)),a("chest",s(.36+.25*c+.62*f,(n.turn||0)*.15,.02)),a("neck",s(.3+.2*c+.55*f+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4)),a("head",s(.1+.5*c+(n.nod||0),n.turn||0,n.tilt||0)),o("eyeL"),o("eyeR");for(let[h,d]of[["L",1],["R",-1]]){let p=(n.spread||[.2,.24])[d<0?1:0],x=u+(d<0?.06:0),m=i[r.footL].y+(n.floor||0);e.leg(h,Ne(d*p,m,x),s(0,d*.3,0),Ne(d*.42,1,.5));let g=t[r["shin"+h]].clone();e.W[r["clav"+h]].copy(e.W[r.chest]),e.place("clav"+h),e.place("arm"+h);let _={at:g.clone().add(Ne(-d*.06,.06,.16)),f:Ne(-d*.35,-.45,.8),n:Ne(-d*.2,-.8,-.4),curl:.5},A=n["arm"+h],R=(typeof A=="function"?A(_,e):A)||_;e.arm(h,R.at,R.pole||Ne(d*.9,-.35,-.3)),e.palm(h,R.f,R.n),e.fingers(h,R.curl??.4,(R.curl??.4)+.15,R.idx??(R.curl??.4)*.8,R.thumb??.25)}}}function E0(n,e,t,i={},r=1){let s=sy.copy(e),a=s.x-n.root.position.x,o=s.z-n.root.position.z,l=ry(Qx(a,o)-n.root.rotation.y),c=Qx(n.root.position.y+t-s.y,iy(a,o));return i.turn=(i.turn||0)+(Si(l,-1.05,1.05)-(i.turn||0))*r,i.nod=(i.nod||0)+(Si(c,-.45,.5)-(i.nod||0))*r,i.ex=Si(l-i.turn,-.5,.5),i.ey=Si(c-i.nod,-.3,.3),i}var Ot={loom:.34,on:!0,t:0,ravi:{},it:{},blinkAt:0};function ay(n,e,t,i,r){if(!nn.ok||!Ot.on){nn.ok&&(nn.ravi.root.visible=nn.boy.root.visible=!1);return}Ot.t+=n;let s=Ot.t;M.foot=0,Ot.ravi.rub=(Ot.ravi.rub||0)+((i.rub?1:0)-(Ot.ravi.rub||0))*(1-po(-n*4));for(let[a,o]of[["ravi",nn.ravi],["it",nn.boy]]){if(a==="ravi"){if(oy(!1),T.on&&T.pose){t.fig_ravi.visible=!1,WT(n,t);continue}o.b.away.L=!1}let l=e[a],c=t["fig_"+a],u=Ot[a];if(c.visible=!1,a==="ravi"&&!ae.layers.test(S0)){if(o.meshes.body.visible=!Ot.nobody,i.state==="sit"){HT(n,i,!0);continue}if(i.state==="lie"){YT(i);continue}}else o.meshes.body.visible=!0;if(o.root.visible=!!l.on,!l.on){u.turn=u.nod=u.go=0,u.x=u.z=void 0;continue}let f=ae.layers.test(S0);(o.hut!==f||!o.set)&&(o.place(f),o.set=!0);let h=n?iy(l.x-(u.x??l.x),l.z-(u.z??l.z)):0,d=h<.25&&n?T0(1,h/n/.45):0;u.x=l.x,u.z=l.z,u.go=(u.go||0)+(d-(u.go||0))*(1-po(-n*7)),u.phase=(u.phase||0)+h*6.2,o.root.position.set(l.x,u.go>.1?0:l.y||0,l.z),o.root.rotation.set(l.rx||0,l.yaw,l.rz||0);let p=i.state==="stand",x=p&&i.follow,m=p&&i.stare&&a==="ravi"?.2:0,g=x?E0(o,ae.position,1.6*o.size,u,n?1-po(-n*(i.stare?6:2.4)):1):Object.assign(u,{turn:0,nod:0,ex:0,ey:0});u.loom=(u.loom||0)+((m?Ot.loom:0)-(u.loom||0))*(n?1-po(-n*2.2):1);let _=a==="it"?r.bow:u.loom,A=wi(s*1.5);o.pose(L=>{nd({bow:_,turn:g.turn,nod:g.nod+m+.008*A,lean:.01*A,sway:.35*wi(s*.53),go:u.go,phase:u.phase,droop:a==="it"?.1:0})(L),a==="it"?BT(L,"L",r.aim,r.arm):id(L,"R",u.rub,s,Ne(-.06,-1,.1),Ne(.9,0,-.25))}),s>Ot.blinkAt+.18&&(Ot.blinkAt=s+2.2+Qc()*3.4);let R=i.stare||a==="it"?0:s>Ot.blinkAt&&s<Ot.blinkAt+.18?wi((s-Ot.blinkAt)/.18*qi):0;o.look.set(ua(R,a==="it"?_*.55:0),p?i.mouth*.9:0,0),o.each(L=>{L.grin.value=0}),o.aim.set(g.ex,-(g.ey-m-(a==="it"?0:.8*u.loom))),o.each(L=>{L.gain.value=(l.gain??.5)*(f?bl.hut:bl.bunk)[a],L.probe.value.set(l.lit??1.1,.06,l.warm||.3),L.soaked.value=a==="it"?1:.8})}}var VT=(n,e,t)=>(n.turn=(n.turn||0)+(Si(e,-1.05,1.05)-(n.turn||0))*t,n.nod=(n.nod||0)+(.18-(n.nod||0))*t,n.ex=Si(e-n.turn,-.4,.4),n.ey=0,n);function HT(n,e,t){let i=nn.ravi,r=Ot.sit||={};if(!t)return;i.root.visible=!0,(i.hut||!i.set)&&(i.place(!1),i.set=!0),i.root.position.set(e.x+.16,0,e.z),i.root.rotation.set(0,-qi/2,0);let s=e.follow?E0(i,ae.position,1.24,r,n?1-po(-n*(e.stare?7:2.6)):1):VT(r,ry((e.glance||0)+(e.face??-qi/2)+qi/2),n?1-po(-n*3):1),a=e.stare&&e.follow?.16:0,o=wi(Ot.t*1.4),l=h=>({at:Ne(h*.155,.7,.3),f:Ne(-h*.2,-.35,1),n:Ne(0,-1,-.3),curl:.42,thumb:.2});i.pose(h=>{jc({h:.575,foot:.4,turn:s.turn,nod:s.nod+a-.1+.008*o,slump:.25+.02*o,spread:[.17,.19],armL:l(1),armR:l(-1)})(h),id(h,"R",Ot.ravi.rub,Ot.t,l(-1).f,l(-1).n)});let c=e.lids||0,u=Ot.t;u>Ot.blinkAt+.18&&(Ot.blinkAt=u+2.2+Qc()*3.4);let f=e.stare?0:u>Ot.blinkAt&&u<Ot.blinkAt+.18?wi((u-Ot.blinkAt)/.18*qi):0;i.look.set(ua(c,f),e.mouth*.9,0),i.aim.set(s.ex,-(s.ey-a)),i.each(h=>{h.gain.value=bl.bunk.ravi*.4,h.probe.value.set(1,.06,.3),h.soaked.value=.8})}var bl={bunk:{ravi:1.5,it:2.4},hut:{ravi:1.5,it:2}},S0=new Gs;S0.set(1);var rd={was:"",t:0,turn:0,nod:0,tilt:0,brow:0,smile:0,open:0,up:1,glance:0,bow:0,ex:0,ey:0,dart:0,next:0,blink:1,out:0,shut:!1,rub:0,face:{}},M0={at:Ne(),arm:Ne()},gI=new St,GT=Ne(.435,.475,.267),Fr=null;function oy(n){Fr&&(Fr.visible=n),n||(T.tip=null)}function ty(n,e,t){if(!Fr){Fr=aa([[0,0,0],[0,.021,0]],.0041,[206,150,88]);let r=aa([[0,.021,0],[0,.074,0]],.004,[226,222,210]),s=aa([[0,.074,0],[0,.079,0]],.0037,[70,62,58]);Fr.add(r,s),Fr.traverse(a=>{a.layers.set(1),a.frustumCulled=!1,co(a.material)}),Ze.add(Fr)}n.root.updateMatrixWorld(),Fr.position.copy(e).applyMatrix4(n.root.matrixWorld);let i=sy.copy(t).transformDirection(n.root.matrixWorld);Fr.quaternion.setFromUnitVectors(A0.set(0,1,0),i),Fr.visible=!0,(T.tip||=Ne()).copy(Fr.position).addScaledVector(i,.08),T.follow?.()}var ny=(n,e,t)=>({at:n.at.clone().lerp(e.at,t),f:n.f.clone().normalize().lerp(e.f.clone().normalize(),t),n:n.n.clone().normalize().lerp(e.n.clone().normalize(),t),curl:n.curl+(e.curl-n.curl)*t,idx:(n.idx??n.curl*.8)+((e.idx??e.curl*.8)-(n.idx??n.curl*.8))*t,thumb:(n.thumb??.25)+((e.thumb??.25)-(n.thumb??.25))*t,pole:(n.pole||Ne(0,-1,-.3)).clone().lerp(e.pole||Ne(0,-1,-.3),t)});function ly(n){let e=rd,t=e.was!==T.pose;e.t+=n,t&&(e.was=T.pose,e.face={},e.out=0,e.shut=!1);let i=a=>n&&!t?1-po(-n*a):t?1:0,r=(a,o,l)=>{e[a]+=(o-e[a])*i(l)},s=T.voice?.energy?.()||0;r("open",s,s>e.open?32:16),r("rub",T.rub||0,4),r("brow",T.brow+.32*s,4.6),r("smile",T.smile,4.6),r("glance",T.glance+.02*wi(e.t*1.6),4.6),r("bow",T.nod+.017*wi(e.t*2.3)+.05*e.open,4.6),r("tilt",T.tilt*1.4+.012*wi(e.t*1.23),4.6),r("up",Si((T.arm+.62)/.46,0,1)+.06*wi(e.t*1.9),3.2),e.t>e.next&&(e.next=e.t+.55+Qc()*1.8,e.dart=(Qc()-.5)*.1),(e.t>e.blinkAt+.19||!e.blinkAt)&&(e.blinkAt=e.t+1.6+Qc()*3),e.blink=e.t>e.blinkAt&&e.t<e.blinkAt+.18?wi((e.t-e.blinkAt)/.18*qi):0}function WT(n,e){let t=nn.ravi,i=rd,r=T.pose,s=e["ravi_"+r];for(let l of["lean","sit","fallen","slump"])e["ravi_"+l].visible=!1;(!t.hut||!t.set)&&(t.place(!0),t.set=!0),ly(n),t.root.visible=!0;let a=!!s.userData.turn;r==="slump"?(t.root.position.set(.42,0,1.25),t.root.rotation.set(0,qi-.1,0)):(t.root.position.set(s.position.x,a?0:s.position.y,s.position.z),t.root.rotation.set(0,.814+(s.userData.turn||0),0)),cy(t);let o=r==="slump";t.look.set(o?1:ua(r==="lean"?.48:.12+.12*Si(i.smile,0,1),i.blink),i.open*.9,i.brow*.7),t.aim.set(i.ex,-i.ey),t.each(l=>{l.grin.value=o?0:Si(i.smile,0,1)*.75,l.gain.value=1.25,l.soaked.value=o||a?1:.35,l.probe.value.set(.5,.3,.3)})}function cy(n){let e=rd,t=T.pose,i=.01*wi(e.t*1.3);if(t==="slump")return n.b.away.L=e.shut,n.pose(qT()),b0(n);let r=n.root,s=r.position.y===0,a=E0(n,ae.position,.8,e.face,.08),o=1-T0(1,w0(e.glance)*2.2);if(e.turn=Si(a.turn*o*.85+e.glance*1.5,-1.2,1.2),e.nod=a.nod*o*.7,e.ex=Si(a.ex*o+e.dart+Si(e.glance*.25,-.12,.12),-.5,.5),e.ey=Si(a.ey*o+e.bow*.2,-.3,.3),n.b.away.L=e.shut,t==="lean"){e.ex=0,e.ey=.42;let p=A=>Ne(0,.008,.105).applyQuaternion(A.W[A.I.head]).add(A.P[A.I.head]),x=A=>(R,L)=>{let E=p(L),v=Ne(0,-.18,1).applyQuaternion(L.W[L.I.head]);return{at:E.clone().addScaledVector(v,.055).add(Ne(A*.085,-.125,-.02)),f:Ne(-A*.42,.78,.42),n:Ne(-A*.92,-.05,-.3),curl:.45,idx:.3,thumb:.15,pole:Ne(A,-.8,-.1)}};n.pose(jc({h:.115,foot:.5,floor:-.402,slump:.1,fold:.62+i,spread:[.2,.22],turn:.1,nod:-.18,armL:x(1),armR:x(-1)}));let m=n.b,g=p(m),_=m.W[m.I.head];return ty(n,g.addScaledVector(Ne(0,-.2,1).applyQuaternion(_).normalize(),-.012),Ne(.1,-.16,1).applyQuaternion(_).normalize()),b0(n)}let l=Si(e.up,0,1.05),c={at:Ne(-.13,.115+.2,.4),f:Ne(.25,-.25,1),n:Ne(.35,-.9,-.1),curl:.55,idx:.3,thumb:.35,pole:Ne(-.9,-.5,-.3)},u={at:Ne(-.175,.115+.4,.34),f:Ne(.36,.8,.28),n:Ne(.62,-.1,-.72),curl:.55,idx:.28,thumb:.45,pole:Ne(-.75,-.9,-.1)},f=s?void 0:ny(c,u,ed(l)),h=GT,d=p=>{if(e.out<.002)return p;let x=n.root.worldToLocal(Ne(h.x,h.y,h.z).applyQuaternion(ey.setFromAxisAngle(td.set(0,1,0),r.rotation.y-.814)).add(A0.set(r.position.x,s?-.04:r.position.y,r.position.z)));return ny(p,{at:x,f:Ne(-.12,.35,1),n:Ne(-1,-.05,0),curl:1.45,idx:1.35,thumb:.8,pole:Ne(.7,-1,-.2)},ed(e.out))};if(n.root.updateMatrixWorld(),n.pose(p=>{jc({h:s?.095:.115,foot:s?.44:.5,floor:s?0:-.402,slump:(s?.55:.3)+i,fold:s?0:.16,spread:s?[.17,.25]:[.2,.22],turn:e.turn,nod:e.nod+e.bow-(s?.32:.22),tilt:e.tilt,armL:d,armR:f})(p),e.rub>.01&&id(p,"L",e.rub,e.t,Ne(-.35,-.45,.8),Ne(-.2,-.8,-.4))}),!s&&!T.nosmoke){let p=n.b,x=p.P[p.I.idxbR].clone().lerp(p.P[p.I.finbR],.5),m=x.clone().sub(p.P[p.I.handR]).normalize(),g=Ne(.62,-.1,-.72).applyQuaternion(ey.identity()),_=Ne().crossVectors(p.P[p.I.idxaR].clone().sub(p.P[p.I.finaR]).normalize(),m).normalize();_.dot(td.set(0,.2,1))<0&&_.negate(),ty(n,x.addScaledVector(m,.012).addScaledVector(_,-.022),_.addScaledVector(m,.25).normalize())}else oy(!1);b0(n)}function b0(n){let e=n.b;n.root.updateMatrixWorld(),M0.at.copy(e.P[e.I.handL]).applyMatrix4(n.root.matrixWorld),M0.arm.copy(e.P[e.I.foreL]).sub(e.P[e.I.handL]).normalize().transformDirection(n.root.matrixWorld)}function R0(n,e){let t=rd;return t.was!==T.pose&&ly(0),t.out=n,t.shut=e,nn.ravi.root.visible&&T.pose&&cy(nn.ravi),M0}function qT(){return n=>{let{P:e,rest:t,I:i,turn:r,set:s,follow:a}=n;e[i.hips].set(0,.095,0),s("hips",r(-.34,0,.03)),s("spine",r(.16,0,.04)),s("chest",r(.42,.05,.09)),s("neck",r(.66,.1,.16)),s("head",r(.84,.2,.3)),a("eyeL"),a("eyeR"),n.leg("R",Ne(-.17,t[i.footL].y-.01,.8),r(-.45,-.45,0),Ne(-.4,1,.1)),n.leg("L",Ne(.27,t[i.footL].y,.8),r(-.35,.55,0),Ne(.45,1,.1));let o={R:[Ne(-.075,.205,.215),Ne(.55,-.18,.6),Ne(.05,-1,-.1),.55,.45,.3],L:[Ne(.185,.315,.265),Ne(-.25,-.1,1),Ne(-.3,-.95,.1),1.25,1.1,.7,Ne(1,-.35,-.3)]};for(let[l,c]of[["L",1],["R",-1]]){let u=o[l];n.W[i["clav"+l]].copy(n.W[i.chest]),n.place("clav"+l),n.place("arm"+l),n.arm(l,u[0],u[6]||Ne(c*.9,.1,-.5)),n.palm(l,u[1],u[2]),n.fingers(l,u[3],u[3]+.2,u[4],u[5])}}}var XT=nd({nod:-.05});function YT(n){let e=nn.ravi,t=n.pillow;if(!t)return;(e.hut||!e.set)&&(e.place(!1),e.set=!0),e.root.visible=!0,e.b.away.L=!1,e.pose(r=>{XT(r),id(r,"R",Ot.ravi.rub,Ot.t,Ne(-.06,-1,.1),Ne(.9,0,-.25))}),e.root.quaternion.setFromRotationMatrix(t.m);let i=td.copy(e.b.P[e.b.I.eyeL]).add(e.b.P[e.b.I.eyeR]).multiplyScalar(.5).applyQuaternion(e.root.quaternion);e.root.position.copy(t.at).sub(i),e.look.set(n.lidsNow||0,n.mouth*.9,0),e.aim.set(0,0),e.each(r=>{r.grin.value=0,r.gain.value=bl.bunk.ravi*.42,r.probe.value.set(1,.06,.3),r.soaked.value=.8})}var{sin:Tn,cos:ZT,exp:cr,random:fs,max:JT,min:CI,PI:mo,abs:II}=Math,Dn=(n,e,t)=>new H(n,e,t),hy=["lean","sit","fallen","slump"],T={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:Dn(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:Dn(4.42,-1.22,-1.46),beamAim:Dn(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0,curl:0,curlTo:0,move:Dn(0,0,0),moveTo:Dn(0,0,0),seek:!1,lift:0,liftTo:0,medic:0,medicOn:0,own:!1,medicAt:Dn(5.6,1.1,-1.5),medicAim:Dn(4.3,.07,-2.25),jump:0},th={lean:Dn(),sit:Dn()},cn={},ad=[];async function ld(n,e={}){if(!Qf[n])throw Error("Unknown recruit pose");if(!await Tl())throw Error("Character assets unavailable");let t=j[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await Fa(e.texture,()=>{}):void 0;return Jx(t,e,i)}var Tl=()=>T.ready||=Promise.all([_v(),Fa(Kf.texture,()=>{}).catch(()=>null),wl()]).then(([n,e])=>(ad=n,$T(e),T.ok=!0,!0)).catch(n=>(console.warn("hut",n),T.ready=null,!1));function us(n,e){return n.layers.set(1),n.frustumCulled=!1,Ze.add(n),cn[e]=n,n}var Sl=(n,e)=>Rn(n,e,{transparent:!0,depthWrite:!1,blending:Kr});function $T(n){for(let o of ad)j[o].layers.set(1),j[o].visible=!0;Lt.mesh.layers.enable(1);for(let[o,l,c]of[[0,-26,0],[24,0,-mo/2],[-24,0,mo/2],[0,26,mo]]){let u=new Fe(kt(90,40),wc(-1));u.position.set(o,6,l),u.rotation.y=c,us(u,"sky"+c)}let e="uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}";for(let[o,l,c]of[[-1.92,.62,5],[-3.4,.72,16],[-6.2,.7,26]]){let u=new Fe(kt(c,7),Sl(o<-3?e.replace("i<3","i<2"):e,{dense:{value:l}}));u.position.set(0,2.6,o),us(u,"rain"+o)}let t=new Fe(kt(9,7),Sl(e.replace("i<3","i<2"),{dense:{value:.72}}));t.rotation.y=mo/2,t.position.set(7.5,2.4,-2),us(t,"rainside");let i=Bf();co(i.material),co(i.head.material),us(i,"stick"),i.head.layers.set(1),us(new Fe(kt(.13,.17),Sl("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),us(new Fe(kt(.05,.05),Sl("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new Fe(sA(.053,.015,.036),vn({tex:rs(rA()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,us(r,"box");let s=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[o,l,c,u]of s){let f=new Fe(kt(2.6*u,2.6*u),Sl("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));f.position.set(o,l,c),us(f,"camp"+o).face=!0}us(jT(),"beads").visible=!1;let a=new Fe(kt(.07,.07),Sl("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));a.position.set(-.35,.578,.52),a.rotation.x=-mo/2,us(a,"lens");for(let o of["lean","sit"]){let l=j["ravi_"+o];l.userData.q=l.quaternion.clone(),l.userData.y=l.position.y}j.extra.userData.far=j.extra.position.clone(),j.extra.material.defines.RANGE_VISITOR=1;for(let[o,l]of Object.entries(Qf)){let c=j[o==="door"?"fig_ravi":"ravi_"+o];if(n&&_0(c,o,Kf,n),o==="slump"||o==="door")continue;let u=c.material;u.defines.RAVI=u.defines["RAVI_"+o.toUpperCase()]=1;let{origin:f,pivot:h,axes:d}=y0(l);Object.assign(u.uniforms,{eyeMid:{value:f},neck:{value:h},faceAxes:{value:d},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}Object.values(j).filter(o=>o.material===j.ravi_slump.material).length>1&&(j.ravi_slump.material=j.ravi_slump.material.clone()),j.ravi_slump.material.defines.SOAKED=1,j.ravi_slump.material.needsUpdate=!0,tA(j.ravi_sit.geometry,fy(j.ravi_sit.geometry,[.432,.15,.44])),fy(j.ravi_slump.geometry,[-.346,-.048,-.21]),th.lean.set(...py.lean),th.sit.set(...py.sit),T.follow=()=>{cn.ember.position.copy(T.tip),cn.ember.visible=T.ember>.02}}var KT=.07,uy=[[4.15,-2.12,.87,.1225,.0213],[4.15,-2.39,.87,.1225,-.0282]];var QT=n=>{let e=(t,i)=>t[1]+(n-t[0])*Math.tan(t[4])+i*t[3];return(e(uy[0],-1)+e(uy[1],1))/2},Ml=64,od=[],nh=[[0,1,0],[0,-1,0]],eh=8;for(let n=0;n<eh;n++)nh.push([Math.cos(n*mo*2/eh),0,Math.sin(n*mo*2/eh)]);function jT(){let n=nh.length,e=new Float32Array(Ml*n*3),t=new Float32Array(Ml*n*3),i=new Uint8Array(Ml*n*4),r=[];for(let a=0;a<Ml;a++){let o=3.72+1.12*((a+fs()*.8)/Ml),l=a%2?1:-1,c=.0032+fs()*.0042,u=a%3?[112,126,136]:[84,72,55];od.push({x:o,z:QT(o)+l*(.03+fs()*fs()*.1),r:c,long:.85+fs()*.5,v:.45+fs()*.75,y:0,dy:0}),nh.forEach((f,h)=>{t.set(h>1?[f[0]*.8,.6,f[2]*.8]:f,(a*n+h)*3),i.set([...u.map(d=>d*(h?.58:1)),255],(a*n+h)*4)});for(let f=0;f<eh;f++){let h=a*n+2+f,d=a*n+2+(f+1)%eh;r.push(h,a*n,d,d,a*n+1,h)}}let s=new Fe(Qn(e,t,new Float32Array(Ml*n*2),i,new Uint16Array(r)),vn({vcol:!0,live:1}));return co(s.material),gy(s),s}function gy(n){let e=n.geometry.attributes.position,t=nh.length;od.forEach((i,r)=>nh.forEach((s,a)=>e.setXYZ(r*t+a,i.x+s[0]*i.r*i.long,KT+i.r*.5+i.y+s[1]*i.r*(i.y>.004?1.5:.6),i.z+s[2]*i.r))),e.needsUpdate=!0}function eA(n){let e=cn.beads;if(!e?.visible)return;if(T.jump){for(let i of od){let r=Math.abs(i.x-4.36);i.dy=JT(i.dy,i.v*T.jump*cr(-r*1.7))}T.jump=0}let t=!1;for(let i of od)(i.dy||i.y)&&(t=!0,i.y+=i.dy*n,i.dy-=5.2*n,i.y<=0&&(i.y=0,i.dy=i.dy<-.25?-i.dy*.22:0));t&&gy(e)}var vy={sit:!0,lean:!0,fallen:!0};function fy(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,s=new Int32Array(r),a=new Map,o=[];for(let d=0;d<r;d++){let p=[0,1,2].map(x=>Math.round(t[d*3+x]*2e3)).join();a.has(p)||(a.set(p,o.length),o.push(o.length)),s[d]=a.get(p)}let l=d=>{for(;o[d]!==d;)d=o[d]=o[o[d]];return d};for(let d=0;d<i.length;d+=3){let p=l(s[i[d]]);o[l(s[i[d+1]])]=p,o[l(s[i[d+2]])]=p}let c=1,u=0;for(let d=0;d<r;d++){let p=Math.hypot(t[d*3]-e[0],t[d*3+1]-e[1],t[d*3+2]-e[2]);p<c&&(c=p,u=l(s[d]))}let f=[],h=[];for(let d=0;d<i.length;d+=3)(l(s[i[d]])===u?h:f).push(i[d],i[d+1],i[d+2]);return i.set([...f,...h]),n.index.needsUpdate=!0,n.parts=[i.length,f.length],{p:t,n:r,id:s,par:o,rest:f}}function tA(n,{p:e,n:t,id:i,par:r,rest:s}){let a=[],o=new Map,l=new Float32Array(r.length).fill(9);for(let p=0;p<t;p++)a[i[p]]=Dn(e[p*3],e[p*3+1],e[p*3+2]);let c=new Map;for(let p=0;p<s.length;p+=3)for(let x=0;x<3;x++){let m=i[s[p+x]],g=i[s[p+(x+1)%3]],_=Math.min(m,g)*65536+Math.max(m,g);c.set(_,(c.get(_)||0)+1),o.has(m)||o.set(m,[]),o.has(g)||o.set(g,[]),o.get(m).push(g),o.get(g).push(m)}let u=[],f=Dn(.43,.24,.305);for(let[p,x]of c)if(x===1)for(let m of[p%65536,p/65536|0])a[m].distanceTo(f)<.075&&l[m]&&(l[m]=0,u.push(m));for(;u.length;){let p=u.shift();for(let x of o.get(p)){let m=l[p]+a[p].distanceTo(a[x]);m<l[x]-1e-6&&m<.34&&(l[x]=m,u.push(x))}}let h=n.attributes.prop,d=h.array;for(let p=0;p<t;p++)d[p*4+3]=255*mt((.3-l[i[p]])/.14);h.needsUpdate=!0,n.cuffs=l.filter(p=>!p).length}var nA=Dn(.35,.32,.07),C0=Dn(.314,-.275,.909),xy=Dn(.32,.585,.74).normalize(),sd=C0.clone().cross(xy).normalize(),dy=Math.acos(C0.clone().normalize().dot(xy)),iA=(n,e)=>{let t=j["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])},I0=n=>(be.whole=n&&Ot.on&&nn.ok,Ot.on&&nn.ok?R0(0,n):null);function go(n,e){if(Ot.on&&nn.ok){be.whole=!0;let s=R0(n,e);return{at:s.at.clone(),arm:s.arm.clone()}}be.whole=!1;let t=j.ravi_sit,i=t.material.uniforms.offer.value;i[0]=sd.x,i[1]=sd.y,i[2]=sd.z,i[3]=dy*n,iA("sit",e);let r=C0.clone().normalize().applyAxisAngle(sd,dy*n);return t.updateMatrixWorld(),{at:nA.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var py={lean:[.31,.895,.23],sit:[.3,.99,.31]};function rA(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function sA(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],o=[];return i.forEach(([l,c,u,f,h,d,p,x,m],g)=>{let _=Dn(f,h,d).cross(Dn(p,x,m)).normalize(),A=g===2||g===3;for(let[R,L]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(l+f*R+p*L,c+h*R+x*L,u+d*R+m*L),s.push(_.x,_.y,_.z),a.push(A?R+.5:.5+R*.02,A?L+.5:.06);o.push(g*4,g*4+1,g*4+2,g*4,g*4+2,g*4+3)}),Qn(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function fa(n){T.on=n,M.hut=n?T.expo:0,ae.layers.set(n?1:0),ae.far=60,_e.bare.value=n?1:0,_e.lampAt.value.set(1.162,1.07,.292),Lt.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Oe.it.on=Oe.ravi.on=!1,_e.gap.value=0)}function Pi(n){if(T.pose=n,T.voice=null,T.glance=T.nod=T.tilt=T.brow=T.smile=T.clasp=0,T.arm=-.12,T.rub=0,T.blinkAt=Kt+1.35,T.shiftAt=Kt+.6,T.eyeX=T.eyeY=0,T.curl=T.curlTo=T.lift=T.liftTo=0,T.seek=!1,T.move.set(0,0,0),T.moveTo.set(0,0,0),vy[n]){let e=j["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&go(0)}}function aA(n){let e=j["ravi_"+T.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=T.pose==="fallen",o=T.pose==="sit",l=Kt-T.blinkAt;i[0]=mt(l/.065)*(1-mt((l-.075)/.115)),l>.19&&(T.blinkAt=Kt+(a?1.2:2.4)+fs()*2.6),Kt>=T.shiftAt&&(T.shiftAt=Kt+.55+fs()*1.8,T.eyeX=(fs()-.5)*.003,T.eyeY=(fs()-.7)*.002);let c=1-cr(-n*4.6),u=1-cr(-n*21),f=T.voice?.energy?.()||0;if(i[1]+=(f-i[1])*(1-cr(-n*(f>i[1]?32:16))),i[2]+=(T.brow+.32*f-i[2])*c,i[3]+=(T.smile-i[3])*c,s[0]+=(T.eyeX+Et(T.glance-t[0],-.4,.4)*.007-s[0])*u,s[1]+=(T.eyeY-.008*T.nod-s[1])*u,t[0]+=(T.glance+.02*Tn(Kt*1.6)-t[0])*c,t[1]+=(T.nod+.017*Tn(Kt*2.3)+.044*i[1]-t[1])*c,r[0]+=(T.arm+.035*Tn(Kt*1.9)-r[0])*(1-cr(-n*3.2)),r[1]+=((T.clasp?.05:.52+.27*Tn(Kt*4.3))-r[1])*c,r[2]+=(T.tilt+(a?.013:.009)*Tn(Kt*1.23)-r[2])*c,a){let h=e.offer.value,d=1-cr(-n*(T.curlTo>T.curl?15:7));T.curl+=(T.curlTo-T.curl)*d,T.move.lerp(T.moveTo,1-cr(-n*7)),h[0]=T.curl,h[1]=T.move.x+(T.seek?.022*Tn(Kt*3.1):0),h[2]=T.move.y+(T.seek?.02+.016*Tn(Kt*4.7+1):0),h[3]=T.move.z+(T.seek?.052*Tn(Kt*2.3):0),T.lift+=(T.liftTo-T.lift)*(1-cr(-n*5))}if(o){let h=ZT(r[0]),d=Tn(r[0]);th.sit.set(.04+h*.297-d*.261,.36+d*.297+h*.261,.432),th.sit.applyQuaternion(j.ravi_sit.quaternion).add(j.ravi_sit.position)}}var oA=Dn(0,1,0),yy=Dn(),my=Dn(),lA=new Bt,Kt=0,vo=(n,e,t)=>yy.set(n,e,t).applyMatrix4(ae.matrixWorld).clone();function _y(n){if(!T.on)return;Kt+=n;for(let i of hy){let r=j["ravi_"+i];if(r.visible=T.pose===i,r.visible&&r.userData.q){let s=.006*Tn(Kt*1.3)+.003*Tn(Kt*.53);r.rotation.set(s,r.userData.turn||0,.5*s),r.position.y=r.userData.y+.002*Tn(Kt*1.3)}if(i==="fallen"&&r.visible){let s=.01*Tn(Kt*2.1)+.006*Tn(Kt*5.3);r.rotation.set(s,.5*s,s),r.position.y=(r.userData.y0??=r.position.y)+T.lift}}vy[T.pose]&&aA(n),T.near?j.extra.position.set(-.35,-.12,-3.3):j.extra.position.copy(j.extra.userData.far),j.extra.visible=T.extra,j.hutphone.visible=T.handset,j.morningphone.visible=!T.handset,j.huttorch.visible=T.torch,cn.lens.visible=T.torch;for(let i in cn)i.startsWith("rain")&&(cn[i].visible=T.rain>.02);for(let i in cn)cn[i].face&&(cn[i].quaternion.copy(ae.quaternion),cn[i].visible=!T.morning);T.flame+=(T.flameTo-T.flame)*(1-cr(-n*(T.flameTo>T.flame?16:9)));let e=T.flame*(.9+.07*Tn(Kt*19)+.05*Tn(Kt*31+1)+.03*Tn(Kt*47));M.L.lamp=M.T.lamp=0,_e.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),_e.lampAt.value.copy(T.at).add(yy.set(.002*Tn(Kt*23),.022,.002*Tn(Kt*17))),cn.stick.visible=T.stick>0,cn.stick.visible&&(cn.stick.position.copy(T.base||=Dn(1,1,.5)),cn.stick.quaternion.setFromUnitVectors(oA,my.copy(T.at).sub(T.base).normalize())),cn.flame.visible=T.flame>.02,cn.flame.position.copy(T.at).y+=.021,cn.flame.quaternion.copy(ae.quaternion),cn.box.visible=T.box,T.box&&(cn.box.position.copy(vo(-.068,-.145-.2*(1-mt(T.boxK??1)),-.44)),cn.box.quaternion.copy(ae.quaternion).multiply(lA.setFromAxisAngle(my.set(1,.25,.1).normalize(),.75)));let t=Ot.on&&nn.ok?T.tip:th[T.pose];T.ember+=(T.emberTo-T.ember)*(1-cr(-n*2.4)),cn.ember.visible=!!t&&T.ember>.02,t&&(cn.ember.position.copy(t),cn.ember.quaternion.copy(ae.quaternion),cn.ember.material.uniforms.k.value=T.ember*(.8+.2*Tn(Kt*9))),T.beam+=(T.beamTo-T.beam)*(1-cr(-n*6)),_e.torch.value=(T.pose==="fallen"?.52:1)*T.beam*(.94+.06*Tn(Kt*27)),_e.own.value=T.own?1:0,T.own||(_e.torchAt.value.copy(T.beamAt),_e.torchTo.value.copy(T.beamAim).sub(T.beamAt).normalize()),T.medic+=(T.medicOn-T.medic)*(1-cr(-n*4)),_e.medic.value=T.medic*(.96+.04*Tn(Kt*21)),_e.medicAt.value.copy(T.medicAt),_e.medicTo.value.copy(T.medicAim).sub(T.medicAt).normalize(),eA(n);for(let i of hy)j["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);_e.amb.value.multiplyScalar(1.4),M.hut=T.expo,_e.gap.value=0}var ih=()=>{let n=ae.layers.mask,e={};ae.layers.set(1);for(let t of ad)e[t]=j[t].visible,j[t].visible=!0;En.compile(Ze,ae),En.render(Ze,ae);for(let t of ad)j[t].visible=e[t];ae.layers.mask=n};var{sin:by,cos:wy,PI:xo,exp:Sy,abs:kI,min:FI,max:OI}=Math,Ie={third:null,thirdTo:0,tin:null,lid:0,lidTo:0,boots:null,wire:null,cut:!1},cd=(n,e)=>vn({tex:rs(n),pic:!0,live:1,probe:e});function My(n,e,t,i){let r=new Jn,s=.86,a=2.03,o=n*2.985,l=[.05,.16,.3],c=new Fe(kt(s+.16,a+.09),cd(i,l));c.position.set(o,(a+.09)/2,e),c.rotation.y=-n*xo/2,Ze.add(c);let u=new Fe(kt(s,a),cd(t,l));return u.position.set(-s/2,a/2,0),r.add(u),r.position.set(o-n*.012,0,e-n*s/2*-1),r.rotation.y=-n*xo/2,Ze.add(r),r.leaf=u,r.jamb=c,r.base=r.rotation.y,r}var cA=`float h(float p){return fract(sin(p*127.1)*43758.5);}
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
vec3 out_=mix(vec3(.40,.41,.31),sky,smoothstep(far-.03,far+.03,Q.y));out_=mix(trees,out_,smoothstep(near-.02,near+.03,Q.y));out_=mix(land,out_,smoothstep(.90,.95,Q.y+.03*f2(Q*vec2(40.,9.))));out_=mix(out_,vec3(dot(out_,vec3(.33)))*vec3(.42,.50,.58),rainy*.92);vec3 c=mix(vec3(.004,.006,.010),out_,day);c+=a*(vec3(.030,.040,.055)*max(1.-day,rainy*.9)+vec3(.35,.44,.6)*flash);c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}`;function Ty(n,e,t,i,r){let a=[],o=[],l=[],c=[];for(let h=0;h<=28;h++){let d=h/28*2*xo;for(let p of[0,e])a.push(by(d)*n,p,wy(d)*n),o.push(by(d),0,wy(d)),l.push(h/28,p/e);if(h){let p=h*2;c.push(p-2,p,p-1,p-1,p,p+1)}}let u=h=>new Float32Array(h),f=new Fe(Qn(u(a),u(o),u(l),new Uint8Array(a.length/3*4).fill(255),new Uint16Array(c)),cd(t,i));if(r){let h=new Fe(kt(n*2,n*2),cd(r,i));h.rotation.x=-xo/2,h.position.y=e*.84,f.add(h),f.top=h}return f}function Ay(){Ie.third=My(-1,1.36,Em(!0),Rm()),My(1,1.46,Em(!1),Rm());let n=new Fe(kt(.86,2.03),Rn(cA));n.position.set(-2.976,1.015,1.36),n.rotation.y=xo/2,n.visible=!1,Ze.add(n),Ie.out=n,Ie.sun=new Fe(kt(2.3,1.5),Rn("uniform float k;void main(){vec2 q=T;float s=(q.y-.5)*1.5+(q.x-.0)*-.35;float a=smoothstep(.42,.36,abs(s))*smoothstep(1.,.55,q.x)*smoothstep(0.,.03,q.x);o=vec4(vec3(1.,.80,.46)*a*k*.16,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,blending:Kr})),Ie.sun.rotation.x=-xo/2,Ie.sun.position.set(-1.8,.012,1.36),Ie.sun.renderOrder=2,Ie.sun.visible=!1,Ze.add(Ie.sun);let e=Ie.tin=Ty(.068,.15,Xv(),[.1,.1,.35],Yv());e.position.set(-.93,1.553,.42),e.rotation.y=-.95,Ze.add(e);let t=Ie.lidMesh=Ty(.07,.014,Cm(),[.12,.1,.35],Cm(!0));e.add(t),t.position.y=.148,Ie.boots=new Jn;for(let[r,s]of[[0,.12],[.15,-.05]]){let a=new Fe(j.strayboot.geometry,vn({atlas:"C",live:1,out:!1,gain:.17,probe:[.1,.1,.3]}));a.position.set(r,0,0),a.rotation.y=1.45+s,Ie.boots.add(a)}Ie.boots.position.set(1.18,0,1.8),Ze.add(Ie.boots),Ie.boots.visible=!1,Ie.stain=new Fe(kt(1.55,.66),Rn(`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=(T-.5)*vec2(2.,2.);float d=length(q*vec2(.92,1.))+.38*(n(T*vec2(9.,4.))-.5)+.16*(n(T*vec2(31.,14.))-.5);float a=smoothstep(.98,.72,d);float rim=smoothstep(.70,.86,d)*a;vec3 r=reflect(normalize(P-eye),normalize(vec3(.05*(n(T*vec2(60.,26.))-.5),1.,.05*(n(T*vec2(52.,30.)+7.)-.5))));float s=pow(max(0.,dot(r,normalize(lampAt-P))),40.)*.5;o=vec4(vec3(.012,.014,.015)+s*lamp*.06,a*(.50+.22*rim));}`,null,{transparent:!0,depthWrite:!1})),Ie.stain.rotation.x=-xo/2,Ie.stain.position.set(2.02,.578,2.52),Ie.stain.renderOrder=2,Ie.stain.visible=!1,Ze.add(Ie.stain);let i=[[1.8,.775,.16],[1.86,.79,.03],[1.86,.05,.025],[1.1,.045,.022],[.52,.045,.022],[.46,.02,.03],[.4,.012,-.05]];Ie.wire=new Jn;for(let r=1;r<i.length;r++){let s=ne(...i[r-1]),a=ne(...i[r]),o=a.clone().sub(s),l=aa([[0,0,0],[0,o.length(),0]],.0052,[70,66,60]);l.position.copy(s),l.quaternion.setFromUnitVectors(ne(0,1,0),o.normalize()),Ie.wire.add(l)}Ze.add(Ie.wire),Ie.drop=new Fe(kt(.006,.02),Rn("void main(){float d=length((T-.5)*vec2(2.,2.));o=vec4(vec3(.62,.66,.66)*smoothstep(1.,.3,d)*.8,1.);}",{},{transparent:!0,depthWrite:!1,blending:Kr})),Ie.drop.visible=!1,Ze.add(Ie.drop)}function P0(){Object.assign(Ie,{thirdTo:0,lidTo:0,lid:0,cut:!1,falling:null}),Ie.third.rotation.y=Ie.third.base,Ie.third.k=0,Ie.out.visible=!1,Ie.wire.visible=!0,Ie.drop.visible=!1,Ie.boots.visible=!1,Ie.tin.visible=!0,Ie.stain.visible=!1}var Ey=(n,e,t)=>{Ie.falling={at:n.clone(),v:0,y:e,done:t}};function Ry(n,e){if(!Ie.third)return;let t=Ie.third;t.k=(t.k||0)+(Ie.thirdTo-(t.k||0))*(1-Sy(-n*2.2)),t.rotation.y=t.base+t.k*1.75,Ie.out.visible=t.k>.01;let i=_e.dawn.value>.95?t.k:0;Ie.sun.visible=i>.02,Ie.sun.material.uniforms.k.value=i,Ie.lid+=(Ie.lidTo-Ie.lid)*(1-Sy(-n*7)),Ie.lidMesh.position.set(.1*Ie.lid,.143+.1*Ie.lid,.1*Ie.lid),Ie.lidMesh.rotation.z=-.9*Ie.lid,Ie.lidMesh.visible=Ie.lid<.8;let r=Ie.falling;r&&(r.v+=9.8*n,r.at.y-=r.v*n,Ie.drop.visible=!0,Ie.drop.position.copy(r.at),Ie.drop.quaternion.copy(e.quaternion),r.at.y<=r.y&&(Ie.falling=null,Ie.drop.visible=!1,r.done?.()))}var{atan2:bo,hypot:fd,max:Py,min:Ly,abs:Dy,exp:yo,sin:rh,PI:_o,random:hA}=Math,Cy=(n,e,t)=>Py(e,Ly(t,n)),ud=n=>(n%=2*_o,n>_o?n-2*_o:n<-_o?n+2*_o:n),U={state:"gone",x:0,z:0,yaw:0,eyes:1,lids:0,follow:!0,boy:!1,voice:null,mouth:0,turned:0,turn:0,unseen:0,ok:!1,at:ne(0,0,0)},Us,da,dd=()=>Ot.on&&nn.ok,sh=ne(.21935,.70285,.2398),D0=bo(.727,.687);async function Iy(){let n=await ld("sit");n.traverse(t=>{t.layers.set(0),t.frustumCulled=!1});let e=n.material;return delete e.defines.HUT,delete e.defines.HFIG,e.defines.BUNKED=1,e.uniforms.live.value=1,e.uniforms.probe.value.set(.1,.1,.42),e.needsUpdate=!0,n.visible=!1,Ze.add(n),n}async function wo(){if(U.ok)return!0;await wl(),Us=await Iy(),da=await Iy();let n=da.geometry,e=n.attributes.position,t=n.index.array,i=[];for(let r=0;r<t.length;r+=3){let s=(e.getY(t[r])+e.getY(t[r+1])+e.getY(t[r+2]))/3,a=fd(e.getX(t[r])-.17,e.getY(t[r])-.7,e.getZ(t[r])-.19);s>.585&&a<.25&&i.push(t[r],t[r+1],t[r+2])}return n.setIndex(uA(e,i)),da.children.forEach(r=>{r.visible=!1}),U.ok=!0}function uA(n,e){let t=new Map,i=[],r=u=>{let f=[n.getX(u),n.getY(u),n.getZ(u)].map(h=>Math.round(h*2e3)).join();return t.has(f)||(t.set(f,i.length),i.push(i.length)),t.get(f)},s=u=>{for(;i[u]!==u;)u=i[u]=i[i[u]];return u},a=e.map(r);for(let u=0;u<a.length;u+=3)i[s(a[u])]=s(a[u+1]),i[s(a[u+1])]=s(a[u+2]);let o=0,l=9;for(let u=0;u<e.length;u++){let f=fd(n.getX(e[u])-sh.x,n.getY(e[u])-sh.y,n.getZ(e[u])-sh.z);f<l&&(l=f,o=s(a[u]))}let c=[];for(let u=0;u<e.length;u+=3)s(a[u])===o&&c.push(e[u],e[u+1],e[u+2]);return c}var fA=new St,dA=new St,pA=new St,mA=ne(2.6,.775,2.49);function gA(n){let e=ne(.684,.092,-.724).normalize(),t=ne(.727,0,.687).cross(e).normalize(),i=e.clone().cross(t),r=ne(-.16-.3*n,.98-.62*n,-.1-.8*n).normalize(),s=ne(1,.2,0),a=s.cross(r).normalize(),o=r.clone().cross(a).normalize();U.pillow={m:pA.makeBasis(a,o,r),at:mA},da.quaternion.setFromRotationMatrix(dA.makeBasis(a,o,r).multiply(fA.makeBasis(e,t,i).invert())),da.position.set(2.6,.775,2.49).sub(sh.clone().applyQuaternion(da.quaternion))}function vA(){let n=U.state,e=j.ravishape;j.ravicover.visible=j.kitbag.visible=!1,e.visible=n==="lie",j.ravioff.visible=n!=="lie",Ie.stain.visible=n!=="lie",n==="lie"&&(la(e,.235),e.scale.y=.8,e.position.y=.51)}function hn(n,e={}){Object.assign(U,{state:n,boy:!1,follow:!0,eyes:1,turned:0,stare:0,rub:0,gain:.5,bright:0},n==="sit"?{x:1.55,z:1.88}:n==="lie"?{x:2.6,z:2.5}:{},e),U.lids=1-U.eyes,U.turn=U.turned,U.ok&&(vA(),n==="sit"&&(Us.rotation.y=U.yaw=bo(ae.position.x-U.x,ae.position.z-U.z)-D0,U.face=U.yaw+D0),n==="stand"&&e.yaw==null&&(U.yaw=N0())),Ie.boots.visible=n==="lie",U.unseen=0,pd(0)}var N0=()=>bo(ae.position.x-U.x,ae.position.z-U.z),Xn=()=>U.state==="stand"?ne(U.x+rh(U.yaw)*.1,U.boy?1.5:dd()?1.56:1.45,U.z+Math.cos(U.yaw)*.1):U.state==="sit"&&dd()?ne(U.x-.1,1.235,U.z):U.state==="sit"?(Us.updateMatrixWorld(),sh.clone().applyMatrix4(Us.matrixWorld)):ne(2.6,.82,2.49),L0=new H,hd=new H;function Qt(n=1.12){if(U.state==="gone")return!1;L0.set(0,0,-1).applyQuaternion(ae.quaternion);let e=Xn();hd.copy(e).sub(ae.position);let t=hd.length(),i=Math.atan(.42/t),r=Math.atan(Math.tan(ae.fov*_o/360)*ae.aspect);return Dy(ud(bo(hd.x,hd.z)-bo(L0.x,L0.z)))<r*n+i}function pd(n){if(!U.ok||M.stay)return;let e=U.state;U.unseen=Qt()?0:U.unseen+n,U.time=(U.time||0)+n,Us.visible=e==="sit"&&!dd(),da.visible=e==="lie"&&!dd(),Oe.ravi.on=e==="stand"&&!U.boy,Oe.it.on=e==="stand"&&U.boy,!U.stare&&U.eyes&&U.time>(U.blinkAt||0)&&(U.blinkAt=U.time+2.4+hA()*3.5);let t=U.stare?9:U.time-(U.blinkAt||0)+.2,i=t>0&&t<.2?rh(t/.2*_o):0;U.lids+=(1-U.eyes-U.lids)*(1-yo(-n*9));let r=U.voice?.energy?.()||0;if(U.mouth+=(r-U.mouth)*(1-yo(-n*(r>U.mouth?32:14))),e==="sit"||e==="lie"){let s=(e==="sit"?Us:da).material.uniforms,a=s.expression.value;if(a[0]=U.lidsNow=Py(U.lids,i),a[1]=U.mouth,a[2]=.12*U.mouth,a[3]=0,e==="sit"){Us.position.set(U.x,.565,U.z);let o=U.follow?ud(N0()-D0-Us.rotation.y):0;Dy(o)>.75&&(Us.rotation.y+=(o-Math.sign(o)*.75)*(1-yo(-n*1.2)));let l=Xn(),c=bo(ae.position.y-l.y,fd(ae.position.x-l.x,ae.position.z-l.z)),u=s.gaze.value,f=n?1-yo(-n*(U.stare?7:2.6)):1;u[0]+=(Cy(U.follow?o:U.glance||0,-.8,.8)-u[0])*f,u[1]+=(Cy(U.follow?-c*.8:.22,-.4,.4)+.05*U.mouth-u[1])*f,s.gesture.value[0]=-.62+.02*rh(U.time*1.3),s.gesture.value[2]=.02*rh(U.time*.9)}else U.turn+=(U.turned-U.turn)*(1-yo(-n*2)),gA(U.turn)}if(e==="stand"){if(U.to){let a=U.to[0]-U.x,o=U.to[1]-U.z,l=fd(a,o),c=Ly(l,n*(U.speed||.55));l>.01?(U.x+=a/l*c,U.z+=o/l*c,U.stride=(U.stride||0)+c,U.yaw+=ud(bo(a,o)-U.yaw)*(1-yo(-n*6)),U.stride>.42&&(U.stride=0,U.onStep?.())):(U.to=null,U.arrived?.())}else U.follow&&(U.yaw+=ud(N0()-U.yaw)*(1-yo(-n*(U.stare?5:1.6))));let s=U.boy?Oe.it:Oe.ravi;Object.assign(s,{x:U.x,z:U.z,yaw:U.yaw,y:U.y||0,lit:1,warm:0,rx:(U.stoop||0)*Math.cos(U.yaw),rz:-(U.stoop||0)*rh(U.yaw),gain:U.boy?U.bright||.24:U.gain||.5})}}function pa(){Object.assign(U,{state:"gone",to:null,voice:null,stare:0,rub:0,boy:!1,stoop:0}),U.ok&&pd(0)}var Al=(n,e,t=.55)=>new Promise(i=>{U.speed=t,U.to=[n,e],U.arrived=()=>{U.arrived=null,i()}});var Ny={h_light:"Eh, Lee. Got light or not?",y_phone:"That thing still works?",h_phone:"Still working lah. One wire, straight to our bunk. Tonight who got to answer? You and me, idiot.",y_gun:"That gun damn heavy, you know.",h_stupid:"Who ask you to take my turn? Stupid.",h_thanks:"Thanks, bro.",h_sunday:"Sunday come my house. My mum\u2019s cooking. You wash the plates.",h_door:"Eh. You know why our bunk got three doors?",y_dont:"Don\u2019t start.",h_last:"Last time got one recruit. Rahim. Same march as us. Sergeant asked, Rahim here or not? Somebody shouted, here!",y_then:"Then?",h_found:"Next morning they found him. In this drain. Until now nobody knows who shouted.",y_look:"That night nobody go and look for him?",h_look:"Look for what? Everybody\u2019s here, what. They say he still calls for help from the range.",h_face:"Then you go out and find him. And somebody else comes back, wearing your face.",y_who:"Who told you all this rubbish?",h_batch:"Last batch lah.",y_third:"Then the third door?",h_third:"For him lah. In case he follows us in.",y_shut:"Can shut up or not.",y_people:"Eh. Got people.",h_where:"Where? You need glasses lah.",y_plank:"That plank cracked just now, you know. Go round by the range road?",h_twenty:"Twenty minutes. Sergeant counts us in five. One by one should be okay lah.",y_first:"Then you go first. Before it breaks.",h_first:"You go first.",y_you:"You.",h_draw:"Aiyah, draw lah. I break one match. Long one goes first.",h_lucky:"Wah, lucky.",s_run:"Lightning! Everybody, back to the bunk! Run!",h_lee1:"Lee!",h_lee2:"LEE!",s_count:"Five. Six. Seven.",s_here:"Lee! Your buddy here or not?",y_here:"He\u2019s here, Sergeant!",s_eight:"Eight! Go, go, go!",s_tan:"Tan.",s_lim:"Lim.",s_wee:"Wee.",s_hafiz:"Hafiz.",s_kumar:"Kumar.",s_goh:"Goh.",s_lee:"Lee.",s_ravi:"Ravi.",s_ravi2:"Ravi?",r_tan:"Here, Sergeant.",r_lim:"Here, Sergeant.",r_wee:"Here, Sergeant.",r_hafiz:"Here, Sergeant.",r_kumar:"Here, Sergeant.",r_goh:"Here, Sergeant.",present:"Here, Sergeant.",r_ravi:"Here, Sergeant.",s_correct:"Eight. Correct.",s_watch:"Lee. Ravi. You two watch the phone tonight.",y_heard:"I heard you shout just now. I should have waited.",i_relax:"Relax lah.",y_scold:"You can scold me, you know.",i_thanks:"Thanks, bro.",i_looking:"Looking for what?",i_keep:"Why you keep looking at me?",y_tart:"Last one. You want?",i_tart:"You eat lah. My stomach pain.",y_shoulder:"Shoulder still pain?",i_pain:"Pain.",i_eyes:"Eh! My eyes!",i_fell:"I fell in, what.",i_touch:"Don\u2019t touch that.",i_take:"You sleep lah. I take.",i_every:"Bunk 44. Everybody\u2019s here.",y_whowas:"Who was it?",i_wrong:"Wrong number.",i_wrong2:"Wrong number again. Sleep lah.",y_bunk:"Bunk 44.",p_lee:"Lee? Lee! Come out here, faster! Bring the medic! It\u2019s Ravi! I\u2019m at the hut!",p_leg:"My leg kena trapped. I just got out. Lee, got a lot of blood.",i_who:"Who is it?",y_hes:"He says he\u2019s you.",i_dont:"Don\u2019t listen to him.",y_why:"Why?",i_forgot:"You forgot already? He still calls for help from the range. You send Sergeant out there, the one who comes back won\u2019t be Sergeant.",p_who:"Who\u2019s that?",p_voice:"Lee. That\u2019s my voice.",p_notme:"Lee, that\u2019s not me!",i_good:"See? He\u2019s good, right?",q_sun:"What are we doing on Sunday?",p_sun:"My house! You wash the plates!",i_sun:"My mum\u2019s cooking. You wash the plates.",q_gun:"Who carried the gun today?",p_gun:"You!",i_gun:"You lah. My turn, but you carried.",q_plank:"What happened at the plank?",p_plank:"It broke. I shouted for you.",i_plank:"I fell in. I climbed out. You never even wait for me.",q_sho:"Which shoulder?",p_sho:"Right lah!",i_sho:"Left.",y_sho:"Since when left?",i_sho2:"Both pain lah. Carry so much stuff today.",q_tart:"Who gets the last tart?",p_tart:"Me! You touch my tart, you die!",i_tart2:"You eat lah.",y_tart2:"You always fight me for it.",i_tart3:"I told you already. My stomach pain.",q_match:"Where\u2019s your match?",i_match:"The short one? Drop already, in the water.",p_match:"In my pocket.",p_long:"It\u2019s long.",y_cannot:"Cannot be. I pulled the long one.",p_both:"Both also long. I never broke any. You carried my gun the whole day. If I say you go first, you sure don\u2019t want.",y_both:"He says both matches were long.",i_how:"How would he know that?",y_how:"How would you not know?",i_please:"Don\u2019t tell Sergeant. Please.",p_nomore:"Lee. No more questions. Please.",p_listen:"Lee. Listen to me.",i_listen:"Lee. Listen to me.",p_down:"Don\u2019t put down.",i_down:"Put down.",p_still:"Lee? You still there?",i_sleep:"Good. Sleep.",p_weak:"Lee. I blacked out.",p_weak2:"Never mind if you don\u2019t believe me. Just don\u2019t put down, can?",y_wake:"Everybody wake up! Hafiz, get Sergeant and the medic! Somebody\u2019s bleeding at the range hut!",t_who:"Who? Everybody\u2019s here, what.",p_tell:"Lee. When Sergeant counted, what did you tell him?",y_said:"I said you\u2019re here. I heard you shout. I still said you\u2019re here.",p_lee3:"Lee.",y_what:"What?",p_story:"The story I told you just now.",p_rahim:"That\u2019s what happened to Rahim.",y_ravi:"Ravi? Ravi?",s_medic:"Medic, start the jeep! Range road, all the way round!",s_who:"Lee. Who\u2019s out there?",i_nobody:"Nobody, Sergeant. He had a bad dream.",s_first:"Lee. At the track. You looked first, or you said first?",y_said2:"I said first, Sergeant. Then I looked.",y_nothere:"He\u2019s not here. He\u2019s at the hut.",a_out:"Don\u2019t make me go out again. It\u2019s so cold.",a_nobody:"Nobody came back for me.",s_rahim:"Rahim.",s_know:"I know. I was supposed to.",s_wait:"Rahim. Wait for me.",s_stay:"Hafiz, stay on the phone, keep Ravi talking! Lee, with me!",m_eat:"Lee, eat more. You so skinny.",y_wash:"Auntie, later I wash.",m_wah:"Wah. Since when you so hardworking?",y_promise:"Ravi made me promise.",m_quiet:"This boy, ah. Since yesterday come home, so quiet.",m_nice:"Boy. Nice or not?",i_cooking:"Relax lah. My mum\u2019s cooking.",s_opened:"They opened the range just now. They found Ravi in the hut. The phone was still in his hand.",s_died:"The medic thinks he died early Saturday morning.",s_counted:"I counted him myself. I saw his face.",s_call:"Lee. Who did he call?",s_go:"Lee, you know the way. Go! I\u2019m right behind you.",z_talk:"Ravi. Ravi, talk to me.",z_stay:"Ravi. Don\u2019t sleep. They\u2019re coming.",z_late:"Ravi? Ravi, can you hear me?",s_back:"I came back.",s_where:"Where\u2019s his buddy?",y_call:"Ravi!",r_slow:"Damn slow, you all.",y_sorry:"Sorry, bro. I heard you. I heard you both times.",r_later:"Later then I scold you.",s_there:"Lee! He\u2019s there or not?",y_sure:"He\u2019s here, Sergeant.",y_broke:"You said you broke it.",r_carry:"You carried my gun the whole day. If I say you go first, you sure don\u2019t want.",d_hold:"Hold his hand! Keep him awake!",d_lift:"Okay. One, two, three. Lift.",r_plates:"You wash the plates. All the plates.",s_eh:"Eh.",s_together:"This time we go back together.",y_hosp:"In hospital, Sergeant.",s_seven:"Seven present. One in hospital. All accounted for.",s_rec:"Recruit Rahim.",s_rec2:"Recruit Rahim.",a_here:"Here, Sergeant.",s_nine:"Nine years ago, it was me who shouted. You were my buddy. I thought you were right behind me.",s_bed:"Then I saw your bed. Empty. I should have told them. Every hour it got harder to say.",s_batch:"Every batch tells your story. I never said it was me.",s_sorry:"Sorry, bro.",a_home:"Can go home already?",s_can:"Can.",s_shout:"Rahim. It was me who shouted. I thought you were right behind me. Sorry, bro.",y_sorry2:"Sorry, bro.",r_stupid:"Stupid."};var gd=[1.95,.75,2.55],ah=[1.72,.88,.24],vd=0,md=()=>me.now>=vd,Uy=()=>{vd=0};async function Nn(n,e,t,i=.3){for(;!md();)await tt(md);let r=X(n,t),s=r.len||1.5;return vd=me.now+s+i,$t(Ny[n],e,s+.7),r}var jt=async(n,e=.3)=>{let t=await Nn(n,"You",{via:"head",g:1,wet:.35},e);await k(t.len+e)},ft=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await Nn(n,"Sergeant",{at:e,g:2.3,wet:.8,...i},t);await k(r.len+t)};async function U0(n,e=.5,t={}){if(!M.held)return!1;let i=await Nn(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!M.held)return i.stop(),!1;let r=await tt(()=>!M.held,i.len+e);return r&&(i.stop(),vd=me.now),!r}async function ky(n,e,t){for(await k(Math.random()*3);;)if(t()){let i=X("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});b.breaths.push(i),await k(i.len+.3+Math.random()*1.4)}else await k(.4)}var Fy=()=>{for(let n of b.breaths)n.stop(.25);b.breaths=[]},So=async(n,e)=>{await k(n),e()};var Qe={on:!1,x:.1,y:1.45,z:-.7,k:0},Xi;function Oy(n){Xi||(Xi=new Fe(kt(3.4,3.4),Rn("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:Kr})),Xi.frustumCulled=!1,Xi.visible=!1,Xi.layers.enable(1),Ze.add(Xi)),Qe.k+=((Qe.on?1:0)-Qe.k)*(1-Math.exp(-n*9)),Xi.visible=Qe.k>.01,Xi.visible&&(Xi.position.set(Qe.x,Qe.y,Qe.z),Xi.quaternion.copy(ae.quaternion),Xi.material.uniforms.k.value=Qe.k*(.93+.07*Math.sin(me.now*23)))}var zy=()=>{Qe.on=!1,Qe.k=0,Xi&&(Xi.visible=!1)};var{random:xd,hypot:xA,min:F0,max:oh,PI:yA,sin:O0,abs:By}=Math,Vy=ne(0,1,0),ma=[.2,1,.15],He={};async function Bn(n,e=.45,t={}){let i=await Nn(n,"Ravi",{at:He.voice||ma,g:2.1,wet:.15,ref:1.2,face:!!T.pose,...t},e);T.voice=i,await k(i.len+e),T.voice=null}var Li=async(n,e=.35)=>{let t=await Nn(n,"You",{via:"head",g:1},e);await k(t.len+e)},z0=(n,e=!0)=>{_e.flash.value=n,k(.1).then(()=>{_e.flash.value=n*.75}),k(.22).then(()=>{_e.flash.value=oh(_e.flash.value,n*.9)}),e&&X("thunder"+(xd()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},Hy=n=>{Object.assign(M.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},k0=()=>vo(-.068+.03*He.k,-.132+.007*He.k,-.43);function _A(){let n=()=>(He.lit?ne(-.42,.9,-.05):ne(-.92,.34,-.12)).normalize().transformDirection(ae.matrixWorld);T.stick=1,mn(()=>{let e=T.at.clone().addScaledVector(n(),-.046);return T.base=e,{at:e,up:He.lit?ne(.75,.55,.35).transformDirection(ae.matrixWorld):ne(-.3,1,.2),sx:He.lit?.44:.3,sy:He.lit?-.56:-.46,sz:He.lit?-.12:-.02}},"pinch","i")}var bA=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!He.strike||(i=oh(i,Math.hypot(s-n.x0,a-n.y0)/e),He.k=.8-1.65*Et(i),!r&&i>.18&&(r=!0,X("strike",{at:[.95,.95,.45],g:1,rate:.95+xd()*.1}),Ve(10)),i>=1&&(t=!0,He.struck=!0))},up(s){t||!He.strike||(He.k=.8,!(s?.cancelled||!r)&&(He.tries++,T.flame=.95,Ve(12),Wt("Swipe farther across the box",1/0)))}}};ha([{id:"strike",when:()=>T.on&&He.strike,hit:()=>.001,grab:bA},{id:"draw",when:()=>T.on&&He.draw,hit:()=>.001,grab:n=>{let e=s=>{let a=pl(s),o=Za(a);return Math.hypot(o.x-n.x0,o.y-n.y0)},t=[e(0),e(1)],i=t[0]<t[1]?0:1;if(He.pick>=0||t[i]>86)return He.pick<0&&Wt("Touch either red match head",1/0),{move(){},up(){}};He.pick=i,wA(i),Ve(8),Yt();let r=s=>{He.pulled=oh(He.pulled,s),be.pull[i]=He.pulled};return He.pulled=0,be.pull[1-i]=0,{move(s,a){He.draw&&r(Et(xA(s-n.x0,a-n.y0)/F0(96,innerHeight*.13),0,.98))},async up(s){if(He.draw){if(s.cancelled){be.pull[i]=He.pulled=0,He.pick=-1,zn(),Wt("Touch either red match head",1/0);return}for(;He.draw&&He.pulled<1;)r(F0(1,He.pulled+.08)),await k(.03)}}}}}]);async function yd(){for(let o in He)delete He[o];Object.assign(He,{k:.8,tries:0}),b.phase="hut";let n=Tl(),e=!1;if(await yi("2145","Pulau Tekong, 1996. A night march. Ten minutes\u2019 rest.",3.6),n.then(o=>{e=o?"yes":"no"}),await tt(()=>e,14),e!=="yes")return;ih(),fa(!0),Object.assign(T,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),Pi("lean"),Hy({moon:.3,spill:.22}),Object.assign(M.L,M.T),pn("hut"),et("fan",0,.1),et("zinc",1,1.2),et("rain",.7,1),et("rainOut",0,.1),et("night",.8,1),S.onStep=()=>T.on&&X("mud"+(He.step=((He.step||0)+1)%3),{at:[S.p.x,.05,S.p.z],g:.9}),await Ft(0,1.8),await Re("My buddy Ravi and I told Sergeant we had to pee.",3.2),await Re("Goh watched our rifles. We took the short cut to the hut, to smoke.",4),await Bn("h_light",.3),T.box=!0;for(let o=0;o<=12;o++)T.boxK=o/12,await k(.03);T.at.copy(k0()),He.lit=!1,_A(),He.strike=!0;let t=me.now,i=!1;for(;!He.struck;)T.at.copy(k0()),!i&&me.now-t>1.6&&!He.tries&&(i=!0,Wt("Swipe across the box",1/0)),await tt(()=>He.struck,.001);He.strike=!1,Yt(),X("flare",{at:[.9,1,.45],g:1.1}),Ve([10,20,30]),T.flame=1.6,T.flameTo=1,He.lit=!0,T.expo=2;let r=k0(),s=ne(.375,.925,.285);await k(.45);for(let o=1;o<=40;o++)T.at.lerpVectors(r,s,mt(o/40)).y+=.05*O0(o/40*yA),o===8&&(T.box=!1),await k(.028);await k(.35),T.emberTo=1,X("puff",{at:ma,g:.5,rate:1.5}),await k(1.1),T.emberTo=.5;let a=ne(.6,1,.33);for(let o=1;o<=24;o++)T.at.lerpVectors(s,a,mt(o/24)),await k(.03);X("puff",{at:ma,g:.8}),await Re("One match, two cigarettes. Two matches left in the box.",3.2),T.flameTo=.55,await k(.5),T.flame=0,T.flameTo=0,X("fizz",{at:[.6,1,.3],g:.8}),T.stick=0,zn(),await k(.35),Pi(""),await k(.6),Pi("sit"),T.expo=2.5,X("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])M.tubeF=o,M.L.tube=M.T.tube=1,await k(.07);X("tap",{at:[-.3,.6,.5],g:.9}),await k(.4),M.tubeF=1,await k(.7),Xy(),T.smile=.35,T.tilt=.035,T.arm=-.22,T.brow=.3,T.glance=.38,S.grab||Tt(...j.hutphone.position.toArray(),1.3),$t("(An old telephone on the wall. BUNK 44.)","",3,2),await k(1.4),await Li("y_phone",.25),T.smile=.7,T.arm=-.5,await Bn("h_phone",.5),T.glance=0,MA(),T.smile=0,T.brow=.5,T.tilt=-.07,T.rub=1,await Re("Ravi was rubbing his right shoulder again.",2.8),await Re("It was his turn to carry the machine gun. But if the medic saw that shoulder, he couldn\u2019t go home for the weekend.",5.6),T.rub=0,await Re("So I carried it the whole day.",2.6),await Li("y_gun",.25),T.smile=.8,T.brow=-.2,T.tilt=.05,await Bn("h_stupid",.7),T.smile=.35,T.brow=.5,T.nod=.1,await Bn("h_thanks",.8),T.nod=0,T.emberTo=1,X("puff",{at:ma,g:.5}),await k(1),T.emberTo=.45,T.smile=.85,T.arm=-.5,await Bn("h_sunday",.8),T.smile=.3,T.brow=.4,T.arm=-.3,await Bn("h_door",.3),await Li("y_dont",.3),T.tilt=.05,await Bn("h_last",.4),await Li("y_then",.3),T.smile=0,T.brow=.2,T.glance=.3,await Bn("h_found",.6),T.glance=0,await Li("y_look",.3),T.brow=.6,await Bn("h_look",.5),await Li("y_then",.3),T.arm=-.6,T.tilt=-.06,et("zinc",.55,1),et("night",.3,1),await Bn("h_face",.8),await Li("y_who",.3),T.smile=1,T.brow=.8,await Bn("h_batch",.5),await Li("y_third",.4),T.smile=.1,T.brow=.1,T.glance=-.42,await Bn("h_third",.7),T.glance=0,await Li("y_shut",.5),await Gy(),await Wy(),await qy(),await Yy()}async function Gy(){He.listening=!0,T.smile=.2,T.glance=-.42,et("zinc",.3,.5),et("rain",.25,.5),await yt("field",1),await k(.6),T.near=T.extra=!0,z0(1),Ve(22),await k(.95),T.extra=!1,await k(.5),await Li("y_people",.2),T.glance=-.3,await Bn("h_where",.5),z0(.8),await k(1.3),T.near=!1,yt("talk",.9),T.glance=0,et("zinc",1,.8),et("rain",.7,.8),He.listening=!1,await k(.8)}async function Wy(){T.smile=0,T.brow=.4,await Li("y_plank",.3),T.glance=.6,await Bn("h_twenty",.4),T.glance=0,await Re("The short cut was one plank over a deep drain. The rain was filling it up.",4),await Li("y_first",.2),T.brow=-.3,await Bn("h_first",.15),await Li("y_you",.15),T.brow=.6,T.smile=.4,await Bn("h_draw",.4),T.glance=-.8,T.arm=-.7,M.tubeF=.25,X("cloth",{at:ma,g:.6}),X("tap",{at:ma,g:.6,rate:1.9,delay:.7}),await Re("He turned away to break it.",2.4),M.tubeF=.7,T.glance=0}async function qy(){let n=ne(.62,.84,.16),e=0;T.glance=0,T.brow=.2,M.tubeF=.42,S.drawn=!1,yt("draw",1.5),Object.assign(be,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),be.hold=()=>{let s=go(e,!0);be.at.copy(s.at).addScaledVector(s.arm,-.018),be.arm.copy(s.arm),be.up.copy(s.arm).cross(Vy).normalize().lerp(Vy,1-e)},X("cloth",{at:ma,g:.5});for(let s=1;s<=24;s++)e=mt(s/24),await k(.03);await Re("He held out his fist. Two match heads.",2.4),He.draw=!0,He.pick=-1,He.pulled=0,k(.6).then(()=>{He.draw&&He.pick<0&&Wt("Pull out one match",1/0)}),await tt(()=>He.pulled>=1),He.draw=!1,Yt(),S.drawn=!0;let t=He.pick,i=pl(t);be.show[t]=!1,Ve(16),X("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=vo(.015,-.024,-.38);T.at.copy(i),T.base=null,SA();for(let s=1;s<=20;s++)T.at.lerpVectors(i,r,mt(s/20)),await k(.03);be.pull[1-t]=-.9,await k(.5),X("cloth",{at:ma,g:.4});for(let s=23;s>=0;s--)e=mt(s/24),await k(.03);await Re("Long. So I went first.",2.2),await Bn("h_lucky",.3),await Re("He put the other one in his pocket, quickly. He didn\u2019t show me.",3.4);for(let s=1;s<=14;s++)T.at.lerpVectors(r,vo(.12,-.42,-.3),mt(s/14)),await k(.03);T.stick=0,zn(),X("cloth",{via:"head",g:.3}),be.show=[!1,!1],be.on=!1,be.k=0,be.hold=null,go(0),await yt("hut",1.2)}var wA=n=>mn(()=>({at:pl(n).add(ne(0,.001,0)),up:ne(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),SA=()=>{T.stick=1,mn(()=>{let n=ne(-.3,.95,.05).normalize().transformDirection(ae.matrixWorld);return T.base=T.at.clone().addScaledVector(n,-.046),{at:T.base,up:ne(1,.25,.35).transformDirection(ae.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},MA=()=>{S.grab||Tt(.19,.99,.2,1.25)};async function Xy(){for(;T.on&&T.pose==="sit"&&M.T.tube&&(await k(5+xd()*6),!!M.T.tube);)He.listening||(M.tubeF=.25,await k(.07),M.tubeF=1,await k(.09),M.tubeF=.5,await k(.05),M.tubeF=1)}async function Yy(){X("whistle",{at:[11,1.5,-6],g:1.3,ref:4}),$t("(A whistle, from the track.)","",2,2),T.smile=0,T.brow=-.6,T.glance=.65,await k(1.1),S.grab||Tt(4,1.1,-5,1.6),await ft("s_run",[11,1.5,-6],.2,{g:3,ref:4,wet:.5}),M.T.tube=0,M.tubeF=0,X("torch",{at:[-.3,.6,.5],g:.9}),T.emberTo=T.ember=0,T.torch=!1,Pi(""),He.phase="cross",S.breath=2.4,T.expo=3,await yt("hutout",1.1),et("zinc",.35,.6),et("rain",1.6,.4),T.beamAt.set(3.6,1.35,-2.1),T.beamAim.set(4.3,.05,-2.3),T.beamTo=1.4,await Re("Ravi was right behind me.",2),await yt("plank",1.4),X("drag",{at:[4.2,0,-2.3],g:.6,rate:1.5}),await yt("across",1.5),z0(1.2,!1),X("thunder0",{at:[9,5,-9],g:1.3,ref:5});for(let e of[3.2,2.4,2.9,1.7])_e.flash.value=e,await k(.09);X("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),$t("(Behind you, wood snaps.)","",2.4,2),S.shake=.5,Ve([30,40,60]),T.beamTo=0,await k(1.1),He.voice=[4.1,-.7,-1.9],await Bn("h_lee1",.6,{g:2.4,ref:1.8}),Wt("Drag to look back",3);let n=me.now;await tt(()=>Math.abs(S.ox)>1.2,2.6),Math.abs(S.ox)>1.2&&await Re("I couldn\u2019t see anything. Only white.",1.9),await Bn("h_lee2",.7,{g:2.7,ref:1.8,wet:.5}),Yt(),yt("flee",9),await Re("I heard him. Both times.",2.6),await Re("I told myself it was only thunder. I told myself he was shouting at me to run.",4.4),await Re("I was scared. So I ran.",2.4),Gi(.2,.6),await TA()}var El;function B0(n){if(!n){El?.forEach(r=>{r.visible=!1});return}if(!El){let r=Rn("void main(){vec3 n=normalize(N),v=normalize(eye-P);float r=pow(1.-abs(dot(n,v)),2.5);o=vec4(vec3(.010,.013,.017)+vec3(1.,.93,.78)*r*.05,1.);}");El=[0,1,2,3].map(s=>{let a=new Fe(j.fig_ravi.geometry,r),o=new Fe(new Xs(.035,.98,.07),r);return o.position.set(s%2?.24:-.24,1.05,.16),o.rotation.set(.25,0,s%2?.5:-.5),a.add(o),a.traverse(l=>{l.layers.set(1),l.frustumCulled=!1}),Ze.add(a),a})}let e=ne(Qe.x-S.p.x,0,Qe.z-S.p.z).normalize(),t=ne(-e.z,0,e.x);El.forEach((r,s)=>{let a=[[2,-.42],[2.5,.4],[2.9,-.1],[3.2,.72]][s];r.visible=!0,r.userData={d:a[0],s:a[1],off:[2.1,3,3.8,5.2][s],f:e,sd:t,base:S.p.clone()},r.rotation.y=xd()*6});let i=me.now;(async()=>{for(;El[0].visible;){let r=me.now-i;El.forEach((s,a)=>{let o=s.userData,l=oh(0,r-o.off),c=o.base.clone().addScaledVector(o.f,o.d+l*1.6).addScaledVector(o.sd,o.s+l*(o.s<0?-.5:.5));s.position.set(c.x,-oh(0,.1-By(O0(r*1.3+a))*.1)+(l?By(O0(l*8))*.03-.34*F0(1,l*1.2):0),c.z),s.visible=a===0||l<2.2,a===0&&l>2.2&&(s.position.y=-9),s.rotation.y+=((l?Math.atan2(o.f.x,o.f.z):Math.atan2(o.f.x,o.f.z)+(a%2?1.4:-1.4))-s.rotation.y)*.08,s.rotation.x=l?.16:.08}),await k(.03)}})()}async function TA(){for(let r=0;r<7;r++)X("mud"+r%3,{via:"head",g:.7,delay:r*.27});await Ft(1,.5),await k(1.5),He.voice=null,pn("track"),Qe.on=!0,Object.assign(Qe,{x:S.p.x+4.4,y:1.62,z:S.p.z-.9}),Qe.k=1,B0(!0);for(let r=0;r<4;r++)X("clack",{at:[S.p.x+1.4,.4,S.p.z+.5-r*.4],g:.5,delay:.3+r*.5,rate:.8});await Ft(0,.6),$t("(The track. Everybody is grabbing his rifle.)","",2.4,2),await k(1.2);let n=[S.p.x+2.2,1.6,S.p.z-.5];await ft("s_count",n,.15,{ref:3}),Ve(12),await ft("s_here",n,.1,{ref:3}),Gi(0,1),await Re("He was right behind me. He had to be.",2.2);let e=!1;(async()=>{for(;!e;)await tt(()=>e,6),e||await ft("s_here",n,.1,{ref:3})})(),await Wn([{t:"\u201CHe\u2019s here, Sergeant!\u201D",id:"here"}]),e=!0,b.lied=!0,Ve(20),await Li("y_here",.25),Pt(.35,.3),Object.assign(Oe.ravi,{on:!0,x:S.p.x-.98,z:S.p.z-.16,yaw:1.4,y:0,lit:1.4,warm:0,gain:.62,rx:0,rz:0}),j.fig_ravi.layers.enable(1),M.stay=!0,M.beam=null,X("mud1",{at:[S.p.x-.9,.1,S.p.z-.1],g:1}),Wt("Turn around",1/0);let i=()=>{let r=S.yaw+S.ox,s=Math.atan2(-(Oe.ravi.x-S.p.x),-(Oe.ravi.z-S.p.z));return Math.cos(r-s)>.86};await tt(i,5)||Tt(Oe.ravi.x,1.45,Oe.ravi.z,1.5),await tt(i,4),Yt(),Ve([14,60,14]),Oe.ravi.yaw=Math.atan2(S.p.x-Oe.ravi.x,S.p.z-Oe.ravi.z),T.beamAt.set(S.p.x+.9,1.75,S.p.z-.5),T.beamAim.set(Oe.ravi.x,1.42,Oe.ravi.z),T.beamTo=1.1,await k(.9),$t("(Ravi. Soaking wet. He reaches past you and takes the last rifle.)","",3.2,0),X("cloth",{at:[Oe.ravi.x,1,Oe.ravi.z],g:.8}),X("clack",{at:[S.p.x+.3,.6,S.p.z],g:.8,rate:.8,delay:1}),await k(2.9),await ft("s_eight",n,.2,{ref:3}),Pt(1,1),await Ft(1,.8),B0(!1),j.fig_ravi.layers.disable(1),Oe.ravi.on=!1,M.stay=!1,Qe.on=!1,Qe.k=0;for(let r=0;r<8;r++)X("mud"+r%3,{via:"head",g:.6-r*.05,delay:r*.26});_d(),await k(1.4)}var Zy=()=>{B0(!1),T.on&&_d()};function _d(){be.hold=null,be.on=!1,be.k=0,fa(!1),S.onStep=null,S.breath=1,or(null),zn(),T.stick=0,T.box=!1,T.near=T.extra=!1,T.beam=T.beamTo=0,M.tubeF=1,Pi(""),et("zinc",0,.4),et("rain",1,.6),et("rainOut",1,.4),et("night",1,.6),et("fan",1,.6),Object.assign(M.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(M.L,M.T)}async function Jy(n){for(let t in He)delete He[t];Object.assign(He,{k:.8,tries:0}),b.phase="hut",await Tl(),ih(),fa(!0),Object.assign(T,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:.4,emberTo:.4,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.5}),Pi("sit"),Hy({tube:1}),Object.assign(M.L,M.T),pn("hut"),et("fan",0,.1),_e.shut.value=0,Xy();let e=[Gy,Wy,qy,Yy];for(let t of e.slice(n))await t()}var Rl=n=>document.querySelector(n),bd=()=>{},$y=n=>{bd=n},AA={wrong:["The wrong Ravi","On Monday they opened the range and found Ravi. His mum said cannot be, he was just here for dinner.","You believed the one beside you, and pulled the wire out."],nobody:["Nobody went looking","He shouted for me two times at the drain. He called me two times on the phone. I heard him every time.","You put the phone down both times."],present:["All present","On Monday they opened the range and found him. That phone has only one wire. It can\u2019t get a wrong number.","You let him answer the phone, both times."],both:["Both of us","He went back for his buddy after nine years. I went back for mine after nearly three hours. Both of us were late.","You only got Sergeant the second time Ravi called."],seven:["Seven at roll call","Ravi was in hospital for a month. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.","You got Sergeant the first time Ravi called."]};function Cl(n){if(b.ended)return;b.ended=!0;let[e,t,i]=AA[n];qe.nights++,ll.includes(n)&&!qe.found.includes(n)&&qe.found.push(n),qe.resume={at:"phone",tin:!!b.tin},Ei(),so(!1);let r=Rl("#outcome");r.querySelector("h1").textContent=e,r.querySelector("p").textContent=t,r.querySelector("aside").textContent=i,Rl("#archive").textContent=ll.includes(n)?"ENDING "+qe.found.length+" OF "+ll.length+" FOUND":"BUNK 44",r.hidden=!1,r.scrollTop=0,r.querySelector("#retry").focus({preventScroll:!0})}var V0=n=>()=>{Rl("#outcome").hidden=!0,n()};Rl("#retry").onclick=V0(()=>{qe.resume={at:"phone",tin:!0},Ei(),bd(),H0()});Rl("#bunkAgain").onclick=V0(()=>{qe.resume={at:"bunk"},Ei(),bd(),H0()});Rl("#full").onclick=V0(()=>{qe.resume=null,Ei(),bd(),H0()});var H0=()=>Ci.begin?.();var ur=(n,e,t)=>new H(n,e,t),EA=n=>Math.max(0,Math.min(1,n)),Ll=n=>(n=EA(n),n*n*(3-2*n)),{hypot:FP}=Math,ut={bow:0,arm:0,aim:ur(1,0,0),bowTo:0,armTo:0},xa=ur(.178,1.325,.005),Mo=ur(.205,1.03,.015),Sd=ur(.185,.84,.235),Ky=ur(0,1.425,.025),hr=null,wd=[-1,-1,9];function e_(){let n=j.fig_it.geometry,e=n.attributes.position.array,t=n.attributes.normal.array,i=n.index.array,r=e.length/3,s=new Int32Array(r),a=new Map,o=[],l=x=>{for(;o[x]!==x;)x=o[x]=o[o[x]];return x};for(let x=0;x<r;x++){let m=[0,1,2].map(g=>Math.round(e[x*3+g]*1e4)).join();a.has(m)||(a.set(m,o.length),o.push(o.length)),s[x]=a.get(m)}let c=1.195;for(let x=0;x<i.length;x+=3){let m=[i[x],i[x+1],i[x+2]];m.some(g=>e[g*3+1]>c)||(o[l(s[m[0]])]=l(s[m[1]]),o[l(s[m[1]])]=l(s[m[2]]))}let u=new Set;for(let x=0;x<r;x++)(e[x*3]>.1&&e[x*3+2]>.24&&e[x*3+1]>.7&&e[x*3+1]<.95||e[x*3]>.206&&e[x*3+1]<1.1)&&u.add(l(s[x]));for(let x of[...u])for(let m=0;m<r;m++)if(l(s[m])===x&&e[m*3]<0){u.delete(x);break}let f=new Float32Array(r),h=new Float32Array(r),d=new Float32Array(r),p=0;for(let x=0;x<r;x++){let m=e[x*3],g=e[x*3+1],_=e[x*3+2];if(g<=c+.001){if(u.has(l(s[x]))){f[x]=1,p++;let A=(m-Mo.x)*(Sd.x-xa.x)+(g-Mo.y)*(Sd.y-xa.y)+(_-Mo.z)*(Sd.z-xa.z);h[x]=Ll(A/.33/.16+.5)}}else g<1.42&&m>.08&&(f[x]=Ll((m-.112)/.055)*Ll((1.415-g)/.11));d[x]=Ll((g-1.395)/.075)*Ll((.135-Math.abs(m))/.03)}hr={p:e.slice(),n:t.slice(),a:f,f:h,b:d,c:r,count:p,stride:n.attributes.normal.itemSize}}var Il=new Bt,lh=new Bt,RA=new Bt,Qy=new Bt,ga=ur(),va=ur(),Pl=ur(),jy=ur();function Md(n){hr||e_();let e=ut.aim.x+ut.aim.y*3+ut.aim.z*7;if(!n&&Math.abs(ut.bow-wd[0])<.001&&Math.abs(ut.arm-wd[1])<.001&&(Math.abs(e-wd[2])<.001||ut.arm<.001))return;wd=[ut.bow,ut.arm,e];let t=j.fig_it.geometry,i=t.attributes.position,r=t.attributes.normal,s=i.array,a=r.array,{a:o,f:l,b:c,c:u,stride:f}=hr,h=ut.aim.clone().normalize(),d=Ll(ut.arm);Il.setFromUnitVectors(Mo.clone().sub(xa).normalize(),h),Il.slerpQuaternions(Qy,Il.clone(),d),lh.setFromUnitVectors(Sd.clone().sub(Mo).normalize(),h),lh.slerpQuaternions(Qy,lh.clone(),d),jy.copy(Mo).sub(xa).applyQuaternion(Il).add(xa),RA.setFromAxisAngle(ur(1,0,0),.78*ut.bow);for(let p=0;p<u;p++){let x=p*3,m=p*f;if(!o[p]&&!c[p])continue;if(ga.set(hr.p[x],hr.p[x+1],hr.p[x+2]),va.set(hr.n[m],hr.n[m+1],hr.n[m+2]),o[p]){let _=ga.clone(),A=va.clone();Pl.copy(_).sub(xa).applyQuaternion(Il).add(xa);let R=A.clone().applyQuaternion(Il);l[p]&&(Pl.lerp(_.clone().sub(Mo).applyQuaternion(lh).add(jy),l[p]),R.lerp(A.clone().applyQuaternion(lh),l[p])),ga.lerp(Pl,o[p]),va.lerp(R,o[p])}c[p]&&(Pl.copy(ga).sub(Ky).applyAxisAngle(ur(1,0,0),.78*ut.bow*c[p]).add(Ky),Pl.z+=.012*ut.bow*c[p],ga.copy(Pl),va.applyAxisAngle(ur(1,0,0),.78*ut.bow*c[p])),s[x]=ga.x,s[x+1]=ga.y,s[x+2]=ga.z;let g=127/(va.length()||1);a[m]=va.x*g,a[m+1]=va.y*g,a[m+2]=va.z*g}i.needsUpdate=r.needsUpdate=!0}function t_(n){ut.bow+=(ut.bowTo-ut.bow)*(1-Math.exp(-n*1.6)),ut.arm+=Math.max(-n*.6,Math.min(n*.34,ut.armTo-ut.arm)),j.fig_it.visible&&Md()}function To(){ut.bow=ut.bowTo=ut.arm=ut.armTo=0,hr&&Md(!0)}var n_=()=>(hr||e_(),hr.count);var{random:Ed,hypot:W0,atan2:Dl,sin:_a,cos:ch,max:a_,min:o_,abs:CA,PI:X0}=Math,pe={walk:!1,hold:!1,held:!1,step:0,on:!1},Or=[-.35,-3.3],ks=ne(.43,.4,.97),q0=["road0","road1","road2","road3","road4","road5"];Object.assign(xt,{road0:{p:[-9.6,1.55,-5.3],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road1:{p:[-7.5,1.55,-5],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road2:{p:[-5.5,1.55,-4.75],at:[-.5,1.12,-3],look:[9,.9,1],hut:1},road3:{p:[-3.8,1.55,-4.5],at:[-.4,1.12,-3.2],look:[9,.9,1],hut:1},road4:{p:[-2.35,1.55,-4.2],at:[-.35,1.18,-3.28],look:[9,.9,1],hut:1},road5:{p:[-1.32,1.55,-3.92],at:[-.35,1.3,-3.3],look:[9,.9,1],hut:1},within:{p:[.55,1.42,-2.05],at:[.42,.62,1],look:[.9,.6,.6],hut:1},kneel:{p:[.66,.8,.1],at:[.42,.4,.98],look:[.7,.6,.6],hut:1,mid:[.95,1.2,-.9]},face:{p:[.52,.8,.27],at:[.42,.6,1],look:[.5,.4,.4],hut:1},other:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},outside:{p:[.62,1.45,-1.15],at:[-1.6,1.12,-3.9],look:[.7,.4,.4],hut:1},jeep:{p:[60,1.18,0],at:[60.05,1.1,-1.2],look:[.75,.3,.35],hut:1}});var IA=()=>T.on&&X("mud"+(pe.foot=((pe.foot||0)+1)%3),{at:[S.p.x,.05,S.p.z],g:.9}),hh=async(n,e=.35)=>{let t=await Nn(n,"You",{via:"head",g:1},e);await k(t.len+e)},l_=(n,e=!0)=>{_e.flash.value=n,k(.1).then(()=>{_e.flash.value=n*.7}),k(.22).then(()=>{_e.flash.value=a_(_e.flash.value,n*.9)}),e&&X("thunder"+(Ed()<.5?0:1),{at:[4,6,-14],g:.35+n*.3,delay:1.2-o_(1,n)*.5,ref:6})},Rd=(n,e,t=.9)=>{let i=S.yaw+S.ox;return ch(i-Dl(-(n-S.p.x),-(e-S.p.z)))>t},ya=null;function Y0(n){let e=j.staticD.geometry,t=e.attributes.position;if(!ya){ya={p:t.array.slice(),i:[]};for(let i=0;i<t.count;i++){let r=t.getX(i),s=t.getY(i),a=t.getZ(i);r>3.2&&r<5.1&&s>.012&&s<.085&&a>-2.56&&a<-1.94&&ya.i.push(i)}}for(let i of ya.i){let r=ya.p[i*3],s=ya.p[i*3+1],a=ya.p[i*3+2];if(!n)t.setXYZ(i,r,s,a);else if(a>-2.255)t.setXYZ(i,4.9,-.6,-2.2);else{let l=r-4.98,c=s-.05;t.setXYZ(i,4.98+l*ch(.62)-c*_a(.62),.05+l*_a(.62)+c*ch(.62),a+.1*l)}}t.needsUpdate=!0}var Z0=n=>{M.torch=M.torchOn=n,T.own=n,T.beamTo=n?1.75:0;for(let e of[j.torch,...j.torch.children])n?e.layers.enable(1):e.layers.disable(1);M.leftHand?.layers[n?"enable":"disable"](1)},J0=n=>{Object.assign(M.T,{lamp:0,corr:0,moon:.34,tube:0,spill:.16,amb:.85,...n}),Object.assign(M.L,M.T)};function $0(n,e,t,i={}){Object.assign(Oe.it,{on:!0,x:n,z:e,yaw:t,y:0,lit:1.3,warm:0,gain:.34,rx:0,rz:0,...i}),j.fig_it.layers.enable(1)}var i_=()=>Dl(S.p.x-Oe.it.x,S.p.z-Oe.it.z);async function Nl(n,e){let t=Oe.it.yaw,i=Math.atan2(_a(n-t),ch(n-t));for(let r=0;r<e;r+=.03)Oe.it.yaw=t+i*mt(r/e),await k(.03);Oe.it.yaw=t+i}function PA(n){let e=n.clone().sub(ne(Oe.it.x,1.3,Oe.it.z)).normalize(),t=ch(Oe.it.yaw),i=_a(Oe.it.yaw);ut.aim.set(e.x*t-e.z*i,e.y,e.x*i+e.z*t)}ha([{id:"onward",when:()=>T.on&&pe.walk,hit:n=>{let e=n.direction,t=Oe.it.x-S.p.x,i=Oe.it.z-S.p.z;return(e.x*t+e.z*i)/(W0(e.x,e.z)*W0(t,i)||1)>.72?.5:null},tap:()=>{pe.tapped=!0}},{id:"toRavi",when:()=>T.on&&pe.see,hit:n=>Ln(n,[.42,.35,.95,1.3,1.2,1.2]),tap:()=>{pe.tapped=!0}},{id:"takeHand",when:()=>T.on&&pe.take,hit:()=>.001,tap:()=>{pe.tapped=!0}},{id:"holdHand",when:()=>T.on&&pe.hold,hit:()=>.001,grab:()=>(pe.held=qe.assist?!pe.held:!0,{move(){},up(){qe.assist||(pe.held=!1)}})},{id:"openHand",when:()=>T.on&&pe.open,hit:()=>.001,tap:()=>{pe.tapped=!0}}]);async function LA(){let n=0;for(;pe.on&&!pe.found;){let e=b.late?"z_late":n++%3===2?"z_stay":"z_talk";if(!pe.quiet){let t=W0(S.p.x-.45,S.p.z-1);X(e,{at:[.45,.3,.95],g:2.2,ref:1.1,roll:.75,lp:2600,wet:.2}),t<7.5&&$t(b.late?"Ravi? Ravi, can you hear me?":e==="z_stay"?"Ravi. Don\u2019t sleep. They\u2019re coming.":"Ravi. Ravi, talk to me.","Hafiz, from a telephone somewhere ahead",2.6,1)}await k(6.5+Ed()*3)}}async function DA(){for(;pe.on&&!pe.beside;){let n=ne(S.p.x+1,0,S.p.z-.3).sub(ne(-.5,0,-3)).normalize(),e=S.p.clone().add(ne(-3.1,0,-.55));Qe.x+=(e.x-Qe.x)*.03,Qe.z+=(e.z-Qe.z)*.03,Qe.y=1.42+.05*_a(me.now*5),!pe.looked&&pe.step>0&&Rd(Qe.x,Qe.z,.82)&&(pe.looked=!0,Re("I looked behind me. This time, somebody really was there.",3)),await k(.03)}}async function c_(n=0){for(let t in pe)delete pe[t];Object.assign(pe,{step:0,on:!0}),b.phase="rescue",b.busy=!0,_e.shut.value<.9&&await Ft(1,.6),Pt(.35,.4),et("fan",0,.2);let e=null;if(Tl().then(t=>{e=t?"yes":"no"}),HA(2),await yi(b.late?"0035":"0005",b.late?"The range road. Nobody was answering the phone.":"The range road. Hafiz was still on the phone with Ravi.",4),await tt(()=>e,14),e!=="yes"){await Re("Sergeant found Ravi under the telephone.",3);return}ih(),fa(!0),Object.assign(T,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!1,torch:!1,morning:!1,stick:0,expo:2.7,medicOn:0}),Pi("slump"),J0(),Y0(!0),To(),M.stay=!0,pn(q0[n]||q0[0]),pe.step=n,$0(...Or,.25),ut.bow=ut.bowTo=1,Z0(!0),S.onStep=IA,et("zinc",.12,.6),et("rain",1.7,.8),et("rainOut",1.2,.8),et("night",.7,1),Object.assign(Qe,{on:!0,x:S.p.x-3,y:1.45,z:S.p.z-.6}),X("clack",{at:[-11.5,.8,-5.6],g:.9,rate:.7}),await Ft(0,1.4),n||await ft("s_go",[Qe.x,1.55,Qe.z],.2,{g:2.4,ref:2.4}),LA(),DA(),n==="face"?(pn("kneel"),pe.beside=pe.found=!0,Qe.on=!1,T.beamTo=.6):n==="outside"||n==="jeep"?(pe.beside=pe.found=!0,Pi("")):(await NA(),await UA(),await kA()),n==="outside"&&await d_(),n==="outside"||n==="jeep"?await p_():b.late?await GA():await OA(),pe.on&&(pe.on=!1,h_())}var h_=()=>{be.hold=null,be.on=!1,be.k=0,Z0(!1),Y0(!1),To(),j.fig_it.layers.disable(1),Oe.it.on=!1,M.stay=!1,Qe.on=!1,Qe.k=0,T.medicOn=T.medic=0,T.own=!1,zn(),_d()},u_=()=>{pe.on&&(pe.on=!1,h_()),ya&&Y0(!1)};async function NA(){let n=0;for(;;){pe.walk=!0,pe.tapped=!1;let e=me.now;if(n||(n=1,k(1.6).then(()=>{pe.walk&&!pe.tapped&&Wt("Tap ahead to walk to the hut",1/0)})),tt(()=>pe.tapped||!pe.on,11).then(i=>{!i&&pe.walk&&me.now-e>10.5&&(Wt(pe.step>2?"Tap him to go closer":"Tap ahead to walk to the hut",1/0),Rd(...Or,.6)||Tt(Or[0],1.15,Or[1],.7))}),await tt(()=>pe.tapped||!pe.on,24),!pe.on)return;pe.walk=!1,Yt(),pe.step++;let t=q0[pe.step];if(pe.step===5&&(S.breath=2.2,Gi(.22,1.5)),await yt(t,pe.step===5?2.2:1.9),pe.step===1&&(await k(.4),l_(1.1),Ve(18),await k(.7),await Re("Somebody was standing beside the hut.",2.4)),pe.step===2&&(X("tap",{at:[4.4,-.2,-2.2],g:.8,rate:.6}),$t("(Wood, knocking against the side of the drain.)","",2.6,2)),pe.step===3&&(Pt(.75,1),await Re("He was standing where we\u2019d seen him the first time. I had to go past him.",3.6)),pe.step===4&&(Nl(i_(),3.6),et("night",.1,1),await k(1.2),await Re("He didn\u2019t move.",1.8)),pe.step===5)break}pe.quiet=!0,Pt(.35,.8),Nl(i_(),1.6),Tt(Or[0],1.42,Or[1],1),X("drip",{at:[Or[0],1.4,Or[1]],g:1}),await k(1.4),X("drip",{at:[Or[0],1.4,Or[1]],g:1}),X("heart",{via:"head",g:.7}),await k(2.2)}async function UA(){pe.beside=!0;let n=[S.p.x-.55,1.52,S.p.z-.62];for(let e=1;e<=20;e++)Qe.x+=(n[0]-Qe.x)*.16,Qe.z+=(n[2]-Qe.z)*.16,Qe.y=1.42,await k(.03);X("mud1",{at:[n[0],.1,n[2]],g:1}),await ft("s_back",n,1,{g:1.9}),Gi(0,2),ut.bowTo=.12,await Nl(Dl(n[0]-Oe.it.x,n[2]-Oe.it.z),2.2),await k(.8),await ft("s_where",n,.5,{g:1.9}),await k(1.6),await Nl(Dl(ks.x-Oe.it.x,ks.z-Oe.it.z)-1.35,1.5),PA(ks),ut.armTo=1,X("cloth",{at:[Oe.it.x,1.2,Oe.it.z],g:.9}),Ve([12,60,24]),S.grab||Tt(.1,1.05,-2.6,.8),await k(3.4),pe.quiet=!1,Wt("Shine the torch where he\u2019s pointing",7),await tt(()=>Rd(ks.x,ks.z,.96),6),Rd(ks.x,ks.z,.96)||Tt(ks.x,.75,ks.z,1),await k(.8),Yt()}async function kA(){pe.see=!0,pe.tapped=!1,S.breath=1.6,b.late||await hh("y_call",.1),Wt("Tap to go to him",1/0),await tt(()=>pe.tapped,9),pe.see=!1,Yt(),ut.armTo=0,await k(.9),await yt("within",1.5),Pt(.8,1),et("zinc",.9,1),pe.found=!0,Object.assign(Qe,{on:!1}),T.medicAt.set(1.6,1.7,-2.4),T.medicAim.set(.42,.3,1),T.medicOn=.35,T.beamTo=.62,await yt("kneel",1.7),await Re(b.late?"Ravi was under the telephone. He was still holding it.":"Ravi. His eyes were closed.",2.6),pe.take=!0,pe.tapped=!1,Wt("Tap to take his hand",1/0),await tt(()=>pe.tapped,14),pe.take=!1,Yt(),X("cloth",{via:"head",g:.5}),mn(()=>({at:ne(.47,.24,.98),up:ne(0,1,.3),sx:.2,sy:-.4,sz:-.1}),"grip","m"),Ve(16),await k(1)}var Cd=async(n,e=.5,t={})=>{let i=await Nn(n,"Ravi",{at:[.44,.62,1],g:2,wet:.2,ref:1.2,face:!0,...t},e);T.voice=i,await k(i.len+e),T.voice=null},G0=null;function FA(n){let e=j.ravi_sit.geometry.attributes.position;if(!Td.cig){Td.cig=[];for(let t=0;t<e.count;t++){let i=e.getX(t),r=e.getY(t),s=e.getZ(t);t>=r_[0]&&t<=r_[1]&&Td.cig.push([t,i,r,s])}}for(let[t,i,r,s]of Td.cig)n?e.setXYZ(t,.27,.56,.38):e.setXYZ(t,i,r,s);e.needsUpdate=!0}var Td={},r_=[7448,7475];function f_(n){FA(n);let e=j.ravi_sit;G0||={p:e.position.clone(),q:e.userData.q.clone(),y:e.userData.y},n?(e.position.set(.236,0,1.3),e.userData.y=-.04,e.userData.turn=1.8):(e.position.copy(G0.p),e.userData.y=G0.y,e.userData.turn=0)}async function OA(){l_(1.6),await k(.05),f_(!0),Pi("sit"),T.brow=-.4,T.tilt=-.1,T.arm=-.5,T.nod=.25,zn(),yt("face",.7),T.medicAt.set(1.7,1.5,-1.2),T.medicAim.set(.42,.55,1),T.medicOn=.32,T.beamTo=.55,await k(1.4),T.nod=0,T.smile=.35,await Cd("r_slow",.7),await hh("y_sorry",.6),T.smile=.5,await Cd("r_later",.8),T.smile=.1;let n=[.6,1.6,-1.6];await ft("s_there",n,.1,{ref:2}),T.glance=-.3;let e=!1;k(7).then(()=>{e||ft("s_there",n,.1,{ref:2})}),await Wn([{t:"\u201CHe\u2019s here, Sergeant.\u201D",id:"here"}]),e=!0,T.glance=0,await hh("y_sure",.5),await Re("This time I was sure.",2.4),await zA(),await BA(),await d_(),await p_()}async function zA(){let n=0;Object.assign(be,{on:!0,k:1,open:0,bare:!1,pull:[-.9,-.9],show:[!1,!1]}),be.hold=()=>{let e=go(n,!0),t=e.arm;be.at.copy(e.at).addScaledVector(t,-.018),be.arm.copy(t),be.up.copy(ne(0,1,0)).addScaledVector(t,-t.y).normalize().applyAxisAngle(t,X0*.94*pe.roll)},pe.roll=0,X("cloth",{at:[.44,.5,.9],g:.5});for(let e=1;e<=24;e++)n=mt(e/24),await k(.03);T.nod=.25,await Re("His other hand was shut.",2);for(let e=1;e<=22;e++)pe.roll=mt(e/22),await k(.03);pe.open=!0,pe.tapped=!1,Wt("Tap his hand to open it",1/0),await tt(()=>pe.tapped,14),pe.open=!1,Yt(),be.show=[!0,!1];for(let e=1;e<=26;e++)be.open=mt(e/26),await k(.03);Ve(14),X("tap",{g:.4,rate:1.8}),await Re("His match. The short one.",2.2),s_(!0),await k(1.2),await Re("It was as long as mine.",2.8),T.nod=0,b.knows||(await hh("y_broke",.5),T.smile=.3,await Cd("r_carry",1)),s_(!1);for(let e=25;e>=0;e--)be.open=mt(e/26),pe.roll=mt(e/26),await k(.02);be.show=[!1,!1]}var s_=n=>{if(!n){T.stick=0,zn();return}T.stick=1;let e=()=>be.at.clone().addScaledVector(be.arm,-.085).add(ne(.02,.055,-.02));mn(()=>{let t=ne(-.9,.25,0).transformDirection(ae.matrixWorld);return T.at.copy(e()),T.base=T.at.clone().addScaledVector(t,-.046),{at:T.base,up:ne(.6,1,.3).transformDirection(ae.matrixWorld),sx:.16,sy:-.42,sz:-.05}},"pinch","i")};async function BA(){X("mud0",{at:[1.2,.1,-1],g:1}),X("clack",{at:[1,.2,-.4],g:.8,rate:.7,delay:.5}),T.medicOn=.7;let n=[1.1,1,.1],e=async(f,h=.3)=>{let d=await Nn(f,"Medic",{at:n,g:1.9,wet:.4,ref:1.4},h);await k(d.len+h)};pe.hold=!0,pe.held=!1;let t=()=>qe.assist?"Tap to hold Ravi\u2019s hand":"Press and hold Ravi\u2019s hand";Wt(t(),1/0);let i=0,r=me.now,s=!1,a=0,o=0,l=0,c=me.now,u=()=>mn(()=>({at:be.at.clone().addScaledVector(be.arm,-.05).add(ne(0,.035,0)),up:ne(0,1,.2),sx:.26,sy:-.42,sz:-.12}),"grip","m");for(;i<8.5&&pe.on;){await k(.04);let f=me.now,h=f-r;r=f,pe.held?(s||(s=!0,u(),Yt(),T.nod=0,T.brow=.3,Ve(14),a=0),i+=h,i>1.2&&o<1&&(o=1,hh("q_sun",.2).then(async()=>{T.smile=.6,await Cd("r_plates",.3),T.smile=.2})),i>2.4&&o<2&&(o=2,X("drag",{at:[.6,.1,.5],g:1,rate:.9}),$t("(The stretcher slides under him.)","",2.4,2)),i>6.2&&o<3&&(o=3,X("drag",{at:[.6,.1,.5],g:1,rate:.8}))):(s&&(s=!1,zn(),Ve(10)),a+=h,T.nod=o_(.5,a*.22),T.brow=-.6,a>1.6&&f-l>6&&f-c>3&&(l=f,await e("d_hold",.1),r=me.now,Wt(t(),1/0)),f-c>26&&i<1&&(pe.held=!0))}Yt(),await e("d_lift",.1),S.jolt=.5,X("grip",{at:[.5,.4,.8],g:.8}),Ve([20,40,60]),pe.hold=!1,await Ft(1,.9),zn(),be.hold=null,be.on=!1,be.k=0,go(0),f_(!1),Pi("")}async function d_(){T.medicOn=0,T.medic=0,T.handset=!1,pn("outside"),Pt(1,.8),et("zinc",.7,.6),$0(...Or,-2.3),ut.bow=ut.bowTo=1,ut.arm=ut.armTo=0,Object.assign(Qe,{on:!0,x:-2.6,y:1.45,z:-4.3}),Qe.k=1,J0({moon:.5}),T.beamTo=.9,await Ft(0,1.2),await Re("They carried Ravi to the jeep. The boy was still standing in the rain.",3.4);let n=[-2.5,1.55,-4.2];await ft("s_rahim",n,1.1,{g:2,ref:2.2}),ut.bowTo=0,await k(1.8),await ft("s_together",n,1.2,{g:2,ref:2.2}),await Nl(Dl(-2.4-Oe.it.x,-4.2-Oe.it.z),1.6);let e=!1;(async()=>{for(let t=0;!e;t++)X("mud"+t%3,{at:[Oe.it.x,.1,Oe.it.z],g:.9}),await k(.62)})();for(let t=0;t<6.5;t+=.03)Oe.it.x-=.03*.52,Oe.it.z-=.03*.2,Oe.it.y=.012*CA(_a(t*5)),t>2&&(Qe.x-=.03*.56,Qe.z-=.03*.2,Qe.y=1.45+.04*_a(t*5)),t>4.6&&!pe.dark&&(pe.dark=!0,Ft(1,1.8)),await k(.03);e=!0,await k(.3)}var xn=null,Ad="float h(float p){return fract(sin(p*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}";function VA(){xn=new Jn;let n=(t,i,r,s,a=0,o=0)=>(t.position.set(i,r,s),t.rotation.set(o,a,0),t.layers.set(1),t.frustumCulled=!1,xn.add(t),t);n(new Fe(kt(7,2.2),Rn(Ad+"uniform float pass,lx;void main(){float x=T.x*7.+time*5.5,y=T.y*2.2;float t=.75+.55*n(x*.9)+.25*n(x*2.7)+.10*n(x*7.);vec3 c=mix(vec3(.0016,.0026,.0030),vec3(.0058,.0085,.0125),smoothstep(t,t+.10,y));float r=T.x*430.+T.y*16.,k=floor(r);c+=vec3(.010,.013,.017)*(1.+7.*pass)*step(.80,h(k))*smoothstep(.5,.1,abs(fract(r)-.5))*(.3+.7*fract(T.y*1.3+time*(2.+h(k+3.))+h(k)));c+=vec3(1.,.72,.40)*pass*exp(-pow((T.x-lx)*3.2,2.)*3.)*(.006+.06*exp(-pow((T.y-.80)*4.,2.)));c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}",{pass:{value:0},lx:{value:.5}})),0,1.55,-2.1);let e=Rn(Ad+"uniform float pass;void main(){float f=.5+.5*n(P.x*9.+P.y*3.)+.2*n(P.y*21.);vec3 c=vec3(.020,.026,.016)*f*(.5+2.6*pass*max(0.,1.-abs(P.z+1.1)));o=vec4(grade(c*.42),1.);}",{pass:{value:0}});n(new Fe(kt(7,.75),e),0,.52,-1.98),n(new Fe(kt(7,1.2),e),0,2.62,-1.96);for(let t of[-1.18,1.18])n(new Fe(kt(.09,2.2),e),t,1.5,-1.95);xn.cloth=e,xn.view=xn.children[0].material,n(new Fe(kt(3.2,.46),Rn(Ad+"uniform float pass,wetk;void main(){vec2 q=(T-vec2(.5,.45))*vec2(5.2,1.7);float d=length(q)+.25*n(T.x*30.)+.12*n(T.y*40.+T.x*9.);float w=smoothstep(.95,.7,d)*wetk;vec3 c=vec3(.030,.034,.024)*(.6+.5*n(T.x*40.))*(.5+3.*pass);c=mix(c,vec3(.006),w*.8);float g=exp(-pow((T.x-.5)*7.,2.))*exp(-pow((T.y-.62)*4.5,2.))*(.45+.55*n(T.x*34.+3.*n(T.y*12.)));c+=w*g*mix(vec3(.10,.15,.22)*.30,vec3(1.,.80,.5)*.55,pass);o=vec4(grade(c*.42),1.);}",{pass:{value:0},wetk:{value:0}})),.05,.66,-1.38,0,-1.25),xn.seat=xn.children[xn.children.length-1].material,n(new Fe(kt(3.4,.62),Rn(Ad+"uniform float pass;void main(){float b=smoothstep(.0,.35,T.y)*smoothstep(1.,.7,T.y);vec3 c=vec3(.034,.040,.026)*(.4+.6*b)*(.7+.3*n(T.x*23.+n(T.y*9.)*2.))*(.5+2.6*pass);o=vec4(grade(c*.42),1.);}",{pass:{value:0}})),0,.6,-.86,0,-1.1),xn.bed=xn.children[xn.children.length-1].material,xn.position.set(60,0,0),Ze.add(xn)}async function HA(n){for(let e=0;e<n;e++)X("jeep",{via:"head",g:.8}),await k(3.7)}async function p_(){xn||VA(),xn.visible=!0,Pt(.5,.6),et("zinc",.4,.6),Z0(!1),T.beam=0,T.expo=2.6,J0({moon:.2,spill:0,amb:.7}),Qe.on=!1,Qe.k=0,pn("jeep"),ut.bow=ut.bowTo=.15,$0(60.05,-1.42,.9,{y:-.4,gain:.4,lit:.5});let n=!0,e=!1,t=0;(async()=>{for(;n;)X("jeep",{via:"head",g:.85}),await k(3.6)})(),(async()=>{for(;n;)S.shake=a_(S.shake,.05+Ed()*.07),await k(.35+Ed()*.5)})();let i=s=>{for(let a of[xn.view,xn.cloth,xn.seat,xn.bed])a.uniforms.pass.value=s},r=async(s=1)=>{for(let a=0;a<=1;a+=.022)t=s*_a(a*X0)**2,i(t),xn.view.uniforms.lx.value=-.1+1.2*a,T.beamAt.set(58.7+2.7*a,1.75,-.55),T.beamAim.set(60.05,1.12,-1.42),T.beam=T.beamTo=t*.8,await k(.03);i(0),T.beam=T.beamTo=0};xn.seat.uniforms.wetk.value=0,await Ft(0,1.2),Re("In the jeep, nobody said anything.",3),await r(),await k(1.2),Nl(1.6,3),await r(),await k(.6),await Re("The medical centre was past our bunk.",2.8),Oe.it.on=!1,xn.seat.uniforms.wetk.value=1,X("drip",{at:[60,.6,-1.3],g:1}),await r(1.1),X("drip",{at:[60,.6,-1.3],g:1}),await Re("When I looked at him again, his seat was empty. And wet.",3.6),await Ft(1,1.4),n=!1,xn.visible=!1,await k(.4)}async function GA(){await Re("It was cold.",2.2),et("night",.1,1),await ft("s_there",[.6,1.6,-1.6],.4,{ref:2}),await Wn([{t:"\u201CHe\u2019s here, Sergeant.\u201D",id:"here"}]),await k(1.4),await Re("I couldn\u2019t say it.",2.8),await Re("The medic held his wrist for a long time. Then he took off his beret.",4),zn();let e=I0(!0),t=e?e.at.clone():ne(.117,.112,1.107),i=e?e.arm.clone():ne(.62,.42,.62).normalize(),r=ne(0,1,0);r.addScaledVector(i,-r.dot(i)).normalize(),e&&Object.assign(xt.other,{p:[t.x-.1,.74,t.z-.46],at:[t.x-.055,t.y-.02,t.z-.05]});let s=X0*.94;if(e){let l=ne(...xt.other.p).sub(t),c=l.addScaledVector(i,-l.dot(i)).normalize().negate();s=Dl(ne(0,0,0).crossVectors(r,c).dot(i),r.dot(c))}let a=l=>{be.arm.copy(i),be.at.copy(t).addScaledVector(i,-.018),be.up.copy(r).applyAxisAngle(i,l)},o=j.ravi_slump.geometry;o.setDrawRange(0,o.parts[1]),Object.assign(be,{on:!0,k:1,open:0,bare:!1,hold:null,pull:[-.9,-.9],show:[!1,!1]}),a(0),T.beamTo=.5,yt("other",1.6),await Re("His other hand was shut.",2.6);for(let l=1;l<=26;l++)a(s*mt(l/26)),await k(.03);be.show=[!0,!1],pe.open=!0,pe.tapped=!1,Wt("Tap his hand to open it",1/0),await tt(()=>pe.tapped,14),pe.open=!1,Yt();for(let l=1;l<=34;l++)be.open=mt(l/34),await k(.03);Ve(14),await k(.8),await Re("His match. It was as long as mine.",3.2),await Re("He never broke one. He wanted me to go first.",4),await Ft(1,1.8),be.on=!1,be.k=0,I0(!1),o.setDrawRange(0,o.parts[0])}var{random:dr,abs:WA,max:qA,min:XA,PI:K0,atan2:Q0,hypot:TL}=Math;wx(Ve);var ds=(...n)=>e=>Ln(e,n);async function v_(){for(;;){if(!b.ringing||M.held){M.ring=0,await k(.12);continue}X("ring",{at:ah,g:.85,wet:.6}),$t("(The phone.)","",2,2),M.ring=1;let n=()=>M.held||!b.ringing;await tt(n,1.65),M.ring=0,await tt(n,1.2)}}async function x_(){for(;;)await k(20),(b.phase==="night"||b.phase==="call")&&M.minutes++,b.breaths.length>20&&b.breaths.splice(0,10)}async function YA(){for(;;)await k(22+dr()*34),b.phase==="night"&&!b.still&&Dd(dr()<.5?.5:.9)}function Dd(n=1){_e.flash.value=n,So(.11,()=>{_e.flash.value=n*.8}),X("thunder"+(dr()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6})}function y_(){u_(),Zy(),To(),vx(),sx(),_x(),$f(),Uy(),zy(),pa(),P0(),Object.assign(M,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0,beam:null,stay:!1}),Object.assign(M.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),sl([]),j.receiver.visible=!0,j.ravicover.visible=j.kitbag.visible=!0,j.ravioff.visible=j.ravishape.visible=!1,_e.sat.value=1,_e.shut.value=0,_e.hut.value=0,b.breaths=[],Gi(0),Pt(1,.5),et("fan",1,.5)}var Nd=()=>c0([1,1,1,1,1,1,1,1]);function Fl(){y_(),Pf(),b.breaths=[],b.phase="title",so(!1),document.querySelector("#chapters").hidden=!1,document.querySelector("#outcome").hidden=!0,al([Nd(),Ac()[0]]),pn("cover"),Wt(qe.atRoll?"Tap to begin \xB7 Bunk 44, 2230":qe.resume?.at==="phone"?"Tap to resume \xB7 2350":qe.resume?.at==="range"?"Tap to resume \xB7 The range road":qe.resume?"Tap to resume \xB7 Bunk 44, 2230":"Tap the book to begin \xB7 Pulau Tekong, 1996",9999),wo()}$y(Fl);var eg=()=>{let n=$e.sheets[0];n.f=n.to=1,n.bend(),$e.top=1},tg=async()=>{},__=n=>{tg=n};ht.title=async()=>{if(b.phase!=="title"||b.opening)return;b.opening=!0,Yt(),tg(),tt(()=>Gn.missing,40).then(t=>t&&Wt("Some sounds could not load. Captions are on.",6)),X("cover",{at:[1.4,.78,.5],g:.9}),Ve(14),qa(1),so(!0),v_(),x_(),YA();let n=!1;wo().then(()=>{n=!0});let e=qe.resume;if(await k(1),await Ft(1,.8),await tt(()=>n,15),e?.at==="phone")return b.tin=!!e.tin,kd(!0);if(e?.at==="range")return Object.assign(b,{late:!!e.late,knows:!!e.knows,tin:!!e.tin}),ig();e||qe.atRoll?(delete qe.atRoll,await ZA()):(await yd(),qe.resume={at:"bunk"},Ei()),b_()};async function ZA(){await yi("2230","Bunk 44. Tonight, on the march, Ravi and I sneaked off to smoke at the range hut.",4.6),await Re("I\u2019d carried his machine gun the whole day, because of his right shoulder.",3.8),await Re("We pulled matches to see who\u2019d cross the drain first. I got the long one.",4),await Re("Behind me, the plank broke. He shouted my name two times. I was scared. I ran.",4.4),await Re("Sergeant asked if my buddy was here. I said yes. Then I turned around, and he was.",4.6)}Ci.chapter=n=>{cx(n),Fl(),n&&ht.title()};Ci.begin=()=>ht.title();Ci.again=()=>{qe.resume=null,Ei(),Fl()};Ci.task=()=>b.phase==="hut"?He.strike?"Swipe across the matchbox to light a match.":He.draw?"Pull out one match.":"You\u2019re Lee. Listen to your buddy Ravi.":b.phase==="roll"?"Roll call. Answer when Sergeant calls your name.":b.phase==="night"?"Look around for as long as you like. Tap your bunk, above Ravi\u2019s, to go to sleep.":b.phase==="call"?b.truth?"Tell them the truth.":b.live?"Two Ravis. Ask them something, get Sergeant, or put the phone down.":"The phone is ringing. Only the range hut can call it.":b.phase==="rescue"?"Ravi is at the range hut. Tap ahead to walk, and look with the torch.":"Listen.";var uh=n=>yl.find(e=>e.n===n).at,Ul={tan:[.45,1.55,5],wee:[.45,1.55,5.1],hafiz:[-.35,1.55,5],lim:[-.35,1.55,5],kumar:[-.35,1.55,3.1],goh:[-.35,1.55,3]},Yi=(n,e,t=1.1,i=5)=>{M.beam||={at:ne(...n),to:ne(...e),k:0},M.beam.at.set(...n),M.beam.to.set(...e),M.beam.k=t,M.beam.speed=i,Object.assign(Qe,{on:t>0,x:n[0],y:n[1],z:n[2]})};async function kl(n,e,t,i={}){for(let r=0;r<n;r++){let s=r/qA(1,n-1);X("boot"+r%3,{at:e.map((a,o)=>a+(t[o]-a)*s),g:i.g??.75}),await k(i.gap??.42)}}async function b_(){b.phase="roll",M.minutes=1350,M.T.lamp=M.L.lamp=0,M.T.tube=0,al([Nd(),Ac()[0]]),eg(),$e.sheets.forEach(s=>s.bend()),pn("parade"),lr(""),hn("sit",{follow:!1}),U.glance=0,_e.sat.value=.94,Pt(.7,.5),Yi([.45,1.55,5],[2.3,.8,5.5],1.1),U.eyes=1,qe.nights||await yi("2230","Bunk 44. Lights out.",2.6),await Ft(0,1.4),await Re("He always checked every face himself.",2.6);let n=["tan","wee","hafiz","lim","kumar","goh"];for(let[s,a]of n.entries()){let o=uh(a);S.grab||Tt((o[0]+Ul[a][0])*.5+o[0]*.12,1.2,(o[2]+Ul[a][2])/2,s?.55:.8),Yi(Ul[a],[o[0],o[1]+.1,o[2]],1.2,7),await k(s?.28:.6),ft("s_"+a,Ul[a],.05),await k(.62);let l=await Nn("r_"+a,"",{at:[o[0]*.85,o[1],o[2]],g:1.7,wet:.7},.05);await k(l.len+(s<2?.4:.12)),s%2&&X("boot"+s%3,{at:[0,.1,Ul[a][2]-.5],g:.7})}let e=[.62,1.58,2.05];kl(3,[.1,.1,3],[.5,.1,2.2]),Yi(e,[S.p.x,1.5,S.p.z],1.3,6),S.grab||Tt(...e,1.4),await k(.9),await ft("s_lee",e,.1),await Wn([{t:"\u201CHere, Sergeant.\u201D",id:"here"}]),await jt("present",.3);let t=Xn();Yi([.7,1.58,1.72],t.toArray(),1.15,4),S.grab||Tt(t.x,t.y,t.z,1.3),await ft("s_ravi",[.7,1.58,1.72],.1),et("fan",.4,.8),Pt(.4,.8),U.stare=1,U.glance=0;let i=ne(.7,1.58,1.72),r=Q0(i.x-U.x,i.z-U.z)-Q0(.727,.687);U.glance=Math.atan2(Math.sin(r-U.yaw),Math.cos(r-U.yaw)),await k(3.2),U.voice=await Nn("r_ravi","Ravi",{at:t.toArray(),g:1.7,wet:.5,face:1},.1),await k(U.voice.len+1.5),U.voice=null,await ft("s_correct",[.7,1.58,1.72],.4),Pt(.8,1),Yi([.75,1.5,1],[1.4,.78,.48],1,6),X("cover",{at:[1.4,.78,.5],g:.9}),await k(.4),await ft("s_watch",[.4,1.6,.8],.2),Yi([.1,1.5,.55],[0,1,-.6],1,6),X("latch",{at:[-.4,1,0],g:.9}),M.doorTo=1.15,M.T.spill=.55,X("door_open",{at:[0,1,0],g:.7,rate:1.1}),await kl(4,[.2,.1,.5],[.3,.1,-1.6]),M.beam.k=0,Qe.on=!1,M.doorTo=0,await k(.7),X("doorold",{at:[0,1,0],g:.6}),M.T.spill=0,await k(.6),M.beam=null,U.stare=0,U.follow=!1,U.glance=.25,M.T.lamp=1.2,X("tap",{at:[1.2,1,.3],g:.5}),await yt("him",1.6),await jt("y_heard",.6),await Zi("i_relax",.9),await jt("y_scold",.8),U.follow=!0,await Zi("i_thanks",.9),await Re("Ravi always scolds me.",2.6),await Ft(1,.7),hn("lie",{eyes:0,turned:.4}),M.T.lamp=1.5,pn("desk"),lr("desk"),await Re("After a night march, nothing wakes you. In two minutes everybody was asleep, except the two of us.",4.8),w_()}async function Zi(n,e=.4,t="Ravi",i={}){let r=await Nn(n,t,{at:Xn().toArray(),g:1.75,wet:.35,ref:1.3,face:1,...i},e);U.voice=r,await k(r.len+e),U.voice===r&&(U.voice=null)}var Ud=(n,...e)=>U.state==="gone"?null:Zi(n,...e);async function w_(){b.phase="night",b.found=new Set,b.busy=!1,M.torch=M.torchOn=!0,Pt(1,1.4),et("fan",1,1),yl.forEach((n,e)=>{e!==1&&e!==4&&ky(n.at,e%3,()=>b.phase==="night")}),await Ft(0,1.2),JA(),$A(),Wt("Drag to look. Tap things to check them.",6)}var Fs=n=>{b.found.has(n)||(b.found.add(n),b.foundAt=me.now)};async function JA(){let n=0,e=me.now;for(;b.phase==="night";){if(await k(.15),b.busy||b.hold)continue;let t=b.found.size;U.state==="lie"?n===0&&U.unseen>1&&(t>=1||me.now-e>22)?(n=1,U.eyes=1):n===1&&U.unseen>1.6&&(t>=2||me.now-e>45)?(n=2,U.turned=1,U.turn=1,U.stare=1,X("bed2",{at:gd,g:.5})):n===2&&U.unseen>1.6&&t>=4&&(n=3,j0()):U.state==="sit"&&Qt(.7)&&!b.told&&me.now-(b.sat||0)>6&&t>=3?(b.told=!0,await k(.8),b.phase==="night"&&!b.busy&&Ud("i_keep",.3)):U.state==="stand"&&U.unseen>1.4&&j0()}}function j0(n={}){hn("sit",{stare:1,...n}),U.stare=1,b.sat=me.now,X("blanket",{at:[1.6,.7,2.1],g:.55,rate:.8})}async function $A(){if(await tt(()=>b.phase!=="night"||b.found.size>=3||me.now-(b.foundAt||b.t0||me.now)>40,34),b.phase==="night"){for(let n=0;b.phase==="night"&&n<3;n++){if(await tt(()=>!b.busy&&md()||b.phase!=="night",60),b.phase!=="night")return;Wt("Done looking? Tap your bunk, above his.",7),await k(30)}await tt(()=>!b.busy||b.phase!=="night",60),b.phase==="night"&&(b.busy=!0,await Re("I couldn\u2019t keep my eyes open any more.",2.4),kd(!1))}}var fr=()=>b.phase==="night"&&!b.busy,zr=n=>async e=>{if(fr()){b.busy=!0,Yt();try{await n(e)}finally{b.busy=!1}}},KA=[1.95,1.62,2.52,1.95,.62,1.02];ha([{id:"myBunk",when:fr,hit:ds(...KA),tap:zr(async()=>{if(Yt(),b.found.size===0&&!b.sure){b.sure=!0,await Re("My bunk. I could sleep now. Or look around first.",3);return}kd(!1)})},{id:"him",when:()=>fr()&&U.state!=="gone",hit:n=>{let e=Xn();return U.state==="stand"?Ln(n,[U.x,1,U.z,.6,1.7,.5]):U.state==="sit"?Ln(n,[U.x,.8,U.z,.8,1.1,.7]):Ln(n,[2,.72,2.5,1.9,.5,1])},tap:zr(eE)},{id:"tin",when:()=>fr()&&WA(M.lockRavi)>1,at:["lockRavi","tin"],hit:n=>Ln(n,[-.93,1.63,.42,.26,.26,.24])==null?null:.05,tap:zr(QA)},{id:"third",when:fr,hit:ds(-2.98,1.05,1.36,.1,2.1,.95),tap:zr(jA)},{id:"second",when:fr,hit:ds(2.98,1.05,1.46,.1,2.1,.95),tap:zr(async()=>{S.at!=="desk"&&await yt("desk"),Tt(2.9,1.2,1.4,1.2),Fs("second"),await Re("The way out. It was pouring.",2.6)})},{id:"first",when:fr,hit:ds(0,1.05,0,.95,2.1,.08),tap:zr(async()=>{await yt("door"),Fs("first"),X("rattle",{at:[-.35,1,.04],g:.6}),await Re("The way in. Sergeant had locked up for the night.",3)})},{id:"boots",when:()=>fr()&&Ie.boots.visible,hit:ds(1.26,.1,1.8,.5,.3,.5),tap:zr(async()=>{await yt("boots",1.1),Fs("boots"),X("drip",{at:[1.3,.1,1.8],g:.8}),qn(ne(1.18,.115,1.8),"point","i",1),await Re("His boots. Soaking wet.",2.6),await Ud("i_fell",.4)})},{id:"phoneLook",when:fr,hit:ds(1.72,.92,.24,.36,.4,.3),tap:zr(async()=>{await yt("cradle",1),Fs("phone"),qn(ne(1.7,.9,.3),"palm","p",.8),await Re("The other end of the one at the hut. One wire, going out under the door. Nobody else can call it.",4.8)})},{id:"matchLook",when:()=>fr()&&["desk","cradle","cover"].includes(S.at),hit:ds(1.585,.785,.545,.13,.06,.12),tap:zr(async()=>{Fs("match"),qn(ne(1.585,.7735,.545),"pinch","i",1.1,ne(.3,1,.2)),await Re("My match. The long one.",2.2),await Re("Ravi had the short one.",2.2)})},{id:"bookLook",when:()=>fr()&&S.at!=="cover",hit:ds(1.4,.78,.475,.27,.06,.37),tap:zr(async()=>{await yt("cover",1),Fs("book"),await Re("The roll call book. Eight names, eight ticks.",3)})},{id:"sleepers",when:fr,hit:n=>{for(let e of yl){let t=Ln(n,e.box);if(t!=null)return b.who=e,t}return null},tap:zr(async()=>{let n=b.who;S.at!=="aisle"&&n.at[2]>4&&await yt("aisle"),Tt(...n.at,1.2),await Re({tan:"Tan",wee:"Wee",hafiz:"Hafiz",lim:"Lim",kumar:"Kumar",goh:"Goh"}[n.n]+". Fast asleep.",2)})}]);async function QA(){if(await yt("tin",1),b.tin||(qn(ne(-.95,1.73,.42),"grip","m",.8),X("tap",{at:[-.95,1.7,.4],g:.9,rate:.8}),Ie.lidTo=1,await k(.8)),b.tin){await Re("Still one left.",1.8);return}b.tin=!0,Fs("tin"),b.hold=!0,await Re("Pineapple tarts, from his mum. One left.",3),await Re("We fight over the last one every time.",2.8),b.busy=!0,(U.state==="stand"||Qt(1))&&await tt(()=>!Qt(1),3),j0(),X("drip",{at:[1.5,.2,1.9],g:.9,delay:.5}),$t("(Behind you, wet cloth moves.)","",2.8,2),Pt(.45,.6),So(1.4,()=>{Qt(.8)||Wt("Turn around",6)}),await tt(()=>Qt(.72),6)||(Tt(...Xn().toArray(),1.5),await tt(()=>Qt(.72),3)),Yt(),Ve([12,50,12]),await k(1.5),await Ud("i_looking",.5),b.sat=me.now,Pt(1,1),b.hold=!1}async function jA(){await yt("third",1.5),Fs("third"),X("rattle",{at:[-2.9,.95,1.5],g:.8}),Ve([10,40,10]),await Re("The third door. Locked.",2),await Re("Somebody scratched a name in the paint, a long time ago.",3),b.hold=!0,await tt(()=>!Qt(1.05),2),Qt(1.05)||(hn("stand",{x:-.45,z:1.62,stare:1}),U.stare=1),X("step0",{at:[-.4,.1,1.6],g:.7}),Pt(.35,.5),await k(.6),await Ud("i_touch",.2),So(.5,()=>{Qt(.75)||Wt("Turn around",6)}),await tt(()=>Qt(.7),5.5)||Tt(...Xn().toArray(),1.5),await tt(()=>Qt(.7),3),Yt(),Ve([14,60,14]),await k(1.8),Pt(1,1),b.hold=!1}async function eE(){for(U.state==="lie"?(U.turned=1,await yt("asleep",1.2)):U.state==="sit"?await yt("him",1.1):Tt(...Xn().toArray()),Fs("him");;){let n=[];if(b.askedShoulder||n.push({t:"\u201CShoulder still pain?\u201D",id:"shoulder"}),b.tin&&!b.askedTart&&n.push({t:"\u201CLast one. You want?\u201D",id:"tart"}),b.shone||n.push({t:"Shine the torch in his eyes",id:"torch",act:!0}),n.push({t:"Leave him",id:"leave",act:!0}),n.length===1){await Re(U.state==="lie"?"He was only pretending to sleep.":"He kept looking at me.",2.6);return}let e=await Wn(n);if(e==="leave"||!e)return;if(e==="shoulder"&&(b.askedShoulder=!0,await jt("y_shoulder",.5),U.eyes=1,await Zi("i_pain",.5),U.rub=1,X("cloth",{at:Xn().toArray(),g:.6}),await Re("He rubbed it. The left one.",2.8),U.rub=0),e==="tart"&&(b.askedTart=!0,await jt("y_tart",.6),U.eyes=1,await Zi("i_tart",.6),await Re("He\u2019s never said no to that before.",2.6)),e==="torch"){b.shone=!0;let t=Xn();X("torch",{g:.7}),M.beam={at:ne(S.p.x-.1,S.p.y-.12,S.p.z),to:t.clone(),k:1.25,speed:40},Ve(10),await k(.35),U.eyes=1,await Zi("i_eyes",.4),U.stare=1,await k(1.6),await Re("It\u2019s Ravi. His face was still wet. It had been more than an hour.",3.8),X("torch",{g:.6}),M.beam.k=0,await k(.5),M.beam=null,U.stare=0}}}async function kd(n){if(b.phase==="call")return;if(b.phase="call",b.busy=!0,Yt(),M.torch=M.torchOn=!1,n?(al([Nd(),Ac()[0]]),eg(),$e.sheets.forEach(t=>t.bend()),lr("desk"),await yi("2350","Bunk 44. I\u2019d told Sergeant my buddy was here. He was asleep in the bed below mine.",4.4)):(await yt("him",1),await Ft(1,.9),qe.resume={at:"phone",tin:!!b.tin},Ei(),await yi("2350","Bunk 44",2)),M.minutes=1430,M.T.lamp=1.35,pn("top"),hn("lie",{eyes:1}),Fy(),Pt(.8,1),b.ringing=!0,await Ft(0,1.1),await k(1.6),$t("The label says RANGE HUT. The range is closed.","",3.4,0),await k(3.2),await Zi("i_take",.3,"Ravi, below you"),await Wn([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}])==="let")return M_(1);Yt(),await yt("desk",2.2),await S_(),T_()}async function S_(){M.held||Dr(),await k(.7),b.ringing=!1}async function M_(n){if(await k(.3),X("bed2",{at:gd,g:.9}),hn("stand",{x:1.02,z:2.02,yaw:K0,follow:!1}),U.onStep=()=>{X("step"+(U.foot=1-(U.foot||0)),{at:[U.x,.05,U.z],g:.8}),X("drip",{at:[U.x,.05,U.z],g:.6,delay:.12})},S.grab||Tt(1.4,1.1,.8),await Al(1.34,1.04,.5),U.follow=!1,U.yaw=K0*.93,await k(.4),b.ringing=!1,X("pick",{at:ah,g:.9}),j.receiver.visible=!1,await k(.7),X("p_lee",{at:ah,g:.55,lp:1500}),$t("(A small voice in the receiver. Too far to hear the words.)","",3.6,2),await k(4.8),n>1&&await k(1),await Zi("i_every",.5),X("clack",{at:ah,g:.8}),j.receiver.visible=!0,await k(.9),await jt("y_whowas",.5),U.follow=!0,U.stare=1,await k(1.4),await Zi(n>1?"i_wrong2":"i_wrong",.8),n>1)return dh("present");if(await k(.6),await Ft(1,1),hn("lie",{eyes:0}),b.late=!0,await yi("0020","Half an hour later",2),M.minutes=1460,b.ringing=!0,await Ft(0,1),await k(1.8),await Zi("i_take",.3,"Ravi, below you"),await Wn([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}])==="let")return M_(2);await yt("desk",2.2),await S_(),C_()}var pr=[.74,.77];async function ng(){let n=[["stand",1.02,2.1],["stand",.92,1.62],["stand",.84,1.22]],e=0;for(U.path=n;b.live&&!b.beside;){if(await tt(()=>!b.live||b.beside||U.unseen>2.2&&!b.hold,60),!b.live||b.beside)return;if(U.unseen<=2.2)continue;let[t,i,r]=n[XA(e,n.length-1)];e<n.length&&(hn(t,{x:i,z:r,stare:1}),U.stare=1,X("step0",{at:[i,.05,r],g:.35}),X("drip",{at:[i,.05,r],g:.5,delay:.3}),e++),U.unseen=0,await k(3)}}var An=(n,e=.4,t)=>U0(n,e,{who:"On the phone",...t}),ui=(n,e=.4)=>Zi(n,e,b.beside?"Ravi, next to you":"Ravi, behind you"),Ao=(n=1.1)=>{S.grab||Tt(...Xn().toArray(),n)},fh=()=>{S.grab||Tt(1.7,.95,.25,1)};async function T_(){or("open"),await jt("y_bunk",.3),Pt(.55,1),await An("p_lee",.3),await An("p_leg",.5),X("bed2",{at:gd,g:1.2}),hn("sit",{stare:0}),await k(.5),b.live=!0,await ui("i_who",.5),So(.2,()=>{Qt(.8)||Wt("Drag to look behind you",5)}),await jt("y_hes",.7),Ao(),await tt(()=>Qt(.8),1.6),await ui("i_dont",.4),await jt("y_why",.4),Yt(),await ui("i_forgot",.5),await An("p_who",.8),await An("p_voice",.5),await An("p_notme",.3),await ui("i_good",.4),ng(),A_()}var m_={sun:{t:"\u201CWhat are we doing on Sunday?\u201D",ask:"q_sun",run:async()=>{await An("p_sun",.3),await ui("i_sun",.4)}},gun:{t:"\u201CWho carried the gun today?\u201D",ask:"q_gun",run:async()=>{await An("p_gun",.35),await ui("i_gun",.4)}},plank:{t:"\u201CWhat happened at the plank?\u201D",ask:"q_plank",run:async()=>{await An("p_plank",.4),await ui("i_plank",.5)}},sho:{t:"\u201CWhich shoulder?\u201D",ask:"q_sho",run:async()=>{await An("p_sho",.4),U.rub=1,await ui("i_sho",.6),await jt("y_sho",.4),await ui("i_sho2",.5),U.rub=0}},tart:{t:"\u201CWho gets the last tart?\u201D",ask:"q_tart",when:()=>b.tin,run:async()=>{await An("p_tart",.4),await ui("i_tart2",.5),await jt("y_tart2",.4),await ui("i_tart3",.5)}}};async function A_(){b.asked||=new Set;let n="top",e=()=>me.now-b.idle;for(b.idle=me.now,tE();b.live;){let t=Object.entries(m_).filter(([o,l])=>!b.asked.has(o)&&(!l.when||l.when())),i=t.length&&b.asked.size<3,r=n==="ask"?[...t.map(([o,l])=>({t:l.t,id:o})),{t:"Not now",id:"back",act:!0}]:[...i?[{t:"Ask them something",id:"ask",act:!0}]:[],{t:"\u201CSergeant!\u201D",id:"sergeant"},{t:"Put the phone down",id:"down",act:!0},{t:"Pull the wire out",id:"wire",act:!0}];if(b.want)return b.want=!1,g_();if(b.scare){await tt(()=>!b.scare);continue}let s=await Wn(r);if(!b.live)return;if(s==="wait"||!s){await tt(()=>!b.scare);continue}if(s==="ask"||s==="back"){n=s==="ask"?"ask":"top";continue}if(s==="sergeant")return Fd();if(s==="down")return Pd();if(s==="wire")return iE();if(s==="match")return g_();n="top",b.talking=!0;let a=m_[s];b.asked.add(s),await jt(a.ask,.35),await a.run(),b.asked.size>=3&&await An("p_nomore",.5),b.talking=!1,b.idle=me.now,b.asked.size>=2&&!b.both&&await E_()}}async function tE(){let n=0;for(;b.live;){if(await k(.5),!b.live)return;if(b.talking||b.scare||!Ff()){b.idle=me.now;continue}let e=me.now-b.idle;if(e>9&&n<1&&(n=1,An("p_still",.3)),e>17&&!b.both&&(ra("wait"),await E_(),n=1),e>40&&b.both)return ra("wait"),nE()}}async function E_(){if(b.both=b.scare=!0,!M.held){b.scare=!1;return}fh(),Pt(.15,.5),await k(.5),U0("p_listen",.2,{who:"On the phone"}),await k(.34),X("i_listen",{at:Xn().toArray(),g:1.6,wet:.4}),await k(1.7),U.state!=="gone"&&Qt(1)&&await tt(()=>!Qt(1),2.2),U.y=-9,hn("stand",{x:pr[0],z:pr[1],gain:.72,stare:1}),U.y=-9,S.grab||Tt(1.5,.9,2.3,1.3),$t("(His bed is empty.)","",2,2),await k(1.7),await An("p_down",.35),S.glance=null,b.beside=!0;let n=ne(-.17,-.02,.03).applyMatrix4(ae.matrixWorld);X("i_down",{at:n.toArray(),g:1.3,wet:0,ref:.5,lp:3600}),$t("Put down.","In your other ear",2.4,0),Ve([10,30,60]),await k(.9),U.y=0,hn("stand",{x:pr[0],z:pr[1],gain:.72,stare:1}),U.stare=1,await tt(()=>Qt(.6),1.6)||Tt(...Xn().toArray(),1.6),await tt(()=>Qt(.6),2.6),Gi(.35,.3),S.shake=.22,Ve([30,40,80]),R_(),await k(1.7),Gi(.08,2),fh(),await k(.8),b.live&&await Re("They both knew everything we\u2019d said out loud.",3),b.scare=!1,b.idle=me.now}async function R_(){for(Wi.drops=[];b.beside&&(b.live||b.truth)&&!U.boy;){let n=Xn();if(n.y-=.1,n.x+=.3,n.z-=.16,await k(1.3+dr()*1.6),!b.beside||U.boy)return;Ey(n,.782,()=>{X("drip",{at:[1.35,.78,.5],g:.9}),Wi.drops.push([650+(dr()-.5)*74,628+(dr()-.5)*60,12+dr()*20]),Wi.drops.length>14&&Wi.drops.shift(),ca()})}}async function g_(){for(b.talking=!0,qn(ne(1.585,.7735,.545),"pinch","i",1.2,ne(.3,1,.2)),X("tap",{at:[1.58,.78,.54],g:.4,rate:1.7}),lr(""),Ve(10),await k(.5),await jt("q_match",.4),await ui("i_match",.6),await An("p_match",.9),await An("p_long",.6),await jt("y_cannot",.5),await An("p_both",.8),b.beside||(b.beside=!0,hn("stand",{x:pr[0],z:pr[1],gain:.72,stare:1})),Ao(1.3),await tt(()=>Qt(.7),2),b.stop=!0,Pt(.2,.5),await jt("y_both",.4),U.stare=1,Pt(0,.25),et("fan",0,.3),await k(2.2),await ui("i_how",1.6),await jt("y_how",.4),await k(2.8),await ui("i_please",.9),Pt(.5,1.2),et("fan",1,1.5),b.caught=!0,b.talking=!1,fh();;)if(await Wn([{t:"\u201CSergeant!\u201D",id:"sergeant"}])==="sergeant")return Fd()}async function Pd(){if(b.live=!1,Yt(),Ds(),Pt(.8,1),await k(1),Ao(),await tt(()=>Qt(.8),2),await ui("i_sleep",.6),await Re("He was right there. So the one on the phone had to be the ghost.",4),b.late)return dh("nobody");if(await Ft(1,.9),b.beside=!1,hn("sit",{eyes:1}),b.late=!0,pn("desk"),await yi("0020","Half an hour later",2.2),M.minutes=1460,b.ringing=!0,await Ft(0,.9),await k(1.4),Wt("Tap the phone to answer",9),b.canLift=!0,await tt(()=>M.held||b.gaveUp,26),b.canLift=!1,Yt(),!M.held)return b.ringing=!1,dh("nobody");b.ringing=!1,await k(.6),C_()}async function nE(){return b.live=!1,$t("(A wet hand closes over yours, and puts the phone down.)","",3.4,0),Ve([40,60,90]),S.shake=.3,await k(.7),Ds(),await k(1.8),Pd()}async function iE(){b.live=!1,fh(),await yt("cradle",.8),qn(ne(1.86,.74,.05),"grip","m",1),await k(.55),Ie.cut=!0,Ie.wire.visible=!1,X("rattle",{at:[1.86,.6,.05],g:1}),X("crackle",{via:"phone",g:.9}),Ve([30,30,60]),S.jolt=.7,await k(.8),or(null),Ds(),Pt(.7,1),await k(1.1),await yt("desk",.8),Ao(),await tt(()=>Qt(.8),2.4),await ui("i_sleep",.7),await Re("He was right there. So the one on the phone had to be the ghost.",3.8),await Re("I slept very well.",2.4),dh("wrong")}async function C_(){or("open"),Pt(.5,1),await jt("y_bunk",.4),await An("p_weak",1),await An("p_weak2",.6),b.live=!0,U.state!=="sit"&&hn("sit",{}),b.late=!0,ng();let n=0,e=tt(()=>!b.live,30).then(t=>{!t&&b.live&&ra("down")});for(;;){let t=await Wn([{t:"\u201CSergeant!\u201D",id:"sergeant"},{t:"Put the phone down",id:"down",act:!0}]);if(t==="sergeant")return Fd();if(t==="down"||++n>6)return Pd()}}async function Fd(){b.live=!1,b.truth=!0,Yt(),Pt(.6,.6),Gi(0,.6),await jt("y_wake",.3),b.beside||(b.beside=!0,Qt(1)&&await tt(()=>!Qt(1),1.5),hn("stand",{x:pr[0],z:pr[1],gain:.72,stare:1})),U.stare=1,R_();for(let a of["tan","hafiz","lim"])X("blanket",{at:uh(a),g:.8,delay:dr()*.6});for(let a=0;a<6;a++)X("step"+a%2,{at:[0,.05,3.6-a*.6],g:.8,delay:.5+a*.2});await Nn("t_who","Tan",{at:uh("tan"),g:2.2,wet:.7},.3).then(a=>k(a.len+.5)),b.late?(await jt("y_ravi",.8),$t("(Only rain.)","",2.4,2),await k(2.2),await Re("Somebody shouted, here. This time it was me.",3.4)):(fh(),await An("p_tell",.5),await Wn([{t:"\u201CI said you\u2019re here.\u201D",id:"said"}]),await jt("y_said",1.8),await An("p_lee3",.5),await jt("y_what",.5),await An("p_story",1.4),await An("p_rahim",.9));let n=[.05,1.55,.35];X("latch",{at:[-.4,1,0],g:1.1}),M.doorTo=1.15,M.T.spill=.6,X("door_open",{at:[0,1,0],g:1,rate:1.25});for(let a=0;a<5;a++)X("boot"+a%3,{at:[.1,.1,-1.6+a*.4],g:.9,delay:a*.2});Yi(n,[S.p.x,1.2,S.p.z],1.3,9),S.grab||Tt(...n,1.5),await k(1);let e=[.95,1.62,1.66];await ft("s_medic",[.02,1.6,.5],.3);for(let a=0;a<6;a++)X("boot"+a%3,{at:[.2-a*.3,.1,-.8-a*.4],g:.8-a*.1,delay:a*.22});for(let a=0;a<4;a++)X("boot"+a%3,{at:[.1+a*.25,.1,.6+a*.3],g:1,delay:a*.3});for(let a=1;a<=12;a++)So(a*.1,()=>{let o=a/12;Yi([.05+.9*o,1.58,.35+1.31*o],[S.p.x,1.2,S.p.z],1.3,9)});S.grab||k(.7).then(()=>Tt(...e,1)),await k(1.3),await ft("s_who",e,.4),Ao(1.3),await Zi("i_nobody",.5,"Ravi, next to you");let t=Xn();Yi(e,t.toArray(),1,5),await k(1.9),Yi(e,[S.p.x,S.p.y-.05,S.p.z],1.1,4),S.grab||Tt(...e,1),await k(1.4),Yi(e,t.toArray(),1,4),Ao(1),await k(1.5),U.stare=1,await ft("s_first",e,.4),await Wn([{t:"\u201CI said first, Sergeant. Then I looked.\u201D",id:"first"}]),await jt("y_said2",.7),await jt("y_nothere",.4),Ao(1.5),await tt(()=>Qt(.8),1.5),M.beam.k=0,Qe.on=!1;for(let a of[.1,1,0])_e.lamp.value.multiplyScalar(a),M.T.lamp=a,M.L.lamp=a,await k(.07);M.T.lamp=M.L.lamp=0,Pt(0,.1),await k(.75),X("gasp",{at:uh("tan"),g:1.6,rate:1.15}),hn("stand",{x:pr[0],z:pr[1],boy:!0,stare:1}),U.boy=!0,U.stare=1,Yi(e,ne(U.x,1.46,U.z).toArray(),1,40),M.beam.now=.9,M.T.lamp=.55,Ve([40,60,140]),S.shake=.4,Gi(.4,.15),b.beside=!1,await k(2.6),Gi(.05,2.5),Pt(.4,2);let i=()=>[U.x,1.45,U.z];await Ld("a_out",.5),await Ld("a_nobody",1.3),await ft("s_rahim",e,1.2,{g:1.7}),await ft("s_know",e,.8,{g:1.7}),X("rattle",{at:[-2.9,1,1.4],g:1}),X("doorold",{at:[-2.9,1,1.4],g:1.2,rate:.8,delay:.5}),Ie.thirdTo=1,et("rainOut",2.2,.8),et("rain",1.6,1),M.T.moon=1.3,await k(.7),Dd(.8),U.follow=!1,S.grab||Tt(-2.9,1.2,1.4,1.1),U.onStep=()=>X("step"+(U.foot=1-(U.foot||0)),{at:[U.x,.05,U.z],g:.9});let r=[],s=Al(-1.2,1.42,.62);for(let a=0;a<6;a++)So(.4+a*.5,()=>{r.push([a%2,.55-a*.32,.95+a*.09+(a%2?.07:-.07),-K0/2]),sl(r)});await s,await Al(-2.72,1.36,.62),await Al(-3.7,1.36,.62),pa(),j.ravioff.visible=Ie.stain.visible=!0,j.ravicover.visible=j.kitbag.visible=!1,Yi([-.6,1.6,1],[-2.9,1,1.36],1.2,5),await ft("s_wait",[-.6,1.6,1],.6,{g:2.6}),X("ring",{at:[-6,1,-4],g:0}),await ft("s_stay",[-.4,1.6,1],.4),await kl(4,[-.5,.1,1],[-2.6,.1,1.36],{gap:.26}),await Ft(1,.8),b.knows=!!b.caught,qe.resume={at:"range",late:!!b.late,knows:b.knows,tin:!!b.tin},Ei(),ig()}async function ig(n){b.live=b.truth=!1,M.held=!1,or(null),M.beam=null,Qe.on=!1,pa(),await c_(n),b.phase="end",so(!0),b.late?await L_():await P_(),Cl(b.late?"both":"seven")}var Ld=async(n,e)=>{let t=await Nn(n,"The boy",{at:[U.x,1.45,U.z],g:1.8,wet:.6,ref:1.3},e);await k(t.len+e)};async function dh(n){b.phase="end",Yt(),b.live=b.truth=!1,_e.shut.value<.9&&await Ft(1,.9),M.beam=null,Qe.on=!1,or(null),n==="wrong"&&await rE(),n==="nobody"&&await sE(),n==="present"&&await aE(),Cl(n)}async function rE(){pa(),Pt(0,.6),et("fan",.5,1),await yi("Sunday","Ravi\u2019s house. A table full of food.",3);let n=[-.9,1.2,-1],e=[1.1,1.1,-.9],t=ae.position,i=l=>[t.x+l[0],t.y+l[1]-1.2,t.z+l[2]];(async()=>{for(;b.phase==="end"&&!b.hushed;)X(dr()<.5?"tap":"clack",{at:i([dr()*1.4-.7,.8,-.8]),g:.22,rate:1.7+dr()*.6}),await k(.5+dr()*1.1)})();let s=async(l,c)=>{let u=await Nn(l,"Ravi\u2019s mum",{at:i(n),g:1.9,wet:.4,ref:1.4},c);await k(u.len+c)},a=l=>jt(l,.4);await s("m_eat",.5),await a("y_wash"),await s("m_wah",.4),await a("y_promise"),$t("(She laughs.)","",1.8,2),await k(1.6),await s("m_quiet",.7),await s("m_nice",1.4);let o=await Nn("i_cooking","Ravi",{at:i(e),g:1.8,wet:.3,ref:1.4},.3);await k(o.len+.4),b.hushed=!0,et("fan",0,.4),await k(1.3),$t("(She stops chewing.)","",2,2),await k(1.6);for(let l=0;l<5;l++)X("drip",{at:i([1.1,.1,-.9]),g:1.1}),l||$t("(Water is dripping from his chair.)","",3.4,2),await k(.95-l*.1);await k(.6)}async function sE(){pa(),M.dawn=1,M.T.lamp=0,M.T.tube=0,M.T.moon=.9,await Re("In the morning I told Tan a ghost called me. He laughed. Ravi laughed also.",4.4),await Re("So I told myself I\u2019d been right.",2.8),j.ravicover.visible=j.kitbag.visible=j.ravishape.visible=!1,j.ravioff.visible=Ie.stain.visible=!0,pn("him"),sl([[2,1,1.7,0],[2,1.25,1.55,.3],[0,.7,1.45,1.2],[1,.4,1.3,1.4]]),Pt(.4,.5),et("rain",0,.5),et("rainOut",0,.5),await yi("Monday","Bunk 44",2.2),await Ft(0,1.4),X("drip",{at:[1.6,.1,2.1],g:1}),$t("(His bed is empty. The mattress is soaking wet.)","",3.6,0),await k(1),X("drip",{at:[1.5,.1,2.1],g:1}),await k(2.8);let n=[.2,1.3,1.9];await ft("s_opened",n,.7,{g:1.6}),await ft("s_died",n,.9,{g:1.6}),await ft("s_counted",n,1.2,{g:1.6}),X("drip",{at:[1.6,.1,2.1],g:1}),await ft("s_call",n,1.6,{g:1.6}),await Ft(1,1.2)}async function aE(){await Re("I was so tired. I was asleep before I thought about it.",3.4),M.dawn=1,M.T.lamp=0,Pt(.35,.5),et("rain",0,.5),et("rainOut",0,.5),pn("top"),hn("stand",{x:1,z:1.15,follow:!0,stare:1}),U.stare=1,M.minutes=360,X("koel",{at:[2,3,12],g:.5,ref:4}),await yi("0600","Roll call",2),await Ft(0,1.4),await k(.8);let n=[.1,1.6,.7];S.grab||Tt(U.x+.12,1.32,U.z,1.1),await ft("s_ravi",n,.8,{g:1.8}),await Zi("r_ravi",.7),await ft("s_correct",n,1.4,{g:1.8}),await Ft(1,1.2)}async function I_(n,e){pa(),P0(),sl([]),$f(),M.held=!1,j.receiver.visible=!0,M.door=M.doorTo=0,M.dawn=n,Object.assign(M.T,{lamp:n<1?.28:.34,corr:.4,tube:n<1?.3:.42,spill:0,moon:.9,amb:1.2}),Object.assign(M.L,M.T),M.tubeF=1,_e.sat.value=1,M.minutes=360,Pt(.35,.5),et("rain",n<1?.8:0,.5),et("rainOut",n<1?.8:0,.5),et("fan",.6,.6),j.ravicover.visible=j.kitbag.visible=j.ravishape.visible=!1,j.ravioff.visible=Ie.stain.visible=!0,pn("parade"),n===1&&X("koel",{at:[2,3,12],g:.5,ref:4,delay:1.5}),await yi("0600",e,3);let t=Ul.kumar;kl(2,[.2,.1,4],[-.2,.1,3.2]),Ft(0,1.6),await k(.5);for(let r of["kumar","goh"]){await ft("s_"+r,t,.1);let s=uh(r),a=await Nn("r_"+r,"",{at:[s[0]*.85,s[1],s[2]],g:1.7,wet:.7},.05);await k(a.len+.4)}let i=[.45,1.6,2.2];return kl(2,[.1,.1,3],[.45,.1,2.3]),S.grab||Tt(...i,1),await ft("s_lee",i,.1),await Wn([{t:"\u201CHere, Sergeant.\u201D",id:"here"}]),await jt("present",.6),S.grab||Tt(1.9,.7,2.4,.9),await ft("s_ravi",i,.5),i}var Id=[-2.35,1.36];async function P_(){let n=await I_(1,"The rain had stopped. Ravi was in the operating theatre."),e=!1;k(8).then(()=>{e||ft("s_ravi2",n,.1)}),await Wn([{t:"\u201CIn hospital, Sergeant.\u201D",id:"hospital"}]),e=!0,await jt("y_hosp",.6),await ft("s_seven",n,.7),X("cover",{at:[n[0],1.2,n[2]],g:.9}),await k(1),await Re("He closed the book. He didn\u2019t leave.",2.6),await ft("s_rec",n,1),Pt(.12,1),et("fan",.1,1),await k(2.4),hn("stand",{x:Id[0],z:Id[1],boy:!0,follow:!1,bright:.85}),ut.bow=ut.bowTo=.8,await ft("s_rec2",n,1.4),await Ld("a_here",.4),Ve([12,50,20]),S.grab||Tt(Id[0],1.35,Id[1],1.2),await tt(()=>Qt(.8),3),await k(1.2);let t=[-.9,1.55,1.9];kl(3,[.4,.1,2.2],[-.9,.1,1.9],{gap:.55}),await k(1.4),await ft("s_nine",t,.8,{g:1.9}),await ft("s_bed",t,.9,{g:1.9}),await ft("s_batch",t,1.6,{g:1.9}),await ft("s_sorry",t,1.8,{g:1.9}),ut.bowTo=0,await k(1.6),await Ld("a_home",1.1),await ft("s_can",t,.9,{g:1.9}),X("rattle",{at:[-2.9,1,1.4],g:.8}),X("doorold",{at:[-2.9,1,1.4],g:1.1,rate:.8,delay:.4}),Ie.thirdTo=1,M.T.moon=1.5,M.T.spill=.5,X("koel",{at:[-6,3,1.4],g:.7,ref:4,delay:1.4}),await k(1.8),U.onStep=()=>X("step"+(U.foot=1-(U.foot||0)),{at:[U.x,.05,U.z],g:.6}),await Al(-3.6,1.36,.5),pa(),await k(.6),await Re("For the first time, there was sun outside.",3.4),await Ft(1,1.8),To()}async function L_(){let n=await I_(.3,"It was still raining. Nobody had slept.");await k(2.6),await Re("Nobody said he was here.",2.6),Pt(.2,.6),X("rattle",{at:[-2.9,1,1.4],g:1}),Ve([20,40,60]),await k(.9),M.stay=!0,ut.bow=ut.bowTo=.5;let e=[[Oe.it,-2.55,1.74,"fig_it"],[Oe.ravi,-2.62,1.1,"fig_ravi"]];for(let[r,s,a]of e)Object.assign(r,{on:!0,x:s,z:a,yaw:Q0(S.p.x-s,S.p.z-a),y:0,lit:1,warm:0,rx:0,rz:0,gain:r===Oe.it?.8:.95});X("doorold",{at:[-2.9,1,1.4],g:1.2,rate:.75}),Ie.thirdTo=1,et("rainOut",2.2,.8),M.T.moon=1.2,S.grab||Tt(-2.6,1.25,1.42,1.1),await k(2.6),X("drip",{at:[-2.5,1,1.5],g:1}),await Re("Two boys were standing at the third door. One of them was Ravi.",3.4),await ft("s_shout",[-.6,1.55,2.2],1.4,{g:1.9}),ut.bowTo=0,await k(1.2),await Wn([{t:"\u201CSorry, bro.\u201D",id:"sorry"}]),await jt("y_sorry2",1.6);let i=await Nn("r_stupid","Ravi",{at:[-2.62,1.45,1.1],g:2,wet:.5,ref:1.6},.3);await k(i.len+1.8),await Ft(1,.35),Oe.it.on=Oe.ravi.on=!1,M.stay=!1,et("rain",0,1.2),et("rainOut",0,1.2),M.dawn=1,To(),await k(.8),await Ft(0,.8),X("drip",{at:[-2.5,.1,1.5],g:1}),await Re("The rain stopped. When I looked again, there was nobody there.",3.8),await Ft(1,1.6)}function oE(){if(b.canLift&&!M.held){Dr();return}if(!(!M.held||me.now-M.liftedAt<2.4)&&!(!b.live||b.talking||b.scare||!Ff())){if(!(me.now<M.hangAsk)){M.hangAsk=me.now+3.2,Wt("Tap once more to put it down",3);return}M.hangAsk=0,ra("down")}}ha([{id:"matchLive",when:()=>b.live&&M.held&&!b.scare&&!b.late&&!b.caught,hit:ds(1.585,.785,.545,.16,.09,.15),tap:()=>{Ve(8),Ff()&&!b.talking?ra("match"):b.want=!0}},{id:"phoneLive",when:()=>b.phase==="call"&&(M.held||b.canLift),hit:ds(1.72,.87,.26,.34,.26,.3),tap:oE},{id:"title",when:()=>b.phase==="title",hit:()=>0,tap:()=>ht.title()}]);u0(["myBunk","him","tin","third","second","first","boots","phoneLook","matchLook","bookLook","sleepers","matchLive","phoneLive","title","strike","draw","onward","toRavi","takeHand","holdHand","openHand","lockRavi","putback","p_photo","window","torch","orders","directory"]);var D_=async(n,e={})=>{y_(),Pf(),Object.assign(b,e),so(!0),document.querySelector("#chapters").hidden=!0,al([Nd(),Ac()[0]]),eg(),$e.sheets.forEach(t=>t.bend()),tg(),v_(),x_(),await wo(),n==="look"&&(hn("lie",{eyes:0,turned:.4}),M.T.lamp=1.5,pn("desk"),lr("desk"),w_()),n==="phone"&&kd(!0),n==="rescue"&&(_e.shut.value=1,ig(e.from)),(n==="seven"||n==="both")&&(_e.shut.value=1,b.phase="end",(n==="seven"?P_:L_)().then(()=>Cl(n))),n==="hut"&&Jy(e.part).then(()=>{e.part<4&&b_()}),n==="call"&&(lr("desk"),hn("lie",{eyes:1}),M.T.lamp=1.35,b.phase="call",b.busy=!0,pn("desk"),Dr(),k(.4).then(T_)),n==="ask"&&(lr("desk"),M.T.lamp=1.35,b.phase="call",b.busy=!0,pn("desk"),Dr(),hn("sit",{stare:0}),b.live=!0,k(2.6).then(()=>{ng(),A_()})),n==="truth"&&(b.phase="call",b.busy=!0,M.T.lamp=1.35,pn("desk"),Dr(),b.beside=!0,hn("stand",{x:pr[0],z:pr[1],gain:.72,stare:1}),k(.4).then(Fd)),["wrong","nobody","present"].includes(n)&&dh(n)};var N_=n=>document.querySelector(n);function ph(n){rx(n),pd(n),m0(n),M.expo=qe.bright,bm(n),Dm(n),t_(n),_y(n),Ry(n,ae),ay(n,Oe,j,U,ut),Px(n),Oy(n),Nv(n),hl(n),gx(n)}var Od=0;function U_(n){if(requestAnimationFrame(U_),window.HOLD){Od=n;return}let e=(n-Od)/1e3;vt.half&&e<.0265||(Od=n,!io.on&&(ph(Math.min(.05,e)),En.render(Ze,ae),Sv(e)))}function lE(){Ms.addEventListener("pointerdown",n=>{n.preventDefault();try{Ms.setPointerCapture(n.pointerId)}catch{}Nf(),f0(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),Ms.addEventListener("pointermove",n=>d0(n.pointerId,n.clientX,n.clientY)),Ms.addEventListener("pointerup",n=>p0(n.pointerId)),Ms.addEventListener("pointercancel",n=>_l(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>Gn.ctx&&Nf(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||Mv());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])Ms.addEventListener(n,e=>e.preventDefault(),{passive:!1})}async function cE(){let n=N_("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!En.getContext())throw Error("webgl");fx(),await Promise.all([bv(r=>t(r*.95)),Dv(),Ov(),Fv()]),Lm(),Ix(),Ay();let i=innerWidth;addEventListener("resize",()=>{innerWidth!==i&&(i=innerWidth,_l()),nl(),l0(),io.on&&(bm(0),En.render(Ze,ae))}),nl(),Ci.release=()=>_l(),__(async()=>{await Nf(),kf(qe.sound)}),Fl(),ph(1/60),En.compile(Ze,ae);for(let r in j)j[r].userData.v=j[r].visible,j[r].visible=!0;En.render(Ze,ae);for(let r in j)j[r].visible=j[r].userData.v;ph(1/60),En.render(Ze,ae),t(1),lE(),Ms.addEventListener("webglcontextlost",r=>{r.preventDefault(),location.reload()}),N_("#load").classList.add("gone"),requestAnimationFrame(r=>{Od=r,U_(r)}),wo()}catch(i){console.error(i),df("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={folk:nn,loadFolk:wl,standing:nd,sitting:jc,cast:Ot,GAIN:bl,drawRaw:()=>En.render(Ze,ae),R:pe,boy:ut,poseBoy:Md,armParts:n_,H:T,E:He,fist:be,him:U,put:hn,headAt:Xn,seen:Qt,loadHim:wo,finish:Cl,P:Ie,headOf:pl,jump:D_,go:yt,turnTo:Tt,match:{lay:lr,slide:Hf,carry:Dx},hut:{show:fa,pose:Pi,chest:vo,evening:yd,recruit:ld},glare:Qe,reach:mn,drop:zn,G:b,W:M,U:_e,rig:S,reset:pn,ST:xt,world:Fm,obj:j,hand:Lt,cam:ae,perf:vt,clock:me,touch:g0,saved:qe,save:Ei,play:X,A:Gn,fig:Oe,lightning:Dd,frame:ph,title:Fl,gl:En,scene:Ze,async run(n,e=1/30){for(let t=0;t<n;t+=e)ph(e),await 0,await 0,await 0,await 0},draw:()=>En.render(Ze,ae)});cE();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
